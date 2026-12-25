(()=>{var Cf=0,$c=1,Pf=2;var ha=1,Ko=2,js=3,jn=0,Vt=1,on=2,os=0,Js=1,jc=2,Jc=3,Qc=4,Lf=5;var ls=100,Df=101,Nf=102,Uf=103,Ff=104,Of=200,Bf=201,zf=202,kf=203,eu=204,tu=205,Hf=206,Gf=207,Vf=208,Wf=209,Xf=210,qf=211,Yf=212,Kf=213,Zf=214,_o=0,vo=1,yo=2,Is=3,Mo=4,So=5,bo=6,To=7,Zo=0,$f=1,jf=2,Jn=0,nu=1,iu=2,su=3,fa=4,ru=5,au=6,ou=7,Nc="attached",Jf="detached",lu=300,Ti=301,Ui=302,da=303,pa=304,Vn=1e3,_n=1001,Cs=1002,vt=1003,Qs=1004;var ma=1005;var Ot=1006,$o=1007;var Qn=1008;var ln=1009,cu=1010,uu=1011,er=1012,jo=1013,Dn=1014,en=1015,Nn=1016,Jo=1017,Qo=1018,cs=1020,hu=35902,fu=35899,du=1021,pu=1022,Mn=1023,Wn=1026,ei=1027,el=1028,tl=1029,Fi=1030,nl=1031;var il=1033,ga=33776,xa=33777,_a=33778,va=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,ul=37496,hl=37488,fl=37489,ya=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,Tl=37818,wl=37819,El=37820,Al=37821,Rl=36492,Il=36494,Cl=36495,Pl=36283,Ll=36284,Ma=36285,Dl=36286;var Ki=2300,Zi=2301,go=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402,Qf=2500;var mu=0,Sa=1,tr=2,ed=3200;var ba=0,td=1,Un="",Rt="srgb",Jt="srgb-linear",Cr="linear",dt="srgb";var xo=7680;var nd=519,id=512,sd=513,rd=514,gu=515,ad=516,od=517,xu=518,_u=519,vu=35044;var yu="300 es",vn=2e3,Ps=2001;function Op(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=Ls("canvas");return i.style.display="block",i}var Nh={},Ds=null;function Pr(...i){let e="THREE."+i.shift();Ds?Ds("log",e,...i):console.log(e,...i)}function cd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=cd(i);let e="THREE."+i.shift();if(Ds)Ds("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=cd(i);let e="THREE."+i.shift();if(Ds)Ds("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yn(...i){let e=i.join(" ");e in Nh||(Nh[e]=!0,Pe(...i))}function ud(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hd={[_o]:_o,[yo]:bo,[Mo]:Mo,[Is]:So,[vo]:vo,[bo]:yo,[To]:To,[So]:Is},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Er=Math.PI/180,$i=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Mu(i,e){return(i%e+e)%e}function kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function Gp(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function Vp(i,e=1){return e-Math.abs(Mu(i,e*2)-e)}function Wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yp(i,e){return i+Math.random()*(e-i)}function Kp(i){return i*(.5-Math.random())}function Zp(i){i!==void 0&&(Uh=i);let e=Uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $p(i){return i*Er}function jp(i){return i*$i}function Jp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function em(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ul={DEG2RAD:Er,RAD2DEG:$i,generateUUID:Fn,clamp:Ke,euclideanModulo:Mu,mapLinear:kp,inverseLerp:Hp,lerp:Ar,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Kp,seededRandom:Zp,degToRad:$p,radToDeg:jp,isPowerOfTwo:Jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:em,normalize:bu,denormalize:Su},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new P,Fh=new dn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],w=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*p+o*w+l*T,r[6]=a*m+o*S+l*x,r[1]=c*_+u*y+h*A,r[4]=c*p+u*w+h*T,r[7]=c*m+u*S+h*x,r[2]=f*_+d*y+g*A,r[5]=f*p+d*w+g*T,r[8]=f*m+d*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Ve,Oh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jt]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Je=tm();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Ls("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,Ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var im=0,lc=new P,Bt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,r=Ot,a=Qn,o=Mn,l=ln,c=i.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Fn(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=lu;Bt.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(d+1)/2,A=(m+1)/2,T=(u+f)/4,x=(h+_)/4,b=(g+p)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,_,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ri.crossVectors(n,hn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ri.crossVectors(n,hn)),Ri.normalize(),Oa.crossVectors(hn,Ri),s[0]=Ri.x,s[4]=Oa.x,s[8]=hn.x,s[1]=Ri.y,s[5]=Oa.y,s[9]=hn.y,s[2]=Ri.z,s[6]=Oa.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],w=n[7],S=n[11],A=n[15],T=s[0],x=s[4],b=s[8],C=s[12],R=s[1],U=s[5],F=s[9],N=s[13],O=s[2],G=s[6],Y=s[10],H=s[14],Q=s[3],W=s[7],ee=s[11],he=s[15];return r[0]=a*T+o*R+l*O+c*Q,r[4]=a*x+o*U+l*G+c*W,r[8]=a*b+o*F+l*Y+c*ee,r[12]=a*C+o*N+l*H+c*he,r[1]=u*T+h*R+f*O+d*Q,r[5]=u*x+h*U+f*G+d*W,r[9]=u*b+h*F+f*Y+d*ee,r[13]=u*C+h*N+f*H+d*he,r[2]=g*T+_*R+p*O+m*Q,r[6]=g*x+_*U+p*G+m*W,r[10]=g*b+_*F+p*Y+m*ee,r[14]=g*C+_*N+p*H+m*he,r[3]=y*T+w*R+S*O+A*Q,r[7]=y*x+w*U+S*G+A*W,r[11]=y*b+w*F+S*Y+A*ee,r[15]=y*C+w*N+S*H+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=l*d-c*f,w=o*d-c*h,S=o*f-l*h,A=a*d-c*u,T=a*f-l*u,x=a*h-o*u;return t*(_*y-p*w+m*S)-n*(g*y-p*A+m*T)+s*(g*w-_*A+m*x)-r*(g*S-_*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*o-n*a,w=t*l-s*a,S=t*c-r*a,A=n*l-s*o,T=n*c-r*o,x=s*c-r*l,b=u*_-h*g,C=u*p-f*g,R=u*m-d*g,U=h*p-f*_,F=h*m-d*_,N=f*m-d*p,O=y*N-w*F+S*U+A*R-T*C+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*N-l*F+c*U)*G,e[1]=(s*F-n*N-r*U)*G,e[2]=(_*x-p*T+m*A)*G,e[3]=(f*T-h*x-d*A)*G,e[4]=(l*R-a*N-c*C)*G,e[5]=(t*N-s*R+r*C)*G,e[6]=(p*S-g*x-m*w)*G,e[7]=(u*x-f*S+d*w)*G,e[8]=(a*F-o*R+c*b)*G,e[9]=(n*R-t*F-r*b)*G,e[10]=(g*T-_*S+m*y)*G,e[11]=(h*S-u*T-d*y)*G,e[12]=(o*C-a*U-l*b)*G,e[13]=(t*U-n*C+s*b)*G,e[14]=(_*w-g*A-p*y)*G,e[15]=(u*A-h*w+f*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,_=a*u,p=a*h,m=o*h,y=l*c,w=l*u,S=l*h,A=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+S)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(f+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+w)*x,s[9]=(p-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,u=1/o,h=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new P,Rn=new qe,sm=new P(0,0,0),rm=new P(1,1,1),Ri=new P,Oa=new P,hn=new P,zh=new qe,kh=new dn,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},am=0,Hh=new P,gs=new dn,li=new qe,Ba=new P,mr=new P,om=new P,lm=new dn,Gh=new P(1,0,0),Vh=new P(0,1,0),Wh=new P(0,0,1),Xh={type:"added"},cm={type:"removed"},xs={type:"childadded",child:null},cc={type:"childremoved",child:null},uc=!0,hc=!0,St=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new qn,n=new dn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ve}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(mr,Ba,this.up):li.lookAt(Ba,mr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(li),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),xs.child=e,this.dispatchEvent(xs),xs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};St.DEFAULT_UP=new P(0,1,0);var Lt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Mu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Je.workingToColorSpace(Yt.copy(this),e),Math.round(Ke(Yt.r*255,0,255))*65536+Math.round(Ke(Yt.g*255,0,255))*256+Math.round(Ke(Yt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Rt){Je.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Gi),In.s===0&&(In.h=Gi.h),Gi.s===0&&(Gi.h=In.h);let n=Ar(In.h,Gi.h,t),s=Ar(In.s,Gi.s,t),r=Ar(In.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new De;De.NAMES=fd;var Nr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new P,ci=new P,dc=new P,ui=new P,_s=new P,vs=new P,qh=new P,pc=new P,mc=new P,gc=new P,xc=new ct,_c=new ct,vc=new ct,Ur=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),ci.subVectors(n,t),dc.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ci),l=Cn.dot(dc),c=ci.dot(ci),u=ci.dot(dc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),_c.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),ci.subVectors(e,t),Cn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Cn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),vs.subVectors(r,n),pc.subVectors(e,n);let l=_s.dot(pc),c=vs.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let u=_s.dot(mc),h=vs.dot(mc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(_s,a);gc.subVectors(e,r);let d=_s.dot(gc),g=vs.dot(gc);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(vs,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return qh.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(qh,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(_s,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gr),ka.subVectors(this.max,gr),ys.subVectors(e.a,gr),Ms.subVectors(e.b,gr),Ss.subVectors(e.c,gr),!yc(hm,ys,Ms,Ss,ka)))return!1;Ii.subVectors(Ms,ys),Ci.subVectors(Ss,Ms),Vi.subVectors(ys,Ss);let t=[0,-Ii.z,Ii.y,0,-Ci.z,Ci.y,0,-Vi.z,Vi.y,Ii.z,0,-Ii.x,Ci.z,0,-Ci.x,Vi.z,0,-Vi.x,-Ii.y,Ii.x,0,-Ci.y,Ci.x,0,-Vi.y,Vi.x,0];return yc(t,ys,Ms,Ss,ka)?(Ha.crossVectors(Ii,Ci),t=[Ha.x,Ha.y,Ha.z],yc(t,ys,Ms,Ss,ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,za=new mn,ys=new P,Ms=new P,Ss=new P,Ii=new P,Ci=new P,Vi=new P,gr=new P,ka=new P,Ha=new P,Wi=new P,hm=[1,0,0,0,1,0,0,0,1];function yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Pt=new P,Ga=new se,fm=0,Gt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.array)}};var Fs=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dm=new mn,xr=new P,Mc=new P,sn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Mc)),this.expandByPoint(xr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,xn=new qe,Sc=new St,bs=new P,fn=new mn,_r=new mn,kn=new P,Va=new P,Wa=new P,Dt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,fn.min),Wa.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(fn.min,_r.min),Wa.addVectors(fn.max,_r.max),fn.expandByPoint(Va),fn.expandByPoint(Wa)):(fn.expandByPoint(_r.min),fn.expandByPoint(_r.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)kn.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(e,c),kn.add(bs)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let u=new P,h=new P,f=new P,d=new se,g=new se,_=new se,p=new P,m=new P;function y(C,R,U){c[C]=c[R]=c[U]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),h.sub(u),f.sub(u),g.sub(d),_.sub(d);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(F),o[C].add(p),o[R].add(p),o[U].add(p),l[C].add(m),l[R].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let U=w[C],F=U.start,N=U.count;for(let O=F,G=Math.min(e.count,F+N);O<G;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new P,A=new P,T=new P,x=new P;function b(C){T.fromBufferAttribute(s,C),x.copy(T);let R=o[C];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,R);let F=A.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Gt(f,u,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var jt=new P,zs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.data.array)}},bc=new P,mm=new P,gm=new Ve,Ln=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,Qt=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Js,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new P,Tc=new P,Xa=new P,qa=new P,Ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tc).addScaledVector(Xa,f),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(u),x,b,C,R,U,F,N,O,G,Y,H,Q;if(S>=A&&S>=T?(C=l,F=h,G=g,Q=m,l>=0?(x=c,b=u,R=f,U=d,N=_,O=p,Y=y,H=w):(x=u,b=c,R=d,U=f,N=p,O=_,Y=w,H=y)):A>=T?(C=c,F=f,G=_,Q=y,c>=0?(x=u,b=l,R=d,U=h,N=p,O=g,Y=w,H=m):(x=l,b=u,R=h,U=d,N=g,O=p,Y=m,H=w)):(C=u,F=d,G=p,Q=w,u>=0?(x=l,b=c,R=h,U=f,N=g,O=_,Y=m,H=y):(x=c,b=l,R=f,U=h,N=_,O=g,Y=y,H=m)),C===0)return null;let W=x/C,ee=b/C,he=1/C,be=R-W*F,We=U-ee*F,K=N-W*G,xe=O-ee*G,we=Y-W*Q,Ue=H-ee*Q,_e=we*xe-Ue*K,Fe=be*Ue-We*we,yt=K*We-xe*be;if(s){if(_e<0||Fe<0||yt<0)return null}else if((_e<0||Fe<0||yt<0)&&(_e>0||Fe>0||yt>0))return null;let Oe=_e+Fe+yt;if(Oe===0)return null;let je=he*(_e*F+Fe*G+yt*Q);return(Oe>0?je<0:je>0)?null:this.at(je/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kh=new qe,Xi=new Ji,Ya=new sn,Zh=new P,Ka=new P,Za=new P,$a=new P,$h=new P,jh=new P,Jh=new P,ja=new se,Ja=new se,Qa=new se,wc=new ct,eo=new ct,Qh=new P,to=new P,rt=class extends St{constructor(e=new Dt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(wc.fromBufferAttribute(a[c],t),o?eo.addScaledVector(wc,h):eo.addScaledVector(wc.sub(n),h))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Ya.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ya,Zh)===null||Xi.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Kh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,A=w;S<A;S+=3){let T=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=no(this,m,e,n,c,u,h,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);s=no(this,a,e,n,c,u,h,y,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,A=w;S<A;S+=3){let T=S,x=S+1,b=S+2;s=no(this,m,e,n,c,u,h,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,S=p+2;s=no(this,a,e,n,c,u,h,y,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function _m(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===jn,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,$a);let u=_m(i,e,t,n,Ka,Za,$a,Qh);if(u){let h=new P;Ur.getBarycoord(Qh,Ka,Za,$a,h),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",l,Ja),i.getVertexAttribute("uv",c,Qa),u.uv=new se().addScaledVector(ja,h.x).addScaledVector(Ja,h.y).addScaledVector(Qa,h.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",l,Ja),i.getVertexAttribute("uv1",c,Qa),u.uv1=new se().addScaledVector(ja,h.x).addScaledVector(Ja,h.y).addScaledVector(Qa,h.z)),a&&(i.getVertexAttribute("normal",o,$h),i.getVertexAttribute("normal",l,jh),i.getVertexAttribute("normal",c,Jh),u.normal=new P().addScaledVector($h,h.x).addScaledVector(jh,h.y).addScaledVector(Jh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Ur.getNormal(Ka,Za,$a,f.normal),u.face=f,u.barycoord=h}return u}var vr=new ct,ef=new ct,tf=new ct,nf=new ct,yr=new ct,io=new P,Ec=new sn,sf=new qe,Ac=new Ji,Fr=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(s),e.ray.intersectsSphere(Ec)!==!1&&(sf.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(yr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yr),n.x=yr.x,n.y=yr.y,n.z=yr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vr.copy(t),t.set(0,0,0,0)):(vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=tf.getComponent(r);if(a!==0){let o=ef.getComponent(r);nf.copy(vr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(nf,a)}}return t.isVector4&&(t.w=vr.w),t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=vt,u=vt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new qe,vm=new qe,Or=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:vm;rf.multiplyMatrices(o,t[r]),rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,Mn,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new ks),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},mi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new qe,af=new qe,so=[],of=new mn,ym=new qe,Mr=new rt,Sr=new sn,Qi=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),of.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Sr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),af.multiplyMatrices(n,Ts),Mr.matrixWorld=af,Mr.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,el,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new sn,Mm=new se(.5,.5),ro=new P,Di=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,m-g,A-y).normalize(),s[1].setComponents(c+a,d+u,m+g,A+y).normalize(),s[2].setComponents(c+o,d+h,m+_,A+w).normalize(),s[3].setComponents(c-o,d-h,m-_,A-w).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,d-f,m-p,A-S).normalize();else if(s[4].setComponents(c-l,d-f,m-p,A-S).normalize(),t===vn)s[5].setComponents(c+l,d+f,m+p,A+S).normalize();else if(t===Ps)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Mm.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new qe,Ro=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gs=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Io=new P,Co=new P,cf=new qe,br=new Ji,ao=new sn,Rc=new P,uf=new P,es=class extends St{constructor(e=new Dt,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Io.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Io.distanceTo(Co);e.setAttribute("lineDistance",new ht(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;cf.copy(s).invert(),br.copy(e.ray).applyMatrix4(cf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=d,p=g-1;_<p;_+=c){let m=u.getX(_),y=u.getX(_+1),w=oo(this,e,br,l,m,y,_);w&&t.push(w)}if(this.isLineLoop){let _=u.getX(g-1),p=u.getX(d),m=oo(this,e,br,l,_,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,p=g-1;_<p;_+=c){let m=oo(this,e,br,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=oo(this,e,br,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Io.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),t.distanceSqToSegment(Io,Co,Rc,uf)>n)return;Rc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new P,ff=new P,Br=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(ff);e.setAttribute("lineDistance",new ht(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new qe,zc=new Ji,lo=new sn,co=new P,kr=class extends St{constructor(e=new Dt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;df.copy(s).invert(),zc.copy(e.ray).applyMatrix4(df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);co.fromBufferAttribute(h,p),pf(co,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,_=d;g<_;g++)co.fromBufferAttribute(h,g),pf(co,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pf(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let l=new P;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends Bt{constructor(e=[],t=Ti,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Bt{constructor(e,t,n=Dn,s,r,a,o=vt,l=vt,c,u=Wn,h=1){if(u!==Wn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vr=class extends gi{constructor(e,t=Dn,n=Ti,s,r,a=vt,o=vt,l,c=Wn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function g(_,p,m,y,w,S,A,T,x,b,C){let R=S/x,U=A/b,F=S/2,N=A/2,O=T/2,G=x+1,Y=b+1,H=0,Q=0,W=new P;for(let ee=0;ee<Y;ee++){let he=ee*U-N;for(let be=0;be<G;be++){let We=be*R-F;W[_]=We*y,W[p]=he*w,W[m]=O,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[m]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(be/x),h.push(1-ee/b),H+=1}}for(let ee=0;ee<b;ee++)for(let he=0;he<x;he++){let be=f+he+G*ee,We=f+he+G*(ee+1),K=f+(he+1)+G*(ee+1),xe=f+(he+1)+G*ee;l.push(be,We,xe),l.push(We,K,xe),Q+=6}o.addGroup(d,Q,C),d+=Q,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xr=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,_=s+1,p=new P,m=new P;for(let y=0;y<=g;y++){let w=0,S=0,A=0,T=0;if(y<=n){let C=y/n,R=C*Math.PI/2;S=-u-e*Math.cos(R),A=e*Math.sin(R),T=-e*Math.cos(R),w=C*h}else if(y<=n+r){let C=(y-n)/r;S=-u+C*t,A=e,T=0,w=h+C*f}else{let C=(y-n-r)/n,R=C*Math.PI/2;S=u+e*Math.sin(R),A=e*Math.cos(R),T=e*Math.sin(R),w=h+f+C*h}let x=Math.max(0,Math.min(1,w/d)),b=0;y===0?b=-.5/s:y===g&&(b=.5/s);for(let C=0;C<=s;C++){let R=C/s,U=R*Math.PI*2,F=Math.sin(U),N=Math.cos(U);m.x=-A*N,m.y=S,m.z=A*F,o.push(m.x,m.y,m.z),p.set(-A*N,T,A*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,x)}if(y>0){let C=(y-1)*_;for(let R=0;R<s;R++){let U=C+R,F=C+R+1,N=y*_+R,O=y*_+R+1;a.push(U,F,N),a.push(F,O,N)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ws=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],p=n/2,m=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function y(){let S=new P,A=new P,T=0,x=(t-e)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,U=R*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,O=N*l+o,G=Math.sin(O),Y=Math.cos(O);A.x=U*G,A.y=-R*n+p,A.z=U*Y,h.push(A.x,A.y,A.z),S.set(G,x,Y).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-R),C.push(g++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=_[C][b],U=_[C+1][b],F=_[C+1][b+1],N=_[C][b+1];(e>0||C!==0)&&(u.push(R,U,N),T+=3),(t>0||C!==r-1)&&(u.push(U,F,N),T+=3)}c.addGroup(m,T,0),m+=T}function w(S){let A=g,T=new se,x=new P,b=0,C=S===!0?e:t,R=S===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),g++;let U=g;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),Y=Math.sin(O);x.x=C*Y,x.y=p*R,x.z=C*G,h.push(x.x,x.y,x.z),f.push(0,R,0),T.x=G*.5+.5,T.y=Y*.5*R+.5,d.push(T.x,T.y),g++}for(let F=0;F<s;F++){let N=A+F,O=U+F;S===!0?u.push(O,O+1,N):u.push(O+1,O,N),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends Ws{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new qe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ke(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends Xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var mf=new P,gf=new P,Ic=new Tu,Cc=new Tu,Pc=new Tu,Lo=class extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(gf.subVectors(s[0],s[1]).add(s[0]),c=gf);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ic.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),Cc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),Pc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Cc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Pc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ic.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sm(i,e){let t=1-i;return t*t*e}function bm(i,e){return 2*(1-i)*i*e}function Tm(i,e){return i*i*e}function Rr(i,e,t,n){return Sm(i,e)+bm(i,t)+Tm(i,n)}function wm(i,e){let t=1-i;return t*t*t*e}function Em(i,e){let t=1-i;return 3*t*t*i*e}function Am(i,e){return 3*(1-i)*i*i*e}function Rm(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return wm(i,e)+Em(i,t)+Am(i,n)+Rm(i,s)}var Yr=class extends gn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends gn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends gn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends gn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends gn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends gn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y),Rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(xf(o,l.x,c.x,u.x,h.x),xf(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Lo,CubicBezierCurve:Yr,CubicBezierCurve3:Do,EllipseCurve:Xs,LineCurve:Kr,LineCurve3:No,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Uo,SplineCurve:$r}),Fo=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zr(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Xs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class extends jr{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function Im(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Jr(r,a,t,o,l,c,0),a}function dd(i,e,t,n,s){let r;if(s===Xm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_f(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_f(a/n|0,i[a],i[a+1],r);return r&&Ys(r,r.next)&&(ea(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ys(t,t.next)||bt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pm(i,n,s,r):Cm(i)){e.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lm(ts(i),e),Jr(i,e,t,n,s,r,2)):a===2&&Dm(i,e,t,n,s,r):Jr(ts(i),e,t,n,s,r,1);break}}}function Cm(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Tr(s,o,r,l,a,c,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(u,h,f),_=Math.max(o,l,c),p=Math.max(u,h,f),m=Hc(d,g,e,t,n),y=Hc(_,p,e,t,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=y;){if(w.x>=d&&w.x<=_&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&Tr(o,u,l,h,c,f,w.x,w.y)&&bt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Tr(o,u,l,h,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=_&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&Tr(o,u,l,h,c,f,w.x,w.y)&&bt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Tr(o,u,l,h,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Lm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ys(n,s)&&md(n,t,t.next,s)&&Qr(n,s)&&Qr(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function Dm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=gd(a,o);a=ts(a,a.next),l=ts(l,l.next),Jr(a,e,t,n,s,r,0),Jr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=dd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hm(c))}s.sort(Um);for(let r=0;r<s.length;r++)t=Fm(s[r],t);return t}function Um(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fm(i,e){let t=Om(i,e);if(!t)return e;let n=gd(t,i);return ts(n,n.next),ts(t,t.next)}function Om(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ys(i,t))return t;do{if(Ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Qr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Bm(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Bm(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function zm(i,e,t,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&pd(i,e,t,n,s,r,a,o)}function Gm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vm(i,e)&&(Qr(i,e)&&Qr(e,i)&&Wm(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Ys(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ys(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let s=ho(bt(i,e,t)),r=ho(bt(i,e,n)),a=ho(bt(t,n,i)),o=ho(bt(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function Vm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qr(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function Wm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gd(i,e){let t=Gc(i.i,i.x,i.y),n=Gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _f(i,e,t,n){let s=Gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vc=class{static triangulate(e,t,n=2){return Im(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vf(e),yf(n,e);let a=e.length;t.forEach(vf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yf(n,t[l]);let o=Vc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ta=class i extends Dt{constructor(e=new qs([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qm,w,S=!1,A,T,x,b;if(m){w=m.getSpacedPoints(u),S=!0,f=!1;let J=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,J),T=new P,x=new P,b=new P}f||(p=0,d=0,g=0,_=0);let C=o.extractPoints(c),R=C.shape,U=C.holes;!Yi.isClockWise(R)&&(R=R.reverse());for(let J=0,ce=U.length;J<ce;J++){let ae=U[J];Yi.isClockWise(ae)&&(U[J]=ae.reverse())}function N(J){let ae=10000000000000001e-36,Te=J[0];for(let me=1;me<=J.length;me++){let Xe=me%J.length,Le=J[Xe],et=Le.x-Te.x,it=Le.y-Te.y,ut=et*et+it*it,D=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Te.x),Math.abs(Te.y)),It=ae*D*D;if(ut<=It){J.splice(Xe,1),me--;continue}Te=Le}}N(R),U.forEach(N);let O=U.length,G=R;for(let J=0;J<O;J++){let ce=U[J];R=R.concat(ce)}function Y(J,ce,ae){return ce||ze("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ce,ae)}let H=R.length;function Q(J,ce,ae){let Te,me,Xe,Le=J.x-ce.x,et=J.y-ce.y,it=ae.x-J.x,ut=ae.y-J.y,D=Le*Le+et*et,It=Le*ut-et*it;if(Math.abs(It)>Number.EPSILON){let tt=Math.sqrt(D),mt=Math.sqrt(it*it+ut*ut),oe=ce.x-et/tt,Et=ce.y+Le/tt,Be=ae.x-ut/mt,Ge=ae.y+it/mt,E=((Be-oe)*ut-(Ge-Et)*it)/(Le*ut-et*it);Te=oe+Le*E-J.x,me=Et+et*E-J.y;let v=Te*Te+me*me;if(v<=2)return new se(Te,me);Xe=Math.sqrt(v/2)}else{let tt=!1;Le>Number.EPSILON?it>Number.EPSILON&&(tt=!0):Le<-Number.EPSILON?it<-Number.EPSILON&&(tt=!0):Math.sign(et)===Math.sign(ut)&&(tt=!0),tt?(Te=-et,me=Le,Xe=Math.sqrt(D)):(Te=Le,me=et,Xe=Math.sqrt(D/2))}return new se(Te/Xe,me/Xe)}let W=[];for(let J=0,ce=G.length,ae=ce-1,Te=J+1;J<ce;J++,ae++,Te++)ae===ce&&(ae=0),Te===ce&&(Te=0),W[J]=Q(G[J],G[ae],G[Te]);let ee=[],he,be=W.concat();for(let J=0,ce=O;J<ce;J++){let ae=U[J];he=[];for(let Te=0,me=ae.length,Xe=me-1,Le=Te+1;Te<me;Te++,Xe++,Le++)Xe===me&&(Xe=0),Le===me&&(Le=0),he[Te]=Q(ae[Te],ae[Xe],ae[Le]);ee.push(he),be=be.concat(he)}let We;if(p===0)We=Yi.triangulateShape(G,U);else{let J=[],ce=[];for(let ae=0;ae<p;ae++){let Te=ae/p,me=d*Math.cos(Te*Math.PI/2),Xe=g*Math.sin(Te*Math.PI/2)+_;for(let Le=0,et=G.length;Le<et;Le++){let it=Y(G[Le],W[Le],Xe);Fe(it.x,it.y,-me),Te===0&&J.push(it)}for(let Le=0,et=O;Le<et;Le++){let it=U[Le];he=ee[Le];let ut=[];for(let D=0,It=it.length;D<It;D++){let tt=Y(it[D],he[D],Xe);Fe(tt.x,tt.y,-me),Te===0&&ut.push(tt)}Te===0&&ce.push(ut)}}We=Yi.triangulateShape(J,ce)}let K=We.length,xe=g+_;for(let J=0;J<H;J++){let ce=f?Y(R[J],be[J],xe):R[J];S?(x.copy(A.normals[0]).multiplyScalar(ce.x),T.copy(A.binormals[0]).multiplyScalar(ce.y),b.copy(w[0]).add(x).add(T),Fe(b.x,b.y,b.z)):Fe(ce.x,ce.y,0)}for(let J=1;J<=u;J++)for(let ce=0;ce<H;ce++){let ae=f?Y(R[ce],be[ce],xe):R[ce];S?(x.copy(A.normals[J]).multiplyScalar(ae.x),T.copy(A.binormals[J]).multiplyScalar(ae.y),b.copy(w[J]).add(x).add(T),Fe(b.x,b.y,b.z)):Fe(ae.x,ae.y,h/u*J)}for(let J=p-1;J>=0;J--){let ce=J/p,ae=d*Math.cos(ce*Math.PI/2),Te=g*Math.sin(ce*Math.PI/2)+_;for(let me=0,Xe=G.length;me<Xe;me++){let Le=Y(G[me],W[me],Te);Fe(Le.x,Le.y,h+ae)}for(let me=0,Xe=U.length;me<Xe;me++){let Le=U[me];he=ee[me];for(let et=0,it=Le.length;et<it;et++){let ut=Y(Le[et],he[et],Te);S?Fe(ut.x,ut.y+w[u-1].y,w[u-1].x+ae):Fe(ut.x,ut.y,h+ae)}}}we(),Ue();function we(){let J=s.length/3;if(f){let ce=0,ae=H*ce;for(let Te=0;Te<K;Te++){let me=We[Te];yt(me[2]+ae,me[1]+ae,me[0]+ae)}ce=u+p*2,ae=H*ce;for(let Te=0;Te<K;Te++){let me=We[Te];yt(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let ce=0;ce<K;ce++){let ae=We[ce];yt(ae[2],ae[1],ae[0])}for(let ce=0;ce<K;ce++){let ae=We[ce];yt(ae[0]+H*u,ae[1]+H*u,ae[2]+H*u)}}n.addGroup(J,s.length/3-J,0)}function Ue(){let J=s.length/3,ce=0;_e(G,ce),ce+=G.length;for(let ae=0,Te=U.length;ae<Te;ae++){let me=U[ae];_e(me,ce),ce+=me.length}n.addGroup(J,s.length/3-J,1)}function _e(J,ce){let ae=J.length;for(;--ae>=0;){let Te=ae,me=ae-1;me<0&&(me=J.length-1);for(let Xe=0,Le=u+p*2;Xe<Le;Xe++){let et=H*Xe,it=H*(Xe+1),ut=ce+Te+et,D=ce+me+et,It=ce+me+it,tt=ce+Te+it;Oe(ut,D,It,tt)}}}function Fe(J,ce,ae){l.push(J),l.push(ce),l.push(ae)}function yt(J,ce,ae){je(J),je(ce),je(ae);let Te=s.length/3,me=y.generateTopUV(n,s,Te-3,Te-2,Te-1);ot(me[0]),ot(me[1]),ot(me[2])}function Oe(J,ce,ae,Te){je(J),je(ce),je(Te),je(ce),je(ae),je(Te);let me=s.length/3,Xe=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);ot(Xe[0]),ot(Xe[1]),ot(Xe[3]),ot(Xe[1]),ot(Xe[2]),ot(Xe[3])}function je(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function ot(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kc[s.type]().fromJSON(s)),new i(n,e.options)}},qm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-h),new se(f,1-g),new se(_,1-m)]:[new se(o,1-l),new se(u,1-h),new se(d,1-g),new se(p,1-m)]}};function Ym(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class i extends Dt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,f=new se,d=new P,g=new P,_=new P,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){let w=n+y*u*s,S=Math.sin(w),A=Math.cos(w);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*S,h.y=e[T].y,h.z=e[T].x*A,a.push(h.x,h.y,h.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=l[3*T+0]*S,b=l[3*T+1],C=l[3*T+0]*A;c.push(x,b,C)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let S=w+y*e.length,A=S,T=S+e.length,x=S+e.length+1,b=S+1;r.push(A,T,b),r.push(x,b,T)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xi=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-a;for(let w=0;w<c;w++){let S=w*h-r;g.push(S,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,S=y+c*(m+1),A=y+1+c*(m+1),T=y+1+c*m;d.push(w,S,T),d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ns=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,f=new P,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],w=m/n,S=a+w*o,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;h.x=-T*Math.cos(R),h.y=A,h.z=T*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(C+x,1-w),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let w=u[m][y+1],S=u[m][y],A=u[m+1][y],T=u[m+1][y+1];(m!==0||a>0)&&d.push(w,S,T),(m!==n-1||l<Math.PI)&&d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new P,d=new P,g=new P;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(m,y,S),l.push(y,w,S)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mf(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function Mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Km(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var xd={clone:us,merge:Kt},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nt=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ia=class extends Qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Jm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,l=2*n-t;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+y*a[c+A]+w*a[l+A]+S*a[h+A];return r}},Ho=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Go=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=d*f+g*2,y=h[m],w=h[m+1],S=e*f+g*2,A=u[S],T=u[S+1],x=e0(n,t,y,A,s);r[g]=_d(x,_,w,T,p)}return r}};function _d(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function e0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=_d(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wr(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ki:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wr(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wr(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Zi;var _i=class extends an{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ki;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var vi=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};vi.prototype.ValueTypeName="number";var Wo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yi=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends an{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ki;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],s=Qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(n0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(an.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=jm(l);l=Sf(l,1,u),c=Sf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new vi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return sa;case"quaternion":return yi;case"bool":case"boolean":return _i;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function n0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t0(i.type);if(i.times===void 0){let n=[],s=[];Jm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),wr(i.settings)&&(t.settings={inTangents:Li(i.settings.inTangents,Float32Array),outTangents:Li(i.settings.outTangents,Float32Array)}),t}var Gn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Xo,$n=class{constructor(e){this.manager=e!==void 0?e:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var di={},Wc=class extends Error{constructor(e,t){super(e),this.response=t}},Ks=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:s});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=di[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:w,value:S})=>{if(w)m.close();else{_+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,x=u.length;T<x;T++){let b=u[T];b.onProgress&&b.onProgress(A)}m.enqueue(S),y()}},w=>{m.error(w)})}}});return new Response(p)}else throw new Wc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Gn.add(`file:${e}`,c);let u=di[e];delete di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=di[e];if(u===void 0)throw this.manager.itemError(e),c;delete di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ws=new WeakMap,qo=class extends $n{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ls("img");function l(){u(),t&&t(this);let h=ws.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ws.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gn.remove(`image:${e}`);let f=ws.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var aa=class extends $n{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ss=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new qe,Ef=new P,Af=new P,Zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fo=new P,po=new dn,Hn=new P,la=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fo,po,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new P,Rf=new se,If=new se,Ft=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,If),t.subVectors(If,Rf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xc=class extends Zs{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$i*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ca=class extends ss{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},qc=class extends Zs{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},Si=class extends ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends Zs{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dc=new WeakMap,ua=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Dc.has(a)===!0?(s&&s(Dc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dc.set(l,c),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Es=-90,As=1,$s=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Es,As,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Es,As,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Es,As,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Es,As,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Es,As,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Es,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",i0=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",s0="[^"+Eu.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Au),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),c0=new RegExp("^"+r0+a0+o0+l0+"$"),u0=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],Kc=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(t.objectIndex)||mo.includes(s)||mo.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Kc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var Zc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ru(i,e,t,n){let s=h0(n);switch(t){case du:return i*e;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case pu:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(e,8)/4;case sl:case al:return Math.max(i,8)*Math.max(e,8)/2;case ll:case cl:case hl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case ya:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Il:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(i){switch(i){case ln:case cu:return{byteLength:1,components:1};case er:case uu:case Nn:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case Dn:case jo:case en:return{byteLength:4,components:1};case hu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function d0(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let _=f[d],p=f[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let p=f[g];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:rg,envmap_vertex:Z0,fog_vertex:$0,fog_pars_vertex:j0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:hg,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Eg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:$g,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:Qg,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:vx,depth_frag:yx,distance_vert:Mx,distance_frag:Sx,equirect_vert:bx,equirect_frag:Tx,linedashed_vert:wx,linedashed_frag:Ex,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Ix,meshlambert_frag:Cx,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Hx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},Aa=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:os});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ot),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $s(1,10,null),this._boxMesh=new rt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ti||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,e,t){return new Aa(i,{minFilter:Qn,generateMipmaps:e,type:Nn,colorSpace:Jt,depthBuffer:t})}function sr(i,e,t){return new Kn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Vt,blending:os,depthTest:!1,depthWrite:!1})}function yd(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,Sd=256,Kx=512,Pu=class{constructor(e){this._cubeMapGenerator=new Bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ta(6/r),16),Yx),o=Math.min(2*a,Sd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=Ot);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zx());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ti||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ta(s),Sd),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zx(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ni={basic:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Kt([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Kt([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Kt([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Kt([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Kt([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ni.physical={uniforms:Kt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Fl={r:0,b:0,g:0},$x=new qe,Gd=new Ve;Gd.set(-1,0,0,0,1,0,0,0,1);function jx(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,g=null;function _(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ti||x===Ui||x===da||x===pa)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(A):T=e.get(T)}return T}function p(A){let T=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Pu(i)),x.renderTarget=g.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(A){let T=!1,x=_(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new rt(new Yn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:us(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gd),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==dt,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new rt(new xi(2,2),new Kn({name:"BackgroundMaterial",uniforms:us(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,T){A.getRGB(Fl,wu(i)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:m,addToRenderList:y,dispose:S}}function Jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,F,N,O,G){let Y=!1,H=h(U,O,N,F);r!==H&&(r=H,c(r.object)),Y=d(U,O,N,G),Y&&g(U,O,N,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(U,F,N,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,F,N,O){let G=O.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let H=U.isInstancedMesh===!0?U.id:0,Q=Y[H];Q===void 0&&(Q={},Y[H]=Q);let W=Q[N.id];W===void 0&&(W={},Q[N.id]=W);let ee=W[G];return ee===void 0&&(ee=f(l()),W[G]=ee),ee}function f(U){let F=[],N=[],O=[];for(let G=0;G<t;G++)F[G]=0,N[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:U,attributes:{},index:null}}function d(U,F,N,O){let G=r.attributes,Y=F.attributes,H=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let he=G[W],be=Y[W];if(be===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(U,F,N,O){let G={},Y=F.attributes,H=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let he=Y[W];he===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let be={};be.attribute=he,he&&he.data&&(be.data=he.data),G[W]=be,H++}r.attributes=G,r.attributesNum=H,r.index=O}function _(){let U=r.newAttributes;for(let F=0,N=U.length;F<N;F++)U[F]=0}function p(U){m(U,0)}function m(U,F){let N=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;N[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),G[U]!==F&&(i.vertexAttribDivisor(U,F),G[U]=F)}function y(){let U=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==U[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function w(U,F,N,O,G,Y,H){H===!0?i.vertexAttribIPointer(U,F,N,G,Y):i.vertexAttribPointer(U,F,N,O,G,Y)}function S(U,F,N,O){_();let G=O.attributes,Y=N.getAttributes(),H=F.defaultAttributeValues;for(let Q in Y){let W=Y[Q];if(W.location>=0){let ee=G[Q];if(ee===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let he=ee.normalized,be=ee.itemSize,We=e.get(ee);if(We===void 0)continue;let K=We.buffer,xe=We.type,we=We.bytesPerElement,Ue=xe===i.INT||xe===i.UNSIGNED_INT||ee.gpuType===jo;if(ee.isInterleavedBufferAttribute){let _e=ee.data,Fe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<W.locationSize;Oe++)m(W.location+Oe,_e.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)p(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Oe=0;Oe<W.locationSize;Oe++)w(W.location+Oe,be/W.locationSize,xe,he,Fe*we,(yt+be/W.locationSize*Oe)*we,Ue)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)m(W.location+_e,ee.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<W.locationSize;_e++)p(W.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<W.locationSize;_e++)w(W.location+_e,be/W.locationSize,xe,he,be*we,be/W.locationSize*_e*we,Ue)}}else if(H!==void 0){let he=H[Q];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}y()}function A(){C();for(let U in n){let F=n[U];for(let N in F){let O=F[N];for(let G in O){let Y=O[G];for(let H in Y)u(Y[H].object),delete Y[H];delete O[G]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let N in F){let O=F[N];for(let G in O){let Y=O[G];for(let H in Y)u(Y[H].object),delete Y[H];delete O[G]}}delete n[U.id]}function x(U){for(let F in n){let N=n[F];for(let O in N){let G=N[O];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let H in Y)u(Y[H].object),delete Y[H];delete G[U.id]}}}function b(U){for(let F in n){let N=n[F],O=U.isInstancedMesh===!0?U.id:0,G=N[O];if(G!==void 0){for(let Y in G){let H=G[Y];for(let Q in H)u(H[Q].object),delete H[Q];delete G[Y]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Qx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Mn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ln&&x!==en&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:T}}function t_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,w=y*4,S=m.clippingState||null;l.value=S,S=u(g,f,w,d);for(let A=0;A!==w;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=d;w!==_;++w,S+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var bd=256,n_=3,i_=20,Vd=256,Wd=16,s_=3,r_=new P,a_=new De,ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(a_));let p=new $s(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bd,Ta(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===Ui?this._setSize(e.image.length===0?bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zl(e,!1,!1),n=Math.log2(e)-n_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function l_(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function c_(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function u_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===da||d===pa)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Aa(g.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===da||d===pa,_=d===Ti||d===Ui;if(g||_){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ir(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new ir(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===da?f.mapping=Ti:d===pa&&(f.mapping=Ui),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function h_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=p.count>=65535?Os:Fs,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,C=0;b<y;b+=3){let R=x[b+0],U=x[b+1],F=x[b+2];A[C++]=R,A[C++]=U,A[C++]=U,A[C++]=F,A[C++]=F,A[C++]=R}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,R=x+1,U=x+2;A[b++]=C,A[b++]=R,A[b++]=R,A[b++]=U,A[b++]=U,A[b++]=C}}S.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function f(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function d_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function p_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*A*4*h),x=new Lr(T,S,A,h);x.type=en,x.needsUpdate=!0;let b=w*4;for(let R=0;R<h;R++){let U=p[R],F=m[R],N=y[R],O=S*A*4*R;for(let G=0;G<U.count;G++){let Y=G*b;d===!0&&(s.fromBufferAttribute(U,G),T[O+Y+0]=s.x,T[O+Y+1]=s.y,T[O+Y+2]=s.z,T[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(F,G),T[O+Y+4]=s.x,T[O+Y+5]=s.y,T[O+Y+6]=s.z,T[O+Y+7]=0),_===!0&&(s.fromBufferAttribute(N,G),T[O+Y+8]=s.x,T[O+Y+9]=s.y,T[O+Y+10]=s.z,T[O+Y+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new se(S,A)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function g_(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var x_={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function __(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Dt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let h=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rt(u,h),d=new rs(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],S=!1,A=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<w.length;b++){let C=w[b];C.setSize&&C.setSize(T,x)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new pn(x,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new gi(x,b),r===!0&&(c.format=ei,c.type=cs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(x,b),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===Jn&&w.length===0)return!1;if(y=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Jn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,p=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let C=a,R=o;for(let U=0;U<w.length;U++){let F=w[U];F.enabled!==!1&&(F.render(T,R,C,b),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,h.defines={},Je.getTransfer(g)===dt&&(h.defines.SRGB_TRANSFER="");let U=x_[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(y),T.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Xd=new Bt,qd=new gi(1,1),Yd=new Vr(1),Kd=new Lr,Zd=new Ao,$d=new Hr,Td=[],wd=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),kt(t,n)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),kt(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),kt(t,n)}}function E_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=_u,i.needsUpdate=!0),i}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(qd):r=Xd,t.setTexture2D(e||r,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zd,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Yd):r=$d,t.setTextureCube(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return I_;case 5125:return C_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W_(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X_(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function K_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function $_(i,e){i.uniform1uiv(this.addr,e)}function j_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function Q_(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(qd):a=Xd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zd,r[a])}function nv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl(Yd):a=$d;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return Z_;case 5125:return $_;case 36294:return j_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Id(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),a=Iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(t,c===void 0?new Lu(o,i,e):new Du(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Nu(o),Id(t,h)),t=h}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var av=37297,ov=0;function lv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pd=new Ve;function cv(i){Je._getMatrix(Pd,Je.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(e),o)}else return r}function uv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[fa]:"ACESFilmic",[au]:"AgX",[ou]:"Neutral",[ru]:"Custom"};function fv(i,e){let t=hv[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new P;function dv(){Je.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ea(i){return i!==""}function Dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(xv,_v)}function _v(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uu(t)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(vv,yv)}function yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Mv={[ha]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Ui]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tv(t),h=Ev(t),f=pv(t),d=mv(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(_=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Jn?fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,uv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Uu(a),a=Dd(a,t),a=Nd(a,t),o=Uu(o),o=Dd(o,t),o=Nd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,w=m+p+o,S=Cd(s,s.VERTEX_SHADER,y),A=Cd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",O=U.trim(),G=F.trim(),Y=N.trim(),H=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let W=Ld(s,S,"vertex"),ee=Ld(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+ee)}else O!==""?Pe("WebGLProgram: Program Info Log:",O):(G===""||Y==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new nr(s,g),b=gv(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,av)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var Rv=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}};function Iv(i){return i===Fi||i===ya||i===Ma}function Cv(i,e,t,n,s,r){let a=new Dr,o=new Fu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,R,U,F){let N=R.fog,O=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||G,Y),Q=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=ee!==void 0?ee.length:0,be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let We,K,xe,we;if(Q){let ye=ni[Q];We=ye.vertexShader,K=ye.fragmentShader}else{We=x.vertexShader,K=x.fragmentShader;let ye=o.getVertexShaderStage(x),Ze=o.getFragmentShaderStage(x);o.update(x,ye,Ze),xe=ye.id,we=Ze.id}let Ue=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,yt=U.isBatchedMesh===!0,Oe=!!x.map,je=!!x.matcap,ot=!!H,J=ot&&H.isPMREMTexture===!0,ce=!!x.aoMap,ae=!!x.lightMap,Te=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Xe=!!x.displacementMap,Le=!!x.emissiveMap,et=!!x.metalnessMap,it=!!x.roughnessMap,ut=x.anisotropy>0,D=x.clearcoat>0,It=x.diffuseRoughness>0,tt=x.dispersion>0,mt=x.retroreflectivity>0,oe=x.iridescence>0,Et=x.sheen>0,Be=x.transmission>0,Ge=ut&&!!x.anisotropyMap,E=D&&!!x.clearcoatMap,v=D&&!!x.clearcoatNormalMap,B=D&&!!x.clearcoatRoughnessMap,te=It&&!!x.diffuseRoughnessMap,j=oe&&!!x.iridescenceMap,le=oe&&!!x.iridescenceThicknessMap,fe=Et&&!!x.sheenColorMap,Z=Et&&!!x.sheenRoughnessMap,$=!!x.specularMap,ue=!!x.specularColorMap,Ee=!!x.specularIntensityMap,I=Be&&!!x.transmissionMap,X=Be&&!!x.thicknessMap,ne=!!x.gradientMap,re=!!x.alphaMap,ge=x.alphaTest>0,ve=!!x.alphaHash,ke=!!x.extensions,ie=Jn;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ye=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ce={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:We,fragmentShader:K,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:yt,batchingColor:yt&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:je,envMap:ot,envMapMode:ot&&H.mapping,envMapPMREM:J,envMapMaxLod:J?Ye.length-1:null,envMapSize:J?Ye[0].width:null,aoMap:ce,lightMap:ae,bumpMap:Te,normalMap:me,displacementMap:Xe,emissiveMap:Le,normalMapObjectSpace:me&&x.normalMapType===td,normalMapTangentSpace:me&&x.normalMapType===ba,packedNormalMap:me&&x.normalMapType===ba&&Iv(x.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:ut,anisotropyMap:Ge,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:It,diffuseRoughnessMap:te,dispersion:tt,retroreflection:mt,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Et,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:$,specularColorMap:ue,specularIntensityMap:Ee,transmission:Be,transmissionMap:I,thicknessMap:X,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ge,alphaHash:ve,combine:x.combine,mapUv:Oe&&d(x.map.channel),aoMapUv:ce&&d(x.aoMap.channel),lightMapUv:ae&&d(x.lightMap.channel),bumpMapUv:Te&&d(x.bumpMap.channel),normalMapUv:me&&d(x.normalMap.channel),displacementMapUv:Xe&&d(x.displacementMap.channel),emissiveMapUv:Le&&d(x.emissiveMap.channel),metalnessMapUv:et&&d(x.metalnessMap.channel),roughnessMapUv:it&&d(x.roughnessMap.channel),anisotropyMapUv:Ge&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:ue&&d(x.specularColorMap.channel),specularIntensityMapUv:Ee&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(me||ut),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Oe||re),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===Vt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=f[x.type],C;if(b){let R=ni[b];C=xd.clone(R.uniforms)}else C=x.uniforms;return C}function w(x,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new Av(i,b,x,s),c.push(C),u.set(b,C)),C}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function Pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,p,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=m),e++,y}function l(f,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=o(f,d,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(f,d,g,_,p,m){let y=o(f,d,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||Lv),n.length>1&&n.sort(d||Od),s.length>1&&s.sort(d||Od)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bd,i.set(n,[a])):s>=r.length?(a=new Bd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Nv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new qe,a=new qe;function o(c){let u=0,h=0,f=0,d=0,g=0,_=0,p=0,m=0,y=0,w=0,S=0,A=0,T=0,x=0,b=0,C=0;c.sort(Ov);for(let U=0,F=c.length;U<F;U++){let N=c[U],O=N.color,G=N.intensity,Y=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,ee=t.get(N);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=H;let he=W.getViewportCount();for(let be=0;be<he;be++)n.sunShadowMatrix[_+be]=W.getMatrix(be),n.sunShadowCascade[_+be]=W._cascadeData[be];_+=he,g++}n.sun[d]=Q,d++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,ee=t.get(N);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=Q,p++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=Y,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[y]=Q;let W=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,W.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[y]=W.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=H,x++}y++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=Q,w++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let W=N.shadow,ee=t.get(N);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=N.shadow.matrix,T++}n.point[m]=Q,m++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(G),Q.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[S]=Q,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=b,n.version=Fv++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function zd(i){let e=new Bv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zd(i),e.set(s,[o])):r>=a.length?(o=new zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Vv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],kd=new qe,wa=new P,Cu=new P;function Wv(i,e,t){let n=new Di,s=new se,r=new se,a=new ct,o=new Bo,l=new zo,c={},u=t.maxTextureSize,h={[jn]:Vt,[Vt]:jn,[on]:on},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:kv,fragmentShader:Hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ko&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(os),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=T.length;O<G;O++){let Y=T[O],H=Y.shadow;if(H===void 0){Pe("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===js){if(Y.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pn(s.x,s.y,{format:Fi,type:Nn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new gi(s.x,s.y,en),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Wn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vt,H.map.depthTexture.magFilter=vt}else Y.isPointLight?(H.map=new Aa(s.x),H.map.depthTexture=new Vr(s.x,Dn)):(H.map=new pn(s.x,s.y),H.map.depthTexture=new gi(s.x,s.y,Dn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Wn,this.type===ha?(H.map.depthTexture.compareFunction=W?xu:gu,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vt,H.map.depthTexture.magFilter=vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let be=0;be<ee;be++){let We=H.getCamera(be);if(Y.isPointLight){let K=H.camera,xe=H.matrix,we=Y.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),wa.setFromMatrixPosition(Y.matrixWorld),K.position.copy(wa),Cu.copy(K.position),Cu.add(Gv[be]),K.up.copy(Vv[be]),K.lookAt(Cu),K.updateMatrixWorld(),xe.makeTranslation(-wa.x,-wa.y,-wa.z),kd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(kd,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,be),i.clear();else{be===0&&(i.setRenderTarget(H.map),i.clear());let K=H.getViewport(be);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=H.getFrustum(be),S(x,b,We,Y,he,this.type)}H.isPointLightShadow!==!0&&this.type===js&&y(H,b),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,U)};function y(T,x){let b=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(s.x,s.y,{format:Fi,type:Nn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function w(T,x,b,C){let R=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,N=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[N];G===void 0&&(G=R.clone(),O[N]=G,x.addEventListener("dispose",A)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===js?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=b}return R}function S(T,x,b,C,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let O=e.update(T),G=T.material;if(Array.isArray(G)){let Y=O.groups;for(let H=0,Q=Y.length;H<Q;H++){let W=Y[H],ee=G[W.materialIndex];if(ee&&ee.visible){let he=w(T,ee,C,U);T.onBeforeShadow(i,T,x,b,O,he,W),i.renderBufferDirect(b,null,O,he,T,W),T.onAfterShadow(i,T,x,b,O,he,W)}}}else if(G.visible){let Y=w(T,G,C,U);T.onBeforeShadow(i,T,x,b,O,Y,null),i.renderBufferDirect(b,null,O,Y,T,null),T.onAfterShadow(i,T,x,b,O,Y,null)}}let N=T.children;for(let O=0,G=N.length;O<G;O++)S(N[O],x,b,C,R,U)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let C=c[b],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Xv(i,e){function t(){let I=!1,X=new ct,ne=null,re=new ct(0,0,0,0);return{setMask:function(ge){ne!==ge&&!I&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){I=ge},setClear:function(ge,ve,ke,ie,Ye){Ye===!0&&(ge*=ie,ve*=ie,ke*=ie),X.set(ge,ve,ke,ie),re.equals(X)===!1&&(i.clearColor(ge,ve,ke,ie),re.copy(X))},reset:function(){I=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,ne=null,re=null,ge=null;return{setReversed:function(ve){if(X!==ve){let ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),X=ve;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(ve){ve?_e(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(ve){ne!==ve&&!I&&(i.depthMask(ve),ne=ve)},setFunc:function(ve){if(X&&(ve=hd[ve]),re!==ve){switch(ve){case _o:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ve}},setLocked:function(ve){I=ve},setClear:function(ve){ge!==ve&&(ge=ve,X&&(ve=1-ve),i.clearDepth(ve))},reset:function(){I=!1,ne=null,re=null,ge=null,X=!1}}}function s(){let I=!1,X=null,ne=null,re=null,ge=null,ve=null,ke=null,ie=null,Ye=null;return{setTest:function(Ce){I||(Ce?_e(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ce){X!==Ce&&!I&&(i.stencilMask(Ce),X=Ce)},setFunc:function(Ce,ye,Ze){(ne!==Ce||re!==ye||ge!==Ze)&&(i.stencilFunc(Ce,ye,Ze),ne=Ce,re=ye,ge=Ze)},setOp:function(Ce,ye,Ze){(ve!==Ce||ke!==ye||ie!==Ze)&&(i.stencilOp(Ce,ye,Ze),ve=Ce,ke=ye,ie=Ze)},setLocked:function(Ce){I=Ce},setClear:function(Ce){Ye!==Ce&&(i.clearStencil(Ce),Ye=Ce)},reset:function(){I=!1,X=null,ne=null,re=null,ge=null,ve=null,ke=null,ie=null,Ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,S=null,A=null,T=null,x=null,b=new De(0,0,0),C=0,R=!1,U=null,F=null,N=null,O=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let ee=null,he={},be=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),K=new ct().fromArray(be),xe=new ct().fromArray(We);function we(I,X,ne,re){let ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(I,ve),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ne;ke++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(X+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}let Ue={};Ue[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Is),me(!1),Xe($c),_e(i.CULL_FACE),ae(os);function _e(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Fe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function yt(I,X){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===X&&f[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),f[i.DRAW_FRAMEBUFFER]=X,f[i.READ_FRAMEBUFFER]=X,!0):f[I]===X?!1:(i.bindFramebuffer(I,X),f[I]=X,!0)}function Oe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function je(I,X){let ne=g,re=!1;if(I){ne=d.get(X),ne===void 0&&(ne=[],d.set(X,ne));let ge=I.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ke=ge.length;ve<ke;ve++)ne[ve]=i.COLOR_ATTACHMENT0+ve;ne.length=ge.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function ot(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let J={[ls]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};J[Uf]=i.MIN,J[Ff]=i.MAX;let ce={[Of]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[eu]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[tu]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(I,X,ne,re,ge,ve,ke,ie,Ye,Ce){if(I===os){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),I!==Lf){if(I!==m||Ce!==R){if((y!==ls||A!==ls)&&(i.blendEquation(i.FUNC_ADD),y=ls,A=ls),Ce)switch(I){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}w=null,S=null,T=null,x=null,b.set(0,0,0),C=0,m=I,R=Ce}return}ge=ge||X,ve=ve||ne,ke=ke||re,(X!==y||ge!==A)&&(i.blendEquationSeparate(J[X],J[ge]),y=X,A=ge),(ne!==w||re!==S||ve!==T||ke!==x)&&(i.blendFuncSeparate(ce[ne],ce[re],ce[ve],ce[ke]),w=ne,S=re,T=ve,x=ke),(ie.equals(b)===!1||Ye!==C)&&(i.blendColor(ie.r,ie.g,ie.b,Ye),b.copy(ie),C=Ye),m=I,R=!1}function Te(I,X){I.side===on?Fe(i.CULL_FACE):_e(i.CULL_FACE);let ne=I.side===Vt;X&&(ne=!ne),me(ne),I.blending===Js&&I.transparent===!1?ae(os):ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Xe(I){I!==Cf?(_e(i.CULL_FACE),I!==F&&(I===$c?i.cullFace(i.BACK):I===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),F=I}function Le(I){I!==N&&(H&&i.lineWidth(I),N=I)}function et(I,X,ne){I?(_e(i.POLYGON_OFFSET_FILL),(O!==X||G!==ne)&&(O=X,G=ne,a.getReversed()&&(X=-X,ne=-ne),i.polygonOffset(X,ne))):Fe(i.POLYGON_OFFSET_FILL)}function it(I){I?_e(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function ut(I){I===void 0&&(I=i.TEXTURE0+Y-1),ee!==I&&(i.activeTexture(I),ee=I)}function D(I,X,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+Y-1:ne=ee);let re=he[ne];re===void 0&&(re={type:void 0,texture:void 0},he[ne]=re),(re.type!==I||re.texture!==X)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(I,X||Ue[I]),re.type=I,re.texture=X)}function It(){let I=he[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function oe(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Et(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function j(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function le(I,X){h[I]!==X&&(i.pixelStorei(I,X),h[I]=X)}function fe(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Z(I){xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function $(I,X){let ne=c.get(X);ne===void 0&&(ne=new WeakMap,c.set(X,ne));let re=ne.get(I);re===void 0&&(re=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,re,re),ne.set(I,re))}function ue(I,X,ne){let ge=c.get(X).get(I);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,he={},f={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,S=null,A=null,T=null,x=null,b=new De(0,0,0),C=0,R=!1,U=null,F=null,N=null,O=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Fe,bindFramebuffer:yt,getBoundFramebuffer:Oe,drawBuffers:je,useProgram:ot,setBlending:ae,setMaterial:Te,setFlipSided:me,setCullFace:Xe,setLineWidth:Le,setPolygonOffset:et,setScissorTest:it,activeTexture:ut,bindTexture:D,unbindTexture:It,compressedTexImage2D:tt,compressedTexImage3D:mt,texImage2D:B,texImage3D:te,pixelStorei:le,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ue,texStorage2D:E,texStorage3D:v,texSubImage2D:oe,texSubImage3D:Et,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ge,scissor:fe,viewport:Z,reset:Ee}}function qv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):Ls("canvas")}function y(E,v,B){let te=1,j=Ge(E);if((j.width>B||j.height>B)&&(te=B/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(te*j.width),fe=Math.floor(te*j.height);f===void 0&&(f=m(le,fe));let Z=v?m(le,fe):f;return Z.width=le,Z.height=fe,Z.getContext("2d").drawImage(E,0,0,le,fe),Pe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+fe+")."),Z}else return"data"in E&&Pe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function w(E){return E.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function S(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,B,te,j,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),B===i.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),B===i.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),B===i.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let $=le?Cr:Je.getTransfer(j);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=$===dt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),B===i.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(E,v){let B;return E?v===null||v===Dn||v===cs?B=i.DEPTH24_STENCIL8:v===en?B=i.DEPTH32F_STENCIL8:v===er&&(B=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===cs?B=i.DEPTH_COMPONENT24:v===en?B=i.DEPTH_COMPONENT32F:v===er&&(B=i.DEPTH_COMPONENT16),B}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==vt&&E.minFilter!==Ot?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function C(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),_.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function U(E){N(E.target)}function F(E){O(E.target)}function N(E){E.removeEventListener("dispose",U),R(E),Y(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),Q(E)}function G(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):N(v))}g.clear(),h.clear()}function Y(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,te=d.get(B);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(E),Object.keys(te).length===0&&d.delete(B)}n.remove(E)}function H(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,te=d.get(B);delete te[v.__cacheKey],a.memory.textures--}function Q(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&N(B),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let le=0;le<v.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[j][le]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=E.textures;for(let j=0,le=te.length;j<le;j++){let fe=n.get(te[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(E)}let W=0;function ee(){W=0}function he(){return W}function be(E){W=E}function We(){let E=W;return E>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function xe(E,v){let B=n.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let te=E.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function we(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ae(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Ue(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ae(B,E,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function _e(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Te(B,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Fe={[Vn]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Cs]:i.MIRRORED_REPEAT},yt={[vt]:i.NEAREST,[Qs]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Oe={[id]:i.NEVER,[_u]:i.ALWAYS,[sd]:i.LESS,[gu]:i.LEQUAL,[rd]:i.EQUAL,[xu]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function je(E,v){let B=v.magFilter,te=v.minFilter;if(v.type===en&&v.format!==Wn&&v.format!==ei&&e.has("OES_texture_float_linear")===!1&&((B!==vt||te!==vt&&te!==Qs)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=vt,te=te!==vt&&te!==Ot&&v.mipmaps.length>0?Qs:vt),i.texParameteri(E,i.TEXTURE_WRAP_S,Fe[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Fe[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Fe[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,yt[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,yt[te]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Oe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===vt||v.minFilter!==ma&&v.minFilter!==Qn||v.type===en&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ot(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),C(v));let te=v.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let le=K(v);if(le!==E.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[le].usedTimes++;let fe=j[E.__cacheKey];fe!==void 0&&(j[E.__cacheKey].usedTimes--,fe.usedTimes===0&&H(v)),E.__cacheKey=le,E.__webglTexture=j[le].texture}return B}function J(E,v,B){return Math.floor(Math.floor(E/B)/v)}function ce(E,v,B,te){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,te,v.data);else{le.sort((Ee,I)=>Ee.start-I.start);let fe=0;for(let Ee=1;Ee<le.length;Ee++){let I=le[fe],X=le[Ee],ne=I.start+I.count,re=J(X.start,v.width,4),ge=J(I.start,v.width,4);X.start<=ne+1&&re===ge&&J(X.start+X.count-1,v.width,4)===re?I.count=Math.max(I.count,X.start+X.count-I.start):(++fe,le[fe]=X)}le.length=fe+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ee=0,I=le.length;Ee<I;Ee++){let X=le[Ee],ne=Math.floor(X.start/4),re=Math.ceil(X.count/4),ge=ne%v.width,ve=Math.floor(ne/v.width),ke=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,ge,ve,ke,ie,B,te,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function ae(E,v,B){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let j=ot(E,v),le=v.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+B);let fe=n.get(le);if(le.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=Je.getPrimaries(Je.workingColorSpace),Ye=v.colorSpace===Un?null:Je.getPrimaries(v.colorSpace),Ce=v.colorSpace===Un||ie===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=y(v.image,!1,s.maxTextureSize);$=Be(v,$);let ue=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type),I=T(v.internalFormat,ue,Ee,v.normalized,v.colorSpace,v.isVideoTexture);je(te,v);let X,ne=v.mipmaps,re=v.isVideoTexture!==!0,ge=fe.__version===void 0||j===!0,ve=le.dataReady,ke=b(v,$);if(v.isDepthTexture)I=x(v.format===ei,v.type),ge&&(re?t.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,ue,Ee,null));else if(v.isDataTexture)if(ne.length>0){re&&ge&&t.texStorage2D(i.TEXTURE_2D,ke,I,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],re?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,ue,Ee,X.data):t.texImage2D(i.TEXTURE_2D,ie,I,X.width,X.height,0,ue,Ee,X.data);v.generateMipmaps=!1}else re?(ge&&t.texStorage2D(i.TEXTURE_2D,ke,I,$.width,$.height),ve&&ce(v,$,ue,Ee)):t.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,ue,Ee,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,I,ne[0].width,ne[0].height,$.depth);for(let ie=0,Ye=ne.length;ie<Ye;ie++)if(X=ne[ie],v.format!==Mn)if(ue!==null)if(re){if(ve)if(v.layerUpdates.size>0){let Ce=Ru(X.width,X.height,v.format,v.type);for(let ye of v.layerUpdates){let Ze=X.data.subarray(ye*Ce/X.data.BYTES_PER_ELEMENT,(ye+1)*Ce/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ye,X.width,X.height,1,ue,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,$.depth,ue,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,X.width,X.height,$.depth,0,X.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,$.depth,ue,Ee,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,X.width,X.height,$.depth,0,ue,Ee,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&ge&&t.texStorage2D(i.TEXTURE_2D,ke,I,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],v.format!==Mn?ue!==null?re?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,ue,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,X.width,X.height,0,X.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,ue,Ee,X.data):t.texImage2D(i.TEXTURE_2D,ie,I,X.width,X.height,0,ue,Ee,X.data)}else if(v.isDataArrayTexture)if(re){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,I,$.width,$.height,$.depth),ve)if(v.layerUpdates.size>0){let ie=Ru($.width,$.height,v.format,v.type);for(let Ye of v.layerUpdates){let Ce=$.data.subarray(Ye*ie/$.data.BYTES_PER_ELEMENT,(Ye+1)*ie/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,$.width,$.height,1,ue,Ee,Ce)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,Ee,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,ue,Ee,$.data);else if(v.isData3DTexture)re?(ge&&t.texStorage3D(i.TEXTURE_3D,ke,I,$.width,$.height,$.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,Ee,$.data)):t.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,ue,Ee,$.data);else if(v.isFramebufferTexture){if(ge)if(re)t.texStorage2D(i.TEXTURE_2D,ke,I,$.width,$.height);else{let ie=$.width,Ye=$.height;for(let Ce=0;Ce<ke;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,I,ie,Ye,0,ue,Ee,null),ie>>=1,Ye>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ie){ie.appendChild($),h.add(v),ie.onpaint=Ze=>{let Ct=Ze.changedElements;for(let En of h)Ct.includes(En.image)&&(En.needsUpdate=!0)},ie.requestPaint();return}let Ye;try{Ye=ie.getElementImageDefaultSize($)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ie.requestPaint();return}let Ce=Math.ceil(Ye.width),ye=Math.ceil(Ye.height);if(Ce===0||ye===0)return;(ge||E.__width!==Ce||E.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ce,E.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ce,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&ge){let ie=Ge(ne[0]);t.texStorage2D(i.TEXTURE_2D,ke,I,ie.width,ie.height)}for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],re?ve&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue,Ee,X):t.texImage2D(i.TEXTURE_2D,ie,I,ue,Ee,X);v.generateMipmaps=!1}else if(re){if(ge){let ie=Ge($);t.texStorage2D(i.TEXTURE_2D,ke,I,ie.width,ie.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ee,$)}else t.texImage2D(i.TEXTURE_2D,0,I,ue,Ee,$);w(v)&&v.mipmapsAutoUpdate===!0&&S(te),fe.__version=le.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Te(E,v,B){if(v.image.length!==6)return;let te=ot(E,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let le=n.get(j);if(j.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let fe=Je.getPrimaries(Je.workingColorSpace),Z=v.colorSpace===Un?null:Je.getPrimaries(v.colorSpace),$=v.colorSpace===Un||fe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!ue&&!Ee?I[ye]=y(v.image[ye],!0,s.maxCubemapSize):I[ye]=Ee?v.image[ye].image:v.image[ye],I[ye]=Be(v,I[ye]);let X=I[0],ne=r.convert(v.format,v.colorSpace),re=r.convert(v.type),ge=T(v.internalFormat,ne,re,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,ke=le.__version===void 0||te===!0,ie=j.dataReady,Ye=b(v,X);je(i.TEXTURE_CUBE_MAP,v);let Ce;if(v.isDepthTexture){if(ge=x(v.format===ei,v.type),ke)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,X.width,X.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,X.width,X.height,0,ne,re,null)}else if(ue){ve&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ge,X.width,X.height);for(let ye=0;ye<6;ye++){Ce=I[ye].mipmaps;for(let Ze=0;Ze<Ce.length;Ze++){let Ct=Ce[Ze];v.format!==Mn?ne!==null?ve?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ct.width,Ct.height,ne,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,ge,Ct.width,Ct.height,0,Ct.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ct.width,Ct.height,ne,re,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,ge,Ct.width,Ct.height,0,ne,re,Ct.data)}}}else{if(Ce=v.mipmaps,ve&&ke){Ce.length>0&&Ye++;let ye=Ge(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ge,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){ve?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,ne,re,I[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,I[ye].width,I[ye].height,0,ne,re,I[ye].data);for(let Ze=0;Ze<Ce.length;Ze++){let En=Ce[Ze].image[ye].image;ve?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,En.width,En.height,ne,re,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,ge,En.width,En.height,0,ne,re,En.data)}}else{ve?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,re,I[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,ne,re,I[ye]);for(let Ze=0;Ze<Ce.length;Ze++){let Ct=Ce[Ze];ve?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,ne,re,Ct.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,ge,ne,re,Ct.image[ye])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),le.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function me(E,v,B,te,j,le){let fe=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),$=T(B.internalFormat,fe,Z,B.normalized,B.colorSpace),ue=n.get(v),Ee=n.get(B);if(Ee.__renderTarget=v,!ue.__hasExternalTextures){let I=Math.max(1,v.width>>le),X=Math.max(1,v.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,$,I,X,v.depth,0,fe,Z,null):t.texImage2D(j,le,$,I,X,0,fe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Ee.__webglTexture,0,mt(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Ee.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,le=x(v.stencilBuffer,j),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(v),le,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(v),le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,E)}else{let te=v.textures;for(let j=0;j<te.length;j++){let le=te[j],fe=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),$=T(le.internalFormat,fe,Z,le.normalized,le.colorSpace);oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(v),$,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(E,v,B){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let le=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),te?_e(v.depthTexture,0):xe(v.depthTexture,0);let fe=j.__webglTexture,Z=mt(v),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ue=v.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Wn)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,$,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ue,$,fe,0);else if(v.depthTexture.format===ei)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,$,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ue,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Le(v.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?Le(v.__webglFramebuffer[0],E,0):Le(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),Xe(v.__webglDepthbuffer[te],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Xe(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,v,B){let te=n.get(E);v!==void 0&&me(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&et(E)}function ut(E){let v=E.texture,B=n.get(E),te=n.get(v);E.addEventListener("dispose",F),C(E);let j=E.textures,le=E.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[Z][$]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Z=0,$=j.length;Z<$;Z++){let ue=n.get(j[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&oe(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let $=j[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ue=r.convert($.format,$.colorSpace),Ee=r.convert($.type),I=T($.internalFormat,ue,Ee,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),X=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),je(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)me(B.__webglFramebuffer[Z][$],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else me(B.__webglFramebuffer[Z],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,$=j.length;Z<$;Z++){let ue=j[Z],Ee=n.get(ue),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),je(I,ue),me(B.__webglFramebuffer,E,ue,i.COLOR_ATTACHMENT0+Z,I,0),w(ue)&&S(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),je(Z,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)me(B.__webglFramebuffer[$],E,v,i.COLOR_ATTACHMENT0,Z,$);else me(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Z,0);w(v)?S(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&et(E)}function D(E){let v=E.textures;for(let B=0,te=v.length;B<te;B++){let j=v[B];if(w(j)&&j.mipmapsAutoUpdate===!0){let le=A(E),fe=n.get(j).__webglTexture;t.bindTexture(le,fe),S(le),t.unbindTexture()}}}let It=[];function tt(E){if(E.samples>0){if(oe(E)===!1){let v=E.textures,B=E.width,te=E.height,j=i.COLOR_BUFFER_BIT,le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(E),Z=v.length>1;if(Z)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=n.get(v[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,j,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&It.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=n.get(v[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function oe(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Be(E,v){let B=E.colorSpace,te=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Jt&&B!==Un&&(Je.getTransfer(B)===dt?(te!==Mn||j!==ln)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",B)),v}function Ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=ee,this.getTextureUnits=he,this.setTextureUnits=be,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=it,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=me,this.useMultisampledRTT=oe,this.dispose=G}function Yv(i,e){function t(n,s=Un){let r,a=Je.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return i.BYTE;if(n===uu)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Mn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===ul||n===hl||n===fl||n===ya||n===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===El||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Il||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===Ma||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:Kv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new Bu,m={},y=t.getContextAttributes(),w=null,S=null,A=[],T=[],x=new se,b=null,C=null,R=new Ft;R.viewport=new ct;let U=new Ft;U.viewport=new ct;let F=[R,U],N=new Yo,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=A[K];return xe===void 0&&(xe=new Us,A[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=A[K];return xe===void 0&&(xe=new Us,A[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=A[K];return xe===void 0&&(xe=new Us,A[K]=xe),xe.getHandSpace()};function Y(K){let xe=T.indexOf(K.inputSource);if(xe===-1)return;let we=A[xe];we!==void 0&&(we.update(K.inputSource,K.frame,c||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<A.length;K++){let xe=T[K];xe!==null&&(T[K]=null,A[K].disconnect(xe))}O=null,G=null,p.reset();for(let K in m)delete m[K];if(e.setRenderTarget(w),d=null,f=null,h=null,s=null,S=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ue=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?ei:Wn,Ue=y.stencil?cs:Dn);let Fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pn(f.textureWidth,f.textureHeight,{format:Mn,type:ln,depthTexture:new gi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new pn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(K){for(let xe=0;xe<K.removed.length;xe++){let we=K.removed[xe],Ue=T.indexOf(we);Ue>=0&&(T[Ue]=null,A[Ue].disconnect(we))}for(let xe=0;xe<K.added.length;xe++){let we=K.added[xe],Ue=T.indexOf(we);if(Ue===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=T.length){T.push(we),Ue=Fe;break}else if(T[Fe]===null){T[Fe]=we,Ue=Fe;break}if(Ue===-1)break}let _e=A[Ue];_e&&_e.connect(we)}}function W(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xe=K.near,we=K.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(we=p.depthFar)),N.near=U.near=R.near=xe,N.far=U.far=R.far=we,(O!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,G=N.far),N.layers.mask=K.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ue=K.parent,_e=N.cameras;W(N,Ue);for(let Fe=0;Fe<_e.length;Fe++)W(_e[Fe],Ue);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,N,Ue)};function ee(K,xe,we){we===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$i*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let he=null;function be(K,xe){if(u=xe.getViewerPose(c||a),g=xe,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ue=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let Oe=0;Oe<we.length;Oe++){let je=we[Oe],ot=null;if(d!==null)ot=d.getViewport(je);else{let ce=h.getViewSubImage(f,je);ot=ce.viewport,Oe===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let J=F[Oe];J===void 0&&(J=new Ft,J.layers.enable(Oe),J.viewport=new ct,F[Oe]=J),J.matrix.fromArray(je.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(je.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ot.x,ot.y,ot.width,ot.height),Oe===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(J)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Oe=h.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Oe=0;Oe<we.length;Oe++){let je=we[Oe].camera;if(je){let ot=m[je];ot||(ot=new Wr,m[je]=ot);let J=h.getCameraImage(je);ot.sourceTexture=J}}}}for(let we=0;we<A.length;we++){let Ue=T[we],_e=A[we];Ue!==null&&_e!==void 0&&_e.update(Ue,xe,c||a)}he&&he(K,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),g=null}let We=new Hd;We.setAnimationLoop(be),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}},$v=new qe,jd=new Ve;jd.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,wu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Vt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Vt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,e,t,n){let s={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,w){let S=s[y.id];S===void 0&&(g(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)u(b[C],T,C,A);else u(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,S,A){if(f(y,w,S,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let R=x[C],U=_(R,!0);h(R,y.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function h(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function f(y,w,S,A){let T=y.value,x=w+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let b=A[x],C=!1;for(let R=0;R<T.length;R++)d(T[R],b,R)===!0&&(C=!0);return C}return d(T,A,x)}function d(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,S=0,A=16;for(let x=0,b=w.length;x<b;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=C.length;R<U;R++){let F=C[R],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(w[x])||Array.isArray(F.value),G=S;for(let H=0,Q=N.length;H<Q;H++){let W=N[H],ee=_(W,O),he=S%A,be=he%ee.boundary,We=he+be;S+=be,We!==0&&A-We<ee.storage&&(S+=A-We),H===0&&(G=S),S+=ee.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((S-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let T=S%A;return T>0&&(S+=A-T),y.__size=S,y.__cache={},this}function _(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function ey(){return ti===null&&(ti=new Hs(Qv,16,16,Fi,Nn),ti.name="DFG_LUT",ti.minFilter=Ot,ti.magFilter=Ot,ti.wrapS=_n,ti.wrapT=_n,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var kl=class{constructor(e={}){let{canvas:t=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,p=new Set([il,nl,tl]),m=new Set([ln,Dn,er,cs,Jo,Qo]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,x=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,N=null,O=null,G=null;this._outputColorSpace=Rt;let Y=0,H=0,Q=null,W=-1,ee=null,he=new ct,be=new ct,We=null,K=new De(0),xe=0,we=t.width,Ue=t.height,_e=1,Fe=null,yt=null,Oe=new ct(0,0,we,Ue),je=new ct(0,0,we,Ue),ot=!1,J=new Di,ce=new Ro,ae=!1,Te=!1,me=new qe,Xe=new P,Le=new ct,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return Q===null?_e:1}let D=n;function It(M,L){return t.getContext(M,L)}let tt,mt,oe,Et,Be,Ge,E,v,B,te,j,le,fe,Z,$,ue,Ee,I,X,ne,re,ge,ve;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),D===null){let L="webgl2";if(D=It(L,M),D===null)throw It(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(M){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+M.message),M}function ke(){tt=new h_(D),tt.init(),re=new Yv(D,tt),mt=new e_(D,tt,e,re),oe=new Xv(D,tt),mt.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),N=D.createFramebuffer(),O=D.createFramebuffer(),G=D.createFramebuffer(),Et=new p_(D),Be=new Pv,Ge=new qv(D,tt,oe,Be,mt,re,Et),E=new u_(R),v=new d0(D),ge=new Jx(D,v),B=new f_(D,v,Et,ge),te=new g_(D,B,v,ge,Et),I=new m_(D,mt,Ge),$=new t_(Be),j=new Cv(R,E,tt,mt,ge,$),le=new jv(R,Be),fe=new Dv,Z=new zv(tt),Ee=new jx(R,E,oe,te,g,l),ue=new Wv(R,te,mt),ve=new Jv(D,Et,mt,oe),X=new Qx(D,tt,Et),ne=new d_(D,tt,Et),Et.programs=j.programs,R.capabilities=mt,R.extensions=tt,R.properties=Be,R.renderLists=fe,R.shadowMap=ue,R.state=oe,R.info=Et}_!==ln&&(C=new __(_,t.width,t.height,o,s,r));let ie=new zu(R,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M===void 0||M===_e||(_e=M,this.setSize(we,Ue,!1))},this.getSize=function(M){return M.set(we,Ue)},this.setSize=function(M,L,V=!0){if(ie.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,Ue=L,t.width=Math.floor(M*_e),t.height=Math.floor(L*_e),V===!0&&(t.style.width=M+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(we*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(M,L,V){we=M,Ue=L,_e=V,t.width=Math.floor(M*V),t.height=Math.floor(L*V),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(_===ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(he)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,L,V,z){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,L,V,z),oe.viewport(he.copy(Oe).multiplyScalar(ut()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,L,V,z){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,L,V,z),oe.scissor(be.copy(je).multiplyScalar(ut()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){oe.setScissorTest(ot=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){yt=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let z=0;if(M){let k=!1;if(Q!==null){let de=Q.texture.format;k=p.has(de)}if(k){let de=Q.texture.type,Ae=m.has(de),pe=Ee.getClearColor(),Se=Ee.getClearAlpha(),Ne=pe.r,He=pe.g,st=pe.b;Ae?(y[0]=Ne,y[1]=He,y[2]=st,y[3]=Se,D.clearBufferuiv(D.COLOR,0,y)):(w[0]=Ne,w[1]=He,w[2]=st,w[3]=Se,D.clearBufferiv(D.COLOR,0,w))}else z|=D.COLOR_BUFFER_BIT}L&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Ee.dispose(),fe.dispose(),Z.dispose(),Ge.dispose(),Be.dispose(),E.dispose(),te.dispose(),B.dispose(),ge.dispose(),ve.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Th),ie.removeEventListener("sessionend",wh),zi.stop()};function Ye(M){M.preventDefault(),Pr("WebGLRenderer: Context Lost."),U=!0}function Ce(){Pr("WebGLRenderer: Context Restored."),U=!1;let M=Et.autoReset,L=ue.enabled,V=ue.autoUpdate,z=ue.needsUpdate,k=ue.type;ke(),Et.autoReset=M,ue.enabled=L,ue.autoUpdate=V,ue.needsUpdate=z,ue.type=k}function ye(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ze(M){let L=M.target;L.removeEventListener("dispose",Ze),Ct(L)}function Ct(M){En(M),Be.remove(M)}function En(M){let L=Be.get(M).programs;L!==void 0&&(L.forEach(function(V){j.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,z,k,de){L===null&&(L=et);let Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,pe=Np(M,L,V,z,k);oe.setMaterial(z,Ae);let Se=V.index,Ne=1;if(z.wireframe===!0){if(Se=B.getWireframeAttribute(V),Se===void 0)return;Ne=2}let He=V.drawRange,st=V.attributes.position,Ie=He.start*Ne,nt=(He.start+He.count)*Ne;de!==null&&(Ie=Math.max(Ie,de.start*Ne),nt=Math.min(nt,(de.start+de.count)*Ne)),Se!==null?(Ie=Math.max(Ie,0),nt=Math.min(nt,Se.count)):st!=null&&(Ie=Math.max(Ie,0),nt=Math.min(nt,st.count));let At=nt-Ie;if(At<0||At===1/0)return;ge.setup(k,z,pe,V,Se);let _t,gt=X;if(Se!==null&&(_t=v.get(Se),gt=ne,gt.setIndex(_t)),k.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*ut()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(k.isLine){let Wt=z.linewidth;Wt===void 0&&(Wt=1),oe.setLineWidth(Wt*ut()),k.isLineSegments?gt.setMode(D.LINES):k.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else k.isPoints?gt.setMode(D.POINTS):k.isSprite&&gt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Wt=k._multiDrawStarts,Re=k._multiDrawCounts,$t=k._multiDrawCount,ft=Se?v.get(Se).bytesPerElement:1,ki=Be.get(z).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)ki.setValue(D,"_gl_DrawID",Xt),gt.render(Wt[Xt]/ft,Re[Xt])}else if(k.isInstancedMesh)gt.renderInstances(Ie,At,k.count);else if(V.isInstancedBufferGeometry){let Wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Re=Math.min(V.instanceCount,Wt);gt.renderInstances(Ie,At,Re)}else gt.render(Ie,At)};function bh(M,L,V,z){F!==null&&M.isNodeMaterial&&F.setObject(z,M),ae===!0&&$.setState(M,V,!1),M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=Vt,M.needsUpdate=!0,pr(M,L,z),M.side=jn,M.needsUpdate=!0,pr(M,L,z),M.side=on):pr(M,L,z)}this.compile=function(M,L,V=null){V===null&&(V=M),F!==null&&F.renderStart(M,L,V),T=Z.get(V),T.init(L),b.push(T),V.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),M!==V&&M.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,ae=$.init(this.clippingPlanes,Te),ae===!0&&$.setGlobalState(this.clippingPlanes,L),F!==null&&ue.render(T.state.shadowsArray,V,L);let z=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let de=k.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){let pe=de[Ae];bh(pe,V,L,k),z.add(pe)}else bh(de,V,L,k),z.add(de)}),T=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(M,L,V=null){let z=this.compile(M,L,V);return new Promise(k=>{function de(){if(z.forEach(function(Ae){let Se=Be.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&z.delete(Ae)}),z.size===0){k(M);return}setTimeout(de,10)}tt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ic=null;function Lp(M){ic&&ic(M)}function Th(){zi.stop()}function wh(){zi.start()}let zi=new Hd;zi.setAnimationLoop(Lp),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(M){ic=M,ie.setAnimationLoop(M),M===null?zi.stop():zi.start()},ie.addEventListener("sessionstart",Th),ie.addEventListener("sessionend",wh),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(M,L);let V=ie.enabled===!0&&ie.isPresenting===!0,z=C!==null&&(Q===null||V)&&C.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,Q),T=Z.get(M,b.length),T.init(L),T.state.textureUnits=Ge.getTextureUnits(),b.push(T),me.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ce.setFromArrayCamera(L):J.setFromProjectionMatrix(me,vn,L.reversedDepth),Te=this.localClippingEnabled,ae=$.init(this.clippingPlanes,Te),A=fe.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&sc(Ae,L,-1/0,R.sortObjects)}sc(M,L,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Fe,yt),it=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,it&&Ee.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ae===!0&&$.beginShadows();let k=T.state.shadowsArray;if(ue.render(k,M,L),ae===!0&&$.endShadows(),(z&&C.hasRenderPass())===!1){let Ae=A.opaque,pe=A.transmissive;if(T.setupLights(),L.isArrayCamera){let Se=L.cameras;if(pe.length>0)for(let Ne=0,He=Se.length;Ne<He;Ne++){let st=Se[Ne];Ah(Ae,pe,M,st)}it&&Ee.render(M);for(let Ne=0,He=Se.length;Ne<He;Ne++){let st=Se[Ne];Eh(A,M,st,st.viewport)}}else pe.length>0&&Ah(Ae,pe,M,L),it&&Ee.render(M),Eh(A,M,L)}Q!==null&&H===0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q)),z&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),ge.resetDefaultState(),W=-1,ee=null,b.pop(),b.length>0?(T=b[b.length-1],Ge.setTextureUnits(T.state.textureUnits),ae===!0&&$.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function sc(M,L,V,z){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Ae=L.isArrayCamera?ce:J;if(!M.frustumCulled||M.intersectsFrustum(Ae)){z&&Le.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);let pe=te.update(M),Se=M.material;Se.visible&&A.push(M,pe,Se,V,Le.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=L.isArrayCamera?ce:J;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let pe=te.update(M),Se=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Le.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Le.copy(pe.boundingSphere.center)),Le.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(Se)){let Ne=pe.groups;for(let He=0,st=Ne.length;He<st;He++){let Ie=Ne[He],nt=Se[Ie.materialIndex];nt&&nt.visible&&A.push(M,pe,nt,V,Le.z,Ie,L)}}else Se.visible&&A.push(M,pe,Se,V,Le.z,null,L)}}}let de=M.children;for(let Ae=0,pe=de.length;Ae<pe;Ae++)sc(de[Ae],L,V,z)}function Eh(M,L,V,z){let{opaque:k,transmissive:de,transparent:Ae}=M;T.setupLightsView(V),ae===!0&&$.setGlobalState(R.clippingPlanes,V),z&&oe.viewport(he.copy(z)),k.length>0&&Ua(k,L,V),de.length>0&&Ua(de,L,V),Ae.length>0&&Ua(Ae,L,V),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ah(M,L,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ie=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new pn(1,1,{generateMipmaps:!0,type:Ie?Nn:ln,minFilter:Qn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let de=T.state.transmissionRenderTarget[z.id],Ae=z.viewport||he;de.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Se=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(K),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),it&&Ee.render(V);let He=R.toneMapping;R.toneMapping=Jn;let st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ae===!0&&$.setGlobalState(R.clippingPlanes,z),Ua(M,V,z),Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let nt=0,At=L.length;nt<At;nt++){let _t=L[nt],{object:gt,geometry:Wt,material:Re,group:$t}=_t;if(Re.side===on&&gt.layers.test(z.layers)){let ft=Re.side;Re.side=Vt,Re.needsUpdate=!0,Rh(gt,V,z,Wt,Re,$t),Re.side=ft,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de))}R.setRenderTarget(pe,Se,Ne),R.setClearColor(K,xe),st!==void 0&&(z.viewport=st),R.toneMapping=He}function Ua(M,L,V){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,de=M.length;k<de;k++){let Ae=M[k],{object:pe,geometry:Se,group:Ne}=Ae,He=Ae.material;He.allowOverride===!0&&z!==null&&(He=z),pe.layers.test(V.layers)&&Rh(pe,L,V,Se,He,Ne)}}function Rh(M,L,V,z,k,de){F!==null&&k.isNodeMaterial&&F.setObject(M,k),M.onBeforeRender(R,L,V,z,k,de),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(R,L,V,z,M,de),k.transparent===!0&&k.side===on&&k.forceSinglePass===!1?(k.side=Vt,k.needsUpdate=!0,R.renderBufferDirect(V,L,z,k,M,de),k.side=jn,k.needsUpdate=!0,R.renderBufferDirect(V,L,z,k,M,de),k.side=on):R.renderBufferDirect(V,L,z,k,M,de),M.onAfterRender(R,L,V,z,k,de)}function Ih(M){let L=0;for(let V of M)V.texture!==null&&L++;return L}function pr(M,L,V){L.isScene!==!0&&(L=et);let z=Be.get(M),k=T.state.lights,de=T.state.shadowsArray,Ae=k.state.version,pe=j.getParameters(M,k.state,de,L,V,T.state.lightProbeGridArray),Se=j.getProgramCacheKey(pe),Ne=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let He=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=E.get(M.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",Ze),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let st=Ne.get(Se);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Ae)return Ph(M,pe),st}else pe.uniforms=j.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,V,pe),M.onBeforeCompile(pe,R),st=j.acquireProgram(pe,Se),Ne.set(Se,st),z.uniforms=pe.uniforms;let Ie=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=$.uniform),Ph(M,pe),z.needsLights=Fp(M),z.lightsStateVersion=Ae,z.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.sunLights.value=k.state.sun,Ie.sunLightShadows.value=k.state.sunShadow,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.sunShadowMatrix.value=k.state.sunShadowMatrix,Ie.sunShadowCascade.value=k.state.sunShadowCascade,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=Ih(T.state.lightProbeGridArray),z.currentProgram=st,z.uniformsList=null,st}function Dp(M,L,V,z,k){let de=Be.get(M),Ae=de.currentProgram.id+","+z+","+k,pe=de.programVariants.get(Ae);return pe===void 0?(pe=pr(M,L,V),de.programVariants.set(Ae,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=k),pe}function Ch(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=nr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Ph(M,L){let V=Be.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Np(M,L,V,z,k){L.isScene!==!0&&(L=et),Ge.resetTextureUnits();let de=L.fog,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,pe=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Je.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=E.get(z.envMap||Ae,Se),He=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,st=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,At=!!V.morphAttributes.color,_t=Jn;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_t=R.toneMapping);let gt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Wt=gt!==void 0?gt.length:0,Re=Be.get(z),$t=T.state.lights;if(ae===!0&&(Te===!0||M!==ee)){let Mt=M===ee&&z.id===W;$.setState(z,M,Mt)}let ft=!1,ki=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==$t.state.version||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Ne||z.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==st||Re.morphTargets!==Ie||Re.morphNormals!==nt||Re.morphColors!==At||Re.morphTargetsCount!==Wt||Re.numLightProbeGrids!==Ih(T.state.lightProbeGridArray)?ft=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==_t)&&(ki=!0):(ft=!0,Re.__version=z.version);let Xt=Re.currentProgram;(ft===!0||ki===!0)&&(Xt=ki===!0?Dp(z,L,k,pe,_t):pr(z,L,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Xt,Re));let Fa=!1,Ai=!1,Hi=!1,lt=Xt.getUniforms(),Ht=Re.uniforms;if(oe.useProgram(Xt.program)&&(Fa=!0,Ai=!0,Hi=!0),z.id!==W&&(W=z.id,Ai=!0),Fa||ee!==M){oe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",M.projectionMatrix),lt.setValue(D,"viewMatrix",M.matrixWorldInverse);let Ut=lt.map.cameraPosition;Ut!==void 0&&Ut.setValue(D,Xe.setFromMatrixPosition(M.matrixWorld)),mt.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,Ai=!0,Hi=!0)}if(Re.needsLights&&($t.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",$t.state.sunShadowMap,Ge),$t.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",$t.state.directionalShadowMap,Ge),$t.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",$t.state.spotShadowMap,Ge),$t.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",$t.state.pointShadowMap,Ge)),k.isSkinnedMesh){lt.setOptional(D,k,"bindMatrix"),lt.setOptional(D,k,"bindMatrixInverse");let Mt=k.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),lt.setValue(D,"boneTexture",Mt.boneTexture,Ge))}k.isBatchedMesh&&(lt.setOptional(D,k,"batchingTexture"),lt.setValue(D,"batchingTexture",k._matricesTexture,Ge),lt.setOptional(D,k,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",k._indirectTexture,Ge),lt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",k._colorsTexture,Ge));let An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&I.update(k,V,Xt),(Ai||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,lt.setValue(D,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Ht.envMapIntensity.value=L.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=ey()),Ai){if(lt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Up(Ht,Hi),de&&z.fog===!0&&le.refreshFogUniforms(Ht,de),le.refreshMaterialUniforms(Ht,z,_e,Ue,T.state.transmissionRenderTarget[M.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Mt=S,Ut=0;for(let zn of T.state.lightProbeGridArray)zn.texture!==null&&(Mt.textures[Ut]=zn.texture,Mt.min[Ut]=zn.boundingBox.min,Mt.max[Ut]=zn.boundingBox.max,Mt.resolution[Ut]=zn.resolution,Mt.intensity[Ut]=zn.intensity,Ut++);for(let zn in Mt)Mt[zn].length=Ut;Ht.probesSH.value=Mt.textures,Ht.probesMin.value=Mt.min,Ht.probesMax.value=Mt.max,Ht.probesResolution.value=Mt.resolution,Ht.probesIntensity.value=Mt.intensity}nr.upload(D,Ch(Re),Ht,Ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(nr.upload(D,Ch(Re),Ht,Ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(D,"center",k.center),lt.setValue(D,"modelViewMatrix",k.modelViewMatrix),lt.setValue(D,"normalMatrix",k.normalMatrix),lt.setValue(D,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Mt=z.uniformsGroups;for(let Ut=0,zn=Mt.length;Ut<zn;Ut++){let Dh=Mt[Ut];ve.update(Dh,Xt),ve.bind(Dh,Xt)}}return Xt}function Up(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Fp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,L,V){let z=Be.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=L,Be.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=Be.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){Q=M,Y=L,H=V;let z=null,k=!1,de=!1;if(M){let pe=Be.get(M);if(pe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(D.FRAMEBUFFER,pe.__webglFramebuffer),he.copy(M.viewport),be.copy(M.scissor),We=M.scissorTest,oe.viewport(he),oe.scissor(be),oe.setScissorTest(We),W=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(pe.__hasExternalTextures)Ge.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let He=M.depthTexture;if(pe.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(M.width!==He.image.width||M.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let Ne=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[L])?z=Ne[L][V]:z=Ne[L],k=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?z=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[V]:z=Ne,he.copy(M.viewport),be.copy(M.scissor),We=M.scissorTest}else he.copy(Oe).multiplyScalar(_e).round(),be.copy(je).multiplyScalar(_e).round(),We=ot;if(V!==0&&(z=N),oe.bindFramebuffer(D.FRAMEBUFFER,z)&&oe.drawBuffers(M,z),oe.viewport(he),oe.scissor(be),oe.setScissorTest(We),k){let pe=Be.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,V)}else if(de){let pe=L;for(let Se=0;Se<M.textures.length;Se++){let Ne=Be.get(M.textures[Se]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Se,Ne.__webglTexture,V,pe)}}else if(M!==null&&V!==0){let pe=Be.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,V)}W=-1};function Lh(M){let L=Be.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=mt.textureFormatReadable(M.format),L.__typeReadable=mt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,z,k,de,Ae,pe=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ne=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Se);try{let He=M.textures[pe],st=He.format,Ie=He.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe);let nt=Lh(He);if(nt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-z&&V>=0&&V<=M.height-k&&D.readPixels(L,V,z,k,re.convert(st),re.convert(Ie),de)}finally{oe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,z,k,de,Ae,pe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(L>=0&&L<=M.width-z&&V>=0&&V<=M.height-k){let Ne=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Se);let He=M.textures[pe],st=He.format,Ie=He.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe);let nt=Lh(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,de.byteLength,D.STREAM_READ),D.readPixels(L,V,z,k,re.convert(st),re.convert(Ie),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ud(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,de),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(At),D.deleteSync(_t),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let z=Math.pow(2,-V),k=Math.floor(M.image.width*z),de=Math.floor(M.image.height*z),Ae=L!==null?L.x:0,pe=L!==null?L.y:0;Ge.setTexture2D(M,0),oe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Ae,pe,k,de),oe.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,z=null,k=0,de=0){let Ae,pe,Se,Ne,He,st,Ie,nt,At,_t=M.isCompressedTexture?M.mipmaps[de]:M.image;if(V!==null)Ae=V.max.x-V.min.x,pe=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,He=V.min.y,st=V.isBox3?V.min.z:0;else{let lt=Math.pow(2,-k);Ae=Math.floor(M.width*lt),pe=Math.floor(M.height*lt),M.isDataArrayTexture?Se=_t.depth:M.isData3DTexture?Se=Math.floor(_t.depth*lt):Se=1,Ne=0,He=0,st=0}z!==null?(Ie=z.x,nt=z.y,At=z.z):(Ie=0,nt=0,At=0);let gt=re.convert(L.format),Wt=re.convert(L.type),Re;L.isData3DTexture?(Ge.setTexture3D(L,0),Re=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Re=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Re=D.TEXTURE_2D),oe.activeTexture(D.TEXTURE0),oe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),oe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),oe.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let $t=oe.getParameter(D.UNPACK_ROW_LENGTH),ft=oe.getParameter(D.UNPACK_IMAGE_HEIGHT),ki=oe.getParameter(D.UNPACK_SKIP_PIXELS),Xt=oe.getParameter(D.UNPACK_SKIP_ROWS),Fa=oe.getParameter(D.UNPACK_SKIP_IMAGES);oe.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),oe.pixelStorei(D.UNPACK_SKIP_ROWS,He),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,st);let Ai=M.isDataArrayTexture||M.isData3DTexture,Hi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let lt=Be.get(M),Ht=Be.get(L),An=Be.get(lt.__renderTarget),Mt=Be.get(Ht.__renderTarget);oe.bindFramebuffer(D.READ_FRAMEBUFFER,An.__webglFramebuffer),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ut=0;Ut<Se;Ut++)Ai&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,k,st+Ut),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,de,At+Ut)),D.blitFramebuffer(Ne,He,Ne+Ae,He+pe,Ie,nt,Ie+Ae,nt+pe,D.DEPTH_BUFFER_BIT,D.NEAREST);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Be.has(M)){let lt=Be.get(M),Ht=Be.get(L);oe.bindFramebuffer(D.READ_FRAMEBUFFER,O),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let An=0;An<Se;An++)Ai?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,k,st+An):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,k),Hi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,de,At+An):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,de),k!==0?D.blitFramebuffer(Ne,He,Ne+Ae,He+pe,Ie,nt,Ie+Ae,nt+pe,D.COLOR_BUFFER_BIT,D.NEAREST):Hi?D.copyTexSubImage3D(Re,de,Ie,nt,At+An,Ne,He,Ae,pe):D.copyTexSubImage2D(Re,de,Ie,nt,Ne,He,Ae,pe);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Hi?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Re,de,Ie,nt,At,Ae,pe,Se,gt,Wt,_t.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,de,Ie,nt,At,_t.width,_t.height,Se,gt,_t.data):D.texSubImage3D(Re,de,Ie,nt,At,Ae,pe,Se,gt,Wt,_t):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,de,Ie,nt,Ae,pe,gt,Wt,_t.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,de,Ie,nt,_t.width,_t.height,gt,_t.data):D.texSubImage2D(D.TEXTURE_2D,de,Ie,nt,Ae,pe,gt,Wt,_t);oe.pixelStorei(D.UNPACK_ROW_LENGTH,$t),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,ki),oe.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,Fa),de===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Re),oe.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),oe.unbindTexture()},this.resetState=function(){Y=0,H=0,Q=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Ra=new P;function Sn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ra.copy(e),Ra[n]=0,Ra.normalize();let c=.5*a/(a+o),u=1-Ra.angleTo(i)/l;return Math.sign(Ra[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ia=class i extends Yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new P,p=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[y+0]=Sn(_,c,"z","y",r,n),d[y+1]=1-Sn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-Sn(_,c,"z","y",r,n),d[y+1]=1-Sn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-Sn(_,c,"x","z",r,e),d[y+1]=Sn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Sn(_,c,"x","z",r,e),d[y+1]=1-Sn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Sn(_,c,"x","y",r,e),d[y+1]=1-Sn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=Sn(_,c,"x","y",r,e),d[y+1]=1-Sn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ny=new Float64Array(1),uS=new Int32Array(ny.buffer);function ku(i,e){if(e===mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===tr||e===Sa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===tr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Jd(i){let e=new Map,t=new Map,n=i.clone();return Qd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Qd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Qd(i.children[n],e.children[n],t)}var Vl=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Wl(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wl(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new oh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=bi.extractUrlBase(e);a=bi.resolveURL(c,this.path)}else a=bi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ks(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sp){try{a[Qe.KHR_BINARY_GLTF]=new lh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:a[h]=new Xu;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new ch(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[h]=new uh;break;case Qe.KHR_MESH_QUANTIZATION:a[h]=new hh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function iy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wu=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Jt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new as(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Si(u),c.distance=h;break;case"spot":c=new ca(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Xu=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Jt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Jt),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Jt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},nh=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ah=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Wl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},oh=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new qe,p=new P,m=new dn,y=new P(1,1,1),w=new Qi(g.geometry,g.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,_.compose(p,m,y));let S=null;for(let A in l)if(A==="_COLOR_0"){let T=l[A];w.instanceColor=new mi(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(S===null){let x=w.geometry;S=new Dt,S.name=x.name;for(let b in x.attributes)S.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)S.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)S.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),w.geometry=S}let T=l[A];S.setAttribute(A,new mi(T.array,T.itemSize,T.normalized))}St.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},sp="glTF",Ca=12,ep={JSON:1313821514,BIN:5130562},lh=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ep.JSON){let c=new Uint8Array(e,Ca+a,o);this.content=n.decode(c)}else if(l===ep.BIN){let c=Ca+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=dh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=dh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ar[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}h(d)},o,c,Jt,f)})})}},uh=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hh=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Xl=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,p=-2*d+3*f,m=d-f,y=1-p,w=m-f+h;for(let S=0;S!==o;S++){let A=a[_+S+o],T=a[_+S+l]*u,x=a[g+S+o],b=a[g+S]*u;r[S]=y*A+w*T+p*x+m*b}return r}},sy=new dn,fh=class extends Xl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sy.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:vt,9729:Ot,9984:Qs,9985:$o,9986:ma,9987:Qn},np={33071:_n,33648:Cs,10497:Vn},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ry={CUBICSPLINE:void 0,LINEAR:Zi,STEP:Ki},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ay(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ly(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cy(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vu(t.attributes):e=i.indices+":"+Vu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vu(i.targets[n]);return e}function Vu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hy=new qe,mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return hs(r,o,s),ii(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(bi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hu[s.type],o=ar[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Gt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Hu[s.type],c=ar[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(d&&d!==h){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(y);w||(_=new c(o,m*d,s.count*d/u),w=new Bs(_,d/u),t.cache.add(y,w)),p=new zs(w,l,f%d/u,g)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),p=new Gt(_,l,g);if(s.sparse!==void 0){let m=Hu.SCALAR,y=ar[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,A=new y(a[1],w,s.sparse.count*m),T=new c(a[2],S,s.sparse.count*l);o!==null&&(p=new Gt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,b=A.length;x<b;x++){let C=A[x];if(p.setX(C,T[x*l]),l>=2&&p.setY(C,T[x*l+1]),l>=3&&p.setZ(C,T[x*l+2]),l>=4&&p.setW(C,T[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=tp[f.magFilter]||Ot,u.minFilter=tp[f.minFilter]||Qn,u.wrapS=np[f.wrapS]||Vn,u.wrapT=np[f.wrapT]||Vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==vt&&u.minFilter!==Ot,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let _=d;t.isImageBitmapLoader===!0&&(_=function(p){let m=new Bt(p);m.needsUpdate=!0,d(m)}),t.load(bi.resolveURL(f,r.path),_,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),ii(f,a),f.userData.mimeType=a.mimeType||uy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gs,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=s[Qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Jt),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Rt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=on);let u=r.alphaMode||Gu.OPAQUE;if(u===Gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Gu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==rn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){let h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],Jt)}return r.emissiveTexture!==void 0&&a!==rn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&hs(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ip(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=cy(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=ip(new Dt,c,t),c.mode===bn.TRIANGLE_STRIP?f=f.then(d=>ku(d,Sa)):c.mode===bn.TRIANGLE_FAN&&(f=f.then(d=>ku(d,tr))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?ay(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],p=a[d],m,y=c[d];if(p.mode===bn.TRIANGLES||p.mode===bn.TRIANGLE_STRIP||p.mode===bn.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,S=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&S?new Fr(_,y):new rt(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===bn.LINES)m=new Br(_,y);else if(p.mode===bn.LINE_STRIP)m=new es(_,y);else if(p.mode===bn.LINE_LOOP)m=new zr(_,y);else if(p.mode===bn.POINTS)m=new kr(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&ly(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ii(m,r),p.extensions&&hs(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&hs(s,h[0],r),h[0];let f=new Lt;r.extensions&&hs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Ul.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Or(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],_=d.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],p=h[4],m=[];for(let w=0,S=f.length;w<S;w++){let A=f[w],T=d[w],x=g[w],b=_[w],C=p[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,T,x,b,C);if(R)for(let U=0;U<R.length;U++)m.push(R[U])}let y=new ra(r,void 0,m);return ii(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,hy)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new ks:c.length>1?u=new Lt:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ii(u,r),r.extensions&&hs(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),ii(r,n),n.extensions&&hs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Jd(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Qt||f instanceof Bt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Oi[r.path]===Oi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Oi[r.path]){case Oi.weights:u=vi;break;case Oi.rotation:u=yi;break;case Oi.translation:case Oi.scale:u=Ni;break;default:n.itemSize===1?u=vi:u=Ni;break}let h=s.interpolation!==void 0?ry[s.interpolation]:Zi,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let _=new u(l[d]+"."+Oi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ph(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof yi?fh:Xl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fy(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=ph(ar[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=ph(ar[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new sn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ip(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=dh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Je.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),ii(i,e),fy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oy(i,e.targets,t):i})}var rp=Uint8Array.fromBase64("Z2xURgIAAAB04QAA0CQAAEpTT057ImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjE1MDQsIm1heCI6WzAuNDQ5OTk5OTg4MDc5MDcxMDQsMC4wOTQ5OTk5OTg4MDc5MDcxLDAuNDQ5OTk5OTg4MDc5MDcxMDRdLCJtaW4iOlstMC40NDk5OTk5ODgwNzkwNzEwNCwtMC4wOTQ5OTk5OTg4MDc5MDcxLC0wLjQ0OTk5OTk4ODA3OTA3MTA0XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxNTA0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjYwODQsInR5cGUiOiJTQ0FMQVIifV0sImFzc2V0Ijp7ImV4dHJhcyI6eyJzY3VsdGFfdW5pdCI6Im0iLCJzY3VsdGFfdmVyc2lvbiI6IjAuNS4xIiwic2N1bHRhX3l1cCI6dHJ1ZX0sImdlbmVyYXRvciI6InNjdWx0YS1jb3JlIDAuNS4xIiwidmVyc2lvbiI6IjIuMCJ9LCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxODA0OCwiYnl0ZU9mZnNldCI6MCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE4MDQ4LCJieXRlT2Zmc2V0IjoxODA0OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjEyMTY4LCJieXRlT2Zmc2V0IjozNjA5NiwidGFyZ2V0IjozNDk2M31dLCJidWZmZXJzIjpbeyJieXRlTGVuZ3RoIjo0ODI2NH1dLCJtZXNoZXMiOlt7ImV4dHJhcyI6eyJzY3VsdGFfc3VyZmFjZXMiOlt7ImEiOlswLjAsMS4wLC0wLjBdLCJjIjpbMC4wLC0wLjAzLC0wLjBdLCJrIjoidG9ydXMiLCJyIjowLjM4NSwicjIiOjAuMDY1LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJhIjpbMC4wLDEuMCwtMC4wXSwiYyI6WzAuMCwwLjAzLC0wLjBdLCJrIjoidG9ydXMiLCJyIjowLjM4NSwicjIiOjAuMDY1LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDEuMCwtMC4wXSwibyI6WzAuMCwwLjA3LC0wLjBdLCJ4IjpbMC4wLDAuMCwxLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlstMC4wLC0xLjAsMC4wXSwibyI6WzAuMCwtMC4wNywtMC4wXSwieCI6WzAuMCwwLjAsLTEuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbMC4wLC0wLjA5LC0wLjBdLCJyIjowLjI5LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJhIjpbMC4wLDEuMCwtMC4wXSwiayI6ImN5bCIsIm8iOlswLjAsMC4wOSwtMC4wXSwiciI6MC4yOSwieCI6WzEuMCwwLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwxLjAsLTAuMF0sIm8iOlswLjAsLTAuMDM5OTk5OTk5OTk5OTk5OTk0LC0wLjBdLCJ4IjpbMC4wLDAuMCwxLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlstMC4wLC0xLjAsMC4wXSwibyI6WzAuMCwwLjAzOTk5OTk5OTk5OTk5OTk5NCwtMC4wXSwieCI6WzAuMCwwLjAsLTEuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbLTAuMSwwLjAsMC4xXSwiciI6MC4wNTUsIngiOlsxLjAsMC4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6Wy0wLjEsMC4wLC0wLjFdLCJyIjowLjA1NSwieCI6WzEuMCwwLjAsLTAuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbMC4xLDAuMCwwLjFdLCJyIjowLjA1NSwieCI6WzEuMCwwLjAsLTAuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbMC4xLDAuMCwtMC4xXSwiciI6MC4wNTUsIngiOlsxLjAsMC4wLC0wLjBdfV19LCJuYW1lIjoiYnV0dG9uIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJOT1JNQUwiOjEsIlBPU0lUSU9OIjowfSwiZXh0cmFzIjp7InNjdWx0YV90cmlfc3VyZmFjZXMiOltbOCwxXSxbOCwyXSxbNSwxXSxbNSwyXSxbNCwxXSxbNCwyXSxbNCwxXSxbNCwyXSxbMSwxXSxbMSwyXSxbNCwxXSxbNSwyXSxbMywxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMywxXSxbMiwyXSxbMiwxXSxbMywyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbNSwxXSxbNSwyXSxbNSwxXSxbNSwyXSxbMywxXSxbMywyXSxbNCwxXSxbNCwyXSxbMywxXSxbMywyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMywyXSxbMywxXSxbMywyXSxbMiwxXSxbMSwyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbNCwxXSxbNCwyXSxbNSwxXSxbOSwyXSxbNiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMywxXSxbMiwyXSxbMSwxXSxbNSwyXSxbNywxXSxbMywyXSxbMiwxXSxbNCwyXSxbMiwxXSxbMiwyXSxbNCwzXSxbMywyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMiw0XSxbMiwyXSxbNCwxXSxbMiw0XSxbMSwyXSxbMiwzXSxbMSwyXSxbMiwzXSxbMSwxXSxbMSwyXSxbMiw0XSxbMiwxXSxbMiwyXSxbMywxXSxbMiwyXSxbNCwxXSxbNCwyXSxbNCwxXSxbNCwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSw0XSxbMSwxXSxbMSw0XSxbMSwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMSwyXSxbMiwzXSxbMSwyXSxbMiwzXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiw0XSxbMiwyXSxbMywxXSxbMywyXSxbMywtNV0sWzQsLTZdLFsyLDFdLFsyLDJdLFszLDFdLFszLDJdLFsxLDFdLFsxLDRdLFsxLDFdLFsxLDRdLFsxLC01XSxbMSwtNl0sWzEsLTVdLFsxLC02XSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMSwzXSxbMSwyXSxbMiwzXSxbMSwyXSxbMiwzXSxbMiw0XSxbMSwtNV0sWzEsLTZdLFsxLC01XSxbMSwtNl0sWzIsMV0sWzMsMl0sWzEsMV0sWzEsMl0sWzEsMV0sWzEsMl0sWzEsMV0sWzIsMl0sWzUsMV0sWzIsMl0sWzEsLTVdLFsxLC02XSxbMSwtNV0sWzEsLTZdLFs0LDFdLFs0LDJdLFs0LDFdLFs0LDJdLFszLDFdLFszLDJdLFsyLDFdLFs0LDJdLFszLDFdLFsyLDJdLFszLDFdLFsxLDJdLFszLDFdLFszLDJdLFs0LDRdLFsxLDNdLFsxLDJdLFsyLDNdLFsxLDJdLFsyLDNdLFszLDFdLFszLDJdLFsyLDFdLFsyLDJdLFsxLDFdLFsxLDJdLFsxLC01XSxbMSwtNl0sWzEsLTVdLFsxLC02XSxbMSwxXSxbMSwyXSxbMSwxXSxbNSwyXSxbMiwxXSxbMiwyXSxbNCwxXSxbMiw0XSxbMSwxXSxbMiw0XSxbMSwyXSxbMiwxXSxbMSwyXSxbMiwxXSxbMSwyXSxbMSwtNV0sWzEsLTZdLFsxLC01XSxbMSwtNl0sWzEsM10sWzEsMl0sWzIsM10sWzEsMl0sWzEsM10sWzIsMV0sWzIsMl0sWzIsMV0sWzIsMl0sWzUsMV0sWzUsMl0sWzQsMV0sWzQsMl0sWzEsMV0sWzEsMl0sWzMsMV0sWzMsMl0sWzMsMV0sWzMsMl0sWzEsMV0sWzEsMl0sWzEsMV0sWzEsMl0sWzIsMV0sWzIsMl0sWzMsMV0sWzMsMl0sWzEsNF0sWzEsLTVdLFsxLC02XSxbMSw0XSxbMSwtNV0sWzEsLTZdLFsxLDFdLFsxLDRdLFsxLDFdLFsxLDRdLFsyLDJdLFsxLDFdLFsxLDJdLFsxLDFdLFsxLDJdLFsyLDFdLFsyLDJdLFsyLDFdLFsxLDNdLFsxLDJdLFsyLDNdLFsxLDJdLFsxLDNdLFsxLDFdLFsxLDJdLFsxLDRdLFsxLC01XSxbMSwtNl0sWzEsNF0sWzEsLTVdLFsxLC02XSxbNCwxXSxbNCwyXSxbMywxXSxbMywyXSxbMywxXSxbMywyXSxbNCwxXSxbMywyXSxbMSwxXSxbMiwyXSxbMiwxXSxbMywyXSxbMSwxXSxbMSw0XSxbMSwxXSxbMSw0XSxbMiwxXSxbMSwyXSxbMiwxXSxbMiwyXSxbMywxXSxbMywyXSxbMiwxXSxbMywyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMSwyXSxbMSwzXSxbMSwyXSxbMywzXSxbMSwyXSxbMiw0XSxbMSwtNV0sWzEsLTZdLFsxLC01XSxbMSwtNl0sWzEsMV0sWzIsNF0sWzIsMV0sWzEsMl0sWzQsMV0sWzQsMl0sWzIsMV0sWzIsMl0sWzIsMV0sWzIsMl0sWzIsMV0sWzIsMl0sWzIsMV0sWzQsMl0sWzIsMV0sWzIsMl0sWzIsMV0sWzIsM10sWzEsMl0sWzIsM10sWzEsLTVdLFsxLDRdLFsxLC01XSxbMSwtNl0sWzEsNF0sWzEsLTVdLFsxLDNdLFsxLC02XSxbMSwyXSxbMSwzXSxbMSwyXSxbMSwzXSxbMiwxXSxbMSwyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMSwtNV0sWzEsNF0sWzEsLTVdLFsxLC03XSxbMiwtNl0sWzEsNF0sWzEsLTVdLFsyLC02XSxbMSwxXSxbMSw0XSxbMSwxXSxbMSw0XSxbMiwyXSxbMiwzXSxbMSwyXSxbMSwzXSxbMSwyXSxbMSwzXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbNCwxXSxbNCwyXSxbNSwxXSxbMiwyXSxbMSwxXSxbMiwyXSxbMiwxXSxbMywyXSxbMywxXSxbMywyXSxbMiwxXSxbMSwyXSxbMiw0XSxbMSwxXSxbMSwyXSxbMywxXSxbMywyXSxbNiwxXSxbNiwyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMiw0XSxbMSwxXSxbMiw0XSxbMiwtNV0sWzEsLTZdLFsxLC04XSxbMSwtNl0sWzIsLTVdLFsxLC03XSxbMSwtNl0sWzEsLThdLFsxLC02XSxbMiw0XSxbMSwxXSxbMiwyXSxbMSwzXSxbMSwyXSxbNCwzXSxbMiwyXSxbMiwzXSxbMywxXSxbMywyXSxbNCwxXSxbMSwyXSxbMSwxXSxbMiwyXSxbMSwxXSxbMiw0XSxbMSwxXSxbMiw0XSxbMiwtNV0sWzEsLTddLFsxLC02XSxbMSwtOF0sWzEsLTZdLFsxLDNdLFsyLC01XSxbMSwtN10sWzEsLTZdLFsxLC04XSxbMSwtNl0sWzIsMV0sWzIsMl0sWzIsMV0sWzIsMl0sWzEsMV0sWzEsMl0sWzIsMV0sWzIsMl0sWzMsMV0sWzMsMl0sWzIsMV0sWzIsMl0sWzEsMV0sWzEsMl0sWzQsMV0sWzQsMl0sWzYsMV0sWzYsMl0sWzIsMV0sWzYsMl0sWzEsM10sWzIsLTVdLFsxLDRdLFsxLC03XSxbMSwtNl0sWzEsLThdLFsxLC02XSxbMSwzXSxbMiwtNV0sWzEsNF0sWzEsLTddLFsxLC02XSxbMSwtOF0sWzEsLTZdLFsxLDFdLFsxLDJdLFsxLDFdLFsxLDJdLFsyLDFdLFsxLDJdLFszLDFdLFsyLDJdLFsxLDFdLFsxLDRdLFsxLDFdLFsxLDRdLFsyLDFdLFsyLDJdLFsyLDFdLFsyLDJdLFsyLDFdLFsyLDJdLFsxLDFdLFsxLDJdLFsyLC01XSxbMSw0XSxbMSwtN10sWzEsLTZdLFsxLC04XSxbMSwtNl0sWzEsM10sWzIsLTVdLFsxLDRdLFsxLC03XSxbMSwtNl0sWzEsLThdLFsxLC02XSxbMSwzXSxbMywxXSxbMywyXSxbMiwxXSxbNywyXSxbMSwzXSxbMSwxXSxbMSwyXSxbMywxXSxbMiwyXSxbMiwxXSxbMSwyXSxbMywxXSxbMSwyXSxbNiwxXSxbNiwyXSxbMywxXSxbMywyXSxbNCwxXSxbMiwyXSxbMiwtNV0sWzEsNF0sWzEsLTddLFsxLC02XSxbMSwtOF0sWzEsLTZdLFsxLDNdLFsyLC01XSxbMSw0XSxbMSwtN10sWzEsLTZdLFsxLC04XSxbMSwtNl0sWzIsM10sWzMsMV0sWzMsMl0sWzIsMV0sWzMsMl0sWzEsMV0sWzEsMl0sWzEsMV0sWzEsMl0sWzEsMV0sWzEsMl0sWzIsLTVdLFsyLDRdLFsxLC02XSxbMSwtOF0sWzEsLTZdLFsxLDNdLFsyLC01XSxbMiw0XSxbMSwtN10sWzEsLTZdLFsxLC04XSxbMSwtNl0sWzEsM10sWzUsMl0sWzUsMV0sWzEsMl0sWzIsLTVdLFsxLDRdLFsxLC03XSxbMiwtNl0sWzIsM10sWzIsLTVdLFsxLDRdLFsyLC02XSxbMSwzXSxbMiwxXSxbMiwyXSxbMywxXSxbMywyXSxbMiw0XSxbMiwzXSxbMSwxXSxbMSwyXSxbNSwxXSxbNiwyXSxbNSwxXSxbMywyXSxbMiwxXSxbNiwyXSxbMywxXSxbMSwyXSxbMywxXSxbMiwyXSxbNSwxXSxbNSwyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbNCwyXSxbNSwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMywxXSxbMywyXSxbMywxXSxbMywyXSxbNCwxXSxbNCwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMywxXSxbMywyXSxbMywxXSxbMywyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMywxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMiwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMiwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMiwyXSxbNSwxXSxbNSwyXSxbNSwxXSxbNSwyXSxbMiwxXSxbMSwyXSxbMSwxXSxbMiwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMywxXSxbMywyXSxbMywxXSxbMywyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwxXSxbMSwyXSxbMSwtNV0sWzksLTddLFsyLC04XSxbMSwtNV0sWzQsLTddLFsxLC02XSxbOCwtOF0sWzEsLTVdLFs3LC03XSxbMSwtNl0sWzgsLThdLFsxLC01XSxbMywtN10sWzEsLTZdLFszLC04XSxbMSwtNV0sWzQsLTddLFsxLC02XSxbMywtOF0sWzEsLTVdLFszLC03XSxbMSwtNl0sWzMsLThdLFsxLC01XSxbMywtN10sWzEsLTZdLFszLC04XSxbMSwtNV0sWzYsLTddLFsxLC02XSxbNCwtOF0sWzEsLTVdLFszLC03XSxbMSwtNl0sWzQsLThdLFsxLC01XSxbNSwtN10sWzEsLTZdLFs3LC04XSxbMSwtNV0sWzExLC03XSxbMSwtNl0sWzcsLThdLFsyLC05XSxbMiwtMTBdLFsyLC05XSxbMiwtMTBdLFsyLC05XSxbMSwtMTBdLFsxLC05XSxbMiwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMiwtMTBdLFsyLC05XSxbMiwtMTBdLFsxLC05XSxbMSwtNV0sWzMsLTddLFsxLC02XSxbMywtOF0sWzEsLTVdLFsxLC03XSxbMSwtNl0sWzMsLThdLFsyLC05XSxbMSwtMTBdLFsyLC05XSxbMywtMTBdLFsyLC05XSxbMiwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMiwtMTBdLFsyLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMiwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtMTBdLFsxLC05XSxbMSwtNV0sWzQsLTddLFsxLC02XSxbMywtOF0sWzEsLTVdLFszLC03XSxbMSwtNl0sWzMsLThdLFsyLC05XSxbMSwtOF0sWzEsLTEwXSxbMSwtN10sWzEsLTEwXSxbMiwtOV0sWzEsLTEwXSxbMSwtOF0sWzEsLTEwXSxbMSwtN10sWzIsLTldLFsxLC04XSxbMSwtMTBdLFsxLC05XSxbMSwtN10sWzEsLTEwXSxbMSwtOV0sWzEsLTEwXSxbMSwtOF0sWzEsLTEwXSxbMiwtN10sWzEsLTldLFsxLC03XSxbMSwtMTBdLFsxLC03XSxbMSwtOV0sWzEsLThdLFsxLC0xMF0sWzEsLThdLFsxLC05XSxbMSwtOF0sWzEsLTldLFsxLC03XSxbMSwtMTBdLFsxLC04XSxbMSwtMTBdLFszLC03XSxbMSwtOV0sWzEsLTddLFsxLC0xMF0sWzEsLTddLFsxLC05XSxbMSwtOF0sWzEsLTEwXSxbMSwtOF0sWzEsLTldLFsxLC04XSxbMSwtMTBdLFsxLC04XSxbMSwtOV0sWzEsLTddLFsxLC0xMF0sWzIsLTddLFsxMCwtOF0sWzEsLTldLFsxLC03XSxbMSwtOV0sWzEsLThdLFsxLC0xMF0sWzEsLTddLFsxLC0xMF0sWzEsLThdLFsxLC05XSxbMSwtOF0sWzEsLTEwXSxbMSwtOF0sWzEsLTldLFsxLC03XSxbMSwtMTBdLFsyLC03XSxbMSwtOV0sWzEsLTddLFsxLC0xMF0sWzEsLTddLFsxLC05XSxbMSwtOF0sWzEsLTEwXSxbMSwtOF0sWzEsLTldLFsxLC03XSxbMSwtMTBdLFsxLC03XSxbMSwtMTBdLFszLC04XSxbMSwtOV0sWzMsLThdLFsxLC01XSxbNSwtN10sWzEsLTZdLFs0LC04XSxbMSwtNV0sWzQsLTddLFsxLC02XSxbNCwtOF0sWzEsLTddLFsxLC05XSxbMSwtN10sWzEsLTEwXSxbMSwtN10sWzEsLTldLFsxLC04XSxbMSwtMTBdLFsxLC04XSxbMSwtOV0sWzEsLThdLFsxLC0xMF0sWzEsLThdLFsxLC05XSxbMSwtN10sWzEsLTEwXSxbMiwtN10sWzQsLThdLFsxLC03XSxbMSwtOV0sWzEsLTddLFsxLC0xMF0sWzEsLTddLFsxLC05XSxbMSwtOF0sWzIsLTEwXSxbMSwtOF0sWzEsLTldLFsxLC04XSxbMSwtOV0sWzEsLTddLFsxLC0xMF0sWzEsLThdLFs4LC03XSxbMSwtNl0sWzYsLThdLFsxLC01XSxbNCwtN10sWzEsLTZdLFs2LC04XSxbMiwtMTFdLFsyLC0xMl0sWzEsLTExXSxbMiwtMTJdLFszLC0xMV0sWzIsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzEsLTExXSxbMSwtMTJdLFsxLC04XSxbMSwtNV0sWzYsLTddLFsxLC04XSxbMSwtMTFdLFsxLC0xMl0sWzEsLTExXSxbMSwtMTJdLFsxLC0xMV0sWzIsLTEyXSxbMiwtMTFdLFsyLC0xMl0sWzIsLTExXSxbMSwtMTJdLFsxLC0xMV0sWzEsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzEsLTExXSxbMSwtMTJdLFsxLC0xMV0sWzEsLTEyXSxbMSwtMTFdLFsyLC0xMl0sWzEsLTExXSxbMiwtMTJdLFsyLC0xMV0sWzEsLTEyXSxbMiwtMTFdLFsxLC0xMl0sWzEsLTddLFsxLC0xMV0sWzEsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzEsLTExXSxbMSwtMTJdLFsxLC0xMV0sWzEsLTEyXSxbMSwtN10sWzEsLTExXSxbMSwtOF0sWzEsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzEsLThdLFsxLC0xMV0sWzEsLTEyXSxbMSwtN10sWzEsLTExXSxbMSwtOF0sWzEsLTEyXSxbMSwtN10sWzIsLTExXSxbMSwtN10sWzEsLTEyXSxbMSwtOF0sWzEsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzIsLTExXSxbMSwtOF0sWzIsLTEyXSxbMSwtN10sWzEsLTExXSxbMSwtN10sWzEsLTEyXSxbMSwtMTFdLFsxLC0xMl0sWzEsLThdLFsyLC0xMV0sWzEsLThdLFsxLC0xMl0sWzEsLTddLFsxLC0xMl0sWzIsLTExXSxbMSwtN10sWzEsLTEyXSxbMSwtOF0sWzEsLTEyXSxbMSwtMTFdLFsxLC03XSxbMSwtMTJdLFsxLC03XSxbMSwtMTFdLFsxLC04XSxbMSwtMTJdLFsyLC0xMV0sWzEsLTddLFsxLC0xMl0sWzEsLThdLFsyLC0xMl0sWzEsLThdLFsxLC0xMV0sWzEsLThdLFsxLC0xMV0sWzEsLTddLFsxLC0xMl0sWzEsLTExXSxbMSwtOF0sWzEsLTEyXSxbMSwtOF0sWzEsLTEyXSxbMSwtN10sWzEsLTExXSxbMSwtN10sWzEsLTExXSxbMSwtN10sWzEsLTEyXSxbMSwtN10sWzEsLTExXSxbMSwtOF0sWzEsLTEyXSxbMSwtOF0sWzEsLTExXSxbMSwtOF0sWzEsLTExXSxbMSwtN10sWzEsLTEyXSxbMSwtOF0sWzEsLTEyXSxbMSwtN10sWzEsLTEyXSxbMSwtN10sWzEsLTExXSxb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CtcjPZGwBT6QTXo9CtcjPWk5Dj5aSV69CtcjPZGwBT7qd0k9Ctcjvczn971aSV69CtcjvZGwBb5aSV49CtcjvZGwBb7qd0m9Ctcjvczn971tyKMjCtcjveF6lL53OI49CtcjPXY6Fb4107a9CtcjvUmjHT4107a9CtcjPRGmPD3NsaG9CtcjPep3ST0107a9CtcjvRGmPL3NsaE9Ctcjvep3ST0107a9CtcjPUmjHb4107a9CtcjPUmjHT4107a9CtcjvRGmPD0107a9CtcjPRGmPL0107a9CtcjvUmjHb7NsaG9Ctcjvep3ST0107a9CtcjvRGmPL3NsaG9CtcjvdJuGj7NsaG9CtcjPep3ST13OI69CtcjPVpJXj3NsaG9CtcjPep3Sb3NsaG9CtcjPdJuGr7NsaG9Ctcjvep3ST3NsaG9CtcjvdJuGr7NsaG9CtcjPdJuGj7NsaG9CtcjPep3Sb0107Y9CtcjPRGmPL3NsaE9CtcjPep3Sb3NsaE9CtcjPep3ST3NsaG9Ctcjvep3Sb3NsaE9Ctcjvep3Sb13OI69CtcjvVpJXj3NsaG9Ctcjvep3Sb13OI69CtcjvXY6FT53OI69CtcjvVpJXr3NzMw9CtcjvexROD0107Y9CtcjvRGmPD0107Y9CtcjvRGmPL13OI69CtcjPVpJXj2QTXq9CtcjPZBNej13OI69CtcjPVpJXr13OI69CtcjPXY6Fb5aSV69CtcjPZGwBb53OI69CtcjPXY6FT53OI69CtcjvVpJXj13OI69CtcjPVpJXr13OI69CtcjvXY6Fb5aSV69CtcjvZGwBT5aSV49CtcjvZGwBT6QTXq9CtcjvWk5Dj7qd0k9Ctcjvczn9z2QTXq9CtcjvZBNer2QTXo9CtcjvZBNer2QTXq9CtcjPZBNej2QTXo9CtcjPZBNej2QTXq9CtcjPZBNer2QTXq9CtcjPWk5Dr7qd0k9CtcjPczn972QTXq9CtcjPWk5Dj6QTXq9CtcjPZBNer13OI49CtcjPVpJXr2QTXq9CtcjvZBNej2QTXq9CtcjvWk5Dr6QTXq9CtcjvWk5Dr5aSV49CtcjvXc4jj1aSV49CtcjPXc4jj13OI49CtcjPVpJXj2QTXo9CtcjPZBNer0107Y9CtcjPRGmPD3NzMw9CtcjPexROD1aSV49CtcjPXc4jr1aSV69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AACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwoAAIA/AAAAAJoOiyMAAIA/AAAAAJoOi6O+FHs/AAAAAMLFR76+FHs/AAAAAMLFRz4AAIA/AAAAAJoOiyMAAIA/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AACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwox21S/AAAAANo5Dr9/x3gJAACAv0k9VYgx21S/AAAAANo5Dj+SzEsLAACAPy14wwox21S/AAAAANo5Dr9/x3gJAACAv0k9VYgx21S/AAAAANo5Dj+SzEsLAACAPy14wwox21S/AAAAANo5Dr8x21S/AAAAANo5Dr+SzEsLAACAPy14wwox21S/AAAAANo5Dj9/x3gJAACAv0k9VYgx21S/AAAAANo5Dj9/x3gJAACAv0k9VYheg2y/AAAAABXvw75/x3gJAACAv0k9VYheg2y/AAAAABXvw75/x3gJAACAv0k9VYh/x3gJAACAv0k9VYheg2y/AAAAABXvwz6SzEsLAACAPy14wwpeg2y/AAAAABXvw76SzEsLAACAPy14wwpeg2y/AAAAABXvwz5/x3gJAACAv0k9VYheg2y/AAAAABXvwz5eg2y/AAAAABXvwz6SzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwpeg2y/AAAAABXvw76SzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYh/x3gJAACAv0k9VYh/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwqSzEsLAACAPy14wwp/x3gJAACAv0k9VYi+FHu/AAAAAMLFR75/x3gJAACAv0k9VYi+FHu/AAAAAMLFR75/x3gJAACAv0k9VYh/x3gJAACAv0k9VYi+FHu/AAAAAMLFRz6SzEsLAACAPy14wwqSzEsLAACAPy14wwq+FHu/AAAAAMLFRz6SzEsLAACAPy14wwq+FHu/AAAAAMLFR76+FHu/AAAAAMLFR76SzEsLAACAPy14wwq+FHu/AAAAAMLFRz5/x3gJAACAv0k9VYi+FHu/AAAAAMLFRz5/x3gJAACAv0k9VYiSzEsLAACAPy14wwqSzEsLAACAPy14wwoAAIC/AAAAABQ0v6V/x3gJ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AAAAANo5Dj+SzEsLAACAPy14wwox21S/AAAAANo5Dr+SzEsLAACAPy14wwox21S/AAAAANo5Dr9/x3gJAACAv0k9VYgx21S/AAAAANo5Dr9/x3gJAACAv0k9VYheg2y/AAAAABXvw75/x3gJAACAv0k9VYheg2y/AAAAABXvw75/x3gJAACAv0k9VYheg2y/AAAAABXvwz6SzEsLAACAPy14wwpeg2y/AAAAABXvwz6SzEsLAACAPy14wwpeg2y/AAAAABXvw76SzEsLAACAPy14wwpeg2y/AAAAABXvwz5/x3gJAACAv0k9VYheg2y/AAAAABXvw76SzEsLAACAPy14wwpeg2y/AAAAABXvwz6+FHu/AAAAAMLFR75/x3gJAACAv0k9VYi+FHu/AAAAAMLFRz6SzEsLAACAPy14wwq+FHu/AAAAAMLFR76SzEsLAACAPy14wwq+FHu/AAAAAMLFRz6+FHu/AAAAAMLFR76SzEsLAACAPy14wwq+FHu/AAAAAMLFRz6SzEsLAACAPy14wwq+FHu/AAAAAMLFRz5/x3gJAACAv0k9VYi+FHu/AAAAAMLFR75/x3gJAACAv0k9VYgAAIC/AAAAAM5ouaN/x3gJAACAv0k9VYgAAIC/AAAAAM5ouaN/x3gJAACAv0k9VYgAAIC/AAAAAM5ouaGSzEsLAACAPy14wwoAAIC/AAAAAM5ouaGSzEsLAACAPy14wwoAAAEAAgAAAAMAAQAAAAQABQAAAAUABgAAAAIABwAAAAcABAAAAAgAAwAAAAYACAAJAAoACwAJAAwACgAJAA0ADgAJAA4ADwAJAAsAEAAJABAADQAJABEADAAJAA8AEQABABIAAgABAAMAEwABABMAEgAFABQABgAFAAQAFAAKAAwAFQAKABUACwAOAA0AFgAOABcADwAOABYAFwAHAAIAGAAHABkABAAHABgAGgAHABoAGQAQAAsAGwAQABwADQAQABsAHQAQAB0AHAAIAB4AAwAIAAYAHwAIACAAHgAIAB8AIAARACEADAARAA8AIgARACMAIQARACIAIwAUACQABgAVAAwAJQACABIAJgACACYAGAAEACcAFAAEABkAJwALABUAKAALACgAGwANACkAFgANACoAKQANABwAKgADACsAEwADAB4AKwAGACQAHwAMACEAJQAPABcAIgASACwAJgASABMALAAWACkALQAWAC0AFwAmAC4AGAAmACwALwAmAC8ALgApADAALQApACoAMAATADEALAATACsAMQAXADIAIgAXAC0AMwAXADMAMgAaABgANAAaADQAGQAdABsANQAdADUAHAAgADYAHgAgAB8ANgAjADcAIQAjACIANwAnABkAOAAoADkAGwAkADoAHwAlACEAOwAYAC4APAAYAD0ANAAYADwAPQAZAD4AOAAZADQAPgAbADkAPwAbAD8ANQAcAEAAKgAcADUAQQAcAEEAQAAeAEIAKwAeADYAQwAeAEMAQgAfADoARAAfAEQANgAhAEUAOwAhADcARQAiADIARgAiAEcANwAiAEYARwAsAEgALwAsADEASQAsAEkASAAtADAASgAtAEsAMwAtAEoASwAvAEwALgAvAEgATQAvAE4ATAAvAE0ATgAwACoATwAwAFAASgAwAE8AUQAwAFEAUAAxACsAUgAxAFIAUwAxAFMASQAzAFQAMgAzAFUAVAAzAEsAVQA4AD4AVgA5AFcAPwA6AFgARAA7AEUAWQAuAEwAPAAqAEAATwArAFoAUgArAEIAWgAyAFQAWwAyAFsARgBIAFwATQBIAEkAXABKAFAAXQBKAF4ASwBKAF0AXgBMAF8APABMAE4AYABMAGAAXwBPAEAAYQBPAGIAUQBPAGEAYgBSAGMAUwBSAFoAYwBUAFUAWwBNAFwAZABNAGUATgBNAGQAZQBQAGYAXQBQAFEAZwBQAGcAZgBJAGgAXABJAFMAaABLAGkAVQBLAF4AaQA0AD0AagA0AGoAPgA1AD8AawA1AGsAQQA2AGwAQwA2AEQAbAA3AG0ARQA3AEcAbQA9ADwAbgA9AG4AagA+AG8AVgA+AGoAbwA/AFcAcAA/AHAAawBBAHEAQABBAGsAcQBDAHIAQgBDAGwAcwBDAHMAcgBEAFgAdABEAHQAbABFAHUAWQBFAG0AdQBHAEYAdgBHAHcAbQBHAHYAdwBdAGYAeABdAHkAXgBdAHgAegBdAHoAeQBcAHsAZABcAGgAfABcAH0AewBcAHwAfQA8AF8AfgA8AH4AbgBAAH8AYQBAAHEAfwBCAHIAWgBGAFsAdgBOAGUAYABRAGIAZwBTAIAAaABTAIEAgABTAGMAgQBVAIIAWwBVAGkAggBYAIMAdABZAHUAhABmAGcAhQBmAIUAeABeAIYAaQBeAHkAhgBkAIcAZQBkAHsAhwBoAIAAiABoAIgAfABfAGAAiQBfAIoAfgBfAIkAigBhAIsAYgBhAH8AjABhAIwAiwBaAI0AYwBaAHIAjQBbAIIAjgBbAI4AdgB6AHgAjwB6AI8AeQB9AJAAewB9AHwAkACPAHgAkQCPAJIAeQCTAJQAlQCTAJYAlwCTAJUAmACTAJgAlgBnAGIAmQBnAJoAhQBnAJkAmgBlAJsAYABlAIcAmwBpAJwAggBpAIYAnACAAIEAiACdAJ4AnwCdAKAAngB4AIUAkQB5AJIAhgB7AJAAoQB7AKEAhwB8AKIAkAB8AIgAogCdAJ8AowCdAKQAoACRAIUApQCUAKYApwCUAKcAlQCSAKgAhgCXAKkAqgCXAJYAqQBWAG8AqwBXAKwAcACjAJ8ArQCkAK4AoABgAJsArwBgAK8AiQBiALAAmQBiAIsAsABjALEAgQBjAI0AsgBjALIAsQCCAJwAswCCALMAjgBqAG4AtABqALUAbwBqALQAtgBqALYAtQBrAHAAtwBrALgAcQBrALcAuQBrALkAuABsALoAcwBsAHQAuwBsALwAugBsALsAvABtAL0AdQBtAHcAvgBtAL8AvQBtAL4AvwBuAH4AtABvALUAqwBwAKwAtwBxALgAfwBzALoAcgB0AIMAuwB1AL0AhAB3AHYAvgCiAIgAwACkAMEArgChAMIAhwCjAK0AwwCFAJoApQCHAMQAmwCHAMIAxACGAKgAxQCGAMUAnACIAIEAxgCIAMYAwAClAJoAxwCmAMgAyQCmAMkApwCoAMoAxQCqAMsAzACqAKkAywB+AIoAzQB+AM0AtAB/AM4AjAB/ALgAzgByAM8AjQByALoAzwB2AI4A0AB2ANAAvgDDAK0A0QDBANIArgCZANMAmgCZALAA0wCbAMQA1ACbANQArwCBALEAxgCcAMUA1QCcANYAswCcANUA1gDXANgA2QDXANoA2wDXANwA2ADdAN4A3wDdAOAA3gDeAOEA3wDeAOAA4gCKAIkA4wCKAOMAzQCMAOQAiwCMAM4A5ACNAOUAsgCNAM8A5gCNAOYA5QCOALMA5wCOAOgA0ACOAOcA6ADCAOkAxADDANEA6gDAAMYA6wDBAOwA0gDbAO0A7gDhAO8A8ADcAPEA8gDiAPMA9ACaANMAxwDEAOkA1ADFAMoA1QDGAPUA6wDGALEA9QDIAPYAyQDHANMA9wDIAPgA9gDMAMsA+QDKAPoA1QDMAPsA/ADMAPkA+wDqANEA/QDsAP4A0gDuAP8AAAHvAAEBAgHxAAMBBAH0AAUBBgGJAK8ABwGJAAcB4wCLAAgBsACLAOQACQGLAAkBCAGyAOUAsQCzANYA5wCrALUACgGsAAsBtwCDAAwBuwCEAL0ADQGwAAgB0wCvANQADgGvAA4BBwGxAA8B9QCxAOUAEAGxABABDwHWANUAEQHWABEB5wAAARIBEwEBARQBFQEDARYBFwEGARgBGQG2ALQAGgG2ABsBtQC2ABoBHAG2ABwBGwG5ALcAHQG5AB4BuAC5AB0BHwG5AB8BHgG8ACABugC8ALsAIQG8ACIBIAG8ACEBIgG/ACMBvQC/AL4AJAG/ACUBIwG/ACQBJQG0AM0AJgG0ACYBGgG1ABsBCgG3AAsBHQG4ACcBzgC4AB4BJwG6ACABzwC7AAwBIQG9ACMBDQG+ANAAJAHTACgB9wDTAAgBKAHUAOkAKQHUACkBKgHUACoBDgHVAPoAKwHVACsBEQH1ACwB6wD1AA8BLAHNAOMAJgHOACcB5ADPAC0B5gDPACABLgHPAC4BLQHQAOgALwHQADABJAHQAC8BMAHqADEBMgHqAP0AMQHsADMBNAHsADQB/gD4ADUB9gD3ACgBNgH4ADcBNQH4ADgBNwH6ADkBKwH8APsAOgH8ADoBOwHjAAcBPAHjAD0BJgHjADwBPQHkAD4BCQHkACcBPwHkAD8BPgHmAEAB5QDmAC0BQAHoAOcAQQHoAEEBLwEKARsBQgELAUMBHQETAUQBRQEUAUYBRwEWAUgBSQEZAUoBSwEHAQ4BPAEJAT4BCAHlAEABEAHnABEBTAHnAEwBQQEIAU0BKAEIAT4BTgEIAU4BTQEOASoBTwEOAU8BPAERASsBUAERAVABTAEQAVEBDwEQAUABUgEQAVIBUQEpAVMBKgEyATEBVAEyAVQBVQEsAQ8BVgEzAVcBNAEzAVgBVwEoAU0BNgEqAVMBWQEqAVkBTwErATkBUAEPAVEBVgEMAVoBIQENASMBWwFFAVwBXQFGAV4BXwFIAWABYQFLAWIBYwE4AWQBNwE2AU0BZQE4AWYBZAE7AToBZwE5AWgBUAE7AWcBaQEcARoBagEcAWoBGwEfAR0BawEfAWsBHgEiAWwBIAEiASEBbAElAW0BIwElASQBbQEaASYBbgEaAW8BagEaAW4BbwEbAXABQgEbAWoBcAEdAUMBcQEdAXEBawEeAXIBJwEeAWsBcwEeAXMBcgEgAXQBLgEgAWwBdAEhAVoBdQEhAXUBbAEjAXYBWwEjAW0BdgEkATABdwEkAXcBbQEmAT0BbgEnAXIBPwEuAXgBLQEuAXQBeQEuAXkBeAEwAS8BegEwAXsBdwEwAXoBewE9ATwBfAE9AX0BbgE9AXwBfQE/AX4BPgE/AXIBfwE/AX8BfgEtAXgBQAEvAUEBegFCAXABgAFDAYEBcQE8AU8BggE8AYIBfAE+AYMBTgE+AX4BgwFAAYQBUgFAAXgBhQFAAYUBhAFBAUwBhgFBAYcBegFBAYYBhwFUAYgBVQFdAYkBigFeAYsBjAFXAVgBjQFgAY4BjwFjAZABkQFTAZIBWQFVAYgBkwFWAVEBlAFYAZUBjQFOAZYBTQFOAYMBlgFPAVkBggFMAVABhgFSAYQBUQFNAZYBZQFZAZIBlwFZAZcBggFQAWgBmAFQAZgBhgFRAZkBlAFRAYQBmQFmAZoBZAFlAZYBmwFmAZwBmgFpAWcBnQFoAZ4BmAFpAZ0BnwFaAaABdQFbAXYBoQGIAaIBkwGKAaMBpAGLAaUBpgGNAZUBpwGOAagBqQGRAaoBqwFqAW8BrAFqAa0BcAFqAawBrgFqAa4BrQFrAXEBrwFrAbABcwFrAa8BsQFrAbEBsAFsAbIBdAFsAXUBswFsAbMBsgFtAbQBdgFtAXcBtQFtAbUBtAFvAW4BtgFvAbYBrAFwAa0BgAFxAYEBrwFzAbcBcgFzAbABtwF0AbgBeQF0AbIBuAF1AaABuQF1AbkBswF2AbQBoQF3AXsBugF3AboBtQFuAX0BtgFyAbsBfwFyAbcBuwF5AbwBeAF5AbgBvAF7AXoBvQF7Ab0BvgF7Ab4BugGUAZkBvwGVAcABpwGSAcEBlwGTAaIBwgF9AXwBwwF9AcMBtgF/AbsBfgF4AcQBhQF4AbwBxAF6AYcBxQF6AcUBvQF8AYIBxgF8AccBwwF8AcYBxwF+AcgBgwF+AbsByQF+AckByAGFAcoBhAGFAcQBygGHAYYBywGHAcsBxQGDAcgBlgGCAZcBzAGCAcwBxgGGAZgBzQGGAc0BywGEAc4BmQGEAcoBzgGWAc8BmwGWAcgBzwGXAcEBzAGYAZ4BzQGZAc4BvwGAAa0B0AGBAdEBrwGcAdIBmgGbAc8B0wGcAdQB0gGfAZ0B1QGfAdUB1gGeAdcBzQHAAdgBpwHCAaIB2QGkAdoB2wGlAdwB3QGoAd4B3wGrAeAB4QHBAeIBzAHCAdkB4wHAAeQB2AG/Ac4B5QGgAeYBuQGhAbQB5wGuAawB6AGuAekBrQGuAegB6gGuAeoB6QGxAa8B6wGxAewBsAGxAesB7QGxAe0B7AGsAbYB6AGtAekB0AGvAdEB6wGwAewBtwG2AcMB7gG2Ae4B6AG3Ae8BuwG3AewB7wHDAccB8AHDAfAB7gG7AfEByQG7Ae8B8QHHAcYB8gHHAfIB8AHJAfMByAHJAfEB8wHIAfQBzwHIAfMB9AHGAcwB9QHGAfUB8gHPAfYB0wHPAfQB9gHMAeIB9wHMAfcB9QHUAfgB0gHUAfkB+AHTAfYB+gHUAfsB/AHUAfwB+QHbAdoB/QHZAf4B4wHbAf0B/wHcAQACAQLYAeQBAgLeAQMCBALVAQUC1gHhAQYCBwLXAQgCzQHWAQUCCQLXAQoCCALWAQkCCwLOAcoBDALOAQwC5QHNAQgCywHKAcQBDQLKAQ4CDALKAQ0CDgLLAQ8CxQHLAQgCEALLARACDwLEAbwBEQLEARECDQLFARICvQHFAQ8CEgK8AbgBEwK8ARMCEQK9ARQCvgG9ARICFAK4AbIBFQK4ARUCEwK+ARYCugG+ARQCFgKyAbMBFQK5ARcCswG5AeYBFwK0AbUBGAK0ARgC5wG6ARYCtQGzARkCFQKzARcCGQK1ARoCGAK1ARYCGgL/Af0BGwL+ARwC4wH/ARsCHQIeAh8CIAIBAgACIQIAAiICIQICAuQBIwIDAiQCJQIGAiYCBwIHAiYCJwLlAQwCKALkASkCIwLiASoC9wHjARwCKwL6AfYBLAL6ASwCLQL7AS4CLwL7AS8C/AEKAjACCAILAgkCMQIKAjICMAILAjECMwLQAekBNALRATUC6wHmATYCFwLnARgCNwL3ATgC9QH3ASoCOAIMAg4COQIMAjkCKAL2AfQBLAIIAjACEAL0AfMBOgL0AToCLAL1ATsC8gH1ATgCPAL1ATwCOwIOAg0CPQIOAj0COQIQAj4CDwIQAjACPgLyATsC8AHzAfEBPwLzAT8COgINAhECQAINAkACPQIPAkECEgIPAj4CQgIPAkICQQLwAUMC7gHwATsCRALwAUQCQwLxAe8BRQLxAUYCPwLxAUUCRgIRAhMCRwIRAkcCQAISAkECFAIrAhwCSAIpAkkCIwLuAUMC6AHvAewBRQITAhUCSgITAksCRwITAkoCSwIUAkwCFgIUAkECTQIUAk0CTALoAU4C6gHoAUMCTwLoAU8CTgLpAeoBTgLpAVACNALpAU4CUALrAVEC7QHrATUCUgLrAVICUQLsAe0BUQLsAVMCRQLsAVECUwIVAhkCSgIXAlQCGQIXAjYCVAIYAhoCVQIYAlUCNwIWAkwCGgIZAlYCSgIZAlQCVgIaAlcCVQIaAkwCVwIqAlgCOAIrAlkCWgIrAkgCWQIoAjkCWwIpAlwCXQIpAl0CSQIkAl4CJQIkAl8CXgImAmACJwJhAmICYwInAmACZAIdAhsCZQIdAmUCZgIgAh8CZwIhAiICaAJpAmoCYgIiAmsCaAJaAlkCbAJcAm0CXQI0AlACbgI1Am8CUgIyAnACMAIzAjECcQIyAnICcAIzAnMCdAIzAnECdQIzAnUCdgIzAnYCcwItAiwCdwItAncCeAIuAnkCegIuAnoCLwI5Aj0CewI5AnwCWwI5AnsCfAIwAn0CPgIwAnACfQIsAjoCdwI4An4CPAI4AlgCfwI4An8CfgI9AkACewI+An0CQgI8An4COwI6Aj8CgAI6AoACdwJYAoECfwJaAoICgwJaAmwCggJbAnwChAJcAoUChgJcAoYCbQJmAmUChwJmAocCiAJnAh8CiQJoAmsCigJqAosCYgJrAowCigL8AS8CjQJfAo4CXgJfAo8CjgKQApECHwJgApICZAJjAmICkwJkApIClAJAAkcClQJAApUCewJCApYCQQJCAn0ClgI7ApcCRAI7An4ClwI/AkYCmAI/ApgCgAI2ApkCVAI3AlUCmgJHAksCmwJHApsClQJBApwCTQJBApYCnAJEAp0CQwJEApcCngJEAp4CnQJGAkUCnwJGAqACmAJGAp8CoAJLAkoCoQJLAqECmwJNAqICTAJNApwCogJDAp0CTwJFAlMCnwJKAlYCowJKAqMCoQJUAqQCVgJUApkCpAJVAlcCpQJVAqUCmgJMAqYCVwJMAqICpgJPAqcCTgJPAp0CqAJPAqgCpwJQAk4CpwJQAqkCbgJQAqcCqQJSAqoCUQJSAm8CqwJSAqsCqgJTAlECqgJTAqwCnwJTAqoCrAJWAq0CowJWAqQCrQJXAq4CpQJXAqYCrgJ4AncCrwJ4Aq8CsAJyArECcAJyArICsQJ0AnMCswKIAocCtAKIArQCtQJZArYCbAKJAh8CtwKKAowCuAKLArkCYgKMAroCuAKNAi8CuwKPArwCjgKPAr0CvAJdAm0CvgKRAr8CHwKSAsAClAKTAmICwQKUAsACwgJuAqkCwwJvAsQCqwKZAsUCpAKaAqUCxgJ/AoECxwJ/AscCfgJ3AoACrwJ8AsgChAJ8AnsCyQJ8AskCyAJwAsoCfQJwArECygKBAssCxwKDAoICzAKEAsgCzQKFAs4ChgJ+As8ClwJ+AscCzwKAApgC0AKAAtACrwJ7ApUC0QJ7AtECyQJ9AtIClgJ9AsoC0gKXAtMCngKXAs8C0wKYAqAC1AKYAtQC0AKVApsC0QKWAtICnAK1ArQC1QK1AtUC1gK2AtcCbAK3Ah8C2AK4AroC2QK5AtoCYgK6AtsC2QK7Ai8C3AK9At0CvAK9At4C3QK+Am0C3wK/AuACHwLAAuECwgLBAmIC4gLCAuEC4wJ1AuQCdgKeAuUCnQKeAtMC5gKeAuYC5QKgAp8C5wKgAugC1AKgAucC6AKbAqEC6QKbAukC0QKcAuoCogKcAtIC6wKcAusC6gKwAq8C7AKwAuwC7QKyAu4CsQKyAu8C7gKzAnMC8AKdAuUCqAKfAqwC5wKhAqMC8QKhAvIC6QKhAvEC8gKiAvMCpgKiAuoC8wLHAssC9ALHAvQCzwKvAtAC7ALIAvUCzQLIAskC9gLIAvYC9QKxAu4CygKoAvcCpwKoAuUC+AKoAvgC9wKpAqcC9wKpAvkCwwKpAvcC+QKrAvoCqgKrAsQC+wKrAvsC+gKsAqoC+gKsAvwC5wKsAvoC/AKjAq0C8QKkAv0CrQKkAsUC/QKlAq4C/gKlAv4CxgKmAvMCrgLLAv8C9ALNAvUCAAOtAgED8QKtAv0CAQOuAgID/gKuAvMCAgPeAgMD3QLeAgQDAwPfAm0CBQPgAgYDHwLhAgcD4wLiAmICCAPjAgcDCQPkAgoDdgLWAtUCCwPWAgsDDAPXAg0DbALYAh8CDgPZAtsCDwPaAhADYgLbAhEDDwPcAhIDEwPcAi8CEgPPAhQD0wLPAvQCFQPPAhUDFAPQAtQCFgPQAhcD7ALQAhYDFwPJAtECGAPJAhgD9gLKAhkD0gLKAu4CGgPKAhoDGQPDAvkCGwPEAhwD+wLTAhQD5gLUAugCFgPRAukCGAPSAhkD6wIMAwsDHQMMAx0DHgMNAx8DIAMNAyADbAIPAxEDIQMQAyIDYgIRAyMDIQMTAxIDJAMEAyUDAwMEAyYDJQMFAycDKAMFA20CJwMGAykDHwIHAyoDCQMIA2ICKwMJAyoDLAMKAy0DdgLtAuwCLgPtAi4DLwPvAjAD7gLvAjEDMAPsAhcDLgP0Av8CMgP0AjMDFQP0AjIDMwP1AjQDAAP1AvYCNAPuAjADGgMeAx0DNQMeAzUDNgMfAzcDIAMfAikDOAMhAyMDOQMjAzoDOQMkAzsDPAMkAxIDOwMmAzUDJQMmAzYDNQMoAycDNwMqAzkDLAMsAzkDOgMtAzwDdgLmAj0D5QLmAhQDPQPoAucCPgPoAj4DFgPpAvICPwPpAkADGAPpAj8DQAPrAkED6gLrAhkDQgPrAkIDQQM3A0MDIAM3AycDQwM8AzsDRAM8A0QDdgLFAkUD/QLGAv4CRgMVA0cDFAMVAzMDRwP2AkgDNAP2AhgDSQP2AkkDSAMXA0oDLgMXAxYDSwMXA0sDSgMaAzADTAMaA00DGQMaA0wDTQMAAzQDTgP/Ak8DMgPlAlAD+ALlAj0DUQPlAlEDUAPnAvwCUgPnAlMDPgPnAlIDUwPyAvECVAPyAlQDPwPqAlUD8wLqAkEDVQMvAy4DVgMvA1YDVwMxA1gDMAMxA1kDWAMyA08DWgMyA1oDWwMyA1sDMwMuA0oDVgM0A1wDTgM0A10DXAM0A0gDXQMwA1gDXgMwA14DTAP4Al8D9wL4AlADXwP5AvcCXwP5AmADGwP5Al8DYAP7AmED+gL7AhwDYgP7AmIDYQP8AvoCYQP8AmEDUgPxAgEDVAP9AmMDAQP9AkUDYwP+AgIDZAP+AmQDRgPzAlUDAgMBA2UDVAMBA2MDZQMCA2YDZAMCA1UDZgMUA0cDPQMWAz4DSwMYA0ADSQMZA00DQgNPA2cDWgNOA1wDaANXA1YDaQNXA2kDagNZA2kDWANZA2oDaQNnA2sDWgNnA2wDawNoA1wDawNoA2sDbANaA2sDWwNWA0oDbQNWA20DaQNcA10DawNYA2kDXgMzA1sDRwNKA0sDbQNIA24DXQNIA0kDbgNMA14DbwNMA28DTQNrA3ADWwNrA10DcANpA20DcQNpA3EDXgM9A0cDcgM9A3MDUQM9A3IDcwM+A3QDSwM+A1MDdQM+A3UDdANAA3YDSQNAAz8DdwNAA3cDdgNCA00DeANCA3kDQQNCA3gDeQNbA3oDRwNbA3ADewNbA3sDegNdA24DcANtA0sDfANtA30DcQNtA3wDfQNeA3EDbwMbA2ADfgMcA38DYgNFA4ADYwNGA2QDgQNHA3oDcgNLA3QDfANJA3YDbgNNA28DeANRA4IDUANRA3MDggNTA1IDgwNTA4MDdQM/A1QDhAM/A4QDdwNBA4UDVQNBA3kDhQNwA24DewNxA30DbwNQA4IDXwNgA18DhgNgA4YDfgNiA4cDYQNiA38DhwNSA2EDgwNUA2UDhANjA4gDZQNjA4ADiANkA2YDiQNkA4kDgQNVA4UDZgNfA4IDigNfA4oDhgNhA4cDiwNhA4sDgwNlA4wDhANlA4gDjANmA40DiQNmA4UDjQN6A44DcgN6A3sDjwN6A48DjgN8A3QDkAN8A5ADfQNuA3YDkQNuA5EDewNvA5IDeANvA30DkgNyA5MDcwNyA44DkwN0A3UDlAN0A5QDkAN2A3cDlQN2A5UDkQN4A5YDeQN4A5IDlgN7A5EDjwN9A5ADlwN9A5cDkgNzA5gDggNzA5MDmAN1A4MDmQN1A5kDlAN3A4QDmgN3A5oDlQN5A5sDhQN5A5YDmwN+A4YDnAN/A50DhwOAA54DiAOBA4kDnwOOA48DoAOOA6ADkwOQA5QDlwORA5UDjwOSA5cDlgOPA5UDoAOXA5QDoQOXA6EDlgOCA6IDigOCA5gDogOGA4oDogOGA6MDnAOGA6IDowOHA6QDiwOHA50DpQOHA6UDpAODA4sDpAODA6QDmQOEA4wDpgOEA6YDmgOIA6YDjAOIA54DpwOIA6cDpgOJA40DqAOJA6kDnwOJA6gDqQOFA6gDjQOFA5sDqAOTA6ADqgOTA6oDmAOUA5kDoQOVA5oDoAOWA6EDqwOWA6sDmwOcA6MDrAOdA60DpQOeA64DpwOfA6kDrwOgA5oDqgOhA5kDqwOsA6MDsAOtA7EDpQOuA7ADpwOvA6kDsQOYA7IDogOYA6oDsgOjA6IDsAOlA7MDpAOlA7EDswOZA6QDqwOaA6YDqgOnA7IDpgOnA7ADsgOpA6gDsQObA7MDqAObA6sDswOsA7ADtAOtA7UDsQOuA7QDsAOvA7EDtQOiA7IDsAOkA7MDqwOmA7IDqgOoA7MDsQPXANkA2gC2A7cDuAO5A7oDuwO8A70DtwO2A74DvwO/A8ADwQPCA8MDwQPCA8QDwwPCA8UDxAPFA8YDxAPHA8gDyQPKA8sDzAPbANoA7QDNA84DzwPNA9ADzgPNA7cD0AO3A7YD0APfAOEA8ADHA9ED0gPHA9IDyAPIA9MDyQPUA9UD0wPKA9YD1APLA9cDzAPLA9gD1wPYA9kD2gPcAPIA2ADbA9wDvAO9A7gDtwO+A7YDuAO+A8ADvwPAA8IDwQO6A90DuwPeA98D3QPgAPMA4gDgA+ED4gPgA+MD4QPgA8kD4wPJA+QD4wPJA9MD5APTA9UD5APUA9YD1QPKA8wD1gPuAO0A/wDPA+UD5gPPA+cD5QPPA84D5wPwAO8AAgHRA+gD6QPRA+kD6gPRA+oD0gPxAAQB8gDbA+sD7APbA+wD7QPbA+0D3APcA70DvAPzAAUB9ADiA+4D7wPiA/AD7gPiA+ED8AMAAf8AEgHmA/ED8gPmA+UD8wPmA/MD8QMCAQEBFQHoA/QD9QPoA/YD6QPoA/UD9gMDARcBBAHrA/cD+APrA/kD7APrA/gD+QMFARgBBgHvA/oD+wPvA+4D/APvA/wD+gMTARIBRAHyA/0D/gPyA/ED/wPyA/8D/QP9AwAE/gMABAEE/gMCBAMEAQQVARQBRwEEBAUEBgT0AwcE9QP0AwUEBwQFBPQDBgQWAUkBFwH3AwgECQT3AwoE+AP3AwkECgQYAUoBGQH7AwsEDAT7A/oDDQT7Aw0ECwQLBA4EDARFAUQBXAEDBP4DAQQCBA8EAwQQBBEEDwQSBBEEEAQTBBQEFQRHAUYBXwEWBBcEGAQGBBkEBAQGBBoEGQQaBBsEGQQaBBwEGwQaBBYEHAQWBB0EHARIAWEBSQEeBB8EIAQIBCEECQQIBCIEIQQIBCMEIgQjBCQEIgQjBCUEJAQjBB4EJQQeBCYEJQQeBCAEJgQnBCgEKQQpBCoEKwRKAWIBSwEMBCwELQQMBA4ELAQsBC4ELQQuBC8ELQQwBDEELwQyBDEEMAQzBDQENQQ2BDcEOAQ3BDYEOQQ6BDsEPAQ7BDoEPQQ3BD4EOAQ2BD8EOQQ7BEAEPAQ6BEEEPQQ4BD4EQgQ5BD8EQwQ8BEAERAQ/BEUEQwRABEYERARBBEcEPQQ+BEgEQgQ9BEcESQRDBEUESgREBEYESwRJBEcETARIBE0EQgRFBE4ESgRGBE8ESwRHBFAETARCBE0EUQRdAVwBiQERBAMEDwRSBBQEUwRTBFQEEgRfAV4BjAFVBFYEVwRYBFkEWgRWBBcEVwRgAY8BYQEfBFsEIARiAZABYwExBC0ELwQ1BFwEXQRdBF4EMgRRBE0EXwRKBE4EYARMBFAEYQRNBGIEXwROBGMEYARPBGQESwRQBGUEYQRLBGQEZgRfBGIEZwRgBGMEaARmBGQEaQRhBGUEagRiBGsEZwRkBGwEaQRjBG0EaARlBG4EagRnBGsEbwRpBGwEcARoBG0EcQRsBHIEcARuBHMEagRtBHQEcQRrBHUEbwRqBHMEdgRvBHUEdwRwBHIEeARxBHQEeQR2BHMEegR1BHsEdwRyBHwEeAR0BH0EeQRzBH4EegR4BHwEfwR5BH0EgAR6BH4EgQR7BIIEdwR8BIMEfwR9BIQEgAR+BIUEgQR3BIIEhgSKAYkBowFUBBEEEgSHBB4CEwSIBB4ChwSJBB4CiASMAYsBpgGKBFUEiwRaBIwEigRVBFcEiwSOAakBjwGNBI4EjwQrBJAEjQQfBJEEWwSQAaoBkQFeBDEEMgQ0BFwENQSSBFwENASGBIIEkwSABIQElATZA5UE2gN/BIMElgSXBN8D3gOBBIUEmASCBJkEkwSEBJoElASDBJsElgTaA9cD2AOFBJwEmASdBMYDngSTBJkEnwSUBJoEoAShBKIElQSYBJwEowSaBKQEoATGA8UDngScBKUEowSZBKYEnwSbBKcElgSoBKkEqgSWBKcEqwTeA6wElwStBJ0ErgSfBKYErwQVBBQEUgSrBKcEsASxBLIEswSgBKQEtAS1BLYEoQSjBKUEtwQ1BLgEMwSmBLkErwQWBBgEHQSkBLoEtASdBJ4ErgSnBLsEsASiBNoDlQSlBLwEtwS7A60EuQNSBL0EvgRSBL4EFQSvBLkEvwS9BMAEvgSwBLsEwQS6A8IE3QO0BLoEwwS1BMQExQS3BLwExgS4BMcEMwS5BMgEvwQXBFYEGAS7BMkEwQSpBMoEqgS6BMsEwwStBK4EuQO8BMwExgRbBJEEzQS7A90DzgS1BM8ExATEBNAE0QSqBMoE0ASqBNIEqATSBNMEqATFBNEE1ATFBMQE0QS2BLUExQTKBNEE0AS2BKIEoQS/BMgE1QS9BNYEwATDBMsE1wS1BNgEzwTBBMkE2QTaBMIEugPGBMwE2wS4BNwExwTIBN0E1QSMBFUEigTJBN4E2QTFBNQE3wTLBOAE1wS7A84E4QTMBOIE2wSOBM0EjwThBM4E4wTVBN0E5ATWBOUEwATZBN4E5gTnBOgE2gTXBOAE6QTYBOoEzwTeBOsE5gTfBNQE7ATgBO0E6QThBOME7gTiBO8E2wSQBI4EjQTbBO8E8ATxBPIE8wTcBPIExwTyBNwE8wTdBPQE5ARZBIwEWgT1BPYE9wT3BPgEWASkAaMB2gEUBFQEUwT5BB4CiQT6BB4C+QT7BB4C+gT7BPwEHgKmAaUB3QH9BGkC/gRXBP8EiwRXBP0E/wT9BP4E/wSoAd8BqQGRBAAFAQWRBAIFzQQCBY8EzQSRBAEFAgWqAeABqwFcBF4EXQQDBQQFkgQFBWECAwUGBWECBQXuBOMEBwXkBPQECAXWBAkF5QTmBOsECgULBQwF5wTpBO0EDQUOBQ8F6gTwBO8EEAXzBBEF8QT0BBIFCAX4BFkEWATrBBMFCgXUBBQF7ATtBBUFDQXuBAcFFgXvBBcFEAUqBJAEKwQWBQcFGAUZBRQFGgUUBRkF7AQOBfUEDwUPBc8E6gQJBRgF5QQIBRIFGwUJBRwFGAUKBRMFHQUoBCcECwUNBRUFHgUOBfYE9QQQBRcFHQUQBR0FHwURBRoF8QQSBR4FGwX2BPgE9wQVBRsFHgUWBRgFHAUTBR8FHQUZBRoFEQUoBCoEKQQnBAwFCwUMBegE5wToBMIE2gTCBN4D3QOsBLIElwSzBCAFsQQeAhQEEwTdAdwBAQIhBSIFaQJpAiMF/gRpAiQFIwVpAiUFJAVpAiYFJQVpAicFJgXeAQQC3wEoBSkFKgUABSsFAQUABSoFKwUqBSkFKwXgAQYC4QEEBVwEkgQsBWECBgUtBWECLAUuBWECLQUvBWECLgUvBTAFYQIxBTIFMwUyBTEFNAU1BTYFNwU2BTUFOAUyBTkFMwU2BToFNwU1BTsFOAUxBTwFNAUzBTkFPQU0BTwFPgU3BToFPwU4BTsFQAU5BUEFPQU6BUIFPwU8BUMFPgU7BUQFQAVpAmICIQUDAiUCBAJFBUYFkAIqBZACKAWQAkcFKAWQAkgFRwWQAkkFSAWQAkoFSQVhAgQFAwU9BUEFSwU/BUIFTAU+BUMFTQVABUQFTgVBBU8FSwVCBVAFTAVEBVEFTgVDBVIFTQVLBU8FUwVMBVAFVAVOBVEFVQVPBVYFUwVSBVcFTQVRBVgFVQVNBVcFWQVQBVoFVAVTBVYFWwVUBVoFXAVZBVcFXQVVBVgFXgVWBV8FWwVaBWAFXAVXBWEFXQVYBWIFXgVcBWAFYwVdBWEFZAVgBWUFYwViBWYFXgVbBV8FZwVfBWgFZwVeBWYFaQVhBWoFZAVnBWgFawVjBWUFbAUgBW0FsQRkBWoFbgVpBWYFbwVoBXAFawVlBXEFbAVqBXIFbgVmBXMFbwVrBXAFdAVsBXEFdQUgBXYFbQVuBXIFdwV4BXkF0wRvBXMFegVwBXsFdAVxBXwFdQV5BagE0wRyBX0FdwVzBX4FegUfAn8FkAJ3BX0FgAWBBYIFeAV1BXwFgwV2BYQFbQV0BXsFhQV9BYYFgAWyBKwEswR8BYcFgwWCBXkFeAV+BYgFegV7BYkFhQV6BYgFigWFBYkFiwWABYYFjAWNBY4FgQWKBYgFjwWDBYcFkAWRBZIFhAWGBZMFjAWSBW0FhAWIBZQFjwWJBZUFiwWHBZYFkAWOBYIFgQWLBZUFlwWMBZMFmAWZBZoFjQWQBZYFmwWcBZ0FkQWPBZQFngWVBZ8FlwWTBaAFmAWdBZIFkQWWBaEFmwWaBY4FjQWUBaIFngWXBZ8FowX8BB8CHgKbBaEFpAUfAqUFnAWYBaAFpgViAqcFmQWeBaIFqAWfBakFowWgBaoFpgWlBZ0FnAWhBasFpAWnBZoFmQWiBawFqAWoBawFrQUwBWICYQKpBa4FowVpAiIFJwWqBa8FpgWlBR8CsAWsBbEFrQWmBa8FsgWZBbMFYgKrBbQFpAWnBWICtQWkBbQFtgWcBbcFHwKjBa4FuAX8BLkFHwK4Ba4FugW5BbsFHwK2BbQFvAW3Bb0FHwKyBa8FvgWzBb8FYgKtBbEFwAUwBcEFYgKuBcIFugUhBWICwwWvBcQFvgWwBR8CxQW0BcYFvAW1BWICxwWxBcgFwAWQAkYFSgW8BcYFyQW9BcoFHwK+BcQFywW/BcwFYgLGBc0FyQXHBWICzgXIBc8FwAV/BUUFkALCBdAFugXDBWIC0QXABc8F0gXBBdMFYgLEBdQFywXFBR8C1QW6BdAF1gW7BdcFHwLWBdAF2AXXBdkFHwLJBc0F2gXKBdsFHwLSBc8F3AXTBd0FYgLLBdQF3gXMBd8FYgLQBd4F2AXRBWIC3wXNBdwF2gXOBWIC3QXPBdoF3AV/BR8C2wXUBdgF3gXVBR8C2QU=");var ap=Uint8Array.fromBase64("Z2xURgIAAAAInwAAWCcAAEpTT057ImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjY0LCJtYXgiOlsxLjA4MDAwMDA0MjkxNTM0NDIsMC40OTAwMDAwMDk1MzY3NDMyLDEuMDgwMDAwMDQyOTE1MzQ0Ml0sIm1pbiI6Wy0xLjA4MDAwMDA0MjkxNTM0NDIsLTAuNDkwMDAwMDA5NTM2NzQzMiwtMS4wODAwMDAwNDI5MTUzNDQyXSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo2NCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxODAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo3MDIsIm1heCI6WzEuNzU5OTk5OTkwNDYzMjU2OCwwLjA3OTk5OTk5ODIxMTg2MDY2LDAuMTQwMDAwMDAwNTk2MDQ2NDVdLCJtaW4iOlsxLjA0OTk5OTk1MjMxNjI4NDIsLTAuNTg5OTk5OTczNzczOTU2MywtMC4xNDAwMDAwMDA1OTYwNDY0NV0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NzAyLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjMzOTAsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNCwibWF4IjpbMS4wODAwMDAwNDI5MTUzNDQyLDIuNDUwMDAwMDQ3NjgzNzE2LC0xLjExMDAwMDAxNDMwNTExNDddLCJtaW4iOlstMS4wODAwMDAwNDI5MTUzNDQyLDAuNDQ5OTk5OTg4MDc5MDcxMDQsLTEuMjg5OTk5OTYxODUzMDI3MV0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo4LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjksImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxNTIsIm1heCI6WzEuMTIwMDAwMDA0NzY4MzcxNiwwLjQ3OTk5OTk4OTI3MTE2Mzk0LDEuMTM5OTk5OTg1Njk0ODg1M10sIm1pbiI6Wy0xLjEyMDAwMDAwNDc2ODM3MTYsLTAuNDc5OTk5OTg5MjcxMTYzOTQsLTEuMTIwMDAwMDA0NzY4MzcxNl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjE1MiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjExLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6Mzk2LCJ0eXBlIjoiU0NBTEFSIn1dLCJhc3NldCI6eyJleHRyYXMiOnsic2N1bHRhX3VuaXQiOiJtIiwic2N1bHRhX3ZlcnNpb24iOiIwLjUuMSIsInNjdWx0YV95dXAiOnRydWV9LCJnZW5lcmF0b3IiOiJzY3VsdGEtY29yZSAwLjUuMSIsInZlcnNpb24iOiIyLjAifSwiYnVmZmVyVmlld3MiOlt7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NzY4LCJieXRlT2Zmc2V0IjowLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NzY4LCJieXRlT2Zmc2V0Ijo3NjgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjozNjAsImJ5dGVPZmZzZXQiOjE1MzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo4NDI0LCJieXRlT2Zmc2V0IjoxODk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6ODQyNCwiYnl0ZU9mZnNldCI6MTAzMjAsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo2NzgwLCJieXRlT2Zmc2V0IjoxODc0NCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjI4OCwiYnl0ZU9mZnNldCI6MjU1MjQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyODgsImJ5dGVPZmZzZXQiOjI1ODEyLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6NzIsImJ5dGVPZmZzZXQiOjI2MTAwLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTgyNCwiYnl0ZU9mZnNldCI6MjYxNzIsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxODI0LCJieXRlT2Zmc2V0IjoyNzk5NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjc5MiwiYnl0ZU9mZnNldCI6Mjk4MjAsInRhcmdldCI6MzQ5NjN9XSwiYnVmZmVycyI6W3siYnl0ZUxlbmd0aCI6MzA2MTJ9XSwibWVzaGVzIjpbeyJleHRyYXMiOnsic2N1bHRhX3N1cmZhY2VzIjpbeyJhIjpbMC4wLDEuMCwtMC4wXSwiayI6ImN5bCIsIm8iOlstMC44NjAwMDAwMDAwMDAwMDAxLDAuMCwwLjg2MDAwMDAwMDAwMDAwMDFdLCJyIjowLjIxOTk5OTk5OTk5OTk5OTk3LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDAuMCwxLjBdLCJvIjpbLTAuODYwMDAwMDAwMDAwMDAwMSwtMC40OSwxLjA4XSwieCI6WzAuMCwtMS4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6WzAuODYwMDAwMDAwMDAwMDAwMSwwLjAsMC44NjAwMDAwMDAwMDAwMDAxXSwiciI6MC4yMTk5OTk5OTk5OTk5OTk5NywieCI6WzEuMCwwLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzEuMCwwLjAsLTAuMF0sIm8iOlsxLjA4LC0wLjQ5LDAuODYwMDAwMDAwMDAwMDAwMV0sIngiOlswLjAsLTEuMCwtMC4wXX0seyJhIjpbMC4wLDEuMCwtMC4wXSwiayI6ImN5bCIsIm8iOlswLjg2MDAwMDAwMDAwMDAwMDEsMC4wLC0wLjg2MDAwMDAwMDAwMDAwMDFdLCJyIjowLjIxOTk5OTk5OTk5OTk5OTk3LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDAuMCwtMS4wXSwibyI6WzAuODYwMDAwMDAwMDAwMDAwMSwtMC40OSwtMS4wOF0sIngiOlswLjAsMS4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6Wy0wLjg2MDAwMDAwMDAwMDAwMDEsMC4wLC0wLjg2MDAwMDAwMDAwMDAwMDFdLCJyIjowLjIxOTk5OTk5OTk5OTk5OTk3LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTEuMCwwLjAsLTAuMF0sIm8iOlstMS4wOCwtMC40OSwtMC44NjAwMDAwMDAwMDAwMDAxXSwieCI6WzAuMCwxLjAsMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLC0xLjAsLTAuMF0sIm8iOlstMS4wOCwtMC40OSwtMC44NjAwMDAwMDAwMDAwMDAxXSwieCI6Wy0wLjAsMC4wLC0xLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlswLjAsMS4wLC0wLjBdLCJvIjpbLTEuMDgsMC40OSwwLjg2MDAwMDAwMDAwMDAwMDFdLCJ4IjpbMC4wLDAuMCwxLjBdfV19LCJuYW1lIjoiYm9keSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiTk9STUFMIjoxLCJQT1NJVElPTiI6MH0sImV4dHJhcyI6eyJxdWFkX3RyaXMiOltbMCwxNl1dLCJzY3VsdGFfdHJpX3N1cmZhY2VzIjpbWzYsMV0sWzIsMl0sWzYsM10sWzIsNF0sWzYsNV0sWzIsNl0sWzYsN10sWzIsOF0sWzE0LDldLFsxNCwxMF1dfSwiaW5kaWNlcyI6MiwibW9kZSI6NH1dfSx7ImV4dHJhcyI6eyJzY3VsdGFfc3VyZmFjZXMiOlt7ImsiOiJwbGFuZSIsIm4iOlstMS4wLC02LjEyMzIzMzk5NTczNjc2NmUtMTcsMC4wXSwibyI6WzEuMDUsLTEuNTMwODA4NDk4OTM0MTkxOGUtMTcsLTAuMF0sIngiOlswLjAsMC4wLC0xLjBdfSx7ImEiOlsxLjAsNi4xMjMyMzM5OTU3MzY3NjZlLTE3LC0wLjBdLCJrIjoiY3lsIiwibyI6WzEuMywwLjAsLTAuMF0sInIiOjAuMDgsIngiOls2LjEyMzIzMzk5NTczNjc2NmUtMTcsLTEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTEuMCwtMC4wLDAuMF0sIm8iOlsxLjUsLTAuMiwtMC4wXSwieCI6WzAuMCwxLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6Wy0wLjAsLTAuMCwxLjBdLCJvIjpbMS41NSwtMC4yLDAuMDddLCJ4IjpbMC4wLC0xLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwxLjAsLTAuMF0sIm8iOlsxLjU1LDAuMDc1MDAwMDAwMDAwMDAwMDEsLTAuMF0sIngiOlswLjAsMC4wLDEuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwwLjAsLTEuMF0sIm8iOlsxLjU1LC0wLjIsLTAuMDddLCJ4IjpbMC4wLDEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMS4wLDYuMTIzMjMzOTk1NzM2NzY2ZS0xNywtMC4wXSwibyI6WzEuNTUsMS41MzA4MDg0OTg5MzQxOTE4ZS0xNywtMC4wXSwieCI6WzAuMCwwLjAsMS4wXX0seyJhIjpbMC4wLDEuMCwtMC4wXSwiYyI6WzEuNjIsLTAuNDUsLTAuMF0sImsiOiJzcGhlcmUiLCJyIjowLjE0LCJ4IjpbMS4wLDAuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTAuMCwtMS4wLDAuMF0sIm8iOlsxLjU1LC0wLjQ3NSwtMC4wXSwieCI6WzAuMCwwLjAsLTEuMF19LHsiayI6InBsYW5lIiwibiI6WzEuMCwwLjAsLTAuMF0sIm8iOlsxLjYsLTAuMiwtMC4wXSwieCI6WzAuMCwtMS4wLC0wLjBdfV19LCJuYW1lIjoiY3JhbmsiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7Ik5PUk1BTCI6NCwiUE9TSVRJT04iOjN9LCJleHRyYXMiOnsic2N1bHRhX3RyaV9zdXJmYWNlcyI6W1sxLDFdLFsxLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsxLDJdLFsxLDFdLFszLDJdLFsxLDFdLFsxLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsxLDJdLFsxLDFdLFsyLDJdLFsxLDFdLFsxLDJdLFsxLDFdLFszLDJdLFsxLDFdLFszLDJdLFsyLDFdLFsxLDJdLFsxMywxXSxbMjksMl0sWzEsM10sWzEsNF0sWzEsMl0sWzQsM10sWzEsNV0sWzEsNF0sWzIsNV0sWzEsMl0sWzUsM10sWzEsNl0sWzEsNV0sWzEsNl0sWzIsMl0sWzgsN10sWzEsNV0sWzUsN10sWzEyLDJdLFs2OCw4XSxbMSwzXSxbMSw5XSxbMSw0XSxbMSwzXSxbMiw0XSxbMSwyXSxbMTksM10sWzEsOV0sWzEsOF0sWzMsM10sWzYsNl0sWzEsMl0sWzIsNl0sWzM5LDhdLFsxLDRdLFsyLDhdLFsxLDRdLFsxMCw4XSxbMSw0XSxbMjQsOF0sWzEsNF0sWzIyLDhdLFsxLDRdLFs0OCw4XSxbMSw0XSxbMSw1XSxbNCw4XSxbNSw2XSxbMTcsOF0sWzEsNF0sWzQyLDhdLFsxLDRdLFszMiw4XSxbMSw0XSxbMTcsOF0sWzEsNF0sWzQyLDhdLFs0LDEwXSxbNyw4XSxbMSwxMF0sWzIsOF0sWzEsMTBdLFsxLDhdLFsxLDEwXSxbMSw4XSxbMSwxMF0sWzIsOF0sWzEsMTBdLFsxLDhdLFsxLDEwXSxbMSw4XSxbMSwxMF0sWzEsOF0sWzEsMTBdLFsxLDhdLFsxLDEwXSxbMSw4XSxbMSwxMF0sWzIsOF0sWzEsMTBdLFsxLDhdLFsxLDEwXSxbMyw4XSxbMSwxMF0sWzIsOF0sWzEsMTBdLFsyLDhdLFsxLDEwXSxbNTI0LDhdXX0sImluZGljZXMiOjUsIm1vZGUiOjR9XX0seyJleHRyYXMiOnsic2N1bHRhX3N1cmZhY2VzIjpbeyJrIjoicGxhbmUiLCJuIjpbMC4wLDEuMCwtMC4wXSwibyI6WzAuMCwyLjQ1LC0xLjJdLCJ4IjpbMC4wLDAuMCwxLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlstMC4wLC0xLjAsMC4wXSwibyI6WzAuMCwwLjQ1LC0xLjJdLCJ4IjpbMC4wLDAuMCwtMS4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTAuMCwwLjAsMS4wXSwibyI6WzAuMCwxLjQ1LC0xLjExXSwieCI6WzAuMCwtMS4wLC0wLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlswLjAsMC4wLC0xLjBdLCJvIjpbMC4wLDEuNDUsLTEuMjldLCJ4IjpbMC4wLDEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTEuMCwwLjAsMC4wXSwibyI6Wy0xLjA4LDEuNDUsLTEuMl0sIngiOlswLjAsMS4wLC0wLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlsxLjAsMC4wLC0wLjBdLCJvIjpbMS4wOCwxLjQ1LC0xLjJdLCJ4IjpbMC4wLC0xLjAsLTAuMF19XX0sIm5hbWUiOiJsaWQiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7Ik5PUk1BTCI6NywiUE9TSVRJT04iOjZ9LCJleHRyYXMiOnsicXVhZF90cmlzIjpbWzAsNl1dLCJzY3VsdGFfdHJpX3N1cmZhY2VzIjpbWzIsMV0sWzIsMl0sWzIsM10sWzIsNF0sWzIsNV0sWzIsNl1dfSwiaW5kaWNlcyI6OCwibW9kZSI6NH1dfSx7ImV4dHJhcyI6eyJzY3VsdGFfc3VyZmFjZXMiOlt7ImsiOiJwbGFuZSIsIm4iOlstMS4wLDAuMCwtMC4wXSwibyI6Wy0xLjEyLC0wLjQ4LC0wLjg3MDAwMDAwMDAwMDAwMDFdLCJ4IjpbMC4wLDEuMCwwLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6Wy0wLjg3MDAwMDAwMDAwMDAwMDEsLTAuNDIsMC44NzAwMDAwMDAwMDAwMDAxXSwiciI6MC4yNDk5OTk5OTk5OTk5OTk5NywieCI6WzEuMCwwLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwtMS4wLC0wLjBdLCJvIjpbLTEuMTIsLTAuNDgsLTAuODcwMDAwMDAwMDAwMDAwMV0sIngiOlstMC4wLDAuMCwtMS4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDEuMCwtMC4wXSwibyI6Wy0xLjEyLC0wLjM2LDAuODcwMDAwMDAwMDAwMDAwMV0sIngiOlswLjAsMC4wLDEuMF19LHsiayI6InBsYW5lIiwibiI6Wy0xLjAsMC4wLC0wLjBdLCJvIjpbLTEuMTIsMC4zNiwtMC44NzAwMDAwMDAwMDAwMDAxXSwieCI6WzAuMCwxLjAsMC4wXX0seyJhIjpbMC4wLDEuMCwtMC4wXSwiayI6ImN5bCIsIm8iOlstMC44NzAwMDAwMDAwMDAwMDAxLDAuNDIsMC44NzAwMDAwMDAwMDAwMDAxXSwiciI6MC4yNDk5OTk5OTk5OTk5OTk5NywieCI6WzEuMCwwLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwtMS4wLC0wLjBdLCJvIjpbLTEuMTIsMC4zNiwtMC44NzAwMDAwMDAwMDAwMDAxXSwieCI6Wy0wLjAsMC4wLC0xLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlswLjAsMS4wLC0wLjBdLCJvIjpbLTEuMTIsMC40OCwwLjg3MDAwMDAwMDAwMDAwMDFdLCJ4IjpbMC4wLDAuMCwxLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6Wy0wLjg3MDAwMDAwMDAwMDAwMDEsLTAuNDIsLTAuODcwMDAwMDAwMDAwMDAwMV0sInIiOjAuMjQ5OTk5OTk5OTk5OTk5OTcsIngiOlsxLjAsMC4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6Wy0wLjg3MDAwMDAwMDAwMDAwMDEsMC40MiwtMC44NzAwMDAwMDAwMDAwMDAxXSwiciI6MC4yNDk5OTk5OTk5OTk5OTk5NywieCI6WzEuMCwwLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwwLjAsMS4wXSwibyI6Wy0wLjg3MDAwMDAwMDAwMDAwMDEsLTAuNDgsMS4xMl0sIngiOlswLjAsLTEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDAuMCwxLjBdLCJvIjpbLTAuODcwMDAwMDAwMDAwMDAwMSwwLjM2LDEuMTJdLCJ4IjpbMC4wLC0xLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwwLjAsLTEuMF0sIm8iOlswLjg3MDAwMDAwMDAwMDAwMDEsLTAuNDgsLTEuMTJdLCJ4IjpbMC4wLDEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbMC4wLDAuMCwtMS4wXSwibyI6WzAuODcwMDAwMDAwMDAwMDAwMSwwLjM2LC0xLjEyXSwieCI6WzAuMCwxLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6Wy0xLjAsLTAuMCwwLjBdLCJvIjpbLTAuMzUsMC4wLDEuMV0sIngiOlswLjAsMS4wLC0wLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlstMC4wLC0wLjAsMS4wXSwibyI6WzAuMCwwLjAsMS4xNF0sIngiOlswLjAsLTEuMCwtMC4wXX0seyJrIjoicGxhbmUiLCJuIjpbLTAuMCwtMS4wLDAuMF0sIm8iOlswLjAsLTAuMjEsMS4xXSwieCI6WzAuMCwwLjAsLTEuMF19LHsiayI6InBsYW5lIiwibiI6WzAuMCwxLjAsLTAuMF0sIm8iOlswLjAsMC4yMSwxLjFdLCJ4IjpbMC4wLDAuMCwxLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlswLjAsMC4wLC0xLjBdLCJvIjpbMC4wLDAuMCwxLjA2XSwieCI6WzAuMCwxLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzEuMCwwLjAsLTAuMF0sIm8iOlswLjM1LDAuMCwxLjFdLCJ4IjpbMC4wLC0xLjAsLTAuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbMC44NzAwMDAwMDAwMDAwMDAxLC0wLjQyLDAuODcwMDAwMDAwMDAwMDAwMV0sInIiOjAuMjQ5OTk5OTk5OTk5OTk5OTcsIngiOlsxLjAsMC4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6WzAuODcwMDAwMDAwMDAwMDAwMSwwLjQyLDAuODcwMDAwMDAwMDAwMDAwMV0sInIiOjAuMjQ5OTk5OTk5OTk5OTk5OTcsIngiOlsxLjAsMC4wLC0wLjBdfSx7ImEiOlswLjAsMS4wLC0wLjBdLCJrIjoiY3lsIiwibyI6WzAuODcwMDAwMDAwMDAwMDAwMSwtMC40MiwtMC44NzAwMDAwMDAwMDAwMDAxXSwiciI6MC4yNDk5OTk5OTk5OTk5OTk5NywieCI6WzEuMCwwLjAsLTAuMF19LHsiYSI6WzAuMCwxLjAsLTAuMF0sImsiOiJjeWwiLCJvIjpbMC44NzAwMDAwMDAwMDAwMDAxLDAuNDIsLTAuODcwMDAwMDAwMDAwMDAwMV0sInIiOjAuMjQ5OTk5OTk5OTk5OTk5OTcsIngiOlsxLjAsMC4wLC0wLjBdfSx7ImsiOiJwbGFuZSIsIm4iOlsxLjAsMC4wLC0wLjBdLCJvIjpbMS4xMiwtMC40OCwwLjg3MDAwMDAwMDAwMDAwMDFdLCJ4IjpbMC4wLC0xLjAsLTAuMF19LHsiayI6InBsYW5lIiwibiI6WzEuMCwwLjAsLTAuMF0sIm8iOlsxLjEyLDAuMzYsMC44NzAwMDAwMDAwMDAwMDAxXSwieCI6WzAuMCwtMS4wLC0wLjBdfV19LCJuYW1lIjoidHJpbSIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiTk9STUFMIjoxMCwiUE9TSVRJT04iOjl9LCJleHRyYXMiOnsic2N1bHRhX3RyaV9zdXJmYWNlcyI6W1sxLDFdLFsxLDJdLFsxLDNdLFsxLDJdLFsxMywzXSxbMSwxXSxbMSw0XSxbMSw1XSxbMSw2XSxbMSw3XSxbMSw2XSxbMTMsN10sWzEsNV0sWzEsOF0sWzEsOV0sWzEsNF0sWzEsOV0sWzEyLDRdLFsxLDEwXSxbMSw4XSxbMSwxMF0sWzEyLDhdLFsyLDJdLFsyLDZdLFsyLDldLFsyLDEwXSxbMiwyXSxbMiw2XSxbMiw5XSxbMiwxMF0sWzIsMTFdLFsyLDEyXSxbMiwxM10sWzIsMTRdLFsxLDE1XSxbMSwxNl0sWzEsMTddLFsxLDE2XSxbMSwxN10sWzEsMTVdLFsyLDE4XSxbMiwxOV0sWzIsMjBdLFsyLDIxXSxbMiwyMl0sWzIsMjNdLFsyLDI0XSxbMiwyMV0sWzIsMjJdLFsyLDIzXSxbMiwyNF0sWzIsMjFdLFsyLDIyXSxbMiwyM10sWzIsMjRdLFsyLDI1XSxbMiwyNl1dfSwiaW5kaWNlcyI6MTEsIm1vZGUiOjR9XX1dLCJub2RlcyI6W3siZXh0cmFzIjp7InNjdWx0YSI6eyJjb21wb25lbnRzIjoxLCJub25fbWFuaWZvbGRfZWRnZXMiOjAsInBpdm90Ijoib3JpZ2luIiwic2l6ZSI6WzIuMTYsMi4xNiwwLjk4XSwidHJpcyI6NjAsIndhdGVydGlnaHQiOnRydWV9fSwibWVzaCI6MCwibmFtZSI6ImJvZHkifSx7ImV4dHJhcyI6eyJzY3VsdGEiOnsiY29tcG9uZW50cyI6MSwibm9uX21hbmlmb2xkX2VkZ2VzIjowLCJwaXZvdCI6Im9yaWdpbiIsInNpemUiOlswLjcxMDAwMDAwMDAwMDAwMDIsMC4yOCwwLjY3MDAwMDAwMDAwMDAwMDJdLCJ0cmlzIjoxMTMwLCJ3YXRlcnRpZ2h0Ijp0cnVlfX0sIm1lc2giOjEsIm5hbWUiOiJjcmFuayJ9LHsiZXh0cmFzIjp7InNjdWx0YSI6eyJjb21wb25lbnRzIjoxLCJub25fbWFuaWZvbGRfZWRnZXMiOjAsInBpdm90Ijoib3JpZ2luIiwic2l6ZSI6WzIuMTYsMC4xODAwMDAwMDAwMDAwMDAxNiwyLjBdLCJ0cmlzIjoxMiwid2F0ZXJ0aWdodCI6dHJ1ZX19LCJtZXNoIjoyLCJuYW1lIjoibGlkIn0seyJleHRyYXMiOnsic2N1bHRhIjp7ImNvbXBvbmVudHMiOjEsIm5vbl9tYW5pZm9sZF9lZGdlcyI6MCwicGl2b3QiOiJvcmlnaW4iLCJzaXplIjpbMS43LDAuMDQwMDAwMDAwMDAwMDAwMDM2LDEuNV0sInRyaXMiOjEyLCJ3YXRlcnRpZ2h0Ijp0cnVlfX0sIm1lc2giOjIsIm5hbWUiOiJtaXJyb3IiLCJzY2FsZSI6WzAuNzg3MDM3MDE0OTYxMjQyNywwLjc1LDAuMjIyMjIyMjIzODc3OTA2OF0sInRyYW5zbGF0aW9uIjpbMC4wLDAuNDEyNDk5OTk0MDM5NTM1NSwtMC44MjMzMzMzMjMwMDE4NjE2XX0seyJleHRyYXMiOnsic2N1bHRhIjp7ImNvbXBvbmVudHMiOjMsIm5vbl9tYW5pZm9sZF9lZGdlcyI6MCwicGl2b3QiOiJvcmlnaW4iLCJzaXplIjpbMi4yNDAwMDAwMDAwMDAwMDA3LDIuMjYwMDAwMDAwMDAwMDAwNywwLjk2MDAwMDAwMDAwMDAwMDFdLCJ0cmlzIjoxMzIsIndhdGVydGlnaHQiOnRydWV9fSwibWVzaCI6MywibmFtZSI6InRyaW0ifV0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5vZGVzIjpbMCwxLDIsMyw0XX1dfSAglHcAAEJJTgBxPYq/SOH6vvYoXD+fd4a/SOH6vuxReD+fd4a/SOH6PuxReD9xPYq/SOH6PvYoXD/sUXi/SOH6vp93hj/sUXi/SOH6Pp93hj/2KFy/SOH6vnE9ij/2KFy/SOH6PnE9ij/2KFw/SOH6vnE9ij/2KFw/SOH6PnE9ij/sUXg/SOH6vp93hj/sUXg/SOH6Pp93hj+fd4Y/SOH6vuxReD+fd4Y/SOH6PuxReD9xPYo/SOH6vvYoXD9xPYo/SOH6PvYoXD9xPYo/SOH6vvYoXL9xPYo/SOH6PvYoXL+fd4Y/SOH6vuxReL+fd4Y/SOH6PuxReL/sUXg/SOH6vp93hr/sUXg/SOH6Pp93hr/2KFw/SOH6vnE9ir/2KFw/SOH6PnE9ir/2KFy/SOH6vnE9ir/2KFy/SOH6PnE9ir/sUXi/SOH6vp93hr/sUXi/SOH6Pp93hr+fd4a/SOH6vuxReL+fd4a/SOH6PuxReL9xPYq/SOH6vvYoXL9xPYq/SOH6PvYoXL9xPYq/SOH6vvYoXD9xPYq/SOH6vvYoXL+fd4a/SOH6vuxReL/sUXi/SOH6vp93hr/2KFy/SOH6vnE9ir/2KFw/SOH6vnE9ir/sUXg/SOH6vp93hr+fd4Y/SOH6vuxReL9xPYo/SOH6vvYoXL9xPYo/SOH6vvYoXD+fd4Y/SOH6vuxReD/sUXg/SOH6vp93hj/2KFw/SOH6vnE9ij/2KFy/SOH6vnE9ij/sUXi/SOH6vp93hj+fd4a/SOH6vuxReD9xPYq/SOH6PvYoXL9xPYq/SOH6PvYoXD+fd4a/SOH6PuxReD/sUXi/SOH6Pp93hj/2KFy/SOH6PnE9ij/2KFw/SOH6PnE9ij/sUXg/SOH6Pp93hj+fd4Y/SOH6PuxReD9xPYo/SOH6PvYoXD9xPYo/SOH6PvYoXL+fd4Y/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mgCVAJoAmQCUAJcAmwCUAJwAmACUAJsAnACWAJ0AlwCWAJkAngCWAJ4AnQCXAJ8AmwCXAJ0AnwCYAKAAmgCYAJwAoQCYAKEAoACZAJoAogCZAKMAngCiAKQAmQCbAKUAnACbAJ8ApgCbAKcApQCbAKYApwCdAJ4AqACdAKkAnwCqAKsAqACdAKsAqQCrAJ0AqACgAKwAmgCaAK0AogCaAK4ArwCaAK8ArQCcALAAoQCcAKUAsACeAKMAsQCyALMAngCeALEAsgCfALQApgC1ALYAqQC2AJ8AqQCfALcAtACfALgAtwCfALYAuACgAKEAuQCsAK4AmgCgALoArACgALkAuwCgALsAugCkAKMAmQCiAK0AvACiALwApAChAL0AuQChALAAvgChAL4AvQCjAKQAvwCjAL8AsQClAKcAwAClAMEAsAClAMAAwQCzAKgAngCoALMAqgCmALQAwgCmAMMApwCmAMIAwwCpAKsAtQDEAK4ArADFAMYAxwDIAMkAygDLALwAzAARAM0AzgDOAM8AEQARANAACwDRAKQAywC8AK0AzADSAL8A0QCkALwAywC/AKQA0QDSANMAvwDUANUAsgDTALEAvwDTANQAsQDUALIAsQCzALIA1gCyANUA1gDWANcAswDXAKoAswDXANgAqgDYANkAqgDZANoAqwDZAKsAqgDaALUAqwDbANwA3QC0AN4AwgDaAN8AtQC1AN8AtgC0ALcA4ADhAOIA4wBaAOQA5QBaAOYA5ABaAOcA5gBaAOgA5wBaAOkA6ABaAFkA6gDqAOsAWgBaAOwA6QCtAO0A7gCtAK8A7QC3AMIA3gC3ALgAwgC2AO8A8AC2APAAuAC5APEAuwC5AL0A8QCnAMMAwACuALoArwCsALoA8gCuAPIAugCvALoA8wCvAPMA7QCwAPQAvgCwAMEA9AC4APUAwgC4APAA9QC6ALsA9gC6APcA8wC6APYA9wD4APkA7QDtAPoA+ADtAPMA+wDtAPsA+gC+APwAvQC+APQA/QC+AP0A/ADBAMAA/gDBAP8A9ADBAP4A/wDCAAABwwDCAPUAAQHCAAEBAAHvAAIB8ADwAAMBBAHwAAUB9QDwAAQBBQH5AO4A7QDPAAYBEQACAQMB8AD5APgABwEGAQgBEQC7APEA9gD4APoABwECAQkBAwHDAAoBwADDAAABCgEDAQkBBAG9AAsB8QC9APwACwHAAAoBDAHAAAwB/gAIAQ0BEQDzAPcADgHzAA8B+wDzAA4BEAHzABABDwH0ABEB/QD0AP8AEgH0ABMBEQH0ABIBEwH1ABQBAQH1AAUBFQH1ABYBFAH1ABUBFgH3APYADgH7AA8B+gD9ABEB/AD/AP4AEgEBARQBAAEFAQQBFQHxABcB9gDxAAsBFwEKAQABGAEKARkBDAEKARgBGQEHAfoAGgENARsBEQD6ABwBGgEdAQQBHgEEAQkBHgEeAR8BHQH2ABcBIAH2ACABDgH6ACEBHAH6AA8BIQH8ACIBCwH8ABEBIgH+AAwBIwH+ACMBEgEAASQBGAEAARQBJAEEAR0BJQEEASUBFQEcASYBGgEcASEBJwEcAScBJgEXAQsBKAEXASkBIAEXASgBKQEbASoBEQALASIBKwELASsBKAEMASwBIwEMARkBLAEYASQBLQEYAS0BGQEdAS4BJQEdAR8BLgEQAQ4BLwEQATABDwEQAS8BMQEQATEBMAETATIBEQETARIBMwETATQBMgETATMBNAEWATUBFAEWARUBNgEWATcBNQEWATYBNwEOASABLwEPATABIQERATIBIgESASMBMwEUATUBJAEVASUBNgEgASkBOAEgATkBLwEgATgBOQEhAToBJwEhATABOwEhATsBOgEiATwBKwEiATIBPQEiAT0BPAEjASwBPgEjAT8BMwEjAT4BPwEkAUABLQEkATUBQQEkAUEBQAElAS4BQgElAUMBNgElAUIBQwEoAUQBKQEoASsBRQEoAUUBRAEmAScBRgHQAHAAaABvAHEAfQAZAUcBLAEZAS0BSAEZAUgBRwEfAUkBLgHqAHwAfgDrAOwAWgDqAEoB6wDqAEsBSgHqAH4ASwEnAUwBRgEnAToBTAEpAUQBTQEpAU0BOAErAU4BRQErATwBTgEsAUcBTwEsAU8BPgEtAUABSAEuAUkBQgFEAUUBUAFEAVABUQFEAVEBTQFGAVIBJgFSAUYBTAFTAVQBTAFUAVIBTAEqAdAAEQBFAVUBUAFFAU4BVQFHAUgBVgFHAVYBTwFIAUABVwFIAVgBVgFIAVcBWAFJAR8BWQFJAVoBQgFJAVkBWgExAS8BWwExAVwBMAExAVsBXQExAV0BXAE0AV4BMgE0ATMBXwE0AWABXgE0AV8BYAE3AWEBNQE3ATYBYgE3AWMBYQE3AWIBYwEvATkBWwEwAVwBOwEyAWQBPQEyAV4BZAEzAT8BZQEzAWUBXwE1AWYBQQE1AWEBZgE2AUMBZwE2AWcBYgE5ATgBaAE5AWkBWwE5AWgBaQE7AWoBOgE7AVwBawE7AWsBagE9AWQBPAE/AT4BZQFBAWYBQAFDAUIBZwEqAWwB0AA6AWoBTAE4AU0BaAE8AW0BTgE8AWQBbgE8AW4BbQE+AU8BbwE+AXABZQE+AW8BcAFAAXEBVwFAAWYBcQFCAVoBcgFCAXIBZwFQAXMBUQFQAVUBcwFWAXQBTwFWAVgBdQFWAXUBdAFNAVEBdgFNAXYBaAFMAXcBUwFMAWoBdwFOAW0BVQFPAXQBbwFXAXgBWAFXAXEBeQFXAXkBeAFZAXoBWgFaAXsBfAFaAX0BcgFaAXwBfQF6AXsBWgFUAVMBfgFsAX8B0AB6AYABewFRAXMBgQFRAYIBdgFRAYEBggFTAYMBfgFTAYQBgwFTAXcBhAFVAYUBcwFVAW0BhgFVAYYBhQFYAYcBdQFYAXgBhwF0AXUBiAF0AYkBbwF0AYgBiQF7AYABigF7AYoBfAF/AXAA0ABdAVsBiwFdAYsBXAFgAYwBXgFgAV8BjAFjAY0BYQFjAWIBjQFbAWkBjgFbAY8BiwFbAY4BjwFcAZABawFcAYsBkQFcAZEBkAFeAYwBZAFfAWUBjAFhAZIBZgFhAY0BkgFiAWcBkwFiAZMBjQFpAWgBlAFpAZQBjgFrAZUBagFrAZABlQFkAYwBbgFlAXABjAFmAZYBcQFmAZIBlgFnAXIBlwFnAZcBkwFqAZUBdwFoAXYBlAFuAYwBbQFwAW8BjAFxAZgBeQFxAZkBmAFxAZYBmQFyAX0BmgFyAZoBmwFyAZsBlwFzAZwBgQFzAYUBnAF1AZ0BiAF1AYcBnQGeAZ8BoAGeAaABoQGeAaEBogGiAaMBngGDAaQBpQGDAYQBpAGlAaQBpgGkAacBpgGmAacBqAGmAagBqQGoAaoBqQGjAasBngGpAaoBrAGqAa0BrAGrAa4BngGsAa0BrwGuAbABngGvAa0BsQGwAbIBngGxAbMBtAGxAa0BswGyAbUBngG0AbMBtgG1AbcBngG2AbMBuAG1AbkBtwG4AbMBugG5AbsBtwG6AbMBvAG7Ab0BtwG8AbMBvgG9Ab8BtwG+AcABwQG+AbMBwAG/AcIBtwHBAcABwwHCAcQBtwHDAcUBxgHDAcABxQHGAcUBxwHEAcgBtwHGAccByQHJAccBygHIAcsBtwHJAcwBzQHJAcoBzAHLAc4BtwHNAcwBigHMAXwBigF2AYIBzwF2Ac8BlAF3AdABhAF3AZUB0QF3AdEB0AGtAaoBswFtAYwBhgFvAYkBjAHAAbMBxQF5AZgBeAF9AXwBmgGCAYEB0gGCAdMBzwGCAdIB0wGEAdQBpAGEAdAB1AGqAagBswGGAYwBhQGJAYgBjAHFAbMBxwF8AcwB1QF8AdUB1gF8AdYBmgF4AdcBhwF4AdgB1wF4AZgB2AGBAZwB0gGkAdQBpwGoAacBswGFAYwBnAGIAZ0BjAHHAbMBygGHAdcBnQHMAcoB1QGnAdQB2QGnAdkBswGcAdoB0gGcAYwB2gGdAdsBjAGdAdcB2wHKAbMB3AHKAdwB1QGLAY8B3QGLAd4BkQGLAd0B3wGLAd8B3gGPAY4B4AGPAeAB3QGRAeEBkAGRAd4B4QGOAZQB4gGOAeIB4AGQAeMBlQGQAeEB4wGVAeMB0QGUAc8B4gHPAdMB5AHPAeQB5QHPAeUB4gHRAeYB0AHRAecB5gHRAeMB5wHTAdIB5AHQAeYB1AHSAdoB6AHSAegB6QHSAekB5AHUAeoB2QHUAesB6gHUAeYB6wHZAeoBswHaAYwB6AGMAdsB7AGMAe0B6AGMAewB7gGMAe8B7QGMAe4B8AGMAfEB7wGMAfAB8gGMAfMB8QGMAfIB9AGMAfUB8wGMAfQB9gGMAfcB9QGMAfYB+AGMAfkB9wGMAfgB+QGzAfoB3AGzAeoB+wGzAfwB+gGzAfsB/QGzAf4B/AGzAf0B/wGzAQAC/gGzAf8BAQKzAQICAAKzAQECAwKzAQQCAgKzAQMCBQKzAQYCBAKzAQUCBwKzAQcCBgLbAdcB7AHcAfoB1QHXAdgBCALXAQkC7AHXAQgCCQLVAQoC1gHVAfoBCwLVAQsCCgLWAQoCmgHYAZgBCAKYAZkBDAKYAQ0CCAKYAQwCDQKaAQ4CmwGaAQoCDwKaAQ8CDgKZAZYBDAKbAQ4ClwGWAZIBEAKWARACDAKXARECkwGXAQ4CEQKSAY0BEgKSARICEAKTARMCjQGTARECEwKNARQCEgKNARMCFALqAesBFQLqARUC+wHoARYC6QHoAe0BFgLsARcC7gHsAQkCFwL6AfwBGAL6ARgCCwLpARkC5AHpARYCGQLrAeYBGgLrARoCFQL7ARsC/QH7ARUCGwLtAe8BHALtARwCFgLuAR0C8AHuARcCHQL8Af4BHgL8AR4CGAIJAggCHwIJAh8CFwILAiACCgILAhgCIALkARkC5QHmAecBGgL9ASEC/wH9ARsCIQLvAfEBIgLvASICHALwAR0C8gH+AQACHgIKAiACDwIIAg0CHwLlASMC4gHlARkCJALlASQCIwLnAeMBJQLnASYCGgLnASUCJgL/ASECAQLxAfMBIgLyAScC9AHyAR0CKALyASgCJwIAAgICKQIAAikCHgINAgwCKgINAisCHwINAioCKwIPAiwCDgIPAiACLQIPAi0CLAIWAhwCLgIWAi4CGQIVAi8CGwIVAhoCLwIXAjACHQIXAh8CMAIYAjECIAIYAh4CMQLjAeEBJQLiASMC4AHzAfUBMgLzATICIgL0AScC9gEMAhACKgIOAiwCEQIBAjMCAwIBAiECNAIBAjQCMwICAgQCNQICAjYCKQICAjUCNgLgATcC3QHgASMCOALgATgCNwLhAd4BOQLhAToCJQLhATkCOgIDAjsCBQIDAjMCOwL1AfcBPAL1AT0CMgL1ATwCPQL2AT4C+AH2AScCPwL2AT8CPgIEAgYCQAIEAkACNQIQAhICQQIQAkICKgIQAkECQgIRAkMCEwIRAiwCRAIRAkQCQwLdAUUC3wHdATcCRQLeAd8BRQLeAUUCOQIFAkYCBwIFAjsCRgL3AfkBRwL3AUcCPAL4AUcC+QH4AT4CRwIGAgcCRgIGAkYCQAISAhQCSAISAkgCQQITAkgCFAITAkMCSAIcAiICLgIbAi8CIQIgAjECLQIZAkkCJAIZAi4CSQIaAiYCSgIaAkoCLwIdAksCKAIdAjACSwIeAikCTAIeAkwCMQIfAisCTQIfAk0CMAIiAk4CLgIiAjICTgIhAi8CTwIhAk8CNAIkAlACIwIkAkkCUAImAiUCUQImAlECSgIoAlICJwIoAksCUgIpAjYCUwIpAlMCTAIrAioCVAIrAlQCTQItAjECVQItAlYCLAItAlUCVgIuAk4CSQIvAkoCTwIxAkwCVQIwAk0CSwIlAjoCVwIlAlcCUQIjAlgCOAIjAlACWAIyAj0CWQIyAloCTgIyAlkCWgI0AlsCMwI0Ak8CXAI0AlwCWwInAl0CPwInAlICXQI2AjUCXgI2Al4CUwIqAkICXwIqAl8CVAIsAmACRAIsAlYCYAI4AmECNwI4AlgCYQI6AjkCYgI6AmICVwI9AjwCWQIzAlsCOwI/Al0CPgI1AkACXgJCAkECXwJEAmACQwI3AmECRQI5AkUCYgI8AkcCYwI8AmQCWQI8AmMCZAI7AmUCRgI7AlsCZgI7AmYCZQI+AmMCRwI+Al0CZwI+AmcCYwJAAkYCZQJAAmgCXgJAAmUCaAJBAkgCaQJBAmoCXwJBAmkCagJDAmkCSAJDAmACawJDAmsCaQJFAmECbAJFAmwCYgJJAk4CbQJJAm0CUAJKAm4CTwJKAlECbgJOAloCbQJPAm4CXAJMAm8CVQJMAlMCbwJLAk0CcAJLAnACUgJNAlQCcAJVAm8CVgJQAm0CcQJQAnECWAJRAnICbgJRAlcCcgJaAnMCbQJaAlkCcwJcAm4CdAJcAnQCWwJTAnUCbwJTAl4CdQJSAnACdgJSAnYCXQJUAncCcAJUAl8CdwJWAm8CeAJWAngCYAJtAnkCcQJtAnMCeQJuAnICegJuAnoCdAJwAnsCdgJwAncCewJvAnUCfAJvAnwCeAJYAn0CYQJYAnECfgJYAn4CfQJXAmICfwJXAoACcgJXAn8CgAJZAmQCgQJZAoECcwJbAoICZgJbAnQCggJeAmgCgwJeAoMCdQJdAoQCZwJdAnYChAJfAmoChQJfAoUCdwJgAoYCawJgAngChgJhAn0CbAJiAmwCfwJkAmMChwJkAogCgQJkAocCiAJmAokCZQJmAoICigJmAooCiQJoAmUCiQJoAosCgwJoAokCiwJnAocCYwJnAoQCjAJnAowChwJqAmkCjQJqAo4ChQJqAo0CjgJrAo0CaQJrAoYCjwJrAo8CjQJsAn0CkAJsApACfwJyAoACkQJyApECegJxApICfgJxAnkCkgJzAoECkwJzApMCeQJ0ApQCggJ0AnoClAJ2ApUChAJ2AnsClQJ1AoMClgJ1ApYCfAJ3AoUClwJ3ApcCewJ4ApgChgJ4AnwCmAJ+ApkCfQJ+ApICmQKAAn8CmgKAApoCkQKBAogCmwKBApsCkwKCApwCigKCApQCnAKEAp0CjAKEApUCnQKDAosCngKDAp4ClgKFAo4CnwKFAp8ClwKGAqACjwKGApgCoAJ6ApEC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7FG4vlK4fr9SuH6/7FG4vqQSi7+kEou/7FG4vlK4fr9SuF6/7FG4vilcjz9SuF6/7FG4vilcj79SuF4/7FG4vilcjz9SuF4/7FG4vilcj79SuH4/7FG4vqQSiz9SuH4/7FG4vqQSi7+kEos/7FG4vlK4fj+kEos/7FG4vlK4fr8pXI8/7FG4vlK4Xj8pXI8/7FG4vlK4Xr+kEou/7FG4PlK4fr9SuH6/j8L1PqQSiz+kEou/j8L1PlK4fr9SuH6/j8L1PqQSi7+kEou/j8L1PlK4fr9SuF6/j8L1Pilcjz9SuF6/j8L1Pilcj79SuF4/j8L1Pilcjz9SuF4/j8L1Pilcj79SuH4/j8L1PqQSiz9SuH4/j8L1PqQSi7+kEos/j8L1PlK4fj+kEos/j8L1PlK4fr8pXI8/j8L1PlK4Xj8pXI8/j8L1PlK4Xr9SuH6/7FG4vqQSiz9SuH6/j8L1vqQSiz9SuH6/j8L1PqQSiz9SuH6/7FG4PqQSiz9SuH6/j8L1vqQSi79SuH6/7FG4vqQSi79SuH6/7FG4PqQSi79SuH6/j8L1PqQSi79SuF6/7FG4vilcjz9SuF6/j8L1vilcjz9SuF6/j8L1Pilcjz9SuF6/7FG4Pilcjz9SuF6/j8L1vilcj79SuF6/7FG4vilcj79SuF6/7FG4Pilcj79SuF6/j8L1Pilcj79SuF4/7FG4vilcjz9SuF4/j8L1vilcjz9SuF4/j8L1Pilcjz9SuF4/7FG4Pilcjz9SuF4/j8L1vilcj79SuF4/7FG4vilcj79SuF4/7FG4Pilcj79SuF4/j8L1Pilcj78zM7O+PQpXvoXrkT8zM7O+PQpXPoXrkT8zM7O+PQpXvhSuhz8zM7O+PQpXvoXrkT8zM7M+PQpXPoXrkT8zM7O+PQpXPoXrkT8zM7O+PQpXvoXrkT8zM7O+PQpXvhSuhz8zM7M+PQpXvhSuhz8zM7M+PQpXvoXrkT8zM7M+PQpXvoXrkT8zM7O+PQpXPhSuhz8zM7O+PQpXPoXrkT8zM7M+PQpXPhSuhz8zM7O+PQpXPhSuhz8zM7M+PQpXPoXrkT8zM7O+PQpXvhSuhz8zM7O+PQpXPhSuhz8zM7M+PQpXvhSuhz8zM7M+PQpXPhSuhz8zM7M+PQpXvoXrkT8zM7M+PQpXPhSuhz8zM7M+PQpXPoXrkT8zM7M+PQpXvhSuhz9SuH4/7FG4vqQSiz9SuH4/j8L1vqQSiz9SuH4/j8L1PqQSiz9SuH4/7FG4PqQSiz9SuH4/j8L1vqQSi79SuH4/7FG4vqQSi79SuH4/7FG4PqQSi79SuH4/j8L1PqQSi7+kEos/7FG4vlK4fj+kEos/j8L1vlK4fj+kEos/j8L1PlK4fj+kEos/7FG4PlK4fj+kEos/j8L1vlK4fr+kEos/7FG4vlK4fr+kEos/7FG4PlK4fr+kEos/j8L1PlK4fr8pXI8/7FG4vlK4Xj8pXI8/j8L1vlK4Xj8pXI8/j8L1PlK4Xj8pXI8/7FG4PlK4Xj8pXI8/j8L1vlK4Xr8pXI8/7FG4vlK4Xr8pXI8/7FG4PlK4Xr8pXI8/j8L1PlK4Xr9v9X+/AAAAAM8Ykzxv9X+/AAAAAM8Ykzxv9X+/AAAAAM8Yk7zXs12/AAAAAAAAAD8AAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIDXs12/AAAAAAAAAD8AAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIBv9X+/AAAAAM8Yk7wAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIBv9X+/AAAAAM8Ykzxv9X+/AAAAAM8Ykzxv9X+/AAAAAM8Yk7zXs12/AAAAAAAAAD8AAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIDXs12/AAAAAAAAAD8AAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIBv9X+/AAAAAM8Yk7wAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIDXs12/AAAAAAAAAL8AAAAAAACAPwAAAIDXs12/AAAAAAAAAL8AAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIDXs12/AAAAAAAAAL8AAAAAAACAPwAAAIDXs12/AAAAAAAAAL8AAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAC/AAAAANezXT8AAAC/AAAAANezXT8AAAC/AAAAANezXT8AAAC/AAAAANezXT8AAAC/AAAAANezXb8AAAC/AAAAANezXb8AAAC/AAAAANezXb8AAAC/AAAAANezXb/PGJO8AAAAAG/1fz/PGJO8AAAAAG/1fz/PGJO8AAAAAG/1fz/PGJO8AAAAAG/1fz/PGJO8AAAAAG/1f7/PGJO8AAAAAG/1f7/PGJO8AAAAAG/1f7/PGJO8AAAAAG/1f7/PGJM8AAAAAG/1fz/PGJM8AAAAAG/1fz/PGJM8AAAAAG/1fz/PGJM8AAAAAG/1fz/PGJM8AAAAAG/1f7/PGJM8AAAAAG/1f7/PGJM8AAAAAG/1f7/PGJM8AAAAAG/1f78AAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAAAAAAAAgD8AAAAAAACAvwAAAIAAAIC/AAAAAAAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAAA/AAAAANezXT8AAAA/AAAAANezXT8AAAA/AAAAANezXT8AAAA/AAAAANezXT8AAAA/AAAAANezXb8AAAA/AAAAANezXb8AAAA/AAAAANezXb8AAAA/AAAAANezXb/Xs10/AAAAAAAAAD/Xs10/AAAAAAAAAD/Xs10/AAAAAAAAAD/Xs10/AAAAAAAAAD/Xs10/AAAAAAAAAL/Xs10/AAAAAAAAAL/Xs10/AAAAAAAAAL/Xs10/AAAAAAAAAL9v9X8/AAAAAM8Ykzxv9X8/AAAAAM8Ykzxv9X8/AAAAAM8Ykzxv9X8/AAAAAM8Ykzxv9X8/AAAAAM8Yk7xv9X8/AAAAAM8Yk7xv9X8/AAAAAM8Yk7xv9X8/AAAAAM8Yk7wAAAEAAgAAAAMAAQAEAAUABgAAAAcAAwAEAAgACQAEAAYACgAEAAsACAAEAAoADAAEAA0ACwAEAAwADgAEAA8ADQAEAA4AEAAEABEADwAEABAAEgAEABMAEQAEABIAFAAEABQAEwABABUAAgAWABcAGAAZABoAGwAZABwAGgAdAB4AHwAZACAAHAAdACEAIgAdAB8AIwAdACQAIQAdACMAJQAdACYAJAAdACUAJwAdACgAJgAdACcAKQAdACoAKAAdACkAKwAdACwAKgAdACsALQAdAC0ALAAaAC4AGwAvADAAMQACABUAMgAYABcAMwAVADQAMgAYADUANgAYADMANwAYADgANQAYADcAOQAYADoAOAAYADkAOwAYADwAOgAYADsAPQAYAD4APAAYAD0APwAYAEAAPgAYAD8AQAAbAC4AQQAxADAAQgAuAEMAQQAxAEQARQAxAEIARgAxAEcARAAxAEYASAAxAEkARwAxAEgASgAxAEsASQAxAEoATAAxAE0ASwAxAEwATgAxAE8ATQAxAE4ATwAHAFAAAwAHAFEAUAAgAFIAHAAgAFMAUgAyADQAVAA0AFUAVABBAEMAVgBDAFcAVgBRAFgAUABRAFkAWABTAFoAUgBTAFsAWgBUAFUAXABVAF0AXABWAFcAXgBXAF8AXgBZAGAAWABZAGEAYABbAGIAWgBbAGMAYgBcAF0AZABdAGUAZABeAF8AZgBfAGcAZgBoAGkAagBrAGwAbQBuAG8AcABrAHEAbABuAHAAcgBpAHMAagB0AHUAdgB0AHcAdQB4AHkAegB5AHsAegB8AH0AfgB8AH8AfQBhAIAAYABhAIEAgABjAIIAYgBjAIMAggBkAGUAhABlAIUAhABmAGcAhgBnAIcAhgCBAIgAgACBAIkAiACDAIoAggCDAIsAigCEAIUAjACFAI0AjACGAIcAjgCHAI8AjgCJAJAAiACJAJEAkACLAJIAigCLAJMAkgCMAI0AlACNAJUAlACOAI8AlgCPAJcAlgCRAJUAkACRAJQAlQCTAJcAkgCTAJYAlwA=");var ql=class extends ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yn;e.deleteAttribute("uv");let t=new Tt({side:Vt}),n=new Tt,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qi(e,n,6),o=new St;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new rt(e,or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new rt(e,or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new rt(e,or(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new rt(e,or(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new rt(e,or(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new rt(e,or(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function or(i){return new ia({color:0,emissive:16777215,emissiveIntensity:i})}var On=(i=0,e=0,t=0)=>new P(i,e,t),Zt=new kl({antialias:!0,powerPreference:"high-performance"});Zt.setPixelRatio(Math.min(devicePixelRatio,1.75));Zt.toneMapping=fa;Zt.toneMappingExposure=1.05;Zt.shadowMap.enabled=!0;Zt.shadowMap.type=Ko;document.body.prepend(Zt.domElement);var nn=new ji;nn.background=new De("#5b4436");nn.fog=new Nr("#5b4436",38,95);nn.environment=new ir(Zt).fromScene(new ql,.04).texture;nn.environmentIntensity=.35;var ur=new Ft(48,1,.1,200),mp=()=>{Zt.setSize(innerWidth,innerHeight),ur.aspect=innerWidth/innerHeight,ur.updateProjectionMatrix()};addEventListener("resize",mp);mp();nn.add(new oa("#cfe0ff","#6b4a30",.8));var oi=new as("#ffe2b8",2.4);oi.castShadow=!0;oi.shadow.mapSize.set(2048,2048);oi.shadow.bias=-4e-4;oi.shadow.normalBias=.03;oi.shadow.radius=3;Object.assign(oi.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:70});nn.add(oi,oi.target);var op=3,wi=()=>(op=op*16807%2147483647)/2147483647;function Jl(i,e,t=1){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new Gr(n);return s.colorSpace=Rt,s.wrapS=s.wrapT=Vn,s.repeat.set(t,t),s.anisotropy=8,s}var _h=Jl(256,(i,e)=>{i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let t=0;t<5e3;t++){let n=60+wi()*140|0;i.fillStyle=`rgba(${n},${n},${n},.5)`,i.beginPath(),i.arc(wi()*e,wi()*e,1+wi()*3,0,7),i.fill()}},2);_h.colorSpace=Un;var vh=(i,e,t)=>Jl(512,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s);for(let r=0;r<170;r++){let a=wi()*s;n.strokeStyle=e,n.globalAlpha=.08+wi()*.22,n.lineWidth=1+wi()*4,n.beginPath(),n.moveTo(0,a),n.bezierCurveTo(s*.3,a+wi()*16-8,s*.7,a+wi()*16-8,s,a),n.stroke()}n.globalAlpha=.5,n.fillStyle=e;for(let r=0;r<4;r++)n.fillRect(0,r*s/4,s,2)},t),pt=(i,e={})=>new Tt({color:i,roughness:.82,bumpMap:_h,bumpScale:.8,...e}),Da=i=>new Tt({color:i,roughness:.28,metalness:.85}),Ql=[],at=(i,e,t,n,s=nn)=>(i.position.set(e,t,n),i.castShadow=i.receiveShadow=!0,s.add(i),i),Bn=(i,e,t,n,s,r,a={})=>{let o={min:On(i-n/2,e-s/2,t-r/2),max:On(i+n/2,e+s/2,t+r/2),...a};return Ql.push(o),o},tn=(i,e,t,n,s=.12)=>new rt(new Ia(i,e,t,3,Math.min(s,i/2.1,e/2.1,t/2.1)),n),Ei=(i,e,t,n=32,s=i)=>new rt(new Ws(s,i,e,n),t),ec=(i,e)=>new rt(new ns(i,24,18),e),Na=(i,e,t,n,s,r,a,o)=>(at(tn(n,s,r,a,o),i,e,t),Bn(i,e,t,n,s,r)),gp=(i,e,t)=>new Vl().parse(i.slice().buffer,"",n=>{for(let s of n.scene.children.slice())s.material=t(s.name),s.castShadow=s.receiveShadow=!0,e.add(s)});Na(10,-.6,0,48,1.2,24,new Tt({map:vh("#a8713f","#4a2a12",2),roughness:.55}),.3);for(let[i,e]of[[-12,-10],[-12,10],[32,-10],[32,10]])at(tn(2,17,2,pt("#5a3518"),.4),i,-9.6,e);at(new rt(new xi(160,80),pt("#8a6650")),10,10,-12.6).castShadow=!1;at(new rt(new xi(160,100),new Tt({map:vh("#6a4a34","#2a170a",8)})),10,-18,8).rotation.x=-Math.PI/2;at(tn(9,9,.3,pt("#d8b25a"),.1),-2,9,-12.3);at(new rt(new xi(8,8),new rn({color:"#bfe3ff"})),-2,9,-12.1).castShadow=!1;for(let[i,e]of[[.3,8],[8,.3]])at(tn(i,e,.2,pt("#d8b25a"),.05),-2,9,-12);at(tn(9,.03,7,pt("#2f6f5a"),.01),-7,.015,3);for(let[i,e,t]of[[9,6,.3],[11,7,-.2],[25,5,.5]])at(tn(4,.03,5.4,pt("#f1ead8"),.01),i,.02+t*.01,e).rotation.y=t;function dr(i,e,t,n,s,r,a){return at(tn(n,s*.22,r,pt(a),.06),i,e+s*.39,t),at(tn(n,s*.22,r,pt(a),.06),i,e-s*.39,t),at(tn(n-.25,s*.6,r-.25,pt("#f3e9d2"),.03),i+.06,e,t),at(tn(.2,s,r,pt(a),.08),i-n/2+.1,e,t),Bn(i,e,t,n,s,r)}dr(-1,.45,-2,4.2,.9,5,"#a23b3b");dr(2.6,.45,-2,3.2,.9,4.6,"#2f5f8f");dr(2.7,1.35,-2,2.9,.9,4.2,"#d08a2c");dr(5.6,.45,-2,3,.9,4.4,"#57803a");dr(5.5,1.35,-2,2.8,.9,4,"#6c4a8c");dr(5.6,2.25,-2,2.9,.9,4.2,"#2c7c7c");var my=Jl(512,(i,e)=>{i.fillStyle="#e8c464",i.fillRect(0,0,e,e),i.fillStyle="#4a3510";for(let t=0;t<=40;t++)i.fillRect(t*e/40,0,2,t%5?70:140);i.font="bold 46px sans-serif";for(let t=1;t<8;t++)i.fillText(t*5,t*e/8-24,210)});Na(10.1,2.58,-2,6.4,.24,1.3,new Tt({map:my,roughness:.4}),.05);function tc(i,e,t,n,s,r){let a=Jl(256,(o,l)=>{o.fillStyle=s,o.fillRect(0,0,l,l),o.strokeStyle="#f7efd9",o.lineWidth=16,o.strokeRect(24,24,l-48,l-48),o.fillStyle="#f7efd9",o.font="bold 150px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(r,l/2,l/2+8)});return Na(i,e,t,n,n,n,new Tt({map:a,roughness:.7,bumpMap:_h,bumpScale:.5}),.18)}tc(14.2,.9,-2,1.8,"#c24a3a","M");tc(14.2,1.8+.45,-2,.9,"#3a7ac2","A");tc(16,.9,-2,1.8,"#3a9a5a","S");tc(12.6,.45,2.5,.9,"#c2913a","A");var hr={x:19.5,z:-1};at(tn(2.2,.5,1.5,pt("#e8737f"),.15),hr.x,.25,hr.z);at(tn(.9,.54,1.54,pt("#3f66b0"),.1),hr.x+.72,.25,hr.z);Bn(hr.x,.25,hr.z,2.2,.5,1.5,{bounce:19});var gy=new Tt({map:vh("#c08a52","#5a3518",1),roughness:.6});function xp(i,e,t){Na(i,e-.25,-8.5,t,.5,8,gy,.12);for(let n of[-1,1])at(tn(.35,.35,7,Da("#4a4a52"),.08),i+n*(t/2-.8),e-1.3,-9).rotation.x=-.28}xp(22,5.6,9);xp(36,6.8,6);Na(20,6.05,-10,1.2,.9,2.4,pt("#57803a"),.1);var ri=Bn(28.5,5.85,-7,2.6,.5,2.6),_p=at(tn(2.6,.5,2.6,pt("#d8473a"),.1),28.5,5.85,-7);at(tn(1.8,.02,1.8,pt("#f3e9d2"),.005),0,.26,0,_p);ri.move=i=>{let e=.5-.5*Math.cos(i*.9);return On(28+e*3.6,5.85+e*.7,-7.5)};ri.mesh=_p;var vp=new Nt({color:"#2e86a0",roughness:.18,clearcoat:1});at(new rt(new na([[0,0],[1.5,0],[1.65,.25],[1.68,3],[1.56,3.08],[1.44,3],[1.4,.5],[0,.45]].map(i=>new se(...i)),40),vp),8,0,4);at(new rt(new is(.8,.24,14,28,Math.PI),vp),9.6,1.6,4).rotation.z=-Math.PI/2;at(Ei(1.42,.05,new Tt({color:"#4a2410",roughness:.15})),8,2.6,4);Bn(8,1.55,4,2.9,3.1,2.9);var lp=Array.from({length:14},()=>{let i=ec(.3,new rn({color:"#fff6ea",transparent:!0,depthWrite:!1}));return nn.add(i),i});at(Ei(1.3,2.6,pt("#6c4a8c")),-11,1.3,-6);Bn(-11,1.3,-6,2.3,2.6,2.3);function yp(i,e){let t=new Lt,n=at(Ei(.22,i,pt(e),6),0,0,0,t);return at(Ei(.22,.55,pt("#e2b27a"),6,.05),0,i/2+.27,0,t),at(ec(.07,pt("#222")),0,i/2+.54,0,t),at(Ei(.23,.3,Da("#c8ccd2"),16),0,-i/2-.15,0,t),at(Ei(.22,.3,pt("#e8737f"),16),0,-i/2-.45,0,t),n.castShadow=!0,nn.add(t),t}["#d8473a","#f0b429","#3a7ac2","#57a05a","#e8737f"].forEach((i,e)=>{let t=yp(3.4,i);t.position.set(-11+(e-2)*.36,3.6,-6+e%2*.5-.25),t.rotation.set((e%2-.5)*.3,0,(e-2)*-.14)});for(let[i,e,t,n]of[[-4,5,"#f0b429",.25],[23,4.5,"#3a7ac2",-.4]]){let s=yp(5,t);s.position.set(i,.2,e),s.rotation.set(0,n,Math.PI/2)}Bn(-4,.2,5,5,.4,.7);Bn(23,.2,4.5,4.8,.4,1.2);var yh=new Nt({color:"#e0a92a",roughness:.25,clearcoat:.8});at(Ei(1.8,.4,yh,40,1.5),11,.2,-9);Bn(11,.2,-9,3,.4,3);at(Ei(.18,7,Da("#d8d8de"),16),10.2,3.8,-9).rotation.z=.2;at(Ei(.18,5,Da("#d8d8de"),16),7.9,8.9,-8.4).rotation.z=1.1;var xy=at(new rt(new qr(1.8,2,32,1,!0),yh),5.6,9.6,-7.4);xy.rotation.z=-.35;yh.side=on;at(ec(.55,new rn({color:"#fff1c4"})),5.4,9,-7.4).castShadow=!1;var Mp=new Si("#ffd28a",60,22,2);Mp.position.set(5.3,8.4,-7);nn.add(Mp);var xh=[[1,2.5,6,2.4,"#4fc3f7"],[23,3,5,3.1,"#ff7eb6"],[-3,8,7,1.7,"#9ccc65"]].map(([i,e,t,n,s])=>({x:i,z:e,span:t,v:n,mesh:at(ec(.55,new Nt({color:s,roughness:.05,clearcoat:1,transmission:0,metalness:.2})),i,.55,e)}));for(let i of xh)at(new rt(new is(.33,.08,8,24),pt("#fff")),0,0,0,i.mesh).castShadow=!1;var Mh=new Lt;Mh.position.set(36,7.3,-8.5);nn.add(Mh);var cp=new Nt({color:"#8e2f5a",roughness:.3,clearcoat:1}),up=Da("#d9a93c"),_y={body:cp,lid:cp,trim:up,crank:up,mirror:new Tt({color:"#cfe6ff",metalness:.9,roughness:.08})};gp(ap,Mh,i=>_y[i]);Bn(36,7.3,-8.5,2.2,1,2.2);Bn(36,8.75,-9.7,2.16,2,.18);var Sp=new qs;for(let i=0;i<10;i++){let e=i/10*6.283,t=i%2?.38:.85;Sp[i?"lineTo":"moveTo"](Math.sin(e)*t,Math.cos(e)*t)}var gh=at(new rt(new ta(Sp,{depth:.2,bevelSize:.08,bevelThickness:.08}),new Tt({color:"#ffd34d",metalness:.7,roughness:.25,emissive:"#6a4600"})),36,9.3,-8.5),vy=new Tt({color:"#ffcb45",metalness:.75,roughness:.25,emissive:"#5a3a00"}),cr=[[-6,.8,1],[-1,1.7,-1],[2.6,2.6,-2],[5.6,3.5,-2],[10,3.5,-2],[14.2,3.5,-2],[8,.8,7.5],[19.5,4.8,-1],[23,6.4,-6],[20,7.3,-10],[30,7.3,-7.5],[34.5,7.6,-8.5]].map(([i,e,t])=>{let n=new Lt,s=new Lt;return s.rotation.x=Math.PI/2,n.add(s),gp(rp,s,()=>vy),n.position.set(i,e,t),nn.add(n),n}),Kl=new Lt,fr=new Lt;nn.add(Kl);Kl.add(fr);var cn={skin:pt("#e8ab7c"),shirt:pt("#23807f"),jeans:pt("#34528a"),cap:pt("#b23a34"),scarf:pt("#f0852c"),pack:pt("#8a6036"),hair:pt("#4a2f1c"),shoe:pt("#54291f"),eye:new Tt({color:"#14141a",roughness:.15})},un=(i,e,t,n,s,r=fr)=>at(new rt(i,e),t,n,s,r),nc=(i,e)=>new Xr(i,e,6,14),ds=i=>new ns(i,24,18);un(nc(.27,.22),cn.shirt,0,.78,0);var hp=[-1,1].map(i=>{let e=new Lt;return e.position.set(i*.15,.55,0),fr.add(e),un(nc(.12,.24),cn.jeans,0,-.22,0,e),un(ds(.14),cn.shoe,0,-.43,.05,e).scale.set(1,.75,1.35),e}),fp=[-1,1].map(i=>{let e=new Lt;return e.position.set(i*.33,.95,0),e.rotation.z=i*.25,fr.add(e),un(nc(.085,.24),cn.shirt,0,-.2,0,e),un(ds(.09),cn.skin,0,-.42,0,e),e});un(ds(.34),cn.skin,0,1.38,0);un(ds(.35),cn.hair,0,1.43,-.07).scale.set(1,.92,1);un(new ns(.365,24,12,0,6.283,0,1.35),cn.cap,0,1.47,-.01);un(ds(.2),cn.cap,0,1.57,.32).scale.set(1.1,.22,1);for(let i of[-1,1])un(ds(.048),cn.eye,i*.12,1.4,.31);un(ds(.055),cn.skin,0,1.3,.34);un(new is(.23,.085,10,24),cn.scarf,0,1.08,0).rotation.x=Math.PI/2;var yy=un(nc(.07,.42),cn.scarf,-.12,1.02,-.36);un(new Ia(.42,.5,.24,3,.1),cn.pack,0,.8,-.33);var wn={x:0,y:0,id:null},Tn={},Bi={jump:!1,dash:!1},La=document.getElementById("stick"),bp=document.getElementById("knob"),Zl=document.getElementById("msg"),My=document.getElementById("hud");function Tp(i){let e=La.getBoundingClientRect(),t=e.width*.34,n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2,r=Math.hypot(n,s),a=r>t?t/r:1;n*=a,s*=a,bp.style.transform=`translate(${n}px,${s}px)`;let o=Math.hypot(n,s)/t,l=o>.16?(o-.16)/.84/o:0;wn.x=n/t*l,wn.y=s/t*l}var wp=()=>{wn.x=wn.y=0,wn.id=null,bp.style.transform=""};La.addEventListener("pointerdown",i=>{wn.id===null&&(wn.id=i.pointerId,La.setPointerCapture(i.pointerId),Tp(i))});La.addEventListener("pointermove",i=>{i.pointerId===wn.id&&Tp(i)});for(let i of["pointerup","pointercancel","lostpointercapture"])La.addEventListener(i,e=>{e.pointerId===wn.id&&wp()});for(let i of["jump","dash"]){let e=document.getElementById(i);e.addEventListener("pointerdown",t=>{e.setPointerCapture(t.pointerId),Bi[i]=!0,e.classList.add("on")});for(let t of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(t,()=>e.classList.remove("on"))}var ai=-.35,Pa=.42,fs=null,$l=9;Zt.domElement.addEventListener("pointerdown",i=>{fs={id:i.pointerId,x:i.clientX,y:i.clientY},Zt.domElement.setPointerCapture(i.pointerId)});Zt.domElement.addEventListener("pointermove",i=>{fs?.id===i.pointerId&&(ai-=(i.clientX-fs.x)*.006,Pa=Math.max(.08,Math.min(1.1,Pa+(i.clientY-fs.y)*.004)),fs.x=i.clientX,fs.y=i.clientY,$l=0)});for(let i of["pointerup","pointercancel"])Zt.domElement.addEventListener(i,()=>fs=null);addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{i.repeat||(Tn[i.key]=!0,i.key===" "&&(Bi.jump=!0),i.key==="z"&&(Bi.dash=!0),Sh())});addEventListener("keyup",i=>Tn[i.key]=!1);addEventListener("blur",()=>{wp();for(let i in Tn)Tn[i]=!1});addEventListener("pointerdown",()=>Sh(),!0);var q={pos:On(),vel:On(),face:Math.PI/2,ground:null,jumps:0,dash:0,dashCool:0,safe:On(),got:0,won:!1,time:0,step:0,squash:0},jl=!1,si=0,lr=.34,Ep=1.7;function Ap(i){q.pos.copy(i),q.vel.set(0,0,0),q.ground=null,q.dash=0}function Rp(){Object.assign(q,{got:0,won:!1,time:0}),q.safe.set(-8.5,.05,3),Ap(q.safe),cr.forEach(i=>i.visible=!0),ai=-.35,Ip()}var Ip=()=>My.textContent=`\u25CF ${q.got} / ${cr.length}  \xB7  Y\u0131ld\u0131za ula\u015F`;Zl.innerHTML="<b>Masa Maceras\u0131</b>Dev \xE7al\u0131\u015Fma masas\u0131nda alt\u0131n d\xFC\u011Fmeleri topla, en y\xFCksek raftaki y\u0131ld\u0131za ula\u015F.<br>Sol kolla y\xFCr\xFC, ekran\u0131 s\xFCr\xFCkleyip kameray\u0131 \xE7evir.<br>ZIPLA'ya havada tekrar basarsan \xE7ift z\u0131plars\u0131n. Silgi seni f\u0131rlat\u0131r.<br><br>Ba\u015Flamak i\xE7in dokun.";function Sh(){if(q.won&&q.time>0){if(si-q.wonAt<1.5)return;Rp()}jl=!0,Zl.hidden=!0}var Cp=i=>q.pos.x+lr>i.min.x&&q.pos.x-lr<i.max.x&&q.pos.z+lr>i.min.z&&q.pos.z-lr<i.max.z&&q.pos.y+Ep>i.min.y&&q.pos.y<i.max.y;function dp(i,e){q.pos[i]+=e;for(let t of Ql)if(Cp(t)){let n=t.max.y-q.pos.y;if(n<.3&&q.ground){q.pos.y=t.max.y;continue}if(t.bounce&&n<=.55){q.pos.y=t.max.y,q.vel.y=t.bounce,q.jumps=1,q.squash=.25,q.ground=null;continue}q.pos[i]=e>0?t.min[i]-lr-.001:t.max[i]+lr+.001}}function Pp(i){si+=i;let e=ri.move(si),t=ri.min.clone().add(ri.max).multiplyScalar(.5),n=e.clone().sub(t);if(ri.min.add(n),ri.max.add(n),ri.mesh.position.copy(e),q.ground===ri&&q.pos.add(n),jl&&!q.won){q.time+=i;let l=wn.x+(Tn.ArrowRight||Tn.d?1:0)-(Tn.ArrowLeft||Tn.a?1:0),c=wn.y+(Tn.ArrowDown||Tn.s?1:0)-(Tn.ArrowUp||Tn.w?1:0),u=Math.hypot(l,c);u>1&&(l/=u,c/=u);let h=Math.cos(ai),f=Math.sin(ai),d=l*h+c*f,g=-l*f+c*h;if(q.dash-=i,q.dashCool-=i,Bi.dash&&q.dashCool<=0&&(q.dash=.18,q.dashCool=.7),q.dash>0)q.vel.x=Math.sin(q.face)*17,q.vel.z=Math.cos(q.face)*17,q.vel.y=0;else{let p=Math.min(1,i*(q.ground?14:6));q.vel.x+=(d*6.2-q.vel.x)*p,q.vel.z+=(g*6.2-q.vel.z)*p,q.vel.y-=24*i}if(Bi.jump&&(q.ground||q.jumps<2)&&(!q.ground&&q.jumps===0&&(q.jumps=1),q.jumps++,q.vel.y=q.jumps>1?8.2:9.2,q.ground=null,q.squash=.18),u>.05){let p=Math.atan2(d,g);q.face+=Math.atan2(Math.sin(p-q.face),Math.cos(p-q.face))*Math.min(1,i*14)}dp("x",q.vel.x*i),dp("z",q.vel.z*i);let _=q.ground;q.ground=null,q.pos.y+=q.vel.y*i;for(let p of Ql)Cp(p)&&(q.vel.y<=0&&q.pos.y-q.vel.y*i>=p.max.y-.35?(q.pos.y=p.max.y,p.bounce?(q.vel.y=p.bounce,q.jumps=1,q.squash=.25):(!_&&q.vel.y<-8&&(q.squash=.2),q.vel.y=0,q.ground=p,q.jumps=0,p.move||q.safe.set((p.min.x+p.max.x)/2,p.max.y,(p.min.z+p.max.z)/2).lerp(q.pos,p.max.x-p.min.x>3?.85:.3).setY(p.max.y))):q.vel.y>0&&(q.pos.y=p.min.y-Ep,q.vel.y=0));q.pos.y<-7&&Ap(q.safe);for(let p of xh){let m=q.pos.x-p.mesh.position.x,y=q.pos.z-p.mesh.position.z;if(Math.hypot(m,y)<.85&&q.pos.y<1){let w=Math.hypot(m,y)||1;q.vel.set(m/w*9,6,y/w*9),q.pos.y+=.05,q.ground=null,q.dash=0}}for(let p of cr)p.visible&&p.position.distanceTo(On(q.pos.x,q.pos.y+.8,q.pos.z))<1.05&&(p.visible=!1,q.got++,Ip());gh.position.distanceTo(On(q.pos.x,q.pos.y+.9,q.pos.z))<1.6&&(q.won=!0,q.wonAt=si,Zl.innerHTML=`<b>Y\u0131ld\u0131za ula\u015Ft\u0131n!</b>${q.got} / ${cr.length} d\xFC\u011Fme \xB7 ${Math.floor(q.time)} sn<br>Yeniden oynamak i\xE7in dokun.`,Zl.hidden=!1),q.step+=Math.hypot(q.vel.x,q.vel.z)*i}Bi.jump=Bi.dash=!1;let s=Math.min(1,Math.hypot(q.vel.x,q.vel.z)/6),r=Math.sin(q.step*3.4)*.9*s,a=!q.ground&&jl;hp[0].rotation.x=a?-.7:r,hp[1].rotation.x=a?.35:-r,fp[0].rotation.x=a?-2.2:-r,fp[1].rotation.x=a?-2.2:r,yy.rotation.x=1+s*.5+Math.sin(si*12)*.12*s,q.squash=Math.max(0,q.squash-i);let o=Math.sin(q.squash*18)*.18;fr.scale.set(1-o*.6,1+o,1-o*.6),fr.position.y=q.ground?Math.abs(Math.cos(q.step*3.4))*.07*s:0,Kl.position.copy(q.pos),Kl.rotation.y=q.face;for(let l of xh){let c=l.x+Math.sin(si*l.v/l.span*2)*l.span/2;l.mesh.rotation.z-=(c-l.mesh.position.x)/.55,l.mesh.position.x=c}cr.forEach((l,c)=>l.rotation.y=si*2+c),gh.rotation.y=si*1.5,gh.position.y=9.3+Math.sin(si*2)*.15,lp.forEach((l,c)=>{let u=(si*.25+c/lp.length)%1;l.position.set(8+Math.sin(u*7+c)*.5*u,2.8+u*3.6,4+Math.cos(u*5+c*2)*.4*u),l.scale.setScalar(.5+u*1.8),l.material.opacity=.16*Math.sin(u*Math.PI)}),Sy(i)}var Yl=On(-8,1.4,3);function Sy(i){if($l+=i,$l>2.5&&jl&&Math.hypot(q.vel.x,q.vel.z)>2){let n=q.face+Math.PI,s=Math.atan2(Math.sin(n-ai),Math.cos(n-ai));Math.abs(s)<2&&(ai+=s*Math.min(1,i*.5))}Yl.lerp(On(q.pos.x,q.pos.y+1.4,q.pos.z),Math.min(1,i*9));let e=On(Math.sin(ai)*Math.cos(Pa),Math.sin(Pa),Math.cos(ai)*Math.cos(Pa)),t=9;for(let n=1.5;n<9;n+=.25){let s=Yl.clone().addScaledVector(e,n);if(Ql.some(r=>s.x>r.min.x-.2&&s.x<r.max.x+.2&&s.y>r.min.y-.2&&s.y<r.max.y+.2&&s.z>r.min.z-.2&&s.z<r.max.z+.2)||s.z<-12){t=Math.max(2.5,n-.3);break}}ur.position.copy(Yl).addScaledVector(e,t),ur.lookAt(Yl),oi.position.set(q.pos.x-9,q.pos.y+20,q.pos.z+12),oi.target.position.copy(q.pos)}Rp();var pp=performance.now();Zt.setAnimationLoop(i=>{let e=Math.min(.1,(i-pp)/1e3);if(pp=i,!(document.hidden||window.G.manual)){for(let t=e;t>1e-4;t-=1/60)Pp(Math.min(1/60,t));Zt.render(nn,ur)}});window.G={P:q,axis:wn,input:Bi,buttons:cr,renderer:Zt,step:Pp,get liftX(){return ri.mesh.position.x},draw:()=>Zt.render(nn,ur),setYaw:i=>{ai=i,$l=0},start:Sh,manual:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
