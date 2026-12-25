(()=>{var e0=0,bd=1,t0=2;var Uo=1,n0=2,ba=3,Wr=0,Cn=1,Zn=2,Ss=0,Ea=1,Ed=2,wd=3,Ad=4,i0=5;var Ms=100,r0=101,s0=102,a0=103,o0=104,l0=200,c0=201,h0=202,u0=203,Td=204,Rd=205,d0=206,f0=207,p0=208,m0=209,g0=210,_0=211,v0=212,x0=213,y0=214,tc=0,nc=1,ic=2,ha=3,rc=4,sc=5,ac=6,oc=7,Cd=0,S0=1,M0=2,Gi=0,Id=1,Pd=2,Ld=3,Dd=4,Nd=5,Fd=6,Ud=7;var Od=300,pr=301,Xr=302,Oo=303,Bo=304,lc=1e3,Di=1001,ua=1002,kt=1003,Bc=1004;var Bd=1005;var fn=1006,b0=1007;var mr=1008;var Kn=1009,kd=1010,zd=1011,wa=1012,kc=1013,yi=1014,ni=1015,Si=1016,zc=1017,Gc=1018,bs=1020,Gd=35902,Vd=35899,Hd=1021,Wd=1022,Mi=1023,Ui=1026,Vi=1027,Xd=1028,Vc=1029,qr=1030,Hc=1031;var Wc=1033,ko=33776,zo=33777,Go=33778,Vo=33779,Xc=35840,qc=35841,$c=35842,Yc=35843,Zc=36196,Kc=37492,jc=37496,Jc=37488,Qc=37489,Ho=37490,eh=37491,th=37808,nh=37809,ih=37810,rh=37811,sh=37812,ah=37813,oh=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,_h=36495,vh=36283,xh=36284,Wo=36285,yh=36286;var ho=2300,cc=2301,Jl=2302,fd=2303,pd=2400,md=2401,gd=2402;var E0=3200;var qd=0,w0=1,gr="",Xn="srgb",gs="srgb-linear",uo="linear",bt="srgb";var Ql=7680;var A0=519,T0=512,R0=513,C0=514,$d=515,I0=516,P0=517,Yd=518,Zd=519,L0=35044;var Kd="300 es",ti=2e3,fo=2001;function zx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gx.Float16Array=Float16Array);function Vx(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function da(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function D0(){let t=da("canvas");return t.style.display="block",t}var bm={},fa=null;function jd(...t){let e="THREE."+t.shift();fa?fa("log",e,...t):console.log(e,...t)}function N0(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ye(...t){t=N0(t);let e="THREE."+t.shift();if(fa)fa("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function qe(...t){t=N0(t);let e="THREE."+t.shift();if(fa)fa("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ni(...t){let e=t.join(" ");e in bm||(bm[e]=!0,Ye(...t))}function F0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var U0={[tc]:tc,[ic]:ac,[rc]:rc,[ha]:sc,[nc]:nc,[ac]:ic,[oc]:oc,[sc]:ha},Oi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gu=Math.PI/180,hc=180/Math.PI;function Aa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[t&255]+xn[t>>8&255]+xn[t>>16&255]+xn[t>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ct(t,e,n){return Math.max(e,Math.min(n,t))}function Hx(t,e){return(t%e+e)%e}function Vu(t,e,n){return(1-n)*t+n*e}function Sh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Jd(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wx(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Jd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Xx(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Jd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var le=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(d!==y||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),A=Math.sin(b);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[n]=o*g+h*d+l*f-c*u,e[n+1]=l*g+h*u+c*d-o*f,e[n+2]=c*g+h*f+o*u-l*d,e[n+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Em.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Em.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new U,Em=new Rn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=r[0],p=r[3],m=r[6],b=r[1],A=r[4],S=r[7],T=r[2],E=r[5],_=r[8];return s[0]=a*y+o*b+l*T,s[3]=a*p+o*A+l*E,s[6]=a*m+o*S+l*_,s[1]=c*y+h*b+d*T,s[4]=c*p+h*A+d*E,s[7]=c*m+h*S+d*_,s[2]=u*y+f*b+g*T,s[5]=u*p+f*A+g*E,s[8]=u*m+f*S+g*_,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=n*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=u*y,e[4]=(h*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(e,n)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-e)),this}translate(e,n){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new Je,wm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let t={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(r.r=ca(r.r),r.g=ca(r.g),r.b=ca(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gr?uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[gs]:{primaries:e,whitePoint:i,transfer:uo,toXYZ:wm,fromXYZ:Am,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:wm,fromXYZ:Am,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),t}var dt=qx();function ur(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ca(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Zs,uc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zs===void 0&&(Zs=da("canvas")),Zs.width=e.width,Zs.height=e.height;let r=Zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=da("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ur(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ur(n[i]/255)*255):n[i]=ur(n[i]);return{data:n,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xu(r[a].image)):s.push(Xu(r[a]))}else s=Xu(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Xu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?uc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Yx=0,qu=new U,Sn=class t extends Oi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Di,r=Di,s=fn,a=mr,o=Mi,l=Kn,c=t.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Aa(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Ye(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ye(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Od;Sn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=ct(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(c+1)/2,S=(f+1)/2,T=(m+1)/2,E=(h+u)/4,_=(d+y)/4,M=(g+p)/4;return A>S&&A>T?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=E/i,s=_/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=M/s),this.set(i,r,s,n),this}let b=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this.w=ct(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this.w=ct(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Oi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new pa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends dc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},po=class extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,p)}set(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/Ks.setFromMatrixColumn(e,0).length(),s=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+g*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=g+f*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;n[0]=u+y*o,n[4]=g*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-g,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;n[0]=l*h,n[4]=g*c-f,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=f*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*h,n[4]=y-u*d,n[8]=g*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+g,n[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-g,n[2]=g*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zx,e,Kx)}lookAt(e,n,i){let r=this.elements;return Hn.subVectors(e,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Fr.crossVectors(i,Hn),Fr.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Fr.crossVectors(i,Hn)),Fr.normalize(),wl.crossVectors(Hn,Fr),r[0]=Fr.x,r[4]=wl.x,r[8]=Hn.x,r[1]=Fr.y,r[5]=wl.y,r[9]=Hn.y,r[2]=Fr.z,r[6]=wl.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],p=i[10],m=i[14],b=i[3],A=i[7],S=i[11],T=i[15],E=r[0],_=r[4],M=r[8],N=r[12],R=r[1],F=r[5],G=r[9],D=r[13],B=r[2],W=r[6],$=r[10],I=r[14],H=r[3],O=r[7],Z=r[11],re=r[15];return s[0]=a*E+o*R+l*B+c*H,s[4]=a*_+o*F+l*W+c*O,s[8]=a*M+o*G+l*$+c*Z,s[12]=a*N+o*D+l*I+c*re,s[1]=h*E+d*R+u*B+f*H,s[5]=h*_+d*F+u*W+f*O,s[9]=h*M+d*G+u*$+f*Z,s[13]=h*N+d*D+u*I+f*re,s[2]=g*E+y*R+p*B+m*H,s[6]=g*_+y*F+p*W+m*O,s[10]=g*M+y*G+p*$+m*Z,s[14]=g*N+y*D+p*I+m*re,s[3]=b*E+A*R+S*B+T*H,s[7]=b*_+A*F+S*W+T*O,s[11]=b*M+A*G+S*$+T*Z,s[15]=b*N+A*D+S*I+T*re,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],b=l*f-c*u,A=o*f-c*d,S=o*u-l*d,T=a*f-c*h,E=a*u-l*h,_=a*d-o*h;return n*(y*b-p*A+m*S)-i*(g*b-p*T+m*E)+r*(g*A-y*T+m*_)-s*(g*S-y*E+p*_)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],b=n*o-i*a,A=n*l-r*a,S=n*c-s*a,T=i*l-r*o,E=i*c-s*o,_=r*c-s*l,M=h*y-d*g,N=h*p-u*g,R=h*m-f*g,F=d*p-u*y,G=d*m-f*y,D=u*m-f*p,B=b*D-A*G+S*F+T*R-E*N+_*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return e[0]=(o*D-l*G+c*F)*W,e[1]=(r*G-i*D-s*F)*W,e[2]=(y*_-p*E+m*T)*W,e[3]=(u*E-d*_-f*T)*W,e[4]=(l*R-a*D-c*N)*W,e[5]=(n*D-r*R+s*N)*W,e[6]=(p*S-g*_-m*A)*W,e[7]=(h*_-u*S+f*A)*W,e[8]=(a*G-o*R+c*M)*W,e[9]=(i*R-n*G-s*M)*W,e[10]=(g*E-y*S+m*b)*W,e[11]=(d*S-h*E-f*b)*W,e[12]=(o*N-a*F-l*M)*W,e[13]=(n*F-i*N+r*M)*W,e[14]=(y*A-g*T-p*b)*W,e[15]=(h*T-d*A+u*b)*W,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,y=a*h,p=a*d,m=o*d,b=l*c,A=l*h,S=l*d,T=i.x,E=i.y,_=i.z;return r[0]=(1-(y+m))*T,r[1]=(f+S)*T,r[2]=(g-A)*T,r[3]=0,r[4]=(f-S)*E,r[5]=(1-(u+m))*E,r[6]=(p+b)*E,r[7]=0,r[8]=(g+A)*_,r[9]=(p-b)*_,r[10]=(1-(u+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ks.set(r[0],r[1],r[2]).length(),o=Ks.set(r[4],r[5],r[6]).length(),l=Ks.set(r[8],r[9],r[10]).length();s<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,d=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,n.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=ti,l=!1){let c=this.elements,h=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===ti)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===fo)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ti,l=!1){let c=this.elements,h=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===ti)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===fo)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ks=new U,mi=new It,Zx=new U(0,0,0),Kx=new U(1,1,1),Fr=new U,wl=new U,Hn=new U,Tm=new It,Rm=new Rn,Bi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jx=0,Cm=new U,js=new Rn,sr=new It,Al=new U,io=new U,Jx=new U,Qx=new Rn,Im=new U(1,0,0),Pm=new U(0,1,0),Lm=new U(0,0,1),Dm={type:"added"},ey={type:"removed"},Js={type:"childadded",child:null},$u={type:"childremoved",child:null},Yu=!0,Zu=!0,ki=class t extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,n=new Bi,i=new Rn,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new Je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Yu,this.matrixWorldAutoUpdate=Zu,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return js.setFromAxisAngle(e,n),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,n){return js.setFromAxisAngle(e,n),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,n){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Al.copy(e):Al.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(io,Al,this.up):sr.lookAt(Al,io,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),js.setFromRotationMatrix(sr),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Js.child=e,this.dispatchEvent(Js),Js.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ey),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu=e}};ki.DEFAULT_UP=new U(0,1,0);var hr=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=n.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Ku(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var gt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=dt.workingColorSpace){if(e=Hx(e,1),n=ct(n,0,1),i=ct(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Ku(a,s,e+1/3),this.g=Ku(a,s,e),this.b=Ku(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,n=Xn){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Xn){let i=O0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return dt.workingToColorSpace(yn.copy(this),e),Math.round(ct(yn.r*255,0,255))*65536+Math.round(ct(yn.g*255,0,255))*256+Math.round(ct(yn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(yn.copy(this),n);let i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Xn){dt.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b;return e!==Xn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+n,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(gi),e.getHSL(hs),gi.s===0&&(gi.h=hs.h),hs.s===0&&(hs.h=gi.h);let i=Vu(gi.h,hs.h,n),r=Vu(gi.s,hs.s,n),s=Vu(gi.l,hs.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new gt;gt.NAMES=O0;var go=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},_i=new U,ar=new U,ju=new U,or=new U,Qs=new U,ea=new U,Nm=new U,Ju=new U,Qu=new U,ed=new U,td=new Dt,nd=new Dt,id=new Dt,_o=class t{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),_i.subVectors(e,n),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){_i.subVectors(r,n),ar.subVectors(i,n),ju.subVectors(e,n);let a=_i.dot(_i),o=_i.dot(ar),l=_i.dot(ju),c=ar.dot(ar),h=ar.dot(ju),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,or.x),l.addScaledVector(a,or.y),l.addScaledVector(o,or.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return td.setScalar(0),nd.setScalar(0),id.setScalar(0),td.fromBufferAttribute(e,n),nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(td,s.x),a.addScaledVector(nd,s.y),a.addScaledVector(id,s.z),a}static isFrontFacing(e,n,i,r){return _i.subVectors(i,n),ar.subVectors(e,n),_i.cross(ar).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),_i.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Qs.subVectors(r,i),ea.subVectors(s,i),Ju.subVectors(e,i);let l=Qs.dot(Ju),c=ea.dot(Ju);if(l<=0&&c<=0)return n.copy(i);Qu.subVectors(e,r);let h=Qs.dot(Qu),d=ea.dot(Qu);if(h>=0&&d<=h)return n.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Qs,a);ed.subVectors(e,s);let f=Qs.dot(ed),g=ea.dot(ed);if(g>=0&&f<=g)return n.copy(s);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(ea,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Nm.subVectors(s,r),o=(d-h)/(d-h+(f-g)),n.copy(r).addScaledVector(Nm,o);let m=1/(p+y+u);return a=y*m,o=u*m,n.copy(i).addScaledVector(Qs,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kr=class{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),Rl.subVectors(this.max,ro),ta.subVectors(e.a,ro),na.subVectors(e.b,ro),ia.subVectors(e.c,ro),!rd(ny,ta,na,ia,Rl)))return!1;Ur.subVectors(na,ta),Or.subVectors(ia,na),us.subVectors(ta,ia);let n=[0,-Ur.z,Ur.y,0,-Or.z,Or.y,0,-us.z,us.y,Ur.z,0,-Ur.x,Or.z,0,-Or.x,us.z,0,-us.x,-Ur.y,Ur.x,0,-Or.y,Or.x,0,-us.y,us.x,0];return rd(n,ta,na,ia,Rl)?(Cl.crossVectors(Ur,Or),n=[Cl.x,Cl.y,Cl.z],rd(n,ta,na,ia,Rl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lr=[new U,new U,new U,new U,new U,new U,new U,new U],vi=new U,Tl=new kr,ta=new U,na=new U,ia=new U,Ur=new U,Or=new U,us=new U,ro=new U,Rl=new U,Cl=new U,ds=new U,ny=[1,0,0,0,1,0,0,0,1];function rd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ds.fromArray(t,s);let o=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),l=e.dot(ds),c=n.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jt=new U,Il=new le,iy=0,Fi=class extends Oi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=L0,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Jd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Il.fromBufferAttribute(this,n),Il.applyMatrix3(e),this.setXY(n,Il.x,Il.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Wx(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Xx(e,this.array)}};var vo=class extends Fi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var xo=class extends Fi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var dn=class extends Fi{constructor(e,n,i){super(new Float32Array(e),n,i)}},ry=new kr,so=new U,sd=new U,ga=class{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):ry.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(sd)),this.expandByPoint(so.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sy=0,ei=new It,ad=new ki,ra=new U,Wn=new kr,ao=new kr,Pi=new U,Pl=new U,Ll=new U,zi=class t extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zx(e)?xo:vo)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,n,i){return ei.makeTranslation(e,n,i),this.applyMatrix4(ei),this}scale(e,n,i){return ei.makeScale(e,n,i),this.applyMatrix4(ei),this}lookAt(e){return ad.lookAt(e),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,Wn.min),Ll.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ga);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];ao.setFromBufferAttribute(o),this.morphTargetsRelative?(Pl.addVectors(Wn.min,ao.min),Ll.addVectors(Wn.max,ao.max),Wn.expandByPoint(Pl),Wn.expandByPoint(Ll)):(Wn.expandByPoint(ao.min),Wn.expandByPoint(ao.max))}Wn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pi));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(e,c),Pi.add(ra)),r=Math.max(r,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let h=new U,d=new U,u=new U,f=new le,g=new le,y=new le,p=new U,m=new U;function b(N,R,F){c[N]=c[R]=c[F]=1,h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,F),f.fromBufferAttribute(s,N),g.fromBufferAttribute(s,R),y.fromBufferAttribute(s,F),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let G=1/(g.x*y.y-y.x*g.y);isFinite(G)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(G),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(G),o[N].add(p),o[R].add(p),o[F].add(p),l[N].add(m),l[R].add(m),l[F].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,R=A.length;N<R;++N){let F=A[N],G=F.start,D=F.count;for(let B=G,W=Math.min(e.count,G+D);B<W;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new U,T=new U,E=new U,_=new U;function M(N){E.fromBufferAttribute(r,N),_.copy(E);let R=o[N];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),T.crossVectors(_,R);let G=T.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,G)}for(let N=0,R=i.count;N<R;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Fi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,p),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Pi.fromBufferAttribute(e,n),Pi.normalize(),e.setXYZ(n,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Fi(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var od=new U,ay=new U,oy=new Je,xi=class{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=od.subVectors(i,n).cross(ay.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(od),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||oy.getNormalMatrix(e),r=this.coplanarPoint(od).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ly=0,_s=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=Ea,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Rd,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ql,this.stencilZFail=Ql,this.stencilZPass=Ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Ye(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ye(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cr=new U,ld=new U,Dl=new U,Nl=new U,pc=class{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=cr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,n),cr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ld.copy(e).add(n).multiplyScalar(.5),Dl.copy(n).sub(e).normalize(),Nl.copy(this.origin).sub(ld);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Dl),o=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ld).addScaledVector(Dl,u),f}intersectSphere(e,n){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);let i=cr.dot(this.direction),r=cr.dot(cr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=n.x-a.x,y=n.y-a.y,p=n.z-a.z,m=i.x-a.x,b=i.y-a.y,A=i.z-a.z,S=Math.abs(l),T=Math.abs(c),E=Math.abs(h),_,M,N,R,F,G,D,B,W,$,I,H;if(S>=T&&S>=E?(N=l,G=d,W=g,H=m,l>=0?(_=c,M=h,R=u,F=f,D=y,B=p,$=b,I=A):(_=h,M=c,R=f,F=u,D=p,B=y,$=A,I=b)):T>=E?(N=c,G=u,W=y,H=b,c>=0?(_=h,M=l,R=f,F=d,D=p,B=g,$=A,I=m):(_=l,M=h,R=d,F=f,D=g,B=p,$=m,I=A)):(N=h,G=f,W=p,H=A,h>=0?(_=l,M=c,R=d,F=u,D=g,B=y,$=m,I=b):(_=c,M=l,R=u,F=d,D=y,B=g,$=b,I=m)),N===0)return null;let O=_/N,Z=M/N,re=1/N,ve=R-O*G,ze=F-Z*G,q=D-O*W,ue=B-Z*W,Ee=$-O*H,Ue=I-Z*H,pe=Ee*ue-Ue*q,Be=ve*Ue-ze*Ee,wt=q*ze-ue*ve;if(r){if(pe<0||Be<0||wt<0)return null}else if((pe<0||Be<0||wt<0)&&(pe>0||Be>0||wt>0))return null;let ke=pe+Be+wt;if(ke===0)return null;let nt=re*(pe*G+Be*W+wt*H);return(ke>0?nt<0:nt>0)?null:this.at(nt/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_a=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fm=new It,fs=new pc,Fl=new ga,Um=new U,Ul=new U,Ol=new U,Bl=new U,Om=new U,Bm=new U,km=new U,kl=new le,zl=new le,Gl=new le,cd=new Dt,Vl=new Dt,zm=new U,Hl=new U,pn=class extends ki{constructor(e=new zi,n=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(a&&l){Vl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(cd.fromBufferAttribute(a[c],n),o?Vl.addScaledVector(cd,d):Vl.addScaledVector(cd.sub(i),d))}i.add(Vl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(Fl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Fl,Um)===null||fs.origin.distanceToSquared(Um)>(e.far-e.near)**2))&&(Fm.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,fs)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,T=A;S<T;S+=3){let E=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);r=Wl(this,m,e,i,c,h,d,E,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let b=o.getX(p),A=o.getX(p+1),S=o.getX(p+2);r=Wl(this,a,e,i,c,h,d,b,A,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,T=A;S<T;S+=3){let E=S,_=S+1,M=S+2;r=Wl(this,m,e,i,c,h,d,E,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let b=p,A=p+1,S=p+2;r=Wl(this,a,e,i,c,h,d,b,A,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}};function cy(t,e,n,i,r,s,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Wr,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Hl);return c<n.near||c>n.far?null:{distance:c,point:Hl.clone(),object:t}}function Wl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,Ul),t.getVertexAttribute("position",l,Ol),t.getVertexAttribute("position",c,Bl);let h=cy(t,e,n,i,Ul,Ol,Bl,zm);if(h){let d=new U;_o.getBarycoord(zm,Ul,Ol,Bl,d),r&&(t.getVertexAttribute("uv",o,kl),t.getVertexAttribute("uv",l,zl),t.getVertexAttribute("uv",c,Gl),h.uv=new le().addScaledVector(kl,d.x).addScaledVector(zl,d.y).addScaledVector(Gl,d.z)),s&&(t.getVertexAttribute("uv1",o,kl),t.getVertexAttribute("uv1",l,zl),t.getVertexAttribute("uv1",c,Gl),h.uv1=new le().addScaledVector(kl,d.x).addScaledVector(zl,d.y).addScaledVector(Gl,d.z)),a&&(t.getVertexAttribute("normal",o,Om),t.getVertexAttribute("normal",l,Bm),t.getVertexAttribute("normal",c,km),h.normal=new U().addScaledVector(Om,d.x).addScaledVector(Bm,d.y).addScaledVector(km,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};_o.getNormal(Ul,Ol,Bl,u.normal),h.face=u,h.barycoord=d}return h}var mc=class extends Sn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=kt,h=kt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=new ga,hy=new le(.5,.5),Xl=new U,vs=class{constructor(e=new xi,n=new xi,i=new xi,r=new xi,s=new xi,a=new xi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ti,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],y=s[9],p=s[10],m=s[11],b=s[12],A=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,m-g,T-b).normalize(),r[1].setComponents(c+a,f+h,m+g,T+b).normalize(),r[2].setComponents(c+o,f+d,m+y,T+A).normalize(),r[3].setComponents(c-o,f-d,m-y,T-A).normalize(),i)r[4].setComponents(l,u,p,S).normalize(),r[5].setComponents(c-l,f-u,m-p,T-S).normalize();else if(r[4].setComponents(c-l,f-u,m-p,T-S).normalize(),n===ti)r[5].setComponents(c+l,f+u,m+p,T+S).normalize();else if(n===fo)r[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let n=hy.distanceTo(e.center);return ps.radius=.7071067811865476+n,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Xl.x=r.normal.x>0?e.max.x:e.min.x,Xl.y=r.normal.y>0?e.max.y:e.min.y,Xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gm=new It,gc=class t{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];Gm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new vs),i[r].setFromProjectionMatrix(Gm,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new vs),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var yo=class extends Sn{constructor(e=[],n=pr,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Sn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class extends Sn{constructor(e,n,i=yi,r,s,a,o=kt,l=kt,c,h=Ui,d=1){if(h!==Ui&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:d};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},So=class extends dr{constructor(e,n=yi,i=pr,r,s,a=kt,o=kt,l,c=Ui){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zr=class t extends zi{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(d,2));function g(y,p,m,b,A,S,T,E,_,M,N){let R=S/_,F=T/M,G=S/2,D=T/2,B=E/2,W=_+1,$=M+1,I=0,H=0,O=new U;for(let Z=0;Z<$;Z++){let re=Z*F-D;for(let ve=0;ve<W;ve++){let ze=ve*R-G;O[y]=ze*b,O[p]=re*A,O[m]=B,c.push(O.x,O.y,O.z),O[y]=0,O[p]=0,O[m]=E>0?1:-1,h.push(O.x,O.y,O.z),d.push(ve/_),d.push(1-Z/M),I+=1}}for(let Z=0;Z<M;Z++)for(let re=0;re<_;re++){let ve=u+re+W*Z,ze=u+re+W*(Z+1),q=u+(re+1)+W*(Z+1),ue=u+(re+1)+W*Z;l.push(ve,ze,ue),l.push(ze,q,ue),H+=6}o.addGroup(f,H,N),f+=H,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bo=class t extends zi{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,y=[],p=i/2,m=0;b(),a===!1&&(e>0&&A(!0),n>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new dn(d,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(f,2));function b(){let S=new U,T=new U,E=0,_=(n-e)/i;for(let M=0;M<=s;M++){let N=[],R=M/s,F=R*(n-e)+e;for(let G=0;G<=r;G++){let D=G/r,B=D*l+o,W=Math.sin(B),$=Math.cos(B);T.x=F*W,T.y=-R*i+p,T.z=F*$,d.push(T.x,T.y,T.z),S.set(W,_,$).normalize(),u.push(S.x,S.y,S.z),f.push(D,1-R),N.push(g++)}y.push(N)}for(let M=0;M<r;M++)for(let N=0;N<s;N++){let R=y[N][M],F=y[N+1][M],G=y[N+1][M+1],D=y[N][M+1];(e>0||N!==0)&&(h.push(R,F,D),E+=3),(n>0||N!==s-1)&&(h.push(F,G,D),E+=3)}c.addGroup(m,E,0),m+=E}function A(S){let T=g,E=new le,_=new U,M=0,N=S===!0?e:n,R=S===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let F=g;for(let G=0;G<=r;G++){let B=G/r*l+o,W=Math.cos(B),$=Math.sin(B);_.x=N*$,_.y=p*R,_.z=N*W,d.push(_.x,_.y,_.z),u.push(0,R,0),E.x=W*.5+.5,E.y=$*.5*R+.5,f.push(E.x,E.y),g++}for(let G=0;G<r;G++){let D=T+G,B=F+G;S===!0?h.push(B,B+1,D):h.push(B+1,B,D),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new le:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new U,r=[],s=[],a=[],o=new U,l=new It;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends $n{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new le){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends va{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qd(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var Vm=new U,Hm=new U,hd=new Qd,ud=new Qd,dd=new Qd,vc=class extends $n{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Hm.subVectors(r[0],r[1]).add(r[0]),c=Hm);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Vm.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Vm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),hd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),ud.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),dd.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ud.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dd.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(hd.calc(l),ud.calc(l),dd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wm(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function uy(t,e){let n=1-t;return n*n*e}function dy(t,e){return 2*(1-t)*t*e}function fy(t,e){return t*t*e}function lo(t,e,n,i){return uy(t,e)+dy(t,n)+fy(t,i)}function py(t,e){let n=1-t;return n*n*n*e}function my(t,e){let n=1-t;return 3*n*n*t*e}function gy(t,e){return 3*(1-t)*t*t*e}function _y(t,e){return t*t*t*e}function co(t,e,n,i,r){return py(t,e)+my(t,n)+gy(t,i)+_y(t,r)}var Eo=class extends $n{constructor(e=new le,n=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new le){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(co(e,r.x,s.x,a.x,o.x),co(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends $n{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(co(e,r.x,s.x,a.x,o.x),co(e,r.y,s.y,a.y,o.y),co(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends $n{constructor(e=new le,n=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new le){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends $n{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends $n{constructor(e=new le,n=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new le){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(lo(e,r.x,s.x,a.x),lo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends $n{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(lo(e,r.x,s.x,a.x),lo(e,r.y,s.y,a.y),lo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new le){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Wm(o,l.x,c.x,h.x,d.x),Wm(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new le().fromArray(r))}return this}},_d=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:vc,CubicBezierCurve:Eo,CubicBezierCurve3:xc,EllipseCurve:va,LineCurve:wo,LineCurve3:yc,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Sc,SplineCurve:To}),Mc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _d[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new _d[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ro=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new wo(this.currentPoint.clone(),new le(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Ao(this.currentPoint.clone(),new le(e,n),new le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Eo(this.currentPoint.clone(),new le(e,n),new le(i,r),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new To(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new va(e,n,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xa=class extends Ro{constructor(e){super(e),this.uuid=Aa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Ro().fromJSON(r))}return this}};function vy(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=B0(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=by(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,d=l;for(let u=n;u<r;u+=n){let f=t[u],g=t[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Co(s,a,n,o,l,c,0),a}function B0(t,e,n,i,r){let s;if(r===Ny(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Xm(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Xm(a/i|0,t[a],t[a+1],s);return s&&ya(s,s.next)&&(Po(s),s=s.next),s}function ys(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ya(n,n.next)||Bt(n.prev,n,n.next)===0)){if(Po(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Co(t,e,n,i,r,s,a){if(!t)return;!a&&s&&Ry(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?yy(t,i,r,s):xy(t)){e.push(l.i,t.i,c.i),Po(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Sy(ys(t),e),Co(t,e,n,i,r,s,2)):a===2&&My(t,e,n,i,r,s):Co(ys(t),e,n,i,r,s,1);break}}}function xy(t){let e=t.prev,n=t,i=t.next;if(Bt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&oo(r,o,s,l,a,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yy(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Bt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),m=vd(f,g,e,n,i),b=vd(y,p,e,n,i),A=t.prevZ,S=t.nextZ;for(;A&&A.z>=m&&S&&S.z<=b;){if(A.x>=f&&A.x<=y&&A.y>=g&&A.y<=p&&A!==r&&A!==a&&oo(o,h,l,d,c,u,A.x,A.y)&&Bt(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=y&&S.y>=g&&S.y<=p&&S!==r&&S!==a&&oo(o,h,l,d,c,u,S.x,S.y)&&Bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=y&&A.y>=g&&A.y<=p&&A!==r&&A!==a&&oo(o,h,l,d,c,u,A.x,A.y)&&Bt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=y&&S.y>=g&&S.y<=p&&S!==r&&S!==a&&oo(o,h,l,d,c,u,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sy(t,e){let n=t;do{let i=n.prev,r=n.next.next;!ya(i,r)&&z0(i,n,n.next,r)&&Io(i,r)&&Io(r,i)&&(e.push(i.i,n.i,r.i),Po(n),Po(n.next),n=t=r),n=n.next}while(n!==t);return ys(n)}function My(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Py(a,o)){let l=G0(a,o);a=ys(a,a.next),l=ys(l,l.next),Co(a,e,n,i,r,s,0),Co(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function by(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=B0(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Iy(c))}r.sort(Ey);for(let s=0;s<r.length;s++)n=wy(r[s],n);return n}function Ey(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function wy(t,e){let n=Ay(t,e);if(!n)return e;let i=G0(n,t);return ys(i,i.next),ys(n,n.next)}function Ay(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(ya(t,n))return n;do{if(ya(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>s&&(s=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&k0(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let d=Math.abs(r-n.y)/(i-n.x);Io(n,t)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&Ty(a,n)))&&(a=n,h=d)}n=n.next}while(n!==o);return a}function Ty(t,e){return Bt(t.prev,t,e.prev)<0&&Bt(e.next,t,t.next)<0}function Ry(t,e,n,i){let r=t;do r.z===0&&(r.z=vd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Cy(r)}function Cy(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function vd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Iy(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function k0(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function oo(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&k0(t,e,n,i,r,s,a,o)}function Py(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Ly(t,e)&&(Io(t,e)&&Io(e,t)&&Dy(t,e)&&(Bt(t.prev,t,e.prev)||Bt(t,e.prev,e))||ya(t,e)&&Bt(t.prev,t,t.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ya(t,e){return t.x===e.x&&t.y===e.y}function z0(t,e,n,i){let r=$l(Bt(t,e,n)),s=$l(Bt(t,e,i)),a=$l(Bt(n,i,t)),o=$l(Bt(n,i,e));return!!(r!==s&&a!==o||r===0&&ql(t,n,e)||s===0&&ql(t,i,e)||a===0&&ql(n,t,i)||o===0&&ql(n,e,i))}function ql(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function $l(t){return t>0?1:t<0?-1:0}function Ly(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&z0(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Io(t,e){return Bt(t.prev,t,t.next)<0?Bt(t,e,t.next)>=0&&Bt(t,t.prev,e)>=0:Bt(t,e,t.prev)<0||Bt(t,t.next,e)<0}function Dy(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function G0(t,e){let n=xd(t.i,t.x,t.y),i=xd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Xm(t,e,n,i){let r=xd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Po(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function xd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ny(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var yd=class{static triangulate(e,n,i=2){return vy(e,n,i)}},ms=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];qm(e),$m(i,e);let a=e.length;n.forEach(qm);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,$m(i,n[l]);let o=yd.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function qm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function $m(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Lo=class t extends zi{constructor(e=new xa([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dn(r,3)),this.setAttribute("uv",new dn(s,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:f-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,p=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,b=n.UVGenerator!==void 0?n.UVGenerator:Fy,A,S=!1,T,E,_,M;if(m){A=m.getSpacedPoints(h),S=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,Q),E=new U,_=new U,M=new U}u||(p=0,f=0,g=0,y=0);let N=o.extractPoints(c),R=N.shape,F=N.holes;!ms.isClockWise(R)&&(R=R.reverse());for(let Q=0,ee=F.length;Q<ee;Q++){let se=F[Q];ms.isClockWise(se)&&(F[Q]=se.reverse())}function D(Q){let se=10000000000000001e-36,Ae=Q[0];for(let de=1;de<=Q.length;de++){let Ke=de%Q.length,Le=Q[Ke],tt=Le.x-Ae.x,ht=Le.y-Ae.y,xt=tt*tt+ht*ht,L=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Ae.x),Math.abs(Ae.y)),Kt=se*L*L;if(xt<=Kt){Q.splice(Ke,1),de--;continue}Ae=Le}}D(R),F.forEach(D);let B=F.length,W=R;for(let Q=0;Q<B;Q++){let ee=F[Q];R=R.concat(ee)}function $(Q,ee,se){return ee||qe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ee,se)}let I=R.length;function H(Q,ee,se){let Ae,de,Ke,Le=Q.x-ee.x,tt=Q.y-ee.y,ht=se.x-Q.x,xt=se.y-Q.y,L=Le*Le+tt*tt,Kt=Le*xt-tt*ht;if(Math.abs(Kt)>Number.EPSILON){let ot=Math.sqrt(L),Tt=Math.sqrt(ht*ht+xt*xt),ce=ee.x-tt/ot,Gt=ee.y+Le/ot,We=se.x-xt/Tt,je=se.y+ht/Tt,w=((We-ce)*xt-(je-Gt)*ht)/(Le*xt-tt*ht);Ae=ce+Le*w-Q.x,de=Gt+tt*w-Q.y;let v=Ae*Ae+de*de;if(v<=2)return new le(Ae,de);Ke=Math.sqrt(v/2)}else{let ot=!1;Le>Number.EPSILON?ht>Number.EPSILON&&(ot=!0):Le<-Number.EPSILON?ht<-Number.EPSILON&&(ot=!0):Math.sign(tt)===Math.sign(xt)&&(ot=!0),ot?(Ae=-tt,de=Le,Ke=Math.sqrt(L)):(Ae=Le,de=tt,Ke=Math.sqrt(L/2))}return new le(Ae/Ke,de/Ke)}let O=[];for(let Q=0,ee=W.length,se=ee-1,Ae=Q+1;Q<ee;Q++,se++,Ae++)se===ee&&(se=0),Ae===ee&&(Ae=0),O[Q]=H(W[Q],W[se],W[Ae]);let Z=[],re,ve=O.concat();for(let Q=0,ee=B;Q<ee;Q++){let se=F[Q];re=[];for(let Ae=0,de=se.length,Ke=de-1,Le=Ae+1;Ae<de;Ae++,Ke++,Le++)Ke===de&&(Ke=0),Le===de&&(Le=0),re[Ae]=H(se[Ae],se[Ke],se[Le]);Z.push(re),ve=ve.concat(re)}let ze;if(p===0)ze=ms.triangulateShape(W,F);else{let Q=[],ee=[];for(let se=0;se<p;se++){let Ae=se/p,de=f*Math.cos(Ae*Math.PI/2),Ke=g*Math.sin(Ae*Math.PI/2)+y;for(let Le=0,tt=W.length;Le<tt;Le++){let ht=$(W[Le],O[Le],Ke);Be(ht.x,ht.y,-de),Ae===0&&Q.push(ht)}for(let Le=0,tt=B;Le<tt;Le++){let ht=F[Le];re=Z[Le];let xt=[];for(let L=0,Kt=ht.length;L<Kt;L++){let ot=$(ht[L],re[L],Ke);Be(ot.x,ot.y,-de),Ae===0&&xt.push(ot)}Ae===0&&ee.push(xt)}}ze=ms.triangulateShape(Q,ee)}let q=ze.length,ue=g+y;for(let Q=0;Q<I;Q++){let ee=u?$(R[Q],ve[Q],ue):R[Q];S?(_.copy(T.normals[0]).multiplyScalar(ee.x),E.copy(T.binormals[0]).multiplyScalar(ee.y),M.copy(A[0]).add(_).add(E),Be(M.x,M.y,M.z)):Be(ee.x,ee.y,0)}for(let Q=1;Q<=h;Q++)for(let ee=0;ee<I;ee++){let se=u?$(R[ee],ve[ee],ue):R[ee];S?(_.copy(T.normals[Q]).multiplyScalar(se.x),E.copy(T.binormals[Q]).multiplyScalar(se.y),M.copy(A[Q]).add(_).add(E),Be(M.x,M.y,M.z)):Be(se.x,se.y,d/h*Q)}for(let Q=p-1;Q>=0;Q--){let ee=Q/p,se=f*Math.cos(ee*Math.PI/2),Ae=g*Math.sin(ee*Math.PI/2)+y;for(let de=0,Ke=W.length;de<Ke;de++){let Le=$(W[de],O[de],Ae);Be(Le.x,Le.y,d+se)}for(let de=0,Ke=F.length;de<Ke;de++){let Le=F[de];re=Z[de];for(let tt=0,ht=Le.length;tt<ht;tt++){let xt=$(Le[tt],re[tt],Ae);S?Be(xt.x,xt.y+A[h-1].y,A[h-1].x+se):Be(xt.x,xt.y,d+se)}}}Ee(),Ue();function Ee(){let Q=r.length/3;if(u){let ee=0,se=I*ee;for(let Ae=0;Ae<q;Ae++){let de=ze[Ae];wt(de[2]+se,de[1]+se,de[0]+se)}ee=h+p*2,se=I*ee;for(let Ae=0;Ae<q;Ae++){let de=ze[Ae];wt(de[0]+se,de[1]+se,de[2]+se)}}else{for(let ee=0;ee<q;ee++){let se=ze[ee];wt(se[2],se[1],se[0])}for(let ee=0;ee<q;ee++){let se=ze[ee];wt(se[0]+I*h,se[1]+I*h,se[2]+I*h)}}i.addGroup(Q,r.length/3-Q,0)}function Ue(){let Q=r.length/3,ee=0;pe(W,ee),ee+=W.length;for(let se=0,Ae=F.length;se<Ae;se++){let de=F[se];pe(de,ee),ee+=de.length}i.addGroup(Q,r.length/3-Q,1)}function pe(Q,ee){let se=Q.length;for(;--se>=0;){let Ae=se,de=se-1;de<0&&(de=Q.length-1);for(let Ke=0,Le=h+p*2;Ke<Le;Ke++){let tt=I*Ke,ht=I*(Ke+1),xt=ee+Ae+tt,L=ee+de+tt,Kt=ee+de+ht,ot=ee+Ae+ht;ke(xt,L,Kt,ot)}}}function Be(Q,ee,se){l.push(Q),l.push(ee),l.push(se)}function wt(Q,ee,se){nt(Q),nt(ee),nt(se);let Ae=r.length/3,de=b.generateTopUV(i,r,Ae-3,Ae-2,Ae-1);Qe(de[0]),Qe(de[1]),Qe(de[2])}function ke(Q,ee,se,Ae){nt(Q),nt(ee),nt(Ae),nt(ee),nt(se),nt(Ae);let de=r.length/3,Ke=b.generateSideWallUV(i,r,de-6,de-3,de-2,de-1);Qe(Ke[0]),Qe(Ke[1]),Qe(Ke[3]),Qe(Ke[1]),Qe(Ke[2]),Qe(Ke[3])}function nt(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Qe(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Uy(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new _d[r.type]().fromJSON(r)),new t(i,e.options)}},Fy={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new le(s,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],g=e[r*3+2],y=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(u,1-g),new le(y,1-m)]:[new le(o,1-l),new le(h,1-d),new le(f,1-g),new le(p,1-m)]}};function Uy(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var fr=class t extends zi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=n/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let b=m*u-a;for(let A=0;A<c;A++){let S=A*d-s;g.push(S,-b,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let A=b+c*m,S=b+c*(m+1),T=b+1+c*(m+1),E=b+1+c*m;f.push(A,S,E),f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(y,3)),this.setAttribute("uv",new dn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function Es(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(Ym(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Ym(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function bn(t){let e={};for(let n=0;n<t.length;n++){let i=Es(t[n]);for(let r in i)e[r]=i[r]}return e}function Ym(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Oy(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ef(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var V0={clone:Es,merge:bn},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Oy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new It().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ec=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Yl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Gr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends Gr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case md:s=e,o=2*n-i;break;case gd:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:a=e,l=2*i-n;break;case gd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-n)/(r-n),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,b=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,A=(-1-f)*p+(1.5+f)*y+.5*g,S=f*p-f*y;for(let T=0;T!==o;++T)s[T]=m*a[h+T]+b*a[c+T]+A*a[l+T]+S*a[d+T];return s}},Tc=class extends Gr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Rc=class extends Gr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends Gr{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-n)/(r-n),y=1-g;for(let p=0;p!==o;++p)s[p]=a[c+p]*y+a[l+p]*g;return s}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*u+g*2,b=d[m],A=d[m+1],S=e*u+g*2,T=h[S],E=h[S+1],_=Gy(i,n,b,T,r);s[g]=H0(_,y,A,E,p)}return s}};function H0(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function zy(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function Gy(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=H0(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=zy(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Yn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(n,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Yl(e.settings)&&(i.settings={inTangents:sa(e.settings.inTangents,Array),outTangents:sa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case ho:n=this.InterpolantFactoryMethodDiscrete;break;case cc:n=this.InterpolantFactoryMethodLinear;break;case Jl:n=this.InterpolantFactoryMethodSmooth;break;case fd:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;Yl(this.settings)&&(Zm(this.settings.inTangents,e),Zm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;Yl(this.settings)&&(Km(this.settings.inTangents,e),Km(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Vx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let y=n[d+g];if(y!==n[u+g]||y!==n[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,Yl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Zm(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Km(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=cc;var Vr=class extends Yn{constructor(e,n,i){super(e,n,i)}};Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=ho;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Yn{constructor(e,n,i,r){super(e,n,i,r)}};Ic.prototype.ValueTypeName="color";var Pc=class extends Yn{constructor(e,n,i,r){super(e,n,i,r)}};Pc.prototype.ValueTypeName="number";var Lc=class extends Gr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Do=class extends Yn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends Yn{constructor(e,n,i){super(e,n,i)}};Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=ho;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Yn{constructor(e,n,i,r){super(e,n,i,r)}};Dc.prototype.ValueTypeName="vector";var ec={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(jm(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!jm(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function jm(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W0=new Nc,Sa=class{constructor(e){this.manager=e!==void 0?e:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=new WeakMap,Fc=class extends Sa{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ec.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let d=aa.get(a);d===void 0&&(d=[],aa.set(a,d)),d.push({onLoad:n,onError:r})}return a}let o=da("img");function l(){h(),n&&n(this);let d=aa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}aa.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),ec.remove(`image:${e}`);let u=aa.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}aa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ec.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var No=class extends Sa{constructor(e){super(e)}load(e,n,i,r){let s=new Sn,a=new Fc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}};var Zl=new U,Kl=new Rn,Li=new U,Fo=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,Kl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Kl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Zl,Kl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Kl,Li.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Br=new U,Jm=new le,Qm=new le,Tn=class extends Fo{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=hc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(Gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,n){return this.getViewBounds(e,Jm,Qm),n.subVectors(Qm,Jm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Gu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Uc=class extends Fo{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var oa=-90,la=1,Ma=class extends ki{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(oa,la,e,n);r.layers=this.layers,this.add(r);let s=new Tn(oa,la,e,n);s.layers=this.layers,this.add(s);let a=new Tn(oa,la,e,n);a.layers=this.layers,this.add(a);let o=new Tn(oa,la,e,n);o.layers=this.layers,this.add(o);let l=new Tn(oa,la,e,n);l.layers=this.layers,this.add(l);let c=new Tn(oa,la,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oc=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tf="\\[\\]\\.:\\/",Vy=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",Hy="[^"+tf.replace("\\.","")+"]",Wy=/((?:WC+[\/:])*)/.source.replace("WC",nf),Xy=/(WCOD+)?/.source.replace("WCOD",Hy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Yy=new RegExp("^"+Wy+Xy+qy+$y+"$"),Zy=["material","materials","bones","map"],jl=["__proto__","constructor","prototype"],Sd=class{constructor(e,n,i){let r=i||Lt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Lt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let n=Yy.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Zy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(jl.includes(i)||jl.includes(n.objectIndex)||jl.includes(r)||jl.includes(s)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Sd;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UA=new Float32Array(1);var Md=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};function rf(t,e,n,i){let r=Ky(i);switch(n){case Hd:return t*e;case Xd:return t*e/r.components*r.byteLength;case Vc:return t*e/r.components*r.byteLength;case qr:return t*e*2/r.components*r.byteLength;case Hc:return t*e*2/r.components*r.byteLength;case Wd:return t*e*3/r.components*r.byteLength;case Mi:return t*e*4/r.components*r.byteLength;case Wc:return t*e*4/r.components*r.byteLength;case ko:case zo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qc:case Yc:return Math.max(t,16)*Math.max(e,8)/4;case Xc:case $c:return Math.max(t,8)*Math.max(e,8)/2;case Zc:case Kc:case Jc:case Qc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case jc:case Ho:case eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case _h:return Math.ceil(t/4)*Math.ceil(e/4)*16;case vh:case xh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Wo:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ky(t){switch(t){case Kn:case kd:return{byteLength:1,components:1};case wa:case zd:case Si:return{byteLength:2,components:1};case zc:case Gc:return{byteLength:2,components:4};case yi:case kc:case ni:return{byteLength:4,components:1};case Gd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dg(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Jy(t){let e=new WeakMap;function n(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=t.HALF_FLOAT;else if(h instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=t.SHORT;else if(h instanceof Uint32Array)g=t.UNSIGNED_INT;else if(h instanceof Int32Array)g=t.INT;else if(h instanceof Int8Array)g=t.BYTE;else if(h instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(r);let f=0;for(let g=1;g<u.length;g++){let y=u[f],p=u[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,y=u.length;g<y;g++){let p=u[g];t.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Qy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e2=`#ifdef USE_ALPHAHASH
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
#endif`,t2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s2=`#ifdef USE_AOMAP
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
#endif`,a2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o2=`#ifdef USE_BATCHING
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
#endif`,l2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d2=`#ifdef USE_IRIDESCENCE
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
#endif`,f2=`#ifdef USE_BUMPMAP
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
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M2=`#define PI 3.141592653589793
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
} // validated`,b2=`vec3 transformedNormal = objectNormal;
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
#endif`,E2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R2="gl_FragColor = linearToOutputTexel( gl_FragColor );",C2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I2=`#ifdef USE_ENVMAP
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
#endif`,P2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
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
#endif`,D2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k2=`#ifdef USE_GRADIENTMAP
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
}`,z2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W2=`#ifdef USE_ANISOTROPY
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
#endif`,X2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z2=`PhysicalMaterial material;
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
#endif`,K2=`uniform sampler2D dfgLUT;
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
}`,j2=`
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
#endif`,J2=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lS=`#if defined( USE_POINTS_UV )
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
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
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
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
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
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SS=`#ifdef USE_NORMALMAP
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
#endif`,MS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,US=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OS=`float getShadowMask() {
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
}`,BS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kS=`#ifdef USE_SKINNING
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
#endif`,zS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GS=`#ifdef USE_SKINNING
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
#endif`,VS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qS=`#ifdef USE_TRANSMISSION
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
#endif`,$S=`#ifdef USE_TRANSMISSION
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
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
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t3=`uniform float backgroundBlurriness;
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r3=`#include <common>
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
}`,s3=`#if DEPTH_PACKING == 3200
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
}`,a3=`#define DISTANCE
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
}`,o3=`#define DISTANCE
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
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h3=`uniform float scale;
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
}`,u3=`uniform vec3 diffuse;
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
}`,d3=`#include <common>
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
}`,f3=`uniform vec3 diffuse;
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
}`,p3=`#define LAMBERT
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
}`,m3=`#define LAMBERT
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
}`,g3=`#define MATCAP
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
}`,_3=`#define MATCAP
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
}`,v3=`#define NORMAL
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
}`,x3=`#define NORMAL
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
}`,y3=`#define PHONG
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
}`,S3=`#define PHONG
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
}`,M3=`#define STANDARD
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
}`,b3=`#define STANDARD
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
}`,E3=`#define TOON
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
}`,w3=`#define TOON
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
}`,A3=`uniform float size;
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
}`,T3=`uniform vec3 diffuse;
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
}`,R3=`#include <common>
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
}`,C3=`uniform vec3 color;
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
}`,I3=`uniform float rotation;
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
}`,P3=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Qy,alphahash_pars_fragment:e2,alphamap_fragment:t2,alphamap_pars_fragment:n2,alphatest_fragment:i2,alphatest_pars_fragment:r2,aomap_fragment:s2,aomap_pars_fragment:a2,batching_pars_vertex:o2,batching_vertex:l2,begin_vertex:c2,beginnormal_vertex:h2,bsdfs:u2,iridescence_fragment:d2,bumpmap_pars_fragment:f2,clipping_planes_fragment:p2,clipping_planes_pars_fragment:m2,clipping_planes_pars_vertex:g2,clipping_planes_vertex:_2,color_fragment:v2,color_pars_fragment:x2,color_pars_vertex:y2,color_vertex:S2,common:M2,defaultnormal_vertex:b2,displacementmap_pars_vertex:E2,displacementmap_vertex:w2,emissivemap_fragment:A2,emissivemap_pars_fragment:T2,colorspace_fragment:R2,colorspace_pars_fragment:C2,envmap_fragment:I2,envmap_common_pars_fragment:P2,envmap_pars_fragment:L2,envmap_pars_vertex:D2,envmap_physical_pars_fragment:W2,envmap_vertex:N2,fog_vertex:F2,fog_pars_vertex:U2,fog_fragment:O2,fog_pars_fragment:B2,gradientmap_pars_fragment:k2,lightmap_pars_fragment:z2,lights_lambert_fragment:G2,lights_lambert_pars_fragment:V2,lights_pars_begin:H2,lights_toon_fragment:X2,lights_toon_pars_fragment:q2,lights_phong_fragment:$2,lights_phong_pars_fragment:Y2,lights_physical_fragment:Z2,lights_physical_pars_fragment:K2,lights_fragment_begin:j2,lights_fragment_maps:J2,lights_fragment_end:Q2,lightprobes_pars_fragment:eS,logdepthbuf_fragment:tS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:rS,map_fragment:sS,map_pars_fragment:aS,map_particle_fragment:oS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:hS,morphinstance_vertex:uS,morphcolor_vertex:dS,morphnormal_vertex:fS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:gS,normal_fragment_maps:_S,normal_pars_fragment:vS,normal_pars_vertex:xS,normal_vertex:yS,normalmap_pars_fragment:SS,clearcoat_normal_fragment_begin:MS,clearcoat_normal_fragment_maps:bS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:wS,opaque_fragment:AS,packing:TS,premultiplied_alpha_fragment:RS,project_vertex:CS,dithering_fragment:IS,dithering_pars_fragment:PS,roughnessmap_fragment:LS,roughnessmap_pars_fragment:DS,shadowmap_pars_fragment:NS,shadowmap_pars_vertex:FS,shadowmap_vertex:US,shadowmask_pars_fragment:OS,skinbase_vertex:BS,skinning_pars_vertex:kS,skinning_vertex:zS,skinnormal_vertex:GS,specularmap_fragment:VS,specularmap_pars_fragment:HS,tonemapping_fragment:WS,tonemapping_pars_fragment:XS,transmission_fragment:qS,transmission_pars_fragment:$S,uv_pars_fragment:YS,uv_pars_vertex:ZS,uv_vertex:KS,worldpos_vertex:jS,background_vert:JS,background_frag:QS,backgroundCube_vert:e3,backgroundCube_frag:t3,cube_vert:n3,cube_frag:i3,depth_vert:r3,depth_frag:s3,distance_vert:a3,distance_frag:o3,equirect_vert:l3,equirect_frag:c3,linedashed_vert:h3,linedashed_frag:u3,meshbasic_vert:d3,meshbasic_frag:f3,meshlambert_vert:p3,meshlambert_frag:m3,meshmatcap_vert:g3,meshmatcap_frag:_3,meshnormal_vert:v3,meshnormal_frag:x3,meshphong_vert:y3,meshphong_frag:S3,meshphysical_vert:M3,meshphysical_frag:b3,meshtoon_vert:E3,meshtoon_frag:w3,points_vert:A3,points_frag:T3,shadow_vert:R3,shadow_frag:C3,sprite_vert:I3,sprite_frag:P3},$o=class extends qn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yo(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zr(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ss});s.uniforms.tEquirect.value=n;let a=new pn(r,s),o=n.minFilter;return n.minFilter===mr&&(n.minFilter=fn),new Ma(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},Eh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new pn(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===pr||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=X0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wh(t,e,n){return new $o(t,{minFilter:mr,generateMipmaps:e,type:Si,colorSpace:gs,depthBuffer:n})}function Ra(t,e,n){return new Mn({name:t,uniforms:e,vertexShader:st.cube_vert,fragmentShader:n,side:Cn,blending:Ss,depthTest:!1,depthWrite:!1})}function X0(t){return Ra(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function q0(t){return Ra(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L3=256,$0=256,D3=512,of=class{constructor(e){this._cubeMapGenerator=new Eh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Sh(6/s),16),L3),o=Math.min(2*a,$0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wh(a,!1,!1),i.texture.minFilter=fn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N3());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===pr||e.mapping===Xr?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Sh(r),$0),D3);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N3(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Wi={basic:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:bn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:bn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new gt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:bn([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:bn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:bn([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:bn([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:bn([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:bn([Me.lights,Me.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Wi.physical={uniforms:bn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Mh={r:0,b:0,g:0},F3=new It,fg=new Je;fg.set(-1,0,0,0,1,0,0,0,1);function U3(t,e,n,i,r,s){let a=new gt(0),o=r===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let _=E.mapping;(_===pr||_===Xr||_===Oo||_===Bo)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){let E=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let M=T.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new of(t)),_.renderTarget=g.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(T){let E=!1,_=y(T);_===null?A(a,o):_&&_.isColor&&(A(_,1),E=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(T,E){let _=y(E);_&&_.isCubeTexture?(c===void 0&&(c=new pn(new zr(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Es(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F3.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fg),c.material.toneMapped=dt.getTransfer(_.colorSpace)!==bt,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pn(new fr(2,2),new Mn({name:"BackgroundMaterial",uniforms:Es(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,E){T.getRGB(Mh,ef(t)),n.buffers.color.setClear(Mh.r,Mh.g,Mh.b,E,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:m,addToRenderList:b,dispose:S}}function O3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(F,G,D,B,W){let $=!1,I=d(F,B,D,G);s!==I&&(s=I,c(s.object)),$=f(F,B,D,W),$&&g(F,B,D,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(F,G,D,B),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(F){return t.bindVertexArray(F)}function h(F){return t.deleteVertexArray(F)}function d(F,G,D,B){let W=B.wireframe===!0,$=i[G.id];$===void 0&&($={},i[G.id]=$);let I=F.isInstancedMesh===!0?F.id:0,H=$[I];H===void 0&&(H={},$[I]=H);let O=H[D.id];O===void 0&&(O={},H[D.id]=O);let Z=O[W];return Z===void 0&&(Z=u(l()),O[W]=Z),Z}function u(F){let G=[],D=[],B=[];for(let W=0;W<n;W++)G[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,G,D,B){let W=s.attributes,$=G.attributes,I=0,H=D.getAttributes();for(let O in H)if(H[O].location>=0){let re=W[O],ve=$[O];if(ve===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(ve=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(ve=F.instanceColor)),re===void 0||re.attribute!==ve||ve&&re.data!==ve.data)return!0;I++}return s.attributesNum!==I||s.index!==B}function g(F,G,D,B){let W={},$=G.attributes,I=0,H=D.getAttributes();for(let O in H)if(H[O].location>=0){let re=$[O];re===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(re=F.instanceColor));let ve={};ve.attribute=re,re&&re.data&&(ve.data=re.data),W[O]=ve,I++}s.attributes=W,s.attributesNum=I,s.index=B}function y(){let F=s.newAttributes;for(let G=0,D=F.length;G<D;G++)F[G]=0}function p(F){m(F,0)}function m(F,G){let D=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;D[F]=1,B[F]===0&&(t.enableVertexAttribArray(F),B[F]=1),W[F]!==G&&(t.vertexAttribDivisor(F,G),W[F]=G)}function b(){let F=s.newAttributes,G=s.enabledAttributes;for(let D=0,B=G.length;D<B;D++)G[D]!==F[D]&&(t.disableVertexAttribArray(D),G[D]=0)}function A(F,G,D,B,W,$,I){I===!0?t.vertexAttribIPointer(F,G,D,W,$):t.vertexAttribPointer(F,G,D,B,W,$)}function S(F,G,D,B){y();let W=B.attributes,$=D.getAttributes(),I=G.defaultAttributeValues;for(let H in $){let O=$[H];if(O.location>=0){let Z=W[H];if(Z===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let re=Z.normalized,ve=Z.itemSize,ze=e.get(Z);if(ze===void 0)continue;let q=ze.buffer,ue=ze.type,Ee=ze.bytesPerElement,Ue=ue===t.INT||ue===t.UNSIGNED_INT||Z.gpuType===kc;if(Z.isInterleavedBufferAttribute){let pe=Z.data,Be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,wt=Z.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let ke=0;ke<O.locationSize;ke++)m(O.location+ke,pe.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ke=0;ke<O.locationSize;ke++)p(O.location+ke);t.bindBuffer(t.ARRAY_BUFFER,q);for(let ke=0;ke<O.locationSize;ke++)A(O.location+ke,ve/O.locationSize,ue,re,Be*Ee,(wt+ve/O.locationSize*ke)*Ee,Ue)}else{if(Z.isInstancedBufferAttribute){for(let pe=0;pe<O.locationSize;pe++)m(O.location+pe,Z.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<O.locationSize;pe++)p(O.location+pe);t.bindBuffer(t.ARRAY_BUFFER,q);for(let pe=0;pe<O.locationSize;pe++)A(O.location+pe,ve/O.locationSize,ue,re,ve*Ee,ve/O.locationSize*pe*Ee,Ue)}}else if(I!==void 0){let re=I[H];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(O.location,re);break;case 3:t.vertexAttrib3fv(O.location,re);break;case 4:t.vertexAttrib4fv(O.location,re);break;default:t.vertexAttrib1fv(O.location,re)}}}}b()}function T(){N();for(let F in i){let G=i[F];for(let D in G){let B=G[D];for(let W in B){let $=B[W];for(let I in $)h($[I].object),delete $[I];delete B[W]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let G=i[F.id];for(let D in G){let B=G[D];for(let W in B){let $=B[W];for(let I in $)h($[I].object),delete $[I];delete B[W]}}delete i[F.id]}function _(F){for(let G in i){let D=i[G];for(let B in D){let W=D[B];if(W[F.id]===void 0)continue;let $=W[F.id];for(let I in $)h($[I].object),delete $[I];delete W[F.id]}}}function M(F){for(let G in i){let D=i[G],B=F.isInstancedMesh===!0?F.id:0,W=D[B];if(W!==void 0){for(let $ in W){let I=W[$];for(let H in I)h(I[H].object),delete I[H];delete W[$]}delete D[B],Object.keys(D).length===0&&delete i[G]}}}function N(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function B3(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function k3(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Mi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==ni&&!M&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:E}}function z3(t){let e=this,n=null,i=0,r=!1,s=!1,a=new xi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=t.get(d);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let b=s?0:i,A=b*4,S=m.clippingState||null;l.value=S,S=h(g,u,A,f);for(let T=0;T!==A;++T)S[T]=n[T];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,S=f;A!==y;++A,S+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Y0=256,G3=3,V3=20,pg=256,mg=16,H3=3,W3=new U,X3=new gt,Ah=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=W3}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(X3));let p=new Ma(i,r,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Y0,Sh(e))}_fromTexture(e,n){e.mapping===pr||e.mapping===Xr?this._setSize(e.image.length===0?Y0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=wh(e,!1,!1),i=Math.log2(e)-G3;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q3(),this._integrationMaterial=$3());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/mg);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-H3)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(pg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Y3());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function q3(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function $3(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function Y3(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V3}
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
	`)}function Z3(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Oo||f===Bo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new $o(g.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Oo||f===Bo,y=f===pr||f===Xr;if(g||y){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ah(t)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new Ah(t)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Oo?u.mapping=pr:f===Bo&&(u.mapping=Xr),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function K3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ni("WebGLRenderer: "+i+" extension not supported."),r}}}function j3(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],t.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,A=p.count>=65535?xo:vo,S=new A(Math.ceil(b/3)*6,1),T=S.array;if(y!==null){let _=y.array;m=y.version;for(let M=0,N=0;M<b;M+=3){let R=_[M+0],F=_[M+1],G=_[M+2];T[N++]=R,T[N++]=F,T[N++]=F,T[N++]=G,T[N++]=G,T[N++]=R}}else{m=p.version;for(let _=0,M=0;_<b;_+=3){let N=_+0,R=_+1,F=_+2;T[M++]=N,T[M++]=R,T[M++]=R,T[M++]=F,T[M++]=F,T[M++]=N}}S.version=m;let E=s.get(g);E&&e.remove(E),s.set(g,S)}function u(g){let y=s.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return s.get(g)}function f(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function J3(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,s,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function eM(t,e,n){let i=new WeakMap,r=new Dt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*T*4*d),_=new po(E,S,T,d);_.type=ni,_.needsUpdate=!0;let M=A*4;for(let R=0;R<d;R++){let F=p[R],G=m[R],D=b[R],B=S*T*4*R;for(let W=0;W<F.count;W++){let $=W*M;f===!0&&(r.fromBufferAttribute(F,W),E[B+$+0]=r.x,E[B+$+1]=r.y,E[B+$+2]=r.z,E[B+$+3]=0),g===!0&&(r.fromBufferAttribute(G,W),E[B+$+4]=r.x,E[B+$+5]=r.y,E[B+$+6]=r.z,E[B+$+7]=0),y===!0&&(r.fromBufferAttribute(D,W),E[B+$+8]=r.x,E[B+$+9]=r.y,E[B+$+10]=r.z,E[B+$+11]=D.itemSize===4?r.w:1)}}u={count:d,texture:_,size:new le(S,T)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function tM(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var nM={[Id]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Dd]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Ud]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function iM(t,e,n,i,r,s){let a=new qn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zi;h.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dn([0,2,0,0,2,0],2));let d=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pn(h,d),f=new Uc(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,b=null,A=[],S=!1,T=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let M=0;M<A.length;M++){let N=A[M];N.setSize&&N.setSize(E,_)}},this.setEffects=function(E){A=E,S=A.length>0&&A[0].isRenderPass===!0;let _=a.width,M=a.height;A.length>0&&o===null&&(o=new qn(_,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new qn(_,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&A.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new dr(_,M),s===!0&&(c.format=Vi,c.type=bs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<A.length;R++){let F=A[R];F.setSize&&F.setSize(_,M),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,_){if(p||E.toneMapping===Gi&&A.length===0)return!1;if(b=_,_!==null){let M=_.width,N=_.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Gi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,p=!0;let _=performance.now(),M=(_-T)/1e3;T=_;let N=a,R=o;for(let F=0;F<A.length;F++){let G=A[F];G.enabled!==!1&&(G.render(E,R,N,M),G.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,d.defines={},dt.getTransfer(g)===bt&&(d.defines.SRGB_TRANSFER="");let F=nM[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(b),E.render(u,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var gg=new Sn,_g=new dr(1,1),vg=new So(1),xg=new po,yg=new fc,Sg=new yo,Z0=[],K0=[],j0=new Float32Array(16),J0=new Float32Array(9),Q0=new Float32Array(4);function Ca(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Z0[r];if(s===void 0&&(s=new Float32Array(r),Z0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function an(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Rh(t,e){let n=K0[e];n===void 0&&(n=new Int32Array(e),K0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2fv(this.addr,e),an(n,e)}}function aM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;t.uniform3fv(this.addr,e),an(n,e)}}function oM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4fv(this.addr,e),an(n,e)}}function lM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;Q0.set(i),t.uniformMatrix2fv(this.addr,!1,Q0),an(n,i)}}function cM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;J0.set(i),t.uniformMatrix3fv(this.addr,!1,J0),an(n,i)}}function hM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;j0.set(i),t.uniformMatrix4fv(this.addr,!1,j0),an(n,i)}}function uM(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function dM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2iv(this.addr,e),an(n,e)}}function fM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3iv(this.addr,e),an(n,e)}}function pM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4iv(this.addr,e),an(n,e)}}function mM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function gM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),an(n,e)}}function _M(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),an(n,e)}}function vM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),an(n,e)}}function Ch(t){return t.version===0&&(t.compareFunction=Zd,t.needsUpdate=!0),t}function xM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ch(_g):s=gg,n.setTexture2D(e||s,r)}function yM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||yg,r)}function SM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ch(vg):s=Sg,n.setTextureCube(e||s,r)}function MM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||xg,r)}function bM(t){switch(t){case 5126:return rM;case 35664:return sM;case 35665:return aM;case 35666:return oM;case 35674:return lM;case 35675:return cM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return _M;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return MM}}function EM(t,e){t.uniform1fv(this.addr,e)}function wM(t,e){let n=Ca(e,this.size,2);t.uniform2fv(this.addr,n)}function AM(t,e){let n=Ca(e,this.size,3);t.uniform3fv(this.addr,n)}function TM(t,e){let n=Ca(e,this.size,4);t.uniform4fv(this.addr,n)}function RM(t,e){let n=Ca(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function CM(t,e){let n=Ca(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function IM(t,e){let n=Ca(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PM(t,e){t.uniform1iv(this.addr,e)}function LM(t,e){t.uniform2iv(this.addr,e)}function DM(t,e){t.uniform3iv(this.addr,e)}function NM(t,e){t.uniform4iv(this.addr,e)}function FM(t,e){t.uniform1uiv(this.addr,e)}function UM(t,e){t.uniform2uiv(this.addr,e)}function OM(t,e){t.uniform3uiv(this.addr,e)}function BM(t,e){t.uniform4uiv(this.addr,e)}function kM(t,e,n){let i=this.cache,r=e.length,s=Rh(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ch(_g):a=gg;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function zM(t,e,n){let i=this.cache,r=e.length,s=Rh(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||yg,s[a])}function GM(t,e,n){let i=this.cache,r=e.length,s=Rh(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ch(vg):a=Sg;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function VM(t,e,n){let i=this.cache,r=e.length,s=Rh(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||xg,s[a])}function HM(t){switch(t){case 5126:return EM;case 35664:return wM;case 35665:return AM;case 35666:return TM;case 35674:return RM;case 35675:return CM;case 35676:return IM;case 5124:case 35670:return PM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return UM;case 36295:return OM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return VM}}var lf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=bM(n.type)}},cf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=HM(n.type)}},hf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},sf=/(\w+)(\])?(\[|\.)?/g;function eg(t,e){t.seq.push(e),t.map[e.id]=e}function WM(t,e,n){let i=t.name,r=i.length;for(sf.lastIndex=0;;){let s=sf.exec(i),a=sf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){eg(n,c===void 0?new lf(o,t,e):new cf(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new hf(o),eg(n,d)),n=d}}}var Ta=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);WM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function tg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var XM=37297,qM=0;function $M(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var ng=new Je;function YM(t){dt._getMatrix(ng,dt.workingColorSpace,t);let e=`mat3( ${ng.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case uo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ig(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+$M(t.getShaderSource(e),o)}else return s}function ZM(t,e){let n=YM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var KM={[Id]:"Linear",[Pd]:"Reinhard",[Ld]:"Cineon",[Dd]:"ACESFilmic",[Fd]:"AgX",[Ud]:"Neutral",[Nd]:"Custom"};function jM(t,e){let n=KM[e];return n===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var bh=new U;function JM(){dt.getLuminanceCoefficients(bh);let t=bh.x.toFixed(4),e=bh.y.toFixed(4),n=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function eb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function tb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function qo(t){return t!==""}function rg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(t){return t.replace(nb,ib)}function ib(t,e){let n=st[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uf(n)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(t){return t.replace(rb,sb)}function sb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function og(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var ab={[Uo]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function ob(t){return ab[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lb={[Xr]:"ENVMAP_MODE_REFRACTION"};function cb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hb={[Cd]:"ENVMAP_BLENDING_MULTIPLY",[S0]:"ENVMAP_BLENDING_MIX",[M0]:"ENVMAP_BLENDING_ADD"};function ub(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":hb[t.combine]||"ENVMAP_BLENDING_NONE"}function db(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=ob(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cb(n),d=ub(n),u=QM(n),f=eb(s),g=r.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(qo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(y=[og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Gi?"#define TONE_MAPPING":"",n.toneMapping!==Gi?st.tonemapping_pars_fragment:"",n.toneMapping!==Gi?jM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,ZM("linearToOutputTexel",n.outputColorSpace),JM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qo).join(`
`)),a=uf(a),a=rg(a,n),a=sg(a,n),o=uf(o),o=rg(o,n),o=sg(o,n),a=ag(a),o=ag(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+y+a,A=m+p+o,S=tg(r,r.VERTEX_SHADER,b),T=tg(r,r.FRAGMENT_SHADER,A);r.attachShader(g,S),r.attachShader(g,T),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(R){if(t.debug.checkShaderErrors){let F=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(T)||"",B=F.trim(),W=G.trim(),$=D.trim(),I=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,S,T);else{let O=ig(r,S,"vertex"),Z=ig(r,T,"fragment");qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+O+`
`+Z)}else B!==""?Ye("WebGLProgram: Program Info Log:",B):(W===""||$==="")&&(H=!1);H&&(R.diagnostics={runnable:I,programLog:B,vertexShader:{log:W,prefix:y},fragmentShader:{log:$,prefix:p}})}r.deleteShader(S),r.deleteShader(T),_=new Ta(r,g),M=tb(r,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(g,XM)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var fb=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new ff(e),n.set(e,i)),i}},ff=class{constructor(e){this.id=fb++,this.code=e,this.usedTimes=0}};function pb(t){return t===qr||t===Ho||t===Wo}function mb(t,e,n,i,r,s){let a=new mo,o=new df,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,N,R,F,G){let D=R.fog,B=F.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=e.get(_.envMap||W,$),H=u[_.type],O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=Z!==void 0?Z.length:0,ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let ze,q,ue,Ee;if(H){let Se=Wi[H];ze=Se.vertexShader,q=Se.fragmentShader}else{ze=_.vertexShader,q=_.fragmentShader;let Se=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,Se,rt),ue=Se.id,Ee=rt.id}let Ue=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,ke=!!_.map,nt=!!_.matcap,Qe=!!I,Q=Qe&&I.isPMREMTexture===!0,ee=!!_.aoMap,se=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,Ke=!!_.displacementMap,Le=!!_.emissiveMap,tt=!!_.metalnessMap,ht=!!_.roughnessMap,xt=_.anisotropy>0,L=_.clearcoat>0,Kt=_.diffuseRoughness>0,ot=_.dispersion>0,Tt=_.retroreflectivity>0,ce=_.iridescence>0,Gt=_.sheen>0,We=_.transmission>0,je=xt&&!!_.anisotropyMap,w=L&&!!_.clearcoatMap,v=L&&!!_.clearcoatNormalMap,k=L&&!!_.clearcoatRoughnessMap,te=Kt&&!!_.diffuseRoughnessMap,J=ce&&!!_.iridescenceMap,he=ce&&!!_.iridescenceThicknessMap,me=Gt&&!!_.sheenColorMap,K=Gt&&!!_.sheenRoughnessMap,j=!!_.specularMap,fe=!!_.specularColorMap,Te=!!_.specularIntensityMap,C=We&&!!_.transmissionMap,Y=We&&!!_.thicknessMap,ne=!!_.gradientMap,ae=!!_.alphaMap,xe=_.alphaTest>0,ye=!!_.alphaHash,$e=!!_.extensions,ie=Gi;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=t.toneMapping);let it=Q?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ne={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:q,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,outputColorSpace:Ue===null?t.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:nt,envMap:Qe,envMapMode:Qe&&I.mapping,envMapPMREM:Q,envMapMaxLod:Q?it.length-1:null,envMapSize:Q?it[0].width:null,aoMap:ee,lightMap:se,bumpMap:Ae,normalMap:de,displacementMap:Ke,emissiveMap:Le,normalMapObjectSpace:de&&_.normalMapType===w0,normalMapTangentSpace:de&&_.normalMapType===qd,packedNormalMap:de&&_.normalMapType===qd&&pb(_.normalMap.format),metalnessMap:tt,roughnessMap:ht,anisotropy:xt,anisotropyMap:je,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Kt,diffuseRoughnessMap:te,dispersion:ot,retroreflection:Tt,iridescence:ce,iridescenceMap:J,iridescenceThicknessMap:he,sheen:Gt,sheenColorMap:me,sheenRoughnessMap:K,specularMap:j,specularColorMap:fe,specularIntensityMap:Te,transmission:We,transmissionMap:C,thicknessMap:Y,gradientMap:ne,opaque:_.transparent===!1&&_.blending===Ea&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:ye,combine:_.combine,mapUv:ke&&f(_.map.channel),aoMapUv:ee&&f(_.aoMap.channel),lightMapUv:se&&f(_.lightMap.channel),bumpMapUv:Ae&&f(_.bumpMap.channel),normalMapUv:de&&f(_.normalMap.channel),displacementMapUv:Ke&&f(_.displacementMap.channel),emissiveMapUv:Le&&f(_.emissiveMap.channel),metalnessMapUv:tt&&f(_.metalnessMap.channel),roughnessMapUv:ht&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:Te&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:ae&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||xt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(ke||ae),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zn,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)M.push(N),M.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(p(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=u[_.type],N;if(M){let R=Wi[M];N=V0.clone(R.uniforms)}else N=_.uniforms;return N}function A(_,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new db(t,M,_,r),c.push(N),h.set(M,N)),N}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function gb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function _b(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function lg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function cg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,p,m){let b=t[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},t[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=p,b.group=m),e++,b}function l(u,f,g,y,p,m,b){b.reversedDepth===!0&&(p=-p);let A=o(u,f,g,y,p,m);g.transmission>0?i.push(A):g.transparent===!0?r.push(A):n.push(A)}function c(u,f,g,y,p,m){let b=o(u,f,g,y,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?r.unshift(b):n.unshift(b)}function h(u,f){n.length>1&&n.sort(u||_b),i.length>1&&i.sort(f||lg),r.length>1&&r.sort(f||lg)}function d(){for(let u=e,f=t.length;u<f;u++){let g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function vb(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new cg,t.set(i,[a])):r>=s.length?(a=new cg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function xb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new gt};break;case"SpotLight":n={position:new U,direction:new U,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function yb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Sb=0;function Mb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function bb(t){let e=new xb,n=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new It,a=new It;function o(c){let h=0,d=0,u=0,f=0,g=0,y=0,p=0,m=0,b=0,A=0,S=0,T=0,E=0,_=0,M=0,N=0;c.sort(Mb);for(let F=0,G=c.length;F<G;F++){let D=c[F],B=D.color,W=D.intensity,$=D.distance,I=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===qr?I=D.shadow.map.texture:I=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*W,d+=B.g*W,u+=B.b*W;else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,Z=n.get(D);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=I;let re=O.getViewportCount();for(let ve=0;ve<re;ve++)i.sunShadowMatrix[y+ve]=O.getMatrix(ve),i.sunShadowCascade[y+ve]=O._cascadeData[ve];y+=re,g++}i.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,Z=n.get(D);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=H,p++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(B).multiplyScalar(W),H.distance=$,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[b]=H;let O=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,O.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[b]=O.matrix,D.castShadow){let Z=n.get(D);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=I,_++}b++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(B).multiplyScalar(W),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=H,A++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let O=D.shadow,Z=n.get(D);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,Z.shadowCameraNear=O.camera.near,Z.shadowCameraFar=O.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=H,m++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(W),H.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[S]=H,S++}}A>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==A||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=b,R.rectAreaLength=A,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=M,i.version=Sb++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(S.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function hg(t){let e=new bb(t),n=[],i=[],r=[];function s(d){h.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Eb(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new hg(t),e.set(r,[o])):s>=a.length?(o=new hg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ab=`uniform sampler2D shadow_pass;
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
}`,Tb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Rb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ug=new It,Xo=new U,af=new U;function Cb(t,e,n){let i=new vs,r=new le,s=new le,a=new Dt,o=new Ec,l=new wc,c={},h=n.maxTextureSize,d={[Wr]:Cn,[Cn]:Wr,[Zn]:Zn},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:wb,fragmentShader:Ab}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new zi;g.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let m=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===n0&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let N=t.getRenderTarget(),R=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),G=t.state;G.setBlending(Ss),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=E.length;B<W;B++){let $=E[B],I=$.shadow;if(I===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);let H=I.getFrameExtents();r.multiply(H),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,I.mapSize.y=s.y));let O=t.state.buffers.depth.getReversed();if(I.camera._reversedDepth=O,I.map===null||D===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ba){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new qn(r.x,r.y,{format:qr,type:Si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),I.map.texture.name=$.name+".shadowMap",I.map.depthTexture=new dr(r.x,r.y,ni),I.map.depthTexture.name=$.name+".shadowMapDepth",I.map.depthTexture.format=Ui,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=kt,I.map.depthTexture.magFilter=kt}else $.isPointLight?(I.map=new $o(r.x),I.map.depthTexture=new So(r.x,yi)):(I.map=new qn(r.x,r.y),I.map.depthTexture=new dr(r.x,r.y,yi)),I.map.depthTexture.name=$.name+".shadowMap",I.map.depthTexture.format=Ui,this.type===Uo?(I.map.depthTexture.compareFunction=O?Yd:$d,I.map.depthTexture.minFilter=fn,I.map.depthTexture.magFilter=fn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=kt,I.map.depthTexture.magFilter=kt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);let Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();$.isPointLight!==!0&&I.updateMatrices($,M);let re=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:M.layers;for(let ve=0;ve<Z;ve++){let ze=I.getCamera(ve);if($.isPointLight){let q=I.camera,ue=I.matrix,Ee=$.distance||q.far;Ee!==q.far&&(q.far=Ee,q.updateProjectionMatrix()),Xo.setFromMatrixPosition($.matrixWorld),q.position.copy(Xo),af.copy(q.position),af.add(Tb[ve]),q.up.copy(Rb[ve]),q.lookAt(af),q.updateMatrixWorld(),ue.makeTranslation(-Xo.x,-Xo.y,-Xo.z),ug.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(ug,q.coordinateSystem,q.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)t.setRenderTarget(I.map,ve),t.clear();else{ve===0&&(t.setRenderTarget(I.map),t.clear());let q=I.getViewport(ve);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),G.viewport(a)}i=I.getFrustum(ve),S(_,M,ze,$,re,this.type)}I.isPointLightShadow!==!0&&this.type===ba&&b(I,M),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(N,R,F)};function b(E,_){let M=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new qn(r.x,r.y,{format:qr,type:Si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,M,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,M,f,y,null)}function A(E,_,M,N){let R=null,F=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)R=F;else if(R=M.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=R.uuid,D=_.uuid,B=c[G];B===void 0&&(B={},c[G]=B);let W=B[D];W===void 0&&(W=R.clone(),B[D]=W,_.addEventListener("dispose",T)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,N===ba?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=t.properties.get(R);G.light=M}return R}function S(E,_,M,N,R,F){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===ba)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let B=e.update(E),W=E.material;if(Array.isArray(W)){let $=B.groups;for(let I=0,H=$.length;I<H;I++){let O=$[I],Z=W[O.materialIndex];if(Z&&Z.visible){let re=A(E,Z,N,F);E.onBeforeShadow(t,E,_,M,B,re,O),t.renderBufferDirect(M,null,B,re,E,O),E.onAfterShadow(t,E,_,M,B,re,O)}}}else if(W.visible){let $=A(E,W,N,F);E.onBeforeShadow(t,E,_,M,B,$,null),t.renderBufferDirect(M,null,B,$,E,null),E.onAfterShadow(t,E,_,M,B,$,null)}}let D=E.children;for(let B=0,W=D.length;B<W;B++)S(D[B],_,M,N,R,F)}function T(E){E.target.removeEventListener("dispose",T);for(let M in c){let N=c[M],R=E.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Ib(t,e){function n(){let C=!1,Y=new Dt,ne=null,ae=new Dt(0,0,0,0);return{setMask:function(xe){ne!==xe&&!C&&(t.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){C=xe},setClear:function(xe,ye,$e,ie,it){it===!0&&(xe*=ie,ye*=ie,$e*=ie),Y.set(xe,ye,$e,ie),ae.equals(Y)===!1&&(t.clearColor(xe,ye,$e,ie),ae.copy(Y))},reset:function(){C=!1,ne=null,ae.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,ne=null,ae=null,xe=null;return{setReversed:function(ye){if(Y!==ye){let $e=e.get("EXT_clip_control");ye?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Y=ye;let ie=xe;xe=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(ye){ye?pe(t.DEPTH_TEST):Be(t.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!C&&(t.depthMask(ye),ne=ye)},setFunc:function(ye){if(Y&&(ye=U0[ye]),ae!==ye){switch(ye){case tc:t.depthFunc(t.NEVER);break;case nc:t.depthFunc(t.ALWAYS);break;case ic:t.depthFunc(t.LESS);break;case ha:t.depthFunc(t.LEQUAL);break;case rc:t.depthFunc(t.EQUAL);break;case sc:t.depthFunc(t.GEQUAL);break;case ac:t.depthFunc(t.GREATER);break;case oc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ae=ye}},setLocked:function(ye){C=ye},setClear:function(ye){xe!==ye&&(xe=ye,Y&&(ye=1-ye),t.clearDepth(ye))},reset:function(){C=!1,ne=null,ae=null,xe=null,Y=!1}}}function r(){let C=!1,Y=null,ne=null,ae=null,xe=null,ye=null,$e=null,ie=null,it=null;return{setTest:function(Ne){C||(Ne?pe(t.STENCIL_TEST):Be(t.STENCIL_TEST))},setMask:function(Ne){Y!==Ne&&!C&&(t.stencilMask(Ne),Y=Ne)},setFunc:function(Ne,Se,rt){(ne!==Ne||ae!==Se||xe!==rt)&&(t.stencilFunc(Ne,Se,rt),ne=Ne,ae=Se,xe=rt)},setOp:function(Ne,Se,rt){(ye!==Ne||$e!==Se||ie!==rt)&&(t.stencilOp(Ne,Se,rt),ye=Ne,$e=Se,ie=rt)},setLocked:function(Ne){C=Ne},setClear:function(Ne){it!==Ne&&(t.clearStencil(Ne),it=Ne)},reset:function(){C=!1,Y=null,ne=null,ae=null,xe=null,ye=null,$e=null,ie=null,it=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,b=null,A=null,S=null,T=null,E=null,_=null,M=new gt(0,0,0),N=0,R=!1,F=null,G=null,D=null,B=null,W=null,$=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,O=t.getParameter(t.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=H>=2);let Z=null,re={},ve=t.getParameter(t.SCISSOR_BOX),ze=t.getParameter(t.VIEWPORT),q=new Dt().fromArray(ve),ue=new Dt().fromArray(ze);function Ee(C,Y,ne,ae){let xe=new Uint8Array(4),ye=t.createTexture();t.bindTexture(C,ye),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let $e=0;$e<ne;$e++)C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?t.texImage3D(Y,0,t.RGBA,1,1,ae,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(Y+$e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return ye}let Ue={};Ue[t.TEXTURE_2D]=Ee(t.TEXTURE_2D,t.TEXTURE_2D,1),Ue[t.TEXTURE_CUBE_MAP]=Ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[t.TEXTURE_2D_ARRAY]=Ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ue[t.TEXTURE_3D]=Ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(t.DEPTH_TEST),a.setFunc(ha),de(!1),Ke(bd),pe(t.CULL_FACE),se(Ss);function pe(C){h[C]!==!0&&(t.enable(C),h[C]=!0)}function Be(C){h[C]!==!1&&(t.disable(C),h[C]=!1)}function wt(C,Y){return C===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===Y&&u[t.READ_FRAMEBUFFER]===Y?!1:(t.bindFramebuffer(t.FRAMEBUFFER,Y),u[t.DRAW_FRAMEBUFFER]=Y,u[t.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(t.bindFramebuffer(C,Y),u[C]=Y,!0)}function ke(C){return C===t.FRAMEBUFFER&&(C=t.DRAW_FRAMEBUFFER),u[C]||null}function nt(C,Y){let ne=g,ae=!1;if(C){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));let xe=C.textures;if(ne.length!==xe.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,$e=xe.length;ye<$e;ye++)ne[ye]=t.COLOR_ATTACHMENT0+ye;ne.length=xe.length,ae=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,ae=!0);ae&&t.drawBuffers(ne)}function Qe(C){return y!==C?(t.useProgram(C),y=C,!0):!1}let Q={[Ms]:t.FUNC_ADD,[r0]:t.FUNC_SUBTRACT,[s0]:t.FUNC_REVERSE_SUBTRACT};Q[a0]=t.MIN,Q[o0]=t.MAX;let ee={[l0]:t.ZERO,[c0]:t.ONE,[h0]:t.SRC_COLOR,[Td]:t.SRC_ALPHA,[g0]:t.SRC_ALPHA_SATURATE,[p0]:t.DST_COLOR,[d0]:t.DST_ALPHA,[u0]:t.ONE_MINUS_SRC_COLOR,[Rd]:t.ONE_MINUS_SRC_ALPHA,[m0]:t.ONE_MINUS_DST_COLOR,[f0]:t.ONE_MINUS_DST_ALPHA,[_0]:t.CONSTANT_COLOR,[v0]:t.ONE_MINUS_CONSTANT_COLOR,[x0]:t.CONSTANT_ALPHA,[y0]:t.ONE_MINUS_CONSTANT_ALPHA};function se(C,Y,ne,ae,xe,ye,$e,ie,it,Ne){if(C===Ss){p===!0&&(Be(t.BLEND),p=!1);return}if(p===!1&&(pe(t.BLEND),p=!0),C!==i0){if(C!==m||Ne!==R){if((b!==Ms||T!==Ms)&&(t.blendEquation(t.FUNC_ADD),b=Ms,T=Ms),Ne)switch(C){case Ea:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ed:t.blendFunc(t.ONE,t.ONE);break;case wd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ad:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:qe("WebGLState: Invalid blending: ",C);break}else switch(C){case Ea:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ed:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case wd:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",C);break}A=null,S=null,E=null,_=null,M.set(0,0,0),N=0,m=C,R=Ne}return}xe=xe||Y,ye=ye||ne,$e=$e||ae,(Y!==b||xe!==T)&&(t.blendEquationSeparate(Q[Y],Q[xe]),b=Y,T=xe),(ne!==A||ae!==S||ye!==E||$e!==_)&&(t.blendFuncSeparate(ee[ne],ee[ae],ee[ye],ee[$e]),A=ne,S=ae,E=ye,_=$e),(ie.equals(M)===!1||it!==N)&&(t.blendColor(ie.r,ie.g,ie.b,it),M.copy(ie),N=it),m=C,R=!1}function Ae(C,Y){C.side===Zn?Be(t.CULL_FACE):pe(t.CULL_FACE);let ne=C.side===Cn;Y&&(ne=!ne),de(ne),C.blending===Ea&&C.transparent===!1?se(Ss):se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),tt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function de(C){F!==C&&(C?t.frontFace(t.CW):t.frontFace(t.CCW),F=C)}function Ke(C){C!==e0?(pe(t.CULL_FACE),C!==G&&(C===bd?t.cullFace(t.BACK):C===t0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Be(t.CULL_FACE),G=C}function Le(C){C!==D&&(I&&t.lineWidth(C),D=C)}function tt(C,Y,ne){C?(pe(t.POLYGON_OFFSET_FILL),(B!==Y||W!==ne)&&(B=Y,W=ne,a.getReversed()&&(Y=-Y,ne=-ne),t.polygonOffset(Y,ne))):Be(t.POLYGON_OFFSET_FILL)}function ht(C){C?pe(t.SCISSOR_TEST):Be(t.SCISSOR_TEST)}function xt(C){C===void 0&&(C=t.TEXTURE0+$-1),Z!==C&&(t.activeTexture(C),Z=C)}function L(C,Y,ne){ne===void 0&&(Z===null?ne=t.TEXTURE0+$-1:ne=Z);let ae=re[ne];ae===void 0&&(ae={type:void 0,texture:void 0},re[ne]=ae),(ae.type!==C||ae.texture!==Y)&&(Z!==ne&&(t.activeTexture(ne),Z=ne),t.bindTexture(C,Y||Ue[C]),ae.type=C,ae.texture=Y)}function Kt(){let C=re[Z];C!==void 0&&C.type!==void 0&&(t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ot(){try{t.compressedTexImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function Tt(){try{t.compressedTexImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function ce(){try{t.texSubImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function Gt(){try{t.texSubImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function We(){try{t.compressedTexSubImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function je(){try{t.compressedTexSubImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function w(){try{t.texStorage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function v(){try{t.texStorage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function k(){try{t.texImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function te(){try{t.texImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function J(C){return d[C]!==void 0?d[C]:t.getParameter(C)}function he(C,Y){d[C]!==Y&&(t.pixelStorei(C,Y),d[C]=Y)}function me(C){q.equals(C)===!1&&(t.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function K(C){ue.equals(C)===!1&&(t.viewport(C.x,C.y,C.z,C.w),ue.copy(C))}function j(C,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let ae=ne.get(C);ae===void 0&&(ae=t.getUniformBlockIndex(Y,C.name),t.uniformBlockBinding(Y,ae,ae),ne.set(C,ae))}function fe(C,Y,ne){let xe=c.get(Y).get(C);l[xe]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,xe,ne),l[xe]=ne)}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,re={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,b=null,A=null,S=null,T=null,E=null,_=null,M=new gt(0,0,0),N=0,R=!1,F=null,G=null,D=null,B=null,W=null,q.set(0,0,t.canvas.width,t.canvas.height),ue.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:Be,bindFramebuffer:wt,getBoundFramebuffer:ke,drawBuffers:nt,useProgram:Qe,setBlending:se,setMaterial:Ae,setFlipSided:de,setCullFace:Ke,setLineWidth:Le,setPolygonOffset:tt,setScissorTest:ht,activeTexture:xt,bindTexture:L,unbindTexture:Kt,compressedTexImage2D:ot,compressedTexImage3D:Tt,texImage2D:k,texImage3D:te,pixelStorei:he,getParameter:J,updateUBOMapping:j,uniformBlockBinding:fe,texStorage2D:w,texStorage3D:v,texSubImage2D:ce,texSubImage3D:Gt,compressedTexSubImage2D:We,compressedTexSubImage3D:je,scissor:me,viewport:K,reset:Te}}function Pb(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return p?new OffscreenCanvas(w,v):da("canvas")}function b(w,v,k){let te=1,J=je(w);if((J.width>k||J.height>k)&&(te=k/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let he=Math.floor(te*J.width),me=Math.floor(te*J.height);u===void 0&&(u=m(he,me));let K=v?m(he,me):u;return K.width=he,K.height=me,K.getContext("2d").drawImage(w,0,0,he,me),Ye("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+he+"x"+me+")."),K}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function A(w){return w.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){t.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(w,v,k,te,J,he=!1){if(w!==null){if(t[w]!==void 0)return t[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===t.RED&&(k===t.FLOAT&&(K=t.R32F),k===t.HALF_FLOAT&&(K=t.R16F),k===t.UNSIGNED_BYTE&&(K=t.R8),k===t.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),k===t.SHORT&&me&&(K=me.R16_SNORM_EXT)),v===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(K=t.R8UI),k===t.UNSIGNED_SHORT&&(K=t.R16UI),k===t.UNSIGNED_INT&&(K=t.R32UI),k===t.BYTE&&(K=t.R8I),k===t.SHORT&&(K=t.R16I),k===t.INT&&(K=t.R32I)),v===t.RG&&(k===t.FLOAT&&(K=t.RG32F),k===t.HALF_FLOAT&&(K=t.RG16F),k===t.UNSIGNED_BYTE&&(K=t.RG8),k===t.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),k===t.SHORT&&me&&(K=me.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(K=t.RG8UI),k===t.UNSIGNED_SHORT&&(K=t.RG16UI),k===t.UNSIGNED_INT&&(K=t.RG32UI),k===t.BYTE&&(K=t.RG8I),k===t.SHORT&&(K=t.RG16I),k===t.INT&&(K=t.RG32I)),v===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(K=t.RGB8UI),k===t.UNSIGNED_SHORT&&(K=t.RGB16UI),k===t.UNSIGNED_INT&&(K=t.RGB32UI),k===t.BYTE&&(K=t.RGB8I),k===t.SHORT&&(K=t.RGB16I),k===t.INT&&(K=t.RGB32I)),v===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),k===t.UNSIGNED_INT&&(K=t.RGBA32UI),k===t.BYTE&&(K=t.RGBA8I),k===t.SHORT&&(K=t.RGBA16I),k===t.INT&&(K=t.RGBA32I)),v===t.RGB&&(k===t.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),k===t.SHORT&&me&&(K=me.RGB16_SNORM_EXT),k===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),v===t.RGBA){let j=he?uo:dt.getTransfer(J);k===t.FLOAT&&(K=t.RGBA32F),k===t.HALF_FLOAT&&(K=t.RGBA16F),k===t.UNSIGNED_BYTE&&(K=j===bt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),k===t.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),k===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(w,v){let k;return w?v===null||v===yi||v===bs?k=t.DEPTH24_STENCIL8:v===ni?k=t.DEPTH32F_STENCIL8:v===wa&&(k=t.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===yi||v===bs?k=t.DEPTH_COMPONENT24:v===ni?k=t.DEPTH_COMPONENT32F:v===wa&&(k=t.DEPTH_COMPONENT16),k}function M(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==kt&&w.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function N(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),y.register(w,v,v)}function R(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function F(w){D(w.target)}function G(w){B(w.target)}function D(w){w.removeEventListener("dispose",F),R(w),$(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function B(w){w.removeEventListener("dispose",G),R(w),H(w)}function W(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):D(v))}g.clear(),d.clear()}function $(w){let v=i.get(w);if(v.__webglInit===void 0)return;let k=w.source,te=f.get(k);if(te){let J=te[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&I(w),Object.keys(te).length===0&&f.delete(k)}i.remove(w)}function I(w){let v=i.get(w);t.deleteTexture(v.__webglTexture);let k=w.source,te=f.get(k);delete te[v.__cacheKey],a.memory.textures--}function H(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&D(k),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let he=0;he<v.__webglFramebuffer[J].length;he++)t.deleteFramebuffer(v.__webglFramebuffer[J][he]);else t.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)t.deleteFramebuffer(v.__webglFramebuffer[J]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=w.textures;for(let J=0,he=te.length;J<he;J++){let me=i.get(te[J]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(te[J])}i.remove(w)}let O=0;function Z(){O=0}function re(){return O}function ve(w){O=w}function ze(){let w=O;return w>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,w}function q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ue(w,v){let k=i.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let te=w.image;if(te===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,w,v);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+v)}function Ee(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){se(k,w,v);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+v)}function Ue(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){se(k,w,v);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+v)}function pe(w,v){let k=i.get(w);if(w.version>0&&k.__version!==w.version){Ae(k,w,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+v)}let Be={[lc]:t.REPEAT,[Di]:t.CLAMP_TO_EDGE,[ua]:t.MIRRORED_REPEAT},wt={[kt]:t.NEAREST,[Bc]:t.NEAREST_MIPMAP_NEAREST,[Bd]:t.NEAREST_MIPMAP_LINEAR,[fn]:t.LINEAR,[b0]:t.LINEAR_MIPMAP_NEAREST,[mr]:t.LINEAR_MIPMAP_LINEAR},ke={[T0]:t.NEVER,[Zd]:t.ALWAYS,[R0]:t.LESS,[$d]:t.LEQUAL,[C0]:t.EQUAL,[Yd]:t.GEQUAL,[I0]:t.GREATER,[P0]:t.NOTEQUAL};function nt(w,v){let k=v.magFilter,te=v.minFilter;if(v.type===ni&&v.format!==Ui&&v.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((k!==kt||te!==kt&&te!==Bc)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=kt,te=te!==kt&&te!==fn&&v.mipmaps.length>0?Bc:kt),t.texParameteri(w,t.TEXTURE_WRAP_S,Be[v.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Be[v.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Be[v.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,wt[k]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,wt[te]),v.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==Bd&&v.minFilter!==mr||v.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Qe(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",F),N(v));let te=v.source,J=f.get(te);J===void 0&&(J={},f.set(te,J));let he=q(v);if(he!==w.__cacheKey){J[he]===void 0&&(J[he]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[he].usedTimes++;let me=J[w.__cacheKey];me!==void 0&&(J[w.__cacheKey].usedTimes--,me.usedTimes===0&&I(v)),w.__cacheKey=he,w.__webglTexture=J[he].texture}return k}function Q(w,v,k){return Math.floor(Math.floor(w/k)/v)}function ee(w,v,k,te){let he=w.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,k,te,v.data);else{he.sort((Te,C)=>Te.start-C.start);let me=0;for(let Te=1;Te<he.length;Te++){let C=he[me],Y=he[Te],ne=C.start+C.count,ae=Q(Y.start,v.width,4),xe=Q(C.start,v.width,4);Y.start<=ne+1&&ae===xe&&Q(Y.start+Y.count-1,v.width,4)===ae?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++me,he[me]=Y)}he.length=me+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),fe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Te=0,C=he.length;Te<C;Te++){let Y=he[Te],ne=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),xe=ne%v.width,ye=Math.floor(ne/v.width),$e=ae,ie=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye),n.texSubImage2D(t.TEXTURE_2D,0,xe,ye,$e,ie,k,te,v.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe)}}function se(w,v,k){let te=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=t.TEXTURE_3D);let J=Qe(w,v),he=v.source;n.bindTexture(te,w.__webglTexture,t.TEXTURE0+k);let me=i.get(he);if(he.version!==me.__version||J===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=dt.getPrimaries(dt.workingColorSpace),it=v.colorSpace===gr?null:dt.getPrimaries(v.colorSpace),Ne=v.colorSpace===gr||ie===it?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let j=b(v.image,!1,r.maxTextureSize);j=We(v,j);let fe=s.convert(v.format,v.colorSpace),Te=s.convert(v.type),C=E(v.internalFormat,fe,Te,v.normalized,v.colorSpace,v.isVideoTexture);nt(te,v);let Y,ne=v.mipmaps,ae=v.isVideoTexture!==!0,xe=me.__version===void 0||J===!0,ye=he.dataReady,$e=M(v,j);if(v.isDepthTexture)C=_(v.format===Vi,v.type),xe&&(ae?n.texStorage2D(t.TEXTURE_2D,1,C,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,fe,Te,null));else if(v.isDataTexture)if(ne.length>0){ae&&xe&&n.texStorage2D(t.TEXTURE_2D,$e,C,ne[0].width,ne[0].height);for(let ie=0,it=ne.length;ie<it;ie++)Y=ne[ie],ae?ye&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Te,Y.data):n.texImage2D(t.TEXTURE_2D,ie,C,Y.width,Y.height,0,fe,Te,Y.data);v.generateMipmaps=!1}else ae?(xe&&n.texStorage2D(t.TEXTURE_2D,$e,C,j.width,j.height),ye&&ee(v,j,fe,Te)):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,fe,Te,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,C,ne[0].width,ne[0].height,j.depth);for(let ie=0,it=ne.length;ie<it;ie++)if(Y=ne[ie],v.format!==Mi)if(fe!==null)if(ae){if(ye)if(v.layerUpdates.size>0){let Ne=rf(Y.width,Y.height,v.format,v.type);for(let Se of v.layerUpdates){let rt=Y.data.subarray(Se*Ne/Y.data.BYTES_PER_ELEMENT,(Se+1)*Ne/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Se,Y.width,Y.height,1,fe,rt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,j.depth,fe,Y.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,C,Y.width,Y.height,j.depth,0,Y.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,j.depth,fe,Te,Y.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,C,Y.width,Y.height,j.depth,0,fe,Te,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&xe&&n.texStorage2D(t.TEXTURE_2D,$e,C,ne[0].width,ne[0].height);for(let ie=0,it=ne.length;ie<it;ie++)Y=ne[ie],v.format!==Mi?fe!==null?ae?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Y.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,C,Y.width,Y.height,0,Y.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Te,Y.data):n.texImage2D(t.TEXTURE_2D,ie,C,Y.width,Y.height,0,fe,Te,Y.data)}else if(v.isDataArrayTexture)if(ae){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,C,j.width,j.height,j.depth),ye)if(v.layerUpdates.size>0){let ie=rf(j.width,j.height,v.format,v.type);for(let it of v.layerUpdates){let Ne=j.data.subarray(it*ie/j.data.BYTES_PER_ELEMENT,(it+1)*ie/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,it,j.width,j.height,1,fe,Te,Ne)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,Te,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,fe,Te,j.data);else if(v.isData3DTexture)ae?(xe&&n.texStorage3D(t.TEXTURE_3D,$e,C,j.width,j.height,j.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,Te,j.data)):n.texImage3D(t.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,fe,Te,j.data);else if(v.isFramebufferTexture){if(xe)if(ae)n.texStorage2D(t.TEXTURE_2D,$e,C,j.width,j.height);else{let ie=j.width,it=j.height;for(let Ne=0;Ne<$e;Ne++)n.texImage2D(t.TEXTURE_2D,Ne,C,ie,it,0,fe,Te,null),ie>>=1,it>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ie=t.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ie){ie.appendChild(j),d.add(v),ie.onpaint=rt=>{let jt=rt.changedElements;for(let fi of d)jt.includes(fi.image)&&(fi.needsUpdate=!0)},ie.requestPaint();return}let it;try{it=ie.getElementImageDefaultSize(j)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ie.requestPaint();return}let Ne=Math.ceil(it.width),Se=Math.ceil(it.height);if(Ne===0||Se===0)return;(xe||w.__width!==Ne||w.__height!==Se)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ne,Se,0,t.RGBA,t.UNSIGNED_BYTE,null),w.__width=Ne,w.__height=Se),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Ne,height:Se}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&xe){let ie=je(ne[0]);n.texStorage2D(t.TEXTURE_2D,$e,C,ie.width,ie.height)}for(let ie=0,it=ne.length;ie<it;ie++)Y=ne[ie],ae?ye&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,fe,Te,Y):n.texImage2D(t.TEXTURE_2D,ie,C,fe,Te,Y);v.generateMipmaps=!1}else if(ae){if(xe){let ie=je(j);n.texStorage2D(t.TEXTURE_2D,$e,C,ie.width,ie.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,Te,j)}else n.texImage2D(t.TEXTURE_2D,0,C,fe,Te,j);A(v)&&v.mipmapsAutoUpdate===!0&&S(te),me.__version=he.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ae(w,v,k){if(v.image.length!==6)return;let te=Qe(w,v),J=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+k);let he=i.get(J);if(J.version!==he.__version||te===!0){n.activeTexture(t.TEXTURE0+k);let me=dt.getPrimaries(dt.workingColorSpace),K=v.colorSpace===gr?null:dt.getPrimaries(v.colorSpace),j=v.colorSpace===gr||me===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Se=0;Se<6;Se++)!fe&&!Te?C[Se]=b(v.image[Se],!0,r.maxCubemapSize):C[Se]=Te?v.image[Se].image:v.image[Se],C[Se]=We(v,C[Se]);let Y=C[0],ne=s.convert(v.format,v.colorSpace),ae=s.convert(v.type),xe=E(v.internalFormat,ne,ae,v.normalized,v.colorSpace),ye=v.isVideoTexture!==!0,$e=he.__version===void 0||te===!0,ie=J.dataReady,it=M(v,Y);nt(t.TEXTURE_CUBE_MAP,v);let Ne;if(v.isDepthTexture){if(xe=_(v.format===Vi,v.type),$e)if(ye)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,Y.width,Y.height,0,ne,ae,null)}else if(fe){ye&&$e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,it,xe,Y.width,Y.height);for(let Se=0;Se<6;Se++){Ne=C[Se].mipmaps;for(let rt=0;rt<Ne.length;rt++){let jt=Ne[rt];v.format!==Mi?ne!==null?ye?ie&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,jt.width,jt.height,ne,jt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,xe,jt.width,jt.height,0,jt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,jt.width,jt.height,ne,ae,jt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,xe,jt.width,jt.height,0,ne,ae,jt.data)}}}else{if(Ne=v.mipmaps,ye&&$e){Ne.length>0&&it++;let Se=je(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,it,xe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Te){ye?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,C[Se].width,C[Se].height,ne,ae,C[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,C[Se].width,C[Se].height,0,ne,ae,C[Se].data);for(let rt=0;rt<Ne.length;rt++){let fi=Ne[rt].image[Se].image;ye?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,fi.width,fi.height,ne,ae,fi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,xe,fi.width,fi.height,0,ne,ae,fi.data)}}else{ye?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,ae,C[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,ne,ae,C[Se]);for(let rt=0;rt<Ne.length;rt++){let jt=Ne[rt];ye?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,ne,ae,jt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,xe,ne,ae,jt.image[Se])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),he.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function de(w,v,k,te,J,he){let me=s.convert(k.format,k.colorSpace),K=s.convert(k.type),j=E(k.internalFormat,me,K,k.normalized,k.colorSpace),fe=i.get(v),Te=i.get(k);if(Te.__renderTarget=v,!fe.__hasExternalTextures){let C=Math.max(1,v.width>>he),Y=Math.max(1,v.height>>he);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,he,j,C,Y,v.depth,0,me,K,null):n.texImage2D(J,he,j,C,Y,0,me,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),ce(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,J,Te.__webglTexture,0,Tt(v)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,J,Te.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ke(w,v,k){if(t.bindRenderbuffer(t.RENDERBUFFER,w),v.depthBuffer){let te=v.depthTexture,J=te&&te.isDepthTexture?te.type:null,he=_(v.stencilBuffer,J),me=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ce(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(v),he,v.width,v.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(v),he,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,he,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,w)}else{let te=v.textures;for(let J=0;J<te.length;J++){let he=te[J],me=s.convert(he.format,he.colorSpace),K=s.convert(he.type),j=E(he.internalFormat,me,K,he.normalized,he.colorSpace);ce(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(v),j,v.width,v.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(v),j,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,j,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Le(w,v,k){let te=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);J.__renderTarget=v;let he=te?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),te?pe(v.depthTexture,0):ue(v.depthTexture,0);let me=J.__webglTexture,K=Tt(v),j=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,fe=v.depthTexture.format===Vi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ui)ce(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,me,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,me,0);else if(v.depthTexture.format===Vi)ce(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,me,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(w){let v=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=te}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Le(v.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Le(v.__webglFramebuffer[0],w,0):Le(v.__webglFramebuffer,w,0);else if(k){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=t.createRenderbuffer(),Ke(v.__webglDepthbuffer[te],w,!1);else{let J=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,he)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Ke(v.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ht(w,v,k){let te=i.get(w);v!==void 0&&de(te.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&tt(w)}function xt(w){let v=w.texture,k=i.get(w),te=i.get(v);w.addEventListener("dispose",G),N(w);let J=w.textures,he=w.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=v.version,a.memory.textures++),he){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[K][j]=t.createFramebuffer()}else k.__webglFramebuffer[K]=t.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[K]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(me)for(let K=0,j=J.length;K<j;K++){let fe=i.get(J[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&ce(w)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let j=J[K];k.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let fe=s.convert(j.format,j.colorSpace),Te=s.convert(j.type),C=E(j.internalFormat,fe,Te,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Y=Tt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Y,C,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,k.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),Ke(k.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),nt(t.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)de(k.__webglFramebuffer[K][j],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else de(k.__webglFramebuffer[K],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?S(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(me){for(let K=0,j=J.length;K<j;K++){let fe=J[K],Te=i.get(fe),C=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(C,Te.__webglTexture),nt(C,fe),de(k.__webglFramebuffer,w,fe,t.COLOR_ATTACHMENT0+K,C,0),A(fe)&&S(C)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,te.__webglTexture),nt(K,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)de(k.__webglFramebuffer[j],w,v,t.COLOR_ATTACHMENT0,K,j);else de(k.__webglFramebuffer,w,v,t.COLOR_ATTACHMENT0,K,0);A(v)?S(K):v.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&tt(w)}function L(w){let v=w.textures;for(let k=0,te=v.length;k<te;k++){let J=v[k];if(A(J)&&J.mipmapsAutoUpdate===!0){let he=T(w),me=i.get(J).__webglTexture;n.bindTexture(he,me),S(he),n.unbindTexture()}}}let Kt=[];function ot(w){if(w.samples>0){if(ce(w)===!1){let v=w.textures,k=w.width,te=w.height,J=t.COLOR_BUFFER_BIT,he=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(w),K=v.length>1;if(K)for(let fe=0;fe<v.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Te=i.get(v[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te,0)}t.blitFramebuffer(0,0,k,te,0,0,k,te,J,t.NEAREST),l===!0&&(Kt.length=0,Kt.push(t.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Kt.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Kt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<v.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Te=i.get(v[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Tt(w){return Math.min(r.maxSamples,w.samples)}function ce(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Gt(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function We(w,v){let k=w.colorSpace,te=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==gs&&k!==gr&&(dt.getTransfer(k)===bt?(te!==Mi||J!==Kn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",k)),v}function je(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=Z,this.getTextureUnits=re,this.setTextureUnits=ve,this.setTexture2D=ue,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=ht,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ce,this.dispose=W}function Lb(t,e){function n(i,r=gr){let s,a=dt.getTransfer(r);if(i===Kn)return t.UNSIGNED_BYTE;if(i===zc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Gd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===kd)return t.BYTE;if(i===zd)return t.SHORT;if(i===wa)return t.UNSIGNED_SHORT;if(i===kc)return t.INT;if(i===yi)return t.UNSIGNED_INT;if(i===ni)return t.FLOAT;if(i===Si)return t.HALF_FLOAT;if(i===Hd)return t.ALPHA;if(i===Wd)return t.RGB;if(i===Mi)return t.RGBA;if(i===Ui)return t.DEPTH_COMPONENT;if(i===Vi)return t.DEPTH_STENCIL;if(i===Xd)return t.RED;if(i===Vc)return t.RED_INTEGER;if(i===qr)return t.RG;if(i===Hc)return t.RG_INTEGER;if(i===Wc)return t.RGBA_INTEGER;if(i===ko||i===zo||i===Go||i===Vo)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===$c||i===Yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Kc||i===jc||i===Jc||i===Qc||i===Ho||i===eh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zc||i===Kc)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jc)return s.COMPRESSED_R11_EAC;if(i===Qc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return s.COMPRESSED_RG11_EAC;if(i===eh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===th)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===_h)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===mh)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===xh||i===Wo||i===yh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Mn({vertexShader:Db,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pn(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends Oi{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new pf,m={},b=n.getContextAttributes(),A=null,S=null,T=[],E=[],_=new le,M=null,N=null,R=new Tn;R.viewport=new Dt;let F=new Tn;F.viewport=new Dt;let G=[R,F],D=new Oc,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=T[q];return ue===void 0&&(ue=new ma,T[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=T[q];return ue===void 0&&(ue=new ma,T[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=T[q];return ue===void 0&&(ue=new ma,T[q]=ue),ue.getHandSpace()};function $(q){let ue=E.indexOf(q.inputSource);if(ue===-1)return;let Ee=T[ue];Ee!==void 0&&(Ee.update(q.inputSource,q.frame,c||a),Ee.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",H);for(let q=0;q<T.length;q++){let ue=E[q];ue!==null&&(E[q]=null,T[q].disconnect(ue))}B=null,W=null,p.reset();for(let q in m)delete m[q];if(e.setRenderTarget(A),f=null,u=null,d=null,r=null,S=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",I),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,pe=null;b.depth&&(pe=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ee=b.stencil?Vi:Ui,Ue=b.stencil?bs:yi);let Be={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new qn(u.textureWidth,u.textureHeight,{format:Mi,type:Kn,depthTexture:new dr(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new qn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(q){for(let ue=0;ue<q.removed.length;ue++){let Ee=q.removed[ue],Ue=E.indexOf(Ee);Ue>=0&&(E[Ue]=null,T[Ue].disconnect(Ee))}for(let ue=0;ue<q.added.length;ue++){let Ee=q.added[ue],Ue=E.indexOf(Ee);if(Ue===-1){for(let Be=0;Be<T.length;Be++)if(Be>=E.length){E.push(Ee),Ue=Be;break}else if(E[Be]===null){E[Be]=Ee,Ue=Be;break}if(Ue===-1)break}let pe=T[Ue];pe&&pe.connect(Ee)}}function O(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,Ee=q.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),D.near=F.near=R.near=ue,D.far=F.far=R.far=Ee,(B!==D.near||W!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),D.layers.mask=q.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Ue=q.parent,pe=D.cameras;O(D,Ue);for(let Be=0;Be<pe.length;Be++)O(pe[Be],Ue);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,D,Ue)};function Z(q,ue,Ee){Ee===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(q){return m[q]};let re=null;function ve(q,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ue=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let ke=0;ke<Ee.length;ke++){let nt=Ee[ke],Qe=null;if(f!==null)Qe=f.getViewport(nt);else{let ee=d.getViewSubImage(u,nt);Qe=ee.viewport,ke===0&&(e.setRenderTargetTextures(S,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(S))}let Q=G[ke];Q===void 0&&(Q=new Tn,Q.layers.enable(ke),Q.viewport=new Dt,G[ke]=Q),Q.matrix.fromArray(nt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(nt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ke===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(Q)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ke=d.getDepthInformation(Ee[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,r.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<Ee.length;ke++){let nt=Ee[ke].camera;if(nt){let Qe=m[nt];Qe||(Qe=new Mo,m[nt]=Qe);let Q=d.getCameraImage(nt);Qe.sourceTexture=Q}}}}for(let Ee=0;Ee<T.length;Ee++){let Ue=E[Ee],pe=T[Ee];Ue!==null&&pe!==void 0&&pe.update(Ue,ue,c||a)}re&&re(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let ze=new dg;ze.setAnimationLoop(ve),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}},Fb=new It,Mg=new Je;Mg.set(-1,0,0,0,1,0,0,0,1);function Ub(t,e){function n(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ef(t)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,b,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),A=b.envMap,S=b.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=A*.5,m.map&&(p.map.value=m.map,n(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ob(t,e,n,i){let r={},s={};function a(b,A){let S=A.program;i.uniformBlockBinding(b,S,r[b.id])}function o(b,A){let S=r[b.id];S===void 0&&(g(b),S=l(b),r[b.id]=S,b.addEventListener("dispose",p));let T=A.program;i.updateUBOMapping(b,T);let E=e.render.frame;s[b.id]!==E&&(c(b),s[b.id]=E)}function l(b){let A=t.createBuffer(),S=b.__size,T=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,S,T),t.bindBuffer(t.UNIFORM_BUFFER,null),A}function c(b){let A=r[b.id],S=b.uniforms,T=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let E=0,_=S.length;E<_;E++){let M=S[E];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)h(M[N],E,N,T);else h(M,E,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(b,A,S,T){if(u(b,A,S,T)===!0){let E=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let N=0;N<_.length;N++){let R=_[N],F=y(R,!0);d(R,b.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,b.__data)}}function d(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function u(b,A,S,T){let E=b.value,_=A+"_"+S;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let M=T[_],N=!1;for(let R=0;R<E.length;R++)f(E[R],M,R)===!0&&(N=!0);return N}return f(E,T,_)}function f(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let T=A[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function g(b){let A=b.uniforms,S=0,T=16;for(let _=0,M=A.length;_<M;_++){let N=Array.isArray(A[_])?A[_]:[A[_]];for(let R=0,F=N.length;R<F;R++){let G=N[R],D=Array.isArray(G.value)?G.value:[G.value],B=Array.isArray(A[_])||Array.isArray(G.value),W=S;for(let I=0,H=D.length;I<H;I++){let O=D[I],Z=y(O,B),re=S%T,ve=re%Z.boundary,ze=re+ve;S+=ve,ze!==0&&T-ze<Z.storage&&(S+=T-ze),I===0&&(W=S),S+=Z.storage}let $=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new $((S-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let E=S%T;return E>0&&(S+=T-E),b.__size=S,b.__cache={},this}function y(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(b){let A=b.target;A.removeEventListener("dispose",p),t.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let b in r)t.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:m}}var Bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function kb(){return Hi===null&&(Hi=new mc(Bb,16,16,qr,Si),Hi.name="DFG_LUT",Hi.minFilter=fn,Hi.magFilter=fn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Th=class{constructor(e={}){let{canvas:n=D0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,p=new Set([Wc,Hc,Vc]),m=new Set([Kn,yi,wa,bs,zc,Gc]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,_=[],M=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,G=null,D=null,B=null,W=null;this._outputColorSpace=Xn;let $=0,I=0,H=null,O=-1,Z=null,re=new Dt,ve=new Dt,ze=null,q=new gt(0),ue=0,Ee=n.width,Ue=n.height,pe=1,Be=null,wt=null,ke=new Dt(0,0,Ee,Ue),nt=new Dt(0,0,Ee,Ue),Qe=!1,Q=new vs,ee=new gc,se=!1,Ae=!1,de=new It,Ke=new U,Le=new Dt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function xt(){return H===null?pe:1}let L=i;function Kt(x,P){return n.getContext(x,P)}let ot,Tt,ce,Gt,We,je,w,v,k,te,J,he,me,K,j,fe,Te,C,Y,ne,ae,xe,ye;try{let x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",it,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",Se,!1),L===null){let P="webgl2";if(L=Kt(P,x),L===null)throw Kt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(x){throw n.removeEventListener("webglcontextlost",it,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+x.message),x}function $e(){ot=new K3(L),ot.init(),ae=new Lb(L,ot),Tt=new k3(L,ot,e,ae),ce=new Ib(L,ot),Tt.reversedDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),D=L.createFramebuffer(),B=L.createFramebuffer(),W=L.createFramebuffer(),Gt=new Q3(L),We=new gb,je=new Pb(L,ot,ce,We,Tt,ae,Gt),w=new Z3(R),v=new Jy(L),xe=new O3(L,v),k=new j3(L,v,Gt,xe),te=new tM(L,k,v,xe,Gt),C=new eM(L,Tt,je),j=new z3(We),J=new mb(R,w,ot,Tt,xe,j),he=new Ub(R,We),me=new vb,K=new Eb(ot),Te=new U3(R,w,ce,te,g,l),fe=new Cb(R,te,Tt),ye=new Ob(L,Gt,Tt,ce),Y=new B3(L,ot,Gt),ne=new J3(L,ot,Gt),Gt.programs=J.programs,R.capabilities=Tt,R.extensions=ot,R.properties=We,R.renderLists=me,R.shadowMap=fe,R.state=ce,R.info=Gt}y!==Kn&&(N=new iM(y,n.width,n.height,o,r,s));let ie=new mf(R,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let x=ot.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ot.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(x){x===void 0||x===pe||(pe=x,this.setSize(Ee,Ue,!1))},this.getSize=function(x){return x.set(Ee,Ue)},this.setSize=function(x,P,X=!0){if(ie.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=x,Ue=P,n.width=Math.floor(x*pe),n.height=Math.floor(P*pe),X===!0&&(n.style.width=x+"px",n.style.height=P+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(Ee*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(x,P,X){Ee=x,Ue=P,pe=X,n.width=Math.floor(x*X),n.height=Math.floor(P*X),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(y===Kn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(re)},this.getViewport=function(x){return x.copy(ke)},this.setViewport=function(x,P,X,z){x.isVector4?ke.set(x.x,x.y,x.z,x.w):ke.set(x,P,X,z),ce.viewport(re.copy(ke).multiplyScalar(xt()).round())},this.getScissor=function(x){return x.copy(nt)},this.setScissor=function(x,P,X,z){x.isVector4?nt.set(x.x,x.y,x.z,x.w):nt.set(x,P,X,z),ce.scissor(ve.copy(nt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(x){ce.setScissorTest(Qe=x)},this.setOpaqueSort=function(x){Be=x},this.setTransparentSort=function(x){wt=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,X=!0){let z=0;if(x){let V=!1;if(H!==null){let ge=H.texture.format;V=p.has(ge)}if(V){let ge=H.texture.type,Ce=m.has(ge),_e=Te.getClearColor(),be=Te.getClearAlpha(),Ve=_e.r,Ze=_e.g,ut=_e.b;Ce?(b[0]=Ve,b[1]=Ze,b[2]=ut,b[3]=be,L.clearBufferuiv(L.COLOR,0,b)):(A[0]=Ve,A[1]=Ze,A[2]=ut,A[3]=be,L.clearBufferiv(L.COLOR,0,A))}else z|=L.COLOR_BUFFER_BIT}P&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),G=x},this.dispose=function(){n.removeEventListener("webglcontextlost",it,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),N!==null&&N.dispose(),Te.dispose(),me.dispose(),K.dispose(),je.dispose(),We.dispose(),w.dispose(),te.dispose(),k.dispose(),xe.dispose(),ye.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",fm),ie.removeEventListener("sessionend",pm),os.stop()};function it(x){x.preventDefault(),jd("WebGLRenderer: Context Lost."),F=!0}function Ne(){jd("WebGLRenderer: Context Restored."),F=!1;let x=Gt.autoReset,P=fe.enabled,X=fe.autoUpdate,z=fe.needsUpdate,V=fe.type;$e(),Gt.autoReset=x,fe.enabled=P,fe.autoUpdate=X,fe.needsUpdate=z,fe.type=V}function Se(x){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function rt(x){let P=x.target;P.removeEventListener("dispose",rt),jt(P)}function jt(x){fi(x),We.remove(x)}function fi(x){let P=We.get(x).programs;P!==void 0&&(P.forEach(function(X){J.releaseProgram(X)}),(x.isShaderMaterial||x.isNodeMaterial)&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,X,z,V,ge){P===null&&(P=tt);let Ce=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=Ox(x,P,X,z,V);ce.setMaterial(z,Ce);let be=X.index,Ve=1;if(z.wireframe===!0){if(be=k.getWireframeAttribute(X),be===void 0)return;Ve=2}let Ze=X.drawRange,ut=X.attributes.position,De=Ze.start*Ve,lt=(Ze.start+Ze.count)*Ve;ge!==null&&(De=Math.max(De,ge.start*Ve),lt=Math.min(lt,(ge.start+ge.count)*Ve)),be!==null?(De=Math.max(De,0),lt=Math.min(lt,be.count)):ut!=null&&(De=Math.max(De,0),lt=Math.min(lt,ut.count));let Vt=lt-De;if(Vt<0||Vt===1/0)return;xe.setup(V,z,_e,X,be);let Ct,Rt=Y;if(be!==null&&(Ct=v.get(be),Rt=ne,Rt.setIndex(Ct)),V.isMesh)z.wireframe===!0?(ce.setLineWidth(z.wireframeLinewidth*xt()),Rt.setMode(L.LINES)):Rt.setMode(L.TRIANGLES);else if(V.isLine){let _n=z.linewidth;_n===void 0&&(_n=1),ce.setLineWidth(_n*xt()),V.isLineSegments?Rt.setMode(L.LINES):V.isLineLoop?Rt.setMode(L.LINE_LOOP):Rt.setMode(L.LINE_STRIP)}else V.isPoints?Rt.setMode(L.POINTS):V.isSprite&&Rt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let _n=V._multiDrawStarts,Ie=V._multiDrawCounts,An=V._multiDrawCount,yt=be?v.get(be).bytesPerElement:1,ls=We.get(z).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)ls.setValue(L,"_gl_DrawID",vn),Rt.render(_n[vn]/yt,Ie[vn])}else if(V.isInstancedMesh)Rt.renderInstances(De,Vt,V.count);else if(X.isInstancedBufferGeometry){let _n=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,_n);Rt.renderInstances(De,Vt,Ie)}else Rt.render(De,Vt)};function dm(x,P,X,z){G!==null&&x.isNodeMaterial&&G.setObject(z,x),se===!0&&j.setState(x,X,!1),x.transparent===!0&&x.side===Zn&&x.forceSinglePass===!1?(x.side=Cn,x.needsUpdate=!0,no(x,P,z),x.side=Wr,x.needsUpdate=!0,no(x,P,z),x.side=Zn):no(x,P,z)}this.compile=function(x,P,X=null){X===null&&(X=x),G!==null&&G.renderStart(x,P,X),E=K.get(X),E.init(P),M.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),x!==X&&x.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Ae=this.localClippingEnabled,se=j.init(this.clippingPlanes,Ae),se===!0&&j.setGlobalState(this.clippingPlanes,P),G!==null&&fe.render(E.state.shadowsArray,X,P);let z=new Set;return x.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let _e=ge[Ce];dm(_e,X,P,V),z.add(_e)}else dm(ge,X,P,V),z.add(ge)}),E=M.pop(),G!==null&&G.renderEnd(),z},this.compileAsync=function(x,P,X=null){let z=this.compile(x,P,X);return new Promise(V=>{function ge(){if(z.forEach(function(Ce){let be=We.get(Ce).currentProgram;(be===void 0||be.isReady())&&z.delete(Ce)}),z.size===0){V(x);return}setTimeout(ge,10)}ot.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ku=null;function Fx(x){ku&&ku(x)}function fm(){os.stop()}function pm(){os.start()}let os=new dg;os.setAnimationLoop(Fx),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(x){ku=x,ie.setAnimationLoop(x),x===null?os.stop():os.start()},ie.addEventListener("sessionstart",fm),ie.addEventListener("sessionend",pm),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(x,P);let X=ie.enabled===!0&&ie.isPresenting===!0,z=N!==null&&(H===null||X)&&N.begin(R,H);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,P,H),E=K.get(x,M.length),E.init(P),E.state.textureUnits=je.getTextureUnits(),M.push(E),de.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ee.setFromArrayCamera(P):Q.setFromProjectionMatrix(de,ti,P.reversedDepth),Ae=this.localClippingEnabled,se=j.init(this.clippingPlanes,Ae),T=me.get(x,_.length),T.init(),_.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&zu(Ce,P,-1/0,R.sortObjects)}zu(x,P,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Be,wt),ht=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ht&&Te.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),se===!0&&j.beginShadows();let V=E.state.shadowsArray;if(fe.render(V,x,P),se===!0&&j.endShadows(),(z&&N.hasRenderPass())===!1){let Ce=T.opaque,_e=T.transmissive;if(E.setupLights(),P.isArrayCamera){let be=P.cameras;if(_e.length>0)for(let Ve=0,Ze=be.length;Ve<Ze;Ve++){let ut=be[Ve];gm(Ce,_e,x,ut)}ht&&Te.render(x);for(let Ve=0,Ze=be.length;Ve<Ze;Ve++){let ut=be[Ve];mm(T,x,ut,ut.viewport)}}else _e.length>0&&gm(Ce,_e,x,P),ht&&Te.render(x),mm(T,x,P)}H!==null&&I===0&&(je.updateMultisampleRenderTarget(H),je.updateRenderTargetMipmap(H)),z&&N.end(R),x.isScene===!0&&x.onAfterRender(R,x,P),xe.resetDefaultState(),O=-1,Z=null,M.pop(),M.length>0?(E=M[M.length-1],je.setTextureUnits(E.state.textureUnits),se===!0&&j.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,G!==null&&G.renderEnd()};function zu(x,P,X,z){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)X=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){let Ce=P.isArrayCamera?ee:Q;if(!x.frustumCulled||x.intersectsFrustum(Ce)){z&&Le.setFromMatrixPosition(x.matrixWorld).applyMatrix4(de);let _e=te.update(x),be=x.material;be.visible&&T.push(x,_e,be,X,Le.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let Ce=P.isArrayCamera?ee:Q;if(!x.frustumCulled||x.intersectsFrustum(Ce)){let _e=te.update(x),be=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Le.copy(x.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(x.matrixWorld).applyMatrix4(de)),Array.isArray(be)){let Ve=_e.groups;for(let Ze=0,ut=Ve.length;Ze<ut;Ze++){let De=Ve[Ze],lt=be[De.materialIndex];lt&&lt.visible&&T.push(x,_e,lt,X,Le.z,De,P)}}else be.visible&&T.push(x,_e,be,X,Le.z,null,P)}}}let ge=x.children;for(let Ce=0,_e=ge.length;Ce<_e;Ce++)zu(ge[Ce],P,X,z)}function mm(x,P,X,z){let{opaque:V,transmissive:ge,transparent:Ce}=x;E.setupLightsView(X),se===!0&&j.setGlobalState(R.clippingPlanes,X),z&&ce.viewport(re.copy(z)),V.length>0&&bl(V,P,X),ge.length>0&&bl(ge,P,X),Ce.length>0&&bl(Ce,P,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function gm(x,P,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let De=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new qn(1,1,{generateMipmaps:!0,type:De?Si:Kn,minFilter:mr,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ge=E.state.transmissionRenderTarget[z.id],Ce=z.viewport||re;ge.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),be=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),ht&&Te.render(X);let Ze=R.toneMapping;R.toneMapping=Gi;let ut=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),se===!0&&j.setGlobalState(R.clippingPlanes,z),bl(x,X,z),je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge),ot.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let lt=0,Vt=P.length;lt<Vt;lt++){let Ct=P[lt],{object:Rt,geometry:_n,material:Ie,group:An}=Ct;if(Ie.side===Zn&&Rt.layers.test(z.layers)){let yt=Ie.side;Ie.side=Cn,Ie.needsUpdate=!0,_m(Rt,X,z,_n,Ie,An),Ie.side=yt,Ie.needsUpdate=!0,De=!0}}De===!0&&(je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge))}R.setRenderTarget(_e,be,Ve),R.setClearColor(q,ue),ut!==void 0&&(z.viewport=ut),R.toneMapping=Ze}function bl(x,P,X){let z=P.isScene===!0?P.overrideMaterial:null;for(let V=0,ge=x.length;V<ge;V++){let Ce=x[V],{object:_e,geometry:be,group:Ve}=Ce,Ze=Ce.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),_e.layers.test(X.layers)&&_m(_e,P,X,be,Ze,Ve)}}function _m(x,P,X,z,V,ge){G!==null&&V.isNodeMaterial&&G.setObject(x,V),x.onBeforeRender(R,P,X,z,V,ge),x.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),V.onBeforeRender(R,P,X,z,x,ge),V.transparent===!0&&V.side===Zn&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,R.renderBufferDirect(X,P,z,V,x,ge),V.side=Wr,V.needsUpdate=!0,R.renderBufferDirect(X,P,z,V,x,ge),V.side=Zn):R.renderBufferDirect(X,P,z,V,x,ge),x.onAfterRender(R,P,X,z,V,ge)}function vm(x){let P=0;for(let X of x)X.texture!==null&&P++;return P}function no(x,P,X){P.isScene!==!0&&(P=tt);let z=We.get(x),V=E.state.lights,ge=E.state.shadowsArray,Ce=V.state.version,_e=J.getParameters(x,V.state,ge,P,X,E.state.lightProbeGridArray),be=J.getProgramCacheKey(_e),Ve=z.programs;z.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;z.envMap=w.get(x.envMap||z.environment,Ze),z.envMapRotation=z.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Ve===void 0&&(x.addEventListener("dispose",rt),Ve=new Map,z.programs=Ve,z.programVariants=new Map);let ut=Ve.get(be);if(ut!==void 0){if(z.currentProgram===ut&&z.lightsStateVersion===Ce)return ym(x,_e),ut}else _e.uniforms=J.getUniforms(x),G!==null&&x.isNodeMaterial&&G.build(x,X,_e),x.onBeforeCompile(_e,R),ut=J.acquireProgram(_e,be),Ve.set(be,ut),z.uniforms=_e.uniforms;let De=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(De.clippingPlanes=j.uniform),ym(x,_e),z.needsLights=kx(x),z.lightsStateVersion=Ce,z.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.sunLights.value=V.state.sun,De.sunLightShadows.value=V.state.sunShadow,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.sunShadowMatrix.value=V.state.sunShadowMatrix,De.sunShadowCascade.value=V.state.sunShadowCascade,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=vm(E.state.lightProbeGridArray),z.currentProgram=ut,z.uniformsList=null,ut}function Ux(x,P,X,z,V){let ge=We.get(x),Ce=ge.currentProgram.id+","+z+","+V,_e=ge.programVariants.get(Ce);return _e===void 0?(_e=no(x,P,X),ge.programVariants.set(Ce,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=z,ge.toneMapping=V),_e}function xm(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Ta.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function ym(x,P){let X=We.get(x);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Ox(x,P,X,z,V){P.isScene!==!0&&(P=tt),je.resetTextureUnits();let ge=P.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,_e=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dt.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ve=w.get(z.envMap||Ce,be),Ze=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,Vt=!!X.morphAttributes.color,Ct=Gi;z.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_n=Rt!==void 0?Rt.length:0,Ie=We.get(z),An=E.state.lights;if(se===!0&&(Ae===!0||x!==Z)){let Pt=x===Z&&z.id===O;j.setState(z,x,Pt)}let yt=!1,ls=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==An.state.version||V.isBatchedMesh&&Ie.batching===!1||!V.isBatchedMesh&&Ie.batching===!0||V.isBatchedMesh&&Ie.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ie.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ie.instancing===!1||!V.isInstancedMesh&&Ie.instancing===!0||V.isSkinnedMesh&&Ie.skinning===!1||!V.isSkinnedMesh&&Ie.skinning===!0||V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null||Ie.envMap!==Ve||z.fog===!0&&Ie.fog!==ge||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==j.numPlanes||Ie.numIntersection!==j.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==ut||Ie.morphTargets!==De||Ie.morphNormals!==lt||Ie.morphColors!==Vt||Ie.morphTargetsCount!==_n||Ie.numLightProbeGrids!==vm(E.state.lightProbeGridArray)?yt=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Ct)&&(ls=!0):(yt=!0,Ie.__version=z.version);let vn=Ie.currentProgram;(yt===!0||ls===!0)&&(vn=ls===!0?Ux(z,P,V,_e,Ct):no(z,P,V),G&&z.isNodeMaterial&&G.onUpdateProgram(z,vn,Ie));let El=!1,Nr=!1,cs=!1,mt=vn.getUniforms(),un=Ie.uniforms;if(ce.useProgram(vn.program)&&(El=!0,Nr=!0,cs=!0),z.id!==O&&(O=z.id,Nr=!0),El||Z!==x){ce.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),mt.setValue(L,"projectionMatrix",x.projectionMatrix),mt.setValue(L,"viewMatrix",x.matrixWorldInverse);let rn=mt.map.cameraPosition;rn!==void 0&&rn.setValue(L,Ke.setFromMatrixPosition(x.matrixWorld)),Tt.logarithmicDepthBuffer&&mt.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),Z!==x&&(Z=x,Nr=!0,cs=!0)}if(Ie.needsLights&&(An.state.sunShadowMap.length>0&&mt.setValue(L,"sunShadowMap",An.state.sunShadowMap,je),An.state.directionalShadowMap.length>0&&mt.setValue(L,"directionalShadowMap",An.state.directionalShadowMap,je),An.state.spotShadowMap.length>0&&mt.setValue(L,"spotShadowMap",An.state.spotShadowMap,je),An.state.pointShadowMap.length>0&&mt.setValue(L,"pointShadowMap",An.state.pointShadowMap,je)),V.isSkinnedMesh){mt.setOptional(L,V,"bindMatrix"),mt.setOptional(L,V,"bindMatrixInverse");let Pt=V.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),mt.setValue(L,"boneTexture",Pt.boneTexture,je))}V.isBatchedMesh&&(mt.setOptional(L,V,"batchingTexture"),mt.setValue(L,"batchingTexture",V._matricesTexture,je),mt.setOptional(L,V,"batchingIdTexture"),mt.setValue(L,"batchingIdTexture",V._indirectTexture,je),mt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(L,"batchingColorTexture",V._colorsTexture,je));let pi=X.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&C.update(V,X,vn),(Nr||Ie.receiveShadow!==V.receiveShadow)&&(Ie.receiveShadow=V.receiveShadow,mt.setValue(L,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(un.envMapIntensity.value=P.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=kb()),Nr){if(mt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Bx(un,cs),ge&&z.fog===!0&&he.refreshFogUniforms(un,ge),he.refreshMaterialUniforms(un,z,pe,Ue,E.state.transmissionRenderTarget[x.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Pt=S,rn=0;for(let Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(Pt.textures[rn]=Ii.texture,Pt.min[rn]=Ii.boundingBox.min,Pt.max[rn]=Ii.boundingBox.max,Pt.resolution[rn]=Ii.resolution,Pt.intensity[rn]=Ii.intensity,rn++);for(let Ii in Pt)Pt[Ii].length=rn;un.probesSH.value=Pt.textures,un.probesMin.value=Pt.min,un.probesMax.value=Pt.max,un.probesResolution.value=Pt.resolution,un.probesIntensity.value=Pt.intensity}Ta.upload(L,xm(Ie),un,je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ta.upload(L,xm(Ie),un,je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(L,"center",V.center),mt.setValue(L,"modelViewMatrix",V.modelViewMatrix),mt.setValue(L,"normalMatrix",V.normalMatrix),mt.setValue(L,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Pt=z.uniformsGroups;for(let rn=0,Ii=Pt.length;rn<Ii;rn++){let Mm=Pt[rn];ye.update(Mm,vn),ye.bind(Mm,vn)}}return vn}function Bx(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function kx(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(x,P,X){let z=We.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(x.texture).__webglTexture=P,We.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let X=We.get(x);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,X=0){H=x,$=P,I=X;let z=null,V=!1,ge=!1;if(x){let _e=We.get(x);if(_e.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(L.FRAMEBUFFER,_e.__webglFramebuffer),re.copy(x.viewport),ve.copy(x.scissor),ze=x.scissorTest,ce.viewport(re),ce.scissor(ve),ce.setScissorTest(ze),O=-1;return}else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(x);else if(_e.__hasExternalTextures)je.rebindTextures(x,We.get(x.texture).__webglTexture,We.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ze=x.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(x.width!==Ze.image.width||x.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(x)}}let be=x.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let Ve=We.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ve[P])?z=Ve[P][X]:z=Ve[P],V=!0):x.samples>0&&je.useMultisampledRTT(x)===!1?z=We.get(x).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[X]:z=Ve,re.copy(x.viewport),ve.copy(x.scissor),ze=x.scissorTest}else re.copy(ke).multiplyScalar(pe).round(),ve.copy(nt).multiplyScalar(pe).round(),ze=Qe;if(X!==0&&(z=D),ce.bindFramebuffer(L.FRAMEBUFFER,z)&&ce.drawBuffers(x,z),ce.viewport(re),ce.scissor(ve),ce.setScissorTest(ze),V){let _e=We.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,_e.__webglTexture,X)}else if(ge){let _e=P;for(let be=0;be<x.textures.length;be++){let Ve=We.get(x.textures[be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+be,Ve.__webglTexture,X,_e)}}else if(x!==null&&X!==0){let _e=We.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,X)}O=-1};function Sm(x){let P=We.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=Tt.textureFormatReadable(x.format),P.__typeReadable=Tt.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,X,z,V,ge,Ce,_e=0){if(!(x&&x.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=We.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be){let Ve=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,be);try{let Ze=x.textures[_e],ut=Ze.format,De=Ze.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);let lt=Sm(Ze);if(lt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-z&&X>=0&&X<=x.height-V&&L.readPixels(P,X,z,V,ae.convert(ut),ae.convert(De),ge)}finally{ce.bindFramebuffer(L.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(x,P,X,z,V,ge,Ce,_e=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=We.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be)if(P>=0&&P<=x.width-z&&X>=0&&X<=x.height-V){let Ve=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,be);let Ze=x.textures[_e],ut=Ze.format,De=Ze.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);let lt=Sm(Ze);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),L.readPixels(P,X,z,V,ae.convert(ut),ae.convert(De),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(L.READ_FRAMEBUFFER,Ve);let Ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await F0(L,Ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Vt),L.deleteSync(Ct),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,X=0){let z=Math.pow(2,-X),V=Math.floor(x.image.width*z),ge=Math.floor(x.image.height*z),Ce=P!==null?P.x:0,_e=P!==null?P.y:0;je.setTexture2D(x,0),ce.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ce,_e,V,ge),ce.unbindTexture()},this.copyTextureToTexture=function(x,P,X=null,z=null,V=0,ge=0){let Ce,_e,be,Ve,Ze,ut,De,lt,Vt,Ct=x.isCompressedTexture?x.mipmaps[ge]:x.image;if(X!==null)Ce=X.max.x-X.min.x,_e=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,Ze=X.min.y,ut=X.isBox3?X.min.z:0;else{let mt=Math.pow(2,-V);Ce=Math.floor(x.width*mt),_e=Math.floor(x.height*mt),x.isDataArrayTexture?be=Ct.depth:x.isData3DTexture?be=Math.floor(Ct.depth*mt):be=1,Ve=0,Ze=0,ut=0}z!==null?(De=z.x,lt=z.y,Vt=z.z):(De=0,lt=0,Vt=0);let Rt=ae.convert(P.format),_n=ae.convert(P.type),Ie;P.isData3DTexture?(je.setTexture3D(P,0),Ie=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(je.setTexture2DArray(P,0),Ie=L.TEXTURE_2D_ARRAY):(je.setTexture2D(P,0),Ie=L.TEXTURE_2D),ce.activeTexture(L.TEXTURE0),ce.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ce.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ce.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let An=ce.getParameter(L.UNPACK_ROW_LENGTH),yt=ce.getParameter(L.UNPACK_IMAGE_HEIGHT),ls=ce.getParameter(L.UNPACK_SKIP_PIXELS),vn=ce.getParameter(L.UNPACK_SKIP_ROWS),El=ce.getParameter(L.UNPACK_SKIP_IMAGES);ce.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),ce.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let Nr=x.isDataArrayTexture||x.isData3DTexture,cs=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let mt=We.get(x),un=We.get(P),pi=We.get(mt.__renderTarget),Pt=We.get(un.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,pi.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let rn=0;rn<be;rn++)Nr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.get(x).__webglTexture,V,ut+rn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.get(P).__webglTexture,ge,Vt+rn)),L.blitFramebuffer(Ve,Ze,Ve+Ce,Ze+_e,De,lt,De+Ce,lt+_e,L.DEPTH_BUFFER_BIT,L.NEAREST);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||x.isRenderTargetTexture||We.has(x)){let mt=We.get(x),un=We.get(P);ce.bindFramebuffer(L.READ_FRAMEBUFFER,B),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let pi=0;pi<be;pi++)Nr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.__webglTexture,V,ut+pi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,V),cs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,ge,Vt+pi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,ge),V!==0?L.blitFramebuffer(Ve,Ze,Ve+Ce,Ze+_e,De,lt,De+Ce,lt+_e,L.COLOR_BUFFER_BIT,L.NEAREST):cs?L.copyTexSubImage3D(Ie,ge,De,lt,Vt+pi,Ve,Ze,Ce,_e):L.copyTexSubImage2D(Ie,ge,De,lt,Ve,Ze,Ce,_e);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cs?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(Ie,ge,De,lt,Vt,Ce,_e,be,Rt,_n,Ct.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,ge,De,lt,Vt,Ct.width,Ct.height,be,Rt,Ct.data):L.texSubImage3D(Ie,ge,De,lt,Vt,Ce,_e,be,Rt,_n,Ct):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,De,lt,Ce,_e,Rt,_n,Ct.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,De,lt,Ct.width,Ct.height,Rt,Ct.data):L.texSubImage2D(L.TEXTURE_2D,ge,De,lt,Ce,_e,Rt,_n,Ct);ce.pixelStorei(L.UNPACK_ROW_LENGTH,An),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,ls),ce.pixelStorei(L.UNPACK_SKIP_ROWS,vn),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,El),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Ie),ce.unbindTexture()},this.initRenderTarget=function(x){We.get(x).__webglFramebuffer===void 0&&je.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?je.setTextureCube(x,0):x.isData3DTexture?je.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?je.setTexture2DArray(x,0):je.setTexture2D(x,0),ce.unbindTexture()},this.resetState=function(){$=0,I=0,H=null,ce.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}};var Ba=typeof self<"u"?self:{};function H_(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Ba,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Ft(t,e){t=t.split(".");for(var n,i=Ba;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function ws(){throw Error("Invalid UTF8")}function bg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var gf,Gb,Ih=void 0,Vb=typeof TextDecoder<"u",Hb=typeof TextEncoder<"u";function W_(t){if(Hb)t=(Gb||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var Eg=H_(748402147,!0),Wb=H_(1904398745,!1);function wg(){var t=Ba.navigator;return t&&(t=t.userAgent)?t:""}function uu(t){return uu[" "](t),t}uu[" "]=function(){};var X_={},Qo=null;function Xb(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return(function(s,a){function o(c){for(;l<s.length;){let h=s.charAt(l++),d=Qo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}q_();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function q_(){if(!Qo){Qo={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));X_[n]=i;for(let r=0;r<i.length;r++){let s=i[r];Qo[s]===void 0&&(Qo[s]=r)}}}}var qb=typeof Uint8Array<"u",$_=!(wg().indexOf("Trident")!=-1||wg().indexOf("MSIE")!=-1)&&typeof btoa=="function",Ag=/[-_.]/g,$b={"-":"+",_:"/",".":"="};function Yb(t){return $b[t]||""}function Y_(t){if(!$_)return Xb(t);t=Ag.test(t)?t.replace(Ag,Yb):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function jf(t){return qb&&t!=null&&t instanceof Uint8Array}var ka={};function Jf(t){Z_(ka);var e=t.h;return(e=e==null||jf(e)?e:typeof e=="string"?Y_(e):null)==null?e:t.h=e}var Zb,$i=class{j(){return new Uint8Array(Jf(this)||0)}constructor(t,e){if(Z_(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Ns(){return Zb||=new $i(null,ka)}function Z_(t){if(t!==ka)throw Error("illegal external caller")}function K_(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var Kb=void 0;function sl(t){return K_(t=Error(t),"warning"),t}function za(t,e){if(t!=null){var n=Kb??={},i=n[t]||0;i>=e||(n[t]=i+1,K_(t=Error(),"incident"),(function(r){Ba.setTimeout(()=>{throw r},0)})(t))}}function Bs(){return typeof BigInt=="function"}var $a=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Tr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Jr,jb=Tr("jas",void 0,!0),Tg=Tr(void 0,"0di"),Yo=Tr(void 0,"1oa"),Yi=Tr(void 0,Symbol()),Jb=Tr(void 0,"0ub"),Qb=Tr(void 0,"0ubs"),Af=Tr(void 0,"0ubsb"),eE=Tr(void 0,"0actk"),j_=Tr("m_m","Oa",!0),J_={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},Q_=Object.defineProperties,Pe=$a?jb:"Fa",Rg=[];function hl(t,e){$a||Pe in t||Q_(t,J_),t[Pe]|=e}function tn(t,e){$a||Pe in t||Q_(t,J_),t[Pe]=e}function Ya(t){return hl(t,34),t}function al(t){return hl(t,8192),t}function Qf(t,e){return 2&e&&(t|=2),1|t}tn(Rg,7),Jr=Object.freeze(Rg);var e1={};function Ga(t){return t!=null&&t[j_]===e1}function Pn(t,e){return e===void 0?t.j!==Fs&&!!(2&t.B[Pe]):!!(2&e)&&t.j!==Fs}var Fs={};function du(t,e){if(t!=null){if(typeof t=="string")t=t?new $i(t,ka):Ns();else if(!(t instanceof $i))if(jf(t))t=t.length?new $i(new Uint8Array(t),ka):Ns();else{if(!e)throw Error();t=void 0}}return t}var Hh=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function t1(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var tE={};function Qr(t){return 128&t?tE:void 0}function fu(t){return t.Na=!0,t}var nE=fu(t=>typeof t=="number"),Cg=fu(t=>typeof t=="string"),iE=fu(t=>typeof t=="boolean"),pu=typeof Ba.BigInt=="function"&&typeof Ba.BigInt(0)=="bigint";function Wt(t){var e=t;if(Cg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(nE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return pu?BigInt(t):t=iE(t)?t?"1":"0":Cg(t)?t.trim()||"0":String(t)}var Tf=fu(t=>pu?t>=sE&&t<=oE:t[0]==="-"?Ig(t,rE):Ig(t,aE)),rE=Number.MIN_SAFE_INTEGER.toString(),sE=pu?BigInt(Number.MIN_SAFE_INTEGER):void 0,aE=Number.MAX_SAFE_INTEGER.toString(),oE=pu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Ig(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var n1,lE=typeof Uint8Array.prototype.slice=="function";function ks(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?tp(r,t,e,n):e.call(n,r,t)}function ep(t){var e=n1||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function i1(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Us(t,e)}function cE(t,e){return Wt(Bs()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Us(t,e))}function hE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=i1(t,e))=="number"?n?-t:t:n?"-"+t:t}function r1(t,e){return Bs()?Wt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Wt(mu(t,e))}function Us(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Bs()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Pg(n)+Pg(t));return n}function Pg(t){return t=String(t),"0000000".slice(t.length)+t}function mu(t,e){return 2147483648&e?Bs()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+tp(t,e,Us):Us(t,e)}function zs(t,e,n){if(t.length<16)return ks(Number(t),e,n);if(Bs())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)s*=1e6,(r=1e6*r+Number(t.slice(o,l)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?tp(r,s,e,n):e.call(n,r,s)}function tp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function bi(t){return Array.prototype.slice.call(t)}function s1(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}var Rs=typeof BigInt=="function"?BigInt.asIntN:void 0,el=typeof BigInt=="function"?BigInt.asUintN:void 0,Ei=Number.isSafeInteger,ul=Number.isFinite,es=Math.trunc,uE=Wt(0);function Rf(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Jn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Wh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var dE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Za(t){switch(typeof t){case"bigint":return!0;case"number":return ul(t);case"string":return dE.test(t);default:return!1}}function Er(t){if(t!=null){if(!ul(t))throw sl("enum");t|=0}return t}function Gs(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ul(t)?0|t:void 0}function a1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ul(t)?t>>>0:void 0}function o1(t,e){if(e??=1024,!Za(t))throw sl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return Xh(t);case"bigint":return String(Rs(64,t));default:return Cf(t)}case 1024:switch(n){case"string":return u1(t);case"bigint":return Wt(Rs(64,t));default:return Wt(Ei(t)?t:Cf(t))}case 0:switch(n){case"string":return Xh(t);case"bigint":return Wt(Rs(64,t));default:return np(t)}default:return s1(e)}}function _f(t){return t==null?t:o1(t)}function l1(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function c1(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function np(t){return t=es(t),Ei(t)?t:ks(t,hE)}function h1(t){return(t=es(t))>=0&&Ei(t)?t:ks(t,i1)}function Cf(t){return t=es(t),Ei(t)?String(t):ks(t,mu)}function Lg(t){return(t=es(t))>=0&&Ei(t)?String(t):ks(t,Us)}function Xh(t){var e=es(Number(t));return Ei(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),c1(t)?t:zs(t,mu))}function u1(t){var e=es(Number(t));return Ei(e)?Wt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Bs()?Wt(Rs(64,BigInt(t))):Wt(c1(t)?t:zs(t,mu)))}function If(t){var e=es(Number(t));return Ei(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),l1(t)?t:zs(t,Us))}function qh(t){var e=typeof t;return t==null?t:e==="bigint"?Wt(Rs(64,t)):Za(t)?e==="string"?u1(t):Wt(Ei(t)?t:Cf(t)):void 0}function ip(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Wt(Rs(64,t));if(Za(t)){if(e==="string")return Xh(t);if(e==="number")return np(t)}}function d1(t){if(t==null||typeof t=="string"||t instanceof $i)return t}function f1(t){if(typeof t!="string")throw Error();return t}function Sr(t){if(t!=null&&typeof t!="string")throw Error();return t}function gn(t){return t==null||typeof t=="string"?t:void 0}function rp(t,e,n,i){return Ga(t)?t:Array.isArray(t)?((i=(n=0|t[Pe])|32&i|2&i)!==n&&tn(t,i),new e(t)):(n?2&i?((t=e[Tg])||(Ya((t=new e).B),t=e[Tg]=t),e=t):e=new e:e=void 0,e)}function fE(t,e,n){return e?o1(t,1024):qh(t)??(n?uE:void 0)}function pE(t){return t}var mE={},gE=(function(){try{return uu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),nl=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},_E=gE?(Object.setPrototypeOf(nl.prototype,Map.prototype),Object.defineProperties(nl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),nl):class extends Map{constructor(){super()}};function Dg(t){return t}function vf(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var vE,wr=class extends _E{constructor(t,e,n=Dg,i=Dg){super(),this.N=0|t[Pe],this.P=e,this.aa=n,this.pa=this.P?xE:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return al(Array.from(super.entries(),t))}clear(){vf(this),super.clear()}delete(t){return vf(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new Hh(t,yE,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new Hh(t,wr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return vf(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function xE(t,e,n,i,r,s){return t=rp(t,i,n,s),r&&(t=ap(t)),t}function yE(t){return[t,this.get(t)]}function Ng(){return vE||=new wr(Ya([]),void 0,void 0,void 0,mE)}function gu(t){return Yi?t[Yi]:void 0}function $h(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}wr.prototype.toJSON=void 0;var SE,ME,bE,Pf=class{};function EE(t,e){e<100||za(Qb,1)}function _u(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=Yi;!r&&$a&&a&&(s=t[a])&&$h(s,EE),a=[];var o=t.length;s=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=o&&t[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?s=--o:d=void 0,!c||128&e||r||(l=!0,s=(SE??pE)(s-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<o;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=s){let g=u-h;(e??={})[g]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let g;u=+f,c&&!Number.isNaN(u)&&(g=u+h)<s?a[g]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[s]=e),r&&(n=Yi)&&(t=gu(t))&&t instanceof Pf&&(a[n]=(function(f){var g=new Pf;return $h(f,(y,p,m)=>{g[p]=bi(m)}),g.h=f.h,g})(t)),a}function wE(t){return t[0]=ol(t[0]),t[1]=ol(t[1]),t}function ol(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Tf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Pe];return t.length===0&&1&e?void 0:_u(t,e,ol)}if(Ga(t))return p1(t);if(t instanceof $i){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if($_){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),q_(),n=X_[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],o=e[c+2],l=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+s+a+o}switch(l=0,o=r,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||r;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+r}e=i.join("")}t=t.h=e}return t}return t instanceof wr?t=t.size!==0?t.da(wE):void 0:void 0}return t}function p1(t){return _u(t=t.B,0|t[Pe],ol)}function Cs(t,e){return m1(t,e[0],e[1])}function m1(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Pe],Eg&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(Eg)throw Error("carr");za(eE,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&tn(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(n[s+e]=l[o],delete l[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return tn(t,64|r|i),t}function AE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Pe];return t.length===0&&1&n?void 0:Fg(t,n,e)}if(Ga(t))return Ug(t);if(t instanceof wr){if(2&(e=t.N))return t;if(!t.size)return;if(n=Ya(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:Ga(r)?Ug(r):Array.isArray(r)?Fg(r,0|r[Pe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof $i?t:void 0}function Fg(t,e,n){return 2&e||(!n||4096&e||16&e?t=Ka(t,e,!1,n&&!(16&e)):(hl(t,34),4&e&&Object.freeze(t))),t}function sp(t,e,n){return t=new t.constructor(e),n&&(t.j=Fs),t.o=Fs,t}function Ug(t){var e=t.B,n=0|e[Pe];return Pn(t,n)?t:op(t,e,n)?sp(t,e):Ka(e,n)}function g1(t){var e=t.B,n=0|e[Pe];return op(t,e,n)?sp(t,e,!0):new t.constructor(Ka(e,n,!1))}function Ka(t,e,n,i){return i??=!!(34&e),t=_u(t,e,AE,i),i=32,n&&(i|=2),tn(t,e=16769217&e|i),t}function ap(t){var e=t.B,n=0|e[Pe];return Pn(t,n)?op(t,e,n)?sp(t,e,!0):new t.constructor(Ka(e,n,!1)):t}function ja(t){if(t.j!==Fs)return!1;var e=t.B;return hl(e=Ka(e,0|e[Pe]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function Vs(t){if(!ja(t)&&Pn(t,0|t.B[Pe]))throw Error()}function ts(t,e){e===void 0&&(e=0|t[Pe]),32&e&&!(4096&e)&&tn(t,4096|e)}function op(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(tn(e,2|n),t.j=Fs,!0)}var _1=Wt(0),$r={};function Ot(t,e,n,i){if((e=Zi(t.B,e,void 0,i))!==null||n&&t.o!==Fs)return e}function Zi(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function et(t,e,n,i){Vs(t);var r=t.B;return en(r,0|r[Pe],e,n,i),t}function en(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Pe])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function v1(t,e){return Ga(t=Zi(t.B,e))||Array.isArray(t)}function x1(t,e,n){return v1(t,e=b1(t,n)===e?e:-1)}function As(t,e,n,i,r){var s=t.B,a=0|s[Pe];i=i&&i!==4?i!==1&&(t?Pn(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&ja(t)&&(a=0|(s=t.B)[Pe]);var o=(t=lp(s,e))===Jr?7:0|t[Pe],l=Qf(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(tn(t,l),2&l&&Object.freeze(t)),y1(t,l,s,a,e,i,c,r)}function y1(t,e,n,i,r,s,a,o){var l=e,c=Va(e);return c&&s===2&&(t=bi(t),l=0,e=Is(e,i),i=en(n,i,r,t),c=!1),c||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&tn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&tn(t,e))),2&e||!(4096&e||16&e)||ts(n,i),t}function lp(t,e,n){return t=Zi(t,e,n),Array.isArray(t)?t:Jr}function Va(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function S1(t){return du(t,!0)}function M1(t){t=bi(t);for(let e=0;e<t.length;e++){let n=t[e]=bi(t[e]);Array.isArray(n[1])&&(n[1]=Ya(n[1]))}return al(t)}function Da(t,e,n,i){Vs(t),en(t=t.B,0|t[Pe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function ns(t,e,n){if(2&e)throw Error();var i=Qr(e),r=lp(t,n,i),s=r===Jr?7:0|r[Pe],a=Qf(s,e);return(2&a||Va(a)||16&a)&&(a===s||Va(a)||tn(r,a),r=bi(r),s=0,a=Is(a,e),en(t,e,n,r,i)),(a&=-1549)!==s&&tn(r,a),r}function b1(t,e){return hp(cp(t=t.B),t,void 0,e)}function cp(t){if($a)return t[Yo]??(t[Yo]=new Map);if(Yo in t)return t[Yo];var e=new Map;return Object.defineProperty(t,Yo,{value:e}),e}function E1(t,e,n,i,r){var s=cp(t),a=hp(s,t,e,n,r);return a!==i&&(a&&(e=en(t,e,a,void 0,r)),s.set(n,i)),e}function hp(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];Zi(e,o,r)!=null&&(s!==0&&(n=en(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function up(t,e,n){var i=0|t[Pe],r=Qr(i),s=Zi(t,n,r);if(Ga(s)){if(!Pn(s))return ja(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&Ya(a));if(a){let o=0|a[Pe];2&o&&(a=Ka(a,o))}return(a=Cs(a,e))!==s&&en(t,i,n,a,r),a}function TE(t,e,n,i,r){var s=!1;if(i=(function(a,o,l,c){return Zi(a,o,l,c)})(t,i,r,a=>{var o=rp(a,n,!1,e);return s=o!==a&&o!=null,o}),i!=null)return s&&!Pn(i)&&ts(t,e),i}function Mt(t,e,n,i){var r=t.B,s=0|r[Pe];if((e=TE(r,s,e,n,i))==null)return e;if(!Pn(t,s=0|r[Pe])){let a=ap(e);a!==e&&(ja(t)&&(s=0|(r=t.B)[Pe]),ts(r,s=en(r,s,n,e=a,i)))}return e}function w1(t,e,n,i,r,s,a,o){s=s&&s!==4?s!==1&&(t?Pn(t,n):2&n)?1:s:4,a=!!a||s===3;var l=!!o&&!(t?Pn(t,n):2&n);(s===2||l)&&t&&ja(t)&&(n=0|(e=t.B)[Pe]);var c=(t=lp(e,r))===Jr?7:0|t[Pe],h=Qf(c,n);if(o=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let g=!f,y=!0,p=0,m=0;for(;p<d.length;p++){let b=rp(d[p],i,!1,u);if(b instanceof i){if(!f){let A=Pn(b);g&&=!A,y&&=A}d[m++]=b}}m<p&&(d.length=m),h|=4,h=y?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(tn(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(Va(h)&&(t=bi(t),h=Is(h,n),n=en(e,n,r,t)),i=t,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=ap(d))&&(i[c]=h);l|=8,tn(t,h=l=i.length?4096|l:-4097&l)}return y1(t,h,e,n,r,s,o,a)}function Hs(t,e,n){var i=t.B;return w1(t,i,0|i[Pe],e,n,void 0,!1,!0)}function A1(t){return t==null&&(t=void 0),t}function He(t,e,n,i,r){return et(t,n,i=A1(i),r),i&&!Pn(i)&&ts(t.B),t}function Mr(t,e,n,i){e:{var r=i=A1(i);Vs(t);let s=t.B,a=0|s[Pe];if(r==null){let o=cp(s);if(hp(o,s,a,n)!==e)break e;o.set(n,0)}else a=E1(s,a,n,e);en(s,a,e,r)}return i&&!Pn(i)&&ts(t.B),t}function Lf(t,e,n){Vs(t);var i=t.B,r=0|i[Pe];if(n==null)en(i,r,e);else{var s=n===Jr?7:0|n[Pe],a=s,o=Va(s),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Pn(d),c&&=!d,h&&=d)}o||(s=c?13:5,s=h?-4097&s:4096|s),l&&s===a||(n=bi(n),a=0,s=Is(s,r)),s!==a&&tn(n,s),r=en(i,r,e,n),2&s||!(4096&s||16&s)||ts(i,r)}return t}function Is(t,e){return-273&(2&e?2|t:-3&t)}function Yh(t,e,n,i){Vs(t);var r=t.B;t=w1(t,r,0|r[Pe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Jr?7:0|t[Pe],(i=Pn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&tn(t,n),i||ts(r)}function ai(t,e,n){return Gs(Ot(t,e,n))}function In(t,e){return Ot(t,e,void 0,Jn)??0}function Df(t,e,n,i){return Mt(t,e,n=b1(t,i)===n?n:-1,void 0)}function wi(t,e,n){if(n!=null){if(typeof n!="number"||!ul(n))throw sl("int32");n|=0}et(t,e,n)}function Fh(t,e,n){return et(t,e,n==null?n:(function(i){if(s??=1024,!Za(i))throw sl("uint64");var r=typeof i;switch(s){case 512:switch(r){case"string":return If(i);case"bigint":return String(el(64,i));default:return Lg(i)}case 1024:switch(r){case"string":var s=es(Number(i));return Ei(s)&&s>=0?i=Wt(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Bs()?Wt(el(64,BigInt(i))):Wt(l1(i)?i:zs(i,Us))),i;case"bigint":return Wt(el(64,i));default:return Wt(i>=0&&Ei(i)?i:Lg(i))}case 0:switch(r){case"string":return If(i);case"bigint":return Wt(el(64,i));default:return h1(i)}default:return s1(s)}})(n))}function Ge(t,e,n){et(t,e,n==null?n:Rf(n))}function oi(t,e,n){Da(t,e,Sr(n),"")}function Zh(t,e,n){{Vs(t);let a=t.B,o=0|a[Pe];if(n==null)en(a,o,e);else{var i=t=n===Jr?7:0|n[Pe],r=Va(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=bi(n),i=0,t=Is(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let l=n[r],c=f1(l);Object.is(l,c)||(s&&(n=bi(n),i=0,t=Is(t,o),s=!1),n[r]=c)}t!==i&&(s&&(n=bi(n),t=Is(t,o)),tn(n,t)),en(a,o,e,n)}}}function vu(t,e,n){Vs(t),As(t,e,gn,2,!0).push(f1(n))}var Ia=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function xu(t,e){if(typeof t=="string")return new Ia(Y_(t),e);if(Array.isArray(t))return new Ia(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Ia(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Ia(t,!1);if(t.constructor===$i)return e=Jf(t)||new Uint8Array(0),new Ia(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Ia(t,!1);throw Error()}function dp(t,e){var n=0,i=0,r=0,s=t.j,a=t.h;do{var o=s[a++];n|=(127&o)<<r,r+=7}while(r<32&&128&o);if(r>32)for(i|=(127&o)>>4,r=3;r<32&&128&o;r+=7)i|=(127&(o=s[a++]))<<r;if(Ps(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function fp(t){for(var e=0,n=t.h,i=n+10,r=t.j;n<i;){let s=r[n++];if(e|=s,!(128&s))return Ps(t,n),!!(127&e)}throw Error()}function Ar(t){return T1(t,!1)}function T1(t,e){var n=t.j,i=t.h,r=n[i++],s=127&r;if(128&r&&(s|=(127&(r=n[i++]))<<7,128&r&&(s|=(127&(r=n[i++]))<<14,128&r&&(s|=(127&(r=n[i++]))<<21,128&r)))){if(s|=(r=n[i++])<<28,e){if(240&r)throw Error()}else if(128&r&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Ps(t,i),s}function Ki(t){return Ar(t)>>>0}function Kh(t){return dp(t,r1)}function Nf(t){var e=t.j,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],Ps(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function jh(t){var e=Nf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function RE(t){return Ar(t)}function Ps(t,e){if(t.h=e,e>t.i)throw Error()}function R1(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function C1(t,e){if(e==0)return Ns();var n=R1(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):lE?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Ns():new $i(n,ka)}var CE=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:r=!1}={}){this.fa=i,this.oa=r,t&&(t=xu(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},Og=[],Ha=0;function I1(t,e,n,i){if(Jh.length){let r=Jh.pop();return r.C(i),r.h.init(t,e,n,i),r}return new IE(t,e,n,i)}function P1(t){t.h.clear(),t.i=-1,t.j=-1,Jh.length<100&&Jh.push(t)}function L1(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=Wb?T1(t.h,!0)>>>0:Ki(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function Uh(t){try{switch(t.j){case 0:t.j!=0?Uh(t):fp(t.h);break;case 1:var e=t.h;Ps(e,e.h+8);break;case 2:if(t.j!=2)Uh(t);else{var n=Ki(t.h),i=t.h;Ps(i,i.h+n)}break;case 5:var r=t.h;Ps(r,r.h+4);break;case 3:D1();let s=t.i;try{for(;;){if(!L1(t))throw Error();if(t.j==4){if(t.i!=s)throw Error();break}Uh(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Ha>0&&Ha--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function D1(){if(Ha>=100)throw new SyntaxError;Ha++}function dl(t,e,n){var i=t.h.i,r=Ki(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.i=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.i=i,e}function pp(t){var e=Ki(t.h),n=R1(t=t.h,e);if(t=t.j,Vb){var i,r=t;(i=gf)||(i=gf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(Ih===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ih=!0}catch{Ih=!1}}throw!Ih&&(gf=void 0),o}}else{e=(s=n)+e,n=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?ws():(o=t[s++],a<194||(192&o)!=128?(s--,ws()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?ws():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,ws()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?ws():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,ws()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):ws(),n.length>=8192&&(l=bg(l,n),n.length=0)}s=bg(l,n)}return s}function mp(t){var e=Ki(t.h);return C1(t.h,e)}function fl(t,e,n){var i=Ki(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var IE=class{constructor(t,e,n,i){if(Og.length){let r=Og.pop();r.init(t,e,n,i),t=r}else t=new CE(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},Jh=[];function PE(t,e){return new Qh(t,e)}function LE(t,e){return new eu(t,e)}function DE(t){return new Qh(4294967295&t,Math.floor(t/4294967296))}var NE,Qh=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function FE(t){return new eu(4294967295&t,Math.floor(t/4294967296))}var UE,Bg,kg,zg,xf,Gg,Zo,Ph,eu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function N1(t,e,n){return typeof BigInt64Array<"u"?(Zo||(Zo=new BigInt64Array(1),Ph=new Uint32Array(Zo.buffer),Zo[0]=BigInt(1),Gg=Ph[0]===1),Zo[0]=t,new e(Ph[t=Gg?0:1],Ph[1-t])):(xf||(Bg=BigInt(Number.MIN_SAFE_INTEGER),kg=BigInt(Number.MAX_SAFE_INTEGER),zg=BigInt(4294967295),xf=BigInt(32)),t>=Bg&&t<=kg?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&zg),Number(t>>xf))))}function Kr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function ll(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Ja(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function pl(t,e){if(e>=0)Ja(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var OE=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function F1(t,e){Kr(this,t,e)}function BE(t,e){var n=e>>31;Kr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Wa(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function Dn(t,e,n){Ja(t.h,8*e+n)}function gp(t,e){return Dn(t,e,2),e=t.h.end(),Wa(t,e),e.push(t.j),e}function _p(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function U1(t,e,n){if(n!=null)switch(Dn(t,e,0),typeof n){case"number":ks(n,F1,t.h);break;case"bigint":e=N1(n,eu,FE),Kr(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?zs(n,LE):null:UE||=new eu(0,0),Kr(t.h,e.j,e.h)}}function ml(t,e,n){Dn(t,e,2),Ja(t.h,n.length),Wa(t,t.h.end()),Wa(t,n)}function tu(t,e,n,i){n!=null&&(e=gp(t,e),i(n,t),_p(t,e))}var kE=class{constructor(){this.i=[],this.j=0,this.h=new OE}};function ci(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var vp=ci(),O1=ci(),xp=ci(),yu=ci(),yp=ci(),Su=ci(),zE=ci(),GE=ci(),Mu=ci(),VE=ci(),bu=ci(),Sp=ci();function Rr(t,e,n){var i=t.B;Yi&&Yi in i&&(i=i[Yi])&&delete i[e.h],i=Qr(0|t.B[Pe]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var we=class{constructor(t,e){this.B=m1(t,e,void 0,2048)}toJSON(){return p1(this)}v(){var t=Fw,e=this.B,n=t.h,i=Yi;return $a&&i&&e[i]?.[n]!=null&&za(Jb,3),e=Qr(0|this.B[Pe]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};we.prototype[j_]=e1,we.prototype.toString=function(){return this.B.toString()};var Qa=class{constructor(t,e,n){this.h=t,this.j=e,t=vp,this.i=!!t&&n===t||!1}};function Eu(t,e){return new Qa(t,e,vp)}function B1(t,e,n,i,r){tu(t,n,V1(e,i),r)}var k1,z1,HE=Eu(function(t,e,n,i,r){return t.j===2&&(dl(t,up(e,i,n),r),!0)},B1),WE=Eu(function(t,e,n,i,r){return t.j===2&&(dl(t,up(e,i,n),r),!0)},B1),wu=Symbol(),Au=Symbol(),Ff=Symbol(),Vg=Symbol(),Hg=Symbol();function Ws(t,e,n,i){var r=i[t];if(r)return r;(r={}).Ca=i,r.ba=(function(d){switch(typeof d){case"boolean":return ME||=[0,void 0,!0];case"number":return d>0?void 0:d===0?bE||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,k1??=s,z1??=i[a+1],s=i[a+=2]));for(var o={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=i[++a]}for(l=1;s!==void 0;){let d;typeof s=="number"&&(l+=s,s=i[++a]);var c=void 0;if(s instanceof Qa?d=s:(d=HE,a--),d?.i){s=i[++a],c=i;var h=a;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);l<h;l++){let u=o[l];c?n(r,l,d,c,u):e(r,l,d,u)}}return i[t]=r}function G1(t){return Array.isArray(t)?t[0]instanceof Qa?t:[WE,t]:[t,void 0]}function V1(t,e){return t instanceof we?t.B:Array.isArray(t)?Cs(t,e):void 0}function Mp(t,e,n,i){var r=n.h;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function bp(t,e,n,i,r){var s,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=Ws(Au,Mp,bp,i).ba,s||=Ep(i),r)}function Ep(t){var e=t[Ff];if(e!=null)return e;var n=Ws(Au,Mp,bp,t);return e=n.va?(i,r)=>k1(i,r,n):(i,r)=>{e:{D1();try{for(;L1(r)&&r.j!=4;){let u=r.i,f=n[u];if(f==null){let g=n.extensions;if(g){let y=g[u];if(y){let p=qE(y);p!=null&&(f=n[u]=p)}}}if(f==null||!f(r,i,u)){var s=r;let g=s.o;if(Uh(s),s.ua)var a=void 0;else{let y=s.h.h-g;s.h.h=g,a=C1(s.h,y)}s=void 0;var o=i,l=u,c=a;c&&((s=o[Yi]??(o[Yi]=new Pf))[l]??(s[l]=[])).push(c)}}let d=gu(i);d&&(d.h=n.Ca[Hg]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Ha>0&&Ha--}h=void 0}return h},t[Ff]=e,t[Hg]=XE.bind(t),e}function XE(t,e,n,i){var r=this[Au],s=this[Ff],a=Cs(void 0,r.ba),o=gu(t);if(o){var l=!1,c=r.extensions;if(c){if(r=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=I1(f);try{l=!0,s(a,h)}finally{P1(h)}}else i?.(t,d,u)},e==null)$h(o,r);else if(o!=null){let h=o[e];h&&r(o,e,h)}if(l){let h=0|t[Pe];if(2&h&&2048&h&&!n?.Qa)throw Error();let d=Qr(h),u=(f,g)=>{if(Zi(t,f,d)!=null){if(n?.Pa===1)return;throw Error()}g!=null&&(h=en(t,h,f,g,d)),delete o[f]};e==null?t1(a,0|a[Pe],(f,g)=>{u(f,g)}):u(e,Zi(a,e,d))}}}}function qE(t){var e=(t=G1(t))[0].h;if(t=t[1]){let n=Ep(t),i=Ws(Au,Mp,bp,t).ba;return(r,s,a)=>e(r,s,a,i,n)}return e}function Tu(t,e,n){t[e]=n.j}function Ru(t,e,n,i){var r,s,a=n.j;t[e]=(o,l,c)=>a(o,l,c,s||=Ws(wu,Tu,Ru,i).ba,r||=H1(i))}function H1(t){var e=t[Vg];if(!e){let n=Ws(wu,Tu,Ru,t);e=(i,r)=>W1(i,r,n),t[Vg]=e}return e}function W1(t,e,n){t1(t,0|t[Pe],(i,r)=>{if(r!=null){var s=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=G1(l))[0].j;if(l=l[1]){let h=H1(l),d=Ws(wu,Tu,Ru,l).ba;l=a.va?z1(d,h):(u,f,g)=>c(u,f,g,d,h)}else l=c;return a[o]=l}})(n,i);s?s(e,r,i):i<500||za(Af,3)}}),(t=gu(t))&&$h(t,(i,r,s)=>{for(Wa(e,e.h.end()),i=0;i<s.length;i++)Wa(e,Jf(s[i])||new Uint8Array(0))})}var $E=Wt(0);function Cr(t,e,n){if(Array.isArray(e)){var i=0|e[Pe];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&tn(e,t),n&&2&t&&Object.freeze(e),e}}var X1=(t,e)=>{var n=new kE;W1(t.B,n,Ws(wu,Tu,Ru,e)),Wa(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.i=[t],t};function Zt(t,e,n){return new Qa(t,e,n)}function Ir(t,e,n){return new Qa(t,e,n)}function cn(t,e,n){en(t,0|t[Pe],e,n,Qr(0|t[Pe]))}var YE=Eu(function(t,e,n,i,r){if(t.j!==2)return!1;if(t=bi(t=dl(t,Cs([void 0,void 0],i),r)),r=Qr(i=0|e[Pe]),2&i)throw Error();var s=Zi(e,n,r);if(s instanceof wr)2&s.N?((s=s.da()).push(t),en(e,i,n,s,r)):s.Ka(t);else if(Array.isArray(s)){var a=0|s[Pe];8192&a||tn(s,a|=8192),2&a&&en(e,i,n,s=M1(s),r),s.push(t)}else en(e,i,n,al([t]),r);return!0},function(t,e,n,i,r){if(e instanceof wr)e.forEach((s,a)=>{tu(t,n,Cs([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&tu(t,n,Cs(a,i),r)}al(e)}});function q1(t,e,n){(e=Jn(e))!=null&&(Dn(t,n,5),ll(t.h,ep(e)))}function wp(t,e,n){(e=ip(e))!=null&&U1(t,n,e)}function $1(t,e,n){(e=Gs(e))!=null&&e!=null&&(Dn(t,n,0),pl(t.h,e))}function Y1(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Dn(t,n,0),t.h.h.push(e?1:0))}function Z1(t,e,n){(e=gn(e))!=null&&ml(t,n,W_(e))}function K1(t,e,n,i,r){tu(t,n,V1(e,i),r)}function Ap(t,e,n){(e=d1(e))!=null&&ml(t,n,xu(e,!0).buffer)}function j1(t,e,n){(e=a1(e))!=null&&e!=null&&(Dn(t,n,0),Ja(t.h,e))}function J1(t,e,n){(e=Gs(e))!=null&&(e=parseInt(e,10),Dn(t,n,0),pl(t.h,e))}function Q1(t,e,n){return(t.j===5||t.j===2)&&(e=ns(e,0|e[Pe],n),t.j==2?fl(t,jh,e):e.push(jh(t.h)),!0)}function ev(t,e,n){return t.j===0&&(cn(e,n,Kh(t.h)),!0)}function tv(t,e,n){return(t.j===0||t.j===2)&&(e=ns(e,0|e[Pe],n),t.j==2?fl(t,Ar,e):e.push(Ar(t.h)),!0)}function nv(t,e,n){return t.j===2&&(cn(e,n,(t=mp(t))===Ns()?void 0:t),!0)}var Wg=Zt(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=Nf(i);var r=Nf(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,cn(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Jn(e))!=null&&(Dn(t,n,1),t=t.h,(n=n1||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),ll(t,e),ll(t,n))},VE),Xt=Zt(function(t,e,n){return t.j===5&&(cn(e,n,jh(t.h)),!0)},q1,Mu),ZE=Ir(Q1,function(t,e,n){if((e=Cr(Jn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Dn(i,r,5),ll(i.h,ep(s)))}},Mu),Tp=Ir(Q1,function(t,e,n){if((e=Cr(Jn,e,!0))!=null&&e.length)for(Dn(t,n,2),Ja(t.h,4*e.length),n=0;n<e.length;n++)ll(t.h,ep(e[n]))},Mu),KE=Zt(function(t,e,n){return t.j===5&&(cn(e,n,(t=jh(t.h))===0?void 0:t),!0)},q1,Mu),Ko=Zt(function(t,e,n){return ev(t,e,n)},wp,Su),Nt=Zt(function(t,e,n){return ev(t,e,n)},wp,Su),jE=Ir(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=ns(e,0|e[Pe],n),t.j==2?fl(t,Kh,e):e.push(Kh(t.h)),t=!0),t},function(t,e,n){if((e=Cr(ip,e,!1))!=null)for(let i=0;i<e.length;i++)U1(t,n,e[i])},Su),Oh=Zt(function(t,e,n){return t.j!==0?e=!1:(cn(e,n,(t=Kh(t.h))===$E?void 0:t),e=!0),e},wp,Su),nu=Zt(function(t,e,n){return t.j!==0?t=!1:(cn(e,n,dp(t.h,cE)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return Wt(el(64,i));if(Za(i)){if(r==="string")return If(i);if(r==="number")return h1(i)}})(e),e!=null&&e!=null)switch(Dn(t,n,0),typeof e){case"number":ks(e,F1,t.h);break;case"bigint":n=N1(e,Qh,DE),Kr(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?zs(e,PE):null:NE||=new Qh(0,0),Kr(t.h,n.j,n.h)}},zE),at=Zt(function(t,e,n){return t.j===0&&(cn(e,n,Ar(t.h)),!0)},$1,yu),Xg=Ir(tv,function(t,e,n){if((e=Cr(Gs,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Dn(i,r,0),pl(i.h,s))}},yu),eo=Ir(tv,function(t,e,n){if((e=Cr(Gs,e,!0))!=null&&e.length){n=gp(t,n);for(let i=0;i<e.length;i++)pl(t.h,e[i]);_p(t,n)}},yu),Ts=Zt(function(t,e,n){return t.j===0&&(cn(e,n,(t=Ar(t.h))===0?void 0:t),!0)},$1,yu),Xe=Zt(function(t,e,n){return t.j===0&&(cn(e,n,fp(t.h)),!0)},Y1,O1),Ls=Zt(function(t,e,n){return t.j===0&&(cn(e,n,(t=fp(t.h))===!1?void 0:t),!0)},Y1,O1),on=Ir(function(t,e,n){return t.j===2&&(t=pp(t),ns(e,0|e[Pe],n).push(t),!0)},function(t,e,n){if((e=Cr(gn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ml(i,r,W_(s))}},xp),xr=Zt(function(t,e,n){return t.j===2&&(cn(e,n,(t=pp(t))===""?void 0:t),!0)},Z1,xp),oe=Zt(function(t,e,n){return t.j===2&&(cn(e,n,pp(t)),!0)},Z1,xp),Ut=(function(t,e,n=vp){return new Qa(t,e,n)})(function(t,e,n,i,r){return t.j===2&&(i=Cs(void 0,i),ns(e,0|e[Pe],n).push(i),dl(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)K1(t,e[s],n,i,r);1&(t=0|e[Pe])||tn(e,1|t)}}),_t=Eu(function(t,e,n,i,r,s){if(t.j!==2)return!1;var a=0|e[Pe];return E1(e,a,s,n,Qr(a)),dl(t,e=up(e,i,n),r),!0},K1),Na=Zt(function(t,e,n){return t.j===2&&(cn(e,n,mp(t)),!0)},Ap,bu),iv=Ir(function(t,e,n){return t.j===2&&(t=mp(t),ns(e,0|e[Pe],n).push(t),!0)},function(t,e,n){if((e=Cr(d1,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ml(i,r,xu(s,!0).buffer)}},bu),rv=Zt(function(t,e,n){return t.j===0&&(cn(e,n,Ki(t.h)),!0)},j1,yp),JE=Ir(function(t,e,n){return(t.j===0||t.j===2)&&(e=ns(e,0|e[Pe],n),t.j==2?fl(t,Ki,e):e.push(Ki(t.h)),!0)},function(t,e,n){if((e=Cr(a1,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Dn(i,r,0),Ja(i.h,s))}},yp),QE=Zt(function(t,e,n){return t.j===0&&(cn(e,n,(t=Ki(t.h))===0?void 0:t),!0)},j1,yp),Re=Zt(function(t,e,n){return t.j===0&&(cn(e,n,Ar(t.h)),!0)},J1,Sp),Bh=Zt(function(t,e,n){return t.j===0&&(cn(e,n,(t=Ar(t.h))===0?void 0:t),!0)},J1,Sp),ew=Zt(function(t,e,n){return t.j!==0?t=!1:(cn(e,n,(function(i){return dp(i,(r,s)=>{var a=-(1&r);return r1(r=(r>>>1|s<<31)^a,s>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=ip(e))!=null&&e!=null)switch(Dn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Kr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Kr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:zs(e,BE,t.h)}},GE),Uf=class{constructor(e,n){this.h=e,this.j=n,this.i=Mt,this.o=He,this.defaultValue=void 0}register(){uu(this)}};function ji(t,e){return new Uf(t,e)}function is(t,e){return(n,i)=>{e:{let s={oa:!0};i&&Object.assign(s,i),n=I1(n,void 0,void 0,s);try{let a=new t,o=a.B;Ep(e)(o,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{P1(n)}r=void 0}return r}}function Rp(t){return e=>X1(e,t)}function Cu(t){return function(){return X1(this,t)}}var tw=[0,Na,iv,Xe,oe],nw=[0,xr,[0,Bh,[0,Oh,Ts],Bh,-1,[0,Re],Bh,-1],Zt(nv,Ap,bu)],yf,qg=class extends we{constructor(t){super(t)}},$g=[0,xr,Zt(nv,function(t,e,n){if(e!=null){if(e instanceof we){let i=e.Ra;return void(i?(e=i(e),e!=null&&ml(t,n,xu(e,!0).buffer)):za(Af,3))}if(Array.isArray(e))return void za(Af,3)}Ap(t,e,n)},bu)],iw=[0,1,[0,12,at,10,Xe],[0,7,[0,at,-1]]],Yg=globalThis.trustedTypes,rw=class{constructor(t){this.h=t}toString(){return this.h+""}};function Zg(t){var e;return yf===void 0&&(yf=(function(){var n=null;if(!Yg)return n;try{let i=r=>r;n=Yg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=yf)?e.createScriptURL(t):t,new rw(t)}function sw(t,...e){if(e.length===0)return Zg(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Zg(n)}var sv=[0,at,Re,Xe,-1,eo,Re,-1,Xe,-1],av=[0,Re,-1,Xe],ov=class extends we{constructor(t){super(t)}},lv=[0,Xe,oe,Xe,Re,-1,Ir(function(t,e,n){return(t.j===0||t.j===2)&&(e=ns(e,0|e[Pe],n),t.j==2?fl(t,RE,e):e.push(Ar(t.h)),!0)},function(t,e,n){if((e=Cr(Gs,e,!0))!=null&&e.length){n=gp(t,n);for(let i=0;i<e.length;i++)pl(t.h,e[i]);_p(t,n)}},Sp),oe,-1,[0,Xe,-1],Re,Xe,-1,av],aw=class extends we{constructor(t){super(t)}},ow=class extends we{constructor(t){super(t)}},cv=class extends we{constructor(t){super(t)}h(){return v1(this,9)}},hv=[0,3,Xe,-1,2,[0,[2],at,_t,[0,rv]],[0,Re,Xe,Re,Xe,Re,4,[0,Xe,oe,-1,Xe,at,-1,Xe],Re,Xe,-4,Re,on,Xe,on,Xe,-1,at,Xe,-3,[0,Xe,at],[0,oe,at,-1],[0,Xe],[0,Xe,-1],[0,Xe,at,-1]],[0,[3,4],oe,-1,_t,[0,at,Re],_t,[0,Re,-2]],[0],oe,Xe],uv=[0,oe,-2],Kg=class extends we{constructor(t){super(t)}},dv=[0],lw=class extends we{constructor(t){super(t)}},fv=[0,at,Xe,1,Xe,-4],Ai=class extends we{constructor(t){super(t,2)}},ln={};ln[336783863]=[0,oe,Xe,-1,at,[0,[1,2,3,4,5,6,7,8,9],_t,dv,_t,lv,_t,uv,_t,fv,_t,sv,_t,[0,oe,-2],_t,[0,oe,Re],_t,hv,_t,av],[0,oe],Xe,[0,[1,3],[2,4],_t,[0,eo],-1,_t,[0,on],-1,Ut,[0,oe,-1]],oe];var jg=[0,Oh,-1,Ls,-3,Oh,eo,xr,Ts,Oh,-1,Ls,Ts,Ls,-2,xr];function qt(t,e){vu(t,3,e)}function St(t,e){vu(t,4,e)}var Qn=class extends we{constructor(t){super(t,500)}C(t){return He(this,0,7,t)}},il=[-1,{}],Jg=[0,oe,1,il],Qg=[0,oe,on,il];function Ti(t,e){Yh(t,1,Qn,e)}function nn(t,e){vu(t,10,e)}function At(t,e){vu(t,15,e)}var hi=class extends we{constructor(t){super(t,500)}C(t){return He(this,0,1001,t)}},pv=[-500,Ut,[-500,xr,-1,on,-3,[-2,ln,Xe],Ut,$g,Ts,-1,Jg,Qg,Ut,[0,xr,Ls],xr,jg,Ts,on,987,on],4,Ut,[-500,oe,-1,[-1,{}],998,oe],Ut,[-500,oe,on,-1,[-2,{},Xe],997,on,-1],Ts,Ut,[-500,oe,on,il,998,on],on,Ts,Jg,Qg,Ut,[0,xr,-1,il],on,-2,jg,xr,-1,Ls,[0,Ls,QE],978,il,Ut,$g];hi.prototype.h=Cu(pv);var cw=is(hi,pv),hw=class extends we{constructor(t){super(t)}},mv=class extends we{constructor(t){super(t)}h(){return Hs(this,hw,1)}},gv=[0,Ut,[0,at,Xt,oe,-1]],Iu=is(mv,gv),uw=class extends we{constructor(t){super(t)}},dw=class extends we{constructor(t){super(t)}},Sf=class extends we{constructor(t){super(t)}i(){return Mt(this,uw,2)}h(){return Hs(this,dw,5)}},_v=is(class extends we{constructor(t){super(t)}},[0,on,eo,Tp,[0,Re,[0,at,-3],[0,Xt,-3],[0,at,-1,[0,Ut,[0,at,-2]]],Ut,[0,Xt,-1,oe,Xt]],oe,-1,Nt,Ut,[0,at,Xt],on,Nt]),fw=class extends we{constructor(t){super(t)}},Fa=is(class extends we{constructor(t){super(t)}},[0,Ut,[0,Xt,-4]]),pw=class extends we{constructor(t){super(t)}},gl=is(class extends we{constructor(t){super(t)}},[0,Ut,[0,Xt,-4]]),mw=class extends we{constructor(t){super(t)}},gw=[0,at,-1,Tp,Re],vv=class extends we{constructor(t){super(t)}};vv.prototype.h=Cu([0,Xt,-4,Nt]);var _w=class extends we{constructor(t){super(t)}},vw=is(class extends we{constructor(t){super(t)}},[0,Ut,[0,1,at,oe,gv],Nt]),xw=class extends we{constructor(t){super(t)}},yw=class extends we{constructor(t){super(t)}h(){var t=Ot(this,1,void 0,S1);return t??Ns()}},Sw=class extends we{constructor(t){super(t)}},kh=[1,2],Mw=is(class extends we{constructor(t){super(t)}},[0,Ut,[0,kh,_t,[0,Tp],_t,[0,Na],at,oe],Nt]),Cp=class extends we{constructor(t){super(t)}},xv=[0,oe,at,Xt,on,-1],e_=class extends we{constructor(t){super(t)}},bw=[0,Xe,-1],iu=class extends we{constructor(t){super(t)}h(){return x1(this,2,br)}i(){return Df(this,cv,6,br)}},br=[1,2,3,4,5,6],ru=class extends we{constructor(t){super(t)}h(){return Ot(this,1,void 0,S1)!=null}i(){return gn(Ot(this,2))!=null}},$t=class extends we{constructor(t){super(t)}},yv=[0,Na,oe,[0,at,Nt,-1],[0,nu,Nt]],Yt=[0,yv,Xe,[0,br,_t,fv,_t,lv,_t,sv,_t,dv,_t,uv,_t,hv],Re],Ew=Rp(Yt),Pu=class extends we{constructor(t){super(t)}},Ip=[0,Yt,Xt,-1,at],ww=ji(502141897,Pu);ln[502141897]=Ip;var Aw=is(class extends we{constructor(t){super(t)}},[0,[0,Re,-1,ZE,JE],gw]),Sv=class extends we{constructor(t){super(t)}},Mv=class extends we{constructor(t){super(t)}},Of=[0,Yt,Xt,[0,Yt],Xe],Tw=ji(508968150,Mv);ln[508968150]=[0,Yt,Ip,Of,Xt,[0,[0,yv]]],ln[508968149]=Of;var Pa=class extends we{constructor(t){super(t)}i(){return Mt(this,Cp,2)}h(){et(this,2)}},bv=[0,Yt,xv];ln[478825465]=bv;var Rw=class extends we{constructor(t){super(t)}},Ev=class extends we{constructor(t){super(t)}},Pp=class extends we{constructor(t){super(t)}},Lp=class extends we{constructor(t){super(t)}},wv=class extends we{constructor(t){super(t)}},t_=[0,Yt,[0,Yt],bv,-1],Av=[0,Yt,Xt,at],Dp=[0,Yt,Xt],Tv=[0,Yt,Av,Dp,Xt],Cw=ji(479097054,wv);ln[479097054]=[0,Yt,Tv,t_],ln[463370452]=t_,ln[464864288]=Av;var Iw=ji(462713202,Lp);ln[462713202]=Tv,ln[474472470]=Dp;var Pw=class extends we{constructor(t){super(t)}},Rv=class extends we{constructor(t){super(t)}},Cv=class extends we{constructor(t){super(t)}},Iv=class extends we{constructor(t){super(t)}},Np=[0,Yt,Xt,-1,at],Bf=[0,Yt,Xt,Xe];Iv.prototype.h=Cu([0,Yt,Dp,[0,Yt],Ip,Of,Np,Bf]);var Pv=class extends we{constructor(t){super(t)}},Lw=ji(456383383,Pv);ln[456383383]=[0,Yt,xv];var Lv=class extends we{constructor(t){super(t)}},Dw=ji(476348187,Lv);ln[476348187]=[0,Yt,bw];var Nw=class extends we{constructor(t){super(t)}},n_=class extends we{constructor(t){super(t)}},Dv=[0,Re,-1],Fw=ji(458105876,class extends we{constructor(t){super(t)}h(){var t=this.B,e=0|t[Pe],n=Pn(this,e);return t=(function(i,r,s,a){var o=n_;!a&&ja(i)&&(s=0|(r=i.B)[Pe]);var l=Zi(r,2);if(i=!1,l==null){if(a)return Ng();l=[]}else if(l.constructor===wr){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[Pe]):l=[];if(a){if(!l.length)return Ng();i||(i=!0,Ya(l))}else i&&(i=!1,al(l),l=M1(l));return!i&&32&s&&hl(l,32),s=en(r,s,2,a=new wr(l,o,fE,void 0)),i||ts(r,s),a})(this,t,e,n),!n&&n_&&(t.Da=!0),t}});ln[458105876]=[0,Dv,YE,[!0,Nt,[0,oe,-1,on]],[0,eo,Xe,Re],Xe];var Nv=class extends we{constructor(t){super(t)}},Uw=ji(458105758,Nv);ln[458105758]=[0,Yt,oe,Dv];var Ow=class extends we{constructor(t){super(t)}},Bw=class extends we{constructor(t){super(t)}},kw=class extends we{constructor(t){super(t)}},zw=Rp([0,Ut,[0,Bh,Ut,[0,KE,-1],Ls]]),Fv=class extends we{constructor(t){super(t)}},Gw=ji(443442058,Fv);ln[443442058]=[0,Yt,oe,at,Xt,on,-1,Xe,Xt],ln[514774813]=Np;var Uv=class extends we{constructor(t){super(t)}},Vw=ji(516587230,Uv);function kf(t,e){return e=e?g1(e):new Cp,t.displayNamesLocale!==void 0?et(e,1,Sr(t.displayNamesLocale)):t.displayNamesLocale===void 0&&et(e,1),t.maxResults!==void 0?wi(e,2,t.maxResults):"maxResults"in t&&et(e,2),t.scoreThreshold!==void 0?Ge(e,3,t.scoreThreshold):"scoreThreshold"in t&&et(e,3),t.categoryAllowlist!==void 0?Zh(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&et(e,4),t.categoryDenylist!==void 0?Zh(e,5,t.categoryDenylist):"categoryDenylist"in t&&et(e,5),e}function Ov(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Fp(t,e=-1,n=""){return{categories:t.map(i=>({index:ai(i,1)??0??-1,score:In(i,2)??0,categoryName:gn(Ot(i,3))??""??"",displayName:gn(Ot(i,4))??""??""})),headIndex:e,headName:n}}function Hw(t){var e={classifications:Hs(t,_w,1).map(n=>Fp(Mt(n,mv,4)?.h()??[],ai(n,2)??0,gn(Ot(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Tf(n)?n=Number(n):(n=Rs(64,n),n=Tf(n)?Number(n):String(n)),n):Za(n)?typeof n=="number"?np(n):Xh(n):void 0})(Ot(t,2,void 0,qh))!=null&&(e.timestampMs=Ov(Ot(t,2,void 0,qh)??_1)),e}function Bv(t){var e=As(t,3,Jn),n=As(t,2,Gs),i=As(t,1,gn),r=As(t,9,gn),s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=Mt(t,Sf,4)?.i())&&(s.boundingBox={originX:ai(e,1,$r)??0,originY:ai(e,2,$r)??0,width:ai(e,3,$r)??0,height:ai(e,4,$r)??0,angle:0}),Mt(t,Sf,4)?.h().length)for(let a of Mt(t,Sf,4).h())s.keypoints.push({x:Ot(a,1,$r,Jn)??0,y:Ot(a,2,$r,Jn)??0,score:Ot(a,4,$r,Jn)??0,label:gn(Ot(a,3,$r))??""});return s}function _l(t){var e=[];for(let n of Hs(t,pw,1))t={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},Ot(n,5,void 0,Jn)!=null&&(t.presence=In(n,5)??0),e.push(t);return e}function Ua(t){var e=[];for(let n of Hs(t,fw,1))t={x:In(n,1)??0,y:In(n,2)??0,z:In(n,3)??0,visibility:In(n,4)??0},Ot(n,5,void 0,Jn)!=null&&(t.presence=In(n,5)??0),e.push(t);return e}function i_(t){return Array.from(t,e=>e>127?e-256:e)}function r_(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}function s_(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}ln[516587230]=[0,Yt,Np,Bf,Xt],ln[518928384]=Bf;var Ww=class{constructor(){this.h=!1,this.j=[]}};function La(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),r=e==null;return e=r?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...r?{crossOriginStorage:"*"}:{}})}function Ds(t,e=!1){return La("vision",t,e)}var Zr=class{};async function Oa(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:r}=t;return{O:i??await n(),value:r}}function a_(t){return et(new zf,1,Er(t))}Zr.forMaskTracker=function(t,e=!1){return La("mask_tracker",t??sw``,e)},Zr.forVisionTasks=Ds,Zr.forTextTasks=function(t,e=!1){return La("text",t,e)},Zr.forRetrievalTasks=function(t,e=!1){return La("retrieval",t,e)},Zr.forDecisionTasks=function(t,e=!1){return La("decision",t,e)},Zr.forAudioTasks=function(t,e=!1){return La("audio",t,e)};var zf=class extends we{constructor(t){super(t)}},Xw=class extends we{constructor(t){super(t)}},o_=[0,Re,2,nu,-2,Nt,Ut,[0,Re,Nt]],qw=class extends we{constructor(t){super(t)}},$w=class extends we{constructor(t){super(t)}};function Gf(t,e){return et(t,1,Er(e))}function Vf(t,e){return et(t,2,Er(e))}var Hf=class extends we{constructor(t){super(t)}},su=[3,4,5,6,7],Yw=class extends we{constructor(t){super(t)}},kv=class extends we{constructor(t){super(t)}};kv.prototype.h=Cu([0,[0,Re,oe,-3,Re],[0,su,Re,-1,_t,[0,Re,oe,nu],_t,o_,_t,[0,1,o_],_t,[0,Re],_t,[0,Re,oe,nu]]]);var Zw=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.na>0?setTimeout(()=>{r.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&r?r.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},Kw=class extends we{constructor(t){super(t,38)}},l_=[-4,{},iw,Re,nw],c_=[0,oe,Re,1,oe,-1,Re,1,Re,1,Nt],h_=[0,Re,oe,-2],u_=[0,oe,Re],d_=[0,oe,Re],f_=[0,Xe,-3],p_=[0,Re,oe,-1,Nt,at,-1,oe,-5,Ut,[0,oe,-4],-1,Xe,[0,Xe,-3],Re],jw=class extends we{constructor(t){super(t,19)}},Jw=Rp([-19,{},[0,Re,1,[0,oe,-6,Nt,at,oe,-1,Nt],1,[0,oe,1,oe,-5],oe,-1,[0,Re,oe,-8],[0,oe,-3],[0,oe,Re,oe,-2],[0,oe,-1,Re,oe,-1,Re,oe,-1,[0,Ut,[0,oe,-1],Xe,oe,-5],[0,Re,Xe,at,-2]],Nt,[0,oe,-3,Nt,at,oe,-1],[0,Re,oe,-1],[0,oe,-9],[0,oe,-6,Re,oe,1,oe,Xe,Re,-1,Xe,oe,-2,Re,oe,Re,oe,at,-1],1,[0,Re],1,[0,oe,-4],1,c_,[0,[1,2,3,4,5,6],_t,c_,_t,u_,_t,d_,_t,[0,Re],_t,p_,_t,h_],u_,d_,p_,[0,[0,Re,oe,-1,Nt,at,-1,oe,-4,Ut,[0,oe,-4],-1,1,f_],[0,Re,oe,-1,Nt,at,-1,oe,-4,f_]],h_,[0,oe,[0,at,-3,Re],Re,-2,[0,at,-1],Xe],4,[0,oe,Re,oe,-1,Nt,Re,oe,-1,Re,at,-1]],Re,Ut,[-38,{},Ko,oe,Ut,[0,oe,-1],Na,1,Na,[0,on,-1,Xg,jE,-1],oe,[0,at,oe,-1],Xe,at,Nt,oe,-1,ew,tw,Ko,Na,Re,Xg,Nt,-1,[0,Re,-1],oe,Xe,oe,eo,oe,-1,Wg,1,Wg,l_,Xe,[0,Re,[0,Xt,at,-2],[0,Xt]],[0,Re,Nt],oe],Ko,iv,oe,-1,Ko,Re,-1,[0,Xe,-1,Re,Xe],[0,Nt,-1,oe],[0,Ko,Xe,Nt],Nt,1,rv,1,l_]),Qw=class{constructor(t){this.j=[],this.o=new Zw,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var r=new jw;return Lf(r=et(r,2,Er(1786)),3,i)})(n),n=Jw(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},au=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function Wf(t,e){var n=new kv;n=He(n,0,1,t.A),n=He(n,0,2,e),e=et(e=new Kw,6,du(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function m_(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=Vf(Gf(new Hf,t.D),1);n=zv(t,n),Wf(t,i=Mr(i,4,su,n)),t.i=e}function zv(t,e){var n=new Xw;return t=et(n,1,Er(t.F)),t=Fh(t=et(t,7,_f(e.S)),5,e.T),t=Fh(t,6,e.Z),e.W>0&&Fh(t,4,e.Y/e.W),e.V!==0&&(n=et(n=a_(3),2,_f(e.V)),Yh(t,8,zf,n)),e.X!==0&&(e=et(n=a_(4),2,_f(e.X)),Yh(t,8,zf,e)),t}var eA=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new au,this.i=new au,this.m=new Qw(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new Yw,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=et(t,1,Er(e)),t=et(t,2,Sr("")),t=et(t,3,Sr("")),t=et(t,4,Sr("1.5.0")),t=et(t,5,Sr("")),this.A=et(t,6,Er((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new $w;t=Fh(t=et(t,1,Er(this.F)),3,performance.now()-this.u),Wf(this,t=Mr(Vf(Gf(new Hf,this.D),0),3,su,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),m_(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};m_(this,t);var e=new qw;e=He(e,0,2,t=zv(this,t)),Wf(this,e=Mr(t=Vf(Gf(new Hf,this.D),2),5,su,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function Gv(t,e,n){return new eA(t,e,n)}function Vv(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function rl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function Hv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Mf(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function tA(t,e,n,i,r){if(t=await(async function(s,a,o,l){try{var c=await s.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((s=rl(h))==="TypeError"||s==="SyntaxError")throw h;return void(s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){rl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(Hv(r)),i=!0,await t.close()}catch(s){if(i||typeof t.abort!="function"||await t.abort(s).catch(()=>{}),(r=rl(s))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,s)}}}async function Wv(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var r=Vv();if(!r)return Mf(t,i);var s=await(async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(c){if((a=rl(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(c){return(a=rl(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"})}})(r,e);return s.status==="unavailable"?Mf(t,i):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(i=await Mf(t,i),await tA(r,t,e,n,i),i)}function Up(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function g_(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Op(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Oe(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function Xv(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=Op(e);return!t.i||i===t.l.canvas.width&&r===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=r),[i,r]}function __(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.l.stringToNewUTF8(e[r]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.l._free(r);t.l._free(e)}function Xi(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function Yr(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var qv=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:Up()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,r){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Oe(this,i||"input_audio",s=>{Oe(this,r=r||"audio_header",a=>{this.l._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){Xi(this,"__graph_config__",e=>{t(e)}),Oe(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.j!==s&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(s),this.j=s),this.l.HEAPF32.set(t,this.h/4),Oe(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){Oe(this,e,i=>{var[r,s]=Xv(this,t,i);this.l._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){Oe(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Oe(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Oe(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Oe(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Oe(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Oe(this,e,i=>{Oe(this,t,r=>{this.l._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){Oe(this,e,i=>{__(this,Object.keys(t),r=>{__(this,Object.values(t),s=>{this.l._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Oe(this,n,r=>{Oe(this,e,s=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,s,r,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Oe(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(r,s);this.l._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(r,s);this.l._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(r,s);this.l._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(r,s);this.l._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(r,s);this.l._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){Oe(this,e,i=>{var r=this.l._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Oe(this,s,a=>{this.l._addStringVectorEntry(r,a)});this.l._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){Oe(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Oe(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Oe(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Oe(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Oe(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Oe(this,e,n=>{Oe(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Oe(this,n,i=>{Oe(this,e,r=>{var s=this.l._malloc(t.length);this.l.HEAPU8.set(t,s),this.l._addProtoToInputSidePacket(s,t.length,r,i),this.l._free(s)})})}addBoolVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(i,r);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(i,r);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(i,r);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(i,r);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(i,r);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Oe(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Oe(this,r,s=>{this.l._addStringVectorEntry(i,s)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){Xi(this,t,e),Oe(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){Yr(this,t,e),Oe(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Xi(this,t,e),Oe(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Yr(this,t,e),Oe(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Xi(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),Oe(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},$v=async(t,e,n,i,r)=>{if(e&&await g_(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var s,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await g_(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let d=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,r&&r.crossOriginStorage!==void 0&&r.crossOriginStorage!==!1&&!r.instantiateWasm&&!l?.instantiateWasm){let f=r,g=typeof f.locateFile=="function"?y=>f.locateFile(y):void 0;(s=await(async function(y){var p=y.scope===!1?void 0:y.scope;if(p!==void 0&&Vv()){if(y.wasmHash){var m=(function(T,E){var _=T?.split(/[?#]/)[0],M=_?.slice(_.lastIndexOf("/")+1),N=M&&/\.m?js$/.test(M)?M.replace(/\.m?js$/,".wasm"):"module.wasm";return E?E(N):T&&_!==void 0?(T=T.slice(_.length),M&&/\.m?js$/.test(M)?`${_.replace(/\.m?js$/,".wasm")}${T}`:`${_.slice(0,_.lastIndexOf("/")+1)}${N}${T}`):N})(y.La,y.locateFile);y=await Wv(m,y.wasmHash,p,"Failed to fetch Wasm binary:");var b,A=await WebAssembly.compile(Hv(y)),S=!1;return(y=new Promise((T,E)=>{b=E})).catch(()=>{}),{instantiateWasm:(T,E)=>{var _=A;return S||!_||(async()=>{try{let M=await WebAssembly.instantiate(_,T);S||E(M,_)}catch(M){S||b?.(M)}finally{A=b=void 0}})(),{}},Ea:y,cancel(){S=!0,A=b=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:r.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:g}))&&(r={...f,...g?{locateFile:g}:{},instantiateWasm:s.instantiateWasm})}l&&r&&(l.locateFile=r.locateFile,r.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=r.mainScriptUrlOrBlob),r.instantiateWasm&&(l.instantiateWasm=r.instantiateWasm));let u=d(l??r);var c=s?await Promise.race([u,s.Ea]):await u}finally{s?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function Yv(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function Zv(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var nA=Yv(Zv(qv)),iA=class extends nA{};async function rA(t,e,n,i){return(function(r,s){s=s.runningMode??"";var a=r.h.ha();r.j=Gv(r.D(),s,a)})(t=await $v(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function zh(t,e,n,i){return rA(t,e,n,i)}function Lh(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),Xf(t,`/${n}`)}function Xf(t,e){var n=Mt(t.baseOptions,ru,1)||new ru;typeof e=="string"?(et(n,2,Sr(e)),et(n,1)):e instanceof Uint8Array&&(et(n,1,du(e,!1)),et(n,2)),He(t.baseOptions,0,1,n)}function v_(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Fe(t,e){t.H=Math.max(t.H,e)}function Bp(t,e){t.F=new Qn,oi(t.F,2,"PassThroughCalculator"),qt(t.F,"free_memory"),St(t.F,"free_memory_unused_out"),nn(e,"free_memory"),Ti(e,t.F)}function ou(t,e){qt(t.F,e),St(t.F,e+"_unused_out")}function kp(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var lu=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var r=t.baseOptions?(function(s){var a=s.crossOriginStorage===!1?void 0:s.crossOriginStorage;if(s.modelAssetSha256!==void 0){if(typeof s.modelAssetSha256!="string"||s.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var o=s.modelAssetSha256.toLowerCase()}var l=!!s.modelAssetPath;if(s=!!s.modelAssetBuffer,o!==void 0&&!l)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(s)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!l)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(o===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:o,scope:a}})(t.baseOptions):{};if(e){let s=t.baseOptions||{};if(!(Mt(this.baseOptions,ru,1)?.h()||Mt(this.baseOptions,ru,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,l,c=!1){var h=Mt(o.baseOptions,iu,3);if(!h){var d=h=new iu,u=new Kg;Mr(d,4,br,u)}"delegate"in l&&(l.delegate==="GPU"?(l=h,d=new ov,Mr(l,2,br,d)):(l=h,d=new Kg,Mr(l,4,br,d))),c&&(c=h.i(),l=h.h()||c?.h()===!0,c=new cv,l?He(c,0,9,l=new ow):He(c,0,8,l=new aw),Mr(h,6,br,c)),He(o.baseOptions,0,3,h)})(this,s,i);let a=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return r.scope!==void 0&&r.wa!==void 0?Wv(s.modelAssetPath.toString(),r.wa,r.scope).then(o=>{Lh(this,o,a),this.o(),this.J()}):fetch(s.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${o.status})`)}).then(o=>{Lh(this,new Uint8Array(o),a),this.o(),this.J()});if(s.modelAssetBuffer instanceof Uint8Array)n?Lh(this,s.modelAssetBuffer,a):Xf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(o){for(var l=[],c=0;;){let{done:h,value:d}=await o.read();if(h)break;l.push(d),c+=d.length}if(l.length===0)return new Uint8Array(0);if(l.length===1)return l[0];o=new Uint8Array(c),c=0;for(let h of l)o.set(h,c),c+=h.length;return o})(s.modelAssetBuffer).then(o=>{n?Lh(this,o,a):Xf(this,o),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=cw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,v_(this)}finishProcessing(t){this.h.finishProcessing(),v_(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};lu.prototype.close=lu.prototype.close;var sA=["shader-f16","subgroups"],aA=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];async function oA(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var r=globalThis.Module;return typeof r=="object"&&r!=null&&i.push(r),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(s){return!!s.isFallbackAdapter||(s=s.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${s?.vendor??""} ${s?.architecture??""} ${s?.description??""}`))})(i))return!1;e={};let r=i.limits;for(let s of aA){let a=r[s];typeof a=="number"&&(e[s]=a)}if(!(n=await i.requestDevice({requiredFeatures:sA.filter(s=>i.features.has(s)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function Ln(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}var qf=class{constructor(e,n,i,r){this.h=e,this.j=n,this.o=i,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function x_(t,e,n){var i=t.h;if(n=Ln(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function y_(t,e){var n=t.h,i=Ln(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=Ln(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=Ln(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new qf(n,i,r,s)}function zp(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function vl(t,e,n,i){return zp(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=y_(t,!0)),n=t.m):(t.F||(t.F=y_(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function jr(t,e,n){return zp(t,e),t=Ln(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Lu(t,e,n){zp(t,e),t.D||(t.D=Ln(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Gp(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Xs=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=Ln(t.createProgram(),"Failed to create WebGL program"),this.U=x_(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=x_(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},lA=class extends Xs{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=jr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=jr(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=Ln(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=Ln(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=Ln(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},cA=class extends Xs{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=jr(this,t),t.activeTexture(t.TEXTURE2),this.u=jr(this,t)}o(){super.o();var t=this.h;this.L=Ln(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=Ln(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=Ln(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function yr(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function $f(t){var e=yr(t,1);if(!e){if(e=yr(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Xa(t);var n=Vp(t);if(Lu(n,i,Kv(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Kv(t){var e=yr(t,2);if(!e){let n=Xa(t);e=Jv(t);let i=$f(t),r=jv(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),Yf(t)}return e}function Xa(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Ln(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function jv(t){if(t=Xa(t),!Dh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Dh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Dh=t.R16F}return Dh}function Vp(t){return t.o||(t.o=new Xs),t.o}function Jv(t){var e=Xa(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=yr(t,2);return n||(n=jr(Vp(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Yf(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Dh,Qt=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=r,this.width=s,this.height=a,this.m&&--S_===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!yr(this,0)}H(){return!!yr(this,1)}D(){return!!yr(this,2)}A(){return(e=yr(t=this,0))||(e=$f(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return $f(this)}j(){return Kv(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Xa(this),r=Vp(this);i.activeTexture(i.TEXTURE1),n=jr(r,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=jv(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Lu(r,i,n),vl(r,i,!1,()=>{Jv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Yf(this)}),Gp(r),Yf(this)}}t.push(n)}return new Qt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&Xa(this).deleteTexture(yr(this,2)),S_=-1}};Qt.prototype.close=Qt.prototype.close,Qt.prototype.clone=Qt.prototype.F,Qt.prototype.getAsWebGLTexture=Qt.prototype.j,Qt.prototype.getAsFloat32Array=Qt.prototype.u,Qt.prototype.getAsUint8Array=Qt.prototype.A,Qt.prototype.hasWebGLTexture=Qt.prototype.D,Qt.prototype.hasFloat32Array=Qt.prototype.H,Qt.prototype.hasUint8Array=Qt.prototype.J;var S_=250,hA={color:"white",lineWidth:4,radius:6};function bf(t){return{...hA,fillColor:(t=t||{}).color,...t}}function _r(t,e){return t instanceof Function?t(e):t}function M_(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function jo(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function cl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function b_(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new Xs;let r=cl(t);n((t=new Qt([i],e.v,!1,r.canvas,t.o,e.width,e.height)).j()),t.close()}}function E_(t,e,n,i){var r=(function(o){return o.h||(o.h=new lA),o.h})(t),s=cl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;vl(r,s,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.G&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[y,p]of f){f=y;let m=p,b=g.next();if(b.done)return!1;let[A,S]=b.value;if(f!==A||m[0]!==S[0]||m[1]!==S[1]||m[2]!==S[2]||m[3]!==S[3])return!1}return!!g.next().done})(l.G,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v);else{l.G=d;let f=Array(1024).fill(0);d.forEach((g,y)=>{if(g.length!==4)throw Error(`Color at index ${y} is not a four-channel value.`);f[4*y]=g[0],f[4*y+1]=g[1],f[4*y+2]=g[2],f[4*y+3]=g[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);var o=r.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function w_(t,e,n,i){var r=cl(t),s=(function(l){return l.j||(l.j=new cA),l.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;vl(s,r,!0,()=>{var l=s.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,s.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,s.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(l=s.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Fn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=jo(this);e=bf(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=_r(e.fillColor,{index:r,from:s}),n.strokeStyle=_r(e.color,{index:r,from:s}),n.lineWidth=_r(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,_r(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}u(t,e,n){if(t&&e){var i=jo(this);n=bf(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=_r(n.color,{index:s,from:e,to:o}),i.lineWidth=_r(n.lineWidth,{index:s,from:e,to:o}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(o.x*r.width,o.y*r.height)),++s,i.stroke()}i.restore()}}D(t,e){var n=jo(this);e=bf(e),n.save(),n.beginPath(),n.lineWidth=_r(e.lineWidth,{}),n.strokeStyle=_r(e.color,{}),n.fillStyle=_r(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,r,s,a){var o=cl(i);b_(i,r,l=>{E_(i,l,s,a),(l=jo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):E_(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,r,s,a){var o=cl(i);b_(i,r,l=>{w_(i,l,s,a),(l=jo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):w_(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function qi(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Qv(t){var e=qi(t,0);if(!e){e=qa(t);let n=Du(t),i=new Uint8Array(t.width*t.height*4);Lu(n,e,Gh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),Gp(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Gh(t){var e=qi(t,2);if(!e){let n=qa(t);e=Vh(t);let i=qi(t,1)||Qv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),tl(t)}return e}function qa(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=Ln(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Du(t){return t.i||(t.i=new Xs),t.i}function Vh(t){var e=qa(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=qi(t,2);return n||(n=jr(Du(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function tl(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function A_(t){var e=qa(t);return vl(Du(t),e,!0,()=>(function(n,i){var r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();var s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}Fn.prototype.close=Fn.prototype.close,Fn.prototype.drawConfidenceMask=Fn.prototype.F,Fn.prototype.drawCategoryMask=Fn.prototype.m,Fn.prototype.drawBoundingBox=Fn.prototype.D,Fn.prototype.drawConnectors=Fn.prototype.u,Fn.prototype.drawLandmarks=Fn.prototype.A,Fn.lerp=function(t,e,n,i,r){return M_(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},Fn.clamp=M_;var mn=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=r,this.width=s,this.height=a,(this.v||this.o)&&--T_===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!qi(this,0)}m(){return!!qi(this,1)}D(){return!!qi(this,2)}H(){return Qv(this)}A(){var t=qi(this,1);return t||(Gh(this),Vh(this),t=A_(this),tl(this),this.h.push(t),this.v=!0),t}u(){return Gh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=qa(this),r=Du(this);i.activeTexture(i.TEXTURE1),n=jr(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Lu(r,i,n),vl(r,i,!1,()=>{Vh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),tl(this)}),Gp(r),tl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Gh(this),Vh(this),n=A_(this),tl(this)}t.push(n)}return new mn(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&qi(this,1).close(),this.o&&qa(this).deleteTexture(qi(this,2)),T_=-1}};mn.prototype.close=mn.prototype.close,mn.prototype.clone=mn.prototype.F,mn.prototype.getAsWebGLTexture=mn.prototype.u,mn.prototype.getAsImageBitmap=mn.prototype.A,mn.prototype.getAsImageData=mn.prototype.H,mn.prototype.hasWebGLTexture=mn.prototype.D,mn.prototype.hasImageBitmap=mn.prototype.m,mn.prototype.hasImageData=mn.prototype.J;var T_=250;function Ri(...t){return t.map(([e,n])=>({start:e,end:n}))}var R_,uA=Zv((R_=Yv(qv),class extends R_{get qa(){return this.l}Ba(t,e,n){Oe(this,e,i=>{var[r,s]=Xv(this,t,i);this.qa._addBoundTextureAsImageToStream(i,r,s,n)})}sa(t,e){Xi(this,t,e),Oe(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){Yr(this,t,e),Oe(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),Ji=class extends uA{};async function Hp(t,e,n){return zh(t,n.canvas??(Up()?void 0:document.createElement("canvas")),e,n)}async function Qi(t,e,n){var{O:i,value:r}=await Oa(e,n,()=>Ds());return Hp(t,i,r)}async function er(t,e,n){var{O:i,value:r}=await Oa(e,n,()=>Ds());return Hp(t,i,{baseOptions:{modelAssetBuffer:r}})}async function tr(t,e,n){var{O:i,value:r}=await Oa(e,n,()=>Ds());return Hp(t,i,{baseOptions:{modelAssetPath:r}})}function ex(t,e,n,i){if(t.j&&i!==void 0){var r=Mt(t.baseOptions,iu,3);r?.h()||r?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(r=new vv,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ge(r,1,(s.left+s.right)/2),Ge(r,2,(s.top+s.bottom)/2),Ge(r,4,s.right-s.left),Ge(r,3,s.bottom-s.top)}else Ge(r,1,.5),Ge(r,2,.5),Ge(r,4,1),Ge(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ge(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[s,a]=Op(e);n=In(r,4)*s/a,Ge(r,4,In(r,3)*a/s),Ge(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function nr(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");ex(t,e,n,t.H+1)}function ir(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");ex(t,e,n,i)}function cu(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new Qt([r],n,!1,t.h.l.canvas,t.U,s,e),i?t.F():t}var li=class extends lu{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new Xs,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",et(this.baseOptions,2,Wh(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};li.prototype.close=li.prototype.close;var ii=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},He(t=this.i=new Pu,0,1,e=new $t),Ge(this.i,2,.5),Ge(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Ge(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ge(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},nr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},ir(this,t,n,e),this.m}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect_in"),At(t,"detections");var e=new Ai;Rr(e,ww,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect_in"),St(n,"DETECTIONS:detections"),n.C(e),Ti(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=_v(s),this.m.detections.push(Bv(i));Fe(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ii.prototype.detectForVideo=ii.prototype.A,ii.prototype.detect=ii.prototype.u,ii.prototype.setOptions=ii.prototype.C,ii.createFromModelPath=function(t,e){return tr(ii,t,e)},ii.createFromModelBuffer=function(t,e){return er(ii,t,e)},ii.createFromOptions=function(t,e){return Qi(ii,t,e)};var Wp=Ri([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Xp=Ri([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),qp=Ri([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),tx=Ri([474,475],[475,476],[476,477],[477,474]),$p=Ri([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Yp=Ri([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),nx=Ri([469,470],[470,471],[471,472],[472,469]),Zp=Ri([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),ix=[...Wp,...Xp,...qp,...$p,...Yp,...Zp],rx=Ri([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function C_(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var pt=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,He(t=this.i=new Mv,0,1,e=new $t),this.A=new Sv,He(this.i,0,3,this.A),this.u=new Pu,He(this.i,0,2,this.u),wi(this.u,4,1),Ge(this.u,2,.5),Ge(this.A,2,.5),Ge(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return"numFaces"in t&&wi(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ge(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ge(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return C_(this),nr(this,t,e),this.m}I(t,e,n){return C_(this),ir(this,t,n,e),this.m}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect"),At(t,"face_landmarks");var e=new Ai;Rr(e,Tw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),St(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Ti(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=gl(s),this.m.faceLandmarks.push(_l(i));Fe(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Fe(this,i)}),this.outputFaceBlendshapes&&(At(t,"blendshapes"),St(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=Iu(s),this.m.faceBlendshapes.push(Fp(i.h()??[]));Fe(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Fe(this,i)})),this.outputFacialTransformationMatrixes&&(At(t,"face_geometry"),St(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=Mt(i=Aw(s),mw,2))&&this.m.facialTransformationMatrixes.push({rows:ai(i,1)??0??0,columns:ai(i,2)??0??0,data:As(i,3,Jn).slice()??[]});Fe(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Fe(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};pt.prototype.detectForVideo=pt.prototype.I,pt.prototype.detect=pt.prototype.G,pt.prototype.setOptions=pt.prototype.C,pt.createFromModelPath=function(t,e){return tr(pt,t,e)},pt.createFromModelBuffer=function(t,e){return er(pt,t,e)},pt.createFromOptions=function(t,e){return Qi(pt,t,e)},pt.FACE_LANDMARKS_LIPS=Wp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",pt.FACE_LANDMARKS_LIPS),pt.FACE_LANDMARKS_LEFT_EYE=Xp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",pt.FACE_LANDMARKS_LEFT_EYE),pt.FACE_LANDMARKS_LEFT_EYEBROW=qp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",pt.FACE_LANDMARKS_LEFT_EYEBROW),pt.FACE_LANDMARKS_LEFT_IRIS=tx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",pt.FACE_LANDMARKS_LEFT_IRIS),pt.FACE_LANDMARKS_RIGHT_EYE=$p,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",pt.FACE_LANDMARKS_RIGHT_EYE),pt.FACE_LANDMARKS_RIGHT_EYEBROW=Yp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",pt.FACE_LANDMARKS_RIGHT_EYEBROW),pt.FACE_LANDMARKS_RIGHT_IRIS=nx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",pt.FACE_LANDMARKS_RIGHT_IRIS),pt.FACE_LANDMARKS_FACE_OVAL=Zp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",pt.FACE_LANDMARKS_FACE_OVAL),pt.FACE_LANDMARKS_CONTOURS=ix,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",pt.FACE_LANDMARKS_CONTOURS),pt.FACE_LANDMARKS_TESSELATION=rx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",pt.FACE_LANDMARKS_TESSELATION);var Kp=Ri([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function I_(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function P_(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function L_(t,e=!0){var n=[];for(let r of t){var i=Iu(r);t=[];for(let s of i.h())i=e&&ai(s,1)!=null?ai(s,1)??0:-1,t.push({score:In(s,2)??0,index:i,categoryName:gn(Ot(s,3))??""??"",displayName:gn(Ot(s,4))??""??""});n.push(t)}return n}var Un=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],He(t=this.m=new wv,0,1,e=new $t),this.A=new Lp,He(this.m,0,2,this.A),this.G=new Pp,He(this.A,0,3,this.G),this.u=new Ev,He(this.A,0,2,this.u),this.i=new Rw,He(this.m,0,3,this.i),wi(this.u,3,1),Ge(this.u,2,.5),Ge(this.A,4,.5),Ge(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Mt(this.m,$t,1)}set baseOptions(t){He(this.m,0,1,t)}C(t){if("numHands"in t&&wi(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ge(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ge(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Pa,n=e,i=kf(t.cannedGesturesClassifierOptions,Mt(this.i,Pa,3)?.i());He(n,0,2,i),He(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&Mt(this.i,Pa,3)?.h();return t.customGesturesClassifierOptions?(He(n=e=new Pa,0,2,i=kf(t.customGesturesClassifierOptions,Mt(this.i,Pa,4)?.i())),He(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&Mt(this.i,Pa,4)?.h(),this.v(t)}I(t,e){return I_(this),nr(this,t,e),P_(this)}M(t,e,n){return I_(this),ir(this,t,n,e),P_(this)}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect"),At(t,"hand_gestures"),At(t,"hand_landmarks"),At(t,"world_hand_landmarks"),At(t,"handedness");var e=new Ai;Rr(e,Cw,this.m);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),St(n,"HAND_GESTURES:hand_gestures"),St(n,"LANDMARKS:hand_landmarks"),St(n,"WORLD_LANDMARKS:world_hand_landmarks"),St(n,"HANDEDNESS:handedness"),n.C(e),Ti(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=gl(s),this.landmarks.push(_l(i));Fe(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Fa(s),this.worldLandmarks.push(Ua(i));Fe(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...L_(i,!1)),Fe(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...L_(i)),Fe(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function D_(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Un.prototype.recognizeForVideo=Un.prototype.M,Un.prototype.recognize=Un.prototype.I,Un.prototype.setOptions=Un.prototype.C,Un.createFromModelPath=function(t,e){return tr(Un,t,e)},Un.createFromModelBuffer=function(t,e){return er(Un,t,e)},Un.createFromOptions=function(t,e){return Qi(Un,t,e)},Un.HAND_CONNECTIONS=Kp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Un.HAND_CONNECTIONS);var On=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],He(t=this.i=new Lp,0,1,e=new $t),this.u=new Pp,He(this.i,0,3,this.u),this.m=new Ev,He(this.i,0,2,this.m),wi(this.m,3,1),Ge(this.m,2,.5),Ge(this.u,2,.5),Ge(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return"numHands"in t&&wi(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ge(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ge(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],nr(this,t,e),D_(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ir(this,t,n,e),D_(this)}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect"),At(t,"hand_landmarks"),At(t,"world_hand_landmarks"),At(t,"handedness");var e=new Ai;Rr(e,Iw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),St(n,"LANDMARKS:hand_landmarks"),St(n,"WORLD_LANDMARKS:world_hand_landmarks"),St(n,"HANDEDNESS:handedness"),n.C(e),Ti(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=gl(s),this.landmarks.push(_l(i));Fe(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Fa(s),this.worldLandmarks.push(Ua(i));Fe(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,o=[];for(let l of i){i=Iu(l);let c=[];for(let h of i.h())c.push({score:In(h,2)??0,index:ai(h,1)??0??-1,categoryName:gn(Ot(h,3))??""??"",displayName:gn(Ot(h,4))??""??""});o.push(c)}a.call(s,...o),Fe(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};On.prototype.detectForVideo=On.prototype.G,On.prototype.detect=On.prototype.A,On.prototype.setOptions=On.prototype.C,On.createFromModelPath=function(t,e){return tr(On,t,e)},On.createFromModelBuffer=function(t,e){return er(On,t,e)},On.createFromOptions=function(t,e){return Qi(On,t,e)},On.HAND_CONNECTIONS=Kp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",On.HAND_CONNECTIONS);var sx=Ri([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function N_(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function F_(t){try{if(!t.G)return t.i;t.G(t.i)}finally{kp(t)}}function Nh(t,e){t=gl(t),e.push(_l(t))}var ft=class extends li{constructor(t,e){super(new Ji(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,He(t=this.m=new Iv,0,1,e=new $t),this.M=new Pp,He(this.m,0,2,this.M),this.ya=new Pw,He(this.m,0,3,this.ya),this.u=new Pu,He(this.m,0,4,this.u),this.I=new Sv,He(this.m,0,5,this.I),this.A=new Rv,He(this.m,0,6,this.A),this.R=new Cv,He(this.m,0,7,this.R),Ge(this.u,2,.5),Ge(this.u,3,.3),Ge(this.I,2,.5),Ge(this.A,2,.5),Ge(this.A,3,.3),Ge(this.R,2,.5),Ge(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Mt(this.m,$t,1)}set baseOptions(t){He(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Ge(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ge(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ge(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ge(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ge(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ge(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ge(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,N_(this),nr(this,t,i),F_(this)}xa(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,N_(this),ir(this,t,r,e),F_(this)}o(){var t=new hi;nn(t,"input_frames_image"),At(t,"pose_landmarks"),At(t,"pose_world_landmarks"),At(t,"face_landmarks"),At(t,"left_hand_landmarks"),At(t,"left_hand_world_landmarks"),At(t,"right_hand_landmarks"),At(t,"right_hand_world_landmarks");var e=new Ai,n=new qg;oi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))et(r,2,_u(s,0,ol));else{if(!(typeof s=="string"||s instanceof $i||jf(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Da(r,2,du(s,!1),Ns())}})(n,this.m.h());var i=new Qn;oi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Yh(i,8,qg,n),qt(i,"IMAGE:input_frames_image"),St(i,"POSE_LANDMARKS:pose_landmarks"),St(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),St(i,"FACE_LANDMARKS:face_landmarks"),St(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),St(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),St(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),St(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Ti(t,i),Bp(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{Nh(r,this.i.poseLandmarks),Fe(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{Fe(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=Fa(r),a.push(Ua(r)),Fe(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{Fe(this,r)}),this.outputPoseSegmentationMasks&&(St(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ou(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[cu(this,r,!0,!this.G)],Fe(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],Fe(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{Nh(r,this.i.faceLandmarks),Fe(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{Fe(this,r)}),this.outputFaceBlendshapes&&(At(t,"extra_blendshapes"),St(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=Iu(r),a.push(Fp(r.h()??[]))),Fe(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{Fe(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{Nh(r,this.i.leftHandLandmarks),Fe(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{Fe(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=Fa(r),a.push(Ua(r)),Fe(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{Fe(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{Nh(r,this.i.rightHandLandmarks),Fe(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{Fe(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=Fa(r),a.push(Ua(r)),Fe(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{Fe(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ft.prototype.detectForVideo=ft.prototype.xa,ft.prototype.detect=ft.prototype.ea,ft.prototype.setOptions=ft.prototype.C,ft.createFromModelPath=function(t,e){return tr(ft,t,e)},ft.createFromModelBuffer=function(t,e){return er(ft,t,e)},ft.createFromOptions=function(t,e){return Qi(ft,t,e)},ft.HAND_CONNECTIONS=Kp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",ft.HAND_CONNECTIONS),ft.POSE_CONNECTIONS=sx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",ft.POSE_CONNECTIONS),ft.FACE_LANDMARKS_LIPS=Wp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",ft.FACE_LANDMARKS_LIPS),ft.FACE_LANDMARKS_LEFT_EYE=Xp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",ft.FACE_LANDMARKS_LEFT_EYE),ft.FACE_LANDMARKS_LEFT_EYEBROW=qp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",ft.FACE_LANDMARKS_LEFT_EYEBROW),ft.FACE_LANDMARKS_LEFT_IRIS=tx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",ft.FACE_LANDMARKS_LEFT_IRIS),ft.FACE_LANDMARKS_RIGHT_EYE=$p,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",ft.FACE_LANDMARKS_RIGHT_EYE),ft.FACE_LANDMARKS_RIGHT_EYEBROW=Yp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",ft.FACE_LANDMARKS_RIGHT_EYEBROW),ft.FACE_LANDMARKS_RIGHT_IRIS=nx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",ft.FACE_LANDMARKS_RIGHT_IRIS),ft.FACE_LANDMARKS_FACE_OVAL=Zp,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",ft.FACE_LANDMARKS_FACE_OVAL),ft.FACE_LANDMARKS_CONTOURS=ix,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",ft.FACE_LANDMARKS_CONTOURS),ft.FACE_LANDMARKS_TESSELATION=rx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",ft.FACE_LANDMARKS_TESSELATION);var ri=class extends li{constructor(t,e){super(new Ji(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},He(t=this.i=new Pv,0,1,e=new $t)}D(){return"ImageClassifier"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return He(this.i,0,2,kf(t,Mt(this.i,Cp,2))),this.v(t)}u(t,e){return this.m={classifications:[]},nr(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},ir(this,t,n,e),this.m}o(){var t=new hi;nn(t,"input_image"),nn(t,"norm_rect"),At(t,"classifications");var e=new Ai;Rr(e,Lw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),qt(n,"IMAGE:input_image"),qt(n,"NORM_RECT:norm_rect"),St(n,"CLASSIFICATIONS:classifications"),n.C(e),Ti(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=Hw(vw(i)),Fe(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ri.prototype.classifyForVideo=ri.prototype.A,ri.prototype.classify=ri.prototype.u,ri.prototype.setOptions=ri.prototype.C,ri.createFromModelPath=function(t,e){return tr(ri,t,e)},ri.createFromModelBuffer=function(t,e){return er(ri,t,e)},ri.createFromOptions=function(t,e){return Qi(ri,t,e)};var jn=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!0),this.i=new Lv,this.embeddings={embeddings:[]},He(t=this.i,0,1,e=new $t)}D(){return"ImageEmbedder"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){var e=this.i,n=Mt(this.i,e_,2);return n=n?g1(n):new e_,t.l2Normalize!==void 0?et(n,1,Wh(t.l2Normalize)):"l2Normalize"in t&&et(n,1),t.quantize!==void 0?et(n,2,Wh(t.quantize)):"quantize"in t&&et(n,2),He(e,0,2,n),this.v(t)}m(t,e){return nr(this,t,e),this.embeddings}u(t,e,n){return ir(this,t,n,e),this.embeddings}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect"),At(t,"embeddings_out");var e=new Ai;Rr(e,Dw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),St(n,"EMBEDDINGS:embeddings_out"),n.C(e),Ti(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=Mw(i),this.embeddings=(function(s){return{embeddings:Hs(s,Sw,1).map(a=>{var o={headIndex:ai(a,3)??0??-1,headName:gn(Ot(a,4))??""??""};if(x1(a,1,kh))a=As(a=Df(a,xw,1,kh),1,Jn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Df(a,yw,2,kh)?.h()?.j()??l}return o}),timestampMs:Ov(Ot(s,2,void 0,qh)??_1)}})(i),Fe(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};jn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=r_(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=r_(i_(t.quantizedEmbedding),i_(e.quantizedEmbedding))}return t},jn.prototype.embedForVideo=jn.prototype.u,jn.prototype.embed=jn.prototype.m,jn.prototype.setOptions=jn.prototype.C,jn.createFromModelPath=function(t,e){return tr(jn,t,e)},jn.createFromModelBuffer=function(t,e){return er(jn,t,e)},jn.createFromOptions=function(t,e){return Qi(jn,t,e)};var Zf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function dA(t){var e=(function(n){return Hs(n,Qn,1)})(t.ga()).filter(n=>(gn(Ot(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Mt(e[0],Ai,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=gn(Ot(n,1))??""})}function U_(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function O_(t){try{let e=new Zf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{kp(t)}}Zf.prototype.close=Zf.prototype.close;var Bn=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Nv,this.I=new Nw,He(this.i,0,3,this.I),He(t=this.i,0,1,e=new $t)}D(){return"ImageSegmenter"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?et(this.i,2,Sr(t.displayNamesLocale)):"displayNamesLocale"in t&&et(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){dA(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,U_(this),nr(this,t,i),O_(this)}G(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,U_(this),ir(this,t,r,e),O_(this)}A(){return this.u}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect");var e=new Ai;Rr(e,Uw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),n.C(e),Ti(t,n),Bp(this,t),this.outputConfidenceMasks&&(At(t,"confidence_masks"),St(n,"CONFIDENCE_MASKS:confidence_masks"),ou(this,"confidence_masks"),this.h.ta("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>cu(this,s,!0,!this.m)),Fe(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Fe(this,i)})),this.outputCategoryMask&&(At(t,"category_mask"),St(n,"CATEGORY_MASK:category_mask"),ou(this,"category_mask"),this.h.sa("category_mask",(i,r)=>{this.categoryMask=cu(this,i,!1,!this.m),Fe(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Fe(this,i)})),At(t,"quality_scores"),St(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,Fe(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Bn.prototype.getLabels=Bn.prototype.A,Bn.prototype.segmentForVideo=Bn.prototype.G,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setOptions=Bn.prototype.C,Bn.createFromModelPath=function(t,e){return tr(Bn,t,e)},Bn.createFromModelBuffer=function(t,e){return er(Bn,t,e)},Bn.createFromOptions=function(t,e){return Qi(Bn,t,e)};var fA={0:0,1:1,2:2,3:3};function Ef(){return Up()?void 0:document.createElement("canvas")}var kn=class extends lu{constructor(t,e){super(new iA(t,e)),this.u=new Xs,this.delegate="CPU",this.i=0,this.baseOptions=new $t,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Op(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:s,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(s%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);if((s/=a*o)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s})({Ga:t.length,width:e,height:n});var r=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,r),this.m=r,!this.l._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(l){l=l.map(({isCompleted:h,brushMode:d,point:u})=>{d=fA[d]??0,u=u.map(({x:g,y})=>{var p=new Ow;return Da(p,1,g==null?g:Rf(g),0),Da(p,2,y==null?y:Rf(y),0),p});var f=new Bw;return Da(f,3,Wh(h),!1),Da(f,1,Er(d),0),Lf(f,2,u),f});var c=new kw;return Lf(c,1,l),zw(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,r=n+8,s=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(s=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");this.j?.ma(a);let l=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,s,this.l.HEAPU32[r/4]/4);let h=new Float32Array(o);if(o=l*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new Qt([h],!0,!1,this.h.l.canvas??void 0,this.u,l,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),s!==0&&this.l._free(s)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new iu;if(this.delegate==="GPU"){var e=new ov;Mr(t,2,br,e)}else wi(e=new lw,1,4),Mr(t,1,br,e);if(He(this.baseOptions,0,3,t),t=Ew(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function pA(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],r=0;;){let{done:s,value:a}=await n.read();if(s)break;i.push(a),r+=a.byteLength}n=new Uint8Array(r),r=0;for(let s of i)n.set(s,r),r+=s.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function Os(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function Jo(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function wf(t,e){var n=e.baseOptions??{},i=(function(d){if((d=d??"GPU")!=="CPU"&&d!=="GPU")throw Error(`Unsupported delegate: ${String(d)}`);return d})(n.delegate),r=e.gpuOptions?.device,s=(function(d){switch(d){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${d}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var o of a)if(o.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await pA(n)).byteLength===0)throw Error("The model asset is empty.");(o=await $v(Ht,t.wasmLoaderPath,null,null,{locateFile:d=>d.endsWith(".wasm")?t.wasmBinaryPath.toString():d})).delegate=i,o.i=Gv("MaskTracker","VIDEO",o.ha());var l=o.h,c=0,h=0;try{if(i==="GPU"&&r)l.preinitializedWebGPUDevice=r;else if(i==="GPU"){let u=l.preinitializedWebGPUDevice!==void 0;if(!await oA(l))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");u||(o.u=l.preinitializedWebGPUDevice??null)}if(c=Os(l,n.byteLength),l.HEAPU8.set(n,c),a.length>0)for(h=Os(l,4*a.length*4),r=0;r<a.length;++r)l.HEAPF32.set(a[r],(h>>2)+4*r);let d=await l.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,s,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!d)throw Error(`MaskTracker.create failed: ${jp(o)}`);return o.handle=d,o.i.ja(),o}catch(d){try{o.i.close()}finally{ax(o)}throw d}finally{c&&l._free(c),h&&l._free(h)}}function jp(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function ax(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function hu(t,e,n,i,r){var s=t.D.length;if(n=t.h.ccall(n,"number",i,r),t=jp(t,s),!n)throw Error(`${e} failed: ${t}`)}function vr(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function B_(t,e,n,i,r){var s=r.positivePoints??[],a=r.negativePoints??[],o=s.length+a.length,l=0;try{if(o>0){let h=(l=Os(t.h,3*o*4))>>2;for(let d=0;d<s.length;++d)t.h.HEAPF32[h]=s[d].x,t.h.HEAPF32[h+1]=s[d].y,t.h.HEAPF32[h+2]=1,h+=3;for(s=0;s<a.length;++s)t.h.HEAPF32[h]=a[s].x,t.h.HEAPF32[h+1]=a[s].y,t.h.HEAPF32[h+2]=0,h+=3}let c=r.box;hu(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,l,o,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{l&&t.h._free(l)}}function k_(t,e,n,i,r){var s=r.positiveStrokes??[];r=r.negativeStrokes??[];var a=[...s,...r],o=0;for(var l of a)o+=l.points.length;var c=l=0;try{a.length>0&&(l=Os(t.h,4*a.length)),o>0&&(c=Os(t.h,2*o*4)),o=c>>2;for(let h=0;h<a.length;++h){let d=a[h].points;t.h.HEAP32[(l>>2)+h]=d.length;for(let u of d)t.h.HEAPF32[o]=u.x,t.h.HEAPF32[o+1]=u.y,o+=2}hu(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,l,s.length,r.length])}finally{l&&t.h._free(l),c&&t.h._free(c)}}function z_(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{ax(t)}}}}kn.prototype.close=kn.prototype.close,kn.prototype.segment=kn.prototype.segment,kn.prototype.setImage=kn.prototype.G,kn.prototype.setOptions=kn.prototype.C,kn.createFromModelPath=async function(t,e){var{O:n,value:i}=await Oa(t,e,()=>Ds());return zh(kn,Ef(),n,{baseOptions:{modelAssetPath:i}})},kn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await Oa(t,e,()=>Ds());return zh(kn,Ef(),n,{baseOptions:{modelAssetBuffer:i}})},kn.createFromOptions=async function(t,e){var{O:n,value:i}=await Oa(t,e,()=>Ds());return t=i.canvas??Ef(),zh(kn,t,n,i)};var Ht=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new Ww,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){vr(this),Jo(t),B_(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){vr(this),Jo(t),k_(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){vr(this),Jo(t),B_(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){vr(this),Jo(t),k_(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return vr(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){vr(this),Jo(t),hu(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){vr(this),hu(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(vr(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,o){if(typeof ImageData<"u"?o instanceof ImageData:"data"in o)return o;var l=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoWidth:o.width,c=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoHeight:o.height;if(l<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(l,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===l&&a.o.height===c||(a.o.width=l,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,l,c),a.v.drawImage(o,0,0,l,c),a.v.getImageData(0,0,l,c)})(this,t);t=n.width;var i=n.height,r=n.data,s=r.byteLength;if(!(r instanceof Uint8ClampedArray)||t<=0||i<=0||s!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,o){return new Promise((l,c)=>{a.j.push(()=>{o().then(l,c).finally(()=>{a.h=!1,s_(a)})}),s_(a)})})(this.U,()=>(async function(a,o,l){vr(a);var c=o.width,h=o.height,d=(o=o.data).byteLength;d>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=Os(a.h,d),a.F=d),a.h.HEAPU8.set(o,a.j),a.A=!0;try{var u=a.J++;a.delegate==="GPU"?a.i?.la(u):a.i?.ka(u);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,d,c,h,l],{async:!0})}catch(S){throw a.D.length=0,S}if(!f)throw Error(`trackForVideo() failed: ${jp(a)}`);a.D.length=0,a.i?.ma(u);let g=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),y=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),p=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),m=Os(a.h,28);c=m+4,h=[];try{for(u=0;u<g;++u){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,u,m,c]))throw Error(`trackForVideo() failed to read object ${u}.`);f=c>>2;let S,T=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,u]);if(T&&y>0&&p>0){let E=new Uint8ClampedArray(y*p*4);E.set(a.h.HEAPU8.subarray(T,T+E.length)),S=new ImageData(E,y,p)}h.push({id:a.h.HEAP32[m>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:S})}}finally{a.h._free(m)}let b,A=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(A&&y>0&&p>0){let S=new Uint8ClampedArray(y*p*4);S.set(a.h.HEAPU8.subarray(A,A+S.length)),b=new ImageData(S,y,p)}return{objects:h,categoryMask:b,timestampMs:l}}finally{if(a.A=!1,a.m)try{z_(a)}catch(g){console.error("MaskTracker.close() failed:",g)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||z_(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};Ht.prototype.close=Ht.prototype.close,Ht.prototype.trackForVideo=Ht.prototype.R,Ht.prototype.reset=Ht.prototype.K,Ht.prototype.removeObject=Ht.prototype.I,Ht.prototype.supportsStrokes=Ht.prototype.M,Ht.prototype.updateObjectFromStrokes=Ht.prototype.ea,Ht.prototype.updateObject=Ht.prototype.ca,Ht.prototype.addObjectFromStrokes=Ht.prototype.L,Ht.prototype.addObject=Ht.prototype.G,Ht.createFromModelBuffer=function(t,e,n="GPU"){return wf(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},Ht.createFromModelPath=function(t,e,n="GPU"){return wf(t,{baseOptions:{modelAssetPath:e,delegate:n}})},Ht.createFromOptions=wf;var si=class extends li{constructor(t,e){super(new Ji(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},He(t=this.i=new Fv,0,1,e=new $t)}D(){return"ObjectDetector"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?et(this.i,2,Sr(t.displayNamesLocale)):"displayNamesLocale"in t&&et(this.i,2),t.maxResults!==void 0?wi(this.i,3,t.maxResults):"maxResults"in t&&et(this.i,3),t.scoreThreshold!==void 0?Ge(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&et(this.i,4),t.categoryAllowlist!==void 0?Zh(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&et(this.i,5),t.categoryDenylist!==void 0?Zh(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&et(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},nr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},ir(this,t,n,e),this.m}o(){var t=new hi;nn(t,"input_frame_gpu"),nn(t,"norm_rect"),At(t,"detections");var e=new Ai;Rr(e,Gw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),qt(n,"IMAGE:input_frame_gpu"),qt(n,"NORM_RECT:norm_rect"),St(n,"DETECTIONS:detections"),n.C(e),Ti(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=_v(s),this.m.detections.push(Bv(i));Fe(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};si.prototype.detectForVideo=si.prototype.A,si.prototype.detect=si.prototype.u,si.prototype.setOptions=si.prototype.C,si.createFromModelPath=function(t,e){return tr(si,t,e)},si.createFromModelBuffer=function(t,e){return er(si,t,e)},si.createFromOptions=function(t,e){return Qi(si,t,e)};var Kf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function G_(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function V_(t){try{let e=new Kf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{kp(t)}}Kf.prototype.close=Kf.prototype.close;var En=class extends li{constructor(t,e){super(new Ji(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,He(t=this.i=new Uv,0,1,e=new $t),this.A=new Cv,He(this.i,0,3,this.A),this.m=new Rv,He(this.i,0,2,this.m),wi(this.m,4,1),Ge(this.m,2,.5),Ge(this.A,2,.5),Ge(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Mt(this.i,$t,1)}set baseOptions(t){He(this.i,0,1,t)}C(t){return"numPoses"in t&&wi(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ge(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ge(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ge(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,G_(this),nr(this,t,i),V_(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,G_(this),ir(this,t,r,e),V_(this)}o(){var t=new hi;nn(t,"image_in"),nn(t,"norm_rect"),At(t,"normalized_landmarks"),At(t,"world_landmarks"),At(t,"segmentation_masks");var e=new Ai;Rr(e,Vw,this.i);var n=new Qn;oi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),St(n,"NORM_LANDMARKS:normalized_landmarks"),St(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Ti(t,n),Bp(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=gl(s),this.landmarks.push(_l(i));Fe(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Fe(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=Fa(s),this.worldLandmarks.push(Ua(i));Fe(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Fe(this,i)}),this.outputSegmentationMasks&&(St(n,"SEGMENTATION_MASK:segmentation_masks"),ou(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>cu(this,s,!0,!this.u)),Fe(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Fe(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};En.prototype.detectForVideo=En.prototype.I,En.prototype.detect=En.prototype.G,En.prototype.setOptions=En.prototype.C,En.createFromModelPath=function(t,e){return tr(En,t,e)},En.createFromModelBuffer=function(t,e){return er(En,t,e)},En.createFromOptions=function(t,e){return Qi(En,t,e)},En.POSE_CONNECTIONS=sx,Ft("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",En.POSE_CONNECTIONS);var zt=t=>document.getElementById(t),Ci=new URLSearchParams(location.search),hn={eyes:Ci.get("eyes")||"real",mirror:Ci.get("mirror")==="1",size:+(Ci.get("size")||1),mouth:+(Ci.get("mouth")||1)},ox=Ci.get("test")&&Ci.get("force")?JSON.parse(Ci.get("force")):null,mA=700,gA=6,_A=5e3,as=zt("cam"),fx=zt("out"),Et=document.createElement("canvas"),px=Et.getContext("2d",{willReadFrequently:!1}),to=new Th({canvas:fx,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});to.setClearColor(0,0);to.outputColorSpace=gs;var sm=2,mx=2*Math.atan(Math.tan(63/2*Math.PI/180)/sm)*180/Math.PI,am=new go,Lr=new Tn(mx,16/9,1,1e3),Ys=new xs(Et);Ys.generateMipmaps=!1;Ys.minFilter=fn;var om=new pn(new fr(2,2),new Mn({uniforms:{t:{value:Ys}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}"}));om.frustumCulled=!1;om.renderOrder=-10;am.add(om);var vt={w:24.4,top:15.7,bot:-11.6,zf:5.4,zb:-14},vA=1.08,Bu=(t,e)=>{let n=Math.min(1,Math.max(0,(e-vt.bot)/(vt.top-vt.bot))),i=Math.min(1,Math.abs(t)/(vt.w/2));return 2.6*(1-n)**3*(1-i*i)},gx=(t,e)=>vt.zf+.5+Bu(t,e),_x=vt.zf+.85,xA=-6.2,lm={value:0},Ml={value:1},vx=t=>{let e=new No().load(t);return e.wrapS=e.wrapT=ua,e.anisotropy=8,e},xx=vx("paper.jpg"),yx=vx("relief1.png");function yA(){let t=vt.top-vt.bot,e=vt.zf-vt.zb,n=new zr(vt.w,t,e,20,20,8);n.translate(0,(vt.top+vt.bot)/2,(vt.zf+vt.zb)/2);let i=n.attributes.position;for(let r=0;r<i.count;r++){let s=i.getX(r),a=i.getY(r),o=i.getZ(r),l=s,c=Math.sin(s*.21+a*.33+1)*Math.cos(a*.19-o*.22),h=Math.sin(a*.61+o*.4)*Math.cos(s*.47+o*.3),d=Math.sin(a*1.9+o*.8),u=(a-vt.bot)/t,f=.965+.055*u,g=(o-vt.zb)/e,y=(o-(vt.zf+vt.zb)/2)/(e/2);g>.99?o+=Bu(l,a):g<.01&&(o-=Bu(l,a)*.7),Math.abs(l)>vt.w*.49&&(s+=Math.sign(l)*-2.4*(1-u)**2*(1-Math.abs(y))),s=s*f+c*.13+h*.18+d*.05+Math.sin(a*.55+(l>0?.6:2.4))*.13,o+=c*.18+h*.12,a<vt.top-.1&&a>vt.bot+.1?a+=h*.1:a+=Math.sin(s*.27+o*.2)*.2+Math.sin(s*.9+(a>0?0:1.3))*.13-(a>0?.35*Math.max(Math.abs(l)/(vt.w/2)-.8,0)*5*.5:0),i.setXYZ(r,s,a,o)}return n.computeVertexNormals(),n}var Sx=`uniform sampler2D t,rl;uniform float mir;vec3 sheet(vec2 u,vec2 v){float m=texture2D(rl,u).b/.70;vec3 f=pow(texture2D(t,v).rgb/vec3(.886,.729,.608),vec3(.5));
 return vec3(.862,.698,.548)*f*pow(vec3(m),vec3(.90,1.,1.16));}`,SA=new Mn({side:Zn,uniforms:{mir:Ml,nod:lm,t:{value:xx},rl:{value:yx},H:{value:vt.top-vt.bot},bot:{value:vt.bot},W:{value:vt.w}},vertexShader:`uniform float nod;varying vec3 P,O;void main(){P=position;O=normal;vec3 q=position;float d=max(nod,0.),e=max(-nod,0.);
  if(q.y>3.)q.y+=(q.y-3.)*.17*d;if(q.z<5.)q.z+=(q.z-5.)*(.15*d+.26*e);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,fragmentShader:Sx+`uniform float H,bot,W;varying vec3 P,O;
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
  gl_FragColor=vec4(c,1.);}`.replace("B0","(-8.)")});function MA(){let i=new xa;i.moveTo(-4.4,0),i.lineTo(-4.4,-9.8+1.2),i.lineTo(-4.4+1.1,-9.8),i.lineTo(4.4-1.1,-9.8),i.lineTo(4.4,-9.8+1.2),i.lineTo(4.4,0),i.lineTo(3.1,0),i.lineTo(3.1,-9.8+1.8),i.quadraticCurveTo(3.1,-9.8+1.3,3.1-.5,-9.8+1.3),i.lineTo(-3.1+.5,-9.8+1.3),i.quadraticCurveTo(-3.1,-9.8+1.3,-3.1,-9.8+1.8),i.lineTo(-3.1,0),i.closePath();let r=new Lo(i,{depth:.12,bevelEnabled:!1,curveSegments:4}),s=r.attributes.position;return r}var bA=new Mn({side:Zn,uniforms:{mir:Ml,t:{value:xx},rl:{value:yx}},vertexShader:"varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Sx+`varying vec3 P;void main(){float px=P.x*mir;vec3 c=sheet(vec2(.30+px*.022,.42+P.y*.030),P.xy/19.)*1.045;float l=px+3.75;
  if(px<0.){float q=P.y+.55-.45*l;c*=1.-.20*smoothstep(.0,.05,-q)*smoothstep(-1.0,-.1,q);c*=1.+.07*smoothstep(.9,1.5,-q);}   // small fold at the top of one strap
  gl_FragColor=vec4(c,1.);}`}),xl=class{constructor(e=1.1,n=.35){this.mc=e,this.b=n,this.x=null}f(e,n){if(!this.x||this.x.length!==e.length)return this.x=[...e],this.d=e.map(()=>0),this.x;let i=s=>{let a=6.2832*s*n;return a/(a+1)},r=i(1);for(let s=0;s<e.length;s++)this.d[s]+=r*((e[s]-this.x[s])/n-this.d[s]),this.x[s]+=i(this.mc+this.b*Math.abs(this.d[s]))*(e[s]-this.x[s]);return this.x}reset(){this.x=null}},Pr=11,tm=5,EA=[[438,505,"387 500 396 482 412 470 432 465 455 465 474 467 485 476 488 492 486 512 488 524 480 537 462 543 438 544 416 538 401 526 392 513"],[590,505,"540 496 542 477 556 467 580 465 606 466 630 467 640 476 641 496 641 516 636 531 618 541 594 546 568 541 549 528 541 512"]];function lx(t){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d",{willReadFrequently:!0}),[r,s,a]=EA[t],o=.0392*256/tm,l=a.split(" ").map(Number),c=[];for(let p=0;p<l.length;p+=2){let m=l[p]-r,b=l[p+1]-s,A=1/Math.hypot(m/52,b/40),S=1+(A-1)*.62;c.push([m*S*o+256/2,b*S*o+256/2])}i.fillStyle="#f00",i.beginPath(),c.forEach((p,m)=>{let b=c[(m+1)%c.length],A=[(p[0]+b[0])/2,(p[1]+b[1])/2];m?i.quadraticCurveTo(p[0],p[1],...A):i.moveTo(...A)}),i.quadraticCurveTo(...c[0],(c[0][0]+c[1][0])/2,(c[0][1]+c[1][1])/2),i.fill();let h=i.getImageData(0,0,256,256),d=(p,m)=>p>=0&&m>=0&&p<256&&m<256&&h.data[(m*256+p)*4+3]>127,u=(p,m,b,A)=>{let S=0;for(;d(p,m);)p+=b,m+=A,S++;return S},f=(p,m,b)=>(p=Math.min(1,Math.max(0,(p-m)/(b-m))),p*p*(3-2*p)),g=new Float32Array(256*256);for(let p=0;p<256;p++)for(let m=0;m<256;m++)if(d(m,p)){let b=u(m,p,0,-1),A=u(m,p,0,1),S=u(m,p,-1,0),T=u(m,p,1,0);g[p*256+m]=f(b,-14,92)*(.52+.48*f(Math.min(S,T),-5,46))*(.84+.16*f(A,-3,22))}for(let p=0;p<256;p++)for(let m=0;m<256;m++){let b=0,A=0;for(let T=-4;T<=4;T++)for(let E=-4;E<=4;E++)d(m+E,p+T)&&(b+=g[(p+T)*256+m+E],A++);let S=(p*256+m)*4;h.data[S]=h.data[S+3],h.data[S+1]=A?255*b/A:0,h.data[S+2]=0,h.data[S+3]=255}i.putImageData(h,0,0);let y=new xs(n);return y.generateMipmaps=!0,y.minFilter=mr,y}var Nu=[{o:33,i:133,s:-1,brow:[70,63,105,66,107]},{o:263,i:362,s:1,brow:[300,293,334,296,336]}],Mx=[lx(0),lx(1)],$s=[0,1].map(()=>{let t=new hr;t.matrixAutoUpdate=!1,t.visible=!1,t.add(new pn(yA(),SA));let e=new pn(MA(),bA);e.position.set(0,-9,gx(3.75,-9)-.15),e.rotation.x=-.3,e.renderOrder=1,t.add(e);let n=document.createElement("canvas");n.width=n.height=1024;let i=new xs(n);i.anisotropy=4;let r=new fr(24,24,24,24),s=r.attributes.position;for(let h=0;h<s.count;h++)s.setZ(h,Bu(s.getX(h),s.getY(h)));let a=new pn(r,new _a({map:i,transparent:!0,depthWrite:!1,premultipliedAlpha:!1}));a.position.set(0,0,vt.zf+.55),a.renderOrder=3,t.add(a);let o=Nu.map(({s:h},d)=>{let u=new pn(new fr(tm,tm,1,1),new Mn({transparent:!0,depthWrite:!1,uniforms:{t:{value:Ys},nod:lm,sg:{value:h},map:{value:Mx[d]},mir:Ml,R:{value:new le(1,1)},c:{value:new le},up:{value:new le(0,1)},ow:{value:new le(1,0)},n:{value:1},edge:{value:new Array(Pr).fill(9)}},vertexShader:"uniform float nod,sg;varying vec2 p;void main(){p=uv;vec3 q=position;q.y*=1.+.20*max(nod,0.);q.y+=nod*.13*q.x*sg;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:`uniform sampler2D t,map;uniform float mir;uniform vec2 R,c,up,ow;uniform float n,edge[${Pr}];varying vec2 p;
   void main(){vec4 q=texture2D(map,vec2(mir>0.?p.x:1.-p.x,p.y));if(q.r<.02)discard;
   // edge[] is the outline of his face on this side, bottom to top. Past it: the inside of the bag, never the room.
   vec2 h=gl_FragCoord.xy-c*R;float v=clamp((dot(h,up)/n+.25)/.5,0.,1.)*float(${Pr-1}),f=floor(v);int i=int(f);float o=mix(edge[i],edge[min(i+1,${Pr-1})],v-f);
   vec3 k=mix(vec3(.34,.27,.20),texture2D(t,gl_FragCoord.xy/R).rgb,smoothstep(-3.5,3.5,o*n-dot(h,ow)));
   gl_FragColor=vec4(k*mix(vec3(.24,.17,.10),vec3(1.03,1.,.95),q.g),smoothstep(.25,.75,q.r));}`}));return u.renderOrder=2,u.position.set(h*3,2,_x),t.add(u),u}),l=new bo(4.6,4.8,7,20,1,!0);l.translate(0,-3.5,0);let c=new pn(l,new Mn({uniforms:{t:{value:Ys},R:{value:new le(1,1)},ch:{value:new le},up:{value:new le(0,1)},n:{value:1}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 R,ch,up;uniform float n;void main(){float d=dot(ch-gl_FragCoord.xy,up)/n;if(d<.015)discard;gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/R).rgb*mix(.55,1.,smoothstep(.015,.16,d)),1.);}"}));return c.position.set(0,-5.5,-4.5),c.visible=!1,t.add(c),am.add(t),{o:t,neck:c,cv:n,x:n.getContext("2d"),tx:i,eyes:o,pos:null,quat:null,scl:null,fB:new xl(.8,.6),fP:new xl(.8,.25),fQ:new xl(.7,4),mu:null,muN:0,angry:0,lift:0,open:0,talk:!1,round:0,pose:{brow:{now:0,next:0,t:0},mouth:{now:0,next:0,t:0}},fit:0,roll:0,nod:0,spot:[2.98,2],cx:0,k:1,mp:null,grow:1}}),Vn=t=>new Path2D(t),bx=[[489,533,Vn("M146 338C165 300 200 256 290 250C345 250 400 268 418 300C422 322 400 326 385 318C350 296 320 285 285 286C240 290 205 325 175 350C160 360 142 356 146 338Z"),Vn("M524 305C528 275 580 242 650 238C710 238 760 280 792 318C796 334 782 338 768 332C735 308 710 275 650 272C610 272 585 292 555 314C538 322 524 318 524 305Z")],[526,558,Vn("M200 338C215 295 260 225 345 208C390 206 430 225 448 250C400 243 350 250 300 272C260 295 235 312 212 338C204 342 198 342 200 338Z"),Vn("M563 248C585 222 620 210 660 210C730 215 778 270 815 326C818 332 812 334 806 328C770 295 730 255 680 248C640 243 600 243 563 248Z")],[518,508,Vn("M150 387C180 360 215 300 275 298C330 300 390 350 450 388C470 392 480 388 493 385C485 415 470 430 440 430C400 425 370 405 340 380C300 355 270 350 240 352C210 358 180 378 150 387Z"),Vn("M540 385C560 394 575 392 590 385C640 350 700 300 755 298C805 302 842 350 880 387C845 376 815 352 780 351C740 350 710 365 680 390C650 415 620 430 590 429C560 425 545 408 540 385Z")]],wA=[[465,238,null,null],[461,236,Vn("M250 240C252 205 285 182 340 180C420 177 540 177 620 178C655 182 673 200 672 226C670 262 645 280 600 286C520 292 400 294 320 293C280 288 250 270 250 240Z"),Vn("M283 213Q310 194 360 193L610 189Q640 191 648 203L440 206ZM285 268L640 260Q620 278 560 280L340 286Q300 282 285 268Z")],[456,225,Vn("M243 235C243 180 265 100 370 98L480 90C560 88 620 90 645 130C665 165 675 200 668 235C660 290 650 320 590 338C530 352 480 350 400 359C330 358 290 330 265 300C245 275 243 260 243 235Z"),Vn("M270 158C285 125 320 113 370 111L480 107C560 105 610 108 628 125Q642 140 648 153C560 146 400 146 270 158ZM280 300C380 285 520 288 640 292C620 325 570 330 520 335C460 340 400 344 360 338C320 330 300 318 280 300Z")],[479,250,Vn("M315 330C315 230 330 160 370 115C400 85 440 84 480 82C540 82 560 100 585 140C620 200 640 270 643 320C645 380 620 425 565 437C520 442 440 442 390 437C330 425 315 380 315 330Z"),Vn("M335 213C345 165 370 125 400 110C440 97 520 95 545 111C573 130 595 170 602 210Q598 222 590 208C570 170 560 145 530 134C500 126 440 126 410 140C385 155 365 190 348 212Q338 220 335 213ZM345 370Q360 362 385 378C430 392 520 392 560 376Q590 362 600 372C602 395 575 416 540 423C500 427 430 427 400 423C365 415 345 395 345 370Z")]],AA=bx.map(([,,t,e],n)=>{let s=document.createElement("canvas");s.width=960,s.height=640;let a=s.getContext("2d",{willReadFrequently:!0});a.fillStyle=a.strokeStyle="#000",a.lineWidth=2,a.lineJoin="round",a.filter="blur(6px)";for(let d of[t,e])a.fill(d),a.stroke(d);a.filter="none";let o=7+n,l=()=>(o=o*16807%2147483647)/2147483647,c=a.getImageData(0,0,960,640),h=new Float32Array(960*640);for(let d=0;d<640;d++){let u=0;for(let f=0;f<960;f++)u+=(l()*2-1-u)*.22,h[d*960+f]=u}for(let d=1;d<639;d++)for(let u=0;u<960;u++){let f=(d*960+u)*4,g=c.data[f+3]/255,y=(h[d*960+u]+.6*h[(d-1)*960+u]+.6*h[(d+1)*960+u])*.55,p=g+y*.55*(1-Math.abs(g*2-1)),m=Math.min(1,Math.max(0,(p-.47)/.24));c.data[f]=10,c.data[f+1]=7,c.data[f+2]=6,c.data[f+3]=255*m*(.93+.07*Math.min(1,g+y*.5))}return a.putImageData(c,0,0),s});function TA(t,e){let n=t.x,i=1024,r=i/24;if(n.clearRect(0,0,i,i),!e)return void(t.tx.needsUpdate=!0);n.save(),n.translate(i/2,i/2),n.scale(r,-r);let s=Ml.value,a="#090604";n.lineCap="round",n.lineJoin="round",n.strokeStyle=a,n.fillStyle=a;let o=e.k,l=bx[e.angry?2:e.lift?1:0];n.save(),n.translate(e.cx,e.eye[0][1]+.2*o),n.scale(.0151*o*s,-.0151*o),n.translate(-l[0],-l[1]),n.drawImage(AA[e.angry?2:e.lift?1:0],0,0),n.restore(),hn.eyes!=="real"&&e.eye.forEach((d,u)=>{let f=Math.max(.12,1.7*(1-e.blink[u]));n.save(),n.beginPath(),n.ellipse(d[0],d[1],2.5,f,0,0,7),n.fillStyle="#fff",n.fill(),n.save(),n.clip(),n.fillStyle=a,n.beginPath(),n.arc(d[0]+e.look[u][0],d[1]+e.look[u][1],1.05,0,7),n.fill(),n.restore(),n.lineWidth=.42,n.stroke(),n.restore()});let c=wA[e.talk?e.round?3:e.open?2:1:0],h=.0119*o;n.save(),n.translate(e.cx,e.eye[0][1]+xA*o),n.scale(h*s,-h),n.translate(-c[0],-c[1]),c[2]?(n.fill(c[2]),n.globalCompositeOperation="destination-out",n.fill(c[3])):(n.lineWidth=17,n.stroke(Vn("M290 241C340 240 380 234 420 233C450 235 480 240 510 238C560 233 600 233 640 233")),n.lineWidth=20,n.stroke(Vn("M249 163C290 170 295 225 288 262C282 300 270 318 257 330M674 151C648 178 640 210 642 240C646 275 660 300 678 318"))),n.restore(),n.restore(),t.tx.needsUpdate=!0}var nm=new It,im=new It,qs=new U,zn=new Rn,Fu=new U,Nn=new U,ui=new U,Ex=[];for(let t of[-1,1])for(let e of[vt.bot,vt.top])for(let n of[vt.zb,vt.zf])Ex.push([t*vt.w*.47,e,n]);function RA(t){t=[...t].sort((i,r)=>i[0]-r[0]||i[1]-r[1]);let e=(i,r,s)=>(r[0]-i[0])*(s[1]-i[1])-(r[1]-i[1])*(s[0]-i[0]),n=i=>{let r=[];for(let s of i){for(;r.length>1&&e(r[r.length-2],r[r.length-1],s)<=0;)r.pop();r.push(s)}return r.pop(),r};return n(t).concat(n(t.reverse()))}var wx=(t,e)=>t.every((n,i)=>{let r=t[(i+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=0}),Sl,Dr,Ax=0,wn=null,CA=0,Gn=1/30,cx=0,Uu=0,Ou=0,di="off",Jp=0,Qp=performance.now(),hx=0,ss=0,ux=0,em=window.__stats={shown:0,held:0,hidden:0,log:[]};function yl(t){t!==di&&(di=t,zt("st").className=t,zt("st").textContent={ok:"Beg melekat",follow:"Muka terlindung, beg ikut badan",hold:"Muka hilang, gambar dibekukan",hide:"Kamera disorok",off:"Belum mula"}[t])}function cm(){to.setRenderTarget(null),to.clear()}function Tx(t){return RA(Ex.map(e=>(Nn.set(...e).applyMatrix4(t.o.matrix).project(Lr),[Nn.x,Nn.y])))}var hm=t=>[t.x*2-1,1-t.y*2];function Rx(t,e=1){t.o.matrix.compose(t.pos,t.quat,Fu.copy(t.scl).multiplyScalar(vA*hn.size*e)),t.o.updateMatrixWorld(!0),t.o.visible=!0}function dx(t){Nn.set(t.x*2-1,1-t.y*2,.5).unproject(Lr).applyMatrix4(im),ui.set(0,0,0).applyMatrix4(im);let e=(_x-ui.z)/(Nn.z-ui.z);return[ui.x+(Nn.x-ui.x)*e,ui.y+(Nn.y-ui.y)*e]}var IA=new Rn,PA=new Rn,rs=new Bi,rr=(t,e,n)=>Math.max(e,Math.min(n,t));function LA(t,e,n){nm.fromArray(n.facialTransformationMatrixes[e].data),nm.decompose(qs,zn,Fu),ui.copy(qs).normalize(),qs.z*=sm,zn.premultiply(PA.setFromUnitVectors(ui,Nn.copy(qs).normalize())),rs.setFromQuaternion(zn,"YXZ");let i=rs.x;rs.x>0&&(rs.x*=.78),t.fit<2&&Math.abs(rs.y)<.25&&(t.roll+=(rr(rs.z,-.1,.1)-t.roll)*(t.fit===0?1:.12)),rs.z-=t.roll,zn.setFromEuler(rs),t.quat&&t.quat.dot(zn)<0&&zn.set(-zn.x,-zn.y,-zn.z,-zn.w);let r=t.fP.f([qs.x,qs.y,qs.z*.25],Gn),s=t.fQ.f([zn.x,zn.y,zn.z,zn.w],Gn);t.pos=new U(r[0],r[1],r[2]*4),t.quat=new Rn(...s).normalize(),t.scl=(t.scl||Fu.clone()).lerp(Fu,.2),t.grow+=(1-t.grow)*Math.min(1,Gn/.2);{let I=rr(i>0?(i-.04)/.42:(i+.04)/.4,-1.2,1.3)*(Math.abs(i)>.04?1:0);t.nod+=(I-t.nod)*Math.min(1,Gn/.06),lm.value=t.nod}Rx(t,t.grow);let a=n.faceLandmarks[e],o=Tx(t),l=a.every(I=>wx(o,hm(I))),c={};(n.faceBlendshapes[e]?.categories||[]).forEach(I=>c[I.categoryName]=I.score);let h=I=>c[I]||0,d=(I,H)=>Math.hypot((a[I].x-a[H].x)*Et.width,(a[I].y-a[H].y)*Et.height),u=d(33,263),f=(I,H,O)=>{let Z=(a[H].x+a[O].x)/2*Et.width,re=(a[H].y+a[O].y)/2*Et.height,ve=(a[263].x-a[33].x)*Et.width/u,ze=(a[263].y-a[33].y)*Et.height/u;return((a[I].x*Et.width-Z)*ze-(a[I].y*Et.height-re)*ve)/u},g=[(f(107,33,133)+f(336,263,362)+f(55,33,133)+f(285,263,362))/4,d(55,285)/u,(h("browDownLeft")+h("browDownRight"))/2,(f(105,33,133)+f(334,263,362))/2,(h("browInnerUp")+h("browOuterUpLeft")+h("browOuterUpRight"))/3,d(61,291)/u],y=t.fB.f(g,Gn),p=Math.abs(2*(t.quat.w*t.quat.y-t.quat.x*t.quat.z)),m=Math.abs(2*(t.quat.w*t.quat.x+t.quat.y*t.quat.z));if(t.mu||(t.mu=[...y]),t.muN+=Gn,p<.3&&m<.35){let I=t.angry<.15&&t.lift<.15,H=t.muN<1.5?.15:I?Gn/6:Gn/60;t.mu=t.mu.map((O,Z)=>O+(y[Z]-O)*rr(H,0,1))}t.mp==null?t.mp=i:p<.3&&(t.mp+=(i-t.mp)*Math.min(1,Gn/(t.muN<1.5?.4:8))*(Math.abs(i-t.mp)<.2?1:.1));let b=y.map((I,H)=>I-t.mu[H]),A=(I,H,O)=>(I=rr((I-H)/(O-H),0,1),I*I*(3-2*I)),S=1-A(Math.max(p,m),.35,.6),T=A((-b[0]/.045+-b[1]/.05+b[2]/.3)/2,.3,.85)*S*(1-A(i-(t.mp??0),.1,.26)),E=A((b[3]/.07+b[4]/.35)/2,.45,1.05)*S*(1-T),_=(I,H)=>{let O=t.pose[I];return H===O.now?O.t=0:H===O.next?O.t+=Gn:(O.next=H,O.t=Gn),O.t>=.06&&(O.now=H,O.t=0),O.now},M=t.pose.brow.now,N=_("brow",t.muN<1?0:T>(M===2?.3:.5)?2:E>(M===1?.3:.5)?1:0);t.angry=N===2?1:0,t.lift=N===1?1:0;let R=(I,H)=>Math.hypot((a[I].x-a[H].x)*Et.width,(a[I].y-a[H].y)*Et.height,(a[I].z-a[H].z)*Et.width),F=R(13,14)/R(61,291),G=h("jawOpen"),D=t.pose.mouth.now,B=(I,H,O,Z,re)=>F*hn.mouth>(D>=I?O:H)||G*hn.mouth>(D>=I?re:Z),W=(t.muN>1&&-b[5]/t.mu[5]>(D===3?.1:.16)||h("mouthFunnel")>(D===3?.16:.26))&&F*hn.mouth>.055,$=_("mouth",B(3,.24,.18,.34,.27)||W?3:B(2,.09,.06,.14,.1)?2:B(1,.024,.016,.05,.036)?1:0);if(window.__m=[F,G,i].map(I=>+I.toFixed(3)),t.talk=$>0,t.open=[0,0,.95,.95][$],t.round=$===3?1:0,t.F={cx:t.cx,k:t.k,eye:[[t.cx-t.spot[0],t.spot[1]],[t.cx+t.spot[0],t.spot[1]]],angry:t.angry,lift:t.lift,open:t.open,talk:t.talk,round:t.round,blink:["Right","Left"].map(I=>Math.min(1,h("eyeBlink"+I)*1.3)),look:["Right","Left"].map((I,H)=>[(h("eyeLookOut"+I)-h("eyeLookIn"+I))*(H?1:-1)*1.2,(h("eyeLookUp"+I)-h("eyeLookDown"+I))*.8])},ox&&Object.assign(t.F,ox),window.__F=t.F,TA(t,t.F),t.fit<2&&p<.25&&m<.35){im.copy(t.o.matrix).invert();let I=Nu.map(O=>{let Z=dx(a[O.o]),re=dx(a[O.i]);return[(Z[0]+re[0])/2,(Z[1]+re[1])/2]}),H=t.fit===0?1:.12;t.fit+=Gn,t.spot[0]+=(rr((I[1][0]-I[0][0])/2,2.2,3.7)-t.spot[0])*H,t.cx+=(rr((I[1][0]+I[0][0])/2,-.5,.5)-t.cx)*H,t.k=rr(t.spot[0]/2.98,.88,1.12),t.spot[1]+=(rr((I[0][1]+I[1][1])/2-.3,1,3.4)-t.spot[1])*H}{let I=Et.width,H=Et.height,O=a[10],Z=a[152],re=t.neck.material.uniforms,ve=(O.x-Z.x)*I,ze=(Z.y-O.y)*H,q=Math.hypot(ve,ze);t.neck.visible=!0,t.neck.quaternion.copy(t.quat).invert().slerp(IA,.25),re.R.value.set(I,H),re.ch.value.set(Z.x*I,(1-Z.y)*H),re.up.value.set(ve/q,ze/q),re.n.value=q}return t.eyes.forEach((I,H)=>{I.visible=hn.eyes==="real",I.material.uniforms.map.value=Mx[hn.mirror?1-H:H],I.position.set(t.cx+(H?1:-1)*t.spot[0],t.spot[1],gx(t.spot[0],t.spot[1])+.15),I.scale.setScalar(t.k);let O=I.material.uniforms;O.R.value.set(Et.width,Et.height);let Z=Et.width,re=Et.height,ve=ee=>[ee.x*Z,(1-ee.y)*re],ze=ve(a[10]),q=ve(a[152]),ue=Math.hypot(ze[0]-q[0],ze[1]-q[1]),Ee=[(ze[0]-q[0])/ue,(ze[1]-q[1])/ue],Ue=H?1:-1,pe=[Ee[1]*Ue,-Ee[0]*Ue],Be=ve(a[Nu[H].o]),wt=ve(a[Nu[H].i]),ke=[(Be[0]+wt[0])/2,(Be[1]+wt[1])/2],nt=(a[454].z-a[234].z)*Ue>.02,Qe=new Array(Pr).fill(nt?-9:9);if(nt){for(let ee of a){let se=ve(ee),Ae=se[0]-ke[0],de=se[1]-ke[1],Ke=((Ae*Ee[0]+de*Ee[1])/ue+.25)/.5*(Pr-1),Le=(Ae*pe[0]+de*pe[1])/ue;for(let tt=Math.max(0,Math.ceil(Ke-.55));tt<=Math.min(Pr-1,Math.floor(Ke+.55));tt++)Le>Qe[tt]&&(Qe[tt]=Le)}for(let ee=0;ee<Pr;ee++)Qe[ee]<-8&&(Qe[ee]=Math.max(Qe[ee-1]??-9,Qe[ee+1]??-9));for(let ee=0;ee<Pr;ee++)Qe[ee]=Qe[ee]<-8?9:Qe[ee]-.002}let Q=O.edge.value;O.edge.value=Qe.map((ee,se)=>Math.abs(ee-Q[se])<.1?Q[se]+(ee-Q[se])*.5:ee),O.c.value.set(ke[0]/Z,ke[1]/re),O.up.value.set(...Ee),O.ow.value.set(...pe),O.n.value=ue}),l}var Cx=t=>(t.visibility??1)>.55,Ix=t=>({n:hm(t[0]),sh:Math.hypot(t[11].x-t[12].x,(t[11].y-t[12].y)*Et.height/Et.width)});function DA(t){let e=$s[0];if(!Dr||!wn||!e.pos||t-Ax>_A)return!1;let n=Dr.detectForVideo(Et,ss).landmarks[0];if(!n||![0,2,5,11,12].every(g=>Cx(n[g])))return!1;let i=Ix(n),r=wn.z=wn.z+(rr(wn.sh/i.sh,.8,1)-wn.z)*.2;if(Math.hypot(i.n[0]-wn.last[0],i.n[1]-wn.last[1])>.22)return!1;Nn.copy(wn.pos).project(Lr);let s=Nn.x+i.n[0]-wn.n[0],a=Nn.y+i.n[1]-wn.n[1],o=wn.pos.z*r,l=Math.tan(mx/2*Math.PI/180);ui.copy(e.pos).project(Lr);let c=ui.x,h=ui.y;e.pos.lerp(Nn.set(-o*l*Lr.aspect*s,-o*l*a,o),.6),e.quat.slerp(wn.quat,.15),e.grow+=(1.1-e.grow)*Math.min(1,Gn/.12),Rx(e,e.grow);let d=Tx(e);Nn.copy(e.pos).project(Lr);let u=(Nn.x-c)/2,f=(Nn.y-h)/2;return e.neck.visible=!1,e.eyes.forEach(g=>{let y=g.material.uniforms.c.value;y.x+=u,y.y+=f}),n.slice(0,11).every(g=>wx(d,hm(g)))?(wn.last=i.n,e.fP.x=[e.pos.x,e.pos.y,e.pos.z*.25],e.fP.d=[0,0,0],e.fQ.x=[e.quat.x,e.quat.y,e.quat.z,e.quat.w],e.fQ.d=[0,0,0,0],!0):!1}function NA(t){if(!t)return[];let e=t.faceLandmarks,n=r=>Math.hypot(r[234].x-r[454].x,r[234].y-r[454].y)+.02,i=t.facialTransformationMatrixes.map((r,s)=>s);if(i.length>1&&Math.hypot(e[0][1].x-e[1][1].x,e[0][1].y-e[1][1].y)<.6*Math.max(n(e[0]),n(e[1]))&&(i=[0]),i.length>1&&$s[0].pos){let r=i.map(s=>new U().setFromMatrixPosition(nm.fromArray(t.facialTransformationMatrixes[s].data)).multiply(new U(1,1,sm)).distanceTo($s[0].pos));r[1]<r[0]&&(i=[1,0])}return i}function Px(t=as,e=as.videoWidth,n=as.videoHeight,i=performance.now()){if(!e)return;(Et.width!==e||Et.height!==n)&&(Et.width=e,Et.height=n,to.setSize(e,n,!1),Lr.aspect=e/n,Lr.updateProjectionMatrix(),Ys.dispose()),px.drawImage(t,0,0,e,n),ss=Math.max(ss+1,i);let r;try{r=Sl.detectForVideo(Et,ss)}catch(h){r=null,console.error(h)}Gn=rr((i-cx)/1e3,.008,.1),cx=i;let s=NA(r),a=s.length,o=a>0,l="ok";if($s.forEach((h,d)=>{h.o.visible=!1,d<a?o=LA(h,s[d],r)&&o:(d||a)&&(h.pos=null)}),o){if(Ax=i,Dr&&CA++%6===0){let h=Dr.detectForVideo(Et,ss).landmarks[0];if(h&&a===1&&[0,11,12].every(d=>Cx(h[d]))){let d=Ix(h);wn={...d,last:d.n,z:1,pos:$s[0].pos.clone(),quat:$s[0].quat.clone()}}else wn=null}}else ux<2&&(di==="ok"||di==="follow")&&($s.forEach(h=>h.o.visible=!1),DA(i)&&(o=!0,l="follow"));a&&(ux=a),Ou=o?Ou+1:0;let c=di==="ok"||di==="follow"?1:i-Uu<1500?2:gA;o&&Ou>=c?(Ys.needsUpdate=!0,to.render(am,Lr),Uu=i,yl(l),em.shown++):di!=="off"&&di!=="hide"&&i-Uu<mA?(yl("hold"),em.held++):(cm(),yl("hide"),em.hidden++,wn=null),Jp++,i-Qp>1e3&&(hx=Jp*1e3/(i-Qp),Jp=0,Qp=i,zt("fps").textContent=hx.toFixed(0)+" fps")}function rm(){Px(),as.requestVideoFrameCallback?as.requestVideoFrameCallback(rm):requestAnimationFrame(rm)}Ci.get("test")||setInterval(()=>{(di==="ok"||di==="follow")&&performance.now()-Uu>3e3&&(cm(),yl("hide"))},500);async function FA(){let t=(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="videoinput");zt("dev").innerHTML="",t.forEach((e,n)=>{let i=document.createElement("option");i.value=e.deviceId,i.textContent=e.label||"Kamera "+(n+1),zt("dev").append(i)})}async function Lx(t){as.srcObject?.getTracks().forEach(e=>e.stop()),cm(),Ou=0,yl("hide"),as.srcObject=await navigator.mediaDevices.getUserMedia({audio:!1,video:{deviceId:t?{exact:t}:void 0,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}}),await as.play()}var um=()=>{fx.style.transform=hn.mirror?"scaleX(-1)":"",Ml.value=hn.mirror?-1:1,zt("eyes").textContent=hn.eyes==="real"?"Mata: sebenar":"Mata: lukisan",zt("mir").textContent=hn.mirror?"Mirror: ON":"Mirror: OFF"};zt("eyes").onclick=()=>{hn.eyes=hn.eyes==="real"?"drawn":"real",um()};zt("mir").onclick=()=>{hn.mirror=!hn.mirror,um()};zt("size").oninput=t=>hn.size=+t.target.value;zt("size").value=hn.size;zt("mouth").oninput=t=>hn.mouth=+t.target.value;zt("mouth").value=hn.mouth;zt("dev").onchange=t=>Lx(t.target.value).catch(Dx);addEventListener("keydown",t=>{(t.key==="h"||t.key==="H")&&document.body.classList.toggle("clean")});var Dx=t=>{zt("msg").textContent="Tak jadi: "+(t.name==="NotReadableError"?"kamera tengah dipakai app lain. Tutup OBS dan Studio dulu.":t.name==="NotAllowedError"?"kamera belum dibenarkan. Tekan ikon kamera kat address bar.":t.message)},Nx=async()=>{let t=await Zr.forVisionTasks("."),e=i=>pt.createFromOptions(t,{baseOptions:{modelAssetPath:"face_landmarker.task",delegate:i},runningMode:"VIDEO",numFaces:2,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.4,minTrackingConfidence:.4}),n=i=>En.createFromOptions(t,{baseOptions:{modelAssetPath:"pose.task",delegate:i},runningMode:"VIDEO",numPoses:1});try{Dr=await n(Ci.get("cpu")?"CPU":"GPU")}catch{try{Dr=await n("CPU")}catch{Dr=null}}try{return await e(Ci.get("cpu")?"CPU":"GPU")}catch{return e("CPU")}};Ci.get("test")&&(window.__load=async()=>{Sl=await Nx(),zt("start").style.display="none",di="hide"},window.__dbg=t=>{px.drawImage(t,0,0),ss++;let e=Sl.detectForVideo(Et,ss),n=Dr&&Dr.detectForVideo(Et,ss).landmarks[0];return JSON.stringify({faces:e.faceLandmarks.length,pose:n?[0,2,5,7,8,11,12].map(i=>[+n[i].x.toFixed(2),+n[i].y.toFixed(2),+(n[i].visibility??-1).toFixed(2)]):null})},window.__step=(t,e)=>(Px(t,t.width,t.height,e),di));zt("go").onclick=async()=>{zt("go").disabled=!0,zt("msg").textContent="Tengah sediakan filter...";try{Sl||(Sl=await Nx()),await Lx(),await FA(),zt("start").style.display="none",rm()}catch(t){Dx(t),zt("go").disabled=!1}};um();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
