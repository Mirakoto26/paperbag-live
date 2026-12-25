(()=>{var $m=0,vd=1,qm=2;var Lo=1,Ym=2,_a=3,Ur=0,wn=1,Wn=2,ds=0,va=1,xd=2,yd=3,Sd=4,Km=5;var fs=100,jm=101,Zm=102,Jm=103,Qm=104,e0=200,t0=201,n0=202,i0=203,Md=204,bd=205,r0=206,s0=207,a0=208,o0=209,l0=210,c0=211,h0=212,u0=213,d0=214,jl=0,Zl=1,Jl=2,ia=3,Ql=4,ec=5,tc=6,nc=7,Ed=0,f0=1,p0=2,Fi=0,wd=1,Ad=2,Td=3,Rd=4,Cd=5,Id=6,Pd=7;var Ld=300,lr=301,Or=302,Do=303,No=304,ic=1e3,Ci=1001,ra=1002,Ot=1003,Dc=1004;var Dd=1005;var hn=1006,m0=1007;var ps=1008;var Xn=1009,Nd=1010,Fd=1011,xa=1012,Nc=1013,mi=1014,Zn=1015,gi=1016,Fc=1017,Uc=1018,ms=1020,Ud=35902,Od=35899,Bd=1021,kd=1022,_i=1023,Li=1026,Ui=1027,zd=1028,Oc=1029,Br=1030,Bc=1031;var kc=1033,Fo=33776,Uo=33777,Oo=33778,Bo=33779,zc=35840,Gc=35841,Vc=35842,Hc=35843,Wc=36196,Xc=37492,$c=37496,qc=37488,Yc=37489,ko=37490,Kc=37491,jc=37808,Zc=37809,Jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,rh=37816,sh=37817,ah=37818,oh=37819,lh=37820,ch=37821,hh=36492,uh=36494,dh=36495,fh=36283,ph=36284,zo=36285,mh=36286;var oo=2300,rc=2301,ql=2302,ld=2303,cd=2400,hd=2401,ud=2402;var g0=3200;var Gd=0,_0=1,cr="",kn="srgb",ls="srgb-linear",lo="linear",Mt="srgb";var Yl=7680;var v0=519,x0=512,y0=513,S0=514,Vd=515,M0=516,b0=517,Hd=518,Wd=519,E0=35044;var Xd="300 es",jn=2e3,co=2001;function wx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Ax={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ax.Float16Array=Float16Array);function Tx(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function sa(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function w0(){let t=sa("canvas");return t.style.display="block",t}var mm={},aa=null;function $d(...t){let e="THREE."+t.shift();aa?aa("log",e,...t):console.log(e,...t)}function A0(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=A0(t);let e="THREE."+t.shift();if(aa)aa("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Xe(...t){t=A0(t);let e="THREE."+t.shift();if(aa)aa("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ii(...t){let e=t.join(" ");e in mm||(mm[e]=!0,qe(...t))}function T0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var R0={[jl]:jl,[Jl]:tc,[Ql]:Ql,[ia]:ec,[Zl]:Zl,[tc]:Jl,[nc]:nc,[ec]:ia},Di=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uu=Math.PI/180,sc=180/Math.PI;function ya(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function Rx(t,e){return(t%e+e)%e}function Ou(t,e,n){return(1-n)*t+n*e}function gh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function qd(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cx(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=qd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Ix(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=qd(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var ge=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],m=s[a+2],y=s[a+3];if(d!==y||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*y;g<0&&(u=-u,f=-f,m=-m,y=-y,g=-g);let _=1-o;if(g<.9995){let w=Math.acos(g),A=Math.sin(w);_=Math.sin(_*w)/A,o=Math.sin(o*w)/A,l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+y*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return e[n]=o*m+h*d+l*f-c*u,e[n+1]=l*m+h*u+c*d-o*f,e[n+2]=c*m+h*f+o*u-l*d,e[n+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(gm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new F,gm=new zn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],y=r[0],g=r[3],_=r[6],w=r[1],A=r[4],b=r[7],T=r[2],S=r[5],p=r[8];return s[0]=a*y+o*w+l*T,s[3]=a*g+o*A+l*S,s[6]=a*_+o*b+l*p,s[1]=c*y+h*w+d*T,s[4]=c*g+h*A+d*S,s[7]=c*_+h*b+d*p,s[2]=u*y+f*w+m*T,s[5]=u*g+f*A+m*S,s[8]=u*_+f*b+m*p,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=n*d+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=u*y,e[4]=(h*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,n)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,n){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new je,_m=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){let t={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=na(r.r),r.g=na(r.g),r.b=na(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ls]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),t}var ut=Px();function rr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function na(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Vs,ac=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vs===void 0&&(Vs=sa("canvas")),Vs.width=e.width,Vs.height=e.height;let r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=sa("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=rr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(rr(n[i]/255)*255):n[i]=rr(n[i]);return{data:n,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lx=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zu(r[a].image)):s.push(zu(r[a]))}else s=zu(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function zu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ac.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Dx=0,Gu=new F,_n=class t extends Di{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ci,r=Ci,s=hn,a=ps,o=_i,l=Xn,c=t.DEFAULT_ANISOTROPY,h=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ya(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){qe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ic:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ic:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ld;_n.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=lt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(c+1)/2,b=(f+1)/2,T=(_+1)/2,S=(h+u)/4,p=(d+y)/4,M=(m+g)/4;return A>b&&A>T?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=S/i,s=p/i):b>T?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=p/s,r=M/s),this.set(i,r,s,n),this}let w=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Di{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new oa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends oc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ho=class extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,h,d,u,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,d,u,f,m,y,g)}set(e,n,i,r,s,a,o,l,c,h,d,u,f,m,y,g){let _=this.elements;return _[0]=e,_[4]=n,_[8]=i,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,y=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+m*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=m+f*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;n[0]=u+y*o,n[4]=m*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-m,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=m+f*o,n[1]=f+m*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,y=o*d;n[0]=l*h,n[4]=m*c-f,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=f*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;n[0]=l*h,n[4]=y-u*d,n[8]=m*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+m,n[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-m,n[2]=m*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nx,e,Fx)}lookAt(e,n,i){let r=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),Ar.crossVectors(i,On),Ar.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ar.crossVectors(i,On)),Ar.normalize(),yl.crossVectors(On,Ar),r[0]=Ar.x,r[4]=yl.x,r[8]=On.x,r[1]=Ar.y,r[5]=yl.y,r[9]=On.y,r[2]=Ar.z,r[6]=yl.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],y=i[6],g=i[10],_=i[14],w=i[3],A=i[7],b=i[11],T=i[15],S=r[0],p=r[4],M=r[8],D=r[12],C=r[1],N=r[5],H=r[9],L=r[13],z=r[2],G=r[6],K=r[10],k=r[14],J=r[3],W=r[7],Q=r[11],he=r[15];return s[0]=a*S+o*C+l*z+c*J,s[4]=a*p+o*N+l*G+c*W,s[8]=a*M+o*H+l*K+c*Q,s[12]=a*D+o*L+l*k+c*he,s[1]=h*S+d*C+u*z+f*J,s[5]=h*p+d*N+u*G+f*W,s[9]=h*M+d*H+u*K+f*Q,s[13]=h*D+d*L+u*k+f*he,s[2]=m*S+y*C+g*z+_*J,s[6]=m*p+y*N+g*G+_*W,s[10]=m*M+y*H+g*K+_*Q,s[14]=m*D+y*L+g*k+_*he,s[3]=w*S+A*C+b*z+T*J,s[7]=w*p+A*N+b*G+T*W,s[11]=w*M+A*H+b*K+T*Q,s[15]=w*D+A*L+b*k+T*he,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],y=e[7],g=e[11],_=e[15],w=l*f-c*u,A=o*f-c*d,b=o*u-l*d,T=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return n*(y*w-g*A+_*b)-i*(m*w-g*T+_*S)+r*(m*A-y*T+_*p)-s*(m*b-y*S+g*p)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],y=e[13],g=e[14],_=e[15],w=n*o-i*a,A=n*l-r*a,b=n*c-s*a,T=i*l-r*o,S=i*c-s*o,p=r*c-s*l,M=h*y-d*m,D=h*g-u*m,C=h*_-f*m,N=d*g-u*y,H=d*_-f*y,L=u*_-f*g,z=w*L-A*H+b*N+T*C-S*D+p*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(o*L-l*H+c*N)*G,e[1]=(r*H-i*L-s*N)*G,e[2]=(y*p-g*S+_*T)*G,e[3]=(u*S-d*p-f*T)*G,e[4]=(l*C-a*L-c*D)*G,e[5]=(n*L-r*C+s*D)*G,e[6]=(g*b-m*p-_*A)*G,e[7]=(h*p-u*b+f*A)*G,e[8]=(a*H-o*C+c*M)*G,e[9]=(i*C-n*H-s*M)*G,e[10]=(m*S-y*b+_*w)*G,e[11]=(d*b-h*S-f*w)*G,e[12]=(o*D-a*N-l*M)*G,e[13]=(n*N-i*D+r*M)*G,e[14]=(y*A-m*T-g*w)*G,e[15]=(h*T-d*A+u*w)*G,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,y=a*h,g=a*d,_=o*d,w=l*c,A=l*h,b=l*d,T=i.x,S=i.y,p=i.z;return r[0]=(1-(y+_))*T,r[1]=(f+b)*T,r[2]=(m-A)*T,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(u+_))*S,r[6]=(g+w)*S,r[7]=0,r[8]=(m+A)*p,r[9]=(g-w)*p,r[10]=(1-(u+y))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Hs.set(r[0],r[1],r[2]).length(),o=Hs.set(r[4],r[5],r[6]).length(),l=Hs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,n.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=jn,l=!1){let c=this.elements,h=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r),m,y;if(l)m=s/(a-s),y=a*s/(a-s);else if(o===jn)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===co)m=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=jn,l=!1){let c=this.elements,h=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r),m,y;if(l)m=1/(a-s),y=a/(a-s);else if(o===jn)m=-2/(a-s),y=-(a+s)/(a-s);else if(o===co)m=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Hs=new F,hi=new Tt,Nx=new F(0,0,0),Fx=new F(1,1,1),Ar=new F,yl=new F,On=new F,xm=new Tt,ym=new zn,Ir=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ir.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ux=0,Sm=new F,Ws=new zn,Ji=new Tt,Sl=new F,eo=new F,Ox=new F,Bx=new zn,Mm=new F(1,0,0),bm=new F(0,1,0),Em=new F(0,0,1),wm={type:"added"},kx={type:"removed"},Xs={type:"childadded",child:null},Vu={type:"childremoved",child:null},Hu=!0,Wu=!0,Ni=class t extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new F,n=new Ir,i=new zn,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new je}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Wu,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ws.setFromAxisAngle(e,n),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,n){return Ws.setFromAxisAngle(e,n),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Mm,e)}rotateY(e){return this.rotateOnAxis(bm,e)}rotateZ(e){return this.rotateOnAxis(Em,e)}translateOnAxis(e,n){return Sm.copy(e).applyQuaternion(this.quaternion),this.position.add(Sm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Mm,e)}translateY(e){return this.translateOnAxis(bm,e)}translateZ(e){return this.translateOnAxis(Em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Sl.copy(e):Sl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(eo,Sl,this.up):Ji.lookAt(Sl,eo,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wm),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(kx),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wm),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Ox),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu=e}};Ni.DEFAULT_UP=new F(0,1,0);var ir=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=n.getJointPose(y,i),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Xu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var gt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ut.workingColorSpace){if(e=Rx(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Xu(a,s,e+1/3),this.g=Xu(a,s,e),this.b=Xu(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,n=kn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=kn){let i=C0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return ut.workingToColorSpace(gn.copy(this),e),Math.round(lt(gn.r*255,0,255))*65536+Math.round(lt(gn.g*255,0,255))*256+Math.round(lt(gn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(gn.copy(this),n);let i=gn.r,r=gn.g,s=gn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=kn){ut.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b;return e!==kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+n,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ui),e.getHSL(ns),ui.s===0&&(ui.h=ns.h),ns.s===0&&(ns.h=ui.h);let i=Ou(ui.h,ns.h,n),r=Ou(ui.s,ns.s,n),s=Ou(ui.l,ns.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new gt;gt.NAMES=C0;var fo=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},di=new F,Qi=new F,$u=new F,er=new F,$s=new F,qs=new F,Am=new F,qu=new F,Yu=new F,Ku=new F,ju=new Pt,Zu=new Pt,Ju=new Pt,po=class t{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),di.subVectors(e,n),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){di.subVectors(r,n),Qi.subVectors(i,n),$u.subVectors(e,n);let a=di.dot(di),o=di.dot(Qi),l=di.dot($u),c=Qi.dot(Qi),h=Qi.dot($u),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(a,er.y),l.addScaledVector(o,er.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return ju.setScalar(0),Zu.setScalar(0),Ju.setScalar(0),ju.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,i),Ju.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ju,s.x),a.addScaledVector(Zu,s.y),a.addScaledVector(Ju,s.z),a}static isFrontFacing(e,n,i,r){return di.subVectors(i,n),Qi.subVectors(e,n),di.cross(Qi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),di.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;$s.subVectors(r,i),qs.subVectors(s,i),qu.subVectors(e,i);let l=$s.dot(qu),c=qs.dot(qu);if(l<=0&&c<=0)return n.copy(i);Yu.subVectors(e,r);let h=$s.dot(Yu),d=qs.dot(Yu);if(h>=0&&d<=h)return n.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector($s,a);Ku.subVectors(e,s);let f=$s.dot(Ku),m=qs.dot(Ku);if(m>=0&&f<=m)return n.copy(s);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(qs,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Am.subVectors(s,r),o=(d-h)/(d-h+(f-m)),n.copy(r).addScaledVector(Am,o);let _=1/(g+y+u);return a=y*_,o=u*_,n.copy(i).addScaledVector($s,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pr=class{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(fi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(fi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=fi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),bl.subVectors(this.max,to),Ys.subVectors(e.a,to),Ks.subVectors(e.b,to),js.subVectors(e.c,to),!Qu(Gx,Ys,Ks,js,bl)))return!1;Tr.subVectors(Ks,Ys),Rr.subVectors(js,Ks),is.subVectors(Ys,js);let n=[0,-Tr.z,Tr.y,0,-Rr.z,Rr.y,0,-is.z,is.y,Tr.z,0,-Tr.x,Rr.z,0,-Rr.x,is.z,0,-is.x,-Tr.y,Tr.x,0,-Rr.y,Rr.x,0,-is.y,is.x,0];return Qu(n,Ys,Ks,js,bl)?(El.crossVectors(Tr,Rr),n=[El.x,El.y,El.z],Qu(n,Ys,Ks,js,bl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,Ml=new Pr,Ys=new F,Ks=new F,js=new F,Tr=new F,Rr=new F,is=new F,to=new F,bl=new F,El=new F,rs=new F,Gx=[1,0,0,0,1,0,0,0,1];function Qu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){rs.fromArray(t,s);let o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=n.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zt=new F,wl=new ge,Vx=0,Pi=class extends Di{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vx++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=E0,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?qd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wl.fromBufferAttribute(this,n),wl.applyMatrix3(e),this.setXY(n,wl.x,wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Cx(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Ix(e,this.array)}};var mo=class extends Pi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var go=class extends Pi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Pn=class extends Pi{constructor(e,n,i){super(new Float32Array(e),n,i)}},Hx=new Pr,no=new F,ed=new F,ca=class{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Hx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let n=no.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ed)),this.expandByPoint(no.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wx=0,Kn=new Tt,td=new Ni,Zs=new F,Bn=new Pr,io=new Pr,Ti=new F,Al=new F,Tl=new F,sr=class t extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wx(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,n,i){return Kn.makeTranslation(e,n,i),this.applyMatrix4(Kn),this}scale(e,n,i){return Kn.makeScale(e,n,i),this.applyMatrix4(Kn),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pn(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,Bn.min),Tl.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Tl)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];io.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(Bn.min,io.min),Tl.addVectors(Bn.max,io.max),Bn.expandByPoint(Al),Bn.expandByPoint(Tl)):(Bn.expandByPoint(io.min),Bn.expandByPoint(io.max))}Bn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ti.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ti));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ti.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),Ti.add(Zs)),r=Math.max(r,i.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new F,l[D]=new F;let h=new F,d=new F,u=new F,f=new ge,m=new ge,y=new ge,g=new F,_=new F;function w(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),f.fromBufferAttribute(s,D),m.fromBufferAttribute(s,C),y.fromBufferAttribute(s,N),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let H=1/(m.x*y.y-y.x*m.y);isFinite(H)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(H),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(H),o[D].add(g),o[C].add(g),o[N].add(g),l[D].add(_),l[C].add(_),l[N].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,C=A.length;D<C;++D){let N=A[D],H=N.start,L=N.count;for(let z=H,G=Math.min(e.count,H+L);z<G;z+=3)w(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new F,T=new F,S=new F,p=new F;function M(D){S.fromBufferAttribute(r,D),p.copy(S);let C=o[D];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,C);let H=T.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,H)}for(let D=0,C=i.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Pi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ti.fromBufferAttribute(e,n),Ti.normalize(),e.setXYZ(n,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new Pi(u,h,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nd=new F,Xx=new F,$x=new je,pi=class{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=nd.subVectors(i,n).cross(Xx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(nd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||$x.getNormalMatrix(e),r=this.coplanarPoint(nd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qx=0,cs=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=va,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=bd,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){qe(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var nr=new F,id=new F,Rl=new F,Cl=new F,cc=class{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=nr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,n),nr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){id.copy(e).add(n).multiplyScalar(.5),Rl.copy(n).sub(e).normalize(),Cl.copy(this.origin).sub(id);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Rl),o=Cl.dot(this.direction),l=-Cl.dot(Rl),c=Cl.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(id).addScaledVector(Rl,u),f}intersectSphere(e,n){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=n.x-a.x,y=n.y-a.y,g=n.z-a.z,_=i.x-a.x,w=i.y-a.y,A=i.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),p,M,D,C,N,H,L,z,G,K,k,J;if(b>=T&&b>=S?(D=l,H=d,G=m,J=_,l>=0?(p=c,M=h,C=u,N=f,L=y,z=g,K=w,k=A):(p=h,M=c,C=f,N=u,L=g,z=y,K=A,k=w)):T>=S?(D=c,H=u,G=y,J=w,c>=0?(p=h,M=l,C=f,N=d,L=g,z=m,K=A,k=_):(p=l,M=h,C=d,N=f,L=m,z=g,K=_,k=A)):(D=h,H=f,G=g,J=A,h>=0?(p=l,M=c,C=d,N=u,L=m,z=y,K=_,k=w):(p=c,M=l,C=u,N=d,L=y,z=m,K=w,k=_)),D===0)return null;let W=p/D,Q=M/D,he=1/D,Ee=C-W*H,Ze=N-Q*H,$=L-W*G,_e=z-Q*G,Ae=K-W*J,ze=k-Q*J,ve=Ae*_e-ze*$,Ge=Ee*ze-Ze*Ae,Rt=$*Ze-_e*Ee;if(r){if(ve<0||Ge<0||Rt<0)return null}else if((ve<0||Ge<0||Rt<0)&&(ve>0||Ge>0||Rt>0))return null;let Ve=ve+Ge+Rt;if(Ve===0)return null;let it=he*(ve*H+Ge*G+Rt*J);return(Ve>0?it<0:it>0)?null:this.at(it/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ha=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=new Tt,ss=new cc,Il=new ca,Rm=new F,Pl=new F,Ll=new F,Dl=new F,Cm=new F,Im=new F,Pm=new F,Nl=new ge,Fl=new ge,Ul=new ge,rd=new Pt,Ol=new Pt,Lm=new F,Bl=new F,vn=class extends Ni{constructor(e=new sr,n=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(a&&l){Ol.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(rd.fromBufferAttribute(a[c],n),o?Ol.addScaledVector(rd,d):Ol.addScaledVector(rd.sub(i),d))}i.add(Ol)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Il.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Il,Rm)===null||ss.origin.distanceToSquared(Rm)>(e.far-e.near)**2))&&(Tm.copy(s).invert(),ss.copy(e.ray).applyMatrix4(Tm),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ss)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],_=a[g.materialIndex],w=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=w,T=A;b<T;b+=3){let S=o.getX(b),p=o.getX(b+1),M=o.getX(b+2);r=kl(this,_,e,i,c,h,d,S,p,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,_=y;g<_;g+=3){let w=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);r=kl(this,a,e,i,c,h,d,w,A,b),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],_=a[g.materialIndex],w=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=w,T=A;b<T;b+=3){let S=b,p=b+1,M=b+2;r=kl(this,_,e,i,c,h,d,S,p,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,_=y;g<_;g+=3){let w=g,A=g+1,b=g+2;r=kl(this,a,e,i,c,h,d,w,A,b),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function Yx(t,e,n,i,r,s,a,o){let l;if(e.side===wn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ur,o),l===null)return null;Bl.copy(o),Bl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Bl);return c<n.near||c>n.far?null:{distance:c,point:Bl.clone(),object:t}}function kl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,Pl),t.getVertexAttribute("position",l,Ll),t.getVertexAttribute("position",c,Dl);let h=Yx(t,e,n,i,Pl,Ll,Dl,Lm);if(h){let d=new F;po.getBarycoord(Lm,Pl,Ll,Dl,d),r&&(t.getVertexAttribute("uv",o,Nl),t.getVertexAttribute("uv",l,Fl),t.getVertexAttribute("uv",c,Ul),h.uv=new ge().addScaledVector(Nl,d.x).addScaledVector(Fl,d.y).addScaledVector(Ul,d.z)),s&&(t.getVertexAttribute("uv1",o,Nl),t.getVertexAttribute("uv1",l,Fl),t.getVertexAttribute("uv1",c,Ul),h.uv1=new ge().addScaledVector(Nl,d.x).addScaledVector(Fl,d.y).addScaledVector(Ul,d.z)),a&&(t.getVertexAttribute("normal",o,Cm),t.getVertexAttribute("normal",l,Im),t.getVertexAttribute("normal",c,Pm),h.normal=new F().addScaledVector(Cm,d.x).addScaledVector(Im,d.y).addScaledVector(Pm,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};po.getNormal(Pl,Ll,Dl,u.normal),h.face=u,h.barycoord=d}return h}var hc=class extends _n{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Ot,h=Ot,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=new ca,Kx=new ge(.5,.5),zl=new F,hs=class{constructor(e=new pi,n=new pi,i=new pi,r=new pi,s=new pi,a=new pi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=jn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],y=s[9],g=s[10],_=s[11],w=s[12],A=s[13],b=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,_-m,T-w).normalize(),r[1].setComponents(c+a,f+h,_+m,T+w).normalize(),r[2].setComponents(c+o,f+d,_+y,T+A).normalize(),r[3].setComponents(c-o,f-d,_-y,T-A).normalize(),i)r[4].setComponents(l,u,g,b).normalize(),r[5].setComponents(c-l,f-u,_-g,T-b).normalize();else if(r[4].setComponents(c-l,f-u,_-g,T-b).normalize(),n===jn)r[5].setComponents(c+l,f+u,_+g,T+b).normalize();else if(n===co)r[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let n=Kx.distanceTo(e.center);return as.radius=.7071067811865476+n,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(zl.x=r.normal.x>0?e.max.x:e.min.x,zl.y=r.normal.y>0?e.max.y:e.min.y,zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dm=new Tt,uc=class t{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];Dm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new hs),i[r].setFromProjectionMatrix(Dm,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new hs),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var _o=class extends _n{constructor(e=[],n=lr,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends _n{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends _n{constructor(e,n,i=mi,r,s,a,o=Ot,l=Ot,c,h=Li,d=1){if(h!==Li&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:d};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},vo=class extends ar{constructor(e,n=mi,i=lr,r,s,a=Ot,o=Ot,l,c=Li){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lr=class t extends sr{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pn(c,3)),this.setAttribute("normal",new Pn(h,3)),this.setAttribute("uv",new Pn(d,2));function m(y,g,_,w,A,b,T,S,p,M,D){let C=b/p,N=T/M,H=b/2,L=T/2,z=S/2,G=p+1,K=M+1,k=0,J=0,W=new F;for(let Q=0;Q<K;Q++){let he=Q*N-L;for(let Ee=0;Ee<G;Ee++){let Ze=Ee*C-H;W[y]=Ze*w,W[g]=he*A,W[_]=z,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[_]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(Ee/p),d.push(1-Q/M),k+=1}}for(let Q=0;Q<M;Q++)for(let he=0;he<p;he++){let Ee=u+he+G*Q,Ze=u+he+G*(Q+1),$=u+(he+1)+G*(Q+1),_e=u+(he+1)+G*Q;l.push(Ee,Ze,_e),l.push(Ze,$,_e),J+=6}o.addGroup(f,J,D),f+=J,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new ge:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new F,r=[],s=[],a=[],o=new F,l=new Tt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},da=class extends Vn{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ge){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dc=class extends da{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var Nm=new F,Fm=new F,sd=new Yd,ad=new Yd,od=new Yd,fc=class extends Vn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new F){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Fm.subVectors(r[0],r[1]).add(r[0]),c=Fm);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Nm.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Nm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),sd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,g),ad.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,g),od.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(sd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ad.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),od.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(sd.calc(l),ad.calc(l),od.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Um(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function jx(t,e){let n=1-t;return n*n*e}function Zx(t,e){return 2*(1-t)*t*e}function Jx(t,e){return t*t*e}function so(t,e,n,i){return jx(t,e)+Zx(t,n)+Jx(t,i)}function Qx(t,e){let n=1-t;return n*n*n*e}function ey(t,e){let n=1-t;return 3*n*n*t*e}function ty(t,e){return 3*(1-t)*t*t*e}function ny(t,e){return t*t*t*e}function ao(t,e,n,i,r){return Qx(t,e)+ey(t,n)+ty(t,i)+ny(t,r)}var yo=class extends Vn{constructor(e=new ge,n=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ge){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ao(e,r.x,s.x,a.x,o.x),ao(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Vn{constructor(e=new F,n=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ao(e,r.x,s.x,a.x,o.x),ao(e,r.y,s.y,a.y,o.y),ao(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends Vn{constructor(e=new ge,n=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ge){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ge){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends Vn{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Vn{constructor(e=new ge,n=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ge){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(so(e,r.x,s.x,a.x),so(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends Vn{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(so(e,r.x,s.x,a.x),so(e,r.y,s.y,a.y),so(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ge){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Um(o,l.x,c.x,h.x,d.x),Um(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new ge().fromArray(r))}return this}},dd=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:fc,CubicBezierCurve:yo,CubicBezierCurve3:pc,EllipseCurve:da,LineCurve:So,LineCurve3:mc,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:gc,SplineCurve:bo}),_c=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dd[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new dd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Eo=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new So(this.currentPoint.clone(),new ge(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Mo(this.currentPoint.clone(),new ge(e,n),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new yo(this.currentPoint.clone(),new ge(e,n),new ge(i,r),new ge(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new bo(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new da(e,n,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fa=class extends Eo{constructor(e){super(e),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Eo().fromJSON(r))}return this}};function iy(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=I0(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=ly(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,d=l;for(let u=n;u<r;u+=n){let f=t[u],m=t[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return wo(s,a,n,o,l,c,0),a}function I0(t,e,n,i,r){let s;if(r===xy(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Om(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Om(a/i|0,t[a],t[a+1],s);return s&&pa(s,s.next)&&(To(s),s=s.next),s}function us(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(pa(n,n.next)||Ut(n.prev,n,n.next)===0)){if(To(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function wo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&fy(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?sy(t,i,r,s):ry(t)){e.push(l.i,t.i,c.i),To(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=ay(us(t),e),wo(t,e,n,i,r,s,2)):a===2&&oy(t,e,n,i,r,s):wo(us(t),e,n,i,r,s,1);break}}}function ry(t){let e=t.prev,n=t,i=t.next;if(Ut(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),f=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ro(r,o,s,l,a,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sy(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Ut(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),_=fd(f,m,e,n,i),w=fd(y,g,e,n,i),A=t.prevZ,b=t.nextZ;for(;A&&A.z>=_&&b&&b.z<=w;){if(A.x>=f&&A.x<=y&&A.y>=m&&A.y<=g&&A!==r&&A!==a&&ro(o,h,l,d,c,u,A.x,A.y)&&Ut(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&ro(o,h,l,d,c,u,b.x,b.y)&&Ut(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=y&&A.y>=m&&A.y<=g&&A!==r&&A!==a&&ro(o,h,l,d,c,u,A.x,A.y)&&Ut(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=w;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&ro(o,h,l,d,c,u,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ay(t,e){let n=t;do{let i=n.prev,r=n.next.next;!pa(i,r)&&L0(i,n,n.next,r)&&Ao(i,r)&&Ao(r,i)&&(e.push(i.i,n.i,r.i),To(n),To(n.next),n=t=r),n=n.next}while(n!==t);return us(n)}function oy(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gy(a,o)){let l=D0(a,o);a=us(a,a.next),l=us(l,l.next),wo(a,e,n,i,r,s,0),wo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function ly(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=I0(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(my(c))}r.sort(cy);for(let s=0;s<r.length;s++)n=hy(r[s],n);return n}function cy(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function hy(t,e){let n=uy(t,e);if(!n)return e;let i=D0(n,t);return us(i,i.next),us(n,n.next)}function uy(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(pa(t,n))return n;do{if(pa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>s&&(s=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&P0(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let d=Math.abs(r-n.y)/(i-n.x);Ao(n,t)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&dy(a,n)))&&(a=n,h=d)}n=n.next}while(n!==o);return a}function dy(t,e){return Ut(t.prev,t,e.prev)<0&&Ut(e.next,t,t.next)<0}function fy(t,e,n,i){let r=t;do r.z===0&&(r.z=fd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,py(r)}function py(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function fd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function my(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function P0(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ro(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&P0(t,e,n,i,r,s,a,o)}function gy(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!_y(t,e)&&(Ao(t,e)&&Ao(e,t)&&vy(t,e)&&(Ut(t.prev,t,e.prev)||Ut(t,e.prev,e))||pa(t,e)&&Ut(t.prev,t,t.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function pa(t,e){return t.x===e.x&&t.y===e.y}function L0(t,e,n,i){let r=Vl(Ut(t,e,n)),s=Vl(Ut(t,e,i)),a=Vl(Ut(n,i,t)),o=Vl(Ut(n,i,e));return!!(r!==s&&a!==o||r===0&&Gl(t,n,e)||s===0&&Gl(t,i,e)||a===0&&Gl(n,t,i)||o===0&&Gl(n,e,i))}function Gl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Vl(t){return t>0?1:t<0?-1:0}function _y(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&L0(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ao(t,e){return Ut(t.prev,t,t.next)<0?Ut(t,e,t.next)>=0&&Ut(t,t.prev,e)>=0:Ut(t,e,t.prev)<0||Ut(t,t.next,e)<0}function vy(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function D0(t,e){let n=pd(t.i,t.x,t.y),i=pd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Om(t,e,n,i){let r=pd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function To(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function pd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xy(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var md=class{static triangulate(e,n,i=2){return iy(e,n,i)}},os=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Bm(e),km(i,e);let a=e.length;n.forEach(Bm);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,km(i,n[l]);let o=md.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Bm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function km(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Ro=class t extends sr{constructor(e=new fa([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pn(r,3)),this.setAttribute("uv",new Pn(s,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:f-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:yy,A,b=!1,T,S,p,M;if(_){A=_.getSpacedPoints(h),b=!0,u=!1;let Z=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,Z),S=new F,p=new F,M=new F}u||(g=0,f=0,m=0,y=0);let D=o.extractPoints(c),C=D.shape,N=D.holes;!os.isClockWise(C)&&(C=C.reverse());for(let Z=0,le=N.length;Z<le;Z++){let re=N[Z];os.isClockWise(re)&&(N[Z]=re.reverse())}function L(Z){let re=10000000000000001e-36,we=Z[0];for(let pe=1;pe<=Z.length;pe++){let Qe=pe%Z.length,Fe=Z[Qe],st=Fe.x-we.x,ct=Fe.y-we.y,vt=st*st+ct*ct,P=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(we.x),Math.abs(we.y)),Kt=re*P*P;if(vt<=Kt){Z.splice(Qe,1),pe--;continue}we=Fe}}L(C),N.forEach(L);let z=N.length,G=C;for(let Z=0;Z<z;Z++){let le=N[Z];C=C.concat(le)}function K(Z,le,re){return le||Xe("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(le,re)}let k=C.length;function J(Z,le,re){let we,pe,Qe,Fe=Z.x-le.x,st=Z.y-le.y,ct=re.x-Z.x,vt=re.y-Z.y,P=Fe*Fe+st*st,Kt=Fe*vt-st*ct;if(Math.abs(Kt)>Number.EPSILON){let at=Math.sqrt(P),Et=Math.sqrt(ct*ct+vt*vt),ae=le.x-st/at,kt=le.y+Fe/at,He=re.x-vt/Et,Ke=re.y+ct/Et,E=((He-ae)*vt-(Ke-kt)*ct)/(Fe*vt-st*ct);we=ae+Fe*E-Z.x,pe=kt+st*E-Z.y;let v=we*we+pe*pe;if(v<=2)return new ge(we,pe);Qe=Math.sqrt(v/2)}else{let at=!1;Fe>Number.EPSILON?ct>Number.EPSILON&&(at=!0):Fe<-Number.EPSILON?ct<-Number.EPSILON&&(at=!0):Math.sign(st)===Math.sign(vt)&&(at=!0),at?(we=-st,pe=Fe,Qe=Math.sqrt(P)):(we=Fe,pe=st,Qe=Math.sqrt(P/2))}return new ge(we/Qe,pe/Qe)}let W=[];for(let Z=0,le=G.length,re=le-1,we=Z+1;Z<le;Z++,re++,we++)re===le&&(re=0),we===le&&(we=0),W[Z]=J(G[Z],G[re],G[we]);let Q=[],he,Ee=W.concat();for(let Z=0,le=z;Z<le;Z++){let re=N[Z];he=[];for(let we=0,pe=re.length,Qe=pe-1,Fe=we+1;we<pe;we++,Qe++,Fe++)Qe===pe&&(Qe=0),Fe===pe&&(Fe=0),he[we]=J(re[we],re[Qe],re[Fe]);Q.push(he),Ee=Ee.concat(he)}let Ze;if(g===0)Ze=os.triangulateShape(G,N);else{let Z=[],le=[];for(let re=0;re<g;re++){let we=re/g,pe=f*Math.cos(we*Math.PI/2),Qe=m*Math.sin(we*Math.PI/2)+y;for(let Fe=0,st=G.length;Fe<st;Fe++){let ct=K(G[Fe],W[Fe],Qe);Ge(ct.x,ct.y,-pe),we===0&&Z.push(ct)}for(let Fe=0,st=z;Fe<st;Fe++){let ct=N[Fe];he=Q[Fe];let vt=[];for(let P=0,Kt=ct.length;P<Kt;P++){let at=K(ct[P],he[P],Qe);Ge(at.x,at.y,-pe),we===0&&vt.push(at)}we===0&&le.push(vt)}}Ze=os.triangulateShape(Z,le)}let $=Ze.length,_e=m+y;for(let Z=0;Z<k;Z++){let le=u?K(C[Z],Ee[Z],_e):C[Z];b?(p.copy(T.normals[0]).multiplyScalar(le.x),S.copy(T.binormals[0]).multiplyScalar(le.y),M.copy(A[0]).add(p).add(S),Ge(M.x,M.y,M.z)):Ge(le.x,le.y,0)}for(let Z=1;Z<=h;Z++)for(let le=0;le<k;le++){let re=u?K(C[le],Ee[le],_e):C[le];b?(p.copy(T.normals[Z]).multiplyScalar(re.x),S.copy(T.binormals[Z]).multiplyScalar(re.y),M.copy(A[Z]).add(p).add(S),Ge(M.x,M.y,M.z)):Ge(re.x,re.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){let le=Z/g,re=f*Math.cos(le*Math.PI/2),we=m*Math.sin(le*Math.PI/2)+y;for(let pe=0,Qe=G.length;pe<Qe;pe++){let Fe=K(G[pe],W[pe],we);Ge(Fe.x,Fe.y,d+re)}for(let pe=0,Qe=N.length;pe<Qe;pe++){let Fe=N[pe];he=Q[pe];for(let st=0,ct=Fe.length;st<ct;st++){let vt=K(Fe[st],he[st],we);b?Ge(vt.x,vt.y+A[h-1].y,A[h-1].x+re):Ge(vt.x,vt.y,d+re)}}}Ae(),ze();function Ae(){let Z=r.length/3;if(u){let le=0,re=k*le;for(let we=0;we<$;we++){let pe=Ze[we];Rt(pe[2]+re,pe[1]+re,pe[0]+re)}le=h+g*2,re=k*le;for(let we=0;we<$;we++){let pe=Ze[we];Rt(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let le=0;le<$;le++){let re=Ze[le];Rt(re[2],re[1],re[0])}for(let le=0;le<$;le++){let re=Ze[le];Rt(re[0]+k*h,re[1]+k*h,re[2]+k*h)}}i.addGroup(Z,r.length/3-Z,0)}function ze(){let Z=r.length/3,le=0;ve(G,le),le+=G.length;for(let re=0,we=N.length;re<we;re++){let pe=N[re];ve(pe,le),le+=pe.length}i.addGroup(Z,r.length/3-Z,1)}function ve(Z,le){let re=Z.length;for(;--re>=0;){let we=re,pe=re-1;pe<0&&(pe=Z.length-1);for(let Qe=0,Fe=h+g*2;Qe<Fe;Qe++){let st=k*Qe,ct=k*(Qe+1),vt=le+we+st,P=le+pe+st,Kt=le+pe+ct,at=le+we+ct;Ve(vt,P,Kt,at)}}}function Ge(Z,le,re){l.push(Z),l.push(le),l.push(re)}function Rt(Z,le,re){it(Z),it(le),it(re);let we=r.length/3,pe=w.generateTopUV(i,r,we-3,we-2,we-1);ft(pe[0]),ft(pe[1]),ft(pe[2])}function Ve(Z,le,re,we){it(Z),it(le),it(we),it(le),it(re),it(we);let pe=r.length/3,Qe=w.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);ft(Qe[0]),ft(Qe[1]),ft(Qe[3]),ft(Qe[1]),ft(Qe[2]),ft(Qe[3])}function it(Z){r.push(l[Z*3+0]),r.push(l[Z*3+1]),r.push(l[Z*3+2])}function ft(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Sy(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new dd[r.type]().fromJSON(r)),new t(i,e.options)}},yy={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new ge(s,a),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],_=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-d),new ge(u,1-m),new ge(y,1-_)]:[new ge(o,1-l),new ge(h,1-d),new ge(f,1-m),new ge(g,1-_)]}};function Sy(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var or=class t extends sr{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=n/l,f=[],m=[],y=[],g=[];for(let _=0;_<h;_++){let w=_*u-a;for(let A=0;A<c;A++){let b=A*d-s;m.push(b,-w,0),y.push(0,0,1),g.push(A/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let A=w+c*_,b=w+c*(_+1),T=w+1+c*(_+1),S=w+1+c*_;f.push(A,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Pn(m,3)),this.setAttribute("normal",new Pn(y,3)),this.setAttribute("uv",new Pn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function gs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(zm(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(zm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function xn(t){let e={};for(let n=0;n<t.length;n++){let i=gs(t[n]);for(let r in i)e[r]=i[r]}return e}function zm(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function My(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Kd(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var N0={clone:gs,merge:xn},by=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=by,this.fragmentShader=Ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=My(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vc=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xc=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Hl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Dr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Dr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hd:s=e,o=2*n-i;break;case ud:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hd:a=e,l=2*i-n;break;case ud:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-n)/(r-n),y=m*m,g=y*m,_=-u*g+2*u*y-u*m,w=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,A=(-1-f)*g+(1.5+f)*y+.5*m,b=f*g-f*y;for(let T=0;T!==o;++T)s[T]=_*a[h+T]+w*a[c+T]+A*a[l+T]+b*a[d+T];return s}},Mc=class extends Dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},bc=class extends Dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends Dr{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-n)/(r-n),y=1-m;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*m;return s}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],_=f*u+m*2,w=d[_],A=d[_+1],b=e*u+m*2,T=h[b],S=h[b+1],p=Ay(i,n,w,T,r);s[m]=F0(p,y,A,S,g)}return s}};function F0(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function wy(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function Ay(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=F0(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=wy(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Hn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(n,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Hl(e.settings)&&(i.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case oo:n=this.InterpolantFactoryMethodDiscrete;break;case rc:n=this.InterpolantFactoryMethodLinear;break;case ql:n=this.InterpolantFactoryMethodSmooth;break;case ld:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;Hl(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;Hl(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Tx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ql,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let y=n[d+m];if(y!==n[u+m]||y!==n[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,Hl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Gm(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Vm(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=rc;var Nr=class extends Hn{constructor(e,n,i){super(e,n,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=oo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Hn{constructor(e,n,i,r){super(e,n,i,r)}};wc.prototype.ValueTypeName="color";var Ac=class extends Hn{constructor(e,n,i,r){super(e,n,i,r)}};Ac.prototype.ValueTypeName="number";var Tc=class extends Dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Co=class extends Hn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Hn{constructor(e,n,i){super(e,n,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=oo;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Hn{constructor(e,n,i,r){super(e,n,i,r)}};Rc.prototype.ValueTypeName="vector";var Kl={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Hm(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Hm(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Hm(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cc=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new Cc,ma=class{constructor(e){this.manager=e!==void 0?e:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,Ic=class extends ma{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Kl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let d=Qs.get(a);d===void 0&&(d=[],Qs.set(a,d)),d.push({onLoad:n,onError:r})}return a}let o=sa("img");function l(){h(),n&&n(this);let d=Qs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Qs.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),Kl.remove(`image:${e}`);let u=Qs.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Qs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kl.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Io=class extends ma{constructor(e){super(e)}load(e,n,i,r){let s=new _n,a=new Ic(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}};var Wl=new F,Xl=new zn,Ri=new F,Po=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Wl,Xl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ri.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cr=new F,Wm=new ge,Xm=new ge,bn=class extends Po{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,n){return this.getViewBounds(e,Wm,Xm),n.subVectors(Xm,Wm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Uu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Pc=class extends Po{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ea=-90,ta=1,ga=class extends Ni{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(ea,ta,e,n);r.layers=this.layers,this.add(r);let s=new bn(ea,ta,e,n);s.layers=this.layers,this.add(s);let a=new bn(ea,ta,e,n);a.layers=this.layers,this.add(a);let o=new bn(ea,ta,e,n);o.layers=this.layers,this.add(o);let l=new bn(ea,ta,e,n);l.layers=this.layers,this.add(l);let c=new bn(ea,ta,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Lc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jd="\\[\\]\\.:\\/",Ty=new RegExp("["+jd+"]","g"),Zd="[^"+jd+"]",Ry="[^"+jd.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",Zd),Iy=/(WCOD+)?/.source.replace("WCOD",Ry),Py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zd),Ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zd),Dy=new RegExp("^"+Cy+Iy+Py+Ly+"$"),Ny=["material","materials","bones","map"],$l=["__proto__","constructor","prototype"],gd=class{constructor(e,n,i){let r=i||It.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},It=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ty,"")}static parseTrackName(e){let n=Dy.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ny.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if($l.includes(i)||$l.includes(n.objectIndex)||$l.includes(r)||$l.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=gd;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mA=new Float32Array(1);var _d=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};function Jd(t,e,n,i){let r=Fy(i);switch(n){case Bd:return t*e;case zd:return t*e/r.components*r.byteLength;case Oc:return t*e/r.components*r.byteLength;case Br:return t*e*2/r.components*r.byteLength;case Bc:return t*e*2/r.components*r.byteLength;case kd:return t*e*3/r.components*r.byteLength;case _i:return t*e*4/r.components*r.byteLength;case kc:return t*e*4/r.components*r.byteLength;case Fo:case Uo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Bo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Hc:return Math.max(t,16)*Math.max(e,8)/4;case zc:case Vc:return Math.max(t,8)*Math.max(e,8)/2;case Wc:case Xc:case qc:case Yc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $c:case ko:case Kc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hh:case uh:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case fh:case ph:return Math.ceil(t/4)*Math.ceil(e/4)*8;case zo:case mh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Fy(t){switch(t){case Xn:case Nd:return{byteLength:1,components:1};case xa:case Fd:case gi:return{byteLength:2,components:1};case Fc:case Uc:return{byteLength:2,components:4};case mi:case Nc:case Zn:return{byteLength:4,components:1};case Ud:case Od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rg(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Oy(t){let e=new WeakMap;function n(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=t.HALF_FLOAT;else if(h instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=t.SHORT;else if(h instanceof Uint32Array)m=t.UNSIGNED_INT;else if(h instanceof Int32Array)m=t.INT;else if(h instanceof Int8Array)m=t.BYTE;else if(h instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(r);let f=0;for(let m=1;m<u.length;m++){let y=u[f],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];t.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var By=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ky=`#ifdef USE_ALPHAHASH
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
#endif`,zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wy=`#ifdef USE_AOMAP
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
#endif`,Xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$y=`#ifdef USE_BATCHING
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
#endif`,qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Jy=`#ifdef USE_BUMPMAP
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o2=`#define PI 3.141592653589793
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
} // validated`,l2=`vec3 transformedNormal = objectNormal;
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
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f2="gl_FragColor = linearToOutputTexel( gl_FragColor );",p2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E2=`#ifdef USE_GRADIENTMAP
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
}`,w2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C2=`#ifdef USE_ANISOTROPY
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
#endif`,I2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N2=`PhysicalMaterial material;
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
#endif`,F2=`uniform sampler2D dfgLUT;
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
}`,U2=`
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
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
#endif`,B2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q2=`#if defined( USE_POINTS_UV )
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
#endif`,Y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z2=`#if defined( USE_MORPHCOLORS )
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
#endif`,J2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`#ifdef USE_MORPHTARGETS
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
#endif`,eS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aS=`#ifdef USE_NORMALMAP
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
#endif`,oS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_S=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MS=`float getShadowMask() {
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
}`,bS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ES=`#ifdef USE_SKINNING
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
#endif`,wS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AS=`#ifdef USE_SKINNING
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
#endif`,TS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PS=`#ifdef USE_TRANSMISSION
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
#endif`,LS=`#ifdef USE_TRANSMISSION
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
#endif`,DS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,US=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,OS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BS=`uniform sampler2D t2D;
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform float backgroundBlurriness;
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`#include <common>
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
}`,WS=`#if DEPTH_PACKING == 3200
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
}`,XS=`#define DISTANCE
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
}`,$S=`#define DISTANCE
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KS=`uniform float scale;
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
}`,jS=`uniform vec3 diffuse;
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
}`,ZS=`#include <common>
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
}`,JS=`uniform vec3 diffuse;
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
}`,QS=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,tM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,rM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,hM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:By,alphahash_pars_fragment:ky,alphamap_fragment:zy,alphamap_pars_fragment:Gy,alphatest_fragment:Vy,alphatest_pars_fragment:Hy,aomap_fragment:Wy,aomap_pars_fragment:Xy,batching_pars_vertex:$y,batching_vertex:qy,begin_vertex:Yy,beginnormal_vertex:Ky,bsdfs:jy,iridescence_fragment:Zy,bumpmap_pars_fragment:Jy,clipping_planes_fragment:Qy,clipping_planes_pars_fragment:e2,clipping_planes_pars_vertex:t2,clipping_planes_vertex:n2,color_fragment:i2,color_pars_fragment:r2,color_pars_vertex:s2,color_vertex:a2,common:o2,defaultnormal_vertex:l2,displacementmap_pars_vertex:c2,displacementmap_vertex:h2,emissivemap_fragment:u2,emissivemap_pars_fragment:d2,colorspace_fragment:f2,colorspace_pars_fragment:p2,envmap_fragment:m2,envmap_common_pars_fragment:g2,envmap_pars_fragment:_2,envmap_pars_vertex:v2,envmap_physical_pars_fragment:C2,envmap_vertex:x2,fog_vertex:y2,fog_pars_vertex:S2,fog_fragment:M2,fog_pars_fragment:b2,gradientmap_pars_fragment:E2,lightmap_pars_fragment:w2,lights_lambert_fragment:A2,lights_lambert_pars_fragment:T2,lights_pars_begin:R2,lights_toon_fragment:I2,lights_toon_pars_fragment:P2,lights_phong_fragment:L2,lights_phong_pars_fragment:D2,lights_physical_fragment:N2,lights_physical_pars_fragment:F2,lights_fragment_begin:U2,lights_fragment_maps:O2,lights_fragment_end:B2,lightprobes_pars_fragment:k2,logdepthbuf_fragment:z2,logdepthbuf_pars_fragment:G2,logdepthbuf_pars_vertex:V2,logdepthbuf_vertex:H2,map_fragment:W2,map_pars_fragment:X2,map_particle_fragment:$2,map_particle_pars_fragment:q2,metalnessmap_fragment:Y2,metalnessmap_pars_fragment:K2,morphinstance_vertex:j2,morphcolor_vertex:Z2,morphnormal_vertex:J2,morphtarget_pars_vertex:Q2,morphtarget_vertex:eS,normal_fragment_begin:tS,normal_fragment_maps:nS,normal_pars_fragment:iS,normal_pars_vertex:rS,normal_vertex:sS,normalmap_pars_fragment:aS,clearcoat_normal_fragment_begin:oS,clearcoat_normal_fragment_maps:lS,clearcoat_pars_fragment:cS,iridescence_pars_fragment:hS,opaque_fragment:uS,packing:dS,premultiplied_alpha_fragment:fS,project_vertex:pS,dithering_fragment:mS,dithering_pars_fragment:gS,roughnessmap_fragment:_S,roughnessmap_pars_fragment:vS,shadowmap_pars_fragment:xS,shadowmap_pars_vertex:yS,shadowmap_vertex:SS,shadowmask_pars_fragment:MS,skinbase_vertex:bS,skinning_pars_vertex:ES,skinning_vertex:wS,skinnormal_vertex:AS,specularmap_fragment:TS,specularmap_pars_fragment:RS,tonemapping_fragment:CS,tonemapping_pars_fragment:IS,transmission_fragment:PS,transmission_pars_fragment:LS,uv_pars_fragment:DS,uv_pars_vertex:NS,uv_vertex:FS,worldpos_vertex:US,background_vert:OS,background_frag:BS,backgroundCube_vert:kS,backgroundCube_frag:zS,cube_vert:GS,cube_frag:VS,depth_vert:HS,depth_frag:WS,distance_vert:XS,distance_frag:$S,equirect_vert:qS,equirect_frag:YS,linedashed_vert:KS,linedashed_frag:jS,meshbasic_vert:ZS,meshbasic_frag:JS,meshlambert_vert:QS,meshlambert_frag:eM,meshmatcap_vert:tM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:rM,meshphong_vert:sM,meshphong_frag:aM,meshphysical_vert:oM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:hM,points_vert:uM,points_frag:dM,shadow_vert:fM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},Ho=class extends Gn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _o(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lr(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ds});s.uniforms.tEquirect.value=n;let a=new vn(r,s),o=n.minFilter;return n.minFilter===ps&&(n.minFilter=hn),new ga(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},xh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new ga(1,10,null),this._boxMesh=new vn(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===lr||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(t,e,n){return new Ho(t,{minFilter:ps,generateMipmaps:e,type:gi,colorSpace:ls,depthBuffer:n})}function Ma(t,e,n){return new En({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:wn,blending:ds,depthTest:!1,depthWrite:!1})}function O0(t){return Ma(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(t){return Ma(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _M=256,k0=256,vM=512,tf=class{constructor(e){this._cubeMapGenerator=new xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(gh(6/s),16),_M),o=Math.min(2*a,k0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=yh(a,!1,!1),i.texture.minFilter=hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xM());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===lr||e.mapping===Or?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(gh(r),k0),vM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xM(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Bi={basic:{uniforms:xn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:xn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:xn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:xn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:xn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new gt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:xn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:xn([Se.points,Se.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:xn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:xn([Se.common,Se.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:xn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:xn([Se.sprite,Se.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:xn([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:xn([Se.lights,Se.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Bi.physical={uniforms:xn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var _h={r:0,b:0,g:0},yM=new Tt,sg=new je;sg.set(-1,0,0,0,1,0,0,0,1);function SM(t,e,n,i,r,s){let a=new gt(0),o=r===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let p=S.mapping;(p===lr||p===Or||p===Do||p===No)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=e.get(S)}return S}function g(T){let S=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let M=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new tf(t)),p.renderTarget=m.fromTexture(S,M,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function _(T){let S=!1,p=y(T);p===null?A(a,o):p&&p.isColor&&(A(p,1),S=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function w(T,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new vn(new Lr(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:gs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sg),c.material.toneMapped=ut.getTransfer(p.colorSpace)!==Mt,(h!==p||d!==p.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new vn(new or(2,2),new En({name:"BackgroundMaterial",uniforms:gs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(p.colorSpace)!==Mt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,S){T.getRGB(_h,Kd(t)),n.buffers.color.setClear(_h.r,_h.g,_h.b,S,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:_,addToRenderList:w,dispose:b}}function MM(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(N,H,L,z,G){let K=!1,k=d(N,z,L,H);s!==k&&(s=k,c(s.object)),K=f(N,z,L,G),K&&m(N,z,L,G),G!==null&&e.update(G,t.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(N,H,L,z),G!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function h(N){return t.deleteVertexArray(N)}function d(N,H,L,z){let G=z.wireframe===!0,K=i[H.id];K===void 0&&(K={},i[H.id]=K);let k=N.isInstancedMesh===!0?N.id:0,J=K[k];J===void 0&&(J={},K[k]=J);let W=J[L.id];W===void 0&&(W={},J[L.id]=W);let Q=W[G];return Q===void 0&&(Q=u(l()),W[G]=Q),Q}function u(N){let H=[],L=[],z=[];for(let G=0;G<n;G++)H[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:L,attributeDivisors:z,object:N,attributes:{},index:null}}function f(N,H,L,z){let G=s.attributes,K=H.attributes,k=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let he=G[W],Ee=K[W];if(Ee===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function m(N,H,L,z){let G={},K=H.attributes,k=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let he=K[W];he===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(he=N.instanceColor));let Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),G[W]=Ee,k++}s.attributes=G,s.attributesNum=k,s.index=z}function y(){let N=s.newAttributes;for(let H=0,L=N.length;H<L;H++)N[H]=0}function g(N){_(N,0)}function _(N,H){let L=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;L[N]=1,z[N]===0&&(t.enableVertexAttribArray(N),z[N]=1),G[N]!==H&&(t.vertexAttribDivisor(N,H),G[N]=H)}function w(){let N=s.newAttributes,H=s.enabledAttributes;for(let L=0,z=H.length;L<z;L++)H[L]!==N[L]&&(t.disableVertexAttribArray(L),H[L]=0)}function A(N,H,L,z,G,K,k){k===!0?t.vertexAttribIPointer(N,H,L,G,K):t.vertexAttribPointer(N,H,L,z,G,K)}function b(N,H,L,z){y();let G=z.attributes,K=L.getAttributes(),k=H.defaultAttributeValues;for(let J in K){let W=K[J];if(W.location>=0){let Q=G[J];if(Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let he=Q.normalized,Ee=Q.itemSize,Ze=e.get(Q);if(Ze===void 0)continue;let $=Ze.buffer,_e=Ze.type,Ae=Ze.bytesPerElement,ze=_e===t.INT||_e===t.UNSIGNED_INT||Q.gpuType===Nc;if(Q.isInterleavedBufferAttribute){let ve=Q.data,Ge=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Rt=Q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)_(W.location+Ve,ve.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)g(W.location+Ve);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Ve=0;Ve<W.locationSize;Ve++)A(W.location+Ve,Ee/W.locationSize,_e,he,Ge*Ae,(Rt+Ee/W.locationSize*Ve)*Ae,ze)}else{if(Q.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)_(W.location+ve,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<W.locationSize;ve++)g(W.location+ve);t.bindBuffer(t.ARRAY_BUFFER,$);for(let ve=0;ve<W.locationSize;ve++)A(W.location+ve,Ee/W.locationSize,_e,he,Ee*Ae,Ee/W.locationSize*ve*Ae,ze)}}else if(k!==void 0){let he=k[J];if(he!==void 0)switch(he.length){case 2:t.vertexAttrib2fv(W.location,he);break;case 3:t.vertexAttrib3fv(W.location,he);break;case 4:t.vertexAttrib4fv(W.location,he);break;default:t.vertexAttrib1fv(W.location,he)}}}}w()}function T(){D();for(let N in i){let H=i[N];for(let L in H){let z=H[L];for(let G in z){let K=z[G];for(let k in K)h(K[k].object),delete K[k];delete z[G]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let H=i[N.id];for(let L in H){let z=H[L];for(let G in z){let K=z[G];for(let k in K)h(K[k].object),delete K[k];delete z[G]}}delete i[N.id]}function p(N){for(let H in i){let L=i[H];for(let z in L){let G=L[z];if(G[N.id]===void 0)continue;let K=G[N.id];for(let k in K)h(K[k].object),delete K[k];delete G[N.id]}}}function M(N){for(let H in i){let L=i[H],z=N.isInstancedMesh===!0?N.id:0,G=L[z];if(G!==void 0){for(let K in G){let k=G[K];for(let J in k)h(k[J].object),delete k[J];delete G[K]}delete L[z],Object.keys(L).length===0&&delete i[H]}}}function D(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function bM(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function EM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==_i&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Xn&&p!==Zn&&!M&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:b,maxSamples:T,samples:S}}function wM(t){let e=this,n=null,i=0,r=!1,s=!1,a=new pi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,_=t.get(d);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let w=s?0:i,A=w*4,b=_.clippingState||null;l.value=b,b=h(m,u,A,f);for(let T=0;T!==A;++T)b[T]=n[T];_.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let _=f+y*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,b=f;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(w,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var z0=256,AM=3,TM=20,ag=256,og=16,RM=3,CM=new F,IM=new gt,Sh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=CM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(IM));let g=new ga(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(z0,gh(e))}_fromTexture(e,n){e.mapping===lr||e.mapping===Or?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=yh(e,!1,!1),i=Math.log2(e)-AM;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PM(),this._integrationMaterial=LM());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/og);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-RM)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(ag*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=DM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function PM(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ag}u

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
	`)}function LM(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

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
	`)}function DM(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TM}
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
	`)}function NM(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Do||f===No)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Ho(m.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Do||f===No,y=f===lr||f===Or;if(m||y){let g=n.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new Sh(t)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let w=u.image;return m&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new Sh(t)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Do?u.mapping=lr:f===No&&(u.mapping=Or),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=n.get(f);m!==void 0&&(n.delete(f),m.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function FM(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ii("WebGLRenderer: "+i+" extension not supported."),r}}}function UM(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],t.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let w=y!==null?y.count:g.count-1,A=g.count>=65535?go:mo,b=new A(Math.ceil(w/3)*6,1),T=b.array;if(y!==null){let p=y.array;_=y.version;for(let M=0,D=0;M<w;M+=3){let C=p[M+0],N=p[M+1],H=p[M+2];T[D++]=C,T[D++]=N,T[D++]=N,T[D++]=H,T[D++]=H,T[D++]=C}}else{_=g.version;for(let p=0,M=0;p<w;p+=3){let D=p+0,C=p+1,N=p+2;T[M++]=D,T[M++]=C,T[M++]=C,T[M++]=N,T[M++]=N,T[M++]=D}}b.version=_;let S=s.get(m);S&&e.remove(S),s.set(m,b)}function u(m){let y=s.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in r){let y=r[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function OM(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,s,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function BM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function kM(t,e,n){let i=new WeakMap,r=new Pt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*T*4*d),p=new ho(S,b,T,d);p.type=Zn,p.needsUpdate=!0;let M=A*4;for(let C=0;C<d;C++){let N=g[C],H=_[C],L=w[C],z=b*T*4*C;for(let G=0;G<N.count;G++){let K=G*M;f===!0&&(r.fromBufferAttribute(N,G),S[z+K+0]=r.x,S[z+K+1]=r.y,S[z+K+2]=r.z,S[z+K+3]=0),m===!0&&(r.fromBufferAttribute(H,G),S[z+K+4]=r.x,S[z+K+5]=r.y,S[z+K+6]=r.z,S[z+K+7]=0),y===!0&&(r.fromBufferAttribute(L,G),S[z+K+8]=r.x,S[z+K+9]=r.y,S[z+K+10]=r.z,S[z+K+11]=L.itemSize===4?r.w:1)}}u={count:d,texture:p,size:new ge(b,T)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function zM(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var GM={[wd]:"LINEAR_TONE_MAPPING",[Ad]:"REINHARD_TONE_MAPPING",[Td]:"CINEON_TONE_MAPPING",[Rd]:"ACES_FILMIC_TONE_MAPPING",[Id]:"AGX_TONE_MAPPING",[Pd]:"NEUTRAL_TONE_MAPPING",[Cd]:"CUSTOM_TONE_MAPPING"};function VM(t,e,n,i,r,s){let a=new Gn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new sr;h.setAttribute("position",new Pn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pn([0,2,0,0,2,0],2));let d=new vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vn(h,d),f=new Pc(-1,1,1,-1,0,1),m=null,y=null,g=!1,_,w=null,A=[],b=!1,T=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let M=0;M<A.length;M++){let D=A[M];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){A=S,b=A.length>0&&A[0].isRenderPass===!0;let p=a.width,M=a.height;A.length>0&&o===null&&(o=new Gn(p,M,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(p,M,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&A.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ar(p,M),s===!0&&(c.format=Ui,c.type=ms)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<A.length;C++){let N=A[C];N.setSize&&N.setSize(p,M),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===Fi&&A.length===0)return!1;if(w=p,p!==null){let M=p.width,D=p.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return b===!1&&S.setRenderTarget(a),_=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=_,g=!0;let p=performance.now(),M=(p-T)/1e3;T=p;let D=a,C=o;for(let N=0;N<A.length;N++){let H=A[N];H.enabled!==!1&&(H.render(S,C,D,M),H.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,d.defines={},ut.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");let N=GM[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(w),S.render(u,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lg=new _n,cg=new ar(1,1),hg=new vo(1),ug=new ho,dg=new lc,fg=new _o,G0=[],V0=[],H0=new Float32Array(16),W0=new Float32Array(9),X0=new Float32Array(4);function ba(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=G0[r];if(s===void 0&&(s=new Float32Array(r),G0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function rn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function bh(t,e){let n=V0[e];n===void 0&&(n=new Int32Array(e),V0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function HM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function WM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2fv(this.addr,e),sn(n,e)}}function XM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(rn(n,e))return;t.uniform3fv(this.addr,e),sn(n,e)}}function $M(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4fv(this.addr,e),sn(n,e)}}function qM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;X0.set(i),t.uniformMatrix2fv(this.addr,!1,X0),sn(n,i)}}function YM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;W0.set(i),t.uniformMatrix3fv(this.addr,!1,W0),sn(n,i)}}function KM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;H0.set(i),t.uniformMatrix4fv(this.addr,!1,H0),sn(n,i)}}function jM(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function ZM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2iv(this.addr,e),sn(n,e)}}function JM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3iv(this.addr,e),sn(n,e)}}function QM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4iv(this.addr,e),sn(n,e)}}function e3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function t3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2uiv(this.addr,e),sn(n,e)}}function n3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3uiv(this.addr,e),sn(n,e)}}function i3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4uiv(this.addr,e),sn(n,e)}}function Eh(t){return t.version===0&&(t.compareFunction=Wd,t.needsUpdate=!0),t}function r3(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Eh(cg):s=lg,n.setTexture2D(e||s,r)}function s3(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||dg,r)}function a3(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Eh(hg):s=fg,n.setTextureCube(e||s,r)}function o3(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ug,r)}function l3(t){switch(t){case 5126:return HM;case 35664:return WM;case 35665:return XM;case 35666:return $M;case 35674:return qM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return jM;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return r3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return o3}}function c3(t,e){t.uniform1fv(this.addr,e)}function h3(t,e){let n=ba(e,this.size,2);t.uniform2fv(this.addr,n)}function u3(t,e){let n=ba(e,this.size,3);t.uniform3fv(this.addr,n)}function d3(t,e){let n=ba(e,this.size,4);t.uniform4fv(this.addr,n)}function f3(t,e){let n=ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function p3(t,e){let n=ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function m3(t,e){let n=ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function g3(t,e){t.uniform1iv(this.addr,e)}function _3(t,e){t.uniform2iv(this.addr,e)}function v3(t,e){t.uniform3iv(this.addr,e)}function x3(t,e){t.uniform4iv(this.addr,e)}function y3(t,e){t.uniform1uiv(this.addr,e)}function S3(t,e){t.uniform2uiv(this.addr,e)}function M3(t,e){t.uniform3uiv(this.addr,e)}function b3(t,e){t.uniform4uiv(this.addr,e)}function E3(t,e,n){let i=this.cache,r=e.length,s=bh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Eh(cg):a=lg;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function w3(t,e,n){let i=this.cache,r=e.length,s=bh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||dg,s[a])}function A3(t,e,n){let i=this.cache,r=e.length,s=bh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Eh(hg):a=fg;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function T3(t,e,n){let i=this.cache,r=e.length,s=bh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||ug,s[a])}function R3(t){switch(t){case 5126:return c3;case 35664:return h3;case 35665:return u3;case 35666:return d3;case 35674:return f3;case 35675:return p3;case 35676:return m3;case 5124:case 35670:return g3;case 35667:case 35671:return _3;case 35668:case 35672:return v3;case 35669:case 35673:return x3;case 5125:return y3;case 36294:return S3;case 36295:return M3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return E3;case 35679:case 36299:case 36307:return w3;case 35680:case 36300:case 36308:case 36293:return A3;case 36289:case 36303:case 36311:case 36292:return T3}}var nf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=l3(n.type)}},rf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=R3(n.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function $0(t,e){t.seq.push(e),t.map[e.id]=e}function C3(t,e,n){let i=t.name,r=i.length;for(Qd.lastIndex=0;;){let s=Qd.exec(i),a=Qd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$0(n,c===void 0?new nf(o,t,e):new rf(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new sf(o),$0(n,d)),n=d}}}var Sa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);C3(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function q0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var I3=37297,P3=0;function L3(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Y0=new je;function D3(t){ut._getMatrix(Y0,ut.workingColorSpace,t);let e=`mat3( ${Y0.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case lo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function K0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+L3(t.getShaderSource(e),o)}else return s}function N3(t,e){let n=D3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F3={[wd]:"Linear",[Ad]:"Reinhard",[Td]:"Cineon",[Rd]:"ACESFilmic",[Id]:"AgX",[Pd]:"Neutral",[Cd]:"Custom"};function U3(t,e){let n=F3[e];return n===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vh=new F;function O3(){ut.getLuminanceCoefficients(vh);let t=vh.x.toFixed(4),e=vh.y.toFixed(4),n=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function k3(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function z3(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Vo(t){return t!==""}function j0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G3=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(t){return t.replace(G3,V3)}function V3(t,e){let n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return af(n)}var H3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(t){return t.replace(H3,W3)}function W3(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Q0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var X3={[Lo]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function $3(t){return X3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q3={[Or]:"ENVMAP_MODE_REFRACTION"};function Y3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":q3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K3={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[f0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function j3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":K3[t.combine]||"ENVMAP_BLENDING_NONE"}function Z3(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=$3(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y3(n),d=j3(n),u=B3(n),f=k3(s),m=r.createProgram(),y,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Vo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(y=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Fi?"#define TONE_MAPPING":"",n.toneMapping!==Fi?nt.tonemapping_pars_fragment:"",n.toneMapping!==Fi?U3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,N3("linearToOutputTexel",n.outputColorSpace),O3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vo).join(`
`)),a=af(a),a=j0(a,n),a=Z0(a,n),o=af(o),o=j0(o,n),o=Z0(o,n),a=J0(a),o=J0(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+y+a,A=_+g+o,b=q0(r,r.VERTEX_SHADER,w),T=q0(r,r.FRAGMENT_SHADER,A);r.attachShader(m,b),r.attachShader(m,T),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(C){if(t.debug.checkShaderErrors){let N=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(T)||"",z=N.trim(),G=H.trim(),K=L.trim(),k=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,b,T);else{let W=K0(r,b,"vertex"),Q=K0(r,T,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?qe("WebGLProgram: Program Info Log:",z):(G===""||K==="")&&(J=!1);J&&(C.diagnostics={runnable:k,programLog:z,vertexShader:{log:G,prefix:y},fragmentShader:{log:K,prefix:g}})}r.deleteShader(b),r.deleteShader(T),p=new Sa(r,m),M=z3(r,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,I3)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=P3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var J3=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new lf(e),n.set(e,i)),i}},lf=class{constructor(e){this.id=J3++,this.code=e,this.usedTimes=0}};function Q3(t){return t===Br||t===ko||t===zo}function eb(t,e,n,i,r,s){let a=new uo,o=new of,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,M,D,C,N,H){let L=C.fog,z=N.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||G,K),J=u[p.type],W=i.precision;p.precision!==null&&(W=i.getMaxPrecision(p.precision),W!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=Q!==void 0?Q.length:0,Ee=0;z.morphAttributes.position!==void 0&&(Ee=1),z.morphAttributes.normal!==void 0&&(Ee=2),z.morphAttributes.color!==void 0&&(Ee=3);let Ze,$,_e,Ae;if(J){let ye=Bi[J];Ze=ye.vertexShader,$=ye.fragmentShader}else{Ze=p.vertexShader,$=p.fragmentShader;let ye=o.getVertexShaderStage(p),tt=o.getFragmentShaderStage(p);o.update(p,ye,tt),_e=ye.id,Ae=tt.id}let ze=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),Ge=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,Ve=!!p.map,it=!!p.matcap,ft=!!k,Z=ft&&k.isPMREMTexture===!0,le=!!p.aoMap,re=!!p.lightMap,we=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,Qe=!!p.displacementMap,Fe=!!p.emissiveMap,st=!!p.metalnessMap,ct=!!p.roughnessMap,vt=p.anisotropy>0,P=p.clearcoat>0,Kt=p.diffuseRoughness>0,at=p.dispersion>0,Et=p.retroreflectivity>0,ae=p.iridescence>0,kt=p.sheen>0,He=p.transmission>0,Ke=vt&&!!p.anisotropyMap,E=P&&!!p.clearcoatMap,v=P&&!!p.clearcoatNormalMap,U=P&&!!p.clearcoatRoughnessMap,ee=Kt&&!!p.diffuseRoughnessMap,j=ae&&!!p.iridescenceMap,oe=ae&&!!p.iridescenceThicknessMap,ue=kt&&!!p.sheenColorMap,q=kt&&!!p.sheenRoughnessMap,Y=!!p.specularMap,ce=!!p.specularColorMap,Te=!!p.specularIntensityMap,R=He&&!!p.transmissionMap,X=He&&!!p.thicknessMap,te=!!p.gradientMap,ie=!!p.alphaMap,me=p.alphaTest>0,xe=!!p.alphaHash,$e=!!p.extensions,ne=Fi;p.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ne=t.toneMapping);let et=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,De={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Ze,fragmentShader:$,defines:p.defines,customVertexShaderID:_e,customFragmentShaderID:Ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&N.instanceColor!==null,instancingMorph:Ge&&N.morphTexture!==null,outputColorSpace:ze===null?t.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ve,matcap:it,envMap:ft,envMapMode:ft&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?et.length-1:null,envMapSize:Z?et[0].width:null,aoMap:le,lightMap:re,bumpMap:we,normalMap:pe,displacementMap:Qe,emissiveMap:Fe,normalMapObjectSpace:pe&&p.normalMapType===_0,normalMapTangentSpace:pe&&p.normalMapType===Gd,packedNormalMap:pe&&p.normalMapType===Gd&&Q3(p.normalMap.format),metalnessMap:st,roughnessMap:ct,anisotropy:vt,anisotropyMap:Ke,clearcoat:P,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:Kt,diffuseRoughnessMap:ee,dispersion:at,retroreflection:Et,iridescence:ae,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:kt,sheenColorMap:ue,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ce,specularIntensityMap:Te,transmission:He,transmissionMap:R,thicknessMap:X,gradientMap:te,opaque:p.transparent===!1&&p.blending===va&&p.alphaToCoverage===!1,alphaMap:ie,alphaTest:me,alphaHash:xe,combine:p.combine,mapUv:Ve&&f(p.map.channel),aoMapUv:le&&f(p.aoMap.channel),lightMapUv:re&&f(p.lightMap.channel),bumpMapUv:we&&f(p.bumpMap.channel),normalMapUv:pe&&f(p.normalMap.channel),displacementMapUv:Qe&&f(p.displacementMap.channel),emissiveMapUv:Fe&&f(p.emissiveMap.channel),metalnessMapUv:st&&f(p.metalnessMap.channel),roughnessMapUv:ct&&f(p.roughnessMap.channel),anisotropyMapUv:Ke&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:ce&&f(p.specularColorMap.channel),specularIntensityMapUv:Te&&f(p.specularIntensityMap.channel),transmissionMapUv:R&&f(p.transmissionMap.channel),thicknessMapUv:X&&f(p.thicknessMap.channel),alphaMapUv:ie&&f(p.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||vt),vertexNormals:!!z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ve||ie),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||z.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ve&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===Mt,decodeVideoTextureEmissive:Fe&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===Mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Wn,flipSided:p.side===wn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(M,p),_(M,p)),M.push(p.customProgramCacheKey),M.join()}function g(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function _(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let M=u[p.type],D;if(M){let C=Bi[M];D=N0.clone(C.uniforms)}else D=p.uniforms;return D}function A(p,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Z3(t,M,p,r),c.push(D),h.set(M,D)),D}function b(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:w,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function tb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function nb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function eg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function tg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,g,_){let w=t[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:_},t[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=m,w.materialVariant=a(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=g,w.group=_),e++,w}function l(u,f,m,y,g,_,w){w.reversedDepth===!0&&(g=-g);let A=o(u,f,m,y,g,_);m.transmission>0?i.push(A):m.transparent===!0?r.push(A):n.push(A)}function c(u,f,m,y,g,_){let w=o(u,f,m,y,g,_);m.transmission>0?i.unshift(w):m.transparent===!0?r.unshift(w):n.unshift(w)}function h(u,f){n.length>1&&n.sort(u||nb),i.length>1&&i.sort(f||eg),r.length>1&&r.sort(f||eg)}function d(){for(let u=e,f=t.length;u<f;u++){let m=t[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function ib(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new tg,t.set(i,[a])):r>=s.length?(a=new tg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function rb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new gt};break;case"SpotLight":n={position:new F,direction:new F,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function sb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var ab=0;function ob(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lb(t){let e=new rb,n=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Tt,a=new Tt;function o(c){let h=0,d=0,u=0,f=0,m=0,y=0,g=0,_=0,w=0,A=0,b=0,T=0,S=0,p=0,M=0,D=0;c.sort(ob);for(let N=0,H=c.length;N<H;N++){let L=c[N],z=L.color,G=L.intensity,K=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Br?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*G,d+=z.g*G,u+=z.b*G;else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=k;let he=W.getViewportCount();for(let Ee=0;Ee<he;Ee++)i.sunShadowMatrix[y+Ee]=W.getMatrix(Ee),i.sunShadowCascade[y+Ee]=W._cascadeData[Ee];y+=he,m++}i.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=J,g++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(z).multiplyScalar(G),J.distance=K,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[w]=J;let W=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[w]=W.matrix,L.castShadow){let Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[w]=Q,i.spotShadowMap[w]=k,p++}w++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(z).multiplyScalar(G),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=J,A++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[_]=Q,i.pointShadowMap[_]=k,i.pointShadowMatrix[_]=L.shadow.matrix,S++}i.point[_]=J,_++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(G),J.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[b]=J,b++}}A>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==w||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==p||C.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=g,i.spot.length=w,i.rectArea.length=A,i.point.length=_,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=g,C.pointLength=_,C.spotLength=w,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=p,C.numSpotMaps=M,i.version=ab++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,g=0,_=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let b=c[w];if(b.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(_),u++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),a.identity(),s.copy(b.matrixWorld),s.premultiply(_),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:i}}function ng(t){let e=new lb(t),n=[],i=[],r=[];function s(d){h.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cb(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ng(t),e.set(r,[o])):s>=a.length?(o=new ng(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,db=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],fb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ig=new Tt,Go=new F,ef=new F;function pb(t,e,n){let i=new hs,r=new ge,s=new ge,a=new Pt,o=new xc,l=new yc,c={},h=n.maxTextureSize,d={[Ur]:wn,[wn]:Ur,[Wn]:Wn},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new sr;m.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vn(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let _=this.type;this.render=function(S,p,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ym&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let D=t.getRenderTarget(),C=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),H=t.state;H.setBlending(ds),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let L=_!==this.type;L&&p.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=S.length;z<G;z++){let K=S[z],k=K.shadow;if(k===void 0){qe("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let J=k.getFrameExtents();r.multiply(J),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,k.mapSize.y=s.y));let W=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_a){if(K.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Gn(r.x,r.y,{format:Br,type:gi,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new ar(r.x,r.y,Zn),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=Li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot}else K.isPointLight?(k.map=new Ho(r.x),k.map.depthTexture=new vo(r.x,mi)):(k.map=new Gn(r.x,r.y),k.map.depthTexture=new ar(r.x,r.y,mi)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=Li,this.type===Lo?(k.map.depthTexture.compareFunction=W?Hd:Vd,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,M);let he=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Ee=0;Ee<Q;Ee++){let Ze=k.getCamera(Ee);if(K.isPointLight){let $=k.camera,_e=k.matrix,Ae=K.distance||$.far;Ae!==$.far&&($.far=Ae,$.updateProjectionMatrix()),Go.setFromMatrixPosition(K.matrixWorld),$.position.copy(Go),ef.copy($.position),ef.add(db[Ee]),$.up.copy(fb[Ee]),$.lookAt(ef),$.updateMatrixWorld(),_e.makeTranslation(-Go.x,-Go.y,-Go.z),ig.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ig,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,Ee),t.clear();else{Ee===0&&(t.setRenderTarget(k.map),t.clear());let $=k.getViewport(Ee);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),H.viewport(a)}i=k.getFrustum(Ee),b(p,M,Ze,K,he,this.type)}k.isPointLightShadow!==!0&&this.type===_a&&w(k,M),k.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(D,C,N)};function w(S,p){let M=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(r.x,r.y,{format:Br,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(p,null,M,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(p,null,M,f,y,null)}function A(S,p,M,D){let C=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?l:o,t.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=C.uuid,L=p.uuid,z=c[H];z===void 0&&(z={},c[H]=z);let G=z[L];G===void 0&&(G=C.clone(),z[L]=G,p.addEventListener("dispose",T)),C=G}if(C.visible=p.visible,C.wireframe=p.wireframe,D===_a?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=t.properties.get(C);H.light=M}return C}function b(S,p,M,D,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===_a)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let z=e.update(S),G=S.material;if(Array.isArray(G)){let K=z.groups;for(let k=0,J=K.length;k<J;k++){let W=K[k],Q=G[W.materialIndex];if(Q&&Q.visible){let he=A(S,Q,D,N);S.onBeforeShadow(t,S,p,M,z,he,W),t.renderBufferDirect(M,null,z,he,S,W),S.onAfterShadow(t,S,p,M,z,he,W)}}}else if(G.visible){let K=A(S,G,D,N);S.onBeforeShadow(t,S,p,M,z,K,null),t.renderBufferDirect(M,null,z,K,S,null),S.onAfterShadow(t,S,p,M,z,K,null)}}let L=S.children;for(let z=0,G=L.length;z<G;z++)b(L[z],p,M,D,C,N)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let D=c[M],C=S.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function mb(t,e){function n(){let R=!1,X=new Pt,te=null,ie=new Pt(0,0,0,0);return{setMask:function(me){te!==me&&!R&&(t.colorMask(me,me,me,me),te=me)},setLocked:function(me){R=me},setClear:function(me,xe,$e,ne,et){et===!0&&(me*=ne,xe*=ne,$e*=ne),X.set(me,xe,$e,ne),ie.equals(X)===!1&&(t.clearColor(me,xe,$e,ne),ie.copy(X))},reset:function(){R=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let R=!1,X=!1,te=null,ie=null,me=null;return{setReversed:function(xe){if(X!==xe){let $e=e.get("EXT_clip_control");xe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),X=xe;let ne=me;me=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(xe){xe?ve(t.DEPTH_TEST):Ge(t.DEPTH_TEST)},setMask:function(xe){te!==xe&&!R&&(t.depthMask(xe),te=xe)},setFunc:function(xe){if(X&&(xe=R0[xe]),ie!==xe){switch(xe){case jl:t.depthFunc(t.NEVER);break;case Zl:t.depthFunc(t.ALWAYS);break;case Jl:t.depthFunc(t.LESS);break;case ia:t.depthFunc(t.LEQUAL);break;case Ql:t.depthFunc(t.EQUAL);break;case ec:t.depthFunc(t.GEQUAL);break;case tc:t.depthFunc(t.GREATER);break;case nc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ie=xe}},setLocked:function(xe){R=xe},setClear:function(xe){me!==xe&&(me=xe,X&&(xe=1-xe),t.clearDepth(xe))},reset:function(){R=!1,te=null,ie=null,me=null,X=!1}}}function r(){let R=!1,X=null,te=null,ie=null,me=null,xe=null,$e=null,ne=null,et=null;return{setTest:function(De){R||(De?ve(t.STENCIL_TEST):Ge(t.STENCIL_TEST))},setMask:function(De){X!==De&&!R&&(t.stencilMask(De),X=De)},setFunc:function(De,ye,tt){(te!==De||ie!==ye||me!==tt)&&(t.stencilFunc(De,ye,tt),te=De,ie=ye,me=tt)},setOp:function(De,ye,tt){(xe!==De||$e!==ye||ne!==tt)&&(t.stencilOp(De,ye,tt),xe=De,$e=ye,ne=tt)},setLocked:function(De){R=De},setClear:function(De){et!==De&&(t.clearStencil(De),et=De)},reset:function(){R=!1,X=null,te=null,ie=null,me=null,xe=null,$e=null,ne=null,et=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,g=!1,_=null,w=null,A=null,b=null,T=null,S=null,p=null,M=new gt(0,0,0),D=0,C=!1,N=null,H=null,L=null,z=null,G=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let Q=null,he={},Ee=t.getParameter(t.SCISSOR_BOX),Ze=t.getParameter(t.VIEWPORT),$=new Pt().fromArray(Ee),_e=new Pt().fromArray(Ze);function Ae(R,X,te,ie){let me=new Uint8Array(4),xe=t.createTexture();t.bindTexture(R,xe),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let $e=0;$e<te;$e++)R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY?t.texImage3D(X,0,t.RGBA,1,1,ie,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(X+$e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return xe}let ze={};ze[t.TEXTURE_2D]=Ae(t.TEXTURE_2D,t.TEXTURE_2D,1),ze[t.TEXTURE_CUBE_MAP]=Ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[t.TEXTURE_2D_ARRAY]=Ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ze[t.TEXTURE_3D]=Ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(t.DEPTH_TEST),a.setFunc(ia),pe(!1),Qe(vd),ve(t.CULL_FACE),re(ds);function ve(R){h[R]!==!0&&(t.enable(R),h[R]=!0)}function Ge(R){h[R]!==!1&&(t.disable(R),h[R]=!1)}function Rt(R,X){return R===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===X&&u[t.READ_FRAMEBUFFER]===X?!1:(t.bindFramebuffer(t.FRAMEBUFFER,X),u[t.DRAW_FRAMEBUFFER]=X,u[t.READ_FRAMEBUFFER]=X,!0):u[R]===X?!1:(t.bindFramebuffer(R,X),u[R]=X,!0)}function Ve(R){return R===t.FRAMEBUFFER&&(R=t.DRAW_FRAMEBUFFER),u[R]||null}function it(R,X){let te=m,ie=!1;if(R){te=f.get(X),te===void 0&&(te=[],f.set(X,te));let me=R.textures;if(te.length!==me.length||te[0]!==t.COLOR_ATTACHMENT0){for(let xe=0,$e=me.length;xe<$e;xe++)te[xe]=t.COLOR_ATTACHMENT0+xe;te.length=me.length,ie=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,ie=!0);ie&&t.drawBuffers(te)}function ft(R){return y!==R?(t.useProgram(R),y=R,!0):!1}let Z={[fs]:t.FUNC_ADD,[jm]:t.FUNC_SUBTRACT,[Zm]:t.FUNC_REVERSE_SUBTRACT};Z[Jm]=t.MIN,Z[Qm]=t.MAX;let le={[e0]:t.ZERO,[t0]:t.ONE,[n0]:t.SRC_COLOR,[Md]:t.SRC_ALPHA,[l0]:t.SRC_ALPHA_SATURATE,[a0]:t.DST_COLOR,[r0]:t.DST_ALPHA,[i0]:t.ONE_MINUS_SRC_COLOR,[bd]:t.ONE_MINUS_SRC_ALPHA,[o0]:t.ONE_MINUS_DST_COLOR,[s0]:t.ONE_MINUS_DST_ALPHA,[c0]:t.CONSTANT_COLOR,[h0]:t.ONE_MINUS_CONSTANT_COLOR,[u0]:t.CONSTANT_ALPHA,[d0]:t.ONE_MINUS_CONSTANT_ALPHA};function re(R,X,te,ie,me,xe,$e,ne,et,De){if(R===ds){g===!0&&(Ge(t.BLEND),g=!1);return}if(g===!1&&(ve(t.BLEND),g=!0),R!==Km){if(R!==_||De!==C){if((w!==fs||T!==fs)&&(t.blendEquation(t.FUNC_ADD),w=fs,T=fs),De)switch(R){case va:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xd:t.blendFunc(t.ONE,t.ONE);break;case yd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xe("WebGLState: Invalid blending: ",R);break}else switch(R){case va:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case yd:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",R);break}A=null,b=null,S=null,p=null,M.set(0,0,0),D=0,_=R,C=De}return}me=me||X,xe=xe||te,$e=$e||ie,(X!==w||me!==T)&&(t.blendEquationSeparate(Z[X],Z[me]),w=X,T=me),(te!==A||ie!==b||xe!==S||$e!==p)&&(t.blendFuncSeparate(le[te],le[ie],le[xe],le[$e]),A=te,b=ie,S=xe,p=$e),(ne.equals(M)===!1||et!==D)&&(t.blendColor(ne.r,ne.g,ne.b,et),M.copy(ne),D=et),_=R,C=!1}function we(R,X){R.side===Wn?Ge(t.CULL_FACE):ve(t.CULL_FACE);let te=R.side===wn;X&&(te=!te),pe(te),R.blending===va&&R.transparent===!1?re(ds):re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let ie=R.stencilWrite;o.setTest(ie),ie&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),st(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):Ge(t.SAMPLE_ALPHA_TO_COVERAGE)}function pe(R){N!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),N=R)}function Qe(R){R!==$m?(ve(t.CULL_FACE),R!==H&&(R===vd?t.cullFace(t.BACK):R===qm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ge(t.CULL_FACE),H=R}function Fe(R){R!==L&&(k&&t.lineWidth(R),L=R)}function st(R,X,te){R?(ve(t.POLYGON_OFFSET_FILL),(z!==X||G!==te)&&(z=X,G=te,a.getReversed()&&(X=-X,te=-te),t.polygonOffset(X,te))):Ge(t.POLYGON_OFFSET_FILL)}function ct(R){R?ve(t.SCISSOR_TEST):Ge(t.SCISSOR_TEST)}function vt(R){R===void 0&&(R=t.TEXTURE0+K-1),Q!==R&&(t.activeTexture(R),Q=R)}function P(R,X,te){te===void 0&&(Q===null?te=t.TEXTURE0+K-1:te=Q);let ie=he[te];ie===void 0&&(ie={type:void 0,texture:void 0},he[te]=ie),(ie.type!==R||ie.texture!==X)&&(Q!==te&&(t.activeTexture(te),Q=te),t.bindTexture(R,X||ze[R]),ie.type=R,ie.texture=X)}function Kt(){let R=he[Q];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function at(){try{t.compressedTexImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Et(){try{t.compressedTexImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ae(){try{t.texSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function kt(){try{t.texSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function He(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Ke(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function E(){try{t.texStorage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function v(){try{t.texStorage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function U(){try{t.texImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ee(){try{t.texImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function j(R){return d[R]!==void 0?d[R]:t.getParameter(R)}function oe(R,X){d[R]!==X&&(t.pixelStorei(R,X),d[R]=X)}function ue(R){$.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function q(R){_e.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),_e.copy(R))}function Y(R,X){let te=c.get(X);te===void 0&&(te=new WeakMap,c.set(X,te));let ie=te.get(R);ie===void 0&&(ie=t.getUniformBlockIndex(X,R.name),t.uniformBlockBinding(X,ie,ie),te.set(R,ie))}function ce(R,X,te){let me=c.get(X).get(R);l[me]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,te),l[me]=te)}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,he={},u={},l={},f=new WeakMap,m=[],y=null,g=!1,_=null,w=null,A=null,b=null,T=null,S=null,p=null,M=new gt(0,0,0),D=0,C=!1,N=null,H=null,L=null,z=null,G=null,$.set(0,0,t.canvas.width,t.canvas.height),_e.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:Ge,bindFramebuffer:Rt,getBoundFramebuffer:Ve,drawBuffers:it,useProgram:ft,setBlending:re,setMaterial:we,setFlipSided:pe,setCullFace:Qe,setLineWidth:Fe,setPolygonOffset:st,setScissorTest:ct,activeTexture:vt,bindTexture:P,unbindTexture:Kt,compressedTexImage2D:at,compressedTexImage3D:Et,texImage2D:U,texImage3D:ee,pixelStorei:oe,getParameter:j,updateUBOMapping:Y,uniformBlockBinding:ce,texStorage2D:E,texStorage3D:v,texSubImage2D:ae,texSubImage3D:kt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ke,scissor:ue,viewport:q,reset:Te}}function gb(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,v){return g?new OffscreenCanvas(E,v):sa("canvas")}function w(E,v,U){let ee=1,j=Ke(E);if((j.width>U||j.height>U)&&(ee=U/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let oe=Math.floor(ee*j.width),ue=Math.floor(ee*j.height);u===void 0&&(u=_(oe,ue));let q=v?_(oe,ue):u;return q.width=oe,q.height=ue,q.getContext("2d").drawImage(E,0,0,oe,ue),qe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+ue+")."),q}else return"data"in E&&qe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function A(E){return E.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){t.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(E,v,U,ee,j,oe=!1){if(E!==null){if(t[E]!==void 0)return t[E];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===t.RED&&(U===t.FLOAT&&(q=t.R32F),U===t.HALF_FLOAT&&(q=t.R16F),U===t.UNSIGNED_BYTE&&(q=t.R8),U===t.UNSIGNED_SHORT&&ue&&(q=ue.R16_EXT),U===t.SHORT&&ue&&(q=ue.R16_SNORM_EXT)),v===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.R8UI),U===t.UNSIGNED_SHORT&&(q=t.R16UI),U===t.UNSIGNED_INT&&(q=t.R32UI),U===t.BYTE&&(q=t.R8I),U===t.SHORT&&(q=t.R16I),U===t.INT&&(q=t.R32I)),v===t.RG&&(U===t.FLOAT&&(q=t.RG32F),U===t.HALF_FLOAT&&(q=t.RG16F),U===t.UNSIGNED_BYTE&&(q=t.RG8),U===t.UNSIGNED_SHORT&&ue&&(q=ue.RG16_EXT),U===t.SHORT&&ue&&(q=ue.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RG8UI),U===t.UNSIGNED_SHORT&&(q=t.RG16UI),U===t.UNSIGNED_INT&&(q=t.RG32UI),U===t.BYTE&&(q=t.RG8I),U===t.SHORT&&(q=t.RG16I),U===t.INT&&(q=t.RG32I)),v===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RGB8UI),U===t.UNSIGNED_SHORT&&(q=t.RGB16UI),U===t.UNSIGNED_INT&&(q=t.RGB32UI),U===t.BYTE&&(q=t.RGB8I),U===t.SHORT&&(q=t.RGB16I),U===t.INT&&(q=t.RGB32I)),v===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),U===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),U===t.UNSIGNED_INT&&(q=t.RGBA32UI),U===t.BYTE&&(q=t.RGBA8I),U===t.SHORT&&(q=t.RGBA16I),U===t.INT&&(q=t.RGBA32I)),v===t.RGB&&(U===t.UNSIGNED_SHORT&&ue&&(q=ue.RGB16_EXT),U===t.SHORT&&ue&&(q=ue.RGB16_SNORM_EXT),U===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),U===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),v===t.RGBA){let Y=oe?lo:ut.getTransfer(j);U===t.FLOAT&&(q=t.RGBA32F),U===t.HALF_FLOAT&&(q=t.RGBA16F),U===t.UNSIGNED_BYTE&&(q=Y===Mt?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT&&ue&&(q=ue.RGBA16_EXT),U===t.SHORT&&ue&&(q=ue.RGBA16_SNORM_EXT),U===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function p(E,v){let U;return E?v===null||v===mi||v===ms?U=t.DEPTH24_STENCIL8:v===Zn?U=t.DEPTH32F_STENCIL8:v===xa&&(U=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===ms?U=t.DEPTH_COMPONENT24:v===Zn?U=t.DEPTH_COMPONENT32F:v===xa&&(U=t.DEPTH_COMPONENT16),U}function M(E,v){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ot&&E.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){let v=new WeakRef(E);i.get(E).__ref=v,m.add(v),y.register(E,v,v)}function C(E){let v=i.get(E).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function N(E){L(E.target)}function H(E){z(E.target)}function L(E){E.removeEventListener("dispose",N),C(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function z(E){E.removeEventListener("dispose",H),C(E),J(E)}function G(){for(let E of m){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):L(v))}m.clear(),d.clear()}function K(E){let v=i.get(E);if(v.__webglInit===void 0)return;let U=E.source,ee=f.get(U);if(ee){let j=ee[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(E),Object.keys(ee).length===0&&f.delete(U)}i.remove(E)}function k(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let U=E.source,ee=f.get(U);delete ee[v.__cacheKey],a.memory.textures--}function J(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&L(U),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let oe=0;oe<v.__webglFramebuffer[j].length;oe++)t.deleteFramebuffer(v.__webglFramebuffer[j][oe]);else t.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)t.deleteFramebuffer(v.__webglFramebuffer[j]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ee=E.textures;for(let j=0,oe=ee.length;j<oe;j++){let ue=i.get(ee[j]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ee[j])}i.remove(E)}let W=0;function Q(){W=0}function he(){return W}function Ee(E){W=E}function Ze(){let E=W;return E>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,E}function $(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function _e(E,v){let U=i.get(E);if(E.isVideoTexture&&kt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let ee=E.image;if(ee===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(U,E,v);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+v)}function Ae(E,v){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){re(U,E,v);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+v)}function ze(E,v){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){re(U,E,v);return}n.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+v)}function ve(E,v){let U=i.get(E);if(E.version>0&&U.__version!==E.version){we(U,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+v)}let Ge={[ic]:t.REPEAT,[Ci]:t.CLAMP_TO_EDGE,[ra]:t.MIRRORED_REPEAT},Rt={[Ot]:t.NEAREST,[Dc]:t.NEAREST_MIPMAP_NEAREST,[Dd]:t.NEAREST_MIPMAP_LINEAR,[hn]:t.LINEAR,[m0]:t.LINEAR_MIPMAP_NEAREST,[ps]:t.LINEAR_MIPMAP_LINEAR},Ve={[x0]:t.NEVER,[Wd]:t.ALWAYS,[y0]:t.LESS,[Vd]:t.LEQUAL,[S0]:t.EQUAL,[Hd]:t.GEQUAL,[M0]:t.GREATER,[b0]:t.NOTEQUAL};function it(E,v){let U=v.magFilter,ee=v.minFilter;if(v.type===Zn&&v.format!==Li&&v.format!==Ui&&e.has("OES_texture_float_linear")===!1&&((U!==Ot||ee!==Ot&&ee!==Dc)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ot,ee=ee!==Ot&&ee!==hn&&v.mipmaps.length>0?Dc:Ot),t.texParameteri(E,t.TEXTURE_WRAP_S,Ge[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,Ge[v.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,Ge[v.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,Rt[U]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Rt[ee]),v.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ot||v.minFilter!==Dd&&v.minFilter!==ps||v.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ft(E,v){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),D(v));let ee=v.source,j=f.get(ee);j===void 0&&(j={},f.set(ee,j));let oe=$(v);if(oe!==E.__cacheKey){j[oe]===void 0&&(j[oe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,U=!0),j[oe].usedTimes++;let ue=j[E.__cacheKey];ue!==void 0&&(j[E.__cacheKey].usedTimes--,ue.usedTimes===0&&k(v)),E.__cacheKey=oe,E.__webglTexture=j[oe].texture}return U}function Z(E,v,U){return Math.floor(Math.floor(E/U)/v)}function le(E,v,U,ee){let oe=E.updateRanges;if(oe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,U,ee,v.data);else{oe.sort((Te,R)=>Te.start-R.start);let ue=0;for(let Te=1;Te<oe.length;Te++){let R=oe[ue],X=oe[Te],te=R.start+R.count,ie=Z(X.start,v.width,4),me=Z(R.start,v.width,4);X.start<=te+1&&ie===me&&Z(X.start+X.count-1,v.width,4)===ie?R.count=Math.max(R.count,X.start+X.count-R.start):(++ue,oe[ue]=X)}oe.length=ue+1;let q=n.getParameter(t.UNPACK_ROW_LENGTH),Y=n.getParameter(t.UNPACK_SKIP_PIXELS),ce=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Te=0,R=oe.length;Te<R;Te++){let X=oe[Te],te=Math.floor(X.start/4),ie=Math.ceil(X.count/4),me=te%v.width,xe=Math.floor(te/v.width),$e=ie,ne=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,me),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe),n.texSubImage2D(t.TEXTURE_2D,0,me,xe,$e,ne,U,ee,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(t.UNPACK_SKIP_ROWS,ce)}}function re(E,v,U){let ee=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=t.TEXTURE_3D);let j=ft(E,v),oe=v.source;n.bindTexture(ee,E.__webglTexture,t.TEXTURE0+U);let ue=i.get(oe);if(oe.version!==ue.__version||j===!0){if(n.activeTexture(t.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ne=ut.getPrimaries(ut.workingColorSpace),et=v.colorSpace===cr?null:ut.getPrimaries(v.colorSpace),De=v.colorSpace===cr||ne===et?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=w(v.image,!1,r.maxTextureSize);Y=He(v,Y);let ce=s.convert(v.format,v.colorSpace),Te=s.convert(v.type),R=S(v.internalFormat,ce,Te,v.normalized,v.colorSpace,v.isVideoTexture);it(ee,v);let X,te=v.mipmaps,ie=v.isVideoTexture!==!0,me=ue.__version===void 0||j===!0,xe=oe.dataReady,$e=M(v,Y);if(v.isDepthTexture)R=p(v.format===Ui,v.type),me&&(ie?n.texStorage2D(t.TEXTURE_2D,1,R,Y.width,Y.height):n.texImage2D(t.TEXTURE_2D,0,R,Y.width,Y.height,0,ce,Te,null));else if(v.isDataTexture)if(te.length>0){ie&&me&&n.texStorage2D(t.TEXTURE_2D,$e,R,te[0].width,te[0].height);for(let ne=0,et=te.length;ne<et;ne++)X=te[ne],ie?xe&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,X.width,X.height,ce,Te,X.data):n.texImage2D(t.TEXTURE_2D,ne,R,X.width,X.height,0,ce,Te,X.data);v.generateMipmaps=!1}else ie?(me&&n.texStorage2D(t.TEXTURE_2D,$e,R,Y.width,Y.height),xe&&le(v,Y,ce,Te)):n.texImage2D(t.TEXTURE_2D,0,R,Y.width,Y.height,0,ce,Te,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ie&&me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,R,te[0].width,te[0].height,Y.depth);for(let ne=0,et=te.length;ne<et;ne++)if(X=te[ne],v.format!==_i)if(ce!==null)if(ie){if(xe)if(v.layerUpdates.size>0){let De=Jd(X.width,X.height,v.format,v.type);for(let ye of v.layerUpdates){let tt=X.data.subarray(ye*De/X.data.BYTES_PER_ELEMENT,(ye+1)*De/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,ye,X.width,X.height,1,ce,tt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Y.depth,ce,X.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ne,R,X.width,X.height,Y.depth,0,X.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?xe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Y.depth,ce,Te,X.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ne,R,X.width,X.height,Y.depth,0,ce,Te,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ie&&me&&n.texStorage2D(t.TEXTURE_2D,$e,R,te[0].width,te[0].height);for(let ne=0,et=te.length;ne<et;ne++)X=te[ne],v.format!==_i?ce!==null?ie?xe&&n.compressedTexSubImage2D(t.TEXTURE_2D,ne,0,0,X.width,X.height,ce,X.data):n.compressedTexImage2D(t.TEXTURE_2D,ne,R,X.width,X.height,0,X.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?xe&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,X.width,X.height,ce,Te,X.data):n.texImage2D(t.TEXTURE_2D,ne,R,X.width,X.height,0,ce,Te,X.data)}else if(v.isDataArrayTexture)if(ie){if(me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,R,Y.width,Y.height,Y.depth),xe)if(v.layerUpdates.size>0){let ne=Jd(Y.width,Y.height,v.format,v.type);for(let et of v.layerUpdates){let De=Y.data.subarray(et*ne/Y.data.BYTES_PER_ELEMENT,(et+1)*ne/Y.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,et,Y.width,Y.height,1,ce,Te,De)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,Te,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,ce,Te,Y.data);else if(v.isData3DTexture)ie?(me&&n.texStorage3D(t.TEXTURE_3D,$e,R,Y.width,Y.height,Y.depth),xe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,Te,Y.data)):n.texImage3D(t.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,ce,Te,Y.data);else if(v.isFramebufferTexture){if(me)if(ie)n.texStorage2D(t.TEXTURE_2D,$e,R,Y.width,Y.height);else{let ne=Y.width,et=Y.height;for(let De=0;De<$e;De++)n.texImage2D(t.TEXTURE_2D,De,R,ne,et,0,ce,Te,null),ne>>=1,et>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ne=t.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ne){ne.appendChild(Y),d.add(v),ne.onpaint=tt=>{let jt=tt.changedElements;for(let li of d)jt.includes(li.image)&&(li.needsUpdate=!0)},ne.requestPaint();return}let et;try{et=ne.getElementImageDefaultSize(Y)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;ne.requestPaint();return}let De=Math.ceil(et.width),ye=Math.ceil(et.height);if(De===0||ye===0)return;(me||E.__width!==De||E.__height!==ye)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,De,ye,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=De,E.__height=ye),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Y,{width:De,height:ye}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&me){let ne=Ke(te[0]);n.texStorage2D(t.TEXTURE_2D,$e,R,ne.width,ne.height)}for(let ne=0,et=te.length;ne<et;ne++)X=te[ne],ie?xe&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,ce,Te,X):n.texImage2D(t.TEXTURE_2D,ne,R,ce,Te,X);v.generateMipmaps=!1}else if(ie){if(me){let ne=Ke(Y);n.texStorage2D(t.TEXTURE_2D,$e,R,ne.width,ne.height)}xe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,Te,Y)}else n.texImage2D(t.TEXTURE_2D,0,R,ce,Te,Y);A(v)&&v.mipmapsAutoUpdate===!0&&b(ee),ue.__version=oe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function we(E,v,U){if(v.image.length!==6)return;let ee=ft(E,v),j=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+U);let oe=i.get(j);if(j.version!==oe.__version||ee===!0){n.activeTexture(t.TEXTURE0+U);let ue=ut.getPrimaries(ut.workingColorSpace),q=v.colorSpace===cr?null:ut.getPrimaries(v.colorSpace),Y=v.colorSpace===cr||ue===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,R=[];for(let ye=0;ye<6;ye++)!ce&&!Te?R[ye]=w(v.image[ye],!0,r.maxCubemapSize):R[ye]=Te?v.image[ye].image:v.image[ye],R[ye]=He(v,R[ye]);let X=R[0],te=s.convert(v.format,v.colorSpace),ie=s.convert(v.type),me=S(v.internalFormat,te,ie,v.normalized,v.colorSpace),xe=v.isVideoTexture!==!0,$e=oe.__version===void 0||ee===!0,ne=j.dataReady,et=M(v,X);it(t.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(me=p(v.format===Ui,v.type),$e)if(xe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,me,X.width,X.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,X.width,X.height,0,te,ie,null)}else if(ce){xe&&$e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,et,me,X.width,X.height);for(let ye=0;ye<6;ye++){De=R[ye].mipmaps;for(let tt=0;tt<De.length;tt++){let jt=De[tt];v.format!==_i?te!==null?xe?ne&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,jt.width,jt.height,te,jt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,me,jt.width,jt.height,0,jt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,jt.width,jt.height,te,ie,jt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,me,jt.width,jt.height,0,te,ie,jt.data)}}}else{if(De=v.mipmaps,xe&&$e){De.length>0&&et++;let ye=Ke(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,et,me,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){xe?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,R[ye].width,R[ye].height,te,ie,R[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,R[ye].width,R[ye].height,0,te,ie,R[ye].data);for(let tt=0;tt<De.length;tt++){let li=De[tt].image[ye].image;xe?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,li.width,li.height,te,ie,li.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,me,li.width,li.height,0,te,ie,li.data)}}else{xe?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te,ie,R[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,te,ie,R[ye]);for(let tt=0;tt<De.length;tt++){let jt=De[tt];xe?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,te,ie,jt.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,me,te,ie,jt.image[ye])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),oe.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function pe(E,v,U,ee,j,oe){let ue=s.convert(U.format,U.colorSpace),q=s.convert(U.type),Y=S(U.internalFormat,ue,q,U.normalized,U.colorSpace),ce=i.get(v),Te=i.get(U);if(Te.__renderTarget=v,!ce.__hasExternalTextures){let R=Math.max(1,v.width>>oe),X=Math.max(1,v.height>>oe);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,oe,Y,R,X,v.depth,0,ue,q,null):n.texImage2D(j,oe,Y,R,X,0,ue,q,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,j,Te.__webglTexture,0,Et(v)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,j,Te.__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Qe(E,v,U){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let ee=v.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,oe=p(v.stencilBuffer,j),ue=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),oe,v.width,v.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),oe,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,oe,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,E)}else{let ee=v.textures;for(let j=0;j<ee.length;j++){let oe=ee[j],ue=s.convert(oe.format,oe.colorSpace),q=s.convert(oe.type),Y=S(oe.internalFormat,ue,q,oe.normalized,oe.colorSpace);ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),Y,v.width,v.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),Y,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,Y,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Fe(E,v,U){let ee=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let oe=ee?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),ee?ve(v.depthTexture,0):_e(v.depthTexture,0);let ue=j.__webglTexture,q=Et(v),Y=ee?t.TEXTURE_CUBE_MAP_POSITIVE_X+U:t.TEXTURE_2D,ce=v.depthTexture.format===Ui?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Li)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,Y,ue,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,ce,Y,ue,0);else if(v.depthTexture.format===Ui)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,Y,ue,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,ce,Y,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(E){let v=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=ee}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let ee=0;ee<6;ee++)Fe(v.__webglFramebuffer[ee],E,ee);else E.texture.mipmaps.length>0?Fe(v.__webglFramebuffer[0],E,0):Fe(v.__webglFramebuffer,E,0);else if(U){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=t.createRenderbuffer(),Qe(v.__webglDepthbuffer[ee],E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,oe)}}else if(E.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Qe(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,oe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ct(E,v,U){let ee=i.get(E);v!==void 0&&pe(ee.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&st(E)}function vt(E){let v=E.texture,U=i.get(E),ee=i.get(v);E.addEventListener("dispose",H),D(E);let j=E.textures,oe=E.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=v.version,a.memory.textures++),oe){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<v.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=t.createFramebuffer()}else U.__webglFramebuffer[q]=t.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)U.__webglFramebuffer[q]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(ue)for(let q=0,Y=j.length;q<Y;q++){let ce=i.get(j[q]);ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&ae(E)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<j.length;q++){let Y=j[q];U.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let ce=s.convert(Y.format,Y.colorSpace),Te=s.convert(Y.type),R=S(Y.internalFormat,ce,Te,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=Et(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,R,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,U.__webglColorRenderbuffer[q])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),Qe(U.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),it(t.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)pe(U.__webglFramebuffer[q][Y],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else pe(U.__webglFramebuffer[q],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(v)?b(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(ue){for(let q=0,Y=j.length;q<Y;q++){let ce=j[q],Te=i.get(ce),R=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(R=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(R,Te.__webglTexture),it(R,ce),pe(U.__webglFramebuffer,E,ce,t.COLOR_ATTACHMENT0+q,R,0),A(ce)&&b(R)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(q,ee.__webglTexture),it(q,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)pe(U.__webglFramebuffer[Y],E,v,t.COLOR_ATTACHMENT0,q,Y);else pe(U.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,q,0);A(v)?b(q):v.mipmaps.length>0&&t.texParameteri(q,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}E.depthBuffer&&st(E)}function P(E){let v=E.textures;for(let U=0,ee=v.length;U<ee;U++){let j=v[U];if(A(j)&&j.mipmapsAutoUpdate===!0){let oe=T(E),ue=i.get(j).__webglTexture;n.bindTexture(oe,ue),b(oe),n.unbindTexture()}}}let Kt=[];function at(E){if(E.samples>0){if(ae(E)===!1){let v=E.textures,U=E.width,ee=E.height,j=t.COLOR_BUFFER_BIT,oe=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=i.get(E),q=v.length>1;if(q)for(let ce=0;ce<v.length;ce++)n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Te=i.get(v[ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te,0)}t.blitFramebuffer(0,0,U,ee,0,0,U,ee,j,t.NEAREST),l===!0&&(Kt.length=0,Kt.push(t.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Kt.push(oe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Kt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let ce=0;ce<v.length;ce++){n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Te=i.get(v[ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,Te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Et(E){return Math.min(r.maxSamples,E.samples)}function ae(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function kt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function He(E,v){let U=E.colorSpace,ee=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==ls&&U!==cr&&(ut.getTransfer(U)===Mt?(ee!==_i||j!==Xn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",U)),v}function Ke(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Ae,this.setTexture3D=ze,this.setTextureCube=ve,this.rebindTextures=ct,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ae,this.dispose=G}function _b(t,e){function n(i,r=cr){let s,a=ut.getTransfer(r);if(i===Xn)return t.UNSIGNED_BYTE;if(i===Fc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ud)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nd)return t.BYTE;if(i===Fd)return t.SHORT;if(i===xa)return t.UNSIGNED_SHORT;if(i===Nc)return t.INT;if(i===mi)return t.UNSIGNED_INT;if(i===Zn)return t.FLOAT;if(i===gi)return t.HALF_FLOAT;if(i===Bd)return t.ALPHA;if(i===kd)return t.RGB;if(i===_i)return t.RGBA;if(i===Li)return t.DEPTH_COMPONENT;if(i===Ui)return t.DEPTH_STENCIL;if(i===zd)return t.RED;if(i===Oc)return t.RED_INTEGER;if(i===Br)return t.RG;if(i===Bc)return t.RG_INTEGER;if(i===kc)return t.RGBA_INTEGER;if(i===Fo||i===Uo||i===Oo||i===Bo)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Gc||i===Vc||i===Hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===$c||i===qc||i===Yc||i===ko||i===Kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wc||i===Xc)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$c)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qc)return s.COMPRESSED_R11_EAC;if(i===Yc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ko)return s.COMPRESSED_RG11_EAC;if(i===Kc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jc||i===Zc||i===Jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===jc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===uh||i===dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hh)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===ph||i===zo||i===mh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new xo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new En({vertexShader:vb,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vn(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Di{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new cf,_={},w=n.getContextAttributes(),A=null,b=null,T=[],S=[],p=new ge,M=null,D=null,C=new bn;C.viewport=new Pt;let N=new bn;N.viewport=new Pt;let H=[C,N],L=new Lc,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _e=T[$];return _e===void 0&&(_e=new la,T[$]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function($){let _e=T[$];return _e===void 0&&(_e=new la,T[$]=_e),_e.getGripSpace()},this.getHand=function($){let _e=T[$];return _e===void 0&&(_e=new la,T[$]=_e),_e.getHandSpace()};function K($){let _e=S.indexOf($.inputSource);if(_e===-1)return;let Ae=T[_e];Ae!==void 0&&(Ae.update($.inputSource,$.frame,c||a),Ae.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",J);for(let $=0;$<T.length;$++){let _e=S[$];_e!==null&&(S[$]=null,T[$].disconnect(_e))}z=null,G=null,g.reset();for(let $ in _)delete _[$];if(e.setRenderTarget(A),f=null,u=null,d=null,r=null,b=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",k),r.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ze=null,ve=null;w.depth&&(ve=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ae=w.stencil?Ui:Li,ze=w.stencil?ms:mi);let Ge={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ge),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Gn(u.textureWidth,u.textureHeight,{format:_i,type:Xn,depthTexture:new ar(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Gn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let _e=0;_e<$.removed.length;_e++){let Ae=$.removed[_e],ze=S.indexOf(Ae);ze>=0&&(S[ze]=null,T[ze].disconnect(Ae))}for(let _e=0;_e<$.added.length;_e++){let Ae=$.added[_e],ze=S.indexOf(Ae);if(ze===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=S.length){S.push(Ae),ze=Ge;break}else if(S[Ge]===null){S[Ge]=Ae,ze=Ge;break}if(ze===-1)break}let ve=T[ze];ve&&ve.connect(Ae)}}function W($,_e){_e===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_e.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let _e=$.near,Ae=$.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),L.near=N.near=C.near=_e,L.far=N.far=C.far=Ae,(z!==L.near||G!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,G=L.far),L.layers.mask=$.layers.mask|6,C.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let ze=$.parent,ve=L.cameras;W(L,ze);for(let Ge=0;Ge<ve.length;Ge++)W(ve[Ge],ze);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Q($,L,ze)};function Q($,_e,Ae){Ae===null?$.matrix.copy(_e.matrixWorld):($.matrix.copy(Ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(_e.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_e.projectionMatrix),$.projectionMatrixInverse.copy(_e.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=sc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return _[$]};let he=null;function Ee($,_e){if(h=_e.getViewerPose(c||a),m=_e,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ze=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,ze=!0);for(let Ve=0;Ve<Ae.length;Ve++){let it=Ae[Ve],ft=null;if(f!==null)ft=f.getViewport(it);else{let le=d.getViewSubImage(u,it);ft=le.viewport,Ve===0&&(e.setRenderTargetTextures(b,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(b))}let Z=H[Ve];Z===void 0&&(Z=new bn,Z.layers.enable(Ve),Z.viewport=new Pt,H[Ve]=Z),Z.matrix.fromArray(it.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(it.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ft.x,ft.y,ft.width,ft.height),Ve===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ze===!0&&L.cameras.push(Z)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ve=d.getDepthInformation(Ae[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,r.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ve=0;Ve<Ae.length;Ve++){let it=Ae[Ve].camera;if(it){let ft=_[it];ft||(ft=new xo,_[it]=ft);let Z=d.getCameraImage(it);ft.sourceTexture=Z}}}}for(let Ae=0;Ae<T.length;Ae++){let ze=S[Ae],ve=T[Ae];ze!==null&&ve!==void 0&&ve.update(ze,_e,c||a)}he&&he($,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),m=null}let Ze=new rg;Ze.setAnimationLoop(Ee),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},yb=new Tt,pg=new je;pg.set(-1,0,0,0,1,0,0,0,1);function Sb(t,e){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Kd(t)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function r(g,_,w,A,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(g,_):_.isMeshLambertMaterial?(s(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(g,_),d(g,_)):_.isMeshPhongMaterial?(s(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,b)):_.isMeshMatcapMaterial?(s(g,_),m(g,_)):_.isMeshDepthMaterial?s(g,_):_.isMeshDistanceMaterial?(s(g,_),y(g,_)):_.isMeshNormalMaterial?s(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,w,A):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===wn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===wn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let w=e.get(_),A=w.envMap,b=w.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pg),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,w,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=A*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,w){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let w=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mb(t,e,n,i){let r={},s={};function a(w,A){let b=A.program;i.uniformBlockBinding(w,b,r[w.id])}function o(w,A){let b=r[w.id];b===void 0&&(m(w),b=l(w),r[w.id]=b,w.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(w,T);let S=e.render.frame;s[w.id]!==S&&(c(w),s[w.id]=S)}function l(w){let A=t.createBuffer(),b=w.__size,T=w.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,b,T),t.bindBuffer(t.UNIFORM_BUFFER,null),A}function c(w){let A=r[w.id],b=w.uniforms,T=w.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let S=0,p=b.length;S<p;S++){let M=b[S];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)h(M[D],S,D,T);else h(M,S,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,A,b,T){if(u(w,A,b,T)===!0){let S=w.__offset,p=w.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let C=p[D],N=y(C,!0);d(C,w.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,w.__data)}}function d(w,A,b){typeof w=="number"||typeof w=="boolean"?A[b]=w:w.isMatrix3?(A[b]=w.elements[0],A[b+1]=w.elements[1],A[b+2]=w.elements[2],A[b+3]=0,A[b+4]=w.elements[3],A[b+5]=w.elements[4],A[b+6]=w.elements[5],A[b+7]=0,A[b+8]=w.elements[6],A[b+9]=w.elements[7],A[b+10]=w.elements[8],A[b+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-b),b):w.toArray(A,b)}function u(w,A,b,T){let S=w.value,p=A+"_"+b;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);let M=T[p],D=!1;for(let C=0;C<S.length;C++)f(S[C],M,C)===!0&&(D=!0);return D}return f(S,T,p)}function f(w,A,b){if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:ArrayBuffer.isView(w)?A[b]=w.slice():A[b]=w.clone(),!0;{let T=A[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return A[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function m(w){let A=w.uniforms,b=0,T=16;for(let p=0,M=A.length;p<M;p++){let D=Array.isArray(A[p])?A[p]:[A[p]];for(let C=0,N=D.length;C<N;C++){let H=D[C],L=Array.isArray(H.value)?H.value:[H.value],z=Array.isArray(A[p])||Array.isArray(H.value),G=b;for(let k=0,J=L.length;k<J;k++){let W=L[k],Q=y(W,z),he=b%T,Ee=he%Q.boundary,Ze=he+Ee;b+=Ee,Ze!==0&&T-Ze<Q.storage&&(b+=T-Ze),k===0&&(G=b),b+=Q.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((b-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let S=b%T;return S>0&&(b+=T-S),w.__size=b,w.__cache={},this}function y(w,A){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(w){let A=w.target;A.removeEventListener("dispose",g),t.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function _(){for(let w in r)t.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:o,dispose:_}}var bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Eb(){return Oi===null&&(Oi=new hc(bb,16,16,Br,gi),Oi.name="DFG_LUT",Oi.minFilter=hn,Oi.magFilter=hn,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Mh=class{constructor(e={}){let{canvas:n=w0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=f,g=new Set([kc,Bc,Oc]),_=new Set([Xn,mi,xa,ms,Fc,Uc]),w=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,p=[],M=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,H=null,L=null,z=null,G=null;this._outputColorSpace=kn;let K=0,k=0,J=null,W=-1,Q=null,he=new Pt,Ee=new Pt,Ze=null,$=new gt(0),_e=0,Ae=n.width,ze=n.height,ve=1,Ge=null,Rt=null,Ve=new Pt(0,0,Ae,ze),it=new Pt(0,0,Ae,ze),ft=!1,Z=new hs,le=new uc,re=!1,we=!1,pe=new Tt,Qe=new F,Fe=new Pt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function vt(){return J===null?ve:1}let P=i;function Kt(x,I){return n.getContext(x,I)}let at,Et,ae,kt,He,Ke,E,v,U,ee,j,oe,ue,q,Y,ce,Te,R,X,te,ie,me,xe;try{let x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",et,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",ye,!1),P===null){let I="webgl2";if(P=Kt(I,x),P===null)throw Kt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(x){throw n.removeEventListener("webglcontextlost",et,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),Xe("WebGLRenderer: "+x.message),x}function $e(){at=new FM(P),at.init(),ie=new _b(P,at),Et=new EM(P,at,e,ie),ae=new mb(P,at),Et.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),L=P.createFramebuffer(),z=P.createFramebuffer(),G=P.createFramebuffer(),kt=new BM(P),He=new tb,Ke=new gb(P,at,ae,He,Et,ie,kt),E=new NM(C),v=new Oy(P),me=new MM(P,v),U=new UM(P,v,kt,me),ee=new zM(P,U,v,me,kt),R=new kM(P,Et,Ke),Y=new wM(He),j=new eb(C,E,at,Et,me,Y),oe=new Sb(C,He),ue=new ib,q=new cb(at),Te=new SM(C,E,ae,ee,m,l),ce=new pb(C,ee,Et),xe=new Mb(P,kt,Et,ae),X=new bM(P,at,kt),te=new OM(P,at,kt),kt.programs=j.programs,C.capabilities=Et,C.extensions=at,C.properties=He,C.renderLists=ue,C.shadowMap=ce,C.state=ae,C.info=kt}y!==Xn&&(D=new VM(y,n.width,n.height,o,r,s));let ne=new hf(C,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=at.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=at.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(x){x===void 0||x===ve||(ve=x,this.setSize(Ae,ze,!1))},this.getSize=function(x){return x.set(Ae,ze)},this.setSize=function(x,I,V=!0){if(ne.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=x,ze=I,n.width=Math.floor(x*ve),n.height=Math.floor(I*ve),V===!0&&(n.style.width=x+"px",n.style.height=I+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(Ae*ve,ze*ve).floor()},this.setDrawingBufferSize=function(x,I,V){Ae=x,ze=I,ve=V,n.width=Math.floor(x*V),n.height=Math.floor(I*V),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,x,I)},this.setEffects=function(x){if(y===Xn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let I=0;I<x.length;I++)if(x[I].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(he)},this.getViewport=function(x){return x.copy(Ve)},this.setViewport=function(x,I,V,O){x.isVector4?Ve.set(x.x,x.y,x.z,x.w):Ve.set(x,I,V,O),ae.viewport(he.copy(Ve).multiplyScalar(vt()).round())},this.getScissor=function(x){return x.copy(it)},this.setScissor=function(x,I,V,O){x.isVector4?it.set(x.x,x.y,x.z,x.w):it.set(x,I,V,O),ae.scissor(Ee.copy(it).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(x){ae.setScissorTest(ft=x)},this.setOpaqueSort=function(x){Ge=x},this.setTransparentSort=function(x){Rt=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,V=!0){let O=0;if(x){let B=!1;if(J!==null){let de=J.texture.format;B=g.has(de)}if(B){let de=J.texture.type,Ce=_.has(de),fe=Te.getClearColor(),Me=Te.getClearAlpha(),Be=fe.r,Ye=fe.g,ht=fe.b;Ce?(w[0]=Be,w[1]=Ye,w[2]=ht,w[3]=Me,P.clearBufferuiv(P.COLOR,0,w)):(A[0]=Be,A[1]=Ye,A[2]=ht,A[3]=Me,P.clearBufferiv(P.COLOR,0,A))}else O|=P.COLOR_BUFFER_BIT}I&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),H=x},this.dispose=function(){n.removeEventListener("webglcontextlost",et,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),D!==null&&D.dispose(),Te.dispose(),ue.dispose(),q.dispose(),Ke.dispose(),He.dispose(),E.dispose(),ee.dispose(),U.dispose(),me.dispose(),xe.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",sm),ne.removeEventListener("sessionend",am),Qr.stop()};function et(x){x.preventDefault(),$d("WebGLRenderer: Context Lost."),N=!0}function De(){$d("WebGLRenderer: Context Restored."),N=!1;let x=kt.autoReset,I=ce.enabled,V=ce.autoUpdate,O=ce.needsUpdate,B=ce.type;$e(),kt.autoReset=x,ce.enabled=I,ce.autoUpdate=V,ce.needsUpdate=O,ce.type=B}function ye(x){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function tt(x){let I=x.target;I.removeEventListener("dispose",tt),jt(I)}function jt(x){li(x),He.remove(x)}function li(x){let I=He.get(x).programs;I!==void 0&&(I.forEach(function(V){j.releaseProgram(V)}),(x.isShaderMaterial||x.isNodeMaterial)&&j.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,V,O,B,de){I===null&&(I=st);let Ce=B.isMesh&&B.matrixWorld.determinantAffine()<0,fe=Mx(x,I,V,O,B);ae.setMaterial(O,Ce);let Me=V.index,Be=1;if(O.wireframe===!0){if(Me=U.getWireframeAttribute(V),Me===void 0)return;Be=2}let Ye=V.drawRange,ht=V.attributes.position,Le=Ye.start*Be,ot=(Ye.start+Ye.count)*Be;de!==null&&(Le=Math.max(Le,de.start*Be),ot=Math.min(ot,(de.start+de.count)*Be)),Me!==null?(Le=Math.max(Le,0),ot=Math.min(ot,Me.count)):ht!=null&&(Le=Math.max(Le,0),ot=Math.min(ot,ht.count));let zt=ot-Le;if(zt<0||zt===1/0)return;me.setup(B,O,fe,V,Me);let At,wt=X;if(Me!==null&&(At=v.get(Me),wt=te,wt.setIndex(At)),B.isMesh)O.wireframe===!0?(ae.setLineWidth(O.wireframeLinewidth*vt()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(B.isLine){let fn=O.linewidth;fn===void 0&&(fn=1),ae.setLineWidth(fn*vt()),B.isLineSegments?wt.setMode(P.LINES):B.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else B.isPoints?wt.setMode(P.POINTS):B.isSprite&&wt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(at.get("WEBGL_multi_draw"))wt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let fn=B._multiDrawStarts,Ie=B._multiDrawCounts,Mn=B._multiDrawCount,xt=Me?v.get(Me).bytesPerElement:1,es=He.get(O).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)es.setValue(P,"_gl_DrawID",pn),wt.render(fn[pn]/xt,Ie[pn])}else if(B.isInstancedMesh)wt.renderInstances(Le,zt,B.count);else if(V.isInstancedBufferGeometry){let fn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,fn);wt.renderInstances(Le,zt,Ie)}else wt.render(Le,zt)};function rm(x,I,V,O){H!==null&&x.isNodeMaterial&&H.setObject(O,x),re===!0&&Y.setState(x,V,!1),x.transparent===!0&&x.side===Wn&&x.forceSinglePass===!1?(x.side=wn,x.needsUpdate=!0,Qa(x,I,O),x.side=Ur,x.needsUpdate=!0,Qa(x,I,O),x.side=Wn):Qa(x,I,O)}this.compile=function(x,I,V=null){V===null&&(V=x),H!==null&&H.renderStart(x,I,V),S=q.get(V),S.init(I),M.push(S),V.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),x!==V&&x.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),we=this.localClippingEnabled,re=Y.init(this.clippingPlanes,we),re===!0&&Y.setGlobalState(this.clippingPlanes,I),H!==null&&ce.render(S.state.shadowsArray,V,I);let O=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let de=B.material;if(de)if(Array.isArray(de))for(let Ce=0;Ce<de.length;Ce++){let fe=de[Ce];rm(fe,V,I,B),O.add(fe)}else rm(de,V,I,B),O.add(de)}),S=M.pop(),H!==null&&H.renderEnd(),O},this.compileAsync=function(x,I,V=null){let O=this.compile(x,I,V);return new Promise(B=>{function de(){if(O.forEach(function(Ce){let Me=He.get(Ce).currentProgram;(Me===void 0||Me.isReady())&&O.delete(Ce)}),O.size===0){B(x);return}setTimeout(de,10)}at.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Nu=null;function yx(x){Nu&&Nu(x)}function sm(){Qr.stop()}function am(){Qr.start()}let Qr=new rg;Qr.setAnimationLoop(yx),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(x){Nu=x,ne.setAnimationLoop(x),x===null?Qr.stop():Qr.start()},ne.addEventListener("sessionstart",sm),ne.addEventListener("sessionend",am),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(x,I);let V=ne.enabled===!0&&ne.isPresenting===!0,O=D!==null&&(J===null||V)&&D.begin(C,J);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(C,x,I,J),S=q.get(x,M.length),S.init(I),S.state.textureUnits=Ke.getTextureUnits(),M.push(S),pe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?le.setFromArrayCamera(I):Z.setFromProjectionMatrix(pe,jn,I.reversedDepth),we=this.localClippingEnabled,re=Y.init(this.clippingPlanes,we),T=ue.get(x,p.length),T.init(),p.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Fu(Ce,I,-1/0,C.sortObjects)}Fu(x,I,0,C.sortObjects),T.finish(),H!==null&&H.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Ge,Rt),ct=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ct&&Te.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),re===!0&&Y.beginShadows();let B=S.state.shadowsArray;if(ce.render(B,x,I),re===!0&&Y.endShadows(),(O&&D.hasRenderPass())===!1){let Ce=T.opaque,fe=T.transmissive;if(S.setupLights(),I.isArrayCamera){let Me=I.cameras;if(fe.length>0)for(let Be=0,Ye=Me.length;Be<Ye;Be++){let ht=Me[Be];lm(Ce,fe,x,ht)}ct&&Te.render(x);for(let Be=0,Ye=Me.length;Be<Ye;Be++){let ht=Me[Be];om(T,x,ht,ht.viewport)}}else fe.length>0&&lm(Ce,fe,x,I),ct&&Te.render(x),om(T,x,I)}J!==null&&k===0&&(Ke.updateMultisampleRenderTarget(J),Ke.updateRenderTargetMipmap(J)),O&&D.end(C),x.isScene===!0&&x.onAfterRender(C,x,I),me.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],Ke.setTextureUnits(S.state.textureUnits),re===!0&&Y.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,H!==null&&H.renderEnd()};function Fu(x,I,V,O){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Ce=I.isArrayCamera?le:Z;if(!x.frustumCulled||x.intersectsFrustum(Ce)){O&&Fe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(pe);let fe=ee.update(x),Me=x.material;Me.visible&&T.push(x,fe,Me,V,Fe.z,null,I)}}else if(x.isMesh||x.isLine||x.isPoints){let Ce=I.isArrayCamera?le:Z;if(!x.frustumCulled||x.intersectsFrustum(Ce)){let fe=ee.update(x),Me=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Fe.copy(x.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Fe.copy(fe.boundingSphere.center)),Fe.applyMatrix4(x.matrixWorld).applyMatrix4(pe)),Array.isArray(Me)){let Be=fe.groups;for(let Ye=0,ht=Be.length;Ye<ht;Ye++){let Le=Be[Ye],ot=Me[Le.materialIndex];ot&&ot.visible&&T.push(x,fe,ot,V,Fe.z,Le,I)}}else Me.visible&&T.push(x,fe,Me,V,Fe.z,null,I)}}}let de=x.children;for(let Ce=0,fe=de.length;Ce<fe;Ce++)Fu(de[Ce],I,V,O)}function om(x,I,V,O){let{opaque:B,transmissive:de,transparent:Ce}=x;S.setupLightsView(V),re===!0&&Y.setGlobalState(C.clippingPlanes,V),O&&ae.viewport(he.copy(O)),B.length>0&&vl(B,I,V),de.length>0&&vl(de,I,V),Ce.length>0&&vl(Ce,I,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function lm(x,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let Le=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new Gn(1,1,{generateMipmaps:!0,type:Le?gi:Xn,minFilter:ps,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let de=S.state.transmissionRenderTarget[O.id],Ce=O.viewport||he;de.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor($),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),ct&&Te.render(V);let Ye=C.toneMapping;C.toneMapping=Fi;let ht=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),re===!0&&Y.setGlobalState(C.clippingPlanes,O),vl(x,V,O),Ke.updateMultisampleRenderTarget(de),Ke.updateRenderTargetMipmap(de),at.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ot=0,zt=I.length;ot<zt;ot++){let At=I[ot],{object:wt,geometry:fn,material:Ie,group:Mn}=At;if(Ie.side===Wn&&wt.layers.test(O.layers)){let xt=Ie.side;Ie.side=wn,Ie.needsUpdate=!0,cm(wt,V,O,fn,Ie,Mn),Ie.side=xt,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Ke.updateMultisampleRenderTarget(de),Ke.updateRenderTargetMipmap(de))}C.setRenderTarget(fe,Me,Be),C.setClearColor($,_e),ht!==void 0&&(O.viewport=ht),C.toneMapping=Ye}function vl(x,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,de=x.length;B<de;B++){let Ce=x[B],{object:fe,geometry:Me,group:Be}=Ce,Ye=Ce.material;Ye.allowOverride===!0&&O!==null&&(Ye=O),fe.layers.test(V.layers)&&cm(fe,I,V,Me,Ye,Be)}}function cm(x,I,V,O,B,de){H!==null&&B.isNodeMaterial&&H.setObject(x,B),x.onBeforeRender(C,I,V,O,B,de),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(C,I,V,O,x,de),B.transparent===!0&&B.side===Wn&&B.forceSinglePass===!1?(B.side=wn,B.needsUpdate=!0,C.renderBufferDirect(V,I,O,B,x,de),B.side=Ur,B.needsUpdate=!0,C.renderBufferDirect(V,I,O,B,x,de),B.side=Wn):C.renderBufferDirect(V,I,O,B,x,de),x.onAfterRender(C,I,V,O,B,de)}function hm(x){let I=0;for(let V of x)V.texture!==null&&I++;return I}function Qa(x,I,V){I.isScene!==!0&&(I=st);let O=He.get(x),B=S.state.lights,de=S.state.shadowsArray,Ce=B.state.version,fe=j.getParameters(x,B.state,de,I,V,S.state.lightProbeGridArray),Me=j.getProgramCacheKey(fe),Be=O.programs;O.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Ye=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;O.envMap=E.get(x.envMap||O.environment,Ye),O.envMapRotation=O.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Be===void 0&&(x.addEventListener("dispose",tt),Be=new Map,O.programs=Be,O.programVariants=new Map);let ht=Be.get(Me);if(ht!==void 0){if(O.currentProgram===ht&&O.lightsStateVersion===Ce)return dm(x,fe),ht}else fe.uniforms=j.getUniforms(x),H!==null&&x.isNodeMaterial&&H.build(x,V,fe),x.onBeforeCompile(fe,C),ht=j.acquireProgram(fe,Me),Be.set(Me,ht),O.uniforms=fe.uniforms;let Le=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Le.clippingPlanes=Y.uniform),dm(x,fe),O.needsLights=Ex(x),O.lightsStateVersion=Ce,O.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.sunLights.value=B.state.sun,Le.sunLightShadows.value=B.state.sunShadow,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.sunShadowMatrix.value=B.state.sunShadowMatrix,Le.sunShadowCascade.value=B.state.sunShadowCascade,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=hm(S.state.lightProbeGridArray),O.currentProgram=ht,O.uniformsList=null,ht}function Sx(x,I,V,O,B){let de=He.get(x),Ce=de.currentProgram.id+","+O+","+B,fe=de.programVariants.get(Ce);return fe===void 0?(fe=Qa(x,I,V),de.programVariants.set(Ce,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=O,de.toneMapping=B),fe}function um(x){if(x.uniformsList===null){let I=x.currentProgram.getUniforms();x.uniformsList=Sa.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function dm(x,I){let V=He.get(x);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Mx(x,I,V,O,B){I.isScene!==!0&&(I=st),Ke.resetTextureUnits();let de=I.fog,Ce=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,fe=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ut.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Be=E.get(O.envMap||Ce,Me),Ye=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ht=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Le=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,zt=!!V.morphAttributes.color,At=Fi;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(At=C.toneMapping);let wt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fn=wt!==void 0?wt.length:0,Ie=He.get(O),Mn=S.state.lights;if(re===!0&&(we===!0||x!==Q)){let Ct=x===Q&&O.id===W;Y.setState(O,x,Ct)}let xt=!1,es=!1;O.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Mn.state.version||B.isBatchedMesh&&Ie.batching===!1||!B.isBatchedMesh&&Ie.batching===!0||B.isBatchedMesh&&Ie.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ie.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ie.instancing===!1||!B.isInstancedMesh&&Ie.instancing===!0||B.isSkinnedMesh&&Ie.skinning===!1||!B.isSkinnedMesh&&Ie.skinning===!0||B.isInstancedMesh&&Ie.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ie.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ie.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ie.instancingMorph===!1&&B.morphTexture!==null||Ie.envMap!==Be||O.fog===!0&&Ie.fog!==de||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Y.numPlanes||Ie.numIntersection!==Y.numIntersection)||Ie.vertexAlphas!==Ye||Ie.vertexTangents!==ht||Ie.morphTargets!==Le||Ie.morphNormals!==ot||Ie.morphColors!==zt||Ie.morphTargetsCount!==fn||Ie.numLightProbeGrids!==hm(S.state.lightProbeGridArray)?xt=!0:(Ie.outputColorSpace!==fe||Ie.toneMapping!==At)&&(es=!0):(xt=!0,Ie.__version=O.version);let pn=Ie.currentProgram;(xt===!0||es===!0)&&(pn=es===!0?Sx(O,I,B,fe,At):Qa(O,I,B),H&&O.isNodeMaterial&&H.onUpdateProgram(O,pn,Ie));let xl=!1,wr=!1,ts=!1,mt=pn.getUniforms(),cn=Ie.uniforms;if(ae.useProgram(pn.program)&&(xl=!0,wr=!0,ts=!0),O.id!==W&&(W=O.id,wr=!0),xl||Q!==x){ae.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",x.projectionMatrix),mt.setValue(P,"viewMatrix",x.matrixWorldInverse);let nn=mt.map.cameraPosition;nn!==void 0&&nn.setValue(P,Qe.setFromMatrixPosition(x.matrixWorld)),Et.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&mt.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),Q!==x&&(Q=x,wr=!0,ts=!0)}if(Ie.needsLights&&(Mn.state.sunShadowMap.length>0&&mt.setValue(P,"sunShadowMap",Mn.state.sunShadowMap,Ke),Mn.state.directionalShadowMap.length>0&&mt.setValue(P,"directionalShadowMap",Mn.state.directionalShadowMap,Ke),Mn.state.spotShadowMap.length>0&&mt.setValue(P,"spotShadowMap",Mn.state.spotShadowMap,Ke),Mn.state.pointShadowMap.length>0&&mt.setValue(P,"pointShadowMap",Mn.state.pointShadowMap,Ke)),B.isSkinnedMesh){mt.setOptional(P,B,"bindMatrix"),mt.setOptional(P,B,"bindMatrixInverse");let Ct=B.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(P,"boneTexture",Ct.boneTexture,Ke))}B.isBatchedMesh&&(mt.setOptional(P,B,"batchingTexture"),mt.setValue(P,"batchingTexture",B._matricesTexture,Ke),mt.setOptional(P,B,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",B._indirectTexture,Ke),mt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",B._colorsTexture,Ke));let ci=V.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&R.update(B,V,pn),(wr||Ie.receiveShadow!==B.receiveShadow)&&(Ie.receiveShadow=B.receiveShadow,mt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(cn.envMapIntensity.value=I.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Eb()),wr){if(mt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&bx(cn,ts),de&&O.fog===!0&&oe.refreshFogUniforms(cn,de),oe.refreshMaterialUniforms(cn,O,ve,ze,S.state.transmissionRenderTarget[x.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ct=b,nn=0;for(let Ai of S.state.lightProbeGridArray)Ai.texture!==null&&(Ct.textures[nn]=Ai.texture,Ct.min[nn]=Ai.boundingBox.min,Ct.max[nn]=Ai.boundingBox.max,Ct.resolution[nn]=Ai.resolution,Ct.intensity[nn]=Ai.intensity,nn++);for(let Ai in Ct)Ct[Ai].length=nn;cn.probesSH.value=Ct.textures,cn.probesMin.value=Ct.min,cn.probesMax.value=Ct.max,cn.probesResolution.value=Ct.resolution,cn.probesIntensity.value=Ct.intensity}Sa.upload(P,um(Ie),cn,Ke)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Sa.upload(P,um(Ie),cn,Ke),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&mt.setValue(P,"center",B.center),mt.setValue(P,"modelViewMatrix",B.modelViewMatrix),mt.setValue(P,"normalMatrix",B.normalMatrix),mt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let Ct=O.uniformsGroups;for(let nn=0,Ai=Ct.length;nn<Ai;nn++){let pm=Ct[nn];xe.update(pm,pn),xe.bind(pm,pn)}}return pn}function bx(x,I){x.ambientLightColor.needsUpdate=I,x.sunLights.needsUpdate=I,x.sunLightShadows.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Ex(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(x,I,V){let O=He.get(x);O.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),He.get(x.texture).__webglTexture=I,He.get(x.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){let V=He.get(x);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,V=0){J=x,K=I,k=V;let O=null,B=!1,de=!1;if(x){let fe=He.get(x);if(fe.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(P.FRAMEBUFFER,fe.__webglFramebuffer),he.copy(x.viewport),Ee.copy(x.scissor),Ze=x.scissorTest,ae.viewport(he),ae.scissor(Ee),ae.setScissorTest(Ze),W=-1;return}else if(fe.__webglFramebuffer===void 0)Ke.setupRenderTarget(x);else if(fe.__hasExternalTextures)Ke.rebindTextures(x,He.get(x.texture).__webglTexture,He.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ye=x.depthTexture;if(fe.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(x.width!==Ye.image.width||x.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(x)}}let Me=x.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Be=He.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?O=Be[I][V]:O=Be[I],B=!0):x.samples>0&&Ke.useMultisampledRTT(x)===!1?O=He.get(x).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[V]:O=Be,he.copy(x.viewport),Ee.copy(x.scissor),Ze=x.scissorTest}else he.copy(Ve).multiplyScalar(ve).round(),Ee.copy(it).multiplyScalar(ve).round(),Ze=ft;if(V!==0&&(O=L),ae.bindFramebuffer(P.FRAMEBUFFER,O)&&ae.drawBuffers(x,O),ae.viewport(he),ae.scissor(Ee),ae.setScissorTest(Ze),B){let fe=He.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,fe.__webglTexture,V)}else if(de){let fe=I;for(let Me=0;Me<x.textures.length;Me++){let Be=He.get(x.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Be.__webglTexture,V,fe)}}else if(x!==null&&V!==0){let fe=He.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,V)}W=-1};function fm(x){let I=He.get(x);return(I.__readFormat!==x.format||I.__readType!==x.type)&&(I.__readFormat=x.format,I.__readType=x.type,I.__formatReadable=Et.textureFormatReadable(x.format),I.__typeReadable=Et.textureTypeReadable(x.type)),I}this.readRenderTargetPixels=function(x,I,V,O,B,de,Ce,fe=0){if(!(x&&x.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=He.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce]),Array.isArray(Me)&&(Me=Me[0]),Me){let Be=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,Me);try{let Ye=x.textures[fe],ht=Ye.format,Le=Ye.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+fe);let ot=fm(Ye);if(ot.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-O&&V>=0&&V<=x.height-B&&P.readPixels(I,V,O,B,ie.convert(ht),ie.convert(Le),de)}finally{ae.bindFramebuffer(P.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(x,I,V,O,B,de,Ce,fe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=He.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce]),Array.isArray(Me)&&(Me=Me[0]),Me)if(I>=0&&I<=x.width-O&&V>=0&&V<=x.height-B){let Be=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,Me);let Ye=x.textures[fe],ht=Ye.format,Le=Ye.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+fe);let ot=fm(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.bufferData(P.PIXEL_PACK_BUFFER,de.byteLength,P.STREAM_READ),P.readPixels(I,V,O,B,ie.convert(ht),ie.convert(Le),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(P.READ_FRAMEBUFFER,Be);let At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await T0(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,de),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(zt),P.deleteSync(At),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,V=0){let O=Math.pow(2,-V),B=Math.floor(x.image.width*O),de=Math.floor(x.image.height*O),Ce=I!==null?I.x:0,fe=I!==null?I.y:0;Ke.setTexture2D(x,0),ae.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Ce,fe,B,de),ae.unbindTexture()},this.copyTextureToTexture=function(x,I,V=null,O=null,B=0,de=0){let Ce,fe,Me,Be,Ye,ht,Le,ot,zt,At=x.isCompressedTexture?x.mipmaps[de]:x.image;if(V!==null)Ce=V.max.x-V.min.x,fe=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,Ye=V.min.y,ht=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-B);Ce=Math.floor(x.width*mt),fe=Math.floor(x.height*mt),x.isDataArrayTexture?Me=At.depth:x.isData3DTexture?Me=Math.floor(At.depth*mt):Me=1,Be=0,Ye=0,ht=0}O!==null?(Le=O.x,ot=O.y,zt=O.z):(Le=0,ot=0,zt=0);let wt=ie.convert(I.format),fn=ie.convert(I.type),Ie;I.isData3DTexture?(Ke.setTexture3D(I,0),Ie=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ke.setTexture2DArray(I,0),Ie=P.TEXTURE_2D_ARRAY):(Ke.setTexture2D(I,0),Ie=P.TEXTURE_2D),ae.activeTexture(P.TEXTURE0),ae.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ae.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ae.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Mn=ae.getParameter(P.UNPACK_ROW_LENGTH),xt=ae.getParameter(P.UNPACK_IMAGE_HEIGHT),es=ae.getParameter(P.UNPACK_SKIP_PIXELS),pn=ae.getParameter(P.UNPACK_SKIP_ROWS),xl=ae.getParameter(P.UNPACK_SKIP_IMAGES);ae.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),ae.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,ht);let wr=x.isDataArrayTexture||x.isData3DTexture,ts=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){let mt=He.get(x),cn=He.get(I),ci=He.get(mt.__renderTarget),Ct=He.get(cn.__renderTarget);ae.bindFramebuffer(P.READ_FRAMEBUFFER,ci.__webglFramebuffer),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let nn=0;nn<Me;nn++)wr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(x).__webglTexture,B,ht+nn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(I).__webglTexture,de,zt+nn)),P.blitFramebuffer(Be,Ye,Be+Ce,Ye+fe,Le,ot,Le+Ce,ot+fe,P.DEPTH_BUFFER_BIT,P.NEAREST);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||He.has(x)){let mt=He.get(x),cn=He.get(I);ae.bindFramebuffer(P.READ_FRAMEBUFFER,z),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,G);for(let ci=0;ci<Me;ci++)wr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,B,ht+ci):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,B),ts?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,de,zt+ci):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,de),B!==0?P.blitFramebuffer(Be,Ye,Be+Ce,Ye+fe,Le,ot,Le+Ce,ot+fe,P.COLOR_BUFFER_BIT,P.NEAREST):ts?P.copyTexSubImage3D(Ie,de,Le,ot,zt+ci,Be,Ye,Ce,fe):P.copyTexSubImage2D(Ie,de,Le,ot,Be,Ye,Ce,fe);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ts?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(Ie,de,Le,ot,zt,Ce,fe,Me,wt,fn,At.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,de,Le,ot,zt,At.width,At.height,Me,wt,At.data):P.texSubImage3D(Ie,de,Le,ot,zt,Ce,fe,Me,wt,fn,At):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,de,Le,ot,Ce,fe,wt,fn,At.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,de,Le,ot,At.width,At.height,wt,At.data):P.texSubImage2D(P.TEXTURE_2D,de,Le,ot,Ce,fe,wt,fn,At);ae.pixelStorei(P.UNPACK_ROW_LENGTH,Mn),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,es),ae.pixelStorei(P.UNPACK_SKIP_ROWS,pn),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,xl),de===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Ie),ae.unbindTexture()},this.initRenderTarget=function(x){He.get(x).__webglFramebuffer===void 0&&Ke.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ke.setTextureCube(x,0):x.isData3DTexture?Ke.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ke.setTexture2DArray(x,0):Ke.setTexture2D(x,0),ae.unbindTexture()},this.resetState=function(){K=0,k=0,J=null,ae.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}};var La=typeof self<"u"?self:{};function F_(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=La,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Dt(t,e){t=t.split(".");for(var n,i=La;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function _s(){throw Error("Invalid UTF8")}function mg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var uf,Ab,wh=void 0,Tb=typeof TextDecoder<"u",Rb=typeof TextEncoder<"u";function U_(t){if(Rb)t=(Ab||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var gg=F_(748402147,!0),Cb=F_(1904398745,!1);function _g(){var t=La.navigator;return t&&(t=t.userAgent)?t:""}function au(t){return au[" "](t),t}au[" "]=function(){};var O_={},Ko=null;function Ib(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return(function(s,a){function o(c){for(;l<s.length;){let h=s.charAt(l++),d=Ko[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}B_();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function B_(){if(!Ko){Ko={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));O_[n]=i;for(let r=0;r<i.length;r++){let s=i[r];Ko[s]===void 0&&(Ko[s]=r)}}}}var Pb=typeof Uint8Array<"u",k_=!(_g().indexOf("Trident")!=-1||_g().indexOf("MSIE")!=-1)&&typeof btoa=="function",vg=/[-_.]/g,Lb={"-":"+",_:"/",".":"="};function Db(t){return Lb[t]||""}function z_(t){if(!k_)return Ib(t);t=vg.test(t)?t.replace(vg,Db):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function $f(t){return Pb&&t!=null&&t instanceof Uint8Array}var Da={};function qf(t){G_(Da);var e=t.h;return(e=e==null||$f(e)?e:typeof e=="string"?z_(e):null)==null?e:t.h=e}var Nb,Gi=class{j(){return new Uint8Array(qf(this)||0)}constructor(t,e){if(G_(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function As(){return Nb||=new Gi(null,Da)}function G_(t){if(t!==Da)throw Error("illegal external caller")}function V_(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var Fb=void 0;function tl(t){return V_(t=Error(t),"warning"),t}function Na(t,e){if(t!=null){var n=Fb??={},i=n[t]||0;i>=e||(n[t]=i+1,V_(t=Error(),"incident"),(function(r){La.setTimeout(()=>{throw r},0)})(t))}}function Is(){return typeof BigInt=="function"}var Ga=typeof Symbol=="function"&&typeof Symbol()=="symbol";function yr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Wr,Ub=yr("jas",void 0,!0),xg=yr(void 0,"0di"),Wo=yr(void 0,"1oa"),Vi=yr(void 0,Symbol()),Ob=yr(void 0,"0ub"),Bb=yr(void 0,"0ubs"),Sf=yr(void 0,"0ubsb"),kb=yr(void 0,"0actk"),H_=yr("m_m","Oa",!0),W_={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},X_=Object.defineProperties,Pe=Ga?Ub:"Fa",yg=[];function al(t,e){Ga||Pe in t||X_(t,W_),t[Pe]|=e}function en(t,e){Ga||Pe in t||X_(t,W_),t[Pe]=e}function Va(t){return al(t,34),t}function nl(t){return al(t,8192),t}function Yf(t,e){return 2&e&&(t|=2),1|t}en(yg,7),Wr=Object.freeze(yg);var $_={};function Fa(t){return t!=null&&t[H_]===$_}function Tn(t,e){return e===void 0?t.j!==Ts&&!!(2&t.B[Pe]):!!(2&e)&&t.j!==Ts}var Ts={};function ou(t,e){if(t!=null){if(typeof t=="string")t=t?new Gi(t,Da):As();else if(!(t instanceof Gi))if($f(t))t=t.length?new Gi(new Uint8Array(t),Da):As();else{if(!e)throw Error();t=void 0}}return t}var Bh=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function q_(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var zb={};function Xr(t){return 128&t?zb:void 0}function lu(t){return t.Na=!0,t}var Gb=lu(t=>typeof t=="number"),Sg=lu(t=>typeof t=="string"),Vb=lu(t=>typeof t=="boolean"),cu=typeof La.BigInt=="function"&&typeof La.BigInt(0)=="bigint";function Vt(t){var e=t;if(Sg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(Gb(e)&&!Number.isSafeInteger(e))throw Error(String(e));return cu?BigInt(t):t=Vb(t)?t?"1":"0":Sg(t)?t.trim()||"0":String(t)}var Mf=lu(t=>cu?t>=Wb&&t<=$b:t[0]==="-"?Mg(t,Hb):Mg(t,Xb)),Hb=Number.MIN_SAFE_INTEGER.toString(),Wb=cu?BigInt(Number.MIN_SAFE_INTEGER):void 0,Xb=Number.MAX_SAFE_INTEGER.toString(),$b=cu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Mg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var Y_,qb=typeof Uint8Array.prototype.slice=="function";function Ps(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?jf(r,t,e,n):e.call(n,r,t)}function Kf(t){var e=Y_||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function K_(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Rs(t,e)}function Yb(t,e){return Vt(Is()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Rs(t,e))}function Kb(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=K_(t,e))=="number"?n?-t:t:n?"-"+t:t}function j_(t,e){return Is()?Vt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Vt(hu(t,e))}function Rs(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Is()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+bg(n)+bg(t));return n}function bg(t){return t=String(t),"0000000".slice(t.length)+t}function hu(t,e){return 2147483648&e?Is()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+jf(t,e,Rs):Rs(t,e)}function Ls(t,e,n){if(t.length<16)return Ps(Number(t),e,n);if(Is())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)s*=1e6,(r=1e6*r+Number(t.slice(o,l)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?jf(r,s,e,n):e.call(n,r,s)}function jf(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function vi(t){return Array.prototype.slice.call(t)}function Z_(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}var ys=typeof BigInt=="function"?BigInt.asIntN:void 0,jo=typeof BigInt=="function"?BigInt.asUintN:void 0,xi=Number.isSafeInteger,ol=Number.isFinite,$r=Math.trunc,jb=Vt(0);function bf(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function qn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function kh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var Zb=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Ha(t){switch(typeof t){case"bigint":return!0;case"number":return ol(t);case"string":return Zb.test(t);default:return!1}}function _r(t){if(t!=null){if(!ol(t))throw tl("enum");t|=0}return t}function Ds(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ol(t)?0|t:void 0}function J_(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return ol(t)?t>>>0:void 0}function Q_(t,e){if(e??=1024,!Ha(t))throw tl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return zh(t);case"bigint":return String(ys(64,t));default:return Ef(t)}case 1024:switch(n){case"string":return i1(t);case"bigint":return Vt(ys(64,t));default:return Vt(xi(t)?t:Ef(t))}case 0:switch(n){case"string":return zh(t);case"bigint":return Vt(ys(64,t));default:return Zf(t)}default:return Z_(e)}}function df(t){return t==null?t:Q_(t)}function e1(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function t1(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Zf(t){return t=$r(t),xi(t)?t:Ps(t,Kb)}function n1(t){return(t=$r(t))>=0&&xi(t)?t:Ps(t,K_)}function Ef(t){return t=$r(t),xi(t)?String(t):Ps(t,hu)}function Eg(t){return(t=$r(t))>=0&&xi(t)?String(t):Ps(t,Rs)}function zh(t){var e=$r(Number(t));return xi(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t1(t)?t:Ls(t,hu))}function i1(t){var e=$r(Number(t));return xi(e)?Vt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Is()?Vt(ys(64,BigInt(t))):Vt(t1(t)?t:Ls(t,hu)))}function wf(t){var e=$r(Number(t));return xi(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),e1(t)?t:Ls(t,Rs))}function Gh(t){var e=typeof t;return t==null?t:e==="bigint"?Vt(ys(64,t)):Ha(t)?e==="string"?i1(t):Vt(xi(t)?t:Ef(t)):void 0}function Jf(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Vt(ys(64,t));if(Ha(t)){if(e==="string")return zh(t);if(e==="number")return Zf(t)}}function r1(t){if(t==null||typeof t=="string"||t instanceof Gi)return t}function s1(t){if(typeof t!="string")throw Error();return t}function pr(t){if(t!=null&&typeof t!="string")throw Error();return t}function dn(t){return t==null||typeof t=="string"?t:void 0}function Qf(t,e,n,i){return Fa(t)?t:Array.isArray(t)?((i=(n=0|t[Pe])|32&i|2&i)!==n&&en(t,i),new e(t)):(n?2&i?((t=e[xg])||(Va((t=new e).B),t=e[xg]=t),e=t):e=new e:e=void 0,e)}function Jb(t,e,n){return e?Q_(t,1024):Gh(t)??(n?jb:void 0)}function Qb(t){return t}var eE={},tE=(function(){try{return au(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Jo=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},nE=tE?(Object.setPrototypeOf(Jo.prototype,Map.prototype),Object.defineProperties(Jo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Jo):class extends Map{constructor(){super()}};function wg(t){return t}function ff(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var iE,vr=class extends nE{constructor(t,e,n=wg,i=wg){super(),this.N=0|t[Pe],this.P=e,this.aa=n,this.pa=this.P?rE:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return nl(Array.from(super.entries(),t))}clear(){ff(this),super.clear()}delete(t){return ff(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new Bh(t,sE,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new Bh(t,vr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return ff(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function rE(t,e,n,i,r,s){return t=Qf(t,i,n,s),r&&(t=tp(t)),t}function sE(t){return[t,this.get(t)]}function Ag(){return iE||=new vr(Va([]),void 0,void 0,void 0,eE)}function uu(t){return Vi?t[Vi]:void 0}function Vh(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}vr.prototype.toJSON=void 0;var aE,oE,lE,Af=class{};function cE(t,e){e<100||Na(Bb,1)}function du(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=Vi;!r&&Ga&&a&&(s=t[a])&&Vh(s,cE),a=[];var o=t.length;s=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=o&&t[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?s=--o:d=void 0,!c||128&e||r||(l=!0,s=(aE??Qb)(s-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<o;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=s){let m=u-h;(e??={})[m]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let m;u=+f,c&&!Number.isNaN(u)&&(m=u+h)<s?a[m]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[s]=e),r&&(n=Vi)&&(t=uu(t))&&t instanceof Af&&(a[n]=(function(f){var m=new Af;return Vh(f,(y,g,_)=>{m[g]=vi(_)}),m.h=f.h,m})(t)),a}function hE(t){return t[0]=il(t[0]),t[1]=il(t[1]),t}function il(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Mf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Pe];return t.length===0&&1&e?void 0:du(t,e,il)}if(Fa(t))return a1(t);if(t instanceof Gi){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(k_){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),B_(),n=O_[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],o=e[c+2],l=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+s+a+o}switch(l=0,o=r,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||r;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+r}e=i.join("")}t=t.h=e}return t}return t instanceof vr?t=t.size!==0?t.da(hE):void 0:void 0}return t}function a1(t){return du(t=t.B,0|t[Pe],il)}function Ss(t,e){return o1(t,e[0],e[1])}function o1(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Pe],gg&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(gg)throw Error("carr");Na(kb,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&en(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(n[s+e]=l[o],delete l[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return en(t,64|r|i),t}function uE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Pe];return t.length===0&&1&n?void 0:Tg(t,n,e)}if(Fa(t))return Rg(t);if(t instanceof vr){if(2&(e=t.N))return t;if(!t.size)return;if(n=Va(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:Fa(r)?Rg(r):Array.isArray(r)?Tg(r,0|r[Pe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof Gi?t:void 0}function Tg(t,e,n){return 2&e||(!n||4096&e||16&e?t=Wa(t,e,!1,n&&!(16&e)):(al(t,34),4&e&&Object.freeze(t))),t}function ep(t,e,n){return t=new t.constructor(e),n&&(t.j=Ts),t.o=Ts,t}function Rg(t){var e=t.B,n=0|e[Pe];return Tn(t,n)?t:np(t,e,n)?ep(t,e):Wa(e,n)}function l1(t){var e=t.B,n=0|e[Pe];return np(t,e,n)?ep(t,e,!0):new t.constructor(Wa(e,n,!1))}function Wa(t,e,n,i){return i??=!!(34&e),t=du(t,e,uE,i),i=32,n&&(i|=2),en(t,e=16769217&e|i),t}function tp(t){var e=t.B,n=0|e[Pe];return Tn(t,n)?np(t,e,n)?ep(t,e,!0):new t.constructor(Wa(e,n,!1)):t}function Xa(t){if(t.j!==Ts)return!1;var e=t.B;return al(e=Wa(e,0|e[Pe]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function Ns(t){if(!Xa(t)&&Tn(t,0|t.B[Pe]))throw Error()}function qr(t,e){e===void 0&&(e=0|t[Pe]),32&e&&!(4096&e)&&en(t,4096|e)}function np(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(en(e,2|n),t.j=Ts,!0)}var c1=Vt(0),kr={};function Ft(t,e,n,i){if((e=Hi(t.B,e,void 0,i))!==null||n&&t.o!==Ts)return e}function Hi(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function Je(t,e,n,i){Ns(t);var r=t.B;return Qt(r,0|r[Pe],e,n,i),t}function Qt(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Pe])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function h1(t,e){return Fa(t=Hi(t.B,e))||Array.isArray(t)}function u1(t,e,n){return h1(t,e=m1(t,n)===e?e:-1)}function vs(t,e,n,i,r){var s=t.B,a=0|s[Pe];i=i&&i!==4?i!==1&&(t?Tn(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&Xa(t)&&(a=0|(s=t.B)[Pe]);var o=(t=ip(s,e))===Wr?7:0|t[Pe],l=Yf(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(en(t,l),2&l&&Object.freeze(t)),d1(t,l,s,a,e,i,c,r)}function d1(t,e,n,i,r,s,a,o){var l=e,c=Ua(e);return c&&s===2&&(t=vi(t),l=0,e=Ms(e,i),i=Qt(n,i,r,t),c=!1),c||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&en(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&en(t,e))),2&e||!(4096&e||16&e)||qr(n,i),t}function ip(t,e,n){return t=Hi(t,e,n),Array.isArray(t)?t:Wr}function Ua(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function f1(t){return ou(t,!0)}function p1(t){t=vi(t);for(let e=0;e<t.length;e++){let n=t[e]=vi(t[e]);Array.isArray(n[1])&&(n[1]=Va(n[1]))}return nl(t)}function Ta(t,e,n,i){Ns(t),Qt(t=t.B,0|t[Pe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Yr(t,e,n){if(2&e)throw Error();var i=Xr(e),r=ip(t,n,i),s=r===Wr?7:0|r[Pe],a=Yf(s,e);return(2&a||Ua(a)||16&a)&&(a===s||Ua(a)||en(r,a),r=vi(r),s=0,a=Ms(a,e),Qt(t,e,n,r,i)),(a&=-1549)!==s&&en(r,a),r}function m1(t,e){return sp(rp(t=t.B),t,void 0,e)}function rp(t){if(Ga)return t[Wo]??(t[Wo]=new Map);if(Wo in t)return t[Wo];var e=new Map;return Object.defineProperty(t,Wo,{value:e}),e}function g1(t,e,n,i,r){var s=rp(t),a=sp(s,t,e,n,r);return a!==i&&(a&&(e=Qt(t,e,a,void 0,r)),s.set(n,i)),e}function sp(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];Hi(e,o,r)!=null&&(s!==0&&(n=Qt(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function ap(t,e,n){var i=0|t[Pe],r=Xr(i),s=Hi(t,n,r);if(Fa(s)){if(!Tn(s))return Xa(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&Va(a));if(a){let o=0|a[Pe];2&o&&(a=Wa(a,o))}return(a=Ss(a,e))!==s&&Qt(t,i,n,a,r),a}function dE(t,e,n,i,r){var s=!1;if(i=(function(a,o,l,c){return Hi(a,o,l,c)})(t,i,r,a=>{var o=Qf(a,n,!1,e);return s=o!==a&&o!=null,o}),i!=null)return s&&!Tn(i)&&qr(t,e),i}function St(t,e,n,i){var r=t.B,s=0|r[Pe];if((e=dE(r,s,e,n,i))==null)return e;if(!Tn(t,s=0|r[Pe])){let a=tp(e);a!==e&&(Xa(t)&&(s=0|(r=t.B)[Pe]),qr(r,s=Qt(r,s,n,e=a,i)))}return e}function _1(t,e,n,i,r,s,a,o){s=s&&s!==4?s!==1&&(t?Tn(t,n):2&n)?1:s:4,a=!!a||s===3;var l=!!o&&!(t?Tn(t,n):2&n);(s===2||l)&&t&&Xa(t)&&(n=0|(e=t.B)[Pe]);var c=(t=ip(e,r))===Wr?7:0|t[Pe],h=Yf(c,n);if(o=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let m=!f,y=!0,g=0,_=0;for(;g<d.length;g++){let w=Qf(d[g],i,!1,u);if(w instanceof i){if(!f){let A=Tn(w);m&&=!A,y&&=A}d[_++]=w}}_<g&&(d.length=_),h|=4,h=y?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(en(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(Ua(h)&&(t=vi(t),h=Ms(h,n),n=Qt(e,n,r,t)),i=t,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=tp(d))&&(i[c]=h);l|=8,en(t,h=l=i.length?4096|l:-4097&l)}return d1(t,h,e,n,r,s,o,a)}function Fs(t,e,n){var i=t.B;return _1(t,i,0|i[Pe],e,n,void 0,!1,!0)}function v1(t){return t==null&&(t=void 0),t}function ke(t,e,n,i,r){return Je(t,n,i=v1(i),r),i&&!Tn(i)&&qr(t.B),t}function mr(t,e,n,i){e:{var r=i=v1(i);Ns(t);let s=t.B,a=0|s[Pe];if(r==null){let o=rp(s);if(sp(o,s,a,n)!==e)break e;o.set(n,0)}else a=g1(s,a,n,e);Qt(s,a,e,r)}return i&&!Tn(i)&&qr(t.B),t}function Tf(t,e,n){Ns(t);var i=t.B,r=0|i[Pe];if(n==null)Qt(i,r,e);else{var s=n===Wr?7:0|n[Pe],a=s,o=Ua(s),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Tn(d),c&&=!d,h&&=d)}o||(s=c?13:5,s=h?-4097&s:4096|s),l&&s===a||(n=vi(n),a=0,s=Ms(s,r)),s!==a&&en(n,s),r=Qt(i,r,e,n),2&s||!(4096&s||16&s)||qr(i,r)}return t}function Ms(t,e){return-273&(2&e?2|t:-3&t)}function Hh(t,e,n,i){Ns(t);var r=t.B;t=_1(t,r,0|r[Pe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Wr?7:0|t[Pe],(i=Tn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&en(t,n),i||qr(r)}function ti(t,e,n){return Ds(Ft(t,e,n))}function An(t,e){return Ft(t,e,void 0,qn)??0}function Rf(t,e,n,i){return St(t,e,n=m1(t,i)===n?n:-1,void 0)}function yi(t,e,n){if(n!=null){if(typeof n!="number"||!ol(n))throw tl("int32");n|=0}Je(t,e,n)}function Ih(t,e,n){return Je(t,e,n==null?n:(function(i){if(s??=1024,!Ha(i))throw tl("uint64");var r=typeof i;switch(s){case 512:switch(r){case"string":return wf(i);case"bigint":return String(jo(64,i));default:return Eg(i)}case 1024:switch(r){case"string":var s=$r(Number(i));return xi(s)&&s>=0?i=Vt(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Is()?Vt(jo(64,BigInt(i))):Vt(e1(i)?i:Ls(i,Rs))),i;case"bigint":return Vt(jo(64,i));default:return Vt(i>=0&&xi(i)?i:Eg(i))}case 0:switch(r){case"string":return wf(i);case"bigint":return Vt(jo(64,i));default:return n1(i)}default:return Z_(s)}})(n))}function Oe(t,e,n){Je(t,e,n==null?n:bf(n))}function ni(t,e,n){Ta(t,e,pr(n),"")}function Wh(t,e,n){{Ns(t);let a=t.B,o=0|a[Pe];if(n==null)Qt(a,o,e);else{var i=t=n===Wr?7:0|n[Pe],r=Ua(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=vi(n),i=0,t=Ms(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let l=n[r],c=s1(l);Object.is(l,c)||(s&&(n=vi(n),i=0,t=Ms(t,o),s=!1),n[r]=c)}t!==i&&(s&&(n=vi(n),t=Ms(t,o)),en(n,t)),Qt(a,o,e,n)}}}function fu(t,e,n){Ns(t),vs(t,e,dn,2,!0).push(s1(n))}var Ea=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function pu(t,e){if(typeof t=="string")return new Ea(z_(t),e);if(Array.isArray(t))return new Ea(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Ea(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Ea(t,!1);if(t.constructor===Gi)return e=qf(t)||new Uint8Array(0),new Ea(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Ea(t,!1);throw Error()}function op(t,e){var n=0,i=0,r=0,s=t.j,a=t.h;do{var o=s[a++];n|=(127&o)<<r,r+=7}while(r<32&&128&o);if(r>32)for(i|=(127&o)>>4,r=3;r<32&&128&o;r+=7)i|=(127&(o=s[a++]))<<r;if(bs(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function lp(t){for(var e=0,n=t.h,i=n+10,r=t.j;n<i;){let s=r[n++];if(e|=s,!(128&s))return bs(t,n),!!(127&e)}throw Error()}function xr(t){return x1(t,!1)}function x1(t,e){var n=t.j,i=t.h,r=n[i++],s=127&r;if(128&r&&(s|=(127&(r=n[i++]))<<7,128&r&&(s|=(127&(r=n[i++]))<<14,128&r&&(s|=(127&(r=n[i++]))<<21,128&r)))){if(s|=(r=n[i++])<<28,e){if(240&r)throw Error()}else if(128&r&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return bs(t,i),s}function Wi(t){return xr(t)>>>0}function Xh(t){return op(t,j_)}function Cf(t){var e=t.j,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],bs(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function $h(t){var e=Cf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function fE(t){return xr(t)}function bs(t,e){if(t.h=e,e>t.i)throw Error()}function y1(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function S1(t,e){if(e==0)return As();var n=y1(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):qb?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?As():new Gi(n,Da)}var pE=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:r=!1}={}){this.fa=i,this.oa=r,t&&(t=pu(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},Cg=[],Oa=0;function M1(t,e,n,i){if(qh.length){let r=qh.pop();return r.C(i),r.h.init(t,e,n,i),r}return new mE(t,e,n,i)}function b1(t){t.h.clear(),t.i=-1,t.j=-1,qh.length<100&&qh.push(t)}function E1(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=Cb?x1(t.h,!0)>>>0:Wi(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function Ph(t){try{switch(t.j){case 0:t.j!=0?Ph(t):lp(t.h);break;case 1:var e=t.h;bs(e,e.h+8);break;case 2:if(t.j!=2)Ph(t);else{var n=Wi(t.h),i=t.h;bs(i,i.h+n)}break;case 5:var r=t.h;bs(r,r.h+4);break;case 3:w1();let s=t.i;try{for(;;){if(!E1(t))throw Error();if(t.j==4){if(t.i!=s)throw Error();break}Ph(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Oa>0&&Oa--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function w1(){if(Oa>=100)throw new SyntaxError;Oa++}function ll(t,e,n){var i=t.h.i,r=Wi(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.i=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.i=i,e}function cp(t){var e=Wi(t.h),n=y1(t=t.h,e);if(t=t.j,Tb){var i,r=t;(i=uf)||(i=uf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(wh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),wh=!0}catch{wh=!1}}throw!wh&&(uf=void 0),o}}else{e=(s=n)+e,n=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?_s():(o=t[s++],a<194||(192&o)!=128?(s--,_s()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?_s():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,_s()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?_s():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,_s()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):_s(),n.length>=8192&&(l=mg(l,n),n.length=0)}s=mg(l,n)}return s}function hp(t){var e=Wi(t.h);return S1(t.h,e)}function cl(t,e,n){var i=Wi(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var mE=class{constructor(t,e,n,i){if(Cg.length){let r=Cg.pop();r.init(t,e,n,i),t=r}else t=new pE(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},qh=[];function gE(t,e){return new Yh(t,e)}function _E(t,e){return new Kh(t,e)}function vE(t){return new Yh(4294967295&t,Math.floor(t/4294967296))}var xE,Yh=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function yE(t){return new Kh(4294967295&t,Math.floor(t/4294967296))}var SE,Ig,Pg,Lg,pf,Dg,Xo,Ah,Kh=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function A1(t,e,n){return typeof BigInt64Array<"u"?(Xo||(Xo=new BigInt64Array(1),Ah=new Uint32Array(Xo.buffer),Xo[0]=BigInt(1),Dg=Ah[0]===1),Xo[0]=t,new e(Ah[t=Dg?0:1],Ah[1-t])):(pf||(Ig=BigInt(Number.MIN_SAFE_INTEGER),Pg=BigInt(Number.MAX_SAFE_INTEGER),Lg=BigInt(4294967295),pf=BigInt(32)),t>=Ig&&t<=Pg?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Lg),Number(t>>pf))))}function Vr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function rl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function $a(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function hl(t,e){if(e>=0)$a(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var ME=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function T1(t,e){Vr(this,t,e)}function bE(t,e){var n=e>>31;Vr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Ba(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function Cn(t,e,n){$a(t.h,8*e+n)}function up(t,e){return Cn(t,e,2),e=t.h.end(),Ba(t,e),e.push(t.j),e}function dp(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function R1(t,e,n){if(n!=null)switch(Cn(t,e,0),typeof n){case"number":Ps(n,T1,t.h);break;case"bigint":e=A1(n,Kh,yE),Vr(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?Ls(n,_E):null:SE||=new Kh(0,0),Vr(t.h,e.j,e.h)}}function ul(t,e,n){Cn(t,e,2),$a(t.h,n.length),Ba(t,t.h.end()),Ba(t,n)}function jh(t,e,n,i){n!=null&&(e=up(t,e),i(n,t),dp(t,e))}var EE=class{constructor(){this.i=[],this.j=0,this.h=new ME}};function ri(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var fp=ri(),C1=ri(),pp=ri(),mu=ri(),mp=ri(),gu=ri(),wE=ri(),AE=ri(),_u=ri(),TE=ri(),vu=ri(),gp=ri();function Sr(t,e,n){var i=t.B;Vi&&Vi in i&&(i=i[Vi])&&delete i[e.h],i=Xr(0|t.B[Pe]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var be=class{constructor(t,e){this.B=o1(t,e,void 0,2048)}toJSON(){return a1(this)}v(){var t=yw,e=this.B,n=t.h,i=Vi;return Ga&&i&&e[i]?.[n]!=null&&Na(Ob,3),e=Xr(0|this.B[Pe]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};be.prototype[H_]=$_,be.prototype.toString=function(){return this.B.toString()};var qa=class{constructor(t,e,n){this.h=t,this.j=e,t=fp,this.i=!!t&&n===t||!1}};function xu(t,e){return new qa(t,e,fp)}function I1(t,e,n,i,r){jh(t,n,N1(e,i),r)}var P1,L1,RE=xu(function(t,e,n,i,r){return t.j===2&&(ll(t,ap(e,i,n),r),!0)},I1),CE=xu(function(t,e,n,i,r){return t.j===2&&(ll(t,ap(e,i,n),r),!0)},I1),yu=Symbol(),Su=Symbol(),If=Symbol(),Ng=Symbol(),Fg=Symbol();function Us(t,e,n,i){var r=i[t];if(r)return r;(r={}).Ca=i,r.ba=(function(d){switch(typeof d){case"boolean":return oE||=[0,void 0,!0];case"number":return d>0?void 0:d===0?lE||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,P1??=s,L1??=i[a+1],s=i[a+=2]));for(var o={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=i[++a]}for(l=1;s!==void 0;){let d;typeof s=="number"&&(l+=s,s=i[++a]);var c=void 0;if(s instanceof qa?d=s:(d=RE,a--),d?.i){s=i[++a],c=i;var h=a;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);l<h;l++){let u=o[l];c?n(r,l,d,c,u):e(r,l,d,u)}}return i[t]=r}function D1(t){return Array.isArray(t)?t[0]instanceof qa?t:[CE,t]:[t,void 0]}function N1(t,e){return t instanceof be?t.B:Array.isArray(t)?Ss(t,e):void 0}function _p(t,e,n,i){var r=n.h;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function vp(t,e,n,i,r){var s,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=Us(Su,_p,vp,i).ba,s||=xp(i),r)}function xp(t){var e=t[If];if(e!=null)return e;var n=Us(Su,_p,vp,t);return e=n.va?(i,r)=>P1(i,r,n):(i,r)=>{e:{w1();try{for(;E1(r)&&r.j!=4;){let u=r.i,f=n[u];if(f==null){let m=n.extensions;if(m){let y=m[u];if(y){let g=PE(y);g!=null&&(f=n[u]=g)}}}if(f==null||!f(r,i,u)){var s=r;let m=s.o;if(Ph(s),s.ua)var a=void 0;else{let y=s.h.h-m;s.h.h=m,a=S1(s.h,y)}s=void 0;var o=i,l=u,c=a;c&&((s=o[Vi]??(o[Vi]=new Af))[l]??(s[l]=[])).push(c)}}let d=uu(i);d&&(d.h=n.Ca[Fg]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Oa>0&&Oa--}h=void 0}return h},t[If]=e,t[Fg]=IE.bind(t),e}function IE(t,e,n,i){var r=this[Su],s=this[If],a=Ss(void 0,r.ba),o=uu(t);if(o){var l=!1,c=r.extensions;if(c){if(r=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=M1(f);try{l=!0,s(a,h)}finally{b1(h)}}else i?.(t,d,u)},e==null)Vh(o,r);else if(o!=null){let h=o[e];h&&r(o,e,h)}if(l){let h=0|t[Pe];if(2&h&&2048&h&&!n?.Qa)throw Error();let d=Xr(h),u=(f,m)=>{if(Hi(t,f,d)!=null){if(n?.Pa===1)return;throw Error()}m!=null&&(h=Qt(t,h,f,m,d)),delete o[f]};e==null?q_(a,0|a[Pe],(f,m)=>{u(f,m)}):u(e,Hi(a,e,d))}}}}function PE(t){var e=(t=D1(t))[0].h;if(t=t[1]){let n=xp(t),i=Us(Su,_p,vp,t).ba;return(r,s,a)=>e(r,s,a,i,n)}return e}function Mu(t,e,n){t[e]=n.j}function bu(t,e,n,i){var r,s,a=n.j;t[e]=(o,l,c)=>a(o,l,c,s||=Us(yu,Mu,bu,i).ba,r||=F1(i))}function F1(t){var e=t[Ng];if(!e){let n=Us(yu,Mu,bu,t);e=(i,r)=>U1(i,r,n),t[Ng]=e}return e}function U1(t,e,n){q_(t,0|t[Pe],(i,r)=>{if(r!=null){var s=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=D1(l))[0].j;if(l=l[1]){let h=F1(l),d=Us(yu,Mu,bu,l).ba;l=a.va?L1(d,h):(u,f,m)=>c(u,f,m,d,h)}else l=c;return a[o]=l}})(n,i);s?s(e,r,i):i<500||Na(Sf,3)}}),(t=uu(t))&&Vh(t,(i,r,s)=>{for(Ba(e,e.h.end()),i=0;i<s.length;i++)Ba(e,qf(s[i])||new Uint8Array(0))})}var LE=Vt(0);function Mr(t,e,n){if(Array.isArray(e)){var i=0|e[Pe];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&en(e,t),n&&2&t&&Object.freeze(e),e}}var O1=(t,e)=>{var n=new EE;U1(t.B,n,Us(yu,Mu,bu,e)),Ba(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.i=[t],t};function qt(t,e,n){return new qa(t,e,n)}function br(t,e,n){return new qa(t,e,n)}function ln(t,e,n){Qt(t,0|t[Pe],e,n,Xr(0|t[Pe]))}var DE=xu(function(t,e,n,i,r){if(t.j!==2)return!1;if(t=vi(t=ll(t,Ss([void 0,void 0],i),r)),r=Xr(i=0|e[Pe]),2&i)throw Error();var s=Hi(e,n,r);if(s instanceof vr)2&s.N?((s=s.da()).push(t),Qt(e,i,n,s,r)):s.Ka(t);else if(Array.isArray(s)){var a=0|s[Pe];8192&a||en(s,a|=8192),2&a&&Qt(e,i,n,s=p1(s),r),s.push(t)}else Qt(e,i,n,nl([t]),r);return!0},function(t,e,n,i,r){if(e instanceof vr)e.forEach((s,a)=>{jh(t,n,Ss([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&jh(t,n,Ss(a,i),r)}nl(e)}});function B1(t,e,n){(e=qn(e))!=null&&(Cn(t,n,5),rl(t.h,Kf(e)))}function yp(t,e,n){(e=Jf(e))!=null&&R1(t,n,e)}function k1(t,e,n){(e=Ds(e))!=null&&e!=null&&(Cn(t,n,0),hl(t.h,e))}function z1(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Cn(t,n,0),t.h.h.push(e?1:0))}function G1(t,e,n){(e=dn(e))!=null&&ul(t,n,U_(e))}function V1(t,e,n,i,r){jh(t,n,N1(e,i),r)}function Sp(t,e,n){(e=r1(e))!=null&&ul(t,n,pu(e,!0).buffer)}function H1(t,e,n){(e=J_(e))!=null&&e!=null&&(Cn(t,n,0),$a(t.h,e))}function W1(t,e,n){(e=Ds(e))!=null&&(e=parseInt(e,10),Cn(t,n,0),hl(t.h,e))}function X1(t,e,n){return(t.j===5||t.j===2)&&(e=Yr(e,0|e[Pe],n),t.j==2?cl(t,$h,e):e.push($h(t.h)),!0)}function $1(t,e,n){return t.j===0&&(ln(e,n,Xh(t.h)),!0)}function q1(t,e,n){return(t.j===0||t.j===2)&&(e=Yr(e,0|e[Pe],n),t.j==2?cl(t,xr,e):e.push(xr(t.h)),!0)}function Y1(t,e,n){return t.j===2&&(ln(e,n,(t=hp(t))===As()?void 0:t),!0)}var Ug=qt(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=Cf(i);var r=Cf(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,ln(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=qn(e))!=null&&(Cn(t,n,1),t=t.h,(n=Y_||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),rl(t,e),rl(t,n))},TE),Ht=qt(function(t,e,n){return t.j===5&&(ln(e,n,$h(t.h)),!0)},B1,_u),NE=br(X1,function(t,e,n){if((e=Mr(qn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Cn(i,r,5),rl(i.h,Kf(s)))}},_u),Mp=br(X1,function(t,e,n){if((e=Mr(qn,e,!0))!=null&&e.length)for(Cn(t,n,2),$a(t.h,4*e.length),n=0;n<e.length;n++)rl(t.h,Kf(e[n]))},_u),FE=qt(function(t,e,n){return t.j===5&&(ln(e,n,(t=$h(t.h))===0?void 0:t),!0)},B1,_u),$o=qt(function(t,e,n){return $1(t,e,n)},yp,gu),Lt=qt(function(t,e,n){return $1(t,e,n)},yp,gu),UE=br(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=Yr(e,0|e[Pe],n),t.j==2?cl(t,Xh,e):e.push(Xh(t.h)),t=!0),t},function(t,e,n){if((e=Mr(Jf,e,!1))!=null)for(let i=0;i<e.length;i++)R1(t,n,e[i])},gu),Lh=qt(function(t,e,n){return t.j!==0?e=!1:(ln(e,n,(t=Xh(t.h))===LE?void 0:t),e=!0),e},yp,gu),Zh=qt(function(t,e,n){return t.j!==0?t=!1:(ln(e,n,op(t.h,Yb)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return Vt(jo(64,i));if(Ha(i)){if(r==="string")return wf(i);if(r==="number")return n1(i)}})(e),e!=null&&e!=null)switch(Cn(t,n,0),typeof e){case"number":Ps(e,T1,t.h);break;case"bigint":n=A1(e,Yh,vE),Vr(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?Ls(e,gE):null:xE||=new Yh(0,0),Vr(t.h,n.j,n.h)}},wE),rt=qt(function(t,e,n){return t.j===0&&(ln(e,n,xr(t.h)),!0)},k1,mu),Og=br(q1,function(t,e,n){if((e=Mr(Ds,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Cn(i,r,0),hl(i.h,s))}},mu),Ya=br(q1,function(t,e,n){if((e=Mr(Ds,e,!0))!=null&&e.length){n=up(t,n);for(let i=0;i<e.length;i++)hl(t.h,e[i]);dp(t,n)}},mu),xs=qt(function(t,e,n){return t.j===0&&(ln(e,n,(t=xr(t.h))===0?void 0:t),!0)},k1,mu),We=qt(function(t,e,n){return t.j===0&&(ln(e,n,lp(t.h)),!0)},z1,C1),Es=qt(function(t,e,n){return t.j===0&&(ln(e,n,(t=lp(t.h))===!1?void 0:t),!0)},z1,C1),an=br(function(t,e,n){return t.j===2&&(t=cp(t),Yr(e,0|e[Pe],n).push(t),!0)},function(t,e,n){if((e=Mr(dn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ul(i,r,U_(s))}},pp),dr=qt(function(t,e,n){return t.j===2&&(ln(e,n,(t=cp(t))===""?void 0:t),!0)},G1,pp),se=qt(function(t,e,n){return t.j===2&&(ln(e,n,cp(t)),!0)},G1,pp),Nt=(function(t,e,n=fp){return new qa(t,e,n)})(function(t,e,n,i,r){return t.j===2&&(i=Ss(void 0,i),Yr(e,0|e[Pe],n).push(i),ll(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)V1(t,e[s],n,i,r);1&(t=0|e[Pe])||en(e,1|t)}}),_t=xu(function(t,e,n,i,r,s){if(t.j!==2)return!1;var a=0|e[Pe];return g1(e,a,s,n,Xr(a)),ll(t,e=ap(e,i,n),r),!0},V1),Ra=qt(function(t,e,n){return t.j===2&&(ln(e,n,hp(t)),!0)},Sp,vu),K1=br(function(t,e,n){return t.j===2&&(t=hp(t),Yr(e,0|e[Pe],n).push(t),!0)},function(t,e,n){if((e=Mr(r1,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&ul(i,r,pu(s,!0).buffer)}},vu),j1=qt(function(t,e,n){return t.j===0&&(ln(e,n,Wi(t.h)),!0)},H1,mp),OE=br(function(t,e,n){return(t.j===0||t.j===2)&&(e=Yr(e,0|e[Pe],n),t.j==2?cl(t,Wi,e):e.push(Wi(t.h)),!0)},function(t,e,n){if((e=Mr(J_,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Cn(i,r,0),$a(i.h,s))}},mp),BE=qt(function(t,e,n){return t.j===0&&(ln(e,n,(t=Wi(t.h))===0?void 0:t),!0)},H1,mp),Re=qt(function(t,e,n){return t.j===0&&(ln(e,n,xr(t.h)),!0)},W1,gp),Dh=qt(function(t,e,n){return t.j===0&&(ln(e,n,(t=xr(t.h))===0?void 0:t),!0)},W1,gp),kE=qt(function(t,e,n){return t.j!==0?t=!1:(ln(e,n,(function(i){return op(i,(r,s)=>{var a=-(1&r);return j_(r=(r>>>1|s<<31)^a,s>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Jf(e))!=null&&e!=null)switch(Cn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Vr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Vr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:Ls(e,bE,t.h)}},AE),Pf=class{constructor(e,n){this.h=e,this.j=n,this.i=St,this.o=ke,this.defaultValue=void 0}register(){au(this)}};function Xi(t,e){return new Pf(t,e)}function Kr(t,e){return(n,i)=>{e:{let s={oa:!0};i&&Object.assign(s,i),n=M1(n,void 0,void 0,s);try{let a=new t,o=a.B;xp(e)(o,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{b1(n)}r=void 0}return r}}function bp(t){return e=>O1(e,t)}function Eu(t){return function(){return O1(this,t)}}var zE=[0,Ra,K1,We,se],GE=[0,dr,[0,Dh,[0,Lh,xs],Dh,-1,[0,Re],Dh,-1],qt(Y1,Sp,vu)],mf,Bg=class extends be{constructor(t){super(t)}},kg=[0,dr,qt(Y1,function(t,e,n){if(e!=null){if(e instanceof be){let i=e.Ra;return void(i?(e=i(e),e!=null&&ul(t,n,pu(e,!0).buffer)):Na(Sf,3))}if(Array.isArray(e))return void Na(Sf,3)}Sp(t,e,n)},vu)],VE=[0,1,[0,12,rt,10,We],[0,7,[0,rt,-1]]],zg=globalThis.trustedTypes,HE=class{constructor(t){this.h=t}toString(){return this.h+""}};function Gg(t){var e;return mf===void 0&&(mf=(function(){var n=null;if(!zg)return n;try{let i=r=>r;n=zg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=mf)?e.createScriptURL(t):t,new HE(t)}function WE(t,...e){if(e.length===0)return Gg(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Gg(n)}var Z1=[0,rt,Re,We,-1,Ya,Re,-1,We,-1],J1=[0,Re,-1,We],Q1=class extends be{constructor(t){super(t)}},ev=[0,We,se,We,Re,-1,br(function(t,e,n){return(t.j===0||t.j===2)&&(e=Yr(e,0|e[Pe],n),t.j==2?cl(t,fE,e):e.push(xr(t.h)),!0)},function(t,e,n){if((e=Mr(Ds,e,!0))!=null&&e.length){n=up(t,n);for(let i=0;i<e.length;i++)hl(t.h,e[i]);dp(t,n)}},gp),se,-1,[0,We,-1],Re,We,-1,J1],XE=class extends be{constructor(t){super(t)}},$E=class extends be{constructor(t){super(t)}},tv=class extends be{constructor(t){super(t)}h(){return h1(this,9)}},nv=[0,3,We,-1,2,[0,[2],rt,_t,[0,j1]],[0,Re,We,Re,We,Re,4,[0,We,se,-1,We,rt,-1,We],Re,We,-4,Re,an,We,an,We,-1,rt,We,-3,[0,We,rt],[0,se,rt,-1],[0,We],[0,We,-1],[0,We,rt,-1]],[0,[3,4],se,-1,_t,[0,rt,Re],_t,[0,Re,-2]],[0],se,We],iv=[0,se,-2],Vg=class extends be{constructor(t){super(t)}},rv=[0],qE=class extends be{constructor(t){super(t)}},sv=[0,rt,We,1,We,-4],Si=class extends be{constructor(t){super(t,2)}},on={};on[336783863]=[0,se,We,-1,rt,[0,[1,2,3,4,5,6,7,8,9],_t,rv,_t,ev,_t,iv,_t,sv,_t,Z1,_t,[0,se,-2],_t,[0,se,Re],_t,nv,_t,J1],[0,se],We,[0,[1,3],[2,4],_t,[0,Ya],-1,_t,[0,an],-1,Nt,[0,se,-1]],se];var Hg=[0,Lh,-1,Es,-3,Lh,Ya,dr,xs,Lh,-1,Es,xs,Es,-2,dr];function Wt(t,e){fu(t,3,e)}function yt(t,e){fu(t,4,e)}var Yn=class extends be{constructor(t){super(t,500)}C(t){return ke(this,0,7,t)}},Qo=[-1,{}],Wg=[0,se,1,Qo],Xg=[0,se,an,Qo];function Mi(t,e){Hh(t,1,Yn,e)}function tn(t,e){fu(t,10,e)}function bt(t,e){fu(t,15,e)}var si=class extends be{constructor(t){super(t,500)}C(t){return ke(this,0,1001,t)}},av=[-500,Nt,[-500,dr,-1,an,-3,[-2,on,We],Nt,kg,xs,-1,Wg,Xg,Nt,[0,dr,Es],dr,Hg,xs,an,987,an],4,Nt,[-500,se,-1,[-1,{}],998,se],Nt,[-500,se,an,-1,[-2,{},We],997,an,-1],xs,Nt,[-500,se,an,Qo,998,an],an,xs,Wg,Xg,Nt,[0,dr,-1,Qo],an,-2,Hg,dr,-1,Es,[0,Es,BE],978,Qo,Nt,kg];si.prototype.h=Eu(av);var YE=Kr(si,av),KE=class extends be{constructor(t){super(t)}},ov=class extends be{constructor(t){super(t)}h(){return Fs(this,KE,1)}},lv=[0,Nt,[0,rt,Ht,se,-1]],wu=Kr(ov,lv),jE=class extends be{constructor(t){super(t)}},ZE=class extends be{constructor(t){super(t)}},gf=class extends be{constructor(t){super(t)}i(){return St(this,jE,2)}h(){return Fs(this,ZE,5)}},cv=Kr(class extends be{constructor(t){super(t)}},[0,an,Ya,Mp,[0,Re,[0,rt,-3],[0,Ht,-3],[0,rt,-1,[0,Nt,[0,rt,-2]]],Nt,[0,Ht,-1,se,Ht]],se,-1,Lt,Nt,[0,rt,Ht],an,Lt]),JE=class extends be{constructor(t){super(t)}},Ca=Kr(class extends be{constructor(t){super(t)}},[0,Nt,[0,Ht,-4]]),QE=class extends be{constructor(t){super(t)}},dl=Kr(class extends be{constructor(t){super(t)}},[0,Nt,[0,Ht,-4]]),ew=class extends be{constructor(t){super(t)}},tw=[0,rt,-1,Mp,Re],hv=class extends be{constructor(t){super(t)}};hv.prototype.h=Eu([0,Ht,-4,Lt]);var nw=class extends be{constructor(t){super(t)}},iw=Kr(class extends be{constructor(t){super(t)}},[0,Nt,[0,1,rt,se,lv],Lt]),rw=class extends be{constructor(t){super(t)}},sw=class extends be{constructor(t){super(t)}h(){var t=Ft(this,1,void 0,f1);return t??As()}},aw=class extends be{constructor(t){super(t)}},Nh=[1,2],ow=Kr(class extends be{constructor(t){super(t)}},[0,Nt,[0,Nh,_t,[0,Mp],_t,[0,Ra],rt,se],Lt]),Ep=class extends be{constructor(t){super(t)}},uv=[0,se,rt,Ht,an,-1],$g=class extends be{constructor(t){super(t)}},lw=[0,We,-1],Jh=class extends be{constructor(t){super(t)}h(){return u1(this,2,gr)}i(){return Rf(this,tv,6,gr)}},gr=[1,2,3,4,5,6],Qh=class extends be{constructor(t){super(t)}h(){return Ft(this,1,void 0,f1)!=null}i(){return dn(Ft(this,2))!=null}},Xt=class extends be{constructor(t){super(t)}},dv=[0,Ra,se,[0,rt,Lt,-1],[0,Zh,Lt]],$t=[0,dv,We,[0,gr,_t,sv,_t,ev,_t,Z1,_t,rv,_t,iv,_t,nv],Re],cw=bp($t),Au=class extends be{constructor(t){super(t)}},wp=[0,$t,Ht,-1,rt],hw=Xi(502141897,Au);on[502141897]=wp;var uw=Kr(class extends be{constructor(t){super(t)}},[0,[0,Re,-1,NE,OE],tw]),fv=class extends be{constructor(t){super(t)}},pv=class extends be{constructor(t){super(t)}},Lf=[0,$t,Ht,[0,$t],We],dw=Xi(508968150,pv);on[508968150]=[0,$t,wp,Lf,Ht,[0,[0,dv]]],on[508968149]=Lf;var wa=class extends be{constructor(t){super(t)}i(){return St(this,Ep,2)}h(){Je(this,2)}},mv=[0,$t,uv];on[478825465]=mv;var fw=class extends be{constructor(t){super(t)}},gv=class extends be{constructor(t){super(t)}},Ap=class extends be{constructor(t){super(t)}},Tp=class extends be{constructor(t){super(t)}},_v=class extends be{constructor(t){super(t)}},qg=[0,$t,[0,$t],mv,-1],vv=[0,$t,Ht,rt],Rp=[0,$t,Ht],xv=[0,$t,vv,Rp,Ht],pw=Xi(479097054,_v);on[479097054]=[0,$t,xv,qg],on[463370452]=qg,on[464864288]=vv;var mw=Xi(462713202,Tp);on[462713202]=xv,on[474472470]=Rp;var gw=class extends be{constructor(t){super(t)}},yv=class extends be{constructor(t){super(t)}},Sv=class extends be{constructor(t){super(t)}},Mv=class extends be{constructor(t){super(t)}},Cp=[0,$t,Ht,-1,rt],Df=[0,$t,Ht,We];Mv.prototype.h=Eu([0,$t,Rp,[0,$t],wp,Lf,Cp,Df]);var bv=class extends be{constructor(t){super(t)}},_w=Xi(456383383,bv);on[456383383]=[0,$t,uv];var Ev=class extends be{constructor(t){super(t)}},vw=Xi(476348187,Ev);on[476348187]=[0,$t,lw];var xw=class extends be{constructor(t){super(t)}},Yg=class extends be{constructor(t){super(t)}},wv=[0,Re,-1],yw=Xi(458105876,class extends be{constructor(t){super(t)}h(){var t=this.B,e=0|t[Pe],n=Tn(this,e);return t=(function(i,r,s,a){var o=Yg;!a&&Xa(i)&&(s=0|(r=i.B)[Pe]);var l=Hi(r,2);if(i=!1,l==null){if(a)return Ag();l=[]}else if(l.constructor===vr){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[Pe]):l=[];if(a){if(!l.length)return Ag();i||(i=!0,Va(l))}else i&&(i=!1,nl(l),l=p1(l));return!i&&32&s&&al(l,32),s=Qt(r,s,2,a=new vr(l,o,Jb,void 0)),i||qr(r,s),a})(this,t,e,n),!n&&Yg&&(t.Da=!0),t}});on[458105876]=[0,wv,DE,[!0,Lt,[0,se,-1,an]],[0,Ya,We,Re],We];var Av=class extends be{constructor(t){super(t)}},Sw=Xi(458105758,Av);on[458105758]=[0,$t,se,wv];var Mw=class extends be{constructor(t){super(t)}},bw=class extends be{constructor(t){super(t)}},Ew=class extends be{constructor(t){super(t)}},ww=bp([0,Nt,[0,Dh,Nt,[0,FE,-1],Es]]),Tv=class extends be{constructor(t){super(t)}},Aw=Xi(443442058,Tv);on[443442058]=[0,$t,se,rt,Ht,an,-1,We,Ht],on[514774813]=Cp;var Rv=class extends be{constructor(t){super(t)}},Tw=Xi(516587230,Rv);function Nf(t,e){return e=e?l1(e):new Ep,t.displayNamesLocale!==void 0?Je(e,1,pr(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Je(e,1),t.maxResults!==void 0?yi(e,2,t.maxResults):"maxResults"in t&&Je(e,2),t.scoreThreshold!==void 0?Oe(e,3,t.scoreThreshold):"scoreThreshold"in t&&Je(e,3),t.categoryAllowlist!==void 0?Wh(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Je(e,4),t.categoryDenylist!==void 0?Wh(e,5,t.categoryDenylist):"categoryDenylist"in t&&Je(e,5),e}function Cv(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Ip(t,e=-1,n=""){return{categories:t.map(i=>({index:ti(i,1)??0??-1,score:An(i,2)??0,categoryName:dn(Ft(i,3))??""??"",displayName:dn(Ft(i,4))??""??""})),headIndex:e,headName:n}}function Rw(t){var e={classifications:Fs(t,nw,1).map(n=>Ip(St(n,ov,4)?.h()??[],ti(n,2)??0,dn(Ft(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Mf(n)?n=Number(n):(n=ys(64,n),n=Mf(n)?Number(n):String(n)),n):Ha(n)?typeof n=="number"?Zf(n):zh(n):void 0})(Ft(t,2,void 0,Gh))!=null&&(e.timestampMs=Cv(Ft(t,2,void 0,Gh)??c1)),e}function Iv(t){var e=vs(t,3,qn),n=vs(t,2,Ds),i=vs(t,1,dn),r=vs(t,9,dn),s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=St(t,gf,4)?.i())&&(s.boundingBox={originX:ti(e,1,kr)??0,originY:ti(e,2,kr)??0,width:ti(e,3,kr)??0,height:ti(e,4,kr)??0,angle:0}),St(t,gf,4)?.h().length)for(let a of St(t,gf,4).h())s.keypoints.push({x:Ft(a,1,kr,qn)??0,y:Ft(a,2,kr,qn)??0,score:Ft(a,4,kr,qn)??0,label:dn(Ft(a,3,kr))??""});return s}function fl(t){var e=[];for(let n of Fs(t,QE,1))t={x:An(n,1)??0,y:An(n,2)??0,z:An(n,3)??0,visibility:An(n,4)??0},Ft(n,5,void 0,qn)!=null&&(t.presence=An(n,5)??0),e.push(t);return e}function Ia(t){var e=[];for(let n of Fs(t,JE,1))t={x:An(n,1)??0,y:An(n,2)??0,z:An(n,3)??0,visibility:An(n,4)??0},Ft(n,5,void 0,qn)!=null&&(t.presence=An(n,5)??0),e.push(t);return e}function Kg(t){return Array.from(t,e=>e>127?e-256:e)}function jg(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}function Zg(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}on[516587230]=[0,$t,Cp,Df,Ht],on[518928384]=Df;var Cw=class{constructor(){this.h=!1,this.j=[]}};function Aa(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),r=e==null;return e=r?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...r?{crossOriginStorage:"*"}:{}})}function ws(t,e=!1){return Aa("vision",t,e)}var Gr=class{};async function Pa(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:r}=t;return{O:i??await n(),value:r}}function Jg(t){return Je(new Ff,1,_r(t))}Gr.forMaskTracker=function(t,e=!1){return Aa("mask_tracker",t??WE``,e)},Gr.forVisionTasks=ws,Gr.forTextTasks=function(t,e=!1){return Aa("text",t,e)},Gr.forRetrievalTasks=function(t,e=!1){return Aa("retrieval",t,e)},Gr.forDecisionTasks=function(t,e=!1){return Aa("decision",t,e)},Gr.forAudioTasks=function(t,e=!1){return Aa("audio",t,e)};var Ff=class extends be{constructor(t){super(t)}},Iw=class extends be{constructor(t){super(t)}},Qg=[0,Re,2,Zh,-2,Lt,Nt,[0,Re,Lt]],Pw=class extends be{constructor(t){super(t)}},Lw=class extends be{constructor(t){super(t)}};function Uf(t,e){return Je(t,1,_r(e))}function Of(t,e){return Je(t,2,_r(e))}var Bf=class extends be{constructor(t){super(t)}},eu=[3,4,5,6,7],Dw=class extends be{constructor(t){super(t)}},Pv=class extends be{constructor(t){super(t)}};Pv.prototype.h=Eu([0,[0,Re,se,-3,Re],[0,eu,Re,-1,_t,[0,Re,se,Zh],_t,Qg,_t,[0,1,Qg],_t,[0,Re],_t,[0,Re,se,Zh]]]);var Nw=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.na>0?setTimeout(()=>{r.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&r?r.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},Fw=class extends be{constructor(t){super(t,38)}},e_=[-4,{},VE,Re,GE],t_=[0,se,Re,1,se,-1,Re,1,Re,1,Lt],n_=[0,Re,se,-2],i_=[0,se,Re],r_=[0,se,Re],s_=[0,We,-3],a_=[0,Re,se,-1,Lt,rt,-1,se,-5,Nt,[0,se,-4],-1,We,[0,We,-3],Re],Uw=class extends be{constructor(t){super(t,19)}},Ow=bp([-19,{},[0,Re,1,[0,se,-6,Lt,rt,se,-1,Lt],1,[0,se,1,se,-5],se,-1,[0,Re,se,-8],[0,se,-3],[0,se,Re,se,-2],[0,se,-1,Re,se,-1,Re,se,-1,[0,Nt,[0,se,-1],We,se,-5],[0,Re,We,rt,-2]],Lt,[0,se,-3,Lt,rt,se,-1],[0,Re,se,-1],[0,se,-9],[0,se,-6,Re,se,1,se,We,Re,-1,We,se,-2,Re,se,Re,se,rt,-1],1,[0,Re],1,[0,se,-4],1,t_,[0,[1,2,3,4,5,6],_t,t_,_t,i_,_t,r_,_t,[0,Re],_t,a_,_t,n_],i_,r_,a_,[0,[0,Re,se,-1,Lt,rt,-1,se,-4,Nt,[0,se,-4],-1,1,s_],[0,Re,se,-1,Lt,rt,-1,se,-4,s_]],n_,[0,se,[0,rt,-3,Re],Re,-2,[0,rt,-1],We],4,[0,se,Re,se,-1,Lt,Re,se,-1,Re,rt,-1]],Re,Nt,[-38,{},$o,se,Nt,[0,se,-1],Ra,1,Ra,[0,an,-1,Og,UE,-1],se,[0,rt,se,-1],We,rt,Lt,se,-1,kE,zE,$o,Ra,Re,Og,Lt,-1,[0,Re,-1],se,We,se,Ya,se,-1,Ug,1,Ug,e_,We,[0,Re,[0,Ht,rt,-2],[0,Ht]],[0,Re,Lt],se],$o,K1,se,-1,$o,Re,-1,[0,We,-1,Re,We],[0,Lt,-1,se],[0,$o,We,Lt],Lt,1,j1,1,e_]),Bw=class{constructor(t){this.j=[],this.o=new Nw,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var r=new Uw;return Tf(r=Je(r,2,_r(1786)),3,i)})(n),n=Ow(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},tu=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function kf(t,e){var n=new Pv;n=ke(n,0,1,t.A),n=ke(n,0,2,e),e=Je(e=new Fw,6,ou(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function o_(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=Of(Uf(new Bf,t.D),1);n=Lv(t,n),kf(t,i=mr(i,4,eu,n)),t.i=e}function Lv(t,e){var n=new Iw;return t=Je(n,1,_r(t.F)),t=Ih(t=Je(t,7,df(e.S)),5,e.T),t=Ih(t,6,e.Z),e.W>0&&Ih(t,4,e.Y/e.W),e.V!==0&&(n=Je(n=Jg(3),2,df(e.V)),Hh(t,8,Ff,n)),e.X!==0&&(e=Je(n=Jg(4),2,df(e.X)),Hh(t,8,Ff,e)),t}var kw=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new tu,this.i=new tu,this.m=new Bw(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new Dw,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=Je(t,1,_r(e)),t=Je(t,2,pr("")),t=Je(t,3,pr("")),t=Je(t,4,pr("1.5.0")),t=Je(t,5,pr("")),this.A=Je(t,6,_r((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new Lw;t=Ih(t=Je(t,1,_r(this.F)),3,performance.now()-this.u),kf(this,t=mr(Of(Uf(new Bf,this.D),0),3,eu,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),o_(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};o_(this,t);var e=new Pw;e=ke(e,0,2,t=Lv(this,t)),kf(this,e=mr(t=Of(Uf(new Bf,this.D),2),5,eu,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function Dv(t,e,n){return new kw(t,e,n)}function Nv(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function el(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function Fv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function _f(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function zw(t,e,n,i,r){if(t=await(async function(s,a,o,l){try{var c=await s.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((s=el(h))==="TypeError"||s==="SyntaxError")throw h;return void(s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){el(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(Fv(r)),i=!0,await t.close()}catch(s){if(i||typeof t.abort!="function"||await t.abort(s).catch(()=>{}),(r=el(s))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,s)}}}async function Uv(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var r=Nv();if(!r)return _f(t,i);var s=await(async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(c){if((a=el(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(c){return(a=el(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"})}})(r,e);return s.status==="unavailable"?_f(t,i):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(i=await _f(t,i),await zw(r,t,e,n,i),i)}function Pp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function l_(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Lp(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ue(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function Ov(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=Lp(e);return!t.i||i===t.l.canvas.width&&r===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=r),[i,r]}function c_(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.l.stringToNewUTF8(e[r]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.l._free(r);t.l._free(e)}function ki(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function zr(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var Bv=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:Pp()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,r){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ue(this,i||"input_audio",s=>{Ue(this,r=r||"audio_header",a=>{this.l._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){ki(this,"__graph_config__",e=>{t(e)}),Ue(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.j!==s&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(s),this.j=s),this.l.HEAPF32.set(t,this.h/4),Ue(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){Ue(this,e,i=>{var[r,s]=Ov(this,t,i);this.l._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){Ue(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ue(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ue(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ue(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ue(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ue(this,e,i=>{Ue(this,t,r=>{this.l._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){Ue(this,e,i=>{c_(this,Object.keys(t),r=>{c_(this,Object.values(t),s=>{this.l._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ue(this,n,r=>{Ue(this,e,s=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,s,r,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Ue(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(r,s);this.l._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(r,s);this.l._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(r,s);this.l._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(r,s);this.l._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(r,s);this.l._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ue(this,s,a=>{this.l._addStringVectorEntry(r,a)});this.l._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ue(this,e,n=>{Ue(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ue(this,n,i=>{Ue(this,e,r=>{var s=this.l._malloc(t.length);this.l.HEAPU8.set(t,s),this.l._addProtoToInputSidePacket(s,t.length,r,i),this.l._free(s)})})}addBoolVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(i,r);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(i,r);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(i,r);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(i,r);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(i,r);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ue(this,r,s=>{this.l._addStringVectorEntry(i,s)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){ki(this,t,e),Ue(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){zr(this,t,e),Ue(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){ki(this,t,e),Ue(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){zr(this,t,e),Ue(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ki(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),Ue(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},kv=async(t,e,n,i,r)=>{if(e&&await l_(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var s,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await l_(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let d=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,r&&r.crossOriginStorage!==void 0&&r.crossOriginStorage!==!1&&!r.instantiateWasm&&!l?.instantiateWasm){let f=r,m=typeof f.locateFile=="function"?y=>f.locateFile(y):void 0;(s=await(async function(y){var g=y.scope===!1?void 0:y.scope;if(g!==void 0&&Nv()){if(y.wasmHash){var _=(function(T,S){var p=T?.split(/[?#]/)[0],M=p?.slice(p.lastIndexOf("/")+1),D=M&&/\.m?js$/.test(M)?M.replace(/\.m?js$/,".wasm"):"module.wasm";return S?S(D):T&&p!==void 0?(T=T.slice(p.length),M&&/\.m?js$/.test(M)?`${p.replace(/\.m?js$/,".wasm")}${T}`:`${p.slice(0,p.lastIndexOf("/")+1)}${D}${T}`):D})(y.La,y.locateFile);y=await Uv(_,y.wasmHash,g,"Failed to fetch Wasm binary:");var w,A=await WebAssembly.compile(Fv(y)),b=!1;return(y=new Promise((T,S)=>{w=S})).catch(()=>{}),{instantiateWasm:(T,S)=>{var p=A;return b||!p||(async()=>{try{let M=await WebAssembly.instantiate(p,T);b||S(M,p)}catch(M){b||w?.(M)}finally{A=w=void 0}})(),{}},Ea:y,cancel(){b=!0,A=w=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:r.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:m}))&&(r={...f,...m?{locateFile:m}:{},instantiateWasm:s.instantiateWasm})}l&&r&&(l.locateFile=r.locateFile,r.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=r.mainScriptUrlOrBlob),r.instantiateWasm&&(l.instantiateWasm=r.instantiateWasm));let u=d(l??r);var c=s?await Promise.race([u,s.Ea]):await u}finally{s?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function zv(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function Gv(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var Gw=zv(Gv(Bv)),Vw=class extends Gw{};async function Hw(t,e,n,i){return(function(r,s){s=s.runningMode??"";var a=r.h.ha();r.j=Dv(r.D(),s,a)})(t=await kv(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Fh(t,e,n,i){return Hw(t,e,n,i)}function Th(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),zf(t,`/${n}`)}function zf(t,e){var n=St(t.baseOptions,Qh,1)||new Qh;typeof e=="string"?(Je(n,2,pr(e)),Je(n,1)):e instanceof Uint8Array&&(Je(n,1,ou(e,!1)),Je(n,2)),ke(t.baseOptions,0,1,n)}function h_(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Ne(t,e){t.H=Math.max(t.H,e)}function Dp(t,e){t.F=new Yn,ni(t.F,2,"PassThroughCalculator"),Wt(t.F,"free_memory"),yt(t.F,"free_memory_unused_out"),tn(e,"free_memory"),Mi(e,t.F)}function nu(t,e){Wt(t.F,e),yt(t.F,e+"_unused_out")}function Np(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var iu=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var r=t.baseOptions?(function(s){var a=s.crossOriginStorage===!1?void 0:s.crossOriginStorage;if(s.modelAssetSha256!==void 0){if(typeof s.modelAssetSha256!="string"||s.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var o=s.modelAssetSha256.toLowerCase()}var l=!!s.modelAssetPath;if(s=!!s.modelAssetBuffer,o!==void 0&&!l)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(s)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!l)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(o===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:o,scope:a}})(t.baseOptions):{};if(e){let s=t.baseOptions||{};if(!(St(this.baseOptions,Qh,1)?.h()||St(this.baseOptions,Qh,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,l,c=!1){var h=St(o.baseOptions,Jh,3);if(!h){var d=h=new Jh,u=new Vg;mr(d,4,gr,u)}"delegate"in l&&(l.delegate==="GPU"?(l=h,d=new Q1,mr(l,2,gr,d)):(l=h,d=new Vg,mr(l,4,gr,d))),c&&(c=h.i(),l=h.h()||c?.h()===!0,c=new tv,l?ke(c,0,9,l=new $E):ke(c,0,8,l=new XE),mr(h,6,gr,c)),ke(o.baseOptions,0,3,h)})(this,s,i);let a=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return r.scope!==void 0&&r.wa!==void 0?Uv(s.modelAssetPath.toString(),r.wa,r.scope).then(o=>{Th(this,o,a),this.o(),this.J()}):fetch(s.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${o.status})`)}).then(o=>{Th(this,new Uint8Array(o),a),this.o(),this.J()});if(s.modelAssetBuffer instanceof Uint8Array)n?Th(this,s.modelAssetBuffer,a):zf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(o){for(var l=[],c=0;;){let{done:h,value:d}=await o.read();if(h)break;l.push(d),c+=d.length}if(l.length===0)return new Uint8Array(0);if(l.length===1)return l[0];o=new Uint8Array(c),c=0;for(let h of l)o.set(h,c),c+=h.length;return o})(s.modelAssetBuffer).then(o=>{n?Th(this,o,a):zf(this,o),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=YE(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,h_(this)}finishProcessing(t){this.h.finishProcessing(),h_(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};iu.prototype.close=iu.prototype.close;var Ww=["shader-f16","subgroups"],Xw=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];async function $w(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var r=globalThis.Module;return typeof r=="object"&&r!=null&&i.push(r),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(s){return!!s.isFallbackAdapter||(s=s.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${s?.vendor??""} ${s?.architecture??""} ${s?.description??""}`))})(i))return!1;e={};let r=i.limits;for(let s of Xw){let a=r[s];typeof a=="number"&&(e[s]=a)}if(!(n=await i.requestDevice({requiredFeatures:Ww.filter(s=>i.features.has(s)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function Rn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}var Gf=class{constructor(e,n,i,r){this.h=e,this.j=n,this.o=i,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function u_(t,e,n){var i=t.h;if(n=Rn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function d_(t,e){var n=t.h,i=Rn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=Rn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=Rn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Gf(n,i,r,s)}function Fp(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function pl(t,e,n,i){return Fp(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=d_(t,!0)),n=t.m):(t.F||(t.F=d_(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function Hr(t,e,n){return Fp(t,e),t=Rn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Tu(t,e,n){Fp(t,e),t.D||(t.D=Rn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Up(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Os=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=Rn(t.createProgram(),"Failed to create WebGL program"),this.U=u_(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=u_(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},qw=class extends Os{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=Hr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Hr(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=Rn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=Rn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=Rn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},Yw=class extends Os{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Hr(this,t),t.activeTexture(t.TEXTURE2),this.u=Hr(this,t)}o(){super.o();var t=this.h;this.L=Rn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=Rn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=Rn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function fr(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Vf(t){var e=fr(t,1);if(!e){if(e=fr(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=ka(t);var n=Op(t);if(Tu(n,i,Vv(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Vv(t){var e=fr(t,2);if(!e){let n=ka(t);e=Wv(t);let i=Vf(t),r=Hv(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),Hf(t)}return e}function ka(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Rn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Hv(t){if(t=ka(t),!Rh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Rh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Rh=t.R16F}return Rh}function Op(t){return t.o||(t.o=new Os),t.o}function Wv(t){var e=ka(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=fr(t,2);return n||(n=Hr(Op(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Hf(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Rh,Jt=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=r,this.width=s,this.height=a,this.m&&--f_===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!fr(this,0)}H(){return!!fr(this,1)}D(){return!!fr(this,2)}A(){return(e=fr(t=this,0))||(e=Vf(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return Vf(this)}j(){return Vv(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=ka(this),r=Op(this);i.activeTexture(i.TEXTURE1),n=Hr(r,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=Hv(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Tu(r,i,n),pl(r,i,!1,()=>{Wv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Hf(this)}),Up(r),Hf(this)}}t.push(n)}return new Jt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&ka(this).deleteTexture(fr(this,2)),f_=-1}};Jt.prototype.close=Jt.prototype.close,Jt.prototype.clone=Jt.prototype.F,Jt.prototype.getAsWebGLTexture=Jt.prototype.j,Jt.prototype.getAsFloat32Array=Jt.prototype.u,Jt.prototype.getAsUint8Array=Jt.prototype.A,Jt.prototype.hasWebGLTexture=Jt.prototype.D,Jt.prototype.hasFloat32Array=Jt.prototype.H,Jt.prototype.hasUint8Array=Jt.prototype.J;var f_=250,Kw={color:"white",lineWidth:4,radius:6};function vf(t){return{...Kw,fillColor:(t=t||{}).color,...t}}function hr(t,e){return t instanceof Function?t(e):t}function p_(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function qo(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function sl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function m_(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new Os;let r=sl(t);n((t=new Jt([i],e.v,!1,r.canvas,t.o,e.width,e.height)).j()),t.close()}}function g_(t,e,n,i){var r=(function(o){return o.h||(o.h=new qw),o.h})(t),s=sl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;pl(r,s,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.G&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[y,g]of f){f=y;let _=g,w=m.next();if(w.done)return!1;let[A,b]=w.value;if(f!==A||_[0]!==b[0]||_[1]!==b[1]||_[2]!==b[2]||_[3]!==b[3])return!1}return!!m.next().done})(l.G,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v);else{l.G=d;let f=Array(1024).fill(0);d.forEach((m,y)=>{if(m.length!==4)throw Error(`Color at index ${y} is not a four-channel value.`);f[4*y]=m[0],f[4*y+1]=m[1],f[4*y+2]=m[2],f[4*y+3]=m[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);var o=r.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function __(t,e,n,i){var r=sl(t),s=(function(l){return l.j||(l.j=new Yw),l.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;pl(s,r,!0,()=>{var l=s.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,s.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,s.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(l=s.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var Ln=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=qo(this);e=vf(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=hr(e.fillColor,{index:r,from:s}),n.strokeStyle=hr(e.color,{index:r,from:s}),n.lineWidth=hr(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,hr(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}u(t,e,n){if(t&&e){var i=qo(this);n=vf(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=hr(n.color,{index:s,from:e,to:o}),i.lineWidth=hr(n.lineWidth,{index:s,from:e,to:o}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(o.x*r.width,o.y*r.height)),++s,i.stroke()}i.restore()}}D(t,e){var n=qo(this);e=vf(e),n.save(),n.beginPath(),n.lineWidth=hr(e.lineWidth,{}),n.strokeStyle=hr(e.color,{}),n.fillStyle=hr(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,r,s,a){var o=sl(i);m_(i,r,l=>{g_(i,l,s,a),(l=qo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):g_(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,r,s,a){var o=sl(i);m_(i,r,l=>{__(i,l,s,a),(l=qo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):__(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function zi(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Xv(t){var e=zi(t,0);if(!e){e=za(t);let n=Ru(t),i=new Uint8Array(t.width*t.height*4);Tu(n,e,Uh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),Up(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Uh(t){var e=zi(t,2);if(!e){let n=za(t);e=Oh(t);let i=zi(t,1)||Xv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Zo(t)}return e}function za(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=Rn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Ru(t){return t.i||(t.i=new Os),t.i}function Oh(t){var e=za(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=zi(t,2);return n||(n=Hr(Ru(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Zo(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function v_(t){var e=za(t);return pl(Ru(t),e,!0,()=>(function(n,i){var r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();var s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}Ln.prototype.close=Ln.prototype.close,Ln.prototype.drawConfidenceMask=Ln.prototype.F,Ln.prototype.drawCategoryMask=Ln.prototype.m,Ln.prototype.drawBoundingBox=Ln.prototype.D,Ln.prototype.drawConnectors=Ln.prototype.u,Ln.prototype.drawLandmarks=Ln.prototype.A,Ln.lerp=function(t,e,n,i,r){return p_(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},Ln.clamp=p_;var un=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=r,this.width=s,this.height=a,(this.v||this.o)&&--x_===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!zi(this,0)}m(){return!!zi(this,1)}D(){return!!zi(this,2)}H(){return Xv(this)}A(){var t=zi(this,1);return t||(Uh(this),Oh(this),t=v_(this),Zo(this),this.h.push(t),this.v=!0),t}u(){return Uh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=za(this),r=Ru(this);i.activeTexture(i.TEXTURE1),n=Hr(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Tu(r,i,n),pl(r,i,!1,()=>{Oh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Zo(this)}),Up(r),Zo(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Uh(this),Oh(this),n=v_(this),Zo(this)}t.push(n)}return new un(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&zi(this,1).close(),this.o&&za(this).deleteTexture(zi(this,2)),x_=-1}};un.prototype.close=un.prototype.close,un.prototype.clone=un.prototype.F,un.prototype.getAsWebGLTexture=un.prototype.u,un.prototype.getAsImageBitmap=un.prototype.A,un.prototype.getAsImageData=un.prototype.H,un.prototype.hasWebGLTexture=un.prototype.D,un.prototype.hasImageBitmap=un.prototype.m,un.prototype.hasImageData=un.prototype.J;var x_=250;function bi(...t){return t.map(([e,n])=>({start:e,end:n}))}var y_,jw=Gv((y_=zv(Bv),class extends y_{get qa(){return this.l}Ba(t,e,n){Ue(this,e,i=>{var[r,s]=Ov(this,t,i);this.qa._addBoundTextureAsImageToStream(i,r,s,n)})}sa(t,e){ki(this,t,e),Ue(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){zr(this,t,e),Ue(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),$i=class extends jw{};async function Bp(t,e,n){return Fh(t,n.canvas??(Pp()?void 0:document.createElement("canvas")),e,n)}async function qi(t,e,n){var{O:i,value:r}=await Pa(e,n,()=>ws());return Bp(t,i,r)}async function Yi(t,e,n){var{O:i,value:r}=await Pa(e,n,()=>ws());return Bp(t,i,{baseOptions:{modelAssetBuffer:r}})}async function Ki(t,e,n){var{O:i,value:r}=await Pa(e,n,()=>ws());return Bp(t,i,{baseOptions:{modelAssetPath:r}})}function $v(t,e,n,i){if(t.j&&i!==void 0){var r=St(t.baseOptions,Jh,3);r?.h()||r?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(r=new hv,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Oe(r,1,(s.left+s.right)/2),Oe(r,2,(s.top+s.bottom)/2),Oe(r,4,s.right-s.left),Oe(r,3,s.bottom-s.top)}else Oe(r,1,.5),Oe(r,2,.5),Oe(r,4,1),Oe(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Oe(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[s,a]=Lp(e);n=An(r,4)*s/a,Oe(r,4,An(r,3)*a/s),Oe(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function ji(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$v(t,e,n,t.H+1)}function Zi(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$v(t,e,n,i)}function ru(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new Jt([r],n,!1,t.h.l.canvas,t.U,s,e),i?t.F():t}var ii=class extends iu{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new Os,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",Je(this.baseOptions,2,kh(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};ii.prototype.close=ii.prototype.close;var Jn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},ke(t=this.i=new Au,0,1,e=new Xt),Oe(this.i,2,.5),Oe(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Oe(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Oe(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},ji(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Zi(this,t,n,e),this.m}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect_in"),bt(t,"detections");var e=new Si;Sr(e,hw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect_in"),yt(n,"DETECTIONS:detections"),n.C(e),Mi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=cv(s),this.m.detections.push(Iv(i));Ne(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Jn.prototype.detectForVideo=Jn.prototype.A,Jn.prototype.detect=Jn.prototype.u,Jn.prototype.setOptions=Jn.prototype.C,Jn.createFromModelPath=function(t,e){return Ki(Jn,t,e)},Jn.createFromModelBuffer=function(t,e){return Yi(Jn,t,e)},Jn.createFromOptions=function(t,e){return qi(Jn,t,e)};var kp=bi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),zp=bi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Gp=bi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),qv=bi([474,475],[475,476],[476,477],[477,474]),Vp=bi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Hp=bi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Yv=bi([469,470],[470,471],[471,472],[472,469]),Wp=bi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Kv=[...kp,...zp,...Gp,...Vp,...Hp,...Wp],jv=bi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function S_(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var pt=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,ke(t=this.i=new pv,0,1,e=new Xt),this.A=new fv,ke(this.i,0,3,this.A),this.u=new Au,ke(this.i,0,2,this.u),yi(this.u,4,1),Oe(this.u,2,.5),Oe(this.A,2,.5),Oe(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numFaces"in t&&yi(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Oe(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Oe(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Oe(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return S_(this),ji(this,t,e),this.m}I(t,e,n){return S_(this),Zi(this,t,n,e),this.m}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect"),bt(t,"face_landmarks");var e=new Si;Sr(e,dw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Mi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=dl(s),this.m.faceLandmarks.push(fl(i));Ne(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ne(this,i)}),this.outputFaceBlendshapes&&(bt(t,"blendshapes"),yt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=wu(s),this.m.faceBlendshapes.push(Ip(i.h()??[]));Ne(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ne(this,i)})),this.outputFacialTransformationMatrixes&&(bt(t,"face_geometry"),yt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=St(i=uw(s),ew,2))&&this.m.facialTransformationMatrixes.push({rows:ti(i,1)??0??0,columns:ti(i,2)??0??0,data:vs(i,3,qn).slice()??[]});Ne(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ne(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};pt.prototype.detectForVideo=pt.prototype.I,pt.prototype.detect=pt.prototype.G,pt.prototype.setOptions=pt.prototype.C,pt.createFromModelPath=function(t,e){return Ki(pt,t,e)},pt.createFromModelBuffer=function(t,e){return Yi(pt,t,e)},pt.createFromOptions=function(t,e){return qi(pt,t,e)},pt.FACE_LANDMARKS_LIPS=kp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",pt.FACE_LANDMARKS_LIPS),pt.FACE_LANDMARKS_LEFT_EYE=zp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",pt.FACE_LANDMARKS_LEFT_EYE),pt.FACE_LANDMARKS_LEFT_EYEBROW=Gp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",pt.FACE_LANDMARKS_LEFT_EYEBROW),pt.FACE_LANDMARKS_LEFT_IRIS=qv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",pt.FACE_LANDMARKS_LEFT_IRIS),pt.FACE_LANDMARKS_RIGHT_EYE=Vp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",pt.FACE_LANDMARKS_RIGHT_EYE),pt.FACE_LANDMARKS_RIGHT_EYEBROW=Hp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",pt.FACE_LANDMARKS_RIGHT_EYEBROW),pt.FACE_LANDMARKS_RIGHT_IRIS=Yv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",pt.FACE_LANDMARKS_RIGHT_IRIS),pt.FACE_LANDMARKS_FACE_OVAL=Wp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",pt.FACE_LANDMARKS_FACE_OVAL),pt.FACE_LANDMARKS_CONTOURS=Kv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",pt.FACE_LANDMARKS_CONTOURS),pt.FACE_LANDMARKS_TESSELATION=jv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",pt.FACE_LANDMARKS_TESSELATION);var Xp=bi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function M_(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function b_(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function E_(t,e=!0){var n=[];for(let r of t){var i=wu(r);t=[];for(let s of i.h())i=e&&ti(s,1)!=null?ti(s,1)??0:-1,t.push({score:An(s,2)??0,index:i,categoryName:dn(Ft(s,3))??""??"",displayName:dn(Ft(s,4))??""??""});n.push(t)}return n}var Dn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ke(t=this.m=new _v,0,1,e=new Xt),this.A=new Tp,ke(this.m,0,2,this.A),this.G=new Ap,ke(this.A,0,3,this.G),this.u=new gv,ke(this.A,0,2,this.u),this.i=new fw,ke(this.m,0,3,this.i),yi(this.u,3,1),Oe(this.u,2,.5),Oe(this.A,4,.5),Oe(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return St(this.m,Xt,1)}set baseOptions(t){ke(this.m,0,1,t)}C(t){if("numHands"in t&&yi(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Oe(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Oe(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Oe(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new wa,n=e,i=Nf(t.cannedGesturesClassifierOptions,St(this.i,wa,3)?.i());ke(n,0,2,i),ke(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&St(this.i,wa,3)?.h();return t.customGesturesClassifierOptions?(ke(n=e=new wa,0,2,i=Nf(t.customGesturesClassifierOptions,St(this.i,wa,4)?.i())),ke(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&St(this.i,wa,4)?.h(),this.v(t)}I(t,e){return M_(this),ji(this,t,e),b_(this)}M(t,e,n){return M_(this),Zi(this,t,n,e),b_(this)}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect"),bt(t,"hand_gestures"),bt(t,"hand_landmarks"),bt(t,"world_hand_landmarks"),bt(t,"handedness");var e=new Si;Sr(e,pw,this.m);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"HAND_GESTURES:hand_gestures"),yt(n,"LANDMARKS:hand_landmarks"),yt(n,"WORLD_LANDMARKS:world_hand_landmarks"),yt(n,"HANDEDNESS:handedness"),n.C(e),Mi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=dl(s),this.landmarks.push(fl(i));Ne(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Ca(s),this.worldLandmarks.push(Ia(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...E_(i,!1)),Ne(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...E_(i)),Ne(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function w_(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Dn.prototype.recognizeForVideo=Dn.prototype.M,Dn.prototype.recognize=Dn.prototype.I,Dn.prototype.setOptions=Dn.prototype.C,Dn.createFromModelPath=function(t,e){return Ki(Dn,t,e)},Dn.createFromModelBuffer=function(t,e){return Yi(Dn,t,e)},Dn.createFromOptions=function(t,e){return qi(Dn,t,e)},Dn.HAND_CONNECTIONS=Xp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Dn.HAND_CONNECTIONS);var Nn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ke(t=this.i=new Tp,0,1,e=new Xt),this.u=new Ap,ke(this.i,0,3,this.u),this.m=new gv,ke(this.i,0,2,this.m),yi(this.m,3,1),Oe(this.m,2,.5),Oe(this.u,2,.5),Oe(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numHands"in t&&yi(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Oe(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Oe(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Oe(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ji(this,t,e),w_(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Zi(this,t,n,e),w_(this)}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect"),bt(t,"hand_landmarks"),bt(t,"world_hand_landmarks"),bt(t,"handedness");var e=new Si;Sr(e,mw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"LANDMARKS:hand_landmarks"),yt(n,"WORLD_LANDMARKS:world_hand_landmarks"),yt(n,"HANDEDNESS:handedness"),n.C(e),Mi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=dl(s),this.landmarks.push(fl(i));Ne(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Ca(s),this.worldLandmarks.push(Ia(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,o=[];for(let l of i){i=wu(l);let c=[];for(let h of i.h())c.push({score:An(h,2)??0,index:ti(h,1)??0??-1,categoryName:dn(Ft(h,3))??""??"",displayName:dn(Ft(h,4))??""??""});o.push(c)}a.call(s,...o),Ne(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.A,Nn.prototype.setOptions=Nn.prototype.C,Nn.createFromModelPath=function(t,e){return Ki(Nn,t,e)},Nn.createFromModelBuffer=function(t,e){return Yi(Nn,t,e)},Nn.createFromOptions=function(t,e){return qi(Nn,t,e)},Nn.HAND_CONNECTIONS=Xp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Nn.HAND_CONNECTIONS);var Zv=bi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function A_(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function T_(t){try{if(!t.G)return t.i;t.G(t.i)}finally{Np(t)}}function Ch(t,e){t=dl(t),e.push(fl(t))}var dt=class extends ii{constructor(t,e){super(new $i(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,ke(t=this.m=new Mv,0,1,e=new Xt),this.M=new Ap,ke(this.m,0,2,this.M),this.ya=new gw,ke(this.m,0,3,this.ya),this.u=new Au,ke(this.m,0,4,this.u),this.I=new fv,ke(this.m,0,5,this.I),this.A=new yv,ke(this.m,0,6,this.A),this.R=new Sv,ke(this.m,0,7,this.R),Oe(this.u,2,.5),Oe(this.u,3,.3),Oe(this.I,2,.5),Oe(this.A,2,.5),Oe(this.A,3,.3),Oe(this.R,2,.5),Oe(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return St(this.m,Xt,1)}set baseOptions(t){ke(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Oe(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Oe(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Oe(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Oe(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Oe(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Oe(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Oe(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,A_(this),ji(this,t,i),T_(this)}xa(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,A_(this),Zi(this,t,r,e),T_(this)}o(){var t=new si;tn(t,"input_frames_image"),bt(t,"pose_landmarks"),bt(t,"pose_world_landmarks"),bt(t,"face_landmarks"),bt(t,"left_hand_landmarks"),bt(t,"left_hand_world_landmarks"),bt(t,"right_hand_landmarks"),bt(t,"right_hand_world_landmarks");var e=new Si,n=new Bg;ni(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))Je(r,2,du(s,0,il));else{if(!(typeof s=="string"||s instanceof Gi||$f(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ta(r,2,ou(s,!1),As())}})(n,this.m.h());var i=new Yn;ni(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Hh(i,8,Bg,n),Wt(i,"IMAGE:input_frames_image"),yt(i,"POSE_LANDMARKS:pose_landmarks"),yt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),yt(i,"FACE_LANDMARKS:face_landmarks"),yt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),yt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),yt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),yt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Mi(t,i),Dp(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{Ch(r,this.i.poseLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=Ca(r),a.push(Ia(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{Ne(this,r)}),this.outputPoseSegmentationMasks&&(yt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),nu(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[ru(this,r,!0,!this.G)],Ne(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],Ne(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{Ch(r,this.i.faceLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{Ne(this,r)}),this.outputFaceBlendshapes&&(bt(t,"extra_blendshapes"),yt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=wu(r),a.push(Ip(r.h()??[]))),Ne(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{Ne(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{Ch(r,this.i.leftHandLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=Ca(r),a.push(Ia(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{Ch(r,this.i.rightHandLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=Ca(r),a.push(Ia(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{Ne(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};dt.prototype.detectForVideo=dt.prototype.xa,dt.prototype.detect=dt.prototype.ea,dt.prototype.setOptions=dt.prototype.C,dt.createFromModelPath=function(t,e){return Ki(dt,t,e)},dt.createFromModelBuffer=function(t,e){return Yi(dt,t,e)},dt.createFromOptions=function(t,e){return qi(dt,t,e)},dt.HAND_CONNECTIONS=Xp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",dt.HAND_CONNECTIONS),dt.POSE_CONNECTIONS=Zv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",dt.POSE_CONNECTIONS),dt.FACE_LANDMARKS_LIPS=kp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",dt.FACE_LANDMARKS_LIPS),dt.FACE_LANDMARKS_LEFT_EYE=zp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",dt.FACE_LANDMARKS_LEFT_EYE),dt.FACE_LANDMARKS_LEFT_EYEBROW=Gp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",dt.FACE_LANDMARKS_LEFT_EYEBROW),dt.FACE_LANDMARKS_LEFT_IRIS=qv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",dt.FACE_LANDMARKS_LEFT_IRIS),dt.FACE_LANDMARKS_RIGHT_EYE=Vp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",dt.FACE_LANDMARKS_RIGHT_EYE),dt.FACE_LANDMARKS_RIGHT_EYEBROW=Hp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",dt.FACE_LANDMARKS_RIGHT_EYEBROW),dt.FACE_LANDMARKS_RIGHT_IRIS=Yv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",dt.FACE_LANDMARKS_RIGHT_IRIS),dt.FACE_LANDMARKS_FACE_OVAL=Wp,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",dt.FACE_LANDMARKS_FACE_OVAL),dt.FACE_LANDMARKS_CONTOURS=Kv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",dt.FACE_LANDMARKS_CONTOURS),dt.FACE_LANDMARKS_TESSELATION=jv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",dt.FACE_LANDMARKS_TESSELATION);var Qn=class extends ii{constructor(t,e){super(new $i(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},ke(t=this.i=new bv,0,1,e=new Xt)}D(){return"ImageClassifier"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return ke(this.i,0,2,Nf(t,St(this.i,Ep,2))),this.v(t)}u(t,e){return this.m={classifications:[]},ji(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},Zi(this,t,n,e),this.m}o(){var t=new si;tn(t,"input_image"),tn(t,"norm_rect"),bt(t,"classifications");var e=new Si;Sr(e,_w,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Wt(n,"IMAGE:input_image"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"CLASSIFICATIONS:classifications"),n.C(e),Mi(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=Rw(iw(i)),Ne(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Qn.prototype.classifyForVideo=Qn.prototype.A,Qn.prototype.classify=Qn.prototype.u,Qn.prototype.setOptions=Qn.prototype.C,Qn.createFromModelPath=function(t,e){return Ki(Qn,t,e)},Qn.createFromModelBuffer=function(t,e){return Yi(Qn,t,e)},Qn.createFromOptions=function(t,e){return qi(Qn,t,e)};var $n=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!0),this.i=new Ev,this.embeddings={embeddings:[]},ke(t=this.i,0,1,e=new Xt)}D(){return"ImageEmbedder"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){var e=this.i,n=St(this.i,$g,2);return n=n?l1(n):new $g,t.l2Normalize!==void 0?Je(n,1,kh(t.l2Normalize)):"l2Normalize"in t&&Je(n,1),t.quantize!==void 0?Je(n,2,kh(t.quantize)):"quantize"in t&&Je(n,2),ke(e,0,2,n),this.v(t)}m(t,e){return ji(this,t,e),this.embeddings}u(t,e,n){return Zi(this,t,n,e),this.embeddings}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect"),bt(t,"embeddings_out");var e=new Si;Sr(e,vw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"EMBEDDINGS:embeddings_out"),n.C(e),Mi(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=ow(i),this.embeddings=(function(s){return{embeddings:Fs(s,aw,1).map(a=>{var o={headIndex:ti(a,3)??0??-1,headName:dn(Ft(a,4))??""??""};if(u1(a,1,Nh))a=vs(a=Rf(a,rw,1,Nh),1,qn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Rf(a,sw,2,Nh)?.h()?.j()??l}return o}),timestampMs:Cv(Ft(s,2,void 0,Gh)??c1)}})(i),Ne(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};$n.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=jg(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=jg(Kg(t.quantizedEmbedding),Kg(e.quantizedEmbedding))}return t},$n.prototype.embedForVideo=$n.prototype.u,$n.prototype.embed=$n.prototype.m,$n.prototype.setOptions=$n.prototype.C,$n.createFromModelPath=function(t,e){return Ki($n,t,e)},$n.createFromModelBuffer=function(t,e){return Yi($n,t,e)},$n.createFromOptions=function(t,e){return qi($n,t,e)};var Wf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function Zw(t){var e=(function(n){return Fs(n,Yn,1)})(t.ga()).filter(n=>(dn(Ft(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(St(e[0],Si,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=dn(Ft(n,1))??""})}function R_(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function C_(t){try{let e=new Wf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{Np(t)}}Wf.prototype.close=Wf.prototype.close;var Fn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Av,this.I=new xw,ke(this.i,0,3,this.I),ke(t=this.i,0,1,e=new Xt)}D(){return"ImageSegmenter"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Je(this.i,2,pr(t.displayNamesLocale)):"displayNamesLocale"in t&&Je(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){Zw(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,R_(this),ji(this,t,i),C_(this)}G(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,R_(this),Zi(this,t,r,e),C_(this)}A(){return this.u}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect");var e=new Si;Sr(e,Sw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),n.C(e),Mi(t,n),Dp(this,t),this.outputConfidenceMasks&&(bt(t,"confidence_masks"),yt(n,"CONFIDENCE_MASKS:confidence_masks"),nu(this,"confidence_masks"),this.h.ta("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>ru(this,s,!0,!this.m)),Ne(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ne(this,i)})),this.outputCategoryMask&&(bt(t,"category_mask"),yt(n,"CATEGORY_MASK:category_mask"),nu(this,"category_mask"),this.h.sa("category_mask",(i,r)=>{this.categoryMask=ru(this,i,!1,!this.m),Ne(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ne(this,i)})),bt(t,"quality_scores"),yt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,Ne(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Fn.prototype.getLabels=Fn.prototype.A,Fn.prototype.segmentForVideo=Fn.prototype.G,Fn.prototype.segment=Fn.prototype.segment,Fn.prototype.setOptions=Fn.prototype.C,Fn.createFromModelPath=function(t,e){return Ki(Fn,t,e)},Fn.createFromModelBuffer=function(t,e){return Yi(Fn,t,e)},Fn.createFromOptions=function(t,e){return qi(Fn,t,e)};var Jw={0:0,1:1,2:2,3:3};function xf(){return Pp()?void 0:document.createElement("canvas")}var Un=class extends iu{constructor(t,e){super(new Vw(t,e)),this.u=new Os,this.delegate="CPU",this.i=0,this.baseOptions=new Xt,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Lp(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:s,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(s%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);if((s/=a*o)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s})({Ga:t.length,width:e,height:n});var r=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,r),this.m=r,!this.l._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(l){l=l.map(({isCompleted:h,brushMode:d,point:u})=>{d=Jw[d]??0,u=u.map(({x:m,y})=>{var g=new Mw;return Ta(g,1,m==null?m:bf(m),0),Ta(g,2,y==null?y:bf(y),0),g});var f=new bw;return Ta(f,3,kh(h),!1),Ta(f,1,_r(d),0),Tf(f,2,u),f});var c=new Ew;return Tf(c,1,l),ww(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,r=n+8,s=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(s=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");this.j?.ma(a);let l=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,s,this.l.HEAPU32[r/4]/4);let h=new Float32Array(o);if(o=l*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new Jt([h],!0,!1,this.h.l.canvas??void 0,this.u,l,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),s!==0&&this.l._free(s)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new Jh;if(this.delegate==="GPU"){var e=new Q1;mr(t,2,gr,e)}else yi(e=new qE,1,4),mr(t,1,gr,e);if(ke(this.baseOptions,0,3,t),t=cw(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function Qw(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],r=0;;){let{done:s,value:a}=await n.read();if(s)break;i.push(a),r+=a.byteLength}n=new Uint8Array(r),r=0;for(let s of i)n.set(s,r),r+=s.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function Cs(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function Yo(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function yf(t,e){var n=e.baseOptions??{},i=(function(d){if((d=d??"GPU")!=="CPU"&&d!=="GPU")throw Error(`Unsupported delegate: ${String(d)}`);return d})(n.delegate),r=e.gpuOptions?.device,s=(function(d){switch(d){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${d}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var o of a)if(o.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await Qw(n)).byteLength===0)throw Error("The model asset is empty.");(o=await kv(Gt,t.wasmLoaderPath,null,null,{locateFile:d=>d.endsWith(".wasm")?t.wasmBinaryPath.toString():d})).delegate=i,o.i=Dv("MaskTracker","VIDEO",o.ha());var l=o.h,c=0,h=0;try{if(i==="GPU"&&r)l.preinitializedWebGPUDevice=r;else if(i==="GPU"){let u=l.preinitializedWebGPUDevice!==void 0;if(!await $w(l))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");u||(o.u=l.preinitializedWebGPUDevice??null)}if(c=Cs(l,n.byteLength),l.HEAPU8.set(n,c),a.length>0)for(h=Cs(l,4*a.length*4),r=0;r<a.length;++r)l.HEAPF32.set(a[r],(h>>2)+4*r);let d=await l.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,s,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!d)throw Error(`MaskTracker.create failed: ${$p(o)}`);return o.handle=d,o.i.ja(),o}catch(d){try{o.i.close()}finally{Jv(o)}throw d}finally{c&&l._free(c),h&&l._free(h)}}function $p(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function Jv(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function su(t,e,n,i,r){var s=t.D.length;if(n=t.h.ccall(n,"number",i,r),t=$p(t,s),!n)throw Error(`${e} failed: ${t}`)}function ur(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function I_(t,e,n,i,r){var s=r.positivePoints??[],a=r.negativePoints??[],o=s.length+a.length,l=0;try{if(o>0){let h=(l=Cs(t.h,3*o*4))>>2;for(let d=0;d<s.length;++d)t.h.HEAPF32[h]=s[d].x,t.h.HEAPF32[h+1]=s[d].y,t.h.HEAPF32[h+2]=1,h+=3;for(s=0;s<a.length;++s)t.h.HEAPF32[h]=a[s].x,t.h.HEAPF32[h+1]=a[s].y,t.h.HEAPF32[h+2]=0,h+=3}let c=r.box;su(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,l,o,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{l&&t.h._free(l)}}function P_(t,e,n,i,r){var s=r.positiveStrokes??[];r=r.negativeStrokes??[];var a=[...s,...r],o=0;for(var l of a)o+=l.points.length;var c=l=0;try{a.length>0&&(l=Cs(t.h,4*a.length)),o>0&&(c=Cs(t.h,2*o*4)),o=c>>2;for(let h=0;h<a.length;++h){let d=a[h].points;t.h.HEAP32[(l>>2)+h]=d.length;for(let u of d)t.h.HEAPF32[o]=u.x,t.h.HEAPF32[o+1]=u.y,o+=2}su(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,l,s.length,r.length])}finally{l&&t.h._free(l),c&&t.h._free(c)}}function L_(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{Jv(t)}}}}Un.prototype.close=Un.prototype.close,Un.prototype.segment=Un.prototype.segment,Un.prototype.setImage=Un.prototype.G,Un.prototype.setOptions=Un.prototype.C,Un.createFromModelPath=async function(t,e){var{O:n,value:i}=await Pa(t,e,()=>ws());return Fh(Un,xf(),n,{baseOptions:{modelAssetPath:i}})},Un.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await Pa(t,e,()=>ws());return Fh(Un,xf(),n,{baseOptions:{modelAssetBuffer:i}})},Un.createFromOptions=async function(t,e){var{O:n,value:i}=await Pa(t,e,()=>ws());return t=i.canvas??xf(),Fh(Un,t,n,i)};var Gt=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new Cw,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){ur(this),Yo(t),I_(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){ur(this),Yo(t),P_(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){ur(this),Yo(t),I_(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){ur(this),Yo(t),P_(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return ur(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){ur(this),Yo(t),su(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){ur(this),su(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(ur(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,o){if(typeof ImageData<"u"?o instanceof ImageData:"data"in o)return o;var l=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoWidth:o.width,c=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoHeight:o.height;if(l<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(l,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===l&&a.o.height===c||(a.o.width=l,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,l,c),a.v.drawImage(o,0,0,l,c),a.v.getImageData(0,0,l,c)})(this,t);t=n.width;var i=n.height,r=n.data,s=r.byteLength;if(!(r instanceof Uint8ClampedArray)||t<=0||i<=0||s!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,o){return new Promise((l,c)=>{a.j.push(()=>{o().then(l,c).finally(()=>{a.h=!1,Zg(a)})}),Zg(a)})})(this.U,()=>(async function(a,o,l){ur(a);var c=o.width,h=o.height,d=(o=o.data).byteLength;d>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=Cs(a.h,d),a.F=d),a.h.HEAPU8.set(o,a.j),a.A=!0;try{var u=a.J++;a.delegate==="GPU"?a.i?.la(u):a.i?.ka(u);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,d,c,h,l],{async:!0})}catch(b){throw a.D.length=0,b}if(!f)throw Error(`trackForVideo() failed: ${$p(a)}`);a.D.length=0,a.i?.ma(u);let m=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),y=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),g=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),_=Cs(a.h,28);c=_+4,h=[];try{for(u=0;u<m;++u){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,u,_,c]))throw Error(`trackForVideo() failed to read object ${u}.`);f=c>>2;let b,T=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,u]);if(T&&y>0&&g>0){let S=new Uint8ClampedArray(y*g*4);S.set(a.h.HEAPU8.subarray(T,T+S.length)),b=new ImageData(S,y,g)}h.push({id:a.h.HEAP32[_>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:b})}}finally{a.h._free(_)}let w,A=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(A&&y>0&&g>0){let b=new Uint8ClampedArray(y*g*4);b.set(a.h.HEAPU8.subarray(A,A+b.length)),w=new ImageData(b,y,g)}return{objects:h,categoryMask:w,timestampMs:l}}finally{if(a.A=!1,a.m)try{L_(a)}catch(m){console.error("MaskTracker.close() failed:",m)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||L_(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};Gt.prototype.close=Gt.prototype.close,Gt.prototype.trackForVideo=Gt.prototype.R,Gt.prototype.reset=Gt.prototype.K,Gt.prototype.removeObject=Gt.prototype.I,Gt.prototype.supportsStrokes=Gt.prototype.M,Gt.prototype.updateObjectFromStrokes=Gt.prototype.ea,Gt.prototype.updateObject=Gt.prototype.ca,Gt.prototype.addObjectFromStrokes=Gt.prototype.L,Gt.prototype.addObject=Gt.prototype.G,Gt.createFromModelBuffer=function(t,e,n="GPU"){return yf(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},Gt.createFromModelPath=function(t,e,n="GPU"){return yf(t,{baseOptions:{modelAssetPath:e,delegate:n}})},Gt.createFromOptions=yf;var ei=class extends ii{constructor(t,e){super(new $i(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},ke(t=this.i=new Tv,0,1,e=new Xt)}D(){return"ObjectDetector"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Je(this.i,2,pr(t.displayNamesLocale)):"displayNamesLocale"in t&&Je(this.i,2),t.maxResults!==void 0?yi(this.i,3,t.maxResults):"maxResults"in t&&Je(this.i,3),t.scoreThreshold!==void 0?Oe(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&Je(this.i,4),t.categoryAllowlist!==void 0?Wh(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&Je(this.i,5),t.categoryDenylist!==void 0?Wh(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&Je(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},ji(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Zi(this,t,n,e),this.m}o(){var t=new si;tn(t,"input_frame_gpu"),tn(t,"norm_rect"),bt(t,"detections");var e=new Si;Sr(e,Aw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Wt(n,"IMAGE:input_frame_gpu"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"DETECTIONS:detections"),n.C(e),Mi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=cv(s),this.m.detections.push(Iv(i));Ne(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ei.prototype.detectForVideo=ei.prototype.A,ei.prototype.detect=ei.prototype.u,ei.prototype.setOptions=ei.prototype.C,ei.createFromModelPath=function(t,e){return Ki(ei,t,e)},ei.createFromModelBuffer=function(t,e){return Yi(ei,t,e)},ei.createFromOptions=function(t,e){return qi(ei,t,e)};var Xf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function D_(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function N_(t){try{let e=new Xf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Np(t)}}Xf.prototype.close=Xf.prototype.close;var yn=class extends ii{constructor(t,e){super(new $i(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,ke(t=this.i=new Rv,0,1,e=new Xt),this.A=new Sv,ke(this.i,0,3,this.A),this.m=new yv,ke(this.i,0,2,this.m),yi(this.m,4,1),Oe(this.m,2,.5),Oe(this.A,2,.5),Oe(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return St(this.i,Xt,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numPoses"in t&&yi(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Oe(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Oe(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Oe(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,D_(this),ji(this,t,i),N_(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,D_(this),Zi(this,t,r,e),N_(this)}o(){var t=new si;tn(t,"image_in"),tn(t,"norm_rect"),bt(t,"normalized_landmarks"),bt(t,"world_landmarks"),bt(t,"segmentation_masks");var e=new Si;Sr(e,Tw,this.i);var n=new Yn;ni(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Wt(n,"IMAGE:image_in"),Wt(n,"NORM_RECT:norm_rect"),yt(n,"NORM_LANDMARKS:normalized_landmarks"),yt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Mi(t,n),Dp(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=dl(s),this.landmarks.push(fl(i));Ne(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ne(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=Ca(s),this.worldLandmarks.push(Ia(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ne(this,i)}),this.outputSegmentationMasks&&(yt(n,"SEGMENTATION_MASK:segmentation_masks"),nu(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>ru(this,s,!0,!this.u)),Ne(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ne(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};yn.prototype.detectForVideo=yn.prototype.I,yn.prototype.detect=yn.prototype.G,yn.prototype.setOptions=yn.prototype.C,yn.createFromModelPath=function(t,e){return Ki(yn,t,e)},yn.createFromModelBuffer=function(t,e){return Yi(yn,t,e)},yn.createFromOptions=function(t,e){return qi(yn,t,e)},yn.POSE_CONNECTIONS=Zv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",yn.POSE_CONNECTIONS);var Yt=t=>document.getElementById(t),zs=new URLSearchParams(location.search),oi={eyes:zs.get("eyes")||"real",mirror:zs.get("mirror")==="1",size:+(zs.get("size")||1)},eA=700,tA=6,nA=5e3,Jr=Yt("cam"),ix=Yt("out"),In=document.createElement("canvas"),rx=In.getContext("2d",{willReadFrequently:!1}),Za=new Mh({canvas:ix,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});Za.setClearColor(0,0);Za.outputColorSpace=ls;var Jp=new fo,Gs=new bn(63,16/9,1,1e3),Ja=new ua(In);Ja.generateMipmaps=!1;Ja.minFilter=hn;var Qp=new vn(new or(2,2),new En({uniforms:{t:{value:Ja}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}"}));Qp.frustumCulled=!1;Qp.renderOrder=-10;Jp.add(Qp);var Bt={w:33,top:21.5,bot:-14.5,zf:10,zb:-19},em=Bt.zf+.75,sx=t=>{let e=new Io().load(t);return e.wrapS=e.wrapT=ra,e.anisotropy=8,e},ax=sx("paper.jpg"),ox=sx("relief.png");function iA(){let t=Bt.top-Bt.bot,e=Bt.zf-Bt.zb,n=new Lr(Bt.w,t,e,26,30,18);n.translate(0,(Bt.top+Bt.bot)/2,(Bt.zf+Bt.zb)/2);let i=n.attributes.position;for(let r=0;r<i.count;r++){let s=i.getX(r),a=i.getY(r),o=i.getZ(r),l=Math.sin(s*.21+a*.33+1)*Math.cos(a*.19-o*.22),c=Math.sin(a*.61+o*.4)*Math.cos(s*.47+o*.3),h=Math.sin(a*1.7+s*.9)*.5,d=(a-Bt.bot)/t,u=1-.035*d+.02*Math.sin(d*5);s=s*u+l*.42+c*.2+h*.08,o+=c*.35+l*.25,a<Bt.top-.1&&a>Bt.bot+.1?a+=c*.15:a+=Math.sin(s*.27+o*.2)*.45+Math.sin(s*.8)*.14,i.setXYZ(r,s,a,o)}return n.computeVertexNormals(),n}var lx=`uniform sampler2D t,rl;
 vec3 lit(vec2 u,vec3 n,vec3 tx,vec3 ty,float amt){vec3 m=texture2D(rl,u).rgb;vec2 d=(m.xy-.5)*2.;vec3 N=normalize(n+(tx*d.x+ty*d.y)*amt);
  float a=dot(N,normalize(vec3(-.5,.62,.62))),b=dot(N,normalize(vec3(.7,.1,.6)));
  float l=.50+.50*smoothstep(-.35,1.,a)+.13*max(b,0.);
  vec3 c=texture2D(t,u*1.7).rgb*.965*l*mix(1.,m.z,.9); return mix(c*vec3(.93,.90,.90),c*vec3(1.05,1.03,1.),smoothstep(.55,1.05,l));}`,rA=new En({side:Wn,uniforms:{t:{value:ax},rl:{value:ox},H:{value:Bt.top-Bt.bot},bot:{value:Bt.bot},W:{value:Bt.w}},vertexShader:"varying vec3 P,N,O,X,Y;void main(){P=position;O=normal;N=normalMatrix*normal;vec3 a=abs(normal);vec3 tx=a.x>a.z&&a.x>a.y?vec3(0.,0.,1.):vec3(1.,0.,0.);vec3 ty=a.y>a.x&&a.y>a.z?vec3(0.,0.,1.):vec3(0.,1.,0.);X=normalMatrix*tx;Y=normalMatrix*ty;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lx+`uniform float H,bot,W;varying vec3 P,N,O,X,Y;
 void main(){vec3 a=abs(O);bool f=a.z>max(a.x,a.y),sd=a.x>a.y&&!f;vec2 u=f?P.xy:(sd?vec2(P.z+49.,P.y):vec2(P.x,P.z+83.));
  float q=(sd?P.z:P.x),zz=abs(fract(q*.8)-.5)*.55+.15*sin(q*2.3); if(P.y<bot+.25+zz) discard;      // pinked open edge
  vec3 n=normalize(N);vec2 uv=vec2(u.x/36.+.5,(P.y-bot)/36.); if(!f&&!sd)uv.y=u.y/36.;
  vec3 c; if(!gl_FrontFacing){c=lit(uv,-n,X,Y,.5)*.36;} else c=lit(uv,n,X,Y,.74);
  float ex=smoothstep(.55,0.,abs(abs(P.x)-W*.5*.98)); if(f) c*=1.+.05*ex;
  if(sd){float g=smoothstep(.5,0.,abs(P.z+4.5));c*=1.-.16*g;}                                    // side gusset
  c*=.93+.07*smoothstep(0.,2.,P.y-bot);
  gl_FragColor=vec4(c,1.);}`});function sA(){let r=new fa;return r.moveTo(-4.9,-11.8),r.lineTo(-4.9,-21.6+1.4),r.quadraticCurveTo(-4.9,-21.6,-4.9+1.4,-21.6),r.lineTo(4.9-1.4,-21.6),r.quadraticCurveTo(4.9,-21.6,4.9,-21.6+1.4),r.lineTo(4.9,-11.8),r.lineTo(3.55,-11.8),r.lineTo(3.55,-21.6+1.9),r.quadraticCurveTo(3.55,-21.6+1.35,3.55-.6,-21.6+1.35),r.lineTo(-3.55+.6,-21.6+1.35),r.quadraticCurveTo(-3.55,-21.6+1.35,-3.55,-21.6+1.9),r.lineTo(-3.55,-11.8),r.closePath(),new Ro(r,{depth:.22,bevelEnabled:!1})}var aA=new En({side:Wn,uniforms:{t:{value:ax},rl:{value:ox}},vertexShader:"varying vec3 P,N,X,Y;void main(){P=position;N=normalMatrix*normal;X=normalMatrix*vec3(1.,0.,0.);Y=normalMatrix*vec3(0.,1.,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lx+"varying vec3 P,N,X,Y;void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;vec3 c=lit(P.xy/22.+.3,n,X,Y,.6)*1.04;c*=1.-.25*smoothstep(-13.9,-13.2,P.y);gl_FragColor=vec4(c,1.);}"}),ks=class{constructor(e=1.1,n=.35){this.mc=e,this.b=n,this.x=null}f(e,n){if(!this.x||this.x.length!==e.length)return this.x=[...e],this.d=e.map(()=>0),this.x;let i=s=>{let a=6.2832*s*n;return a/(a+1)},r=i(1);for(let s=0;s<e.length;s++)this.d[s]+=r*((e[s]-this.x[s])/n-this.d[s]),this.x[s]+=i(this.mc+this.b*Math.abs(this.d[s]))*(e[s]-this.x[s]);return this.x}reset(){this.x=null}},Iu=[{o:33,i:133,s:-1,brow:[70,63,105,66,107]},{o:263,i:362,s:1,brow:[300,293,334,296,336]}],oA=[78,191,80,81,82,13,312,311,310,415,308],lA=[324,318,402,317,14,87,178,88,95],ml=[0,1].map(()=>{let t=new ir;t.matrixAutoUpdate=!1,t.visible=!1,t.add(new vn(iA(),rA));let e=new vn(sA(),aA);e.position.z=Bt.zf+.55,e.renderOrder=1,t.add(e);let n=document.createElement("canvas");n.width=n.height=1024;let i=new ua(n);i.anisotropy=4;let r=new vn(new or(24,24),new ha({map:i,transparent:!0,depthWrite:!1,premultipliedAlpha:!1}));r.position.set(0,0,em+.05),r.renderOrder=3,t.add(r);let s=Iu.map(({s:a})=>{let o=new vn(new or(4.9,3.5),new En({transparent:!0,depthWrite:!1,uniforms:{t:{value:Ja},R:{value:new ge(1,1)},k:{value:1},sd:{value:a*2.1}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D t;uniform vec2 R;uniform float k,sd;varying vec2 p;
   float shape(vec2 q){float a=atan(q.y,q.x);return pow(pow(abs(q.x),2.35)+pow(abs(q.y),2.35),1./2.35)+.022*sin(a*3.+sd)+.012*sin(a*7.-sd);}
   void main(){float r=shape(p/.9);if(r>1.)discard;vec3 c=texture2D(t,gl_FragCoord.xy/R).rgb;
   float sh=smoothstep(1.04,.80,shape((p+vec2(.03,.13))/.9));                 // paper casts a soft shadow into the hole
   c*=k*mix(.25,1.,sh);gl_FragColor=vec4(c,smoothstep(1.,.965,r));}`}));return o.renderOrder=2,t.add(o),o});return Jp.add(t),{o:t,cv:n,x:n.getContext("2d"),tx:i,eyes:s,pos:null,quat:null,scl:null,fE:new ks(1.6,.5),fB:new ks(.9,.45),fM:new ks(1.8,.7),fP:new ks(1.5,.25),fQ:new ks(1.4,5),mu:null,muN:0}});function cA(t,e){let n=t.x,i=1024,r=i/24;if(n.clearRect(0,0,i,i),!e)return void(t.tx.needsUpdate=!0);n.save(),n.translate(i/2,i/2),n.scale(r,-r);let s="#15100b";n.lineCap="round",n.lineJoin="round",n.strokeStyle=s,n.fillStyle=s,e.brow.forEach(u=>{let f=[];for(let m=0;m<u.length-1;m++){let y=u[Math.max(0,m-1)],g=u[m],_=u[m+1],w=u[Math.min(u.length-1,m+2)];for(let A=0;A<10;A++){let b=A/10,T=b*b,S=T*b;f.push([0,1].map(p=>.5*(2*g[p]+(_[p]-y[p])*b+(2*y[p]-5*g[p]+4*_[p]-w[p])*T+(3*g[p]-y[p]-3*_[p]+w[p])*S)))}}f.push(u[u.length-1]),f.forEach((m,y)=>{let g=y/(f.length-1);n.beginPath(),n.arc(m[0],m[1],.17+.19*Math.sin(Math.PI*(.12+.8*g)),0,7),n.fill()})}),oi.eyes!=="real"&&e.eye.forEach((u,f)=>{let m=Math.max(.12,1.7*(1-e.blink[f]));n.save(),n.beginPath(),n.ellipse(u[0],u[1],2.5,m,0,0,7),n.fillStyle="#fff",n.fill(),n.save(),n.clip(),n.fillStyle=s,n.beginPath(),n.arc(u[0]+e.look[f][0],u[1]+e.look[f][1],1.05,0,7),n.fill(),n.restore(),n.lineWidth=.42,n.stroke(),n.restore()});let a=e.up,o=e.lo,l=()=>{n.beginPath(),n.moveTo(...a[0]),a.slice(1).forEach(u=>n.lineTo(...u)),o.forEach(u=>n.lineTo(...u)),n.closePath()},c=a[5],h=o[4],d=c[1]-h[1];if(d<.28){n.lineWidth=.52,n.beginPath(),n.moveTo(...a[0]);for(let u=1;u<a.length-1;u++){let f=o[o.length-u]||a[u];n.lineTo((a[u][0]+f[0])/2,(a[u][1]+f[1])/2)}n.lineTo(...a[10]),n.stroke()}else{l(),n.lineWidth=.62,n.stroke(),n.fill(),n.save(),l(),n.clip();let u=Math.min(.95,.18+d*.42);d>1.5&&(n.fillStyle="#a8474f",n.beginPath(),n.ellipse(h[0],h[1]-.1,(a[10][0]-a[0][0])*.27,d*.34,0,0,7),n.fill()),n.fillStyle="#f3ecdd",n.beginPath(),n.moveTo(a[0][0],a[0][1]+1),a.forEach(y=>n.lineTo(y[0],y[1]+.5)),[...a].reverse().forEach((y,g)=>{let _=g/10;n.lineTo(y[0],y[1]-u*Math.pow(Math.sin(Math.PI*_),.4))}),n.closePath(),n.fill(),n.strokeStyle="rgba(40,28,18,.6)",n.lineWidth=.07;let f=a[0][0],m=a[10][0];for(let y=1;y<8;y++){let g=f+(m-f)*y/8;n.beginPath(),n.moveTo(g,c[1]+1),n.lineTo(g,c[1]-u-.3),n.stroke()}n.restore()}n.restore(),t.tx.needsUpdate=!0}var Qv=new Tt,jp=new Tt,Cu=new F,Ei=new zn,Pu=new F,wi=new F,Bs=new F,cx=[];for(let t of[-1,1])for(let e of[Bt.bot,Bt.top])for(let n of[Bt.zb,Bt.zf])cx.push([t*Bt.w*.47,e,n]);function hA(t){t=[...t].sort((i,r)=>i[0]-r[0]||i[1]-r[1]);let e=(i,r,s)=>(r[0]-i[0])*(s[1]-i[1])-(r[1]-i[1])*(s[0]-i[0]),n=i=>{let r=[];for(let s of i){for(;r.length>1&&e(r[r.length-2],r[r.length-1],s)<=0;)r.pop();r.push(s)}return r.pop(),r};return n(t).concat(n(t.reverse()))}var hx=(t,e)=>t.every((n,i)=>{let r=t[(i+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=0}),_l,Er,ux=0,Sn=null,uA=0,jr=1/30,ex=0,Lu=0,Du=0,ai="off",qp=0,Yp=performance.now(),tx=0,Zr=0,nx=0,Kp=window.__stats={shown:0,held:0,hidden:0,log:[]};function gl(t){t!==ai&&(ai=t,Yt("st").className=t,Yt("st").textContent={ok:"Beg melekat",follow:"Muka terlindung, beg ikut badan",hold:"Muka hilang, gambar dibekukan",hide:"Kamera disorok",off:"Belum mula"}[t])}function tm(){Za.setRenderTarget(null),Za.clear()}function dx(t){return hA(cx.map(e=>(wi.set(...e).applyMatrix4(t.o.matrix).project(Gs),[wi.x,wi.y])))}var nm=t=>[t.x*2-1,1-t.y*2];function fx(t,e=1){t.o.matrix.compose(t.pos,t.quat,Pu.copy(t.scl).multiplyScalar(oi.size*e)),t.o.updateMatrixWorld(!0),t.o.visible=!0}function Ka(t){wi.set(t.x*2-1,1-t.y*2,.5).unproject(Gs).applyMatrix4(jp),Bs.set(0,0,0).applyMatrix4(jp);let e=(em-Bs.z)/(wi.z-Bs.z);return[Bs.x+(wi.x-Bs.x)*e,Bs.y+(wi.y-Bs.y)*e]}var ja=(t,e,n)=>Math.max(e,Math.min(n,t));function dA(t,e,n){Qv.fromArray(n.facialTransformationMatrixes[e].data),Qv.decompose(Cu,Ei,Pu),t.quat&&t.quat.dot(Ei)<0&&Ei.set(-Ei.x,-Ei.y,-Ei.z,-Ei.w);let i=t.fP.f([Cu.x,Cu.y,Cu.z*.5],jr),r=t.fQ.f([Ei.x,Ei.y,Ei.z,Ei.w],jr);t.pos=new F(i[0],i[1],i[2]*2),t.quat=new zn(...r).normalize(),t.scl=(t.scl||Pu.clone()).lerp(Pu,.3),fx(t);let s=n.faceLandmarks[e],a=dx(t),o=s.every(S=>hx(a,nm(S)));jp.copy(t.o.matrix).invert();let l=t.fE.f(Iu.flatMap(S=>{let p=Ka(s[S.o]),M=Ka(s[S.i]);return[(p[0]+M[0])/2,(p[1]+M[1])/2]}),jr),c=[[l[0],l[1]],[l[2],l[3]]],h=Iu.flatMap((S,p)=>{let M=Ka(s[S.o]),D=Ka(s[S.i]),C=(M[0]+D[0])/2,N=(M[1]+D[1])/2;return S.brow.flatMap(H=>{let L=Ka(s[H]);return[L[0]-C,L[1]-N]})}),d=t.fB.f(h,jr),u=Math.abs(2*(t.quat.w*t.quat.y-t.quat.x*t.quat.z));if(t.mu||(t.mu=[...d]),u<.3){t.muN+=jr;let S=ja(jr/(t.muN<2?.5:25),0,1);t.mu=t.mu.map((p,M)=>p+(d[M]-p)*S)}let f=Iu.map((S,p)=>S.brow.map((M,D)=>{let C=(p*5+D)*2;return[ja(c[p][0]+d[C]+(d[C]-t.mu[C])*.6,-11,11),c[p][1]+Math.max(2,d[C+1]+.75+ja((d[C+1]-t.mu[C+1])*1.5,-1.6,2.2))-0]})),m=t.fM.f([...oA,...lA].flatMap(S=>Ka(s[S])),jr),y=[];for(let S=0;S<m.length;S+=2)y.push([m[S],m[S+1]]);let g=(y[0][0]+y[10][0])/2,_=(y[0][1]+y[10][1])/2,w=S=>[g+(S[0]-g)*1.12,_-.5+(S[1]-_)*1.2],A=y.map(w),b={};(n.faceBlendshapes[e]?.categories||[]).forEach(S=>b[S.categoryName]=S.score);let T=S=>b[S]||0;return t.F={eye:c,brow:f,up:A.slice(0,11),lo:A.slice(11),blink:["Right","Left"].map(S=>Math.min(1,T("eyeBlink"+S)*1.3)),look:["Right","Left"].map((S,p)=>[(T("eyeLookOut"+S)-T("eyeLookIn"+S))*(p?1:-1)*1.2,(T("eyeLookUp"+S)-T("eyeLookDown"+S))*.8])},cA(t,t.F),t.eyes.forEach((S,p)=>{S.visible=oi.eyes==="real",S.position.set(c[p][0],c[p][1],em);let M=Math.hypot(c[p][0]-(p?1:-1)*3.4,c[p][1]-3);S.material.uniforms.R.value.set(In.width,In.height),S.material.uniforms.k.value=1-ja((M-4.5)/2,0,1)}),o}var px=t=>(t.visibility??1)>.55,mx=t=>({n:nm(t[0]),sh:Math.hypot(t[11].x-t[12].x,(t[11].y-t[12].y)*In.height/In.width)});function fA(t){let e=ml[0];if(!Er||!Sn||!e.pos||t-ux>nA)return!1;let n=Er.detectForVideo(In,Zr).landmarks[0];if(!n||![0,2,5,11,12].every(h=>px(n[h])))return!1;let i=mx(n),r=Sn.z=Sn.z+(ja(Sn.sh/i.sh,.8,1)-Sn.z)*.2;if(Math.hypot(i.n[0]-Sn.last[0],i.n[1]-Sn.last[1])>.22)return!1;wi.copy(Sn.pos).project(Gs);let s=wi.x+i.n[0]-Sn.n[0],a=wi.y+i.n[1]-Sn.n[1],o=Sn.pos.z*r,l=Math.tan(63/2*Math.PI/180);e.pos.lerp(wi.set(-o*l*Gs.aspect*s,-o*l*a,o),.6),e.quat.slerp(Sn.quat,.3),fx(e,1.12);let c=dx(e);return n.slice(0,11).every(h=>hx(c,nm(h)))?(Sn.last=i.n,e.eyes.forEach(h=>{h.material.uniforms.k.value=0}),e.fP.reset(),e.fQ.reset(),!0):!1}function gx(t=Jr,e=Jr.videoWidth,n=Jr.videoHeight,i=performance.now()){if(!e)return;(In.width!==e||In.height!==n)&&(In.width=e,In.height=n,Za.setSize(e,n,!1),Gs.aspect=e/n,Gs.updateProjectionMatrix(),Ja.dispose()),rx.drawImage(t,0,0,e,n),Zr=Math.max(Zr+1,i);let r;try{r=_l.detectForVideo(In,Zr)}catch(c){r=null,console.error(c)}jr=ja((i-ex)/1e3,.008,.1),ex=i;let s=r?r.facialTransformationMatrixes.length:0,a=s>0,o="ok";if(ml.forEach((c,h)=>{c.o.visible=!1,h<s?a=dA(c,h,r)&&a:(h||s)&&(c.pos=null)}),a){if(ux=i,Er&&uA++%6===0){let c=Er.detectForVideo(In,Zr).landmarks[0];if(c&&s===1&&[0,11,12].every(h=>px(c[h]))){let h=mx(c);Sn={...h,last:h.n,z:1,pos:ml[0].pos.clone(),quat:ml[0].quat.clone()}}else Sn=null}}else nx<2&&(ai==="ok"||ai==="follow")&&(ml.forEach(c=>c.o.visible=!1),fA(i)&&(a=!0,o="follow"));s&&(nx=s),Du=a?Du+1:0;let l=ai==="ok"||ai==="follow"?1:i-Lu<1500?2:tA;a&&Du>=l?(Ja.needsUpdate=!0,Za.render(Jp,Gs),Lu=i,gl(o),Kp.shown++):ai!=="off"&&ai!=="hide"&&i-Lu<eA?(gl("hold"),Kp.held++):(tm(),gl("hide"),Kp.hidden++,Sn=null),qp++,i-Yp>1e3&&(tx=qp*1e3/(i-Yp),qp=0,Yp=i,Yt("fps").textContent=tx.toFixed(0)+" fps")}function Zp(){gx(),Jr.requestVideoFrameCallback?Jr.requestVideoFrameCallback(Zp):requestAnimationFrame(Zp)}zs.get("test")||setInterval(()=>{(ai==="ok"||ai==="follow")&&performance.now()-Lu>3e3&&(tm(),gl("hide"))},500);async function pA(){let t=(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="videoinput");Yt("dev").innerHTML="",t.forEach((e,n)=>{let i=document.createElement("option");i.value=e.deviceId,i.textContent=e.label||"Kamera "+(n+1),Yt("dev").append(i)})}async function _x(t){Jr.srcObject?.getTracks().forEach(e=>e.stop()),tm(),Du=0,gl("hide"),Jr.srcObject=await navigator.mediaDevices.getUserMedia({audio:!1,video:{deviceId:t?{exact:t}:void 0,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}}),await Jr.play()}var im=()=>{ix.style.transform=oi.mirror?"scaleX(-1)":"",Yt("eyes").textContent=oi.eyes==="real"?"Mata: sebenar":"Mata: lukisan",Yt("mir").textContent=oi.mirror?"Mirror: ON":"Mirror: OFF"};Yt("eyes").onclick=()=>{oi.eyes=oi.eyes==="real"?"drawn":"real",im()};Yt("mir").onclick=()=>{oi.mirror=!oi.mirror,im()};Yt("size").oninput=t=>oi.size=+t.target.value;Yt("size").value=oi.size;Yt("dev").onchange=t=>_x(t.target.value).catch(vx);addEventListener("keydown",t=>{(t.key==="h"||t.key==="H")&&document.body.classList.toggle("clean")});var vx=t=>{Yt("msg").textContent="Tak jadi: "+(t.name==="NotReadableError"?"kamera tengah dipakai app lain. Tutup OBS dan Studio dulu.":t.name==="NotAllowedError"?"kamera belum dibenarkan. Tekan ikon kamera kat address bar.":t.message)},xx=async()=>{let t=await Gr.forVisionTasks("."),e=i=>pt.createFromOptions(t,{baseOptions:{modelAssetPath:"face_landmarker.task",delegate:i},runningMode:"VIDEO",numFaces:2,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.4,minTrackingConfidence:.4}),n=i=>yn.createFromOptions(t,{baseOptions:{modelAssetPath:"pose.task",delegate:i},runningMode:"VIDEO",numPoses:1});try{Er=await n(zs.get("cpu")?"CPU":"GPU")}catch{try{Er=await n("CPU")}catch{Er=null}}try{return await e(zs.get("cpu")?"CPU":"GPU")}catch{return e("CPU")}};zs.get("test")&&(window.__load=async()=>{_l=await xx(),Yt("start").style.display="none",ai="hide"},window.__dbg=t=>{rx.drawImage(t,0,0),Zr++;let e=_l.detectForVideo(In,Zr),n=Er&&Er.detectForVideo(In,Zr).landmarks[0];return JSON.stringify({faces:e.faceLandmarks.length,pose:n?[0,2,5,7,8,11,12].map(i=>[+n[i].x.toFixed(2),+n[i].y.toFixed(2),+(n[i].visibility??-1).toFixed(2)]):null})},window.__step=(t,e)=>(gx(t,t.width,t.height,e),ai));Yt("go").onclick=async()=>{Yt("go").disabled=!0,Yt("msg").textContent="Tengah sediakan filter...";try{_l||(_l=await xx()),await _x(),await pA(),Yt("start").style.display="none",Zp()}catch(t){vx(t),Yt("go").disabled=!1}};im();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
