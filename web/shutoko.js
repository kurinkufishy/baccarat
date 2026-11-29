var Ih="170";var Gp=0,sf=1,Vp=2;var Zo=1,$o=2,mi=3,ti=0,hn=1,Zt=2,ei=0,ki=1,us=2,rf=3,af=4,Wp=5,ls=100,Xp=101,qp=102,Yp=103,jp=104,Kp=200,Jp=201,Zp=202,$p=203,dl=204,pl=205,Qp=206,em=207,tm=208,nm=209,im=210,sm=211,rm=212,am=213,om=214,ml=0,gl=1,bl=2,$s=3,xl=4,vl=5,_l=6,yl=7,Cd=0,cm=1,lm=2,zi=0,Lh=1,Dh=2,Uh=3,ma=4,hm=5,Nh=6,Fh=7,of="attached",um="detached",Pd=300,Qs=301,er=302,Ml=303,Sl=304,Qo=306,_i=1e3,bi=1001,Qr=1002,un=1003,Oh=1004;var qs=1005;var yn=1006,qr=1007;var On=1008;var yi=1009,Id=1010,Ld=1011,ea=1012,Bh=1013,fs=1014,Jn=1015,In=1016,kh=1017,zh=1018,tr=1020,Dd=35902,Ud=1021,Nd=1022,Bn=1023,Fd=1024,Od=1025,Ks=1026,nr=1027,Hh=1028,Gh=1029,Bd=1030,Vh=1031;var Wh=1033,lo=33776,ho=33777,uo=33778,fo=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Ul=37811,Nl=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Hl=37818,Gl=37819,Vl=37820,Wl=37821,po=36492,Xl=36494,ql=36495,kd=36283,Yl=36284,jl=36285,Kl=36286;var ir=2300,sr=2301,Ic=2302,cf=2400,lf=2401,hf=2402,fm=2500;var zd=0,ec=1,ga=2,dm=3200,pm=3201;var Hd=0,mm=1,Fi="",Vt="srgb",fn="srgb-linear",tc="linear",_t="srgb";var As=7680;var uf=519,gm=512,bm=513,xm=514,Gd=515,vm=516,_m=517,ym=518,Mm=519,Jl=35044;var ff="300 es",xi=2e3,mo=2001,Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,Yr=Math.PI/180,rr=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function Sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wm(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Im(i){return i*(.5-Math.random())}function Lm(i){i!==void 0&&(df=i);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dm(i){return i*Yr}function Um(i){return i*rr}function Nm(i){return(i&i-1)===0&&i!==0}function Fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vd={DEG2RAD:Yr,RAD2DEG:rr,generateUUID:kn,clamp:Kt,euclideanModulo:Xh,mapLinear:Sm,inverseLerp:wm,lerp:jr,damp:Em,pingpong:Tm,smoothstep:Am,smootherstep:Rm,randInt:Cm,randFloat:Pm,randFloatSpread:Im,seededRandom:Lm,degToRad:Dm,radToDeg:Um,isPowerOfTwo:Nm,ceilPowerOfTwo:Fm,floorPowerOfTwo:Om,setQuaternionFromProperEuler:Bm,normalize:Mt,denormalize:Kn},oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],b=s[0],m=s[3],f=s[6],_=s[1],x=s[4],v=s[7],E=s[2],S=s[5],C=s[8];return r[0]=a*b+o*_+c*E,r[3]=a*m+o*x+c*S,r[6]=a*f+o*v+c*C,r[1]=l*b+h*_+u*E,r[4]=l*m+h*x+u*S,r[7]=l*f+h*v+u*C,r[2]=d*b+p*_+g*E,r[5]=d*m+p*x+g*S,r[8]=d*f+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new it;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function km(){let i=ta("canvas");return i.style.display="block",i}var pf={};function Wr(i){i in pf||(pf[i]=!0,console.warn(i))}function zm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?tc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mf=[.64,.33,.3,.6,.15,.06],gf=[.2126,.7152,.0722],bf=[.3127,.329],xf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[fn]:{primaries:mf,whitePoint:bf,transfer:tc,toXYZ:xf,fromXYZ:vf,luminanceCoefficients:gf,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:mf,whitePoint:bf,transfer:_t,toXYZ:xf,fromXYZ:vf,luminanceCoefficients:gf,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});var Rs,Zl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=ta("canvas")),Rs.width=e.width,Rs.height=e.height;let n=Rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,nn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=yn,a=On,o=Bn,c=yi,l=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=kn(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Pd;nn.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(p+1)/2,E=(f+1)/2,S=(h+d)/4,C=(u+b)/4,P=(g+m)/4;return x>v&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=C/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*b,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let E=Math.sqrt(x),S=Math.atan2(E,f*_);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let v=o*_;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+b*v,m===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new F,_f=new Rn,zn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ia.subVectors(this.max,Dr),Cs.subVectors(e.a,Dr),Ps.subVectors(e.b,Dr),Is.subVectors(e.c,Dr),Pi.subVectors(Ps,Cs),Ii.subVectors(Is,Ps),ns.subVectors(Cs,Is);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ns.z,ns.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ns.z,0,-ns.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ns.y,ns.x,0];return!Nc(t,Cs,Ps,Is,Ia)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,Cs,Ps,Is,Ia))?!1:(La.crossVectors(Pi,Ii),t=[La.x,La.y,La.z],Nc(t,Cs,Ps,Is,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new F,new F,new F,new F,new F,new F,new F,new F],qn=new F,Pa=new zn,Cs=new F,Ps=new F,Is=new F,Pi=new F,Ii=new F,ns=new F,Dr=new F,Ia=new F,La=new F,is=new F;function Nc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xm=new zn,Ur=new F,Fc=new F,Cn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Fc)),this.expandByPoint(Ur.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new F,Oc=new F,Da=new F,Li=new F,Bc=new F,Ua=new F,kc=new F,ar=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Li.dot(this.direction),c=-Li.dot(Da),l=Li.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(Da,d),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){Bc.subVectors(t,e),Ua.subVectors(n,e),kc.crossVectors(Bc,Ua);let a=this.direction.dot(kc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,e);let c=o*this.direction.dot(Ua.crossVectors(Li,Ua));if(c<0)return null;let l=o*this.direction.dot(Bc.cross(Li));if(l<0||c+l>a)return null;let h=-o*Li.dot(kc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qm,e,Ym)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Di.crossVectors(n,Tn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Di.crossVectors(n,Tn)),Di.normalize(),Na.crossVectors(Tn,Di),s[0]=Di.x,s[4]=Na.x,s[8]=Tn.x,s[1]=Di.y,s[5]=Na.y,s[9]=Tn.y,s[2]=Di.z,s[6]=Na.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],b=n[6],m=n[10],f=n[14],_=n[3],x=n[7],v=n[11],E=n[15],S=s[0],C=s[4],P=s[8],y=s[12],M=s[1],D=s[5],k=s[9],N=s[13],O=s[2],B=s[6],z=s[10],L=s[14],R=s[3],H=s[7],Y=s[11],J=s[15];return r[0]=a*S+o*M+c*O+l*R,r[4]=a*C+o*D+c*B+l*H,r[8]=a*P+o*k+c*z+l*Y,r[12]=a*y+o*N+c*L+l*J,r[1]=h*S+u*M+d*O+p*R,r[5]=h*C+u*D+d*B+p*H,r[9]=h*P+u*k+d*z+p*Y,r[13]=h*y+u*N+d*L+p*J,r[2]=g*S+b*M+m*O+f*R,r[6]=g*C+b*D+m*B+f*H,r[10]=g*P+b*k+m*z+f*Y,r[14]=g*y+b*N+m*L+f*J,r[3]=_*S+x*M+v*O+E*R,r[7]=_*C+x*D+v*B+E*H,r[11]=_*P+x*k+v*z+E*Y,r[15]=_*y+x*N+v*L+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],_=u*m*l-b*d*l+b*c*p-o*m*p-u*c*f+o*d*f,x=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,v=h*b*l-g*u*l+g*o*p-a*b*p-h*o*f+a*u*f,E=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,S=t*_+n*x+s*v+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=_*C,e[1]=(b*d*r-u*m*r-b*s*p+n*m*p+u*s*f-n*d*f)*C,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*f+n*c*f)*C,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*C,e[4]=x*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*C,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*C,e[8]=v*C,e[9]=(g*u*r-h*b*r-g*n*p+t*b*p+h*n*f-t*u*f)*C,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*f+t*o*f)*C,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*C,e[12]=E*C,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,b=a*h,m=a*u,f=o*u,_=c*l,x=c*h,v=c*u,E=n.x,S=n.y,C=n.z;return s[0]=(1-(b+f))*E,s[1]=(p+v)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+f))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+x)*C,s[9]=(m-_)*C,s[10]=(1-(d+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);let l=1/r,h=1/a,u=1/o;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=xi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===xi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===mo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,g,b;if(o===xi)g=(a+r)*u,b=-2*u;else if(o===mo)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new F,Yn=new tt,qm=new F(0,0,0),Ym=new F(1,1,1),Di=new F,Na=new F,Tn=new F,yf=new tt,Mf=new Rn,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,Sf=new F,Ds=new Rn,ui=new tt,Fa=new F,Nr=new F,Km=new F,Jm=new Rn,wf=new F(1,0,0),Ef=new F(0,1,0),Tf=new F(0,0,1),Af={type:"added"},Zm={type:"removed"},Us={type:"childadded",child:null},zc={type:"childremoved",child:null},wt=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ni,n=new Rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new it}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Nr,Fa,this.up):ui.lookAt(Fa,Nr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(ui),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new F(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new F,fi=new F,Hc=new F,di=new F,Ns=new F,Fs=new F,Rf=new F,Gc=new F,Vc=new F,Wc=new F,Xc=new dt,qc=new dt,Yc=new dt,Oi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),fi.subVectors(n,t),Hc.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(fi),c=jn.dot(Hc),l=fi.dot(fi),h=fi.dot(Hc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),fi.subVectors(e,t),jn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),jn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Fs.subVectors(r,n),Gc.subVectors(e,n);let c=Ns.dot(Gc),l=Fs.dot(Gc);if(c<=0&&l<=0)return t.copy(n);Vc.subVectors(e,s);let h=Ns.dot(Vc),u=Fs.dot(Vc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ns,a);Wc.subVectors(e,r);let p=Ns.dot(Wc),g=Fs.dot(Wc);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Fs,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Rf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Rf,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(n).addScaledVector(Ns,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Xh(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ot.fromWorkingColorSpace(ln.copy(this),e),Math.round(Kt(ln.r*255,0,255))*65536+Math.round(Kt(ln.g*255,0,255))*256+Math.round(Kt(ln.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Vt){ot.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Oa);let n=jr(Ui.h,Oa.h,t),s=jr(Ui.s,Oa.s,t),r=jr(Ui.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ge;ge.NAMES=Xd;var $m=0,Mn=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=kn(),this.name="",this.blending=ki,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends Mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new F,Ba=new oe,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}};var vo=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=0,Fn=new tt,Kc=new wt,Os=new F,An=new zn,Fr=new zn,tn=new F,Rt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?_o:vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(An.min,Fr.min),An.expandByPoint(tn),tn.addVectors(An.max,Fr.max),An.expandByPoint(tn)):(An.expandByPoint(Fr.min),An.expandByPoint(Fr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)tn.fromBufferAttribute(o,l),c&&(Os.fromBufferAttribute(e,l),tn.add(Os)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new F,c[P]=new F;let l=new F,h=new F,u=new F,d=new oe,p=new oe,g=new oe,b=new F,m=new F;function f(P,y,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(b),o[y].add(b),o[M].add(b),c[P].add(m),c[y].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,y=_.length;P<y;++P){let M=_[P],D=M.start,k=M.count;for(let N=D,O=D+k;N<O;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new F,v=new F,E=new F,S=new F;function C(P){E.fromBufferAttribute(s,P),S.copy(E);let y=o[P];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(S,y);let D=v.dot(c[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,y=_.length;P<y;++P){let M=_[P],D=M.start,k=M.count;for(let N=D,O=D+k;N<O;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new tt,ss=new ar,ka=new Cn,Pf=new F,za=new F,Ha=new F,Ga=new F,Jc=new F,Va=new F,If=new F,Wa=new F,Ze=class extends wt{constructor(e=new Rt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Jc.fromBufferAttribute(u,e),a?Va.addScaledVector(Jc,h):Va.addScaledVector(Jc.sub(t),h))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(ka.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ka,Pf)===null||ss.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Cf.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=x;v<E;v+=3){let S=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);s=Xa(this,f,e,n,l,h,u,S,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let _=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Xa(this,a,e,n,l,h,u,_,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=x;v<E;v+=3){let S=v,C=v+1,P=v+2;s=Xa(this,f,e,n,l,h,u,S,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let _=m,x=m+1,v=m+2;s=Xa(this,a,e,n,l,h,u,_,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ti,o),c===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wa);return l<t.near||l>t.far?null:{distance:l,point:Wa.clone(),object:i}}function Xa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,za),i.getVertexPosition(c,Ha),i.getVertexPosition(l,Ga);let h=e0(i,e,t,n,za,Ha,Ga,If);if(h){let u=new F;Oi.getBarycoord(If,za,Ha,Ga,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,o,c,l,u,new oe)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,o,c,l,u,new oe)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};Oi.getNormal(za,Ha,Ga,d.normal),h.face=d,h.barycoord=u}return h}var Ue=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(b,m,f,_,x,v,E,S,C,P,y){let M=v/C,D=E/P,k=v/2,N=E/2,O=S/2,B=C+1,z=P+1,L=0,R=0,H=new F;for(let Y=0;Y<z;Y++){let J=Y*D-N;for(let K=0;K<B;K++){let ne=K*M-k;H[b]=ne*_,H[m]=J*x,H[f]=O,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[f]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(K/C),u.push(1-Y/P),L+=1}}for(let Y=0;Y<P;Y++)for(let J=0;J<C;J++){let K=d+J+B*Y,ne=d+J+B*(Y+1),X=d+(J+1)+B*(Y+1),ee=d+(J+1)+B*Y;c.push(K,ne,ee),c.push(ne,X,ee),R+=6}o.addGroup(p,R,y),p+=R,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ji={clone:or,merge:gn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new F,Lf=new oe,Df=new oe,Jt=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Df),t.subVectors(Df,Lf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,ks=1,eh=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Bs,ks,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Bs,ks,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Bs,ks,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Bs,ks,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Bs,ks,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Bs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mo=class extends nn{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},th=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ei});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=yn),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zc=new F,s0=new F,r0=new it,gi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Cn,qa=new F,na=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],_=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+g,v+_).normalize(),n[3].setComponents(c-a,d-h,m-g,v-_).normalize(),n[4].setComponents(c-o,d-u,m-b,v-x).normalize(),t===xi)n[5].setComponents(c+o,d+u,m+b,v+x).normalize();else if(t===mo)n[5].setComponents(o,u,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ot=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],b=[],m=[];for(let f=0;f<h;f++){let _=f*d-a;for(let x=0;x<l;x++){let v=x*u-r;g.push(v,-_,0),b.push(0,0,1),m.push(x/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let x=_+l*f,v=_+l*(f+1),E=_+1+l*(f+1),S=_+1+l*f;p.push(x,v,S),p.push(v,E,S)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(b,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,Mb=`#define LAMBERT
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
}`,Sb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Eb=`#define MATCAP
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
}`,Tb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Lb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Ub=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Ob=`uniform vec3 color;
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
}`,Bb=`uniform float rotation;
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
}`,kb=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:b0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:z0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:K0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:cg,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:Ng,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:kg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:qg,skinning_pars_vertex:Yg,skinning_vertex:jg,skinnormal_vertex:Kg,specularmap_fragment:Jg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:Qg,transmission_fragment:eb,transmission_pars_fragment:tb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:sb,worldpos_vertex:rb,background_vert:ab,background_frag:ob,backgroundCube_vert:cb,backgroundCube_frag:lb,cube_vert:hb,cube_frag:ub,depth_vert:fb,depth_frag:db,distanceRGBA_vert:pb,distanceRGBA_frag:mb,equirect_vert:gb,equirect_frag:bb,linedashed_vert:xb,linedashed_frag:vb,meshbasic_vert:_b,meshbasic_frag:yb,meshlambert_vert:Mb,meshlambert_frag:Sb,meshmatcap_vert:wb,meshmatcap_frag:Eb,meshnormal_vert:Tb,meshnormal_frag:Ab,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Lb,meshtoon_frag:Db,points_vert:Ub,points_frag:Nb,shadow_vert:Fb,shadow_frag:Ob,sprite_vert:Bb,sprite_frag:kb},Se={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Qn={basic:{uniforms:gn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Se.points,Se.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Se.common,Se.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Se.sprite,Se.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([Se.lights,Se.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Qn.physical={uniforms:gn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ya={r:0,b:0,g:0},as=new ni,zb=new tt;function Hb(i,e,t,n,s,r,a){let o=new ge(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function b(_){let x=!1,v=g(_);v===null?f(o,c):v&&v.isColor&&(f(v,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Qo)?(h===void 0&&(h=new Ze(new Ue(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:or(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(x.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(as)),h.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ze(new Ot(2,2),new zt({name:"BackgroundMaterial",uniforms:or(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,x){_.getRGB(Ya,qd(i)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(o,c)},render:b,addToRenderList:m}}function Gb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,D,k,N,O){let B=!1,z=u(N,k,D);r!==z&&(r=z,l(r.object)),B=p(M,N,k,O),B&&g(M,N,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(M,D,k,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,k){let N=k.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let B=O[D.id];B===void 0&&(B={},O[D.id]=B);let z=B[N];return z===void 0&&(z=d(c()),B[N]=z),z}function d(M){let D=[],k=[],N=[];for(let O=0;O<t;O++)D[O]=0,k[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,D,k,N){let O=r.attributes,B=D.attributes,z=0,L=k.getAttributes();for(let R in L)if(L[R].location>=0){let Y=O[R],J=B[R];if(J===void 0&&(R==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),R==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function g(M,D,k,N){let O={},B=D.attributes,z=0,L=k.getAttributes();for(let R in L)if(L[R].location>=0){let Y=B[R];Y===void 0&&(R==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),R==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),O[R]=J,z++}r.attributes=O,r.attributesNum=z,r.index=N}function b(){let M=r.newAttributes;for(let D=0,k=M.length;D<k;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){let k=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;k[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),O[M]!==D&&(i.vertexAttribDivisor(M,D),O[M]=D)}function _(){let M=r.newAttributes,D=r.enabledAttributes;for(let k=0,N=D.length;k<N;k++)D[k]!==M[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function x(M,D,k,N,O,B,z){z===!0?i.vertexAttribIPointer(M,D,k,O,B):i.vertexAttribPointer(M,D,k,N,O,B)}function v(M,D,k,N){b();let O=N.attributes,B=k.getAttributes(),z=D.defaultAttributeValues;for(let L in B){let R=B[L];if(R.location>=0){let H=O[L];if(H===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){let Y=H.normalized,J=H.itemSize,K=e.get(H);if(K===void 0)continue;let ne=K.buffer,X=K.type,ee=K.bytesPerElement,de=X===i.INT||X===i.UNSIGNED_INT||H.gpuType===Bh;if(H.isInterleavedBufferAttribute){let ce=H.data,_e=ce.stride,Ae=H.offset;if(ce.isInstancedInterleavedBuffer){for(let De=0;De<R.locationSize;De++)f(R.location+De,ce.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let De=0;De<R.locationSize;De++)m(R.location+De);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let De=0;De<R.locationSize;De++)x(R.location+De,J/R.locationSize,X,Y,_e*ee,(Ae+J/R.locationSize*De)*ee,de)}else{if(H.isInstancedBufferAttribute){for(let ce=0;ce<R.locationSize;ce++)f(R.location+ce,H.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ce=0;ce<R.locationSize;ce++)m(R.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ce=0;ce<R.locationSize;ce++)x(R.location+ce,J/R.locationSize,X,Y,J*ee,J/R.locationSize*ce*ee,de)}}else if(z!==void 0){let Y=z[L];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(R.location,Y);break;case 3:i.vertexAttrib3fv(R.location,Y);break;case 4:i.vertexAttrib4fv(R.location,Y);break;default:i.vertexAttrib1fv(R.location,Y)}}}}_()}function E(){P();for(let M in n){let D=n[M];for(let k in D){let N=D[k];for(let O in N)h(N[O].object),delete N[O];delete D[k]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let k in D){let N=D[k];for(let O in N)h(N[O].object),delete N[O];delete D[k]}delete n[M.id]}function C(M){for(let D in n){let k=n[D];if(k[M.id]===void 0)continue;let N=k[M.id];for(let O in N)h(N[O].object),delete N[O];delete k[M.id]}}function P(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Vb(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Wb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:S}}function Xb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,x=_*4,v=f.clippingState||null;c.value=v,v=h(g,d,x,p);for(let E=0;E!==x;++E)v[E]=t[E];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==b;++x,v+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function qb(i){let e=new WeakMap;function t(a,o){return o===Ml?a.mapping=Qs:o===Sl&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ml||o===Sl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new th(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gi=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=4,Uf=[.125,.215,.35,.446,.526,.582],hs=20,$c=new Gi,Nf=new ge,Qc=null,el=0,tl=0,nl=!1,cs=(1+Math.sqrt(5))/2,zs=1/cs,Ff=[new F(-cs,zs,0),new F(cs,zs,0),new F(-zs,0,cs),new F(zs,0,cs),new F(0,cs,-zs),new F(0,cs,zs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Qc=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qc,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qc=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:In,format:Bn,colorSpace:fn,depthBuffer:!1},s=Of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yb(r)),this._blurMaterial=jb(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,n,s){let o=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nf),h.toneMapping=zi,h.autoClear=!1;let p=new Ft({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Ze(new Ue,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(Nf),b=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):_===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let x=this._cubeSize;ja(s,_*x,f>2?x:0,x,x),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,$c)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ff[(s-r-1)%Ff.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hs-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let f=[],_=0;for(let C=0;C<hs;++C){let P=C/b,y=Math.exp(-P*P/2);f.push(y),C===0?_+=y:C<m&&(_+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[s],E=3*v*(s>x-Ys?s-x+Ys:0),S=4*(this._cubeSize-v);ja(t,E,S,3*v,2*v),c.setRenderTarget(t),c.render(u,$c)}};function Yb(i){let e=[],t=[],n=[],s=i,r=i-Ys+1+Uf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ys?c=Uf[a-i+Ys-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,b=3,m=2,f=1,_=new Float32Array(b*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let S=0;S<p;S++){let C=S%3*2/3-1,P=S>2?0:-1,y=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(y,b*g*S),x.set(d,m*g*S);let M=[S,S,S,S,S,S];v.set(M,f*g*S)}let E=new Rt;E.setAttribute("position",new At(_,b)),E.setAttribute("uv",new At(x,m)),E.setAttribute("faceIndex",new At(v,f)),e.push(E),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Of(i,e,t){let n=new rn(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jb(i,e,t){let n=new Float32Array(hs),s=new F(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Bf(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function kf(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function Kb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ml||c===Sl,h=c===Qs||c===er;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new cr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new cr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zb(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)e.update(b[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,b=0;if(p!==null){let _=p.array;b=p.version;for(let x=0,v=_.length;x<v;x+=3){let E=_[x+0],S=_[x+1],C=_[x+2];d.push(E,S,S,C,C,E)}}else if(g!==void 0){let _=g.array;b=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let E=x+0,S=x+1,C=x+2;d.push(E,S,S,C,C,E)}}else return;let m=new(Wd(d)?_o:vo)(d,1);m.version=b;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function $b(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let f=0;for(let _=0;_<g;_++)f+=p[_]*b[_];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=o.attributes.position.count*x,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*E*4*u),C=new bo(S,v,E,u);C.type=Jn,C.needsUpdate=!0;let P=x*4;for(let M=0;M<u;M++){let D=m[M],k=f[M],N=_[M],O=v*E*4*M;for(let B=0;B<D.count;B++){let z=B*P;p===!0&&(s.fromBufferAttribute(D,B),S[O+z+0]=s.x,S[O+z+1]=s.y,S[O+z+2]=s.z,S[O+z+3]=0),g===!0&&(s.fromBufferAttribute(k,B),S[O+z+4]=s.x,S[O+z+5]=s.y,S[O+z+6]=s.z,S[O+z+7]=0),b===!0&&(s.fromBufferAttribute(N,B),S[O+z+8]=s.x,S[O+z+9]=s.y,S[O+z+10]=s.z,S[O+z+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new oe(v,E)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var So=class extends nn{constructor(e,t,n,s,r,a,o,c,l,h=Ks){if(h!==Ks&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=fs),n===void 0&&h===nr&&(n=tr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jd=new nn,zf=new So(1,1),Kd=new bo,Jd=new Ql,Zd=new Mo,Hf=[],Gf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),Qt(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),Qt(t,n)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),Qt(t,n)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zf.compareFunction=Gd,r=zf):r=jd,t.setTexture2D(e||r,s)}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jd,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zd,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function yx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(i,e){i.uniform1fv(this.addr,e)}function Sx(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function wx(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function Ex(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rx(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Lx(i,e){i.uniform4iv(this.addr,e)}function Dx(i,e){i.uniform1uiv(this.addr,e)}function Ux(i,e){i.uniform2uiv(this.addr,e)}function Nx(i,e){i.uniform3uiv(this.addr,e)}function Fx(i,e){i.uniform4uiv(this.addr,e)}function Ox(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||jd,r[a])}function Bx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jd,r[a])}function kx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zd,r[a])}function zx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function Hx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return wx;case 35666:return Ex;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function Gx(i,e,t){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),a=il.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qf(t,l===void 0?new nh(o,i,e):new ih(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sh(o),qf(t,u)),t=u}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Gx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vx=37297,Wx=0;function Xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jf=new it;function qx(i){ot._getMatrix(jf,ot.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case tc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xx(i.getShaderSource(e),a)}else return s}function Yx(i,e){let t=qx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(i,e){let t;switch(e){case Lh:t="Linear";break;case Dh:t="Reinhard";break;case Uh:t="Cineon";break;case ma:t="ACESFilmic";break;case Nh:t="AgX";break;case Fh:t="Neutral";break;case hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new F;function Kx(){ot.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xr(i){return i!==""}function Jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(Qx,t1)}var e1=new Map;function t1(i,e){let t=rt[e];if(t===void 0){let n=e1.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(n1,i1)}function i1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function r1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function o1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cd:e="ENVMAP_BLENDING_MULTIPLY";break;case cm:e="ENVMAP_BLENDING_MIX";break;case lm:e="ENVMAP_BLENDING_ADD";break}return e}function c1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function l1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=s1(t),l=r1(t),h=a1(t),u=o1(t),d=c1(t),p=Jx(t),g=Zx(r),b=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),f.length>0&&(f+=`
`)):(m=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),f=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?rt.tonemapping_pars_fragment:"",t.toneMapping!==zi?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),a=rh(a),a=Jf(a,t),a=Zf(a,t),o=rh(o),o=Jf(o,t),o=Zf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+m+a,v=_+f+o,E=Yf(s,s.VERTEX_SHADER,x),S=Yf(s,s.FRAGMENT_SHADER,v);s.attachShader(b,E),s.attachShader(b,S),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(b).trim(),N=s.getShaderInfoLog(E).trim(),O=s.getShaderInfoLog(S).trim(),B=!0,z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,E,S);else{let L=Kf(s,E,"vertex"),R=Kf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+L+`
`+R)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||O==="")&&(z=!1);z&&(D.diagnostics={runnable:B,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(E),s.deleteShader(S),P=new Zs(s,b),y=$x(s,b)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,Vx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=E,this.fragmentShader=S,this}var h1=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function u1(i,e,t,n,s,r,a){let o=new xo,c=new ah,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,D,k,N){let O=k.fog,B=N.geometry,z=y.isMeshStandardMaterial?k.environment:null,L=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),R=L&&L.mapping===Qo?L.image.height:null,H=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=Y!==void 0?Y.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let ne,X,ee,de;if(H){let ut=Qn[H];ne=ut.vertexShader,X=ut.fragmentShader}else ne=y.vertexShader,X=y.fragmentShader,c.update(y),ee=c.getVertexShaderID(y),de=c.getFragmentShaderID(y);let ce=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ae=N.isInstancedMesh===!0,De=N.isBatchedMesh===!0,Ve=!!y.map,ie=!!y.matcap,fe=!!L,U=!!y.aoMap,Fe=!!y.lightMap,he=!!y.bumpMap,Ee=!!y.normalMap,me=!!y.displacementMap,Xe=!!y.emissiveMap,Ie=!!y.metalnessMap,I=!!y.roughnessMap,w=y.anisotropy>0,j=y.clearcoat>0,se=y.dispersion>0,le=y.iridescence>0,re=y.sheen>0,Be=y.transmission>0,ye=w&&!!y.anisotropyMap,Re=j&&!!y.clearcoatMap,st=j&&!!y.clearcoatNormalMap,pe=j&&!!y.clearcoatRoughnessMap,Ne=le&&!!y.iridescenceMap,Ye=le&&!!y.iridescenceThicknessMap,Oe=re&&!!y.sheenColorMap,ve=re&&!!y.sheenRoughnessMap,Ke=!!y.specularMap,qe=!!y.specularColorMap,lt=!!y.specularIntensityMap,G=Be&&!!y.transmissionMap,Me=Be&&!!y.thicknessMap,Q=!!y.gradientMap,ae=!!y.alphaMap,Te=y.alphaTest>0,be=!!y.alphaHash,Je=!!y.extensions,gt=zi;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(gt=i.toneMapping);let yt={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:X,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:De,batchingColor:De&&N._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&N.instanceColor!==null,instancingMorph:Ae&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:fn,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:ie,envMap:fe,envMapMode:fe&&L.mapping,envMapCubeUVHeight:R,aoMap:U,lightMap:Fe,bumpMap:he,normalMap:Ee,displacementMap:d&&me,emissiveMap:Xe,normalMapObjectSpace:Ee&&y.normalMapType===mm,normalMapTangentSpace:Ee&&y.normalMapType===Hd,metalnessMap:Ie,roughnessMap:I,anisotropy:w,anisotropyMap:ye,clearcoat:j,clearcoatMap:Re,clearcoatNormalMap:st,clearcoatRoughnessMap:pe,dispersion:se,iridescence:le,iridescenceMap:Ne,iridescenceThicknessMap:Ye,sheen:re,sheenColorMap:Oe,sheenRoughnessMap:ve,specularMap:Ke,specularColorMap:qe,specularIntensityMap:lt,transmission:Be,transmissionMap:G,thicknessMap:Me,gradientMap:Q,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:Te,alphaHash:be,combine:y.combine,mapUv:Ve&&b(y.map.channel),aoMapUv:U&&b(y.aoMap.channel),lightMapUv:Fe&&b(y.lightMap.channel),bumpMapUv:he&&b(y.bumpMap.channel),normalMapUv:Ee&&b(y.normalMap.channel),displacementMapUv:me&&b(y.displacementMap.channel),emissiveMapUv:Xe&&b(y.emissiveMap.channel),metalnessMapUv:Ie&&b(y.metalnessMap.channel),roughnessMapUv:I&&b(y.roughnessMap.channel),anisotropyMapUv:ye&&b(y.anisotropyMap.channel),clearcoatMapUv:Re&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:ve&&b(y.sheenRoughnessMap.channel),specularMapUv:Ke&&b(y.specularMap.channel),specularColorMapUv:qe&&b(y.specularColorMap.channel),specularIntensityMapUv:lt&&b(y.specularIntensityMap.channel),transmissionMapUv:G&&b(y.transmissionMap.channel),thicknessMapUv:Me&&b(y.thicknessMap.channel),alphaMapUv:ae&&b(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ee||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ve||ae),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Xe&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zt,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Je&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&y.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let M=g[y.type],D;if(M){let k=Qn[M];D=ji.clone(k.uniforms)}else D=y.uniforms;return D}function E(y,M){let D;for(let k=0,N=h.length;k<N;k++){let O=h[k];if(O.cacheKey===M){D=O,++D.usedTimes;break}}return D===void 0&&(D=new l1(i,M,y,r),h.push(D)),D}function S(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:P}}function f1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function d1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,b,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=b,f.group=m),e++,f}function o(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||d1),n.length>1&&n.sort(d||ed),s.length>1&&s.sort(d||ed)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function p1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ge};break;case"SpotLight":t={position:new F,direction:new F,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function g1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b1=0;function x1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v1(i){let e=new m1,t=g1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new tt,a=new tt;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,_=0,x=0,v=0,E=0,S=0,C=0;l.sort(x1);for(let y=0,M=l.length;y<M;y++){let D=l[y],k=D.color,N=D.intensity,O=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*N,u+=k.g*N,d+=k.b*N;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],N);C++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,R=t.get(D);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=D.shadow.matrix,_++}n.directional[p]=z,p++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(k).multiplyScalar(N),z.distance=O,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[b]=z;let L=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,L.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[b]=L.matrix,D.castShadow){let R=t.get(D);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,n.spotShadow[b]=R,n.spotShadowMap[b]=B,v++}b++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(k).multiplyScalar(N),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=z,m++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let L=D.shadow,R=t.get(D);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,R.shadowCameraNear=L.camera.near,R.shadowCameraFar=L.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=z,g++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(N),z.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==_||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=_,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=C,n.version=b1++)}function c(l,h){let u=0,d=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let x=l[f];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function nd(i){let e=new v1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function _1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nd(i),e.set(s,[o])):r>=a.length?(o=new nd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ch=class extends Mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function S1(i,e,t){let n=new na,s=new oe,r=new oe,a=new dt,o=new ch({depthPacking:pm}),c=new lh,l={},h=t.maxTextureSize,u={[ti]:hn,[hn]:ti,[Zt]:Zt},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let f=this.type;this.render=function(S,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ei),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=f!==mi&&this.type===mi,O=f===mi&&this.type!==mi;for(let B=0,z=S.length;B<z;B++){let L=S[B],R=L.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let H=R.getFrameExtents();if(s.multiply(H),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,R.mapSize.y=r.y)),R.map===null||N===!0||O===!0){let J=this.type!==mi?{minFilter:un,magFilter:un}:{};R.map!==null&&R.map.dispose(),R.map=new rn(s.x,s.y,J),R.map.texture.name=L.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let Y=R.getViewportCount();for(let J=0;J<Y;J++){let K=R.getViewport(J);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a),R.updateMatrices(L,J),n=R.getFrustum(),v(C,P,R.camera,L,this.type)}R.isPointLightShadow!==!0&&this.type===mi&&_(R,P),R.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,D)};function _(S,C){let P=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new rn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,b,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,P,p,b,null)}function x(S,C,P,y){let M=null,D=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)M=D;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=M.uuid,N=C.uuid,O=l[k];O===void 0&&(O={},l[k]=O);let B=O[N];B===void 0&&(B=M.clone(),O[N]=B,C.addEventListener("dispose",E)),M=B}if(M.visible=C.visible,M.wireframe=C.wireframe,y===mi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=P}return M}function v(S,C,P,y,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let N=e.update(S),O=S.material;if(Array.isArray(O)){let B=N.groups;for(let z=0,L=B.length;z<L;z++){let R=B[z],H=O[R.materialIndex];if(H&&H.visible){let Y=x(S,H,y,M);S.onBeforeShadow(i,S,C,P,N,Y,R),i.renderBufferDirect(P,null,N,Y,S,R),S.onAfterShadow(i,S,C,P,N,Y,R)}}}else if(O.visible){let B=x(S,O,y,M);S.onBeforeShadow(i,S,C,P,N,B,null),i.renderBufferDirect(P,null,N,B,S,null),S.onAfterShadow(i,S,C,P,N,B,null)}}let k=S.children;for(let N=0,O=k.length;N<O;N++)v(k[N],C,P,y,M)}function E(S){S.target.removeEventListener("dispose",E);for(let P in l){let y=l[P],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var w1={[ml]:gl,[bl]:_l,[xl]:yl,[$s]:vl,[gl]:ml,[_l]:bl,[yl]:xl,[vl]:$s};function E1(i,e){function t(){let G=!1,Me=new dt,Q=null,ae=new dt(0,0,0,0);return{setMask:function(Te){Q!==Te&&!G&&(i.colorMask(Te,Te,Te,Te),Q=Te)},setLocked:function(Te){G=Te},setClear:function(Te,be,Je,gt,yt){yt===!0&&(Te*=gt,be*=gt,Je*=gt),Me.set(Te,be,Je,gt),ae.equals(Me)===!1&&(i.clearColor(Te,be,Je,gt),ae.copy(Me))},reset:function(){G=!1,Q=null,ae.set(-1,0,0,0)}}}function n(){let G=!1,Me=!1,Q=null,ae=null,Te=null;return{setReversed:function(be){if(Me!==be){let Je=e.get("EXT_clip_control");Me?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let gt=Te;Te=null,this.setClear(gt)}Me=be},getReversed:function(){return Me},setTest:function(be){be?ce(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(be){Q!==be&&!G&&(i.depthMask(be),Q=be)},setFunc:function(be){if(Me&&(be=w1[be]),ae!==be){switch(be){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=be}},setLocked:function(be){G=be},setClear:function(be){Te!==be&&(Me&&(be=1-be),i.clearDepth(be),Te=be)},reset:function(){G=!1,Q=null,ae=null,Te=null,Me=!1}}}function s(){let G=!1,Me=null,Q=null,ae=null,Te=null,be=null,Je=null,gt=null,yt=null;return{setTest:function(ut){G||(ut?ce(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(ut){Me!==ut&&!G&&(i.stencilMask(ut),Me=ut)},setFunc:function(ut,wn,oi){(Q!==ut||ae!==wn||Te!==oi)&&(i.stencilFunc(ut,wn,oi),Q=ut,ae=wn,Te=oi)},setOp:function(ut,wn,oi){(be!==ut||Je!==wn||gt!==oi)&&(i.stencilOp(ut,wn,oi),be=ut,Je=wn,gt=oi)},setLocked:function(ut){G=ut},setClear:function(ut){yt!==ut&&(i.clearStencil(ut),yt=ut)},reset:function(){G=!1,Me=null,Q=null,ae=null,Te=null,be=null,Je=null,gt=null,yt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,_=null,x=null,v=null,E=null,S=null,C=new ge(0,0,0),P=0,y=!1,M=null,D=null,k=null,N=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,L=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=L>=1):R.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=L>=2);let H=null,Y={},J=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ne=new dt().fromArray(J),X=new dt().fromArray(K);function ee(G,Me,Q,ae){let Te=new Uint8Array(4),be=i.createTexture();i.bindTexture(G,be),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Q;Je++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Me+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return be}let de={};de[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc($s),he(!1),Ee(sf),ce(i.CULL_FACE),U(ei);function ce(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function _e(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Ae(G,Me){return u[G]!==Me?(i.bindFramebuffer(G,Me),u[G]=Me,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function De(G,Me){let Q=p,ae=!1;if(G){Q=d.get(Me),Q===void 0&&(Q=[],d.set(Me,Q));let Te=G.textures;if(Q.length!==Te.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Je=Te.length;be<Je;be++)Q[be]=i.COLOR_ATTACHMENT0+be;Q.length=Te.length,ae=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(Q)}function Ve(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let ie={[ls]:i.FUNC_ADD,[Xp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};ie[Yp]=i.MIN,ie[jp]=i.MAX;let fe={[Kp]:i.ZERO,[Jp]:i.ONE,[Zp]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[im]:i.SRC_ALPHA_SATURATE,[tm]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[nm]:i.ONE_MINUS_DST_COLOR,[em]:i.ONE_MINUS_DST_ALPHA,[sm]:i.CONSTANT_COLOR,[rm]:i.ONE_MINUS_CONSTANT_COLOR,[am]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function U(G,Me,Q,ae,Te,be,Je,gt,yt,ut){if(G===ei){b===!0&&(_e(i.BLEND),b=!1);return}if(b===!1&&(ce(i.BLEND),b=!0),G!==Wp){if(G!==m||ut!==y){if((f!==ls||v!==ls)&&(i.blendEquation(i.FUNC_ADD),f=ls,v=ls),ut)switch(G){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,E=null,S=null,C.set(0,0,0),P=0,m=G,y=ut}return}Te=Te||Me,be=be||Q,Je=Je||ae,(Me!==f||Te!==v)&&(i.blendEquationSeparate(ie[Me],ie[Te]),f=Me,v=Te),(Q!==_||ae!==x||be!==E||Je!==S)&&(i.blendFuncSeparate(fe[Q],fe[ae],fe[be],fe[Je]),_=Q,x=ae,E=be,S=Je),(gt.equals(C)===!1||yt!==P)&&(i.blendColor(gt.r,gt.g,gt.b,yt),C.copy(gt),P=yt),m=G,y=!1}function Fe(G,Me){G.side===Zt?_e(i.CULL_FACE):ce(i.CULL_FACE);let Q=G.side===hn;Me&&(Q=!Q),he(Q),G.blending===ki&&G.transparent===!1?U(ei):U(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let ae=G.stencilWrite;o.setTest(ae),ae&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function Ee(G){G!==Gp?(ce(i.CULL_FACE),G!==D&&(G===sf?i.cullFace(i.BACK):G===Vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),D=G}function me(G){G!==k&&(z&&i.lineWidth(G),k=G)}function Xe(G,Me,Q){G?(ce(i.POLYGON_OFFSET_FILL),(N!==Me||O!==Q)&&(i.polygonOffset(Me,Q),N=Me,O=Q)):_e(i.POLYGON_OFFSET_FILL)}function Ie(G){G?ce(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+B-1),H!==G&&(i.activeTexture(G),H=G)}function w(G,Me,Q){Q===void 0&&(H===null?Q=i.TEXTURE0+B-1:Q=H);let ae=Y[Q];ae===void 0&&(ae={type:void 0,texture:void 0},Y[Q]=ae),(ae.type!==G||ae.texture!==Me)&&(H!==Q&&(i.activeTexture(Q),H=Q),i.bindTexture(G,Me||de[G]),ae.type=G,ae.texture=Me)}function j(){let G=Y[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(G){ne.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ne.copy(G))}function ve(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function Ke(G,Me){let Q=l.get(Me);Q===void 0&&(Q=new WeakMap,l.set(Me,Q));let ae=Q.get(G);ae===void 0&&(ae=i.getUniformBlockIndex(Me,G.name),Q.set(G,ae))}function qe(G,Me){let ae=l.get(Me).get(G);c.get(Me)!==ae&&(i.uniformBlockBinding(Me,ae,G.__bindingPointIndex),c.set(Me,ae))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,Y={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,_=null,x=null,v=null,E=null,S=null,C=new ge(0,0,0),P=0,y=!1,M=null,D=null,k=null,N=null,O=null,ne.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:_e,bindFramebuffer:Ae,drawBuffers:De,useProgram:Ve,setBlending:U,setMaterial:Fe,setFlipSided:he,setCullFace:Ee,setLineWidth:me,setPolygonOffset:Xe,setScissorTest:Ie,activeTexture:I,bindTexture:w,unbindTexture:j,compressedTexImage2D:se,compressedTexImage3D:le,texImage2D:Ne,texImage3D:Ye,updateUBOMapping:Ke,uniformBlockBinding:qe,texStorage2D:st,texStorage3D:pe,texSubImage2D:re,texSubImage3D:Be,compressedTexSubImage2D:ye,compressedTexSubImage3D:Re,scissor:Oe,viewport:ve,reset:lt}}function id(i,e,t,n){let s=T1(n);switch(t){case Ud:return i*e;case Fd:return i*e;case Od:return i*e*2;case Hh:return i*e/s.components*s.byteLength;case Gh:return i*e/s.components*s.byteLength;case Bd:return i*e*2/s.components*s.byteLength;case Vh:return i*e*2/s.components*s.byteLength;case Nd:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Wh:return i*e*4/s.components*s.byteLength;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Al:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kd:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(i){switch(i){case yi:case Id:return{byteLength:1,components:1};case ea:case Ld:case In:return{byteLength:2,components:1};case kh:case zh:return{byteLength:2,components:4};case fs:case Bh:case Jn:return{byteLength:4,components:1};case Dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):ta("canvas")}function b(I,w,j){let se=1,le=Ie(I);if((le.width>j||le.height>j)&&(se=j/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let re=Math.floor(se*le.width),Be=Math.floor(se*le.height);u===void 0&&(u=g(re,Be));let ye=w?g(re,Be):u;return ye.width=re,ye.height=Be,ye.getContext("2d").drawImage(I,0,0,re,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+re+"x"+Be+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,w,j,se,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let re=w;if(w===i.RED&&(j===i.FLOAT&&(re=i.R32F),j===i.HALF_FLOAT&&(re=i.R16F),j===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.R8UI),j===i.UNSIGNED_SHORT&&(re=i.R16UI),j===i.UNSIGNED_INT&&(re=i.R32UI),j===i.BYTE&&(re=i.R8I),j===i.SHORT&&(re=i.R16I),j===i.INT&&(re=i.R32I)),w===i.RG&&(j===i.FLOAT&&(re=i.RG32F),j===i.HALF_FLOAT&&(re=i.RG16F),j===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RG8UI),j===i.UNSIGNED_SHORT&&(re=i.RG16UI),j===i.UNSIGNED_INT&&(re=i.RG32UI),j===i.BYTE&&(re=i.RG8I),j===i.SHORT&&(re=i.RG16I),j===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGB8UI),j===i.UNSIGNED_SHORT&&(re=i.RGB16UI),j===i.UNSIGNED_INT&&(re=i.RGB32UI),j===i.BYTE&&(re=i.RGB8I),j===i.SHORT&&(re=i.RGB16I),j===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),j===i.UNSIGNED_INT&&(re=i.RGBA32UI),j===i.BYTE&&(re=i.RGBA8I),j===i.SHORT&&(re=i.RGBA16I),j===i.INT&&(re=i.RGBA32I)),w===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),w===i.RGBA){let Be=le?tc:ot.getTransfer(se);j===i.FLOAT&&(re=i.RGBA32F),j===i.HALF_FLOAT&&(re=i.RGBA16F),j===i.UNSIGNED_BYTE&&(re=Be===_t?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(I,w){let j;return I?w===null||w===fs||w===tr?j=i.DEPTH24_STENCIL8:w===Jn?j=i.DEPTH32F_STENCIL8:w===ea&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fs||w===tr?j=i.DEPTH_COMPONENT24:w===Jn?j=i.DEPTH_COMPONENT32F:w===ea&&(j=i.DEPTH_COMPONENT16),j}function E(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&h.delete(w)}function C(I){let w=I.target;w.removeEventListener("dispose",C),M(w)}function P(I){let w=n.get(I);if(w.__webglInit===void 0)return;let j=I.source,se=d.get(j);if(se){let le=se[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(I),Object.keys(se).length===0&&d.delete(j)}n.remove(I)}function y(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let j=I.source,se=d.get(j);delete se[w.__cacheKey],a.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let le=0;le<w.__webglFramebuffer[se].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[se][le]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=I.textures;for(let se=0,le=j.length;se<le;se++){let re=n.get(j[se]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(j[se])}n.remove(I)}let D=0;function k(){D=0}function N(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function O(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function B(I,w){let j=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(j,I,w);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function z(I,w){let j=n.get(I);if(I.version>0&&j.__version!==I.version){X(j,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function L(I,w){let j=n.get(I);if(I.version>0&&j.__version!==I.version){X(j,I,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function R(I,w){let j=n.get(I);if(I.version>0&&j.__version!==I.version){ee(j,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let H={[_i]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},Y={[un]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[qr]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},J={[gm]:i.NEVER,[Mm]:i.ALWAYS,[bm]:i.LESS,[Gd]:i.LEQUAL,[xm]:i.EQUAL,[ym]:i.GEQUAL,[vm]:i.GREATER,[_m]:i.NOTEQUAL};function K(I,w){if(w.type===Jn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yn||w.magFilter===qr||w.magFilter===qs||w.magFilter===On||w.minFilter===yn||w.minFilter===qr||w.minFilter===qs||w.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,H[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Y[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==qs&&w.minFilter!==On||w.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ne(I,w){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let se=w.source,le=d.get(se);le===void 0&&(le={},d.set(se,le));let re=O(w);if(re!==I.__cacheKey){le[re]===void 0&&(le[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),le[re].usedTimes++;let Be=le[I.__cacheKey];Be!==void 0&&(le[I.__cacheKey].usedTimes--,Be.usedTimes===0&&y(w)),I.__cacheKey=re,I.__webglTexture=le[re].texture}return j}function X(I,w,j){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);let le=ne(I,w),re=w.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+j);let Be=n.get(re);if(re.version!==Be.__version||le===!0){t.activeTexture(i.TEXTURE0+j);let ye=ot.getPrimaries(ot.workingColorSpace),Re=w.colorSpace===Fi?null:ot.getPrimaries(w.colorSpace),st=w.colorSpace===Fi||ye===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let pe=b(w.image,!1,s.maxTextureSize);pe=Xe(w,pe);let Ne=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),Oe=x(w.internalFormat,Ne,Ye,w.colorSpace,w.isVideoTexture);K(se,w);let ve,Ke=w.mipmaps,qe=w.isVideoTexture!==!0,lt=Be.__version===void 0||le===!0,G=re.dataReady,Me=E(w,pe);if(w.isDepthTexture)Oe=v(w.format===nr,w.type),lt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Oe,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Ne,Ye,null));else if(w.isDataTexture)if(Ke.length>0){qe&&lt&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,Ke[0].width,Ke[0].height);for(let Q=0,ae=Ke.length;Q<ae;Q++)ve=Ke[Q],qe?G&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,Ne,Ye,ve.data):t.texImage2D(i.TEXTURE_2D,Q,Oe,ve.width,ve.height,0,Ne,Ye,ve.data);w.generateMipmaps=!1}else qe?(lt&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,pe.width,pe.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Ne,Ye,pe.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Ne,Ye,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qe&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Oe,Ke[0].width,Ke[0].height,pe.depth);for(let Q=0,ae=Ke.length;Q<ae;Q++)if(ve=Ke[Q],w.format!==Bn)if(Ne!==null)if(qe){if(G)if(w.layerUpdates.size>0){let Te=id(ve.width,ve.height,w.format,w.type);for(let be of w.layerUpdates){let Je=ve.data.subarray(be*Te/ve.data.BYTES_PER_ELEMENT,(be+1)*Te/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,be,ve.width,ve.height,1,Ne,Je)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,pe.depth,Ne,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Oe,ve.width,ve.height,pe.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,pe.depth,Ne,Ye,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Oe,ve.width,ve.height,pe.depth,0,Ne,Ye,ve.data)}else{qe&&lt&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,Ke[0].width,Ke[0].height);for(let Q=0,ae=Ke.length;Q<ae;Q++)ve=Ke[Q],w.format!==Bn?Ne!==null?qe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,Ne,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Oe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?G&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,Ne,Ye,ve.data):t.texImage2D(i.TEXTURE_2D,Q,Oe,ve.width,ve.height,0,Ne,Ye,ve.data)}else if(w.isDataArrayTexture)if(qe){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Oe,pe.width,pe.height,pe.depth),G)if(w.layerUpdates.size>0){let Q=id(pe.width,pe.height,w.format,w.type);for(let ae of w.layerUpdates){let Te=pe.data.subarray(ae*Q/pe.data.BYTES_PER_ELEMENT,(ae+1)*Q/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,Ne,Ye,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ne,Ye,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,pe.width,pe.height,pe.depth,0,Ne,Ye,pe.data);else if(w.isData3DTexture)qe?(lt&&t.texStorage3D(i.TEXTURE_3D,Me,Oe,pe.width,pe.height,pe.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ne,Ye,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,pe.width,pe.height,pe.depth,0,Ne,Ye,pe.data);else if(w.isFramebufferTexture){if(lt)if(qe)t.texStorage2D(i.TEXTURE_2D,Me,Oe,pe.width,pe.height);else{let Q=pe.width,ae=pe.height;for(let Te=0;Te<Me;Te++)t.texImage2D(i.TEXTURE_2D,Te,Oe,Q,ae,0,Ne,Ye,null),Q>>=1,ae>>=1}}else if(Ke.length>0){if(qe&&lt){let Q=Ie(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Me,Oe,Q.width,Q.height)}for(let Q=0,ae=Ke.length;Q<ae;Q++)ve=Ke[Q],qe?G&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ne,Ye,ve):t.texImage2D(i.TEXTURE_2D,Q,Oe,Ne,Ye,ve);w.generateMipmaps=!1}else if(qe){if(lt){let Q=Ie(pe);t.texStorage2D(i.TEXTURE_2D,Me,Oe,Q.width,Q.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ye,pe)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ne,Ye,pe);m(w)&&f(se),Be.__version=re.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ee(I,w,j){if(w.image.length!==6)return;let se=ne(I,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let re=n.get(le);if(le.version!==re.__version||se===!0){t.activeTexture(i.TEXTURE0+j);let Be=ot.getPrimaries(ot.workingColorSpace),ye=w.colorSpace===Fi?null:ot.getPrimaries(w.colorSpace),Re=w.colorSpace===Fi||Be===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let st=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,Ne=[];for(let ae=0;ae<6;ae++)!st&&!pe?Ne[ae]=b(w.image[ae],!0,s.maxCubemapSize):Ne[ae]=pe?w.image[ae].image:w.image[ae],Ne[ae]=Xe(w,Ne[ae]);let Ye=Ne[0],Oe=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),Ke=x(w.internalFormat,Oe,ve,w.colorSpace),qe=w.isVideoTexture!==!0,lt=re.__version===void 0||se===!0,G=le.dataReady,Me=E(w,Ye);K(i.TEXTURE_CUBE_MAP,w);let Q;if(st){qe&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ke,Ye.width,Ye.height);for(let ae=0;ae<6;ae++){Q=Ne[ae].mipmaps;for(let Te=0;Te<Q.length;Te++){let be=Q[Te];w.format!==Bn?Oe!==null?qe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,be.width,be.height,Oe,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,Ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,be.width,be.height,Oe,ve,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,Ke,be.width,be.height,0,Oe,ve,be.data)}}}else{if(Q=w.mipmaps,qe&&lt){Q.length>0&&Me++;let ae=Ie(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ke,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ne[ae].width,Ne[ae].height,Oe,ve,Ne[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ke,Ne[ae].width,Ne[ae].height,0,Oe,ve,Ne[ae].data);for(let Te=0;Te<Q.length;Te++){let Je=Q[Te].image[ae].image;qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,Je.width,Je.height,Oe,ve,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,Ke,Je.width,Je.height,0,Oe,ve,Je.data)}}else{qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Oe,ve,Ne[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ke,Oe,ve,Ne[ae]);for(let Te=0;Te<Q.length;Te++){let be=Q[Te];qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,Oe,ve,be.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,Ke,Oe,ve,be.image[ae])}}}m(w)&&f(i.TEXTURE_CUBE_MAP),re.__version=le.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function de(I,w,j,se,le,re){let Be=r.convert(j.format,j.colorSpace),ye=r.convert(j.type),Re=x(j.internalFormat,Be,ye,j.colorSpace),st=n.get(w),pe=n.get(j);if(pe.__renderTarget=w,!st.__hasExternalTextures){let Ne=Math.max(1,w.width>>re),Ye=Math.max(1,w.height>>re);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,re,Re,Ne,Ye,w.depth,0,Be,ye,null):t.texImage2D(le,re,Re,Ne,Ye,0,Be,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,le,pe.__webglTexture,0,he(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,le,pe.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let se=w.depthTexture,le=se&&se.isDepthTexture?se.type:null,re=v(w.stencilBuffer,le),Be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=he(w);Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,re,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,I)}else{let se=w.textures;for(let le=0;le<se.length;le++){let re=se[le],Be=r.convert(re.format,re.colorSpace),ye=r.convert(re.type),Re=x(re.internalFormat,Be,ye,re.colorSpace),st=he(w);j&&Ee(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Re,w.width,w.height):Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(w.depthTexture);se.__renderTarget=w,(!se.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let le=se.__webglTexture,re=he(w);if(w.depthTexture.format===Ks)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(w.depthTexture.format===nr)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ae(I){let w=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=se}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");_e(w.__webglFramebuffer,I)}else if(j){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),ce(w.__webglDepthbuffer[se],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ce(w.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,w,j){let se=n.get(I);w!==void 0&&de(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ae(I)}function Ve(I){let w=I.texture,j=n.get(I),se=n.get(w);I.addEventListener("dispose",C);let le=I.textures,re=I.isWebGLCubeRenderTarget===!0,Be=le.length>1;if(Be||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,a.memory.textures++),re){j.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[ye]=[];for(let Re=0;Re<w.mipmaps.length;Re++)j.__webglFramebuffer[ye][Re]=i.createFramebuffer()}else j.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ye=0;ye<w.mipmaps.length;ye++)j.__webglFramebuffer[ye]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ye=0,Re=le.length;ye<Re;ye++){let st=n.get(le[ye]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){let Re=le[ye];j.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ye]);let st=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),Ne=x(Re.internalFormat,st,pe,Re.colorSpace,I.isXRRenderTarget===!0),Ye=he(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Ne,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,j.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),K(i.TEXTURE_CUBE_MAP,w);for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)de(j.__webglFramebuffer[ye][Re],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else de(j.__webglFramebuffer[ye],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ye=0,Re=le.length;ye<Re;ye++){let st=le[ye],pe=n.get(st);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),K(i.TEXTURE_2D,st),de(j.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(st)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),K(ye,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)de(j.__webglFramebuffer[Re],I,w,i.COLOR_ATTACHMENT0,ye,Re);else de(j.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ye,0);m(w)&&f(ye),t.unbindTexture()}I.depthBuffer&&Ae(I)}function ie(I){let w=I.textures;for(let j=0,se=w.length;j<se;j++){let le=w[j];if(m(le)){let re=_(I),Be=n.get(le).__webglTexture;t.bindTexture(re,Be),f(re),t.unbindTexture()}}}let fe=[],U=[];function Fe(I){if(I.samples>0){if(Ee(I)===!1){let w=I.textures,j=I.width,se=I.height,le=i.COLOR_BUFFER_BIT,re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(I),ye=w.length>1;if(ye)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Re]);let st=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,j,se,0,0,j,se,le,i.NEAREST),c===!0&&(fe.length=0,U.length=0,fe.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(fe.push(re),U.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Re]);let st=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function he(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Xe(I,w){let j=I.colorSpace,se=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==fn&&j!==Fi&&(ot.getTransfer(j)===_t?(se!==Bn||le!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=L,this.setTextureCube=R,this.rebindTextures=De,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ee}function R1(i,e){function t(n,s=Fi){let r,a=ot.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return i.BYTE;if(n===Ld)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Bh)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ud)return i.ALPHA;if(n===Nd)return i.RGB;if(n===Bn)return i.RGBA;if(n===Fd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===Gh)return i.RED_INTEGER;if(n===Bd)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===Wh)return i.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kd||n===Yl||n===jl||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hh=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C1={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:P1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,b=new uh,m=t.getContextAttributes(),f=null,_=null,x=[],v=[],E=new oe,S=null,C=new Jt;C.viewport=new dt;let P=new Jt;P.viewport=new dt;let y=[C,P],M=new hh,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=x[X];return ee===void 0&&(ee=new Kr,x[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=x[X];return ee===void 0&&(ee=new Kr,x[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=x[X];return ee===void 0&&(ee=new Kr,x[X]=ee),ee.getHandSpace()};function N(X){let ee=v.indexOf(X.inputSource);if(ee===-1)return;let de=x[ee];de!==void 0&&(de.update(X.inputSource,X.frame,l||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let X=0;X<x.length;X++){let ee=v[X];ee!==null&&(v[X]=null,x[X].disconnect(ee))}D=null,k=null,b.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,_=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new rn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,de=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?nr:Ks,de=m.stencil?tr:fs);let _e={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new rn(d.textureWidth,d.textureHeight,{format:Bn,type:yi,depthTexture:new So(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function B(X){for(let ee=0;ee<X.removed.length;ee++){let de=X.removed[ee],ce=v.indexOf(de);ce>=0&&(v[ce]=null,x[ce].disconnect(de))}for(let ee=0;ee<X.added.length;ee++){let de=X.added[ee],ce=v.indexOf(de);if(ce===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=v.length){v.push(de),ce=Ae;break}else if(v[Ae]===null){v[Ae]=de,ce=Ae;break}if(ce===-1)break}let _e=x[ce];_e&&_e.connect(de)}}let z=new F,L=new F;function R(X,ee,de){z.setFromMatrixPosition(ee.matrixWorld),L.setFromMatrixPosition(de.matrixWorld);let ce=z.distanceTo(L),_e=ee.projectionMatrix.elements,Ae=de.projectionMatrix.elements,De=_e[14]/(_e[10]-1),Ve=_e[14]/(_e[10]+1),ie=(_e[9]+1)/_e[5],fe=(_e[9]-1)/_e[5],U=(_e[8]-1)/_e[0],Fe=(Ae[8]+1)/Ae[0],he=De*U,Ee=De*Fe,me=ce/(-U+Fe),Xe=me*-U;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Xe),X.translateZ(me),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ie=De+me,I=Ve+me,w=he-Xe,j=Ee+(ce-Xe),se=ie*Ve/I*Ie,le=fe*Ve/I*Ie;X.projectionMatrix.makePerspective(w,j,se,le,Ie,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,de=X.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(de=b.depthFar)),M.near=P.near=C.near=ee,M.far=P.far=C.far=de,(D!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,k=M.far),C.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;let ce=X.parent,_e=M.cameras;H(M,ce);for(let Ae=0;Ae<_e.length;Ae++)H(_e[Ae],ce);_e.length===2?R(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),Y(X,M,ce)};function Y(X,ee,de){de===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let J=null;function K(X,ee){if(h=ee.getViewerPose(l||a),g=ee,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ce=!1;de.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let Ae=0;Ae<de.length;Ae++){let De=de[Ae],Ve=null;if(p!==null)Ve=p.getViewport(De);else{let fe=u.getViewSubImage(d,De);Ve=fe.viewport,Ae===0&&(e.setRenderTargetTextures(_,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(_))}let ie=y[Ae];ie===void 0&&(ie=new Jt,ie.layers.enable(Ae),ie.viewport=new dt,y[Ae]=ie),ie.matrix.fromArray(De.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(De.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ae===0&&(M.matrix.copy(ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(ie)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Ae=u.getDepthInformation(de[0]);Ae&&Ae.isValid&&Ae.texture&&b.init(e,Ae,s.renderState)}}for(let de=0;de<x.length;de++){let ce=v[de],_e=x[de];ce!==null&&_e!==void 0&&_e.update(ce,ee,l||a)}J&&J(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ne=new Yd;ne.setAnimationLoop(K),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},os=new ni,L1=new tt;function D1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,qd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,_,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(os)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let v=x.program;n.uniformBlockBinding(_,v)}function l(_,x){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let x=u();_.__bindingPointIndex=x;let v=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,C=v.length;S<C;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,M=P.length;y<M;y++){let D=P[y];if(p(D,S,y,E)===!0){let k=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],O=0;for(let B=0;B<N.length;B++){let z=N[B],L=b(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+O,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,x,v,E){let S=_.value,C=x+"_"+v;if(E[C]===void 0)return typeof S=="number"||typeof S=="boolean"?E[C]=S:E[C]=S.clone(),!0;{let P=E[C];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return E[C]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(_){let x=_.uniforms,v=0,E=16;for(let C=0,P=x.length;C<P;C++){let y=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,D=y.length;M<D;M++){let k=y[M],N=Array.isArray(k.value)?k.value:[k.value];for(let O=0,B=N.length;O<B;O++){let z=N[O],L=b(z),R=v%E,H=R%L.boundary,Y=R+H;v+=H,Y!==0&&E-Y<L.storage&&(v+=E-Y),k.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=L.storage}}}let S=v%E;return S>0&&(v+=E-S),_.__size=v,_.__cache={},this}function b(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wo=class{constructor(e={}){let{canvas:t=km(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=zi,this.toneMappingExposure=1;let v=this,E=!1,S=0,C=0,P=null,y=-1,M=null,D=new dt,k=new dt,N=null,O=new ge(0),B=0,z=t.width,L=t.height,R=1,H=null,Y=null,J=new dt(0,0,z,L),K=new dt(0,0,z,L),ne=!1,X=new na,ee=!1,de=!1,ce=new tt,_e=new tt,Ae=new F,De=new dt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function fe(){return P===null?R:1}let U=n;function Fe(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let V="webgl2";if(U=Fe(V,A),U===null)throw Fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let he,Ee,me,Xe,Ie,I,w,j,se,le,re,Be,ye,Re,st,pe,Ne,Ye,Oe,ve,Ke,qe,lt,G;function Me(){he=new Jb(U),he.init(),qe=new R1(U,he),Ee=new Wb(U,he,e,qe),me=new E1(U,he),Ee.reverseDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Xe=new Qb(U),Ie=new f1,I=new A1(U,he,me,Ie,Ee,qe,Xe),w=new qb(v),j=new Kb(v),se=new a0(U),lt=new Gb(U,se),le=new Zb(U,se,Xe,lt),re=new tx(U,le,se,Xe),Oe=new ex(U,Ee,I),pe=new Xb(Ie),Be=new u1(v,w,j,he,Ee,lt,pe),ye=new D1(v,Ie),Re=new p1,st=new _1(he),Ye=new Hb(v,w,j,me,re,p,c),Ne=new S1(v,re,Ee),G=new U1(U,Xe,Ee,me),ve=new Vb(U,he,Xe),Ke=new $b(U,he,Xe),Xe.programs=Be.programs,v.capabilities=Ee,v.extensions=he,v.properties=Ie,v.renderLists=Re,v.shadowMap=Ne,v.state=me,v.info=Xe}Me();let Q=new fh(v,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(A){A!==void 0&&(R=A,this.setSize(z,L,!1))},this.getSize=function(A){return A.set(z,L)},this.setSize=function(A,V,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,L=V,t.width=Math.floor(A*R),t.height=Math.floor(V*R),Z===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(z*R,L*R).floor()},this.setDrawingBufferSize=function(A,V,Z){z=A,L=V,R=Z,t.width=Math.floor(A*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,V,Z,$){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,V,Z,$),me.viewport(D.copy(J).multiplyScalar(R).round())},this.getScissor=function(A){return A.copy(K)},this.setScissor=function(A,V,Z,$){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,V,Z,$),me.scissor(k.copy(K).multiplyScalar(R).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(A){me.setScissorTest(ne=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(A=!0,V=!0,Z=!0){let $=0;if(A){let W=!1;if(P!==null){let xe=P.texture.format;W=xe===Wh||xe===Vh||xe===Gh}if(W){let xe=P.texture.type,Le=xe===yi||xe===fs||xe===ea||xe===tr||xe===kh||xe===zh,ke=Ye.getClearColor(),ze=Ye.getClearAlpha(),et=ke.r,nt=ke.g,He=ke.b;Le?(g[0]=et,g[1]=nt,g[2]=He,g[3]=ze,U.clearBufferuiv(U.COLOR,0,g)):(b[0]=et,b[1]=nt,b[2]=He,b[3]=ze,U.clearBufferiv(U.COLOR,0,b))}else $|=U.COLOR_BUFFER_BIT}V&&($|=U.DEPTH_BUFFER_BIT),Z&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Re.dispose(),st.dispose(),Ie.dispose(),w.dispose(),j.dispose(),re.dispose(),lt.dispose(),G.dispose(),Be.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ku),Q.removeEventListener("sessionend",Ju),ts.stop()};function ae(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Xe.autoReset,V=Ne.enabled,Z=Ne.autoUpdate,$=Ne.needsUpdate,W=Ne.type;Me(),Xe.autoReset=A,Ne.enabled=V,Ne.autoUpdate=Z,Ne.needsUpdate=$,Ne.type=W}function be(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let V=A.target;V.removeEventListener("dispose",Je),gt(V)}function gt(A){yt(A),Ie.remove(A)}function yt(A){let V=Ie.get(A).programs;V!==void 0&&(V.forEach(function(Z){Be.releaseProgram(Z)}),A.isShaderMaterial&&Be.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Z,$,W,xe){V===null&&(V=Ve);let Le=W.isMesh&&W.matrixWorld.determinant()<0,ke=kp(A,V,Z,$,W);me.setMaterial($,Le);let ze=Z.index,et=1;if($.wireframe===!0){if(ze=le.getWireframeAttribute(Z),ze===void 0)return;et=2}let nt=Z.drawRange,He=Z.attributes.position,pt=nt.start*et,Et=(nt.start+nt.count)*et;xe!==null&&(pt=Math.max(pt,xe.start*et),Et=Math.min(Et,(xe.start+xe.count)*et)),ze!==null?(pt=Math.max(pt,0),Et=Math.min(Et,ze.count)):He!=null&&(pt=Math.max(pt,0),Et=Math.min(Et,He.count));let Ct=Et-pt;if(Ct<0||Ct===1/0)return;lt.setup(W,$,ke,Z,ze);let _n,xt=ve;if(ze!==null&&(_n=se.get(ze),xt=Ke,xt.setIndex(_n)),W.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*fe()),xt.setMode(U.LINES)):xt.setMode(U.TRIANGLES);else if(W.isLine){let We=$.linewidth;We===void 0&&(We=1),me.setLineWidth(We*fe()),W.isLineSegments?xt.setMode(U.LINES):W.isLineLoop?xt.setMode(U.LINE_LOOP):xt.setMode(U.LINE_STRIP)}else W.isPoints?xt.setMode(U.POINTS):W.isSprite&&xt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let We=W._multiDrawStarts,ci=W._multiDrawCounts,vt=W._multiDrawCount,Xn=ze?se.get(ze).bytesPerElement:1,Ts=Ie.get($).currentProgram.getUniforms();for(let En=0;En<vt;En++)Ts.setValue(U,"_gl_DrawID",En),xt.render(We[En]/Xn,ci[En])}else if(W.isInstancedMesh)xt.renderInstances(pt,Ct,W.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ci=Math.min(Z.instanceCount,We);xt.renderInstances(pt,Ct,ci)}else xt.render(pt,Ct)};function ut(A,V,Z){A.transparent===!0&&A.side===Zt&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Ca(A,V,Z),A.side=ti,A.needsUpdate=!0,Ca(A,V,Z),A.side=Zt):Ca(A,V,Z)}this.compile=function(A,V,Z=null){Z===null&&(Z=A),f=st.get(Z),f.init(V),x.push(f),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),A!==Z&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let $=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){let ke=xe[Le];ut(ke,Z,W),$.add(ke)}else ut(xe,Z,W),$.add(xe)}),x.pop(),f=null,$},this.compileAsync=function(A,V,Z=null){let $=this.compile(A,V,Z);return new Promise(W=>{function xe(){if($.forEach(function(Le){Ie.get(Le).currentProgram.isReady()&&$.delete(Le)}),$.size===0){W(A);return}setTimeout(xe,10)}he.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let wn=null;function oi(A){wn&&wn(A)}function Ku(){ts.stop()}function Ju(){ts.start()}let ts=new Yd;ts.setAnimationLoop(oi),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(A){wn=A,Q.setAnimationLoop(A),A===null?ts.stop():ts.start()},Q.addEventListener("sessionstart",Ku),Q.addEventListener("sessionend",Ju),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,V,P),f=st.get(A,x.length),f.init(V),x.push(f),_e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(_e),de=this.localClippingEnabled,ee=pe.init(this.clippingPlanes,de),m=Re.get(A,_.length),m.init(),_.push(m),Q.enabled===!0&&Q.isPresenting===!0){let xe=v.xr.getDepthSensingMesh();xe!==null&&Pc(xe,V,-1/0,v.sortObjects)}Pc(A,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,Y),ie=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ie&&Ye.addToRenderList(m,A),this.info.render.frame++,ee===!0&&pe.beginShadows();let Z=f.state.shadowsArray;Ne.render(Z,A,V),ee===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(f.setupLights(),V.isArrayCamera){let xe=V.cameras;if(W.length>0)for(let Le=0,ke=xe.length;Le<ke;Le++){let ze=xe[Le];$u($,W,A,ze)}ie&&Ye.render(A);for(let Le=0,ke=xe.length;Le<ke;Le++){let ze=xe[Le];Zu(m,A,ze,ze.viewport)}}else W.length>0&&$u($,W,A,V),ie&&Ye.render(A),Zu(m,A,V);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,V),lt.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],ee===!0&&pe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Pc(A,V,Z,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){$&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let Le=re.update(A),ke=A.material;ke.visible&&m.push(A,Le,ke,Z,De.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let Le=re.update(A),ke=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),De.copy(Le.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(ke)){let ze=Le.groups;for(let et=0,nt=ze.length;et<nt;et++){let He=ze[et],pt=ke[He.materialIndex];pt&&pt.visible&&m.push(A,Le,pt,Z,De.z,He)}}else ke.visible&&m.push(A,Le,ke,Z,De.z,null)}}let xe=A.children;for(let Le=0,ke=xe.length;Le<ke;Le++)Pc(xe[Le],V,Z,$)}function Zu(A,V,Z,$){let W=A.opaque,xe=A.transmissive,Le=A.transparent;f.setupLightsView(Z),ee===!0&&pe.setGlobalState(v.clippingPlanes,Z),$&&me.viewport(D.copy($)),W.length>0&&Ra(W,V,Z),xe.length>0&&Ra(xe,V,Z),Le.length>0&&Ra(Le,V,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function $u(A,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new rn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?In:yi,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let xe=f.state.transmissionRenderTarget[$.id],Le=$.viewport||D;xe.setSize(Le.z,Le.w);let ke=v.getRenderTarget();v.setRenderTarget(xe),v.getClearColor(O),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ie&&Ye.render(Z);let ze=v.toneMapping;v.toneMapping=zi;let et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),ee===!0&&pe.setGlobalState(v.clippingPlanes,$),Ra(A,Z,$),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),he.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let He=0,pt=V.length;He<pt;He++){let Et=V[He],Ct=Et.object,_n=Et.geometry,xt=Et.material,We=Et.group;if(xt.side===Zt&&Ct.layers.test($.layers)){let ci=xt.side;xt.side=hn,xt.needsUpdate=!0,Qu(Ct,Z,$,_n,xt,We),xt.side=ci,xt.needsUpdate=!0,nt=!0}}nt===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}v.setRenderTarget(ke),v.setClearColor(O,B),et!==void 0&&($.viewport=et),v.toneMapping=ze}function Ra(A,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let W=0,xe=A.length;W<xe;W++){let Le=A[W],ke=Le.object,ze=Le.geometry,et=$===null?Le.material:$,nt=Le.group;ke.layers.test(Z.layers)&&Qu(ke,V,Z,ze,et,nt)}}function Qu(A,V,Z,$,W,xe){A.onBeforeRender(v,V,Z,$,W,xe),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(v,V,Z,$,A,xe),W.transparent===!0&&W.side===Zt&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,v.renderBufferDirect(Z,V,$,W,A,xe),W.side=ti,W.needsUpdate=!0,v.renderBufferDirect(Z,V,$,W,A,xe),W.side=Zt):v.renderBufferDirect(Z,V,$,W,A,xe),A.onAfterRender(v,V,Z,$,W,xe)}function Ca(A,V,Z){V.isScene!==!0&&(V=Ve);let $=Ie.get(A),W=f.state.lights,xe=f.state.shadowsArray,Le=W.state.version,ke=Be.getParameters(A,W.state,xe,V,Z),ze=Be.getProgramCacheKey(ke),et=$.programs;$.environment=A.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(A.isMeshStandardMaterial?j:w).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",Je),et=new Map,$.programs=et);let nt=et.get(ze);if(nt!==void 0){if($.currentProgram===nt&&$.lightsStateVersion===Le)return tf(A,ke),nt}else ke.uniforms=Be.getUniforms(A),A.onBeforeCompile(ke,v),nt=Be.acquireProgram(ke,ze),et.set(ze,nt),$.uniforms=ke.uniforms;let He=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=pe.uniform),tf(A,ke),$.needsLights=Hp(A),$.lightsStateVersion=Le,$.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=nt,$.uniformsList=null,nt}function ef(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Zs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function tf(A,V){let Z=Ie.get(A);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function kp(A,V,Z,$,W){V.isScene!==!0&&(V=Ve),I.resetTextureUnits();let xe=V.fog,Le=$.isMeshStandardMaterial?V.environment:null,ke=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:fn,ze=($.isMeshStandardMaterial?j:w).get($.envMap||Le),et=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,nt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,Et=!!Z.morphAttributes.color,Ct=zi;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let _n=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=_n!==void 0?_n.length:0,We=Ie.get($),ci=f.state.lights;if(ee===!0&&(de===!0||A!==M)){let Nn=A===M&&$.id===y;pe.setState($,A,Nn)}let vt=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==ci.state.version||We.outputColorSpace!==ke||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==ze||$.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==nt||We.morphTargets!==He||We.morphNormals!==pt||We.morphColors!==Et||We.toneMapping!==Ct||We.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,We.__version=$.version);let Xn=We.currentProgram;vt===!0&&(Xn=Ca($,V,W));let Ts=!1,En=!1,Ir=!1,Pt=Xn.getUniforms(),$n=We.uniforms;if(me.useProgram(Xn.program)&&(Ts=!0,En=!0,Ir=!0),$.id!==y&&(y=$.id,En=!0),Ts||M!==A){me.buffers.depth.getReversed()?(ce.copy(A.projectionMatrix),Hm(ce),Gm(ce),Pt.setValue(U,"projectionMatrix",ce)):Pt.setValue(U,"projectionMatrix",A.projectionMatrix),Pt.setValue(U,"viewMatrix",A.matrixWorldInverse);let Ri=Pt.map.cameraPosition;Ri!==void 0&&Ri.setValue(U,Ae.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,En=!0,Ir=!0)}if(W.isSkinnedMesh){Pt.setOptional(U,W,"bindMatrix"),Pt.setOptional(U,W,"bindMatrixInverse");let Nn=W.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Pt.setValue(U,"boneTexture",Nn.boneTexture,I))}W.isBatchedMesh&&(Pt.setOptional(U,W,"batchingTexture"),Pt.setValue(U,"batchingTexture",W._matricesTexture,I),Pt.setOptional(U,W,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",W._indirectTexture,I),Pt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",W._colorsTexture,I));let Lr=Z.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Oe.update(W,Z,Xn),(En||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,Pt.setValue(U,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($n.envMap.value=ze,$n.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&($n.envMapIntensity.value=V.environmentIntensity),En&&(Pt.setValue(U,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&zp($n,Ir),xe&&$.fog===!0&&ye.refreshFogUniforms($n,xe),ye.refreshMaterialUniforms($n,$,R,L,f.state.transmissionRenderTarget[A.id]),Zs.upload(U,ef(We),$n,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zs.upload(U,ef(We),$n,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pt.setValue(U,"center",W.center),Pt.setValue(U,"modelViewMatrix",W.modelViewMatrix),Pt.setValue(U,"normalMatrix",W.normalMatrix),Pt.setValue(U,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Nn=$.uniformsGroups;for(let Ri=0,Ci=Nn.length;Ri<Ci;Ri++){let nf=Nn[Ri];G.update(nf,Xn),G.bind(nf,Xn)}}return Xn}function zp(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Hp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,V,Z){Ie.get(A.texture).__webglTexture=V,Ie.get(A.depthTexture).__webglTexture=Z;let $=Ie.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){let Z=Ie.get(A);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Z=0){P=A,S=V,C=Z;let $=!0,W=null,xe=!1,Le=!1;if(A){let ze=Ie.get(A);if(ze.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(ze.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(ze.__hasExternalTextures)I.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ze.__boundDepthTexture!==He){if(He!==null&&Ie.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Le=!0);let nt=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[V])?W=nt[V][Z]:W=nt[V],xe=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?W=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?W=nt[Z]:W=nt,D.copy(A.viewport),k.copy(A.scissor),N=A.scissorTest}else D.copy(J).multiplyScalar(R).floor(),k.copy(K).multiplyScalar(R).floor(),N=ne;if(me.bindFramebuffer(U.FRAMEBUFFER,W)&&$&&me.drawBuffers(A,W),me.viewport(D),me.scissor(k),me.setScissorTest(N),xe){let ze=Ie.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,ze.__webglTexture,Z)}else if(Le){let ze=Ie.get(A.texture),et=V||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,et)}y=-1},this.readRenderTargetPixels=function(A,V,Z,$,W,xe,Le){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke){me.bindFramebuffer(U.FRAMEBUFFER,ke);try{let ze=A.texture,et=ze.format,nt=ze.type;if(!Ee.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&Z>=0&&Z<=A.height-W&&U.readPixels(V,Z,$,W,qe.convert(et),qe.convert(nt),xe)}finally{let ze=P!==null?Ie.get(P).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,V,Z,$,W,xe,Le){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(ke=ke[Le]),ke){let ze=A.texture,et=ze.format,nt=ze.type;if(!Ee.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-$&&Z>=0&&Z<=A.height-W){me.bindFramebuffer(U.FRAMEBUFFER,ke);let He=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,He),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),U.readPixels(V,Z,$,W,qe.convert(et),qe.convert(nt),0);let pt=P!==null?Ie.get(P).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,pt);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zm(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,He),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(He),U.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,Z=0){A.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-Z),W=Math.floor(A.image.width*$),xe=Math.floor(A.image.height*$),Le=V!==null?V.x:0,ke=V!==null?V.y:0;I.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Le,ke,W,xe),me.unbindTexture()},this.copyTextureToTexture=function(A,V,Z=null,$=null,W=0){A.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],V=arguments[2],W=arguments[3]||0,Z=null);let xe,Le,ke,ze,et,nt,He,pt,Et,Ct=A.isCompressedTexture?A.mipmaps[W]:A.image;Z!==null?(xe=Z.max.x-Z.min.x,Le=Z.max.y-Z.min.y,ke=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,et=Z.min.y,nt=Z.isBox3?Z.min.z:0):(xe=Ct.width,Le=Ct.height,ke=Ct.depth||1,ze=0,et=0,nt=0),$!==null?(He=$.x,pt=$.y,Et=$.z):(He=0,pt=0,Et=0);let _n=qe.convert(V.format),xt=qe.convert(V.type),We;V.isData3DTexture?(I.setTexture3D(V,0),We=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),We=U.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),We=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let ci=U.getParameter(U.UNPACK_ROW_LENGTH),vt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Xn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ts=U.getParameter(U.UNPACK_SKIP_ROWS),En=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let Ir=A.isDataArrayTexture||A.isData3DTexture,Pt=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let $n=Ie.get(A),Lr=Ie.get(V),Nn=Ie.get($n.__renderTarget),Ri=Ie.get(Lr.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<ke;Ci++)Ir&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,W,nt+Ci),A.isDepthTexture?(Pt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(V).__webglTexture,W,Et+Ci),U.blitFramebuffer(ze,et,xe,Le,He,pt,xe,Le,U.DEPTH_BUFFER_BIT,U.NEAREST)):Pt?U.copyTexSubImage3D(We,W,He,pt,Et+Ci,ze,et,xe,Le):U.copyTexSubImage2D(We,W,He,pt,Et+Ci,ze,et,xe,Le);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pt?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(We,W,He,pt,Et,xe,Le,ke,_n,xt,Ct.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(We,W,He,pt,Et,xe,Le,ke,_n,Ct.data):U.texSubImage3D(We,W,He,pt,Et,xe,Le,ke,_n,xt,Ct):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,W,He,pt,xe,Le,_n,xt,Ct.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,W,He,pt,Ct.width,Ct.height,_n,Ct.data):U.texSubImage2D(U.TEXTURE_2D,W,He,pt,xe,Le,_n,xt,Ct);U.pixelStorei(U.UNPACK_ROW_LENGTH,ci),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ts),U.pixelStorei(U.UNPACK_SKIP_IMAGES,En),W===0&&V.generateMipmaps&&U.generateMipmap(We),me.unbindTexture()},this.copyTextureToTexture3D=function(A,V,Z=null,$=null,W=0){return A.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,A=arguments[2],V=arguments[3],W=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,Z,$,W)},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){S=0,C=0,P=null,me.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}},Eo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new F,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sa=class extends Mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs,Or=new F,Gs=new F,Vs=new F,Ws=new oe,Br=new oe,$d=new tt,Ja=new F,kr=new F,Za=new F,sd=new oe,sl=new oe,rd=new oe,To=class extends wt{constructor(e=new sa){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lr(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ds(n,3,0,!1)),Hs.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;$a(Ja.set(-.5,-.5,0),Vs,a,Gs,s,r),$a(kr.set(.5,-.5,0),Vs,a,Gs,s,r),$a(Za.set(.5,.5,0),Vs,a,Gs,s,r),sd.set(0,0),sl.set(1,0),rd.set(1,1);let o=e.ray.intersectTriangle(Ja,kr,Za,!1,Or);if(o===null&&($a(kr.set(-.5,.5,0),Vs,a,Gs,s,r),sl.set(0,1),o=e.ray.intersectTriangle(Ja,Za,kr,!1,Or),o===null))return;let c=e.ray.origin.distanceTo(Or);c<e.near||c>e.far||t.push({distance:c,point:Or.clone(),uv:Oi.getInterpolation(Or,Ja,kr,Za,sd,sl,rd,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $a(i,e,t,n,s,r){Ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Ws.x-s*Ws.y,Br.y=s*Ws.x+r*Ws.y):Br.copy(Ws),i.copy(e),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4($d)}var ad=new F,od=new dt,cd=new dt,N1=new F,ld=new tt,Qa=new F,rl=new Cn,hd=new tt,al=new ar,Ao=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=of,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(s),e.ray.intersectsSphere(rl)!==!1&&(hd.copy(s).invert(),al.copy(e.ray).applyMatrix4(hd),!(this.boundingBox!==null&&al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,al)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,e),cd.fromBufferAttribute(s.attributes.skinWeight,e),ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=cd.getComponent(r);if(a!==0){let o=od.getComponent(r);ld.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(N1.copy(ad).applyMatrix4(ld),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ra=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=un,h=un,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new tt,F1=new tt,Co=class i{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:F1;ud.multiplyMatrices(o,t[r]),ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Bn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ra),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ps=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new tt,fd=new tt,eo=[],dd=new zn,O1=new tt,zr=new Ze,Hr=new Cn,ms=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,O1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),dd.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Hr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),fd.multiplyMatrices(n,Xs),zr.matrixWorld=fd,zr.raycast(e,eo);for(let a=0,o=eo.length;a<o;a++){let c=eo[a];c.instanceId=r,c.object=this,t.push(c)}eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,Hh,Jn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var aa=class extends Mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new F,Io=new F,pd=new tt,Gr=new ar,to=new Cn,ol=new F,md=new F,hr=class extends wt{constructor(e=new Rt,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Io);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;pd.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=h.getX(b),_=h.getX(b+1),x=no(this,e,Gr,c,f,_);x&&t.push(x)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),f=no(this,e,Gr,c,b,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=no(this,e,Gr,c,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=no(this,e,Gr,c,g-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Po.fromBufferAttribute(a,s),Io.fromBufferAttribute(a,r),t.distanceSqToSegment(Po,Io,ol,md)>n)return;ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new F,bd=new F,Lo=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),bd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(bd);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oa=class extends Mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new tt,dh=new ar,io=new Cn,so=new F,ur=class extends wt{constructor(e=new Rt,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;xd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=l.getX(g);so.fromBufferAttribute(u,m),vd(so,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,b=p;g<b;g++)so.fromBufferAttribute(u,g),vd(so,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(i,e,t,n,s,r,a){let o=dh.distanceSqToPoint(i);if(o<t){let c=new F;dh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Uo=class extends nn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new oe:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,c=new tt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends ca{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ro=new F,cl=new Yh,ll=new Yh,hl=new Yh,fr=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),l=ro);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),cl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),ll.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),hl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ll.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),hl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(cl.calc(c),ll.calc(c),hl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _d(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function B1(i,e){let t=1-i;return t*t*e}function k1(i,e){return 2*(1-i)*i*e}function z1(i,e){return i*i*e}function Jr(i,e,t,n){return B1(i,e)+k1(i,t)+z1(i,n)}function H1(i,e){let t=1-i;return t*t*t*e}function G1(i,e){let t=1-i;return 3*t*t*i*e}function V1(i,e){return 3*(1-i)*i*i*e}function W1(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return H1(i,e)+G1(i,t)+V1(i,n)+W1(i,s)}var No=class extends Hn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Hn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Hn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Hn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Hn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Hn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y),Jr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(_d(o,c.x,l.x,h.x,u.x),_d(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:fr,CubicBezierCurve:No,CubicBezierCurve3:mh,EllipseCurve:ca,LineCurve:Fo,LineCurve3:gh,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Bo,SplineCurve:ko}),bh=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zo[s.type]().fromJSON(s))}return this}},Vi=class extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new No(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ca(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class i extends Rt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,d=new oe,p=new F,g=new F,b=new F,m=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,b.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),c.push(p.x,p.y,p.z),b.copy(g)}for(let _=0;_<=t;_++){let x=n+_*h*s,v=Math.sin(x),E=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),o.push(d.x,d.y);let C=c[3*S+0]*v,P=c[3*S+1],y=c[3*S+0]*E;l.push(C,P,y)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let v=x+_*e.length,E=v,S=v+e.length,C=v+e.length+1,P=v+1;r.push(E,S,P),r.push(C,P,S)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Go=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,h=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,b=[],m=n/2,f=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function _(){let v=new F,E=new F,S=0,C=(t-e)/n;for(let P=0;P<=r;P++){let y=[],M=P/r,D=M*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,O=N*c+o,B=Math.sin(O),z=Math.cos(O);E.x=D*B,E.y=-M*n+m,E.z=D*z,u.push(E.x,E.y,E.z),v.set(B,C,z).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-M),y.push(g++)}b.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){let M=b[y][P],D=b[y+1][P],k=b[y+1][P+1],N=b[y][P+1];(e>0||y!==0)&&(h.push(M,D,N),S+=3),(t>0||y!==r-1)&&(h.push(D,k,N),S+=3)}l.addGroup(f,S,0),f+=S}function x(v){let E=g,S=new oe,C=new F,P=0,y=v===!0?e:t,M=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let O=k/s*c+o,B=Math.cos(O),z=Math.sin(O);C.x=y*z,C.y=m*M,C.z=y*B,u.push(C.x,C.y,C.z),d.push(0,M,0),S.x=B*.5+.5,S.y=z*.5*M+.5,p.push(S.x,S.y),g++}for(let k=0;k<s;k++){let N=E+k,O=D+k;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),P+=3}l.addGroup(f,P,v===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dr=class extends Vi{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vi().fromJSON(s))}return this}},X1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=J1(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return la(r,a,t,o,c,p,0),a}};function Qd(i,e,t,n,s){let r,a;if(s===ov(i,e,t,n)>0)for(r=e;r<t;r+=n)a=yd(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=yd(r,i[r],i[r+1],a);return a&&ic(a,a.next)&&(ua(a),a=a.next),a}function gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ic(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,s,r,a){if(!i)return;!a&&r&&tv(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Y1(i,n,s,r):q1(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),ua(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=j1(gs(i),e,t),la(i,e,t,n,s,r,2)):a===2&&K1(i,e,t,n,s,r):la(gs(i),e,t,n,s,r,1);break}}}function q1(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&js(s,o,r,c,a,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,b=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=xh(p,g,e,t,n),_=xh(b,m,e,t,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=f&&v&&v.z<=_;){if(x.x>=p&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&js(o,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&js(o,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&js(o,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&js(o,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function j1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ic(s,r)&&ep(s,n,n.next,r)&&ha(s,r)&&ha(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ua(n),ua(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function K1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sv(a,o)){let c=tp(a,o);a=gs(a,a.next),c=gs(c,c.next),la(a,e,t,n,s,r,0),la(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function J1(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Qd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(iv(l));for(s.sort(Z1),r=0;r<s.length;r++)t=$1(s[r],t);return t}function Z1(i,e){return i.x-e.x}function $1(i,e){let t=Q1(i,e);if(!t)return e;let n=tp(t,i);return gs(n,n.next),gs(t,t.next)}function Q1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&js(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ha(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&ev(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function ev(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function tv(i,e,t,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nv(s)}function nv(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function xh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function iv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function js(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rv(i,e)&&(ha(i,e)&&ha(e,i)&&av(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ic(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ic(i,e){return i.x===e.x&&i.y===e.y}function ep(i,e,t,n){let s=oo(Nt(i,e,t)),r=oo(Nt(i,e,n)),a=oo(Nt(t,n,i)),o=oo(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&ao(i,t,e)||r===0&&ao(i,n,e)||a===0&&ao(t,i,n)||o===0&&ao(t,e,n))}function ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oo(i){return i>0?1:i<0?-1:0}function rv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ep(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function av(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tp(i,e){let t=new vh(i.i,i.x,i.y),n=new vh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yd(i,e,t,n){let s=new vh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ov(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $r=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Md(e),Sd(n,e);let a=e.length;t.forEach(Md);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Sd(n,t[c]);let o=X1.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fa=class i extends Rt{constructor(e=new dr([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:cv,x,v=!1,E,S,C,P;f&&(x=f.getSpacedPoints(h),v=!0,d=!1,E=f.computeFrenetFrames(h,!1),S=new F,C=new F,P=new F),d||(m=0,p=0,g=0,b=0);let y=o.extractPoints(l),M=y.shape,D=y.holes;if(!$r.isClockWise(M)){M=M.reverse();for(let ie=0,fe=D.length;ie<fe;ie++){let U=D[ie];$r.isClockWise(U)&&(D[ie]=U.reverse())}}let N=$r.triangulateShape(M,D),O=M;for(let ie=0,fe=D.length;ie<fe;ie++){let U=D[ie];M=M.concat(U)}function B(ie,fe,U){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,U)}let z=M.length,L=N.length;function R(ie,fe,U){let Fe,he,Ee,me=ie.x-fe.x,Xe=ie.y-fe.y,Ie=U.x-ie.x,I=U.y-ie.y,w=me*me+Xe*Xe,j=me*I-Xe*Ie;if(Math.abs(j)>Number.EPSILON){let se=Math.sqrt(w),le=Math.sqrt(Ie*Ie+I*I),re=fe.x-Xe/se,Be=fe.y+me/se,ye=U.x-I/le,Re=U.y+Ie/le,st=((ye-re)*I-(Re-Be)*Ie)/(me*I-Xe*Ie);Fe=re+me*st-ie.x,he=Be+Xe*st-ie.y;let pe=Fe*Fe+he*he;if(pe<=2)return new oe(Fe,he);Ee=Math.sqrt(pe/2)}else{let se=!1;me>Number.EPSILON?Ie>Number.EPSILON&&(se=!0):me<-Number.EPSILON?Ie<-Number.EPSILON&&(se=!0):Math.sign(Xe)===Math.sign(I)&&(se=!0),se?(Fe=-Xe,he=me,Ee=Math.sqrt(w)):(Fe=me,he=Xe,Ee=Math.sqrt(w/2))}return new oe(Fe/Ee,he/Ee)}let H=[];for(let ie=0,fe=O.length,U=fe-1,Fe=ie+1;ie<fe;ie++,U++,Fe++)U===fe&&(U=0),Fe===fe&&(Fe=0),H[ie]=R(O[ie],O[U],O[Fe]);let Y=[],J,K=H.concat();for(let ie=0,fe=D.length;ie<fe;ie++){let U=D[ie];J=[];for(let Fe=0,he=U.length,Ee=he-1,me=Fe+1;Fe<he;Fe++,Ee++,me++)Ee===he&&(Ee=0),me===he&&(me=0),J[Fe]=R(U[Fe],U[Ee],U[me]);Y.push(J),K=K.concat(J)}for(let ie=0;ie<m;ie++){let fe=ie/m,U=p*Math.cos(fe*Math.PI/2),Fe=g*Math.sin(fe*Math.PI/2)+b;for(let he=0,Ee=O.length;he<Ee;he++){let me=B(O[he],H[he],Fe);ce(me.x,me.y,-U)}for(let he=0,Ee=D.length;he<Ee;he++){let me=D[he];J=Y[he];for(let Xe=0,Ie=me.length;Xe<Ie;Xe++){let I=B(me[Xe],J[Xe],Fe);ce(I.x,I.y,-U)}}}let ne=g+b;for(let ie=0;ie<z;ie++){let fe=d?B(M[ie],K[ie],ne):M[ie];v?(C.copy(E.normals[0]).multiplyScalar(fe.x),S.copy(E.binormals[0]).multiplyScalar(fe.y),P.copy(x[0]).add(C).add(S),ce(P.x,P.y,P.z)):ce(fe.x,fe.y,0)}for(let ie=1;ie<=h;ie++)for(let fe=0;fe<z;fe++){let U=d?B(M[fe],K[fe],ne):M[fe];v?(C.copy(E.normals[ie]).multiplyScalar(U.x),S.copy(E.binormals[ie]).multiplyScalar(U.y),P.copy(x[ie]).add(C).add(S),ce(P.x,P.y,P.z)):ce(U.x,U.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let fe=ie/m,U=p*Math.cos(fe*Math.PI/2),Fe=g*Math.sin(fe*Math.PI/2)+b;for(let he=0,Ee=O.length;he<Ee;he++){let me=B(O[he],H[he],Fe);ce(me.x,me.y,u+U)}for(let he=0,Ee=D.length;he<Ee;he++){let me=D[he];J=Y[he];for(let Xe=0,Ie=me.length;Xe<Ie;Xe++){let I=B(me[Xe],J[Xe],Fe);v?ce(I.x,I.y+x[h-1].y,x[h-1].x+U):ce(I.x,I.y,u+U)}}}X(),ee();function X(){let ie=s.length/3;if(d){let fe=0,U=z*fe;for(let Fe=0;Fe<L;Fe++){let he=N[Fe];_e(he[2]+U,he[1]+U,he[0]+U)}fe=h+m*2,U=z*fe;for(let Fe=0;Fe<L;Fe++){let he=N[Fe];_e(he[0]+U,he[1]+U,he[2]+U)}}else{for(let fe=0;fe<L;fe++){let U=N[fe];_e(U[2],U[1],U[0])}for(let fe=0;fe<L;fe++){let U=N[fe];_e(U[0]+z*h,U[1]+z*h,U[2]+z*h)}}n.addGroup(ie,s.length/3-ie,0)}function ee(){let ie=s.length/3,fe=0;de(O,fe),fe+=O.length;for(let U=0,Fe=D.length;U<Fe;U++){let he=D[U];de(he,fe),fe+=he.length}n.addGroup(ie,s.length/3-ie,1)}function de(ie,fe){let U=ie.length;for(;--U>=0;){let Fe=U,he=U-1;he<0&&(he=ie.length-1);for(let Ee=0,me=h+m*2;Ee<me;Ee++){let Xe=z*Ee,Ie=z*(Ee+1),I=fe+Fe+Xe,w=fe+he+Xe,j=fe+he+Ie,se=fe+Fe+Ie;Ae(I,w,j,se)}}}function ce(ie,fe,U){c.push(ie),c.push(fe),c.push(U)}function _e(ie,fe,U){De(ie),De(fe),De(U);let Fe=s.length/3,he=_.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Ve(he[0]),Ve(he[1]),Ve(he[2])}function Ae(ie,fe,U,Fe){De(ie),De(fe),De(Fe),De(fe),De(U),De(Fe);let he=s.length/3,Ee=_.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ve(Ee[0]),Ve(Ee[1]),Ve(Ee[3]),Ve(Ee[1]),Ve(Ee[2]),Ve(Ee[3])}function De(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ve(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,e.options)}},cv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,c),new oe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-u),new oe(d,1-g),new oe(b,1-f)]:[new oe(o,1-c),new oe(h,1-u),new oe(p,1-g),new oe(m,1-f)]}};function lv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,p=[],g=[],b=[],m=[];for(let f=0;f<=n;f++){let _=[],x=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let S=E/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(S+v,1-x),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let x=h[f][_+1],v=h[f][_],E=h[f+1][_],S=h[f+1][_+1];(f!==0||a>0)&&p.push(x,v,S),(f!==n-1||c<Math.PI)&&p.push(v,E,S)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(b,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vo=class i extends Rt{constructor(e=new Bo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new oe,h=new F,u=[],d=[],p=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function b(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),_(),f()}function m(x){h=e.getPointAt(x/t,h);let v=a.normals[x],E=a.binormals[x];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,P=Math.sin(C),y=-Math.cos(C);c.x=y*v.x+P*E.x,c.y=y*v.y+P*E.y,c.z=y*v.z+P*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let E=(s+1)*(x-1)+(v-1),S=(s+1)*x+(v-1),C=(s+1)*x+v,P=(s+1)*(x-1)+v;g.push(E,S,P),g.push(S,C,P)}}function _(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)l.x=x/t,l.y=v/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wo=class extends zt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},je=class extends Mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function np(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lf:r=e,o=2*t-n;break;case hf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lf:a=e,c=2*n-t;break;case hf:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+_*a[l+E]+x*a[c+E]+v*a[u+E];return r}},yh=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Mh=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&hv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=sr;var Xi=class extends Gn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ir;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Gn{};Xo.prototype.ValueTypeName="color";var Mi=class extends Gn{};Mi.prototype.ValueTypeName="number";var Sh=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Si=class extends Gn{InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Gn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ir;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Gn{};wi.prototype.ValueTypeName="vector";var qo=class{constructor(e="",t=-1,n=[],s=fm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(dv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=uv(c);c=wd(c,1,h),l=wd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Mi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,b){if(p.length!==0){let m=[],f=[];np(p,m,f,g),m.length!==0&&b.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)p[d[g].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let _=0;_!==d[g].morphTargets.length;++_){let x=d[g];m.push(x.time),f.push(x.morphTarget===b?1:0)}s.push(new Mi(".morphTargetInfluence["+b+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(wi,p+".position",d,"pos",s),n(Si,p+".quaternion",d,"rot",s),n(wi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mi;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return Xo;case"quaternion":return Si;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fv(i.type);if(i.times===void 0){let t=[],n=[];np(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},pv=new wh,Ei=class{constructor(e){this.manager=e!==void 0?e:pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},da=class extends Ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:s});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=pi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,b=0,m=new ReadableStream({start(f){_();function _(){u.read().then(({done:x,value:v})=>{if(x)f.close();else{b+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let S=0,C=h.length;S<C;S++){let P=h[S];P.onProgress&&P.onProgress(E)}f.enqueue(v),_()}},x=>{f.error(x)})}}});return new Response(m)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Bi.add(e,l);let h=pi[e];delete pi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete pi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ta("img");function c(){h(),Bi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Yo=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new Th(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},pr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jo=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ul=new tt,Ed=new F,Td=new F,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ah=class extends pa{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xs=class extends pr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ad=new tt,Vr=new F,fl=new F,Rh=class extends pa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),fl.copy(n.position),fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fl),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad)}},mr=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ch=class extends pa{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ko=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Bi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(e,c),r.manager.itemStart(e)}};var Jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Rd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Rd(){return performance.now()}var jh="\\[\\]\\.:\\/",mv=new RegExp("["+jh+"]","g"),Kh="[^"+jh+"]",gv="[^"+jh.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Kh),xv=/(WCOD+)?/.source.replace("WCOD",gv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),yv=new RegExp("^"+bv+xv+vv+_v+"$"),Mv=["material","materials","bones","map"],Ph=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Ph;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);var sc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wv=new Gi(-1,1,1,-1,0,1),Jh=class extends Rt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},Ev=new Jh,Ki=class{constructor(e){this._mesh=new Ze(Ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xr=class extends Ln{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ki(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ba=class extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ac=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new oe);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xr(sc),this.copyPass.material.blending=ei,this.clock=new Jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(a instanceof ba?n=!0:a instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oc=class extends Ln{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ip={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var vr=class i extends Ln{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new rn(r,a,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new rn(r,a,{type:In});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=ip;this.highPassUniforms=ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sc;this.copyUniforms=ji.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:us,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new Ft,this.fsQuad=new Ki(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};vr.BlurDirectionX=new oe(1,0);vr.BlurDirectionY=new oe(0,1);var sp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var cc=class extends Ln{constructor(){super();let e=sp;this.uniforms=ji.clone(e.uniforms),this.material=new Wo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function lc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Rt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=rp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let b=0;b<a[h].length;++b)p.push(a[h][b][d]);let g=rp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function rp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new At(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let b=h.getComponent(d,g);o.setComponent(d+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Zh(i,e){if(e===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ga||e===ec){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ga)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var hc=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new xu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Yi.extractUrlBase(e);a=Yi.resolveURL(l,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new da(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hp){try{a[ct.KHR_BINARY_GLTF]=new vu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new nu;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new _u(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new yu;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Mu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Tv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ge(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new gr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mr(h),l.distance=u;break;case"spot":l=new xs(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},nu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(o,o)}return Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Vt)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bu=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},xu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let b=new tt,m=new F,f=new Rn,_=new F(1,1,1),x=new ms(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,b.compose(m,f,_));for(let v in c)if(v==="_COLOR_0"){let E=c[v];x.instanceColor=new ps(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);wt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},hp="glTF",xa=12,ap={JSON:1313821514,BIN:5130562},vu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xa,r=new DataView(e,xa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===ap.JSON){let l=new Uint8Array(e,xa+a,o);this.content=n.decode(l)}else if(c===ap.BIN){let l=xa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=wu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=wu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=_r[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(p)},o,l,fn,d)})})}},yu=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},uc=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,b=g-l,m=-2*p+3*d,f=p-d,_=1-m,x=f-d+u;for(let v=0;v!==o;v++){let E=a[b+v+o],S=a[b+v+c]*h,C=a[g+v+o],P=a[g+v]*h;r[v]=_*E+x*S+m*C+f*P}return r}},Av=new Rn,Su=class extends uc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Av.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},op={9728:un,9729:yn,9984:Oh,9985:qr,9986:qs,9987:On},cp={33071:bi,33648:Qr,10497:_i},$h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rv={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Iv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lv(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=i.indices+":"+eu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+eu(i.targets[n]);return e}function eu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uv=new tt,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Yo(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new da(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return vs(r,o,s),Ti(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$h[s.type],o=_r[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$h[s.type],l=_r[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==u){let f=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,x=t.cache.get(_);x||(b=new l(o,f*p,s.count*p/h),x=new lr(b,p/h),t.cache.add(_,x)),m=new ds(x,c,d%p/h,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new At(b,c,g);if(s.sparse!==void 0){let f=$h.SCALAR,_=_r[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new _(a[1],x,s.sparse.count*f),S=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=E.length;C<P;C++){let y=E[C];if(m.setX(y,S[C*c]),c>=2&&m.setY(y,S[C*c+1]),c>=3&&m.setZ(y,S[C*c+2]),c>=4&&m.setW(y,S[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=op[d.magFilter]||yn,h.minFilter=op[d.minFilter]||On,h.wrapS=cp[d.wrapS]||_i,h.wrapT=cp[d.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new nn(b);m.needsUpdate=!0,d(m)}),t.load(Yi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ti(u,a),u.userData.mimeType=a.mimeType||Dv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new oa,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new aa,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return je}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=s[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let h=r.alphaMode||Qh.OPAQUE;if(h===Qh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Qh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ft&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ft&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ft){let u=r.emissiveFactor;o.emissive=new ge().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==Ft&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&vs(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return lp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Lv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=lp(new Rt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Cv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],f,_=l[p];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Ao(b,_):new Ze(b,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?f.geometry=Zh(f.geometry,ec):m.mode===Vn.TRIANGLE_FAN&&(f.geometry=Zh(f.geometry,ga));else if(m.mode===Vn.LINES)f=new Lo(b,_);else if(m.mode===Vn.LINE_STRIP)f=new hr(b,_);else if(m.mode===Vn.LINE_LOOP)f=new Do(b,_);else if(m.mode===Vn.POINTS)f=new ur(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Iv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ti(f,r),m.extensions&&vs(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&vs(s,u[0],r),u[0];let d=new It;r.extensions&&vs(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Vd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Gi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new tt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Co(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],b=u[3],m=u[4],f=[];for(let _=0,x=d.length;_<x;_++){let v=d[_],E=p[_],S=g[_],C=b[_],P=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let y=n._createAnimationTracks(v,E,S,C,P);if(y)for(let M=0;M<y.length;M++)f.push(y[M])}return new qo(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Uv)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ra:l.length>1?h=new It:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ti(h,r),r.extensions&&vs(n,h,r),r.matrix!==void 0){let u=new tt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&vs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Mn||d instanceof nn)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ji[r.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ji[r.path]){case Ji.weights:l=Mi;break;case Ji.rotation:l=Si;break;case Ji.position:case Ji.scale:l=wi;break;default:switch(n.itemSize){case 1:l=Mi;break;case 2:case 3:default:l=wi;break}break}let h=s.interpolation!==void 0?Rv[s.interpolation]:sr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+Ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Si?Su:uc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nv(i,e,t){let n=e.attributes,s=new zn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=Eu(_r[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let b=Eu(_r[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Cn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function lp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=wu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ti(i,e),Nv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Pv(i,e.targets,t):i})}var up=function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),x=0;x<f.length;++x){var v=f.charCodeAt(x);_[x]=v>96?v-97:v>64?v-39:v+4}for(var E=0,x=0;x<f.length;++x)_[E++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,E)}function c(f,_,x,v,E,S){var C=r.exports.sbrk,P=x+3&-4,y=C(P*v),M=C(E.length),D=new Uint8Array(r.exports.memory.buffer);D.set(E,M);var k=f(y,x,v,M,E.length);if(k==0&&S&&S(y,P,v),_.set(D.subarray(y,y+x*v)),C(y-C(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(x){var v=x.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function g(f){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(x),E=0;E<f;++E)u[E]=p(v);URL.revokeObjectURL(v)}function b(f,_,x,v,E){for(var S=u[0],C=1;C<u.length;++C)u[C].pending<S.pending&&(S=u[C]);return new Promise(function(P,y){var M=new Uint8Array(x),D=d++;S.pending+=f,S.requests[D]={resolve:P,reject:y},S.object.postMessage({id:D,count:f,size:_,source:M,mode:v,filter:E},[M.buffer])})}function m(f){a.then(function(){var _=f.data;try{var x=new Uint8Array(_.count*_.size);c(r.exports[_.mode],x,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,_,x,v,E){c(r.exports.meshopt_decodeVertexBuffer,f,_,x,v,r.exports[l[E]])},decodeIndexBuffer:function(f,_,x,v){c(r.exports.meshopt_decodeIndexBuffer,f,_,x,v)},decodeIndexSequence:function(f,_,x,v){c(r.exports.meshopt_decodeIndexSequence,f,_,x,v)},decodeGltfBuffer:function(f,_,x,v,E,S){c(r.exports[h[E]],f,_,x,v,r.exports[l[S]])},decodeGltfBufferAsync:function(f,_,x,v,E){return u.length>0?b(f,_,x,h[v],l[E]):a.then(function(){var S=new Uint8Array(f*_);return c(r.exports[h[v]],S,f,_,x,r.exports[l[E]]),S})}}}();var Fv="./shutoko/",Lt=(i,e,t)=>i<e?e:i>t?t:i,Ge=(i,e,t)=>i+(e-i)*t,yp=i=>i*i*(3-2*i),vc=(i,e,t)=>yp(Lt((t-i)/(e-i),0,1)),Au=1234567,Ut=()=>(Au=Au*16807%2147483647,(Au-1)/2147483646),Ce=(i,e)=>i+(e-i)*Ut(),ue=(i=0,e=0,t=0)=>new F(i,e,t),at=i=>document.getElementById(i),Qi={get(i,e){try{let t=localStorage.getItem("shutoko_"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("shutoko_"+i,JSON.stringify(e))}catch{}}},Zi=i=>{let e=at("lbar");e&&(e.style.width=(i*100).toFixed(0)+"%")},_s=()=>new Promise(i=>requestAnimationFrame(()=>i())),Ov="ontouchstart"in window||navigator.maxTouchPoints>1,Bv=/iPad|iPhone|Android|Mobile/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Pe=Object.assign({mode:"free",tod:"night",traffic:!0,trans:"at",quality:Bv?"low":"high",assist:!0,sound:!0,car:"ae",paint:0,pa:"start",course:"full",room:"main",laps:1},Qi.get("settings",{})),es={low:{pr:1,shadow:1024,soft:!1,bloom:!1,traffic:14,lampLights:0,lampShadows:0,headShadow:!1,density:.45,far:2600,aa:!1},mid:{pr:1.25,shadow:2048,soft:!0,bloom:!0,traffic:26,lampLights:4,lampShadows:0,headShadow:!1,density:.75,far:4200,aa:!0},high:{pr:2,shadow:4096,soft:!0,bloom:!0,traffic:40,lampLights:8,lampShadows:2,headShadow:!0,density:1,far:7e3,aa:!0}},kv=es[Pe.quality],Mp=at("gl"),on=new wo({canvas:Mp,antialias:!0,powerPreference:"high-performance",stencil:!1});on.outputColorSpace=Vt;on.toneMapping=ma;on.shadowMap.enabled=!0;on.shadowMap.type=$o;var Gt=new ia,St=new Jt(62,innerWidth/innerHeight,.1,7e3);Gt.add(St);var Sp=on.capabilities.getMaxAnisotropy(),zv=`#1,2,0,1,4,40|-136,-1067 -53,-1270
#1,2,0,1,2,40|-53,-1270 -27,-1323 2,-1396 7,-1419 11,-1499 8,-1674
#C1,2,0,1,2,50|8,-1674 7,-1964 4,-1983 -3,-2002 -44,-2081 -50,-2101 -52,-2123 -47,-2152 -38,-2173 8,-2243
#C1,2,0,1,,|8,-2243 67,-2331
#C1,1,0,1,,|67,-2331 111,-2398
#C1,0,0,0,,|111,-2398 211,-2550
#C1,-2,1,0,2,|211,-2550 245,-2596 272,-2619 295,-2630 377,-2660 399,-2673 417,-2687
#C1,0,0,0,2,50|417,-2687 450,-2722 526,-2826 661,-2959
#C1,0,0,0,,|661,-2959 669,-2970 675,-2986 684,-3042 694,-3073 709,-3098 743,-3137
#C1,-1,1,0,,|743,-3137 814,-3208
#C1,0,0,0,2,|814,-3208 869,-3263
#C1,-1,1,0,2,|869,-3263 910,-3304
#C1,0,0,0,2,|910,-3304 970,-3364
#C1,-1,1,0,,50|970,-3364 1011,-3413
#C1,0,0,0,2,50|1011,-3413 1060,-3480
#C1,0,0,0,2,50|1060,-3480 1078,-3516
#C1,0,0,0,1,50|1078,-3516 1087,-3544 1126,-3690
#C1,0,0,0,2,50|1126,-3690 1138,-3734 1143,-3831 1147,-3848 1156,-3869
#C1,-1,1,0,,|1156,-3869 1179,-3917
#C1,0,0,0,,|1179,-3917 1250,-4058
#C1,-1,1,0,,|1250,-4058 1264,-4086
#C1,0,0,0,,|1264,-4086 1302,-4161
#C1,-1,1,0,,|1302,-4161 1346,-4247
#C1,0,0,0,1,50|1346,-4247 1379,-4307
#C1,0,0,0,3,50|1379,-4307 1459,-4471
#C1,0,0,0,2,|1459,-4471 1509,-4577
#C1,2,0,1,3,50|1509,-4577 1573,-4708
#C1,2,0,1,2,50|1573,-4708 1610,-4777
#C1,2,0,1,1,50|1610,-4777 1645,-4843 1652,-4864 1652,-4881 1649,-4896 1644,-4909 1634,-4921 1614,-4932 1586,-4934 1451,-4909
#C1,2,0,1,2,50|1451,-4909 1393,-4899
#C1,3,0,1,,50|1393,-4899 1334,-4893 1289,-4895
#C1,3,0,1,2,50|1289,-4895 1240,-4904 1083,-4940 1055,-4948 1024,-4963 1002,-4983 987,-5007 939,-5139 922,-5171 847,-5281 821,-5312 797,-5336 757,-5363 665,-5409 596,-5430 543,-5448 419,-5476 383,-5488 355,-5508 298,-5563 280,-5577 260,-5588
#C1,3,0,1,2,50|260,-5588 190,-5619 103,-5675
#C1,2,0,1,2,50|103,-5675 82,-5684 59,-5689 -106,-5693 -209,-5711 -292,-5723 -323,-5724 -344,-5721 -363,-5715 -526,-5644
#C1,0,0,0,2,50|-526,-5644 -614,-5606
#C1,0,0,0,2,|-614,-5606 -707,-5557
#C1,-1,1,0,2,|-707,-5557 -832,-5491 -850,-5485 -877,-5480
#C1,0,0,0,2,|-877,-5480 -914,-5480
#C1,1,0,1,2,|-914,-5480 -1045,-5496 -1073,-5497 -1096,-5495 -1223,-5468 -1260,-5457 -1286,-5440 -1302,-5421 -1315,-5392
#C1,-1,1,0,2,|-1315,-5392 -1391,-4991 -1408,-4922 -1424,-4846 -1437,-4751 -1441,-4700 -1438,-4658 -1428,-4622 -1412,-4584
#C1,-2,1,0,2,|-1412,-4584 -1365,-4488 -1340,-4454 -1301,-4420 -1270,-4401 -1221,-4377
#C1,0,0,0,,|-1221,-4377 -1187,-4361
#C1,0,0,0,,|-1187,-4361 -1155,-4343 -1128,-4320 -1106,-4296 -1064,-4235
#C1,0,0,0,,|-1064,-4235 -1005,-4153
#C1,-1,1,0,,|-1005,-4153 -988,-4130 -974,-4100 -969,-4074 -969,-4053
#C1,-1,1,0,,|-969,-4053 -973,-4014 -986,-3971 -1066,-3816 -1114,-3731 -1193,-3636 -1225,-3606 -1242,-3594 -1267,-3583 -1342,-3560
#C1,-1,1,0,2,|-1342,-3560 -1384,-3550
#C1,0,0,0,2,|-1384,-3550 -1444,-3533 -1466,-3523 -1489,-3508
#C1,1,0,1,2,50|-1489,-3508 -1526,-3469 -1697,-3268 -1769,-3170
#C1,3,0,1,2,|-1769,-3170 -1801,-3127
#C1,3,0,1,2,|-1801,-3127 -1863,-3041 -1886,-2986 -1899,-2926 -1908,-2834 -1917,-2779
#C1,3,0,1,,|-1917,-2779 -1951,-2607
#C1,3,0,1,,|-1951,-2607 -2002,-2364 -2017,-2327 -2029,-2305 -2085,-2217 -2098,-2188 -2107,-2161 -2129,-2039 -2130,-2010 -2124,-1983 -2106,-1933 -2051,-1822 -2028,-1785 -2000,-1759 -1981,-1750 -1960,-1744 -1780,-1719 -1729,-1705
#C1,2,0,1,2,50|-1729,-1705 -1665,-1684 -1622,-1673 -1362,-1645 -1328,-1639 -1307,-1632 -1282,-1617 -1262,-1598 -1209,-1528 -1189,-1508 -1160,-1489 -1122,-1476 -1011,-1459 -964,-1458 -945,-1463 -923,-1471 -859,-1505 -838,-1514 -816,-1519 -792,-1519 -756,-1514 -552,-1471 -491,-1461
#C1,2,0,1,,50|-491,-1461 -235,-1434
#1,2,0,1,,60|-9,-1345 -233,-801
#1,2,0,1,2,60|-233,-801 -412,-357 -429,-308 -491,-161 -738,439 -788,549 -827,643 -840,693 -846,733 -872,1119
#1,1,0,1,2,60|-872,1119 -907,1636 -913,1743 -913,1784 -905,1822 -889,1860 -748,2124
#1,1,0,1,2,60|-748,2124 -740,2145 -731,2180 -725,2220 -724,2259
#1,3,0,1,,|-724,2259 -820,3443
#1,1,0,1,,|-820,3443 -843,3715 -847,3745 -854,3773 -878,3829 -1009,4070
#1,2,0,1,2,|-1009,4070 -1035,4107 -1062,4140
#1,2,0,1,2,|-1062,4140 -1089,4167 -1394,4456 -1498,4538 -1524,4570 -1541,4603 -1549,4631 -1606,4884 -1620,4928 -1680,5064 -1708,5121 -1777,5244 -1914,5471 -1927,5511 -1932,5556 -1926,5597 -1913,5632 -1900,5655 -1876,5685 -1733,5833
#1,0,0,0,2,|-1733,5833 -1645,5922
#1,0,0,0,2,|-1645,5922 -1618,5949 -1579,5997 -1540,6056 -1518,6100 -1114,7065
#1,1,0,1,3,|-1114,7065 -1099,7101
#1,2,0,1,2,|-1099,7101 -1012,7308
#1,0,0,0,2,|-1012,7308 -996,7347 -976,7411 -967,7476 -970,7549 -993,7676
#1,1,0,1,2,|-993,7676 -1001,7716
#1,3,0,1,2,|-1001,7716 -1017,7818
#1,3,0,1,3,|-1017,7818 -1022,7890
#1,3,0,1,2,|-1022,7890 -1017,7954 -1006,8006 -981,8079 -957,8127 -926,8175 -822,8306 -752,8399
#B,2,0,1,3,80|-44,7700 -379,6386 -407,6266 -428,6139 -435,6037 -435,5767
#B,1,0,0,3,80|-435,5767 -438,5119
#B,0,0,0,3,80|-438,5119 -433,4730 -420,4369 -430,4026
#B,0,0,0,3,70|-430,4026 -430,3796
#B,0,0,0,3,70|-430,3796 -430,3573
#B,0,0,0,3,70|-430,3573 -426,3428 -423,3394 -413,3320 -395,3254 -371,3192 -340,3135 -302,3079 -253,3020 -183,2947
#B,0,0,0,,70|-183,2947 -139,2905
#B,-1,1,0,,70|-139,2905 825,1994
#B,0,0,0,3,70|825,1994 862,1959
#B,0,0,0,3,80|862,1959 1133,1702 1192,1650
#B,0,0,0,3,80|1192,1650 1221,1625
#B,0,0,0,3,80|1221,1625 1270,1587 1824,1217
#B,0,0,0,3,80|1824,1217 1966,1122
#B,1,0,1,3,80|1966,1122 2522,753
#11,4,0,1,2,|1924,698 1857,597 1823,551 1777,504 1746,478 1695,446 1642,421 1589,405 1536,396 1485,394 1426,398 1357,410 1309,422 1213,456 993,552 925,574 898,579 855,583 810,580 783,575
#11,4,0,1,2,|783,575 743,564 647,529 -77,245
#11,4,0,1,2,|-77,245 -120,219 -153,190 -170,169 -185,143 -199,101 -203,74 -205,29 -208,-422
#11,4,0,1,2,|-208,-422 -208,-528 -212,-578 -221,-613 -250,-688
#11,3,0,1,2,40|-250,-688 -259,-728 -260,-755 -257,-780 -245,-816 -178,-977
#11,2,0,1,2,40|-178,-977 -136,-1067`,Dn={x0:-3800,z0:-7400,cell:50,nx:160,nz:352,rle:"141.1.18,140.2.18,140.1.19,160,160,160,138.1.21,137.2.21,137.1.22,137.1.22,136.2.22,136.1.23,160,160,134.2.24,134.1.25,133.2.25,132.2.26,132.2.26,131.2.27,131.1.28,160,160,160,128.1.31,160,160,160,160,127.2.31,127.2.31,127.2.31,127.2.31,160,54.1.105,54.3.103,55.1.13.2.59.1.29,69.2.58.3.28,130.3.27,64.1.65.4.26,63.2.66.3.26,132.2.26,160,64.1.69.2.24,49.2.12.2.70.1.24,49.2.13.1.70.2.23,135.2.23,134.3.23,134.3.23,134.3.23,76.1.1.1.55.3.23,133.4.23,134.1.25,49.1.84.1.25,49.2.80.2.27,50.2.78.3.27,50.3.77.3.27,51.3.76.2.28,52.3.74.2.29,53.2.74.1.30,54.2.104,55.2.103,55.3.3.2.2.1.94,56.2.3.2.97,126.2.32,126.2.32,74.1.85,73.2.85,125.1.34,124.3.33,124.3.33,124.3.33,122.5.33,122.6.32,121.7.32,121.6.33,121.2.2.2.33,116.1.43,116.3.41,115.4.41,115.3.42,115.2.43,114.3.43,114.3.43,114.3.43,115.1.44,160,160,112.2.15.3.28,112.3.12.6.27,110.4.12.8.26,109.4.13.8.26,109.3.14.9.25,107.5.14.10.24,105.6.15.11.23,103.7.16.12.22,103.6.17.13.21,103.5.18.9.2.2.21,103.4.15.2.4.5.27,99.5.18.2.5.3.28,98.6.17.3.5.3.10.1.17,97.6.26.2.29,97.4.59,97.3.18.1.41,89.3.26.1.41,88.4.68,87.5.2.1.19.2.44,85.6.2.3.17.2.14.1.30,84.6.3.2.34.1.30,83.6.40.1.30,82.8.19.1.19.1.30,85.7.17.1.18.4.18.2.8,84.9.14.1.19.5.28,84.10.12.2.18.6.28,84.5.3.2.31.7.28,83.6.35.8.22.1.5,83.6.33.10.22.2.2.2,83.6.32.12.22.5,82.7.10.2.20.13.22.4,83.6.9.3.20.13.22.4,82.8.7.3.17.1.4.11.24.3,79.2.1.8.5.4.17.3.6.6.26.2.1,78.12.4.4.17.5.5.5.27.2.1,77.13.3.5.16.8.3.3.30.2,77.20.17.9.2.2.33,77.17.16.2.1.11.23.1.12,77.16.16.4.1.10.14.2.6.3.11,76.17.15.4.5.6.16.2.4.3.12,76.6.2.10.12.7.4.5.17.3.3.1.14,77.18.10.10.2.4.18.5.16,77.19.8.15.20.5.16,76.20.7.14.22.5.16,75.22.4.15.22.5.17,75.23.2.16.21.7.16,74.41.20.9.16,74.39.21.11.15,74.38.23.2.1.7.15,76.35.27.6.16,77.6.1.26.20.1.8.5.16,77.6.1.25.19.3.9.3.17,77.31.19.6.27,77.6.5.18.20.6.28,77.8.3.17.24.1.30,77.28.55,63.1.13.29.54,77.30.13.3.37,77.30.10.2.3.1.37,77.31.8.7.37,77.32.5.7.39,77.33.3.8.39,77.18.2.14.3.6.40,77.19.1.15.4.3.41,69.1.7.34.49,67.4.7.32.50,67.4.7.3.1.28.50,68.2.2.7.6.18.6.1.46.4,55.1.9.16.6.11.54.8,64.22.1.10.4.1.49.9,63.27.3.3.3.3.7.1.41.9,62.27.5.2.1.6.6.3.39.9,63.27.4.4.1.5.5.3.39.9,63.24.2.2.1.3.5.5.46.9,62.6.6.12.3.5.6.6.45.9,62.5.8.12.1.6.5.7.45.9,62.5.8.19.2.11.5.2.37.9,62.4.9.32.43.10,63.2.10.18.1.13.8.1.34.10,63.1.11.7.1.23.9.1.33.11,63.1.11.7.1.22.44.11,63.2.10.28.47.10,63.1.11.27.48.10,63.1.11.26.17.2.30.10,62.3.10.25.19.1.30.10,62.3.10.23.21.2.14.1.15.9,62.3.10.13.1.7.23.3.12.2.15.9,62.3.10.20.25.1.9.7.14.9,62.3.10.19.36.8.14.8,62.3.10.17.32.1.6.7.14.8,61.4.10.16.31.3.7.7.13.8,60.5.10.15.30.4.9.7.12.8,59.5.12.14.30.3.10.7.11.9,60.4.12.14.28.5.11.7.10.9,60.4.12.14.27.6.12.7.8.10,61.2.12.15.26.7.12.7.7.11,53.1.8.1.12.15.26.8.12.7.6.11,52.1.9.2.11.15.26.9.12.7.4.12,62.2.11.15.26.9.12.7.4.12,62.1.12.15.26.10.12.7.2.13,52.1.22.14.28.10.12.21,75.14.29.9.12.21,62.2.12.12.30.10.12.20,62.2.12.11.32.10.12.19,53.2.7.2.12.10.4.3.27.9.12.19,53.2.21.9.5.4.26.10.12.18,54.1.20.9.6.4.27.10.11.18,66.17.7.4.28.9.12.17,65.17.9.3.2.3.23.10.12.16,66.15.4.9.3.3.23.10.11.16,69.2.2.7.3.12.2.3.24.9.11.16,74.5.3.20.22.10.9.17,75.3.3.21.23.9.9.17,80.13.1.9.23.9.7.18,79.10.2.2.1.10.22.10.5.19,79.10.2.14.22.10.4.19,61.2.16.26.23.9.3.20,61.2.17.26.22.10.2.20,80.27.22.31,80.28.22.30,81.27.22.9.2.19,81.28.22.8.2.19,81.17.2.10.22.8.2.18,81.29.22.8.2.18,82.29.22.8.2.17,82.29.23.8.2.15.1,82.30.22.8.2.13.3,60.2.21.30.22.8.1.12.4,60.2.21.19.2.9.22.9.1.9.6,83.31.20.19.7,83.32.18.18.9,83.22.1.9.18.17.10,84.32.16.15.13,85.32.15.14.14,85.17.2.13.16.12.15,86.16.2.14.15.11.16,86.16.3.14.11.2.1.11.16,59.2.26.32.10.4.1.9.17,59.2.27.32.8.6.1.8.17,58.2.28.33.7.6.2.6.18,58.2.29.33.5.8.1.5.19,57.2.31.32.5.14.19,56.3.31.33.3.15.19,46.2.8.2.33.32.3.11.1.2.20,46.1.9.1.34.47.22,45.1.46.46.22,92.46.22,44.1.48.45.22,43.2.49.43.18.2.3,43.2.49.42.17.5.2,43.1.10.2.39.40.17.6.2,42.2.10.2.40.39.15.9.1,42.2.10.2.40.38.14.10.2,42.2.10.2.41.37.13.7.4.1.1,53.3.41.36.14.5.6.2,53.2.43.34.15.4.6.3,53.2.44.33.11.1.14.2,99.33.9.4.15,100.31.8.6.15,100.31.7.7.15,100.32.4.7.17,101.32.2.7.18,101.39.20,102.37.21,103.35.22,53.2.48.34.23,53.3.48.33.23,53.5.46.32.24,53.5.47.30.2.4.19,53.5.48.36.18,53.5.48.37.17,48.2.3.5.48.24.3.11.16,45.4.5.3.48.24.3.13.15,42.4.8.3.47.24.3.15.14,42.1.11.3.46.45.12,36.2.17.3.44.47.11,35.4.16.3.43.49.10,35.3.17.3.42.53.7,35.3.17.3.42.23.2.30.5,35.3.18.2.43.21.2.32.4,35.3.64.6.3.10.2.34.3,35.3.20.1.44.2.8.7.2.36.2,36.3.18.3.54.5.2.39,36.3.19.2.55.3.2.40,36.3.19.2.59.41,37.1.21.1.58.42,60.1.23.2.32.42,60.2.57.41,59.3.58.40,60.3.23.1.35.38,60.3.22.2.4.3.29.37,60.3.22.9.30.36,61.3.21.9.31.35,61.3.22.7.32.35,62.2.22.6.33.35,62.3.20.6.32.26.1.10,62.3.57.38,61.5.18.2.36.38,61.5.16.5.35.38,61.5.15.7.33.39,61.4.3.2.4.86,61.3.3.3.4.86,57.2.7.4.5.85,45.4.8.1.7.5.5.85,44.8.13.6.4.10.4.71,45.7.13.7.3.8.17.60,45.6.15.6.28.60,44.6.16.5.28.60.1,44.6.17.4.28.60.1,45.4.18.3.28.62,45.4.18.3.27.63,46.4.17.3.27.63,47.3.17.4.25.64,47.3.18.3.25.64,48.3.17.3.24.65,49.2.18.3.22.22.7.37,51.2.12.1.3.3.21.14.17.36,52.2.11.2.2.3.21.8.23.36,53.1.14.5.19.4.28.36,65.9.17.4.30.35,64.11.16.3.31.35,59.1.3.13.14.4.32.34,59.19.11.4.33.34,59.21.9.3.35.33,59.22.8.3.36.32,60.23.6.2.37.32,60.24.45.31,62.26.42.30,62.27.41.30,64.8.3.13.43.29,65.5.7.10.44.29,66.3.9.9.45.28,66.2.11.7.47.27,80.5.48.27,80.5.49.26,63.2.16.3.50.26,62.3.70.25,62.3.71.24,62.2.72.24,137.23,62.1.74.23,61.3.74.22,61.3.75.21,61.2.76.21,139.21,140.20,141.19,141.19,142.18,142.18,143.17,144.16,144.16,145.15,145.15,146.14,146.14,147.13,147.13,148.12,149.11,149.11,150.10,150.10"},Hv=[{id:"heiwajima",name:"\u5E73\u548C\u5CF6PA",lat:35.58426,lon:139.74379},{id:"oi",name:"\u5927\u4E95PA",lat:35.59264,lon:139.755},{id:"shibaura",name:"\u829D\u6D66PA",lat:35.64394,lon:139.75757}].map(i=>Object.assign(i,{x:(i.lon-139.76)*111320*Math.cos(35.64*Math.PI/180),z:-(i.lat-35.64)*111320})),Ac={c1:{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA\uFF08\u5185\u56DE\u308A\uFF09",ways:[2,54],km:13.8},wangan:{name:"\u6E7E\u5CB8\u30FB\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",ways:[55,91],km:21.6},full:{name:"\u30D5\u30EB\u30B3\u30FC\u30B9\uFF08C1\uFF0B\u7FBD\u7530\uFF0B\u6E7E\u5CB8\uFF0B\u53F0\u5834\uFF09",ways:[0,91],km:36.7}},Gv={C1:0,11:1,B:2,1:3},Vv=zv.trim().split(`
`).map(i=>{let[e,t]=i.split("|"),[n,s,r,a,o,c]=e.slice(1).split(",");return{ref:n,layer:+s,tunnel:r==="1",bridge:a==="1",lanes:+o||(n==="B"?3:2),maxspeed:+c||0,pts:t.trim().split(" ").map(l=>l.split(",").map(Number))}}),Ma=(()=>{let i=new Uint8Array(Dn.nx*Dn.nz);return Dn.rle.split(",").forEach((e,t)=>{let n=0,s=0;for(let r of e.split(".")){for(let a=0;a<+r;a++)i[t*Dn.nx+n++]=s;s^=1}}),i})();function _c(i,e){let t=Math.floor((i-Dn.x0)/Dn.cell),n=Math.floor((e-Dn.z0)/Dn.cell);return t<0||n<0||t>=Dn.nx||n>=Dn.nz?i>3e3&&e>-2e3:Ma[n*Dn.nx+t]===1}var ii=(i,e)=>!_c(i,e),Hu=Ac[Pe.course]?Pe.course:"full";function Wv(i){return i.tunnel?i.ref==="B"?-18:-9:i.layer>=4&&i.ref==="11"?46:i.layer>=1?7+i.layer*5:i.layer<0?-7:i.ref==="C1"?-6.5:1.5}var fc=(()=>{let[i,e]=Ac[Hu].ways,t=Vv.slice(i,e+1),n=[],s=(a,o,c,l)=>{let h=n[n.length-1];h&&Math.hypot(h[0]-a,h[1]-o)<4||n.push([a,o,Wv(c),c.lanes,Gv[c.ref]??0,l])},r=(a,o)=>{let c=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return[(o[0]-a[0])/c,(o[1]-a[1])/c]};return t.forEach((a,o)=>{let c=a.tunnel?"t":a.ref==="11"&&a.layer>=4&&_c(a.pts[0][0],a.pts[0][1])&&_c(a.pts[a.pts.length-1][0],a.pts[a.pts.length-1][1])?"b":"";for(let v=0;v<a.pts.length-1;v++){let E=a.pts[v],S=a.pts[v+1],C=Math.hypot(S[0]-E[0],S[1]-E[1]),P=Math.max(1,Math.round(C/60));for(let y=0;y<P;y++)s(Ge(E[0],S[0],y/P),Ge(E[1],S[1],y/P),a,c)}let l=t[(o+1)%t.length],h=a.pts[a.pts.length-1],u=l.pts[0],d=Math.hypot(u[0]-h[0],u[1]-h[1]);if(d<2)return;let p=r(a.pts[a.pts.length-2],h),g=r(u,l.pts[1]),b=Lt(d*.55,60,260),m=[h[0]+p[0]*b,h[1]+p[1]*b],f=[u[0]-g[0]*b,u[1]-g[1]*b],_=Math.max(4,Math.round((d+b)/20)),x=Object.assign({},l,{tunnel:!1,layer:Math.max(1,a.layer,l.layer),ref:l.ref});for(let v=0;v<=_;v++){let E=v/_,S=1-E,C=S*S*S*h[0]+3*S*S*E*m[0]+3*S*E*E*f[0]+E*E*E*u[0],P=S*S*S*h[1]+3*S*S*E*m[1]+3*S*E*E*f[1]+E*E*E*u[1];s(C,P,E<.5?Object.assign({},a,{tunnel:!1,layer:Math.max(1,a.layer)}):x,"")}}),n})(),Tr=[{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA",short:"C1",limit:50,laneW:3.25,shL:.8,shR:.6,lamp:0},{name:"11 \u53F0\u5834\u7DDA",short:"11",limit:60,laneW:3.5,shL:1.2,shR:.8,lamp:1},{name:"B \u6E7E\u5CB8\u7DDA",short:"B",limit:80,laneW:3.6,shL:2.6,shR:1,lamp:1},{name:"1 \u7FBD\u7530\u7DDA",short:"1",limit:60,laneW:3.4,shL:1,shR:.7,lamp:0}],Xv=Hv.map(i=>({id:i.id,name:i.name,x:i.x,z:i.z,len:220,w:24})),q=(()=>{let i=fc.length,e=new fr(fc.map(L=>ue(L[0],L[2],L[1])),!0,"centripetal"),t=[],n=30;for(let L=0;L<i;L++){let R=fc[L],H=fc[(L+1)%i];for(let Y=0;Y<n;Y++){let J=Y/n,K=e.getPoint((L+J)/i),ne=yp(J),X=Tr[R[4]],ee=Tr[H[4]],de=R[3],ce=H[3],_e=Ge(X.laneW,ee.laneW,ne),Ae=Ge(X.shL,ee.shL,ne),De=Ge(X.shR,ee.shR,ne),Ve=Ge(de,ce,ne);t.push({p:K,laneW:_e,shL:Ae,shR:De,lanesF:Ve,lanes:J<.5?de:ce,zone:J<.5?R[4]:H[4],tunnel:R[5]==="t"&&H[5]==="t",bridge:R[5]==="b"&&H[5]==="b",cp:L+J})}}let s=0;t[0].s=0;for(let L=1;L<=t.length;L++){let R=t[L-1],H=t[L%t.length];s+=Math.hypot(H.p.x-R.p.x,H.p.y-R.p.y,H.p.z-R.p.z),L<t.length&&(H.s=s)}let r=s,o=Math.floor(r/2),c=r/o,l=new Float32Array(o*3),h=new Float32Array(o*3),u=new Float32Array(o*3),d=new Float32Array(o),p=new Float32Array(o),g=new Float32Array(o),b=new Float32Array(o),m=new Uint8Array(o),f=new Uint8Array(o),_=new Uint8Array(o),x=new Uint8Array(o),v=0;for(let L=0;L<o;L++){let R=L*c;for(;v<t.length-1&&t[v+1].s<R;)v++;let H=t[v],Y=t[(v+1)%t.length],J=v+1<t.length?Y.s:r,K=(R-H.s)/Math.max(1e-6,J-H.s);l[L*3]=Ge(H.p.x,Y.p.x,K),l[L*3+1]=Ge(H.p.y,Y.p.y,K),l[L*3+2]=Ge(H.p.z,Y.p.z,K),p[L]=H.laneW,g[L]=H.shL,b[L]=H.shR,d[L]=H.laneW*H.lanesF+H.shL+H.shR,m[L]=H.lanes,f[L]=H.zone,_[L]=H.tunnel?1:0,x[L]=H.bridge?1:0}for(let L=0;L<o;L++)x[L]=f[L]===1&&l[L*3+1]>40&&_c(l[L*3],l[L*3+2])?1:0;{let L=new Float32Array(o),R=new Float32Array(o),H=70,Y=[];for(let K=-H;K<=H;K++)Y.push(Math.exp(-(K*K)/(2*(H/2.2)**2)));for(let K=0;K<o;K++)L[K]=l[K*3+1];for(let K=0;K<o;K++){let ne=0,X=0;for(let ee=-H;ee<=H;ee++){let de=Y[ee+H];ne+=L[(K+ee+o)%o]*de,X+=de}R[K]=ne/X}for(let K=0;K<o;K++)_[K]&&(R[K]=Math.min(R[K],L[K]+3)),x[K]&&(R[K]=Math.max(R[K],L[K]-2));let J=.06*c;for(let K=0;K<3;K++){for(let ne=1;ne<o*1.2;ne++){let X=(ne-1)%o,ee=ne%o;R[ee]=Lt(R[ee],R[X]-J,R[X]+J)}for(let ne=o*1.2;ne>0;ne--){let X=Math.ceil(ne)%o,ee=(Math.ceil(ne)-1+o)%o;R[ee]=Lt(R[ee],R[X]-J,R[X]+J)}}for(let K=0;K<o;K++)l[K*3+1]=R[K]}for(let L=0;L<o;L++){let R=(L-1+o)%o,H=(L+1)%o,Y=l[H*3]-l[R*3],J=l[H*3+1]-l[R*3+1],K=l[H*3+2]-l[R*3+2],ne=Math.hypot(Y,J,K);Y/=ne,J/=ne,K/=ne,h[L*3]=Y,h[L*3+1]=J,h[L*3+2]=K;let X=Math.hypot(Y,K);u[L*3]=-K/X,u[L*3+1]=0,u[L*3+2]=Y/X}let E=new Float32Array(o);for(let L=0;L<o;L++){let R=(L-3+o)%o,H=(L+3)%o,Y=Math.atan2(h[R*3],h[R*3+2]),K=Math.atan2(h[H*3],h[H*3+2])-Y;for(;K>Math.PI;)K-=2*Math.PI;for(;K<-Math.PI;)K+=2*Math.PI;E[L]=K/(6*c)}let S=40,C=new Map;for(let L=0;L<o;L++){let R=Math.floor(l[L*3]/S)+","+Math.floor(l[L*3+2]/S),H=C.get(R);H||C.set(R,H=[]),H.push(L)}function P(L,R,H=1){let Y=Math.floor(L/S),J=Math.floor(R/S),K=-1,ne=1e18;for(let X=-H;X<=H;X++)for(let ee=-H;ee<=H;ee++){let de=C.get(Y+X+","+(J+ee));if(de)for(let ce of de){let _e=l[ce*3]-L,Ae=l[ce*3+2]-R,De=_e*_e+Ae*Ae;De<ne&&(ne=De,K=ce)}}return[K,Math.sqrt(ne)]}function y(L,R,H=2){let Y=Math.floor(L/S),J=Math.floor(R/S),K=1e9;for(let ne=-H;ne<=H;ne++)for(let X=-H;X<=H;X++){let ee=C.get(Y+ne+","+(J+X));if(ee)for(let de of ee){let ce=l[de*3]-L,_e=l[de*3+2]-R,Ae=Math.sqrt(ce*ce+_e*_e)-d[de]*.5-O[de];Ae<K&&(K=Ae)}}return K}let M={i:0,f:0,s:0,d:0,y:0};function D(L,R,H,Y=M){let J=H,K=1e18;for(let he=-12;he<=12;he++){let Ee=(H+he+o)%o,me=l[Ee*3]-L,Xe=l[Ee*3+2]-R,Ie=me*me+Xe*Xe;Ie<K&&(K=Ie,J=Ee)}if(K>400){let he=P(L,R,2);he[0]>=0&&(J=he[0])}let ne=h[J*3],X=h[J*3+2],ee=Math.hypot(ne,X),de=L-l[J*3],ce=R-l[J*3+2],_e=(de*ne+ce*X)/ee,Ae=J;_e<0&&(Ae=(J-1+o)%o,_e+=c);let De=(Ae+1)%o,Ve=Lt(_e/c,0,1),ie=Ge(u[Ae*3],u[De*3],Ve),fe=Ge(u[Ae*3+2],u[De*3+2],Ve),U=Ge(l[Ae*3],l[De*3],Ve),Fe=Ge(l[Ae*3+2],l[De*3+2],Ve);return Y.i=Ae,Y.f=Ve,Y.s=(Ae+Ve)*c,Y.d=(L-U)*ie+(R-Fe)*fe,Y.y=Ge(l[Ae*3+1],l[De*3+1],Ve),Y}function k(L,R,H=ue()){L=(L%r+r)%r;let Y=L/c,J=Math.floor(Y)%o,K=(J+1)%o,ne=Y-Math.floor(Y);return H.set(Ge(l[J*3],l[K*3],ne)+Ge(u[J*3],u[K*3],ne)*R,Ge(l[J*3+1],l[K*3+1],ne),Ge(l[J*3+2],l[K*3+2],ne)+Ge(u[J*3+2],u[K*3+2],ne)*R),H}let N=L=>Math.floor((L%r+r)%r/c)%o,O=new Float32Array(o),B=Xv.map(L=>{let[R,H]=P(L.x,L.z,4);if(R<0||H>120)return null;let Y=R*c-40,J=L.len/2,K=Object.assign({},L,{c:Y,s0:Y-J,s1:Y+J,taper:45});for(let ne=0;ne<o;ne++){let X=ne*c,ee=vc(K.s0,K.s0+K.taper,X)*(1-vc(K.s1-K.taper,K.s1,X));ee>0&&(O[ne]=Math.max(O[ne],ee*L.w))}return K}).filter(Boolean);return{n:o,L:r,step:c,P:l,T:h,R:u,W:d,LW:p,SHL:g,SHR:b,LN:m,ZN:f,TUN:_,BRG:x,K:E,PADL:O,PAS:B,nearestIdx:P,roadClear:y,project:D,at:k,idxOf:N,laneCenter:(L,R)=>-d[L]/2+g[L]+p[L]*(R+.5),curve:e}})();function Yt(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function jt(i,e=!0,t=!0){let n=new Uo(i);return e&&(n.wrapS=n.wrapT=_i),n.anisotropy=Sp,t&&(n.colorSpace=Vt),n.generateMipmaps=!0,n.minFilter=On,n}function ys(i,e,t,n,s,r=9e3,a=1.6){i.fillStyle=n,i.fillRect(0,0,e,t);for(let o=0;o<r;o++){let c=Math.floor(Ce(-s,s));i.fillStyle=`rgba(${c>0?255:0},${c>0?255:0},${c>0?255:0},${Math.abs(c)/255})`;let l=Ce(.6,a);i.fillRect(Ce(0,e),Ce(0,t),l,l)}}var mt={};function qv(){{let[i,e]=Yt(512,1024);ys(e,512,1024,"#3b3c3e",20,9e4,1.6);for(let o=0;o<6;o++)e.fillStyle=`rgba(${Ut()<.5?"20,20,22":"70,70,72"},${Ce(.06,.14)})`,e.fillRect(Ce(0,480),Ce(0,1e3),Ce(30,120),Ce(40,200));for(let o=0;o<30;o++){e.strokeStyle="rgba(15,15,15,.35)",e.lineWidth=Ce(.6,1.4),e.beginPath();let c=Ce(0,512),l=Ce(0,1024);e.moveTo(c,l);for(let h=0;h<8;h++)c+=Ce(-14,14),l+=Ce(-20,20),e.lineTo(c,l);e.stroke()}let t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(0,0,0,.25)"),t.addColorStop(.06,"rgba(0,0,0,0)"),t.addColorStop(.94,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=t,e.fillRect(0,0,512,1024),mt.asphalt=jt(i);let[n,s]=Yt(256,512);ys(s,256,512,"#808080",90,3e4,2),mt.asphaltBump=jt(n,!0,!1);let[r,a]=Yt(256,512);ys(a,256,512,"#d0d0d0",70,12e3,6),mt.asphaltRough=jt(r,!0,!1)}{let[i,e]=Yt(512,512);ys(e,512,512,"#9a9893",26,4e4,2);for(let s=0;s<70;s++){let r=Ce(0,512),a=Ce(2,14),o=e.createLinearGradient(0,0,0,512);o.addColorStop(0,`rgba(40,38,34,${Ce(.1,.3)})`),o.addColorStop(Ce(.3,1),"rgba(40,38,34,0)"),e.fillStyle=o,e.fillRect(r,0,a,512)}e.fillStyle="rgba(0,0,0,.35)";for(let s=0;s<512;s+=128)e.fillRect(s,0,2,512);mt.concrete=jt(i);let[t,n]=Yt(256,256);ys(n,256,256,"#808080",60,14e3,2.5),mt.concreteBump=jt(t,!0,!1)}{let[i,e]=Yt(256,256);e.fillStyle="#8d949a",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=16)e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,t,256,3),e.fillStyle="rgba(0,0,0,.18)",e.fillRect(0,t+12,256,4);e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,6,256),mt.panel=jt(i)}{let[i,e]=Yt(128,128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(.7,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),mt.pool=jt(i,!1);let[n,s]=Yt(128,128),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.6,"rgba(0,0,0,.45)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),mt.blob=jt(n,!1)}{let[t,n]=Yt(1024,1024);ys(n,1024,1024,"#57585a",22,5e4,3);for(let l=0;l<40;l++)n.fillStyle=["#6c6d6e","#4d5048","#5f625d","#3f4a3a"][Math.floor(Ut()*4)],n.globalAlpha=.6,n.fillRect(32*6.4+Ce(0,110*6.4),32*6.4+Ce(0,110*6.4),Ce(10,40)*6.4,Ce(10,40)*6.4);n.globalAlpha=1,n.fillStyle="#2c2d2f",n.fillRect(0,0,1024,32*6.4),n.fillRect(0,0,32*6.4,1024),n.fillStyle="#8a8a86",n.fillRect(0,32*6.4-4*6.4,1024,4*6.4),n.fillRect(32*6.4-4*6.4,0,4*6.4,1024),n.fillRect(0,0,1024,4*6.4),n.fillRect(0,0,4*6.4,1024),n.strokeStyle="#c9c6b8",n.lineWidth=.18*6.4,n.setLineDash([3*6.4,4*6.4]);for(let l of[11,21])n.beginPath(),n.moveTo(0,l*6.4),n.lineTo(1024,l*6.4),n.stroke(),n.beginPath(),n.moveTo(l*6.4,0),n.lineTo(l*6.4,1024),n.stroke();n.setLineDash([]),n.strokeStyle="#d6b540",n.lineWidth=.25*6.4,n.beginPath(),n.moveTo(0,16*6.4),n.lineTo(1024,16*6.4),n.stroke(),n.beginPath(),n.moveTo(16*6.4,0),n.lineTo(16*6.4,1024),n.stroke(),n.fillStyle="#d8d8d2";for(let l=5;l<28;l+=2)n.fillRect(33*6.4,l*6.4,5*6.4,1*6.4),n.fillRect(l*6.4,33*6.4,1*6.4,5*6.4);mt.city=jt(t);let[s,r]=Yt(512,512),a=512/160;r.fillStyle="#000",r.fillRect(0,0,512,512);for(let l=0;l<160;l+=12)for(let h of[3,29]){let u=r.createRadialGradient(l*a,h*a,0,l*a,h*a,9*a);u.addColorStop(0,"rgba(255,170,90,.9)"),u.addColorStop(1,"rgba(255,170,90,0)"),r.fillStyle=u,r.fillRect((l-9)*a,(h-9)*a,18*a,18*a);let d=r.createRadialGradient(h*a,l*a,0,h*a,l*a,9*a);d.addColorStop(0,"rgba(255,190,120,.9)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect((h-9)*a,(l-9)*a,18*a,18*a)}for(let l=0;l<26;l++)r.fillStyle=`hsla(${Ce(20,220)},80%,70%,${Ce(.4,.9)})`,r.fillRect(Ce(34,156)*a,(Ut()<.5?34:33)*a,Ce(3,9)*a,1.2*a);mt.cityE=jt(s);let[o,c]=Yt(512,512);ys(c,512,512,"#77797a",22,3e4,3),c.strokeStyle="rgba(230,200,60,.7)",c.lineWidth=3;for(let l=0;l<512;l+=64)c.beginPath(),c.moveTo(l,0),c.lineTo(l,512),c.stroke();c.fillStyle="rgba(30,30,30,.4)";for(let l=0;l<18;l++)c.fillRect(Ce(0,512),Ce(0,512),Ce(10,90),Ce(10,60));mt.port=jt(o)}{let[e,t]=Yt(256,256),n=t.createImageData(256,256),s=new Float32Array(256*256),r=[];for(let a=0;a<14;a++)r.push([Math.floor(Ce(1,9))*(Ut()<.5?-1:1),Math.floor(Ce(1,9)),Ce(0,6.28),Ce(.3,1)/(a*.4+1)]);for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=0;for(let l of r)c+=Math.sin((l[0]*o+l[1]*a)/256*6.2832+l[2])*l[3];s[a*256+o]=c}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=s[a*256+(o+1)%256]-s[a*256+(o-1+256)%256],l=s[(a+1)%256*256+o]-s[(a-1+256)%256*256+o],h=-c*2,u=-l*2,d=1,p=Math.hypot(h,u,d),g=(a*256+o)*4;n.data[g]=(h/p*.5+.5)*255,n.data[g+1]=(u/p*.5+.5)*255,n.data[g+2]=(d/p*.5+.5)*255,n.data[g+3]=255}t.putImageData(n,0,0),mt.waterN=jt(e,!0,!1)}{let[i,e]=Yt(256,64);e.fillStyle="#151516",e.fillRect(0,0,256,64),e.fillStyle="#0b0b0c";for(let t=0;t<256;t+=8)e.fillRect(t,0,4,64);e.fillStyle="#1e1e20",e.fillRect(0,28,256,8),mt.tread=jt(i)}}function Yv(i,e={}){let t=e.w||1024,n=e.h||384,[s,r]=Yt(t,n);r.fillStyle=e.bg||"#0f6b3c",r.fillRect(0,0,t,n),r.strokeStyle="#fff",r.lineWidth=10,r.strokeRect(14,14,t-28,n-28);let a='"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';i.forEach(c=>{if(c.shield){r.fillStyle=c.color||"#1f5fbf",r.beginPath();let l=c.x,h=c.y,u=c.r||60;r.moveTo(l-u,h-u),r.lineTo(l+u,h-u),r.lineTo(l+u,h+u*.5),r.quadraticCurveTo(l,h+u*1.25,l-u,h+u*.5),r.closePath(),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke(),r.fillStyle="#fff",r.font=`900 ${u*1}px ${a}`,r.textAlign="center",r.textBaseline="middle",r.fillText(c.shield,l,h);return}if(c.arrow){r.fillStyle="#fff";let l=c.x,h=c.y,u=c.s||70;r.beginPath(),r.moveTo(l,h-u),r.lineTo(l+u*.7,h),r.lineTo(l+u*.25,h),r.lineTo(l+u*.25,h+u),r.lineTo(l-u*.25,h+u),r.lineTo(l-u*.25,h),r.lineTo(l-u*.7,h),r.closePath(),r.fill();return}r.fillStyle=c.c||"#fff",r.font=`${c.wt||800} ${c.size||80}px ${a}`,r.textAlign=c.align||"left",r.textBaseline="middle",r.fillText(c.t,c.x,c.y)});let o=jt(s,!1);return o.anisotropy=Sp,o}function jv(i){let[e,t]=Yt(256,256);return t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,124,0,7),t.fill(),t.strokeStyle="#d0141c",t.lineWidth=26,t.beginPath(),t.arc(128,128,108,0,7),t.stroke(),t.fillStyle="#1b3a9a",t.font='700 120px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(i),128,136),jt(e,!1)}function Kv(){let[i,e]=Yt(256,128);return e.fillStyle="#f4f4ef",e.fillRect(0,0,256,128),e.strokeStyle="#2c6b3a",e.lineWidth=5,e.strokeRect(4,4,248,120),e.fillStyle="#1e5c30",e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.fillText("\u54C1\u5DDD 59",128,42),e.font='700 64px "Chakra Petch",sans-serif',e.fillText("86-86",140,106),e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.fillText("\u306A",36,96),jt(i,!1)}var $e={lamps:[],tunnelLights:[],mats:{},uniforms:{uLit:{value:1},uWin:{value:1}},chunks:[],blink:null},dn=class{constructor(){this.p=[],this.uv=[],this.ix=[],this.vc=0}quad(e,t,n,s){this.ix.push(e,t,n,e,n,s)}build(){if(!this.vc)return null;let e=new Rt;return e.setAttribute("position",new ht(this.p,3)),e.setAttribute("uv",new ht(this.uv,2)),e.setIndex(this.ix),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function an(i,e,t,n,s=.5,r=1/8,a=!1){let{P:o,R:c,n:l,step:h}=q,u=-1,d=i.vc;for(let g=e;g<=t;g++){let b=g%l,m=n(b);u=m.length;let f=0;for(let _=0;_<m.length;_++){let[x,v]=m[_];_>0&&(f+=Math.hypot(x-m[_-1][0],v-m[_-1][1])),i.p.push(o[b*3]+c[b*3]*x,o[b*3+1]+v,o[b*3+2]+c[b*3+2]*x),a?i.uv.push(g*h*r,f*s):i.uv.push(f*s,g*h*r)}i.vc+=m.length}let p=t-e+1;for(let g=0;g<p-1;g++)for(let b=0;b<u-1;b++){let m=d+g*u+b;i.quad(m,m+1,m+u+1,m+u)}}function va(i,e,t){let n=[],s=-1;for(let r=i;r<=e;r++){let a=t(r%q.n);a&&s<0&&(s=r),(!a||r===e)&&s>=0&&(n.push([s,a?r:Math.min(r,e)]),s=-1)}return n.filter(r=>r[1]>r[0])}function Ru(i,e,t,n,s,r,a=.014){let{P:o,R:c,n:l,step:h}=q;for(let u=e;u<t;u++){let d=u%l,p=(u+1)%l,g=(u+.5)*h,b=n(d),m=n(p);if(b==null||m==null||r&&!r(g))continue;let f=i.vc;for(let[_,x]of[[d,b],[p,m]])for(let v of[-s/2,s/2])i.p.push(o[_*3]+c[_*3]*(x+v),o[_*3+1]+a,o[_*3+2]+c[_*3+2]*(x+v)),i.uv.push(0,0);i.vc+=4,i.ix.push(f,f+1,f+3,f,f+3,f+2)}}function Jv(){let i=$e.mats;mt.asphalt.repeat.set(1,1),i.road=new je({map:mt.asphalt,bumpMap:mt.asphaltBump,bumpScale:.6,roughnessMap:mt.asphaltRough,roughness:1,metalness:0,side:Zt,envMapIntensity:.35}),i.line=new je({color:15263970,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2236962}),i.lineY=new je({color:14723356,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2233600}),i.concrete=new je({map:mt.concrete,bumpMap:mt.concreteBump,bumpScale:.5,roughness:.92,side:Zt,color:14210768}),i.deck=new je({map:mt.concrete,roughness:.95,color:9079172,side:Zt}),i.tunnel=new je({map:mt.panel,roughness:.55,color:14999764,side:Zt,envMapIntensity:.4}),i.tunnelTop=new je({color:4872764,roughness:1,side:Zt}),i.panel=new je({map:mt.panel,roughness:.6,metalness:.3,side:Zt}),i.glass=new je({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.22,side:Zt,depthWrite:!1}),i.steel=new je({color:10199462,roughness:.45,metalness:.65}),i.darkSteel=new je({color:4869972,roughness:.5,metalness:.6}),i.white=new je({color:15330284,roughness:.5,metalness:.2}),i.lampHead=new Ft({color:16777215}),i.pool=new Ft({map:mt.pool,transparent:!0,blending:us,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),i.blob=new Ft({map:mt.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i.reflector=new Ft({color:16756768}),i.cableLight=new Ft({color:16777215}),i.aviation=new Ft({color:16719888})}function Zv(i){let{n:e,P:t,W:n,SHL:s,SHR:r,LW:a,LN:o,TUN:c,ZN:l}=q,h=$e.mats,u=q.PADL,d=260,p=f=>t[f*3+1],g=f=>-Ge(1.9,p(f)+.4,vc(9.5,5.5,p(f))),b=f=>(l[f]===0||l[f]===3)&&!c[f]&&u[f]<.3&&Math.sin(f*q.step/230+1.3)+Math.sin(f*q.step/97)*.5>.2,m=f=>!c[f]&&!b(f);for(let f=0;f*d<e;f++){let _=f*d,x=Math.min(e,_+d),v=new dn,E=new dn,S=new dn,C=new dn,P=new dn,y=new dn,M=new dn,D=new dn,k=new dn,N=new dn;an(v,_,x,B=>[[-n[B]/2-u[B]-.25,0],[n[B]/2+.25,0]],1/16,1/16);for(let B=0;B<v.uv.length;B+=2)v.uv[B]=B/2%2===0?0:1;for(let[B,z]of va(_,x,L=>!c[L]))an(E,B,z,L=>{let R=-n[L]/2-u[L];return[[R+.02,0],[R-.1,.12],[R-.16,.3],[R-.24,1.05]]},.5,1/8,!0),an(E,B,z,L=>{let R=-n[L]/2-u[L];return[[R-.24,1.05],[R-.58,1.05]]},.5,1/8,!0),an(E,B,z,L=>{let R=n[L]/2;return[[R-.02,0],[R+.1,.12],[R+.16,.3],[R+.24,1.05]]},.5,1/8,!0),an(E,B,z,L=>{let R=n[L]/2;return[[R+.24,1.05],[R+.58,1.05]]},.5,1/8,!0),an(E,B,z,L=>[[-n[L]/2-u[L]-.58,1.05],[-n[L]/2-u[L]-.58,g(L)]],.5,1/8,!0),an(E,B,z,L=>[[n[L]/2+.58,1.05],[n[L]/2+.58,g(L)]],.5,1/8,!0);for(let[B,z]of va(_,x,L=>p(L)>5))an(S,B,z,L=>[[-n[L]/2-u[L]-.58,-1.9],[-n[L]/2-u[L]+.6,-2.4],[n[L]/2-.6,-2.4],[n[L]/2+.58,-1.9]],.25,1/10);for(let[B,z]of va(_,x,L=>c[L]))an(C,B,z,L=>{let R=-n[L]/2;return[[R+.02,0],[R-.25,.9],[R-.6,1.2],[R-.6,5.4],[R+.2,6.5]]},.5,1/4),an(C,B,z,L=>{let R=n[L]/2;return[[R-.02,0],[R+.25,.9],[R+.6,1.2],[R+.6,5.4],[R-.2,6.5]]},.5,1/4),an(C,B,z,L=>[[-n[L]/2+.2,6.5],[n[L]/2-.2,6.5]],.5,1/4),an(P,B,z,L=>[[-n[L]/2-1.6,7.6],[n[L]/2+1.6,7.6]]),an(E,B,z,L=>[[-n[L]/2-1.6,7.6],[-n[L]/2-1.6,-p(L)-.4]],.5,1/8,!0),an(E,B,z,L=>[[n[L]/2+1.6,7.6],[n[L]/2+1.6,-p(L)-.4]],.5,1/8,!0);for(let[B,z]of va(_,x,b))for(let L of[-1,1])an(y,B,z,R=>[[L*(n[R]/2+.45),1.05],[L*(n[R]/2+.45),2.7]],.6,1/4),an(M,B,z,R=>[[L*(n[R]/2+.45),2.7],[L*(n[R]/2+.45+.4),4.2]]);for(let[B,z]of va(_,x,m))for(let L of[-1,1])for(let R of[1.35,1.7])an(N,B,z,H=>{let Y=n[H]/2+(L<0?u[H]:0);return[[L*(Y+.3),R],[L*(Y+.3),R+.09],[L*(Y+.36),R+.09]]});Ru(D,_,x,B=>-n[B]/2+s[B]-.1,.18),Ru(D,_,x,B=>n[B]/2-r[B]+.1,.18);for(let B=1;B<3;B++)Ru(D,_,x,z=>o[z]>B?-n[z]/2+s[z]+a[z]*B:null,.15,z=>z%20<8);let O=(B,z,L=!0,R=!0)=>{let H=B.build();if(!H)return;let Y=new Ze(H,z);Y.castShadow=L,Y.receiveShadow=R,i.add(Y)};O(v,h.road,!1),O(E,h.concrete),O(S,h.deck),O(C,h.tunnel),O(P,h.tunnelTop),O(y,h.panel),O(M,h.glass,!1,!1),O(D,h.line,!1),O(N,h.steel),O(k,h.lineY,!1)}for(let f=0;f<e;f++){let _=c[f],x=c[(f+1)%e];if(_!==x){let v=_?f:(f+1)%e,E=n[v],S=new dr;S.moveTo(-E/2-2.2,-.3),S.lineTo(E/2+2.2,-.3),S.lineTo(E/2+2.2,8.6),S.lineTo(-E/2-2.2,8.6),S.closePath();let C=new Vi;C.moveTo(-E/2-.6,0),C.lineTo(-E/2-.6,5.4),C.lineTo(-E/2+.2,6.5),C.lineTo(E/2-.2,6.5),C.lineTo(E/2+.6,5.4),C.lineTo(E/2+.6,0),C.closePath(),S.holes.push(C);let P=new fa(S,{depth:.8,bevelEnabled:!1}),y=new Ze(P,h.concrete);y.castShadow=y.receiveShadow=!0;let M=ue(t[v*3],t[v*3+1],t[v*3+2]),D=Math.atan2(q.T[v*3],q.T[v*3+2]);y.position.copy(M),y.rotation.y=D,y.scale.x=-1,_||y.position.addScaledVector(ue(q.T[v*3],0,q.T[v*3+2]),-.8),i.add(y)}}}function Xt(i,e,t,n=!0,s=!0){if(!t.length)return null;let r=new ms(i,e,t.length),a=new wt;return t.forEach((o,c)=>{a.position.copy(o.p),a.rotation.set(o.rx||0,o.ry||0,o.rz||0),a.scale.copy(o.s||ue(1,1,1)),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.c&&r.setColorAt(c,o.c)}),r.castShadow=n,r.receiveShadow=s,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r}var fp=[new ge(4.2,2.3,.9),new ge(3.4,3.6,4)];function $v(i){let{n:e,P:t,W:n,T:s,TUN:r,ZN:a,step:o}=q,c=$e.mats,l=q.PADL,h=N=>Math.atan2(s[N*3],s[N*3+2]),u=(N,O,B=0)=>ue(t[N*3]+q.R[N*3]*O,t[N*3+1]+B,t[N*3+2]+q.R[N*3+2]*O),d={0:null,1:null};for(let N of[0,1]){let O=N?11:8.5,B=new Pn(.08,.13,O,8);B.translate(0,O/2,0);let z=new Pn(.06,.06,2.2,6);z.rotateZ(Math.PI/2),z.translate(1,O,0),d[N]=lc([B,z])}let p={0:[],1:[]},g=[],b=[],m=[],f=38,_=1;for(let N=10;N<q.L-5;N+=f){let O=q.idxOf(N);if(r[O])continue;let B=Tr[a[O]].lamp;_=-_;for(let z of B?[_,-_]:[_]){let L=B?q.idxOf(N+(z===_?0:f/2)):O;if(r[L])continue;let R=B?11:8.5,H=n[L]+(z<0?2*l[L]:0),Y=u(L,z*(H/2+.4),1.05),J=h(L);p[B].push({p:Y,ry:J+(z>0?Math.PI/2:-Math.PI/2)});let K=u(L,z*(H/2+.4-2),1.05+R-.1);g.push({p:K,ry:J,c:fp[B]});let ne=u(L,z*(H/2-2.8),.03);b.push({p:ne,rx:-Math.PI/2,s:ue(16,16,1),c:new ge().copy(fp[B]).multiplyScalar(.12)}),$e.lamps.push({s:L*o,p:K,col:B?new ge(14673919):new ge(16757866),z:B})}}let x=[];for(let N=0;N<q.L;N+=6){let O=q.idxOf(N);if(r[O])for(let B of[-1,1]){let z=u(O,B*(n[O]/2+.1),6.2);x.push({p:z,ry:h(O),rz:B*.6,c:new ge(5,2.6,.8)}),Math.round(N/6)%2===0&&(b.push({p:u(O,B*(n[O]/2-2),.03),rx:-Math.PI/2,s:ue(9,9,1),c:new ge(.5,.26,.08)}),$e.lamps.push({s:O*o,p:z,col:new ge(16752704),z:2,tunnel:!0}))}}for(let N of[0,1]){let O=Xt(d[N],c.steel,p[N]);O&&i.add(O)}let v=new Ue(.45,.14,.9),E=Xt(v,c.lampHead,g,!1,!1);i.add(E);let S=Xt(new Ue(.18,.12,1.6),c.lampHead,x,!1,!1);S&&i.add(S),$e.poolMesh=Xt(new Ot(1,1),c.pool,b,!1,!1),i.add($e.poolMesh),$e.poolMesh.renderOrder=2;let C=[];for(let N=0;N<q.L;N+=10){let O=q.idxOf(N);if(!r[O])for(let B of[-1,1])C.push({p:u(O,B*(n[O]/2+(B<0?l[O]:0)+.3),1.12),ry:h(O)})}i.add(Xt(new Ue(.06,.06,.03),c.reflector,C,!1,!1));let P=[],y=[];for(let N=0;N<q.L;N+=30){let O=q.idxOf(N),B=t[O*3+1];if(B<7.5||q.BRG[O])continue;let z=h(O),L=B-2.4+1,R=n[O]+l[O],H=-l[O]/2,Y=R>11;for(let J of Y?[H-R*.3,H+R*.3]:[H])P.push({p:u(O,J,-B-1),ry:z,s:ue(Y?1.8:2.4,L,Y?1.8:2.4)});y.push({p:u(O,H,-3.1),ry:z,s:ue(R+.8,1.3,2.2)})}let M=new Ue(1,1,1),D=M.clone().translate(0,.5,0);i.add(Xt(D,c.concrete,P)),i.add(Xt(M,c.concrete,y));let k=[];for(let N=0;N<q.L;N+=4){let O=q.idxOf(N);if(r[O])continue;let B=(a[O]===0||a[O]===3)&&l[O]<.3&&Math.sin(O*o/230+1.3)+Math.sin(O*o/97)*.5>.2;if(!(!B&&Math.round(N/4)%2))for(let z of[-1,1])k.push({p:u(O,z*(n[O]/2+(z<0?l[O]:0)+(B?.5:.33)),1.05),ry:h(O),s:ue(.12,B?3.2:.75,.12)})}i.add(Xt(D,c.darkSteel,k)),Qv(i),e_(i),a_(i)}function Qv(i){let{n:e,P:t,W:n,BRG:s,step:r}=q,a=$e.mats,o=-1,c=-1;for(let P=0;P<e;P++)s[P]&&(o<0&&(o=P),c=P);if(o<0)return;let l=o*r,h=c*r,u=h-l,d=l+u*.22,p=l+u*.78,g=n[o]/2+3.2,b=P=>q.at(P,0).y,m=72,f=[],_=[];for(let P of[d,p]){let y=q.idxOf(P),M=Math.atan2(q.T[y*3],q.T[y*3+2]),D=t[y*3+1];for(let k of[-1,1]){let N=q.at(P,k*g);N.y=-1,f.push({p:N,ry:M,s:ue(3.2,D+m+1,3.6)})}for(let k of[-6,30,62,m-2]){let N=q.at(P,0);N.y=D+k,_.push({p:N,ry:M,s:ue(g*2,k<0?4:3,2.6)})}}let x=new Ue(1,1,1).translate(0,.5,0),v=new Ue(1,1,1);i.add(Xt(x,a.white,f)),i.add(Xt(v,a.white,_));let E=P=>{if(P<d){let M=(P-(l-30))/(d-(l-30));return Ge(2,m,M*M)}if(P>p){let M=(h+30-P)/(h+30-p);return Ge(2,m,M*M)}let y=(P-d)/(p-d);return m-62*4*y*(1-y)},S=[],C=[];for(let P of[-1,1]){let y=[];for(let k=l-30;k<=h+30;k+=6){let N=q.at(k,P*g);N.y=b(k)+E(k),y.push(N),S.push({p:N.clone().add(ue(0,.7,0))})}let M=new Vo(new fr(y),300,.55,8),D=new Ze(M,a.white);D.castShadow=!0,i.add(D);for(let k=l+6;k<h-6;k+=12){let N=q.at(k,P*g),O=b(k),B=E(k);N.y=O,C.push({p:N,s:ue(.12,B,.12)})}}i.add(Xt(x,a.steel,C)),$e.cableLights=Xt(new bs(.35,6,4),a.cableLight,S,!1,!1),i.add($e.cableLights),$e.extraAviation=[];for(let P of[d,p])for(let y of[-1,1]){let M=q.at(P,y*g);M.y=b(P)+m+1.5,$e.extraAviation.push({p:M})}}function e_(i){let{P:e,W:t,T:n,n:s,step:r}=q,a=$e.mats,o=(g,b,m=220)=>{let[f,_]=q.nearestIdx(g,b,4);return f<0||_>80?null:f*r-m},c=(g,b="#1f5fbf")=>({shield:g,x:110,y:150,color:b}),l=[{s:o(8,-1674),lines:[c("C1"),{t:"\u9280\u5EA7",x:220,y:120,size:96},{t:"GINZA",x:222,y:210,size:46,wt:600},{t:"\u4EAC\u6A4B",x:560,y:120,size:96},{t:"KYOBASHI",x:562,y:210,size:46,wt:600},{arrow:1,x:930,y:170},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA \u5185\u56DE\u308A",x:220,y:300,size:54,wt:700}]},{s:o(1379,-4307),lines:[c("6"),{t:"\u5411\u5CF6",x:220,y:120,size:96},{t:"\u7BB1\u5D0E",x:500,y:120,size:96},{t:"MUKOJIMA / HAKOZAKI",x:222,y:210,size:40,wt:600},{t:"\u6C5F\u6238\u6A4BJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(103,-5675),lines:[c("5"),{t:"\u6C60\u888B",x:220,y:120,size:96},{t:"IKEBUKURO",x:222,y:210,size:46,wt:600},{t:"\u7AF9\u6A4BJCT",x:560,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(-1412,-4584),lines:[c("4"),{t:"\u65B0\u5BBF",x:220,y:120,size:96},{t:"SHINJUKU",x:222,y:210,size:46,wt:600},{t:"\u4E09\u5B85\u5742JCT",x:520,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(-1951,-2607),lines:[c("3"),{t:"\u6E0B\u8C37",x:220,y:120,size:96},{t:"SHIBUYA",x:222,y:210,size:46,wt:600},{t:"\u971E\u304C\u95A2",x:520,y:120,size:90},{t:"\u8C37\u753AJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(-233,-801),lines:[c("1"),{t:"\u7FBD\u7530",x:220,y:120,size:100},{t:"HANEDA",x:222,y:210,size:46,wt:600},{t:"\u6A2A\u6D5C",x:560,y:120,size:96},{t:"1\u53F7\u7FBD\u7530\u7DDA \u4E0B\u308A",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(-1062,4140),lines:[c("B"),{t:"\u6E7E\u5CB8\u7DDA",x:220,y:120,size:96},{t:"\u6709\u660E",x:600,y:120,size:96},{t:"WANGAN / ARIAKE",x:222,y:210,size:44,wt:600},{t:"\u662D\u548C\u5CF6JCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(-430,3796),lines:[c("B"),{t:"\u6709\u660E",x:220,y:120,size:96},{t:"\u845B\u897F",x:520,y:120,size:96},{t:"ARIAKE / KASAI",x:222,y:210,size:44,wt:600},{t:"\u6771\u4EAC\u6E2F\u30C8\u30F3\u30CD\u30EB",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:o(1966,1122),lines:[c("11"),{t:"\u829D\u6D66",x:220,y:120,size:96},{t:"\u90FD\u5FC3",x:520,y:120,size:96},{t:"SHIBAURA / TOSHIN",x:222,y:210,size:40,wt:600},{t:"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]}].filter(g=>g.s!=null);for(let g=0;g<q.n;g++){if(!q.TUN[g]||q.TUN[(g-1+q.n)%q.n])continue;let b=0;for(;b<2e3&&q.TUN[(g+b)%q.n];)b++;b*r>300&&l.push({s:g*r-160,lines:[{t:"\u3053\u306E\u5148 \u30C8\u30F3\u30CD\u30EB",x:512,y:130,size:92,align:"center"},{t:"\u70B9\u706F\u305B\u3088",x:512,y:260,size:80,align:"center",c:"#ffe14a"}],bg:"#121212"})}let h=new Ue(.35,1,.35).translate(0,.5,0),u=new Ue(1,.5,.5);for(let g of l){let b=q.idxOf(g.s),m=t[b],f=Math.atan2(n[b*3],n[b*3+2]),_=new It;_.position.set(e[b*3],e[b*3+1],e[b*3+2]),_.rotation.y=f;for(let P of[-1,1]){let y=new Ze(h,a.steel);y.scale.y=8.4,y.position.set(-P*(m/2+.9),1.05,0),y.castShadow=!0,_.add(y)}let x=new Ze(u,a.steel);x.scale.x=m+2.2,x.position.set(0,8.9,0),x.castShadow=!0,_.add(x);let v=Math.min(m-1,9.5),E=v*.375,S=new Ze(new Ot(v,E),new je({map:Yv(g.lines,{bg:g.bg}),roughness:.5,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));S.material.userData.sign=!0,$e.signMats=$e.signMats||[],$e.signMats.push(S.material),S.position.set(0,8.9-E/2+.6,-.3),S.rotation.y=Math.PI,S.castShadow=!0;let C=new Ze(new Ot(v,E),a.darkSteel);C.position.copy(S.position),C.position.z+=.05,_.add(S,C),i.add(_)}let d={};for(let g=260;g<q.L;g+=700){let b=q.idxOf(g);if(q.TUN[b])continue;let m=Tr[q.ZN[b]].limit;d[m]||(d[m]=new je({map:jv(m),transparent:!0,alphaTest:.5,roughness:.5}));let f=Math.atan2(n[b*3],n[b*3+2]),_=new It;_.position.set(e[b*3]+q.R[b*3]*(-p(b)-.4),e[b*3+1]+1.05,e[b*3+2]+q.R[b*3+2]*(-p(b)-.4)),_.rotation.y=f;let x=new Ze(h,a.steel);x.scale.set(.3,3.2,.3),_.add(x);let v=new Ze(new Go(.6,24),d[m]);v.position.set(0,3.6,-.06),v.rotation.y=Math.PI,_.add(v),i.add(_)}function p(g){return t[g]/2+q.PADL[g]}}var yc=(i,e)=>e>1200||i>600&&e>-1800?"port":"city";function t_(i){let e=$e.mats,t=Dn;e.city=new je({map:mt.city,roughness:.95,emissiveMap:mt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new je({map:mt.port,roughness:.95,color:12303291});let n={city:new dn,port:new dn},s=new dn,r=(p,g,b,m,f)=>{let _=n[p],x=_.vc,v=p==="city"?160:64;for(let[E,S]of[[g,b],[m,b],[m,f],[g,f]])_.p.push(E,0,S),_.uv.push(E/v,-S/v);_.vc+=4,_.ix.push(x,x+2,x+1,x,x+3,x+2)},a=(p,g,b,m)=>{let f=s.vc;for(let[_,x,v]of[[p,0,g],[b,0,m],[b,-3,m],[p,-3,g]])s.p.push(_,x,v),s.uv.push(0,0);s.vc+=4,s.ix.push(f,f+1,f+2,f,f+2,f+3)},o=t.cell,c=t.x0+t.nx*o,l=t.z0+t.nz*o;for(let p=0;p<t.nz;p++){let g=0;for(;g<t.nx;){let b=Ma[p*t.nx+g],m=g;for(;m<t.nx&&Ma[p*t.nx+m]===b;)m++;if(!b){let f=g;for(let _=g;_<=m;_++){let x=_<m?yc(t.x0+(_+.5)*o,t.z0+(p+.5)*o):null,v=yc(t.x0+(f+.5)*o,t.z0+(p+.5)*o);(_===m||x!==v)&&(r(v,t.x0+f*o,t.z0+p*o,t.x0+_*o,t.z0+(p+1)*o),f=_)}for(let _=g;_<m;_++){let x=t.x0+_*o,v=t.z0+p*o;p>0&&Ma[(p-1)*t.nx+_]&&a(x,v,x+o,v),p<t.nz-1&&Ma[(p+1)*t.nx+_]&&a(x+o,v+o,x,v+o)}g>0&&a(t.x0+g*o,t.z0+(p+1)*o,t.x0+g*o,t.z0+p*o),m<t.nx&&a(t.x0+m*o,t.z0+p*o,t.x0+m*o,t.z0+(p+1)*o)}g=m}}r("city",t.x0-2e4,t.z0-2e4,t.x0,l+2e4),r("city",t.x0,t.z0-2e4,c+2e4,t.z0),r("city",c,t.z0,c+2e4,-2e3);for(let p of["city","port"]){let g=n[p].build();if(g){let b=new Ze(g,p==="city"?e.city:e.port);b.receiveShadow=!0,i.add(b)}}let h=s.build();h&&i.add(new Ze(h,e.deck)),mt.waterN.repeat.set(260,260),e.water=new je({color:529952,roughness:.14,metalness:0,normalMap:mt.waterN,normalScale:new oe(.18,.18),envMapIntensity:1});let u=new Ot(4e4,4e4);u.rotateX(-Math.PI/2);let d=new Ze(u,e.water);d.position.y=-.6,d.receiveShadow=!0,i.add(d),$e.water=d}function dp(i){let e=$e.uniforms,t=new je(Object.assign({roughness:.75,metalness:.05,color:16777215},i));return t.onBeforeCompile=n=>{n.uniforms.uLit=e.uLit,n.uniforms.uWin=e.uWin,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying float vSeed; varying float vSY;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wp4 = modelMatrix * instanceMatrix * vec4(transformed,1.0); vWP = wp4.xyz;
        vWN = normalize(mat3(modelMatrix * instanceMatrix) * objectNormal);
        vec3 oo = (instanceMatrix * vec4(0.,0.,0.,1.)).xyz; vSeed = fract(sin(dot(oo.xz, vec2(12.9898,78.233)))*43758.5453);
        vSY = length(instanceMatrix[1].xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying float vSeed; varying float vSY; uniform float uLit; uniform float uWin;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float isWall = 1.0 - step(0.5, abs(vWN.y));
        float tall = step(6.0, vSY);
        float hc = abs(vWN.x) > abs(vWN.z) ? vWP.z : vWP.x;
        vec2 cell = vec2(hc/3.2, (vWP.y - 0.4)/3.6);
        vec2 ci = floor(cell); vec2 cf = fract(cell);
        float win = step(0.14,cf.x)*step(cf.x,0.86)*step(0.24,cf.y)*step(cf.y,0.88) * isWall * tall * step(3.0, vWP.y);
        float wdist = length(vWP - cameraPosition);
        vec2 fwc = fwidth(cell);
        float farF = max(smoothstep(500.0, 1600.0, wdist), smoothstep(0.16, 0.42, max(fwc.x, fwc.y)));
        float hh = fract(sin(dot(ci + vSeed*91.7, vec2(27.17, 61.73))) * 43758.55);
        float rowH = fract(sin(dot(vec2(ci.y, vSeed*57.3), vec2(12.9898, 78.233))) * 43758.55);
        float litP = uLit * (0.18 + vSeed*0.55);
        float lit = step(hh, litP) * step(rowH, 0.72);
        vec3 wc = mix(vec3(1.0,0.72,0.42), vec3(0.72,0.86,1.0), step(0.6, fract(hh*7.13 + vSeed*3.1))) * 0.7;
        float winA = mix(win, 0.55*isWall*tall, farF);
        float litA = mix(win*lit, 0.55*isWall*tall*litP*0.72, farF);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*0.22 + vec3(0.03,0.04,0.05), winA*0.85);
        diffuseColor.rgb *= mix(1.0, 0.6, 1.0 - isWall);
        roughnessFactor = mix(roughnessFactor, 0.12, win*(1.0-farF));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += wc * litA * uWin * (0.55 + hh*0.9);`)},t}function n_(i){let e=kv.density,t=new Set;for(let m=0;m<q.n;m+=8){let f=Math.floor(q.P[m*3]/100),_=Math.floor(q.P[m*3+2]/100);for(let x=-6;x<=6;x++)for(let v=-6;v<=6;v++)x*x+v*v<=36&&t.add(f+x+","+(_+v))}let n=600,s=new Map,r=(m,f,_,x,v,E,S,C=0)=>{let P=m+Math.floor(f/n)+","+Math.floor(_/n),y=s.get(P);y||s.set(P,y={kind:m,list:[]}),y.list.push({p:ue(f,0,_),s:ue(x,v,E),c:S,ry:C})},a=[],o=[9210502,10130570,7304828,5595243,11051930,8094601,4871520,11841702,3950160,9345700],c=Dn,l=Hu==="full"?.62:.85;for(let m=c.x0-600;m<c.x0+c.nx*c.cell;m+=32)for(let f=c.z0-600;f<c.z0+c.nz*c.cell;f+=32){let _=Math.floor(m/32),x=Math.floor(f/32),v=m+16+Ce(-2,2),E=f+16+Ce(-2,2),S=yc(v,E),C=t.has(Math.floor(m/100)+","+Math.floor(f/100));if(S==="city"){if((_%5+5)%5===0||(x%5+5)%5===0||Ut()>e*l*(C?.92:.05)||!ii(v,E)||!ii(v+12,E+12)||!ii(v-12,E-12))continue;let P=Ce(17,29),y=Ce(17,29);if(q.roadClear(v,E)<Math.max(P,y)*.72+5)continue;let M=Math.min(Math.hypot(v-500,E+3900)/1400,Math.hypot(v-200,E+2300)/900,Math.hypot(v+900,E-300)/1100),D=26+190*Math.exp(-M),k=Ce(.25,1)*D;Ut()<.06&&(k*=1.6),k=Math.max(8,k),r("city",v,E,P,k,y,new ge(o[Math.floor(Ut()*o.length)]).multiplyScalar(Ce(.75,1.1))),k>24&&Ut()<.6&&r("city",v+Ce(-4,4),E+Ce(-4,4),Ce(4,9),Ce(2.5,4.5),Ce(4,9),new ge(7039851),0),k>26&&Ut()<.35&&r("city",v,E,P*.66,k+Ce(6,26),y*.66,new ge(o[Math.floor(Ut()*o.length)])),k>95&&a.push(ue(v+P/2-1,k+.6,E+y/2-1),ue(v-P/2+1,k+.6,E-y/2+1))}else{if(_&1||x&1||Ut()>.7*Math.max(.55,e)*l*(C?1:.25))continue;let P=Ce(30,56),y=Ce(24,44),M=Ce(8,24);if(!ii(v,E)||!ii(v+P/2,E+y/2)||!ii(v-P/2,E-y/2)||q.roadClear(v,E)<Math.max(P,y)*.72+6)continue;r("port",v,E,P,M,y,new ge([12172479,10465469,13222836,8885923,13817044][Math.floor(Ut()*5)]))}}let h=dp({roughness:.7}),u=dp({roughness:.85});$e.mats.city_b=h;let d=new Ue(1,1,1).translate(0,.5,0);for(let m of s.values()){let f=Xt(d,m.kind==="city"?h:u,m.list);i.add(f)}let p=[];for(let m=0;m<400&&p.length<50*Math.max(.5,e);m++){let f=Ce(-1500,3e3),_=Ce(1500,9e3),x=Ce(9,18);yc(f,_)!=="port"||!ii(f,_)||!ii(f+x,_+x)||!ii(f-x,_-x)||q.roadClear(f,_)<30||p.push({p:ue(f,0,_),s:ue(x,Ce(10,20),x),c:new ge(14211282)})}i.add(Xt(new Pn(1,1,1,24).translate(0,.5,0),new je({color:16777215,roughness:.6,metalness:.3}),p));let g=[];for(let m=2600;m<7e3;m+=240)!ii(450,m)||q.roadClear(450,m)<60||g.push({p:ue(450,0,m),s:ue(4,48,4)},{p:ue(450,0,m+30),s:ue(4,48,4)},{p:ue(480,46,m+15),s:ue(90,4,36)});i.add(Xt(new Ue(1,1,1).translate(0,.5,0),new je({color:12595242,roughness:.6}),g));let b=a.map(m=>({p:m})).concat($e.extraAviation||[]);$e.blink=Xt(new bs(.6,6,4),$e.mats.aviation,b,!1,!1),$e.blink&&i.add($e.blink)}var Wt={};function i_(){let i=new zt({side:hn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ge},uHor:{value:new ge},uBot:{value:new ge},uSunDir:{value:ue(0,1,0)},uSunCol:{value:new ge},uSunSize:{value:4e-4},uStars:{value:0},uGlow:{value:0},uGlowCol:{value:new ge(1,.55,.25)},uMoon:{value:0},uClouds:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop,uHor,uBot,uSunDir,uSunCol,uGlowCol; uniform float uSunSize,uStars,uGlow,uMoon,uClouds,uTime; varying vec3 vDir;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.03; a*=.5;} return s; }
      void main(){ vec3 d = normalize(vDir); float h = d.y;
        vec3 col = mix(uHor, uTop, pow(clamp(h,0.,1.), 0.55));
        col = mix(col, uBot, smoothstep(0.0,-0.12,h));
        float sd = max(dot(d,uSunDir),0.0);
        col += uSunCol * (pow(sd, 6.0)*0.28 + pow(sd, 80.0)*0.7);
        col += uSunCol * smoothstep(1.0-uSunSize, 1.0-uSunSize*0.6, sd) * (uMoon > 0.5 ? 1.6 : 12.0);
        col += uGlowCol * uGlow * exp(-max(h,0.)*10.0);
        if(uClouds > 0.0 && h > 0.0){ vec2 uv = d.xz/(h+0.12)*1.6 + vec2(uTime*0.004,0.); float c = smoothstep(0.52,0.82,fbm(uv)); vec3 cc = mix(uHor*1.1, uSunCol*0.6+uHor, pow(sd,4.)); col = mix(col, cc, c*uClouds*smoothstep(0.0,0.2,h)); }
        if(uStars>0.){ vec3 q = floor(d*480.); float r = fract(sin(dot(q, vec3(12.98,78.23,45.16)))*43758.5); col += vec3(step(0.9982, r)*uStars*smoothstep(0.06,0.35,h)*(0.4+fract(r*91.)*1.6)); }
        gl_FragColor = vec4(col,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});Wt.mat=i,Wt.mesh=new Ze(new bs(1,48,24),i),Wt.mesh.frustumCulled=!1,Wt.mesh.renderOrder=-10,Gt.add(Wt.mesh),Wt.envScene=new ia;let e=new Ze(new bs(100,32,16),i);Wt.envScene.add(e),Wt.envLights=new It,Wt.envScene.add(Wt.envLights);let t=new Ft({color:new ge(3,1.8,.9)});for(let s=0;s<40;s++){let r=Ut()*Math.PI*2,a=new Ze(new Ue(Ce(3,10),Ce(1,6),1),t);a.position.set(Math.cos(r)*60,Ce(-1,6),Math.sin(r)*60),a.lookAt(0,a.position.y,0),Wt.envLights.add(a)}let n=new Ft({color:new ge(6,4,2.4)});for(let s=0;s<6;s++){let r=new Ze(new Ue(2,.5,6),n);r.position.set(Ce(-20,20),30,Ce(-30,30)),Wt.envLights.add(r)}Wt.pmrem=new cr(on)}function s_(i){let[e,t]=Yt(512,256);return t.fillStyle="#0f6b3c",t.fillRect(0,0,512,256),t.strokeStyle="#fff",t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle="#1f5fbf",t.fillRect(28,40,150,150),t.fillStyle="#fff",t.font='900 130px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",103,120),t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="left",t.fillText(i.replace("PA",""),200,100),t.font='800 54px "Chakra Petch",sans-serif',t.fillText("PA",200,180),jt(e,!1)}function r_(i){let[e,t]=Yt(1024,128);return t.fillStyle="#f3f1ea",t.fillRect(0,0,1024,128),t.fillStyle="#0f6b3c",t.fillRect(0,0,1024,18),t.fillRect(0,110,1024,18),t.fillStyle="#163a2a",t.font='900 70px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i+"\u3000\u58F2\u5E97\u30FB\u30C8\u30A4\u30EC",512,66),jt(e,!1)}function a_(i){let e=$e.mats,{W:t,PADL:n}=q,s=x=>{let v=q.idxOf(x);return Math.atan2(q.T[v*3],q.T[v*3+2])},r=(x,v,E=0)=>{let S=q.at(x,v);return S.y+=E,S},a=new dn,o={},c=[],l=[],h=[],u=[],d=["sedan","kei","van","taxi","sedan","kei"],p=new je({color:15328989,roughness:.8}),g=new je({color:4935765,roughness:.6,metalness:.4}),b=new je({color:2240568,roughness:.1,metalness:.3,emissive:16767400,emissiveIntensity:0});$e.paGlass=b;for(let x of q.PAS){let v=x.s0+x.taper+4,E=x.s1-x.taper-4,S=ne=>-t[q.idxOf(ne)]/2-n[q.idxOf(ne)],C=Math.min(60,(E-v)*.32),P=x.c-C/2,y=x.c+C/2;for(let ne=v;ne<=E;ne+=2.6){let X=S(ne),ee=X+6.8,de=X+11.8,ce=r(ne-.06,ee,.016),_e=r(ne+.06,ee,.016),Ae=r(ne+.06,de,.016),De=r(ne-.06,de,.016),Ve=a.vc;for(let ie of[ce,_e,Ae,De])a.p.push(ie.x,ie.y,ie.z),a.uv.push(0,0);if(a.vc+=4,a.ix.push(Ve,Ve+1,Ve+2,Ve,Ve+2,Ve+3),ne+2.6<=E&&Ut()<.42){let ie=d[Math.floor(Ut()*d.length)],fe=Fu[ie],U=r(ne+1.3,X+6.8+fe.L/2+.3,0);(o[ie]=o[ie]||[]).push({p:U,ry:s(ne)+Math.PI/2*(Ut()<.5?1:-1),c:new ge(Mc[Math.floor(Ut()*Mc.length)])})}}let M=s(x.c),D=S(x.c),k=new It;k.position.copy(r(x.c,D+3.3,0)),k.rotation.y=M;let N=5.6,O=new Ze(new Ue(N,4.6,C),p);O.position.y=2.3,O.castShadow=O.receiveShadow=!0;let B=new Ze(new Ot(C*.86,2.4),b);B.position.set(-N/2-.01,1.5,0),B.rotation.y=-Math.PI/2;let z=new Ze(new Ue(N+3.2,.3,C+2),g);z.position.set(-1.4,4.75,0),z.castShadow=!0;let L=new Ze(new Ot(C*.9,.9),new je({map:r_(x.name),roughness:.6,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));L.material.emissiveMap=L.material.map,$e.signMats=$e.signMats||[],$e.signMats.push(L.material),L.position.set(-N/2-1.62-1.4+1.4,4.2,0),L.position.x=-N/2-3,L.rotation.y=-Math.PI/2,k.add(O,B,z,L);for(let ne of[-1,1]){let X=new Ze(new Ue(.2,4.6,.2),g);X.position.set(-N/2-2.8,2.3,ne*C*.45),k.add(X)}i.add(k);for(let ne=0;ne<5;ne++)u.push({p:r(y+2+ne*1,D+1.2,.9),ry:M+Math.PI/2,c:new ge().setHSL([0,.58,.33,.12,.6][ne],.7,.55)});for(let ne=v+5;ne<E;ne+=28){let X=S(ne),ee=X+13.5,de=r(ne,ee,0);c.push({p:de,s:ue(1,1,1)});let ce=r(ne,ee,10.8);l.push({p:ce,ry:s(ne),c:new ge(3.4,3.6,4)}),h.push({p:r(ne,ee,.035),rx:-Math.PI/2,s:ue(22,22,1),c:new ge(.38,.4,.44)}),$e.lamps.push({s:ne,p:ce,col:new ge(15133951),z:1})}let R=x.s0-160,H=q.idxOf(R),Y=new It;Y.position.copy(r(R,-t[H]/2-n[H]-.7,1.05)),Y.rotation.y=s(R);let J=new Ze(new Ue(.2,4.2,.2).translate(0,2.1,0),e.steel);Y.add(J);let K=new Ze(new Ot(3.4,1.7),new je({map:s_(x.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));K.material.emissiveMap=K.material.map,$e.signMats.push(K.material),K.position.set(-1.2,4.2,-.12),K.rotation.y=Math.PI,Y.add(K),i.add(Y)}let m=a.build();if(m){let x=new Ze(m,e.line);x.receiveShadow=!0,i.add(x)}for(let x in o){let v=Xt(Fu[x].geo,new je({vertexColors:!0,roughness:.4,metalness:.25}),o[x]);i.add(v)}let f=new Pn(.1,.16,10.8,8).translate(0,5.4,0);i.add(Xt(f,e.steel,c)),i.add(Xt(new Ue(.9,.18,.9),e.lampHead,l,!1,!1));let _=Xt(new Ot(1,1),e.pool,h,!1,!1);_.renderOrder=2,i.add(_),$e.vend=Xt(new Ue(.9,1.8,.7),new je({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),u,!0,!0),i.add($e.vend)}var ws=[{id:"ae",name:"80s FR \u30CF\u30C3\u30C1",sub:"1.6L NA \u30C4\u30A4\u30F3\u30AB\u30E0\u30FBFR\u3000\u8EFD\u3055\u3067\u632F\u308A\u56DE\u3059",price:0,look:{kind:"car",L:4.2,W:1.63,wb:2.4,zc:0,wr:.295,ww:.185,trF:1.355,trR:1.345,sill:.3,arch:.37,top:[[-1,.62],[-.985,.86],[-.93,.95],[-.62,.925],[.38,.87],[.62,.82],[.9,.72],[.975,.68],[1,.56]],hw:[[-1,.86],[-.94,.965],[-.7,1],[.6,1],[.88,.97],[.97,.9],[1,.84]],gh:{z0:.385,z1:0,z2:-.42,z3:-.93,roof:1.335,inset:.07,tumble:.78},lamps:"popup",tail:"band",wing:"hatch",bump:"black",grille:"slot",model:"ae86.json",paints:[{n:"\u767D\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:15856108,bot:1184532,split:.64},{n:"\u8D64\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:11736092,bot:1184532,split:.64},{n:"\u30B7\u30EB\u30D0\u30FC",top:12567495,bot:2763566,split:.64,met:1},{n:"\u30D6\u30E9\u30C3\u30AF",top:855568,bot:855568}]},spec:{m:1e3,h:.5,wd:.53,drive:[0,1],cyl:4,gears:[-3.484,0,3.587,2.022,1.384,1,.861],fd:4.3,idle:850,redline:7600,torque:[[0,70],[1e3,108],[2e3,121],[3e3,131],[4e3,140],[4800,147],[5800,149],[6600,140],[7200,128],[7800,110],[8500,80]],mu:1.02,CdA:.68,brake:3900,Ie:.16}},{id:"kei",name:"\u8EFD\u30C8\u30FC\u30EB\u30EF\u30B4\u30F3",sub:"660cc\u30FBFF\u3000\u8857\u4E57\u308A\u4EE3\u8868\u3001\u9996\u90FD\u9AD8\u3067\u306F\u306E\u3093\u3073\u308A",price:3e3,look:{kind:"car",L:3.395,W:1.475,wb:2.46,zc:.03,wr:.28,ww:.155,trF:1.3,trR:1.29,sill:.3,arch:.35,top:[[-1,.6],[-.99,.98],[-.96,1.02],[.5,1],[.62,.96],[.86,.86],[.97,.78],[1,.62]],hw:[[-1,.92],[-.96,.99],[.6,1],[.9,.97],[1,.9]],gh:{z0:.6,z1:.36,z2:-.9,z3:-.975,roof:1.75,inset:.05,tumble:.88},lamps:"slim",tail:"vertical",wing:"none",bump:"body",grille:"smile",paints:[{n:"\u30D1\u30FC\u30EB\u30DB\u30EF\u30A4\u30C8",top:16053230,bot:16053230},{n:"\u30DF\u30F3\u30C8",top:10475204,bot:10475204},{n:"\u30CD\u30A4\u30D3\u30FC",top:1911364,bot:1911364}]},spec:{m:900,h:.62,wd:.6,drive:[1,0],cyl:3,gears:[-3,0,3.2,1.9,1.3,.95],fd:4.6,idle:800,redline:7200,torque:[[0,40],[1500,55],[3500,64],[5e3,62],[6500,55],[7500,45]],mu:.95,CdA:.85,brake:3200,Ie:.08}},{id:"sil",name:"90s FR \u30BF\u30FC\u30DC\u30AF\u30FC\u30DA",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30C9\u30EA\u30D5\u30C8\u306E\u5B9A\u756A",price:5e4,look:{kind:"car",L:4.52,W:1.73,wb:2.525,zc:.02,wr:.315,ww:.215,trF:1.48,trR:1.47,sill:.3,arch:.39,top:[[-1,.62],[-.985,.82],[-.93,.92],[-.56,.935],[.33,.84],[.62,.78],[.9,.68],[.98,.62],[1,.52]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.29,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"duck",bump:"body",grille:"slot",paints:[{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15658730,bot:15658730},{n:"\u30C0\u30FC\u30AF\u30D1\u30FC\u30D7\u30EB",top:3811922,bot:3811922,met:1},{n:"\u30EC\u30C3\u30C9",top:11538968,bot:11538968}]},spec:{m:1280,h:.5,wd:.55,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.08,idle:850,redline:7200,torque:[[0,90],[1500,160],[2500,230],[3500,268],[4800,275],[5800,268],[6400,262],[7200,220],[7800,170]],mu:1.04,CdA:.7,brake:4800,Ie:.2}},{id:"chs",name:"FR \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30BB\u30C0\u30F3",sub:"2.5L \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u30004\u30C9\u30A2\u3067\u6A2A\u5411\u304D",price:15e4,look:{kind:"car",L:4.76,W:1.75,wb:2.73,zc:0,wr:.32,ww:.225,trF:1.49,trR:1.48,sill:.3,arch:.4,top:[[-1,.64],[-.985,.86],[-.93,.95],[-.6,.955],[.3,.9],[.6,.84],[.9,.74],[.98,.68],[1,.58]],hw:[[-1,.9],[-.92,.985],[-.6,1],[.6,1],[.92,.98],[1,.9]],gh:{z0:.31,z1:.1,z2:-.37,z3:-.6,roof:1.39,inset:.07,tumble:.8},lamps:"slim",tail:"band",wing:"lip",bump:"body",grille:"wide",paints:[{n:"\u30B9\u30FC\u30D1\u30FC\u30DB\u30EF\u30A4\u30C8",top:15921902,bot:15921902},{n:"\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4540750,bot:4540750,met:1}]},spec:{m:1530,h:.52,wd:.53,drive:[0,1],cyl:6,gears:[-3.28,0,3.251,1.955,1.31,1,.753],fd:3.92,idle:750,redline:7e3,torque:[[0,120],[1500,230],[2500,330],[3500,370],[4e3,378],[5500,365],[6200,340],[7e3,290],[7600,220]],mu:1.05,CdA:.66,brake:5600,Ie:.22}},{id:"gtr",name:"\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC 4WD GT\u30AF\u30FC\u30DA",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u6E7E\u5CB8\u6700\u901F",price:1e6,look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:.02,wr:.335,ww:.245,trF:1.48,trR:1.49,sill:.3,arch:.42,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.36,inset:.085,tumble:.77},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30C3\u30C9\u30CA\u30A4\u30C8\u30D1\u30FC\u30D7\u30EB",top:2826820,bot:2826820,met:1},{n:"\u30B7\u30EB\u30D0\u30FC",top:12830410,bot:12830410,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109}]},spec:{m:1600,h:.5,wd:.56,drive:[.35,.65],cyl:6,gears:[-3.38,0,3.214,1.925,1.302,1,.752],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"mr",name:"V12 \u30DF\u30C3\u30C9\u30B7\u30C3\u30D7",sub:"6.5L V12\u30FBMR\u3000\u901F\u3059\u304E\u6CE8\u610F",price:3e7,look:{kind:"car",L:4.7,W:2,wb:2.7,zc:-.05,wr:.345,ww:.3,trF:1.69,trR:1.68,sill:.25,arch:.42,top:[[-1,.62],[-.985,.88],[-.9,.98],[-.5,.99],[.1,.88],[.5,.74],[.85,.6],[.97,.52],[1,.42]],hw:[[-1,.88],[-.9,.99],[-.55,1],[.3,.96],[.8,.92],[1,.8]],gh:{z0:.2,z1:-.04,z2:-.3,z3:-.78,roof:1.13,inset:.15,tumble:.72},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30B8\u30A2\u30C3\u30ED",top:15906565,bot:15906565,met:1},{n:"\u30F4\u30A7\u30EB\u30C7",top:6274858,bot:6274858,met:1},{n:"\u30CD\u30ED",top:723724,bot:723724,met:1},{n:"\u30A2\u30E9\u30F3\u30C1\u30E7",top:15229706,bot:15229706,met:1}]},spec:{m:1600,h:.45,wd:.43,drive:[0,1],cyl:12,gears:[-3,0,3.91,2.44,1.81,1.46,1.2,1,.84],fd:3.55,idle:900,redline:8500,torque:[[0,200],[1500,420],[3e3,560],[4500,640],[5500,690],[6500,680],[7500,640],[8300,590],[9e3,480]],mu:1.15,CdA:.62,brake:7800,Ie:.25}},{id:"busA",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u9996\u90FD\u9AD8\u3092\u8DEF\u7DDA\u30D0\u30B9\u3067",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3",top:15854290,bot:3107654,split:.95,stripes:[[1.08,1.2,3107654],[2.55,2.62,3107654]]},{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30EC\u30C3\u30C9",top:15854290,bot:10297896,split:.95,stripes:[[1.08,1.2,10297896]]}],dest:"\u56DE\u9001"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}},{id:"busB",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u884C\u5148\u306F\u300C\u9996\u90FD\u9AD8\u300D",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC",top:15987954,bot:2181786,split:.75,stripes:[[.95,1.12,14715422],[1.12,1.22,2181786]]},{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30AA\u30EC\u30F3\u30B8",top:15987954,bot:14181916,split:.75,stripes:[[.95,1.15,14181916]]}],dest:"\u9996\u90FD\u9AD8 \u7D4C\u7531"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}}],Ai=i=>ws.find(e=>e.id===i)||ws[0];for(let i of ws){let e=i.spec,t=i.look;e.rw=e.rw||t.wr,e.a=t.wb*(1-e.wd),e.b=t.wb*e.wd,e.Iz=e.m*(t.L*t.L+t.W*t.W)/12*.95,e.Iwr=t.kind==="bus"?60:1.8,e.Iwf=t.kind==="bus"?40:1.2,e.eta=.86,e.roll=t.kind==="bus"?.009:.013,e.brakeBias=t.kind==="bus"?.55:.66,e.hbTorque=t.kind==="bus"?2e4:2600*e.m/1e3,e.halfL=t.L/2,e.halfW=t.W/2}function o_(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return Ge(i[t-1][1],i[t][1],n)}return i[i.length-1][1]}var $i=(i,e)=>{let t=0;for(let n of[-.03,-.015,0,.015,.03])t+=o_(i,e+n);return t/5};function Sr(i,e,t=!0){let n=[],s=[],r=0;for(let c of i){let l=e(c),h=l.slice();for(let u=l.length-2;u>=1;u--)h.push([-l[u][0],l[u][1]]);r=h.length;for(let[u,d]of h)n.push(u,d,c)}let a=i.length;for(let c=0;c<a-1;c++)for(let l=0;l<r;l++){let h=c*r+l,u=c*r+(l+1)%r,d=(c+1)*r+(l+1)%r,p=(c+1)*r+l;s.push(h,d,p,h,u,d)}if(t)for(let[c,l]of[[0,!0],[a-1,!1]]){let h=0,u=0;for(let g=0;g<r;g++)h+=n[(c*r+g)*3],u+=n[(c*r+g)*3+1];let d=n.length/3;n.push(h/r,u/r,i[c]);let p=n.length/3;for(let g=0;g<r;g++)n.push(n[(c*r+g)*3],n[(c*r+g)*3+1],n[(c*r+g)*3+2]);for(let g=0;g<r;g++){let b=p+g,m=p+(g+1)%r;l?s.push(d,m,b):s.push(d,b,m)}}let o=new Rt;return o.setAttribute("position",new ht(n,3)),o.setIndex(s),o.computeVertexNormals(),o}var wr=(i,e,t,n,s,r)=>{let a=[];for(let o=0;o<=r;o++){let c=Ge(n,s,o/r);a.push([i+Math.cos(c)*t,e+Math.sin(c)*t])}return a};function Gu(i,e=90){let t=[];for(let n=0;n<=e;n++){let s=n/e;t.push(-Math.cos(s*Math.PI)*i/2)}return t}function pp(){let i=new en({color:16777215,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});return i.userData.u={uTop:{value:new ge},uBot:{value:new ge},uSplit:{value:0},uS1:{value:new F(-9,-9,0)},uS2:{value:new F(-9,-9,0)},uC1:{value:new ge},uC2:{value:new ge},uBump:{value:new dt(9,-9,0,0)}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP; uniform vec3 uTop, uBot, uC1, uC2; uniform float uSplit; uniform vec3 uS1, uS2; uniform vec4 uBump;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pc = mix(uBot, uTop, smoothstep(uSplit-0.003, uSplit+0.003, vLP.y));
        pc = mix(pc, uC1, step(uS1.x, vLP.y)*step(vLP.y, uS1.y));
        pc = mix(pc, uC2, step(uS2.x, vLP.y)*step(vLP.y, uS2.y));
        float bmp = uBump.w * step(vLP.y, uBump.z) * max(step(uBump.x, vLP.z), step(vLP.z, uBump.y));
        pc = mix(pc, vec3(0.035), bmp);
        diffuseColor.rgb = pc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.65, bmp);`)},i}function Uu(i,e,t){let n=e.paints[(t%e.paints.length+e.paints.length)%e.paints.length],s=i.userData.u;s.uTop.value.set(i.userData.bottom?n.bot:n.top),s.uBot.value.set(n.bot),s.uSplit.value=e.model?i.userData.bottom?99:-9:n.split||0;let r=n.stripes||[];s.uS1.value.set(r[0]?r[0][0]:-9,r[0]?r[0][1]:-9,0),r[0]&&s.uC1.value.set(r[0][2]),s.uS2.value.set(r[1]?r[1][0]:-9,r[1]?r[1][1]:-9,0),r[1]&&s.uC2.value.set(r[1][2]),i.metalness=n.met?.7:.08,i.roughness=n.met?.32:.28}var dc=null;function c_(){return dc||(dc={glass:new en({color:659220,roughness:.03,metalness:.3,envMapIntensity:1.7,clearcoat:1}),glassT:new en({color:725528,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,opacity:.62,depthWrite:!1}),black:new je({color:789517,roughness:.6,metalness:.1}),trim:new je({color:1315862,roughness:.35,metalness:.4}),chrome:new je({color:14540253,roughness:.1,metalness:1}),rubber:new je({color:1381654,roughness:.92,map:mt.tread}),disc:new je({color:5592922,roughness:.4,metalness:.9}),interior:new je({color:1776413,roughness:.9}),plate:new je({map:Kv(),roughness:.5}),rimS:new je({color:12567495,roughness:.25,metalness:.95}),rimD:new je({color:2895409,roughness:.3,metalness:.9}),rimG:new je({color:11045436,roughness:.3,metalness:.95}),roofUnit:new je({color:14277339,roughness:.6})},dc)}function l_(){return{tail:new je({color:5899525,roughness:.15,metalness:.1,emissive:16716296,emissiveIntensity:.4}),amber:new je({color:8012544,roughness:.2,emissive:16747008,emissiveIntensity:0}),rev:new je({color:12369084,roughness:.15,emissive:16777215,emissiveIntensity:0}),lens:new je({color:14212578,roughness:.05,metalness:.4,emissive:16773848,emissiveIntensity:0}),headLens:new en({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.35,clearcoat:1,emissive:16773848,emissiveIntensity:0,depthWrite:!1}),tailLens:new en({color:16722464,roughness:.05,metalness:0,transparent:!0,opacity:.55,clearcoat:1,emissive:16716296,emissiveIntensity:0,depthWrite:!1}),heads:[],tails:[]}}function h_(i,e,t,n,s,r){let a=i.wr,o=i.ww,c=a*(i.kind==="bus"?.6:.64),l=[[c,-o/2],[a-.035,-o/2-.004],[a-.008,-o/2+.02],[a,-o/2+.05],[a,o/2-.05],[a-.008,o/2-.02],[a-.035,o/2+.004],[c,o/2]].map(E=>new oe(E[0],E[1])),h=new Ho(l,36);h.rotateZ(Math.PI/2);let u=i.kind==="bus"?10:e>1e5?6:8,d=new dr;d.absarc(0,0,c+.004,0,Math.PI*2,!1);for(let E=0;E<u;E++){let S=E/u*Math.PI*2,C=new Vi;C.absellipse(Math.cos(S)*c*.62,Math.sin(S)*c*.62,c*.15,c*.27,0,Math.PI*2,!1,S),d.holes.push(C)}let p=new Vi;p.absarc(0,0,c*.22,0,Math.PI*2,!0),d.holes.push(p);let g=new fa(d,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:28});g.rotateY(Math.PI/2);let b=new Pn(c,c,o*.85,24,1,!0);b.rotateZ(Math.PI/2);let m=new Pn(c*.8,c*.8,.025,24);m.rotateZ(Math.PI/2);let f=new Pn(c*.24,c*.26,.05,16);f.rotateZ(Math.PI/2);let _=[],x=i.zc+i.wb/2,v=i.zc-i.wb/2;for(let[E,S,C]of[[i.trF/2,x,1],[-i.trF/2,x,1],[i.trR/2,v,0],[-i.trR/2,v,0]]){let P=new It;P.position.set(E,a,S),t.add(P);let y=new It;P.add(y);let M=Math.sign(E),D=i.kind==="bus"&&!C?[0,-o*1.05]:[0];for(let k of D)if(r(h,n.rubber,ue(M*k,0,0),y),k===0){let N=r(g,s,ue(M*(o/2-.03),0,0),y);M<0&&(N.rotation.y=Math.PI),r(f,n.chrome,ue(M*(o/2+.005),0,0),y,!1)}r(b,s,null,y,!1),r(m,n.disc,ue(-M*.03,0,0),P,!1),r(new Ue(.05,c*.5,c*.6),n.trim,ue(-M*.02,c*.3,C?-c*.4:c*.4),P,!1),_.push({steer:P,spin:y,front:C})}return _}function u_(i,e,t,n,s,r){let a=i.L,o=i.W,c=a/2,l=[i.zc+i.wb/2,i.zc-i.wb/2],h=R=>R/c,u=R=>$i(i.top,h(R)),d=R=>$i(i.hw,h(R))*o/2,p=R=>{let H=i.sill+(Math.abs(h(R))>.9?(Math.abs(h(R))-.9)*1.2:0);for(let Y of l){let J=R-Y;Math.abs(J)<i.arch&&(H=Math.max(H,i.wr+Math.sqrt(i.arch*i.arch-J*J)*.98))}return H},g=R=>{let H=p(R),Y=u(R),J=d(R),K=.05,ne=Math.min(.11,Math.max(.02,(Y-H)*.3)),X=[[0,H],[J*.5,H],[J-K,H]];X.push(...wr(J-K,H+K,K,-Math.PI/2,0,3).slice(1));let ee=Y-ne,de=5;for(let _e=1;_e<=de;_e++){let Ae=_e/de,De=Ge(H+K,ee,Ae);X.push([J*(1-.022*Math.pow(1-Ae,2)-.03*Math.pow(Ae,3)),De])}let ce=J*.97-ne*.3;return X.push(...wr(ce-ne,ee,ne,0,Math.PI/2,4).slice(1)),X.push([(ce-ne)*.55,Y+.012],[0,Y+.016]),X};r(Sr(Gu(a,110),g),s,null,e),i.bump==="black"&&s.userData.u.uBump.value.set(c-.17,-c+.17,.6,1);let b=i.gh,m=b.z0*c,f=b.z1*c,_=b.z2*c,x=b.z3*c,v=R=>{if(R>=f){let Y=Lt((m-R)/(m-f),0,1);return Ge(u(m),b.roof,Math.sin(Y*Math.PI/2)*.35+Y*.65)}if(R>=_)return b.roof+.012*Math.sin((R-_)/(f-_)*Math.PI);let H=Lt((_-R)/(_-x),0,1);return Ge(b.roof,u(x),Math.pow(H,1.15))},E=(R,H=0)=>{let Y=u(R)-.03,J=v(R)+H,K=d(R)-b.inset+H,ne=K*b.tumble,X=Math.min(.08,Math.max(.005,(J-Y)*.35)),ee=[[0,Y],[K,Y]];for(let de=1;de<=3;de++)ee.push([Ge(K,ne+X*.4,de/3),Ge(Y,J-X,de/3)]);return ee.push(...wr(ne-X*.6,J-X,X,0,Math.PI/2,3).slice(1)),ee.push([0,J+.004]),ee},S=[];for(let R=0;R<=60;R++)S.push(Ge(x,m,R/60));r(Sr(S,R=>E(R)),t.glass,null,e,!1);let C=[];for(let R=0;R<=30;R++)C.push(Ge(_-.02,f+.04,R/30));r(Sr(C,R=>{let H=E(R,.008);return H.slice(H.length-5)},!1),s,null,e);for(let R of[-1,1]){let H=(ce,_e,Ae)=>{let De=[];for(let Ve=0;Ve<=Ae;Ve++){let ie=Ge(ce,_e,Ve/Ae),fe=E(ie,.006),U=fe[fe.length-4];De.push(ue(R*U[0],U[1],ie))}return De},Y=Ge(f,_,.42),J=E(Y,.004),K=v(Y)-u(Y),ne=new Ze(new Ue(.03,K,.09),t.trim);ne.position.set(R*(J[1][0]+J[J.length-4][0])/2,(v(Y)+u(Y))/2,Y),ne.rotation.z=-R*Math.atan2(J[1][0]-J[J.length-4][0],K),e.add(ne);let X=m-.12,ee=d(X),de=r(new Ue(.13,.085,.16),s,ue(R*(ee+.06),u(X)+.08,X));de.rotation.y=R*.15,r(new Ue(.06,.03,.05),t.black,ue(R*(ee+.01),u(X)+.05,X+.02))}let P=(f+_)/2;r(new Ue(o*.75,.25,.4),t.interior,ue(0,u(m)-.05,m-.25),e,!1);for(let R of[-1,1])r(new Ue(.45,.55,.12),t.interior,ue(R*o*.2,u(P)+.1,P-.2),e,!1);let y=c,M=-c,D=d(y-.04),k=d(M+.04),N=u(y-.06),O=u(M+.06),B=[];if(i.lamps==="popup"){for(let R of[-1,1]){let H=c*.8,Y=u(c*.88),J=new It;J.position.set(R*D*.62,Y,H),e.add(J),r(new Ue(.42,.035,.32),s,ue(0,0,.16),J),r(new Ue(.4,.15,.28),t.black,ue(0,-.08,.17),J);let K=r(new Ot(.34,.11),n.lens,ue(0,-.075,.315),J,!1);K.rotation.x=.7,B.push(J)}r(new Ue(D*1.1,.04,.02),t.black,ue(0,.6,y-.03));for(let R of[-1,1])r(new Ue(.2,.06,.02),n.amber,ue(R*D*.72,.46,y-.03))}else{let R=N-(i.lamps==="slim"?.07:.1);for(let Y of[-1,1])r(new Ue(D*.42,.09,.08),n.lens,ue(Y*D*.6,R,y-.06),e,!1),r(new Ue(D*.12,.05,.06),n.amber,ue(Y*D*.82,R-.09,y-.06),e,!1);let H=i.grille==="wide"?D*.7:i.grille==="smile"?D*.5:D*.45;r(new Ue(H,i.grille==="wide"?.12:.06,.05),t.black,ue(0,R-(i.grille==="wide"?.03:0),y-.04)),r(new Ue(D*1.3,.1,.05),t.black,ue(0,i.sill+.14,y-.07))}r(new Ot(.33,.165),t.plate,ue(0,i.sill+.2,y+.012),e,!1);let z=Math.min(O-.12,.8);if(i.tail==="vertical")for(let R of[-1,1])r(new Ue(.12,.38,.06),n.tail,ue(R*k*.88,O-.35,M+.02),e,!1);else{r(new Ue(k*1.9,.16,.05),t.trim,ue(0,z,M+.02),e,!1);for(let R of[-1,1])r(new Ue(k*.5,.13,.05),n.tail,ue(R*k*.68,z,M+.005),e,!1),r(new Ue(k*.14,.13,.05),n.amber,ue(R*k*.36,z,M+.005),e,!1),r(new Ue(k*.12,.13,.05),n.rev,ue(R*k*.22,z,M+.005),e,!1)}let L=r(new Ot(.33,.165),t.plate,ue(0,i.sill+.22,M-.012),e,!1);L.rotation.y=Math.PI;for(let R of i.wing==="gt"?[-1,1]:[1]){let H=r(new Pn(.045,.045,.2,12),t.chrome,ue(R*k*.55,i.sill+.03,M+.04),e,!1);H.rotation.x=Math.PI/2}if(i.wing==="gt"){let R=O+.24,H=M+.22;r(new Ue(o*.86,.025,.26),s,ue(0,R,H));for(let Y of[-1,1])r(new Ue(.03,.24,.1),t.black,ue(Y*o*.3,R-.12,H)),r(new Ue(.02,.1,.3),s,ue(Y*o*.43,R+.02,H))}else i.wing==="duck"?r(new Ue(o*.82,.04,.12),s,ue(0,O+.02,M+.1)):i.wing==="hatch"?r(new Ue(o*.7,.03,.22),t.black,ue(0,i.gh.roof+0,_-.12)):i.wing==="lip"&&r(new Ue(o*.78,.025,.08),s,ue(0,O+.015,M+.08));if(i.vents)for(let R of[-1,1])r(new Ue(.03,.06,.28),t.black,ue(R*(d(l[0]-.55)+.003),.66,l[0]-.55),e,!1);return{pods:B,headPos:[ue(-D*.62,N-.05,y+.1),ue(D*.62,N-.05,y+.1)],tailZ:M}}function f_(i){let[e,t]=Yt(512,96);return t.fillStyle="#060606",t.fillRect(0,0,512,96),t.fillStyle="#ffa21a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,50),jt(e,!1)}function d_(i,e,t,n,s,r){let a=i.L,o=i.W,c=a/2,l=i.H,h=[i.zc+i.wb/2,i.zc-i.wb/2],u=_=>{let x=i.sill;for(let v of h){let E=_-v;Math.abs(E)<i.arch&&(x=Math.max(x,i.wr+Math.sqrt(i.arch**2-E*E)*.98))}return x},d=_=>{let x=Math.abs(_/c),v=u(_),E=l-(x>.985?(x-.985)*6:0),S=o/2-(x>.97?(x-.97)*3:0),C=.16,P=.06,y=[[0,v],[S-P,v]];y.push(...wr(S-P,v+P,P,-Math.PI/2,0,2).slice(1));for(let M=1;M<=4;M++)y.push([S-.03*(M/4)**2,Ge(v+P,E-C,M/4)]);return y.push(...wr(S-.03-C,E-C,C,0,Math.PI/2,4).slice(1)),y.push([0,E+.02]),y};r(Sr(Gu(a,120),d),s,null,e);let p=1.32,g=2.42;for(let _ of[-1,1]){r(new Ue(.03,g-p,a*.78),t.glass,ue(_*(o/2-.005),(p+g)/2,-.25),e,!1);for(let x=0;x<7;x++)r(new Ue(.035,g-p,.07),t.black,ue(_*(o/2),(p+g)/2,-.25-a*.39+x*a*.78/6),e,!1);r(new Ue(.12,.35,.18),t.black,ue(_*(o/2+.35),2,c+.25)),r(new Ue(.4,.03,.03),t.black,ue(_*(o/2+.17),2.25,c+.1))}r(new Ue(.03,2.2,1),t.glass,ue(o/2,1.45,c-1.1),e,!1),r(new Ue(.03,2.2,1),t.glass,ue(o/2,1.45,i.zc-.3),e,!1),r(new Ue(o*.94,1.75,.04),t.glass,ue(0,1.72,c+.005),e,!1),r(new Ue(o*.8,.7,.04),t.glass,ue(0,2,-c-.005),e,!1);let b=new Ft({map:f_(i.dest||"\u56DE\u9001")});r(new Ot(o*.75,.3),b,ue(0,l-.32,c+.03),e,!1);let m=r(new Ot(1.4,.26),b,ue(o/2+.02,2.62,c-2),e,!1);m.rotation.y=Math.PI/2;for(let _ of[-1,1]){for(let x of[0,.22]){let v=r(new Pn(.09,.09,.04,16),n.lens,ue(_*(o/2-.3-x),.68,c+.02),e,!1);v.rotation.x=Math.PI/2}r(new Ue(.15,.1,.03),n.amber,ue(_*(o/2-.12),.9,c+.02),e,!1),r(new Ue(.18,.5,.03),n.tail,ue(_*(o/2-.16),.95,-c-.02),e,!1),r(new Ue(.16,.14,.03),n.amber,ue(_*(o/2-.16),1.3,-c-.02),e,!1)}r(new Ue(o,.28,.06),t.black,ue(0,.5,c)),r(new Ue(o,.28,.06),t.black,ue(0,.5,-c)),r(new Ot(.33,.165),t.plate,ue(0,.75,c+.04),e,!1);let f=r(new Ot(.33,.165),t.plate,ue(0,.75,-c-.04),e,!1);f.rotation.y=Math.PI,r(new Ue(o*.7,.22,2.6),t.roofUnit,ue(0,l+.12,-.5));for(let _=0;_<7;_++)for(let x of[-1,1])r(new Ue(.8,.7,.1),t.interior,ue(x*.6,1.2,c-2.6-_*1.05),e,!1);return{pods:[],headPos:[ue(-o/2+.4,.7,c+.15),ue(o/2-.4,.7,c+.15)],tailZ:-c}}var Nu={};async function p_(){let i=[...new Set(ws.map(t=>t.look.model).filter(Boolean))];if(!i.length)return;let e=new hc;e.setMeshoptDecoder(up),await Promise.all(i.map(async t=>{try{let n=await e.loadAsync(Fv+t);Nu[t]=n.scene}catch(n){console.warn("model load failed",t,n)}}))}function m_(i,e,t,n,s,r,a,o,c){let l=i.clone(!0);l.scale.setScalar(100),l.position.z=-.075,l.updateMatrixWorld(!0);let h=r.tail,u=r.lens,d=[],p=[];l.traverse(f=>{if(!f.isMesh)return;f.castShadow=!0,f.receiveShadow=!0;let _=f.name,x=f.material&&f.material.name||"";if(x==="PAINT_TOP")f.material=a;else if(x==="PAINT_BOT")f.material=o;else if(x==="GLASS")f.material=s.glassT,f.castShadow=!1,f.renderOrder=3;else if(x==="PLASTIC")f.material=s.black;else if(x==="MIRROR")f.material=s.chrome;else if(x==="LENS")f.material=/Light_B|Bumper_B/.test(_)?r.tailLens:r.headLens,f.castShadow=!1;else if(x==="LAMP"){let v=f.material.clone();v.userData.rear=/Light_B|Bumper_B/.test(_),v.emissiveIntensity=0,(v.userData.rear?r.tails:r.heads).push(v),f.material=v}else x==="ENGINE"?f.visible=!1:x==="DASH"&&(f.material=f.material.clone(),f.material.emissiveIntensity=.12);/Ani_Wheel_(FR|BR|BL)\d|Ani_Disc_Scale_FL/.test(_)&&p.push(f)}),t.add(l),l.updateMatrixWorld(!0);for(let f of p){let _=/FR|FL/.test(f.name),x=new F;f.getWorldPosition(x),t.worldToLocal(x);let v=new It;v.position.copy(x),n.add(v);let E=new It;v.add(E);let S=new F;f.getWorldScale(S),f.removeFromParent(),f.position.set(0,0,0),f.scale.copy(S),E.add(f),d.push({steer:v,spin:E,front:_})}let g=.62,b=e.L/2-.1,m=e.W/2*.62;return{pods:[],wheels:d,headPos:[ue(-m,g,b),ue(m,g,b)],tailZ:-e.L/2}}function wp(i,e=0,t={}){let n=Ai(i),s=n.look,r=new It,a=new It;r.add(a);let o=c_(),c=l_(),l=pp();Uu(l,s,e);let h=(f,_,x,v=a,E=!0)=>{let S=new Ze(f,_);return x&&S.position.copy(x),S.castShadow=E&&!t.noShadow,S.receiveShadow=!0,v.add(S),S},u,d,p=null;if(s.model&&Nu[s.model]){p=pp(),Uu(p,s,e),p.userData.bottom=!0;let f=s.paints[(e%s.paints.length+s.paints.length)%s.paints.length];l.userData.u.uSplit.value=-9,p.userData.u.uSplit.value=99,p.userData.u.uBot.value.set(f.bot),u=m_(Nu[s.model],s,a,r,o,c,l,p,h),d=u.wheels,t.noShadow&&r.traverse(_=>{_.isMesh&&(_.castShadow=!1)})}else{u=s.kind==="bus"?d_(s,a,o,c,l,h):u_(s,a,o,c,l,h);let f=s.kind==="bus"?o.rimS:n.price>=1e6?o.rimD:n.id==="sil"?o.rimG:o.rimS;d=h_(s,n.price,r,o,f,h)}let g=[];if(!t.noLights)for(let f of u.headPos){let _=new xs(16773596,0,140,.42,.55,1.2);_.position.copy(f),_.target.position.set(f.x*1.5,-.6,f.z+32),r.add(_,_.target),g.push(_)}let b=null;t.noLights||(b=new mr(16718344,0,8,2),b.position.set(0,.45,u.tailZ-.9),r.add(b));let m=new Ze(new Ot(s.W+.7,s.L+.6),$e.mats.blob);return m.rotation.x=-Math.PI/2,m.position.y=.02,r.add(m),{id:n.id,C:n,root:r,body:a,M:Object.assign({paint:l,paint2:p},c),wheels:d,pods:u.pods,headL:g,tailGlow:b,blob:m,popAngle:0,lightsOn:!1,lightsAuto:!0}}function Ep(i,e,t){i.M.lens.emissiveIntensity=e*2.5,i.M.headLens.emissiveIntensity=e*2.2,i.M.tail.emissiveIntensity=t,i.M.tailLens.emissiveIntensity=t*.9;for(let n of i.M.heads)n.emissiveIntensity=e*2.4;for(let n of i.M.tails)n.emissiveIntensity=t*1.3}function Tp(i){i.root.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of["paint","paint2","tail","amber","rev","lens","headLens","tailLens"])i.M[e]&&i.M[e].dispose();for(let e of[...i.M.heads||[],...i.M.tails||[]])e.dispose();i.root.removeFromParent()}function Vu(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new At(n,3)),i}function Ms(i,e,t,n,s,r,a){let o=new Ue(i,e,t);return o.translate(n,s,r),o.deleteAttribute("uv"),Vu(o,a)}function g_(i,e,t,n,s){let r=new Pn(i,i,e,14);return r.rotateZ(Math.PI/2),r.translate(t,n,s),r.deleteAttribute("uv"),Vu(r,[.04,.04,.04])}function b_(i){let e=i.L,t=i.W,n=e/2,s=i.gh,r=b=>{let m=.3;for(let f of i.axles){let _=b-f,x=i.wr+.06;Math.abs(_)<x&&(m=Math.max(m,i.wr+Math.sqrt(x*x-_*_)))}return m},a=b=>{let m=r(b),f=$i(i.top,b/n),_=$i(i.hw,b/n)*t/2,x=.09;return[[0,m],[_-.05,m],[_,m+.06],[_,f-x],...wr(_-x,f-x,x,0,Math.PI/2,3).slice(1),[0,f+.015]]},o=Vu(Sr(Gu(e,48),a),[1,1,1]),c=b=>{let m=b/n;return m>s[1]?Ge(s[4],$i(i.top,s[0]),(m-s[1])/(s[0]-s[1])):m>s[2]?s[4]:Ge(s[4],$i(i.top,s[3]),(s[2]-m)/(s[2]-s[3]))},l=b=>{let m=$i(i.top,b/n)-.02,f=Math.max(m+.01,c(b)),_=$i(i.hw,b/n)*t/2-.06,x=_*.8;return[[0,m],[_,m],[x,f-.05],[x-.06,f],[0,f+.01]]},h=[];for(let b=0;b<=24;b++)h.push(Ge(s[3]*n,s[0]*n,b/24));let u=Sr(h,l),d=u.attributes.position,p=d.count,g=new Float32Array(p*3);for(let b=0;b<p;b++){let m=Math.abs(d.getX(b))<t*.33&&d.getY(b)>s[4]-.03;g.set(m?[1,1,1]:[.04,.05,.06],b*3)}return u.setAttribute("color",new At(g,3)),[o,u]}var Fu=(()=>{let i=[.05,.05,.05],e=[.04,.05,.06],t={sedan:{L:4.7,Wd:1.76,mass:1450,r:.32,lights:{y:.86,w:.4},look:{L:4.7,W:1.76,wr:.32,axles:[1.38,-1.42],top:[[-1,.66],[-.95,.95],[-.6,.97],[.3,.92],[.9,.78],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.08,-.4,-.62,1.45]}},kei:{L:3.4,Wd:1.48,mass:900,r:.28,lights:{y:.95,w:.25},look:{L:3.4,W:1.48,wr:.28,axles:[1.2,-1.2],top:[[-1,.7],[-.97,1],[.55,1],[.9,.85],[1,.68]],hw:[[-1,.95],[-.95,1],[1,.92]],gh:[.6,.38,-.9,-.97,1.72]}},van:{L:4.8,Wd:1.82,mass:1800,r:.33,lights:{y:1,w:.35},look:{L:4.8,W:1.82,wr:.33,axles:[1.45,-1.45],top:[[-1,.75],[-.97,1.05],[.5,1.05],[.85,.92],[1,.72]],hw:[[-1,.95],[-.95,1],[1,.93]],gh:[.55,.3,-.92,-.97,1.88]}},taxi:{L:4.6,Wd:1.7,mass:1400,r:.31,lights:{y:.84,w:.36},look:{L:4.6,W:1.7,wr:.31,axles:[1.35,-1.35],top:[[-1,.66],[-.95,.92],[-.6,.94],[.3,.9],[.9,.76],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.1,-.38,-.6,1.42]}},truck:{L:8.6,Wd:2.45,mass:9e3,r:.5,lights:{y:.9,w:.3}}};for(let n in t){let s=t[n],r;n==="truck"?r=[Ms(s.Wd,1.6,2.1,0,1.55,s.L/2-1.05,[1,1,1]),Ms(s.Wd*.98,.7,.1,0,1.95,s.L/2-.02,e),Ms(s.Wd+.05,2.6,6.2,0,2.3,-1.1,[.92,.92,.9]),Ms(s.Wd*.95,.35,s.L,0,.8,0,i)]:(r=b_(s.look),r.push(Ms(s.Wd*.98,.14,.1,0,.45,s.L/2-.04,i),Ms(s.Wd*.98,.14,.1,0,.45,-s.L/2+.04,i)),n==="taxi"&&r.push(Ms(.5,.18,.18,0,1.53,-.15,[1,.85,.5])));let a=s.look?s.look.axles:[3.1,-1.6,-2.9];for(let c of a)for(let l of[-1,1])r.push(g_(s.r,.24,l*(s.Wd/2-.16),s.r,c));s.geo=lc(r.map(c=>c.index?c.toNonIndexed():c)),s.geo.computeBoundingSphere();let o=[];for(let c of[-1,1]){let l=new Ue(s.lights.w,.14,.04);l.translate(c*(s.Wd/2-s.lights.w/2-.08),s.lights.y,-s.L/2-.01),o.push(l)}s.tailGeo=lc(o)}return t})(),ft=ws[0].spec;function Cu(i){let e=ft.torque;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let n=(i-e[t-1][0])/(e[t][0]-e[t-1][0]);return Ge(e[t-1][1],e[t][1],n)}return e[e.length-1][1]}var mp=i=>Math.sin(1.5*Math.atan(13*i-.25*(13*i-Math.atan(13*i)))),x_=19.5;function v_(){return{x:0,z:0,y:0,psi:0,vx:0,vz:0,r:0,wr:0,wf:0,gear:2,rpm:800,delta:0,thr:0,brk:0,hb:0,shiftT:0,ax:0,ay:0,u:0,v:0,ti:0,s:0,d:0,grade:0,slipR:0,slipF:0,beta:0,wallHit:0,limiter:0,clutchSlip:0,lastShift:0,revT:0,skid:0,dist:0,t:0}}var T=v_();function __(i){ft=Ai(i).spec,T.rpm=ft.idle,T.gear>=ft.gears.length&&(T.gear=ft.gears.length-1)}function Ss(i,e=0,t={}){let n=q.at(i,e),s=q.idxOf(i);T.x=n.x,T.z=n.z,T.y=n.y,T.psi=Math.atan2(q.T[s*3],q.T[s*3+2]),T.vx=T.vz=T.r=T.wr=T.wf=0,T.gear=2,T.rpm=ft.idle,T.ti=s,T.s=i,T.d=e,T.delta=0,t.speed&&(T.vx=Math.sin(T.psi)*t.speed,T.vz=Math.cos(T.psi)*t.speed,T.wr=T.wf=t.speed/ft.rw)}function Ou(i){let e=ft.gears.length-1,t=T.gear+i;t===1&&(t+=i),!(t<0||t>e)&&(t===0&&T.u>2||(T.gear=t,T.shiftT=ft.m>5e3?.35:.14,T.lastShift=T.t,Zn.shift&&Zn.shift()))}function y_(i,e,t){let n=Ge(q.W[i],q.W[e],t),s=Ge(q.PADL[i],q.PADL[e],t);return[-n/2-s,n/2]}function Ap(i,e){let t=ft;T.t+=i;let n=Math.sin(T.psi),s=Math.cos(T.psi),r=n,a=s,o=s,c=-n,l=T.vx*r+T.vz*a,h=T.vx*o+T.vz*c,u=Math.hypot(l,h),d=e.thr,p=e.brk;if(Pe.trans==="at")if(T.gear===0){let Oe=p;p=d,d=Oe,e.thr>.1&&l>-.5&&(T.gear=2,T.shiftT=.1)}else p>.2&&Math.abs(l)<.8&&e.thr<.05?(T.revT+=i,T.revT>.35&&(T.gear=0,T.revT=0)):T.revT=0;T.thr=Ge(T.thr,d,1-Math.exp(-i*18)),T.brk=Ge(T.brk,p,1-Math.exp(-i*22)),T.hb=e.hb;let g=t.m>5e3,b=(g?.6:.62)/(1+l*l/(g?300:520)),m=e.steer*b;T.beta=u>2?Math.atan2(h,Math.abs(l)):0,Pe.assist&&u>6&&l>0&&(m+=Lt(T.beta*.9,-.5,.5)*(1-Math.abs(e.steer)*.35)),m=Lt(m,-.62,.62);let f=(e.analog?9:3.2+(Math.sign(m)!==Math.sign(T.delta)?3:0))*(g?.6:1);T.delta+=Lt(m-T.delta,-f*i,f*i);let _=T.delta,x=9.81,v=t.a+t.b,E=Lt(t.m*T.ax*t.h/v,-.3*t.m*x,.3*t.m*x),S=Math.max(.12*t.m*x,t.m*x*t.b/v-E),C=Math.max(.12*t.m*x,t.m*x*t.a/v+E);T.shiftT>0&&(T.shiftT-=i);let P=t.gears[T.gear]*t.fd,y=t.drive[0],M=t.drive[1],D=y*T.wf+M*T.wr,k=Math.abs(D*P)*60/(2*Math.PI),N=Cu(t.idle),O=0,B=!1;if(T.clutchSlip=0,T.gear===1||T.shiftT>0){let Oe=T.thr>.05?t.idle+T.thr*(t.redline-t.idle)*.9:t.idle;T.rpm=Ge(T.rpm,Math.min(Oe,t.redline+100),1-Math.exp(-i*(T.thr>.05?7:4)))}else{let Oe=t.idle*1.7+T.thr*t.redline*.3;if(k<Oe&&(Math.abs(T.gear-2)<=1||T.gear===0)&&T.thr>.05){let Ke=Math.max(k,t.idle*1.8+T.thr*t.redline*.42);T.rpm=Ge(T.rpm,Ke,1-Math.exp(-i*10)),O=Cu(T.rpm)*T.thr*P*t.eta*.95,T.clutchSlip=1}else if(k<t.idle)T.rpm=Ge(T.rpm,t.idle+T.thr*400,1-Math.exp(-i*8)),O=(T.brk>.1?0:(.12+T.thr*.3)*N)*P*t.eta;else{T.rpm=k,B=!0;let Ke=T.thr*Cu(T.rpm)-(1-T.thr)*N*(.1+T.rpm/t.redline*.35);T.rpm>t.redline&&(Ke=-N*.25,T.limiter=.08),T.limiter>0&&(T.limiter-=i,Ke=Math.min(Ke,-N*.1)),O=Ke*P*t.eta}}let z=B?t.Ie*P*P:0,L=(Oe,ve,Ke,qe,lt,G,Me)=>{let Q=Math.max(Math.abs(G),3.5),ae=-Me/Q,Te=t.mu*lt*x_,be=(Oe+i/ve*(Ke+Te*t.rw*G/Q))/(1+i/ve*Te*t.rw*t.rw/Q),Je=i/ve*qe;Math.abs(be)<=Je?be=0:be-=Math.sign(be)*Je;let gt=(be*t.rw-G)/Q,yt=Math.hypot(gt,ae),ut=t.mu*lt*mp(yt);if(Te*Math.abs(gt)>ut*1.04&&qe<1){let wn=yt>1e-5?ut*gt/yt:0;be=Oe+i/ve*(Ke-wn*t.rw),Math.abs(be)<=Je?be=0:be-=Math.sign(be)*Je,gt=(be*t.rw-G)/Q,yt=Math.hypot(gt,ae),ut=t.mu*lt*mp(yt)}return[be,yt>1e-5?ut*gt/yt:0,yt>1e-5?ut*ae/yt:0,yt]},R=T.brk*t.brake*(1-t.brakeBias)*t.rw+T.hb*t.hbTorque,H=L(T.wr,t.Iwr+z*M,O*M,R,C,l,h-t.b*T.r);T.wr=H[0];let Y=H[1],J=H[2],K=Math.cos(_),ne=Math.sin(_),X=h+t.a*T.r,ee=l*K+X*ne,de=-l*ne+X*K,ce=T.brk*t.brake*t.brakeBias*t.rw,_e=L(T.wf,t.Iwf+z*y,O*y,ce,S,ee,de);T.wf=_e[0];let Ae=_e[1]*K-_e[2]*ne,De=_e[1]*ne+_e[2]*K,Ve=.5*1.2*t.CdA*u,ie=Y+Ae-Ve*l-t.roll*t.m*x*Math.sign(l)*Math.min(1,Math.abs(l)),fe=J+De-Ve*h;ie-=t.m*x*T.grade;let U=t.a*De-t.b*J,Fe=ie/t.m,he=fe/t.m;T.vx+=(r*Fe+o*he)*i,T.vz+=(a*Fe+c*he)*i,T.r+=U/t.Iz*i,u<.6&&T.thr<.05&&(T.brk>.1||T.hb>.5)&&(T.vx*=.8,T.vz*=.8,T.r*=.8),T.psi+=T.r*i,T.x+=T.vx*i,T.z+=T.vz*i,T.ax=Ge(T.ax,Fe,1-Math.exp(-i*8)),T.ay=Ge(T.ay,he,1-Math.exp(-i*8)),T.u=l,T.v=h,T.slipR=H[3],T.slipF=_e[3],T.skid=Math.max(Lt((H[3]-.14)*3,0,1),Lt((_e[3]-.16)*3,0,1))*Lt(u/6,0,1),T.dist+=u*i;let Ee=q.project(T.x,T.z,T.ti);T.ti=Ee.i,T.s=Ee.s,T.d=Ee.d,T.y=Ee.y;let me=Ee.i,Xe=(me+1)%q.n,[Ie,I]=y_(me,Xe,Ee.f),w=q.R[me*3],j=q.R[me*3+2],se=q.T[me*3+1],le=Math.hypot(q.T[me*3],q.T[me*3+2]);T.grade=se/le*(r*q.T[me*3]+a*q.T[me*3+2])/le;let re=Math.sin(T.psi),Be=Math.cos(T.psi),ye=t.halfL,Re=t.halfW,st=-1e9,pe=1e9,Ne=null,Ye=null;for(let[Oe,ve]of[[ye,Re],[ye,-Re],[-ye,Re],[-ye,-Re],[0,Re],[0,-Re]]){let Ke=re*Oe+Be*ve,qe=Be*Oe-re*ve,lt=T.d+Ke*w+qe*j;lt>st&&(st=lt,Ne=[Oe,ve]),lt<pe&&(pe=lt,Ye=[Oe,ve])}T.wallHit=0;for(let[Oe,ve,Ke]of[[st-(I-.05),1,Ne],[Ie+.05-pe,-1,Ye]]){if(Oe<=0)continue;T.x-=w*Oe*ve,T.z-=j*Oe*ve;let qe=(T.vx*w+T.vz*j)*ve;if(qe>0){let G=1.22*qe*t.m;T.vx-=w*ve*qe*(1+.22),T.vz-=j*ve*qe*(1+.22);let Me=-j,Q=w,ae=T.vx*Me+T.vz*Q,Te=Math.min(Math.abs(ae),qe*.5)*Math.sign(ae);T.vx-=Me*Te,T.vz-=Q*Te;let be=-w*ve*G,Je=-j*ve*G,gt=be*r+Je*a,yt=be*o+Je*c;T.r+=(Ke[0]*yt-Ke[1]*gt)/t.Iz*.6,T.wallHit=qe}}}function Rp(){if(Pe.trans!=="at"||T.shiftT>0||T.gear<2||T.t-T.lastShift<.45)return;let i=ft.redline,e=ft.gears.length-1,t=T.thr>.85?i*.955:Ge(i*.38,i*.9,T.thr);if(T.rpm>t&&T.gear<e&&T.slipR<.3)Ou(1);else if(T.gear>2&&T.rpm<(T.brk>.2?i*.42:i*.29)){let n=ft.gears[T.gear-1]*ft.fd,s=ft.drive,r=s[0]*T.wf+s[1]*T.wr;Math.abs(r*n)*60/(2*Math.PI)<i*.88&&Ou(-1)}}var Un={cars:[],group:new It,tailMat:null},Mc=[15921904,15921904,1710620,10133155,2965340,7019291,14210248,3885626,12896203];function M_(i){Gt.add(Un.group),Un.tailMat=new je({color:4195332,emissive:16717064,emissiveIntensity:1.5});let e=["sedan","sedan","sedan","kei","kei","van","truck","truck","taxi","taxi"];for(let t=0;t<i;t++){let n=e[t%e.length],s=Fu[n],r=Mc[Math.floor(Ut()*Mc.length)];n==="taxi"&&(r=[1118481,14926107,3107644,15921904][t%4]),n==="truck"&&(r=[15921904,3104680,4033098][t%3]);let a=new je({color:r,vertexColors:!0,roughness:.38,metalness:.25,envMapIntensity:1}),o=new Ze(s.geo,a);o.castShadow=!0,o.receiveShadow=!0;let c=new Ze(s.tailGeo,Un.tailMat);o.add(c);let l=new Ze(new Ot(s.Wd+.6,s.L+.8),$e.mats.blob);l.rotation.x=-Math.PI/2,l.position.y=.03,o.add(l),Un.group.add(o),Un.cars.push({mesh:o,T:s,kind:n,s:0,lane:0,d:0,v:20,v0:22,cool:Ce(4,12),pushV:0,pushD:0,yawOff:0,active:!0})}Ta()}function Cp(i){return q.LN[q.idxOf(i)]}function Pp(i,e){let t=q.ZN[q.idxOf(i)],n=t===2?26:t===0?17.5:20.5,s=e.kind==="truck"?.85:1;return n*s*(.85+e.seed*.35)+(e.lane===0?-2:e.lane*1.5)}function Ip(i,e){i.s=(e%q.L+q.L)%q.L;let t=Cp(i.s);i.lane=Math.floor(Ut()*t),i.kind==="truck"&&(i.lane=0),i.d=q.laneCenter(q.idxOf(i.s),i.lane),i.seed=Ut(),i.v=Pp(i.s,i)*.95,i.pushV=0,i.pushD=0,i.yawOff=0}function Ta(){let i=Pe.traffic,e=Math.min(Un.cars.length,es[Pe.quality].traffic);Un.group.visible=i,Un.cars.forEach((t,n)=>{t.active=i&&n<e,t.mesh.visible=t.active;let s=60+n/e*1600-260+Ce(-15,15);Math.abs(s)<45&&(s+=110),Ip(t,T.s+s),t.x=t.z=1e9})}var yr=i=>(i=i%q.L,i>q.L/2&&(i-=q.L),i<-q.L/2&&(i+=q.L),i),S_=ue();function Lp(i){if(!Pe.traffic)return;let e=Un.cars.filter(t=>t.active);for(let t of e){let n=yr(t.s-T.s);if(n<-420||n>1500){let s=0,r;do r=T.s+(Ut()<.8?Ce(500,1400):Ce(-400,-260)),s++;while(s<6&&e.some(a=>a!==t&&Math.abs(yr(a.s-r))<25));Ip(t,r)}}for(let t of e){let n=Cp(t.s);t.lane>=n&&(t.lane=n-1);let s=1e9,r=0;for(let f of e){if(f===t)continue;let _=yr(f.s-t.s);_>0&&_<s&&Math.abs(f.d-t.d)<2.6&&(s=_,r=f.v)}let a=yr(T.s-t.s),o=Math.hypot(T.vx,T.vz);a>0&&a<s&&Math.abs(T.d-t.d)<2.4&&(s=a,r=o),s-=t.T.L/2+2.5;let c=Pp(t.s,t),l=4+t.v*1.3+t.v*(t.v-r)/6,h=1.4*(1-Math.pow(t.v/c,4)-Math.pow(Math.max(0,l)/Math.max(1,s),2));if(h=Lt(h,-7,1.8),t.v=Math.max(0,t.v+h*i+t.pushV*i),t.pushV*=Math.exp(-i*3),t.braking=h<-1.2,t.cool-=i,t.cool<0&&t.kind!=="truck"){t.cool=Ce(6,16);let f=t.lane+(s<40?Ut()<.5?1:-1:Ut()<.3?-1:0);if(f!==t.lane&&f>=0&&f<n){let _=q.laneCenter(q.idxOf(t.s),f);!e.some(v=>v!==t&&Math.abs(v.d-_)<2.4&&Math.abs(yr(v.s-t.s))<22)&&!(Math.abs(T.d-_)<2.4&&Math.abs(yr(T.s-t.s))<25)&&(t.lane=f)}}t.s=(t.s+t.v*i)%q.L;let u=q.idxOf(t.s),d=q.laneCenter(u,t.lane),p=t.d;t.d+=Lt(d-t.d,-1.6*i,1.6*i)+t.pushD*i,t.pushD*=Math.exp(-i*4);let g=q.W[u];t.d=Lt(t.d,-g/2+t.T.Wd/2+.3,g/2-t.T.Wd/2-.3),t.yawOff=Ge(t.yawOff,-Math.atan2((t.d-p)/Math.max(i,.001),Math.max(t.v,3)),.2);let b=q.at(t.s,t.d,S_),m=Math.atan2(q.T[u*3],q.T[u*3+2]);t.mesh.position.copy(b),t.mesh.rotation.set(-Math.atan(q.T[u*3+1]/Math.hypot(q.T[u*3],q.T[u*3+2])),m+t.yawOff,0,"YXZ"),t.x=b.x,t.z=b.z,t.yaw=m}Un.tailMat.emissiveIntensity=ri.night*2.2+.4,w_()}function w_(){let i=Math.sin(T.psi),e=Math.cos(T.psi),t=ft.halfW,n=Math.max(3,Math.round(ft.halfL*2/(t*1.6))),s=[];for(let r=0;r<n;r++)s.push([-ft.halfL+t+(ft.halfL*2-2*t)*r/(n-1),t]);for(let r of Un.cars){if(!r.active)continue;let a=r.x-T.x,o=r.z-T.z;if(a*a+o*o>225)continue;let c=r.yaw,l=Math.sin(c),h=Math.cos(c),u=r.T.Wd/2,d=Math.max(2,Math.round(r.T.L/(r.T.Wd*.9)));for(let[p,g]of s){let b=T.x+i*p,m=T.z+e*p;for(let f=0;f<d;f++){let _=-r.T.L/2+u+(r.T.L-2*u)*(f/(d-1)),x=r.x+l*_,v=r.z+h*_,E=b-x,S=m-v,C=Math.hypot(E,S),P=g+u;if(C>=P||C<1e-4)continue;E/=C,S/=C;let y=P-C,M=ft.m,D=r.T.mass,k=D/(M+D);T.x+=E*y*k,T.z+=S*y*k,r.pushD+=-(E*q.R[q.idxOf(r.s)*3]+S*q.R[q.idxOf(r.s)*3+2])*y*(1-k)*30;let N=l*r.v,O=h*r.v,B=(T.vx-N)*E+(T.vz-O)*S;if(B<0){let L=-1.25*B/(1/M+1/D);T.vx+=L/M*E,T.vz+=L/M*S,r.v=Math.max(0,r.v-L/D*(E*l+S*h)),r.pushD+=-L/D*(E*q.R[q.idxOf(r.s)*3]+S*q.R[q.idxOf(r.s)*3+2])*2;let R=-E*g,H=-S*g,Y=p+(R*i+H*e),J=R*e-H*i,K=L*(E*i+S*e),ne=L*(E*e-S*i);T.r+=(Y*ne-J*K)/ft.Iz*.5,we.onCrash(Math.abs(B))}}}}}var Wn=!0,te={on:Wn,status:Wn?"loading":"off",user:null,uid:null,name:"",chips:null,cars:["ae"],joined:!1,casino:null,drive:null,room:null,peers:new Map,offset:0,sendT:0,listeners:[],err:""},vn=()=>{for(let i of te.listeners)try{i()}catch(e){console.error(e)}},wa=i=>!Wn||Ai(i).price===0||te.cars.includes(i);async function E_(){if(Wn)try{let i="https://www.gstatic.com/firebasejs/12.19.0/",e=c=>new URL("./"+c+new URL(import.meta.url).search,import.meta.url).href,[{initializeApp:t},n,s,r,a]=await Promise.all([import(i+"firebase-app.js"),import(i+"firebase-auth.js"),import(e("firebase-config.js")),import(e("net.js")),import(e("server-config.js"))]);te.DRIVE_URL=a.SERVER_URL.replace(/\/ws$/,"/drive");let o=n.getAuth(t(s.firebaseConfig));te.login=async()=>{let c=new n.GoogleAuthProvider;c.setCustomParameters({prompt:"select_account"});try{await n.signInWithPopup(o,c)}catch(l){if(l&&(l.code==="auth/popup-blocked"||l.code==="auth/operation-not-supported-in-this-environment"))await n.signInWithRedirect(o,c);else throw l}},te.logout=()=>(Sc(),n.signOut(o)),n.onAuthStateChanged(o,c=>{if(te.user=c,te.casino&&(te.casino.close(),te.casino=null),!c){te.status="signedout",te.uid=null,te.chips=null,te.cars=["ae"],Sc(),vn();return}te.status="connecting",vn(),te.getToken=()=>c.getIdToken(),te.casino=r.connect({getToken:te.getToken,onReady:(l,h)=>{te.uid=h,gp(l.players&&l.players[h]),te.status="online",vn()},onBatch:l=>{let h=!1;for(let u of l)u.type==="player"&&u.uid===te.uid&&(gp(u.p),h=!0);h&&vn()},onStatus:(l,h)=>{!l&&te.status==="online"&&(te.status="connecting",vn()),h&&(te.err=h,vn())}})})}catch(i){console.error(i),te.status="error",te.err="\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F",vn()}}function gp(i){te.joined=!!i,i&&(te.chips=i.chips,te.name=i.name||"",te.cars=["ae",...Array.isArray(i.cars)?i.cars:[]])}async function T_(i){let e=await te.casino.call("carBuy",{car:i});te.cars=["ae",...e.cars],te.chips=e.chips,vn()}function Wu(i){if(!Wn||!te.getToken)return;Sc(),te.room=i,te.leaving=!1;let e;try{e=new WebSocket(te.DRIVE_URL+"?room="+encodeURIComponent(i))}catch{te.err="\u90E8\u5C4B\u306B\u3064\u306A\u304C\u3089\u306A\u304B\u3063\u305F",vn();return}te.drive=e,te.roomState="connecting",vn(),e.onopen=async()=>{try{let t=await te.getToken();e.send(JSON.stringify({type:"auth",token:t,name:te.name||"\u30C9\u30E9\u30A4\u30D0\u30FC",car:_p.car,paint:_p.paint}))}catch{e.close()}},e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.now&&(te.offset=Ge(te.offset||n.now-Date.now(),n.now-Date.now(),.1)),A_(n)},e.onclose=()=>{te.drive===e&&(te.drive=null,te.roomState="off",Dp(),vn(),te.room===i&&!te.leaving&&setTimeout(()=>{te.room===i&&!te.drive&&Wu(i)},2500))}}function Sc(){te.leaving=!0;let i=te.drive;if(te.drive=null,te.room=null,te.roomState="off",i)try{i.close()}catch{}Dp(),vn()}function Ar(i){te.drive&&te.drive.readyState===1&&te.roomState==="in"&&te.drive.send(JSON.stringify(i))}function A_(i){if(i.type==="welcome"){te.roomState="in",te.uid=i.you;for(let e of i.peers)Pu(e);i.race&&bp(i.race,!0),vn()}else if(i.type==="join")Pu(i.peer),kt(Rc(i.peer.name)+" \u304C\u6765\u305F","#9fe0ff",1.6),vn();else if(i.type==="leave")Bu(i.uid),vn();else if(i.type==="st"){let e=te.peers.get(i.u);e&&(e.snaps.push({t:i.now,s:i.p}),e.snaps.length>30&&e.snaps.shift())}else if(i.type==="meta"){let e=te.peers.get(i.u);e&&(e.car!==i.car||e.paint!==i.paint)&&(Bu(i.u),Pu({uid:i.u,name:i.name,car:i.car,paint:i.paint}))}else i.type==="race"?bp(i.race,!1):i.type==="result"?ku(i):i.type==="error"&&kt(String(i.error||"\u30A8\u30E9\u30FC").slice(0,40),"#ff8a7a",2)}var Rc=i=>String(i||"\u30C9\u30E9\u30A4\u30D0\u30FC").slice(0,12);function R_(i){let[e,t]=Yt(256,64);t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.roundRect?t.roundRect(2,8,252,48,14):t.rect(2,8,252,48),t.fill(),t.fillStyle="#fff",t.font='700 32px "Zen Kaku Gothic New","Hiragino Sans",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(Rc(i),128,33);let n=new To(new sa({map:jt(e,!1),depthTest:!1,transparent:!0,fog:!1}));return n.scale.set(2.4,.6,1),n.renderOrder=10,n}function Pu(i){if(!i||i.uid===te.uid||te.peers.has(i.uid))return;let e=wp(i.car,i.paint||0,{noLights:!0});Gt.add(e.root);let t=R_(i.name);t.position.y=Ai(i.car).look.kind==="bus"?4:2.2,e.root.add(t),te.peers.set(i.uid,{uid:i.uid,name:Rc(i.name),car:i.car,paint:i.paint||0,veh:e,snaps:[],spec:Ai(i.car).spec,x:1e9,z:1e9,yaw:0,vx:0,vz:0,s:0})}function Bu(i){let e=te.peers.get(i);e&&(Tp(e.veh),te.peers.delete(i))}function Dp(){for(let i of[...te.peers.keys()])Bu(i)}var C_=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t};function P_(i){if(!te.peers.size)return;let e=Date.now()+te.offset-140;for(let t of te.peers.values()){let n=t.snaps;if(!n.length){t.veh.root.visible=!1;continue}t.veh.root.visible=!0;let s=n[0],r=n[n.length-1];for(let x=0;x<n.length-1;x++)if(n[x].t<=e&&n[x+1].t>=e){s=n[x],r=n[x+1];break}let a;if(e>=r.t){let x=Math.min(.3,(e-r.t)/1e3);a=r.s.slice(),a[0]+=a[4]*x,a[2]+=a[5]*x}else{let x=Lt((e-s.t)/Math.max(1,r.t-s.t),0,1);a=s.s.map((v,E)=>E===3?C_(v,r.s[3],x):Ge(v,r.s[E],x))}let[o,c,l,h,u,d,p,g,b,m]=a,f=t.veh.root;f.position.set(o,c,l),f.rotation.set(0,h,0);let _=Math.hypot(u,d);for(let x of t.veh.wheels)x.spin.rotation.x+=_/t.spec.rw*i,x.front&&(x.steer.rotation.y=p);Ep(t.veh,m>.5?1:0,(m>.5?1.2:.08)+b*4.5);for(let x of t.veh.pods)x.rotation.x=m>.5?-.7:0;t.x=o,t.z=l,t.yaw=h,t.vx=u,t.vz=d,t.s=a[10]}}function I_(i){te.roomState==="in"&&(te.sendT-=i,!(te.sendT>0)&&(te.sendT=1/12,Ar({type:"st",p:[T.x,T.y,T.z,T.psi,T.vx,T.vz,T.delta,Math.min(T.rpm,19999),T.brk,Qe&&Qe.lightsOn?1:0,T.s,T.gear]})))}function L_(){if(!te.peers.size)return;let i=Math.sin(T.psi),e=Math.cos(T.psi),t=ft.halfL,n=ft.halfW,s=[-t+n,0,t-n];for(let r of te.peers.values()){let a=r.x-T.x,o=r.z-T.z;if(a*a+o*o>400)continue;let c=r.spec,l=Math.sin(r.yaw),h=Math.cos(r.yaw),u=c.halfW,d=Math.max(2,Math.round(c.halfL*2/(c.halfW*1.8)));for(let p of s){let g=T.x+i*p,b=T.z+e*p;for(let m=0;m<d;m++){let f=-c.halfL+u+(c.halfL*2-2*u)*(m/(d-1)),_=g-(r.x+l*f),x=b-(r.z+h*f),v=Math.hypot(_,x),E=n+u;if(v>=E||v<1e-4)continue;_/=v,x/=v;let S=E-v,C=c.m/(ft.m+c.m);T.x+=_*S*C,T.z+=x*S*C;let P=(T.vx-r.vx)*_+(T.vz-r.vz)*x;if(P<0){let y=-1.25*P/(1/ft.m+1/c.m);T.vx+=y/ft.m*_,T.vz+=y/ft.m*x;let M=p-(_*i+x*e)*n,D=-(_*e-x*i)*n;T.r+=(M*y*(_*e-x*i)-D*y*(_*i+x*e))/ft.Iz*.5,we.onCrash(Math.abs(P))}}}}}var pn={cur:null};function bp(i,e){if(!i||!Array.isArray(i.grid))return;let t=i.grid.indexOf(te.uid);if(pn.cur={id:i.id,startAt:i.startAt,laps:i.laps,grid:i.grid,me:t>=0,cross:0,done:!1,results:i.results||[],placed:!1,t:0},t<0){kt("\u30EC\u30FC\u30B9\u304C\u59CB\u307E\u3063\u305F\uFF08\u53C2\u52A0\u306F\u6B21\u304B\u3089\uFF09","#ffb347",2.5);return}if(e&&Date.now()+te.offset>i.startAt){pn.cur.me=!1;return}let n=Math.floor(t/2),s=t%2,r=q.L-45-n*11;Ss(r,q.laneCenter(q.idxOf(r),Math.min(s,q.LN[q.idxOf(r)]-1))),pn.cur.placed=!0,Bt.init=!1,at("results").style.display="none",we.state==="menu"&&ju(!0),we.state==="pause"&&Es(!1)}function D_(){let i=pn.cur;return i&&i.me&&!i.done&&Date.now()+te.offset<i.startAt}function U_(i,e){let t=pn.cur;if(!t||!t.me){at("count").style.opacity=0;return}let n=Date.now()+te.offset,s=(t.startAt-n)/1e3,r=at("count");s>0?(r.style.opacity=1,r.textContent=s>3?"\u307E\u3082\u306A\u304F\u30B9\u30BF\u30FC\u30C8":String(Math.ceil(s))):s>-1.2?(r.style.opacity=1,r.textContent="GO!"):r.style.opacity=0,!(s>0||t.done)&&(t.t=-s,e&&(t.cross++,t.cross>t.laps?(t.done=!0,Ar({type:"fin",id:t.id,time:t.t}),kt("\u30B4\u30FC\u30EB "+si(t.t),"#ffb347",3)):t.cross>1&&kt("\u30E9\u30C3\u30D7 "+(t.cross-1)+" / "+t.laps,"#fff",1.5)))}function ku(i){let e=pn.cur;if(!e||e.id!==i.id)return;e.results=i.results;let t=at("results");t.style.display="block",t.innerHTML="";let n=document.createElement("div");n.className="rh",n.textContent=`\u30EC\u30FC\u30B9\u7D50\u679C\uFF08${i.results.length}/${i.total}\u4EBA\u30B4\u30FC\u30EB\uFF09`,t.appendChild(n),i.results.forEach((s,r)=>{let a=document.createElement("div");a.className="rr"+(s.uid===te.uid?" me":"");let o=document.createElement("b");o.textContent=r+1+"\u4F4D";let c=document.createElement("span");c.textContent=Rc(s.name);let l=document.createElement("span");l.className="num",l.textContent=si(s.time),a.append(o,c,l),t.appendChild(a)}),clearTimeout(ku.t),ku.t=setTimeout(()=>{t.style.display="none"},12e3)}var Zn={ctx:null,on:!1,init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}let i;try{i=new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ctx=i;let e=i.createGain();e.gain.value=Pe.sound?.7:0,e.connect(i.destination),this.master=e;let t=i.createConvolver(),n=i.sampleRate*2.2,s=i.createBuffer(2,n,i.sampleRate);for(let N=0;N<2;N++){let O=s.getChannelData(N);for(let B=0;B<n;B++)O[B]=(Math.random()*2-1)*Math.pow(1-B/n,3.2)}t.buffer=s;let r=i.createGain();r.gain.value=0,t.connect(r),r.connect(e),this.wet=r;let a=i.createGain();a.connect(e),a.connect(t),this.bus=a;let o=i.createBuffer(1,i.sampleRate*2,i.sampleRate),c=o.getChannelData(0);for(let N=0;N<c.length;N++)c[N]=Math.random()*2-1;this.nb=o;let l=()=>{let N=i.createBufferSource();return N.buffer=o,N.loop=!0,N.start(),N},h=i.createWaveShaper(),u=new Float32Array(1024);for(let N=0;N<1024;N++){let O=N/512-1;u[N]=Math.tanh(O*2.6)}h.curve=u;let d=i.createBiquadFilter();d.type="lowpass",d.Q.value=2.2;let p=i.createGain();p.gain.value=0;let g=i.createGain();g.gain.value=.35;let b=(N,O)=>{let B=i.createOscillator();B.type=N;let z=i.createGain();return z.gain.value=O,B.connect(z),z.connect(g),B.start(),B};this.o1=b("sawtooth",.55),this.o2=b("square",.35),this.o3=b("sawtooth",.22),this.o4=b("triangle",.4),g.connect(h),h.connect(d),d.connect(p),p.connect(a),this.elp=d,this.eg=p;let m=l(),f=i.createBiquadFilter();f.type="bandpass",f.Q.value=1.2;let _=i.createGain();_.gain.value=0,m.connect(f),f.connect(_),_.connect(a),this.ibp=f,this.ig=_;let x=l(),v=i.createBiquadFilter();v.type="bandpass",v.Q.value=7,v.frequency.value=1150;let E=i.createBiquadFilter();E.type="bandpass",E.Q.value=9,E.frequency.value=1750;let S=i.createGain();S.gain.value=0,x.connect(v),x.connect(E),v.connect(S),E.connect(S),S.connect(a),this.tg=S,this.t1=v,this.t2=E;let C=l(),P=i.createBiquadFilter();P.type="lowpass",P.frequency.value=700;let y=i.createGain();y.gain.value=0,C.connect(P),P.connect(y),y.connect(a),this.wg=y;let M=l(),D=i.createBiquadFilter();D.type="lowpass",D.frequency.value=110;let k=i.createGain();k.gain.value=0,M.connect(D),D.connect(k),k.connect(a),this.rg=k,this.on=!0},burst(i,e,t,n="lowpass"){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();r.buffer=this.nb;let a=s.createBiquadFilter();a.type=n,a.frequency.value=e;let o=s.createGain(),c=s.currentTime;o.gain.setValueAtTime(t,c),o.gain.exponentialRampToValueAtTime(.001,c+i),r.connect(a),a.connect(o),o.connect(this.bus),r.start(c,Math.random()),r.stop(c+i+.05)},shift(){this.burst(.08,900,.25,"bandpass")},crash(i){this.burst(.5+Math.min(i,20)*.03,600,Math.min(1.2,.15+i*.06)),this.burst(.2,2500,Math.min(.5,i*.03),"highpass")},pop(){this.burst(.07,700+Math.random()*500,.5+Math.random()*.4)},setMute(i){this.master&&(this.master.gain.value=i?0:.7)},update(i,e){if(!this.on)return;let t=this.ctx.currentTime,n=.04,s=T.rpm,r=s/60*ft.cyl/2,a=s/ft.redline;this.o1.frequency.setTargetAtTime(r,t,.012),this.o2.frequency.setTargetAtTime(r*.5,t,.012),this.o3.frequency.setTargetAtTime(r*2.01,t,.012),this.o4.frequency.setTargetAtTime(r*1.5,t,.012);let o=T.thr;this.elp.frequency.setTargetAtTime(280+o*2600+a*2400,t,n),this.eg.gain.setTargetAtTime(.16+o*.3+a*.18-(T.limiter>0?.15:0),t,.02),this.ibp.frequency.setTargetAtTime(r*3.2,t,n),this.ig.gain.setTargetAtTime(o*a*.22,t,n);let c=Math.hypot(T.vx,T.vz);this.tg.gain.setTargetAtTime(T.skid*.32,t,.05),this.t1.frequency.setTargetAtTime(950+T.slipR*500,t,.1),this.t2.frequency.setTargetAtTime(1600+T.slipF*600,t,.1),this.wg.gain.setTargetAtTime(Math.min(.5,(c/55)**2*.35),t,.1),this.rg.gain.setTargetAtTime(Math.min(.6,c*.012),t,.1),this.wet.gain.setTargetAtTime(e*.55,t,.2),this._lastThr>.7&&T.thr<.3&&a>.68&&ft.m<5e3&&Math.random()<.6&&(this.pop(),setTimeout(()=>this.pop(),70+Math.random()*90)),this._lastThr=T.thr}},Aa={day:{sun:[-.38,.84,.4],sunCol:16773600,sunI:3.6,hs:14017263,hg:7037525,hI:.95,top:3042754,hor:12901359,bot:6975344,sky:16773328,size:35e-5,stars:0,glow:0,fog:12176345,fogD:21e-5,exp:.95,night:0,lamps:.04,win:0,lit:.12,bloom:.1,clouds:.75,moon:0,env:1,shadow:!0},dusk:{sun:[-.93,.075,.36],sunCol:16752990,sunI:2.6,hs:8158896,hg:3811876,hI:.75,top:1912670,hor:16750168,bot:2761256,sky:16747072,size:7e-4,stars:.12,glow:.12,fog:10517620,fogD:27e-5,exp:1.05,night:.55,lamps:.75,win:.6,lit:.55,bloom:.45,clouds:.65,moon:0,env:.9,shadow:!0},night:{sun:[.32,.72,-.5],sunCol:9347792,sunI:.22,hs:1844546,hg:789002,hI:.42,top:132364,hor:1448492,bot:460554,sky:10531032,size:12e-5,stars:1,glow:.32,fog:1053468,fogD:3e-4,exp:1.25,night:1,lamps:1,win:1,lit:1,bloom:.55,clouds:0,moon:1,env:.55,shadow:!1}},ri={night:1,tunnelF:0},Ht,ai,wc=[],Sn,Sa,Ec,pc=null;function N_(){Ht=new gr(16777215,3),Ht.castShadow=!0,Ht.shadow.bias=-4e-4,Ht.shadow.normalBias=.04,Gt.add(Ht,Ht.target),ai=new jo(12375024,6116680,1),Gt.add(ai);for(let i=0;i<8;i++){let e=new xs(16757866,0,42,1.05,.75,1.5);e.visible=!1,e.shadow.mapSize.set(512,512),e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.05,Gt.add(e,e.target),wc.push(e)}}function Up(){let i=es[Pe.quality];Qe&&Qe.headL.forEach((e,t)=>{e.castShadow=i.headShadow&&t===0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.5,e.shadow.camera.far=80,e.shadow.bias=-6e-4,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function Xu(){let i=es[Pe.quality];on.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pr)),on.shadowMap.type=i.soft?$o:Zo,Ht.shadow.mapSize.set(i.shadow,i.shadow),Ht.shadow.map&&(Ht.shadow.map.dispose(),Ht.shadow.map=null);let e=i.shadow>=4096?115:i.shadow>=2048?95:70;Object.assign(Ht.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:1200}),Ht.shadow.camera.updateProjectionMatrix(),Ht.userData.ext=e,wc.forEach((t,n)=>{t.visible=n<i.lampLights,t.castShadow=n<i.lampShadows,t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),Up(),St.far=i.far,St.updateProjectionMatrix(),Gt.fog&&(Gt.fog.density=Aa[Pe.tod].fogD*(i.far<3e3?1.5:1)),O_(),Op(),Un.cars.length&&Ta(),on.shadowMap.needsUpdate=!0,Gt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.needsUpdate=!0)})}var F_={uniforms:{tDiffuse:{value:null},uAmt:{value:.35},uAb:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmt, uAb; varying vec2 vUv;
    void main(){ vec2 c = vUv-0.5; float r = dot(c,c);
      vec3 col; col.r = texture2D(tDiffuse, vUv - c*uAb*r).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*uAb*r).b;
      col *= 1.0 - uAmt*smoothstep(0.08, 0.6, r);
      gl_FragColor = vec4(col,1.0); }`};function O_(){let i=es[Pe.quality];if(Sn&&(Sn.renderTarget1.dispose(),Sn.renderTarget2.dispose(),Sn=null),!i.bloom)return;let e=new rn(innerWidth,innerHeight,{type:In,samples:i.aa?4:0});Sn=new ac(on,e),Sn.addPass(new oc(Gt,St)),Sa=new vr(new oe(innerWidth/2,innerHeight/2),.5,.45,1.6),Sn.addPass(Sa),Ec=new xr(F_),Sn.addPass(Ec),Sn.addPass(new cc),Sa.strength=Aa[Pe.tod].bloom}function Ea(){let i=Aa[Pe.tod],e=ue(...i.sun).normalize();Ht.userData.dir=e,Ht.color.set(i.sunCol),Ht.intensity=i.sunI,Ht.castShadow=i.shadow,ai.color.set(i.hs),ai.groundColor.set(i.hg),ai.userData.base=i.hI,ai.userData.col=new ge(i.hs);let t=Wt.mat.uniforms;t.uTop.value.set(i.top),t.uHor.value.set(i.hor),t.uBot.value.set(i.bot),t.uSunDir.value.copy(e),t.uSunCol.value.set(i.sky),t.uSunSize.value=i.size,t.uStars.value=i.stars,t.uGlow.value=i.glow,t.uMoon.value=i.moon,t.uClouds.value=i.clouds,Gt.fog=new Eo(i.fog,i.fogD*(es[Pe.quality].far<3e3?1.5:1)),on.toneMappingExposure=i.exp,ri.night=i.night;let n=$e.mats;n.lampHead.color.setScalar(.15+i.lamps*.85),n.pool.opacity=i.lamps*.55,n.city.emissiveIntensity=i.win*.9,n.reflector.color.setRGB(.6+i.night*1.6,.35+i.night*.8,.02),n.cableLight.color.setScalar(.3+i.lamps*2.5),n.line.emissive.setScalar(.02+i.night*.05),$e.uniforms.uLit.value=i.lit,$e.uniforms.uWin.value=i.win*.85,($e.signMats||[]).forEach(s=>{s.emissiveMap=s.map,s.emissiveIntensity=i.night*.32,s.needsUpdate=!0}),Wt.envLights.visible=i.night>.3,Wt.envLights.children.forEach(s=>{s.material.color.setRGB(3,1.8,.9).multiplyScalar(i.night)}),pc&&pc.dispose(),pc=Wt.pmrem.fromScene(Wt.envScene,.02,.1,1e3),Gt.environment=pc.texture,Gt.environmentIntensity=i.env,Sa&&(Sa.strength=i.bloom),Qe&&(Qe.lightsAuto=i.night>.3),$e.paGlass&&($e.paGlass.emissiveIntensity=.15+i.win*1.3),$e.vend&&($e.vend.material.emissiveIntensity=.15+i.night*1.4)}var Tc=class{constructor(e,t,n){this.max=e,this.i=0;let s=new Rt;this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.dur=new Float32Array(e).fill(1),this.size=new Float32Array(e),this.grow=new Float32Array(e),s.setAttribute("position",new At(this.pos,3)),s.setAttribute("aLife",new At(this.life,1)),s.setAttribute("aSize",new At(this.size,1)),this.mat=new zt({transparent:!0,depthWrite:!1,blending:n?us:ki,fog:!0,uniforms:{uCol:{value:new ge(n?16752704:12567236)},uScale:{value:innerHeight/2},uLight:{value:1},...Se.fog},vertexShader:`attribute float aLife; attribute float aSize; varying float vL; uniform float uScale;
        #include <fog_pars_vertex>
        void main(){ vL = aLife; vec4 mvPosition = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mvPosition; gl_PointSize = aLife > 0.0 ? aSize*uScale/(-mvPosition.z) : 0.0;
        #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uCol; uniform float uLight; varying float vL;
        #include <fog_pars_fragment>
        void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); if(r>0.5) discard; float a = smoothstep(0.5,0.0,r) * vL;
        gl_FragColor = vec4(uCol*uLight, a*${n?"1.0":"0.38"});
        #include <fog_fragment>
        }`}),this.pts=new ur(s,this.mat),this.pts.frustumCulled=!1,Gt.add(this.pts)}emit(e,t,n,s,r,a,o,c,l=1){let h=this.i=(this.i+1)%this.max;this.pos.set([e,t,n],h*3),this.vel.set([s,r,a],h*3),this.life[h]=1,this.dur[h]=c,this.size[h]=o,this.grow[h]=l}update(e,t=0){for(let s=0;s<this.max;s++){if(this.life[s]<=0)continue;this.life[s]-=e/this.dur[s],this.vel[s*3+1]-=t*e;let r=Math.exp(-e*1.5);this.vel[s*3]*=r,this.vel[s*3+2]*=r,this.pos[s*3]+=this.vel[s*3]*e,this.pos[s*3+1]+=this.vel[s*3+1]*e,this.pos[s*3+2]+=this.vel[s*3+2]*e,this.size[s]+=this.grow[s]*e}let n=this.pts.geometry;n.attributes.position.needsUpdate=n.attributes.aLife.needsUpdate=n.attributes.aSize.needsUpdate=!0}},sn={max:2400,i:0,last:[null,null]};function B_(){sn.mesh=new ms(new Ot(.2,1).rotateX(-Math.PI/2),new Ft({color:0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),sn.max);let i=new wt;i.scale.set(0,0,0),i.updateMatrix();for(let e=0;e<sn.max;e++)sn.mesh.setMatrixAt(e,i.matrix);sn.mesh.frustumCulled=!1,Gt.add(sn.mesh),sn.o=new wt}function k_(i,e){let t=sn.last[i];if(!(t&&e.distanceTo(t)<.45)){if(t&&e.distanceTo(t)<2.5){let n=sn.o;n.position.copy(t).lerp(e,.5),n.position.y+=.02,n.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0),n.scale.set(1,1,e.distanceTo(t)+.04),n.updateMatrix(),sn.mesh.setMatrixAt(sn.i,n.matrix),sn.i=(sn.i+1)%sn.max,sn.mesh.instanceMatrix.needsUpdate=!0}sn.last[i]=e.clone()}}var Qe=null,Rr,Cc,we={state:"loading",camMode:0,shake:0,lightsManual:null,lap:{t:0,running:!1,best:null,last:null,sec:[],bestSec:[],cp:0},drift:{cur:0,mul:1,t:0,idle:0,total:0,best:0},prevS:0,msgT:0,zone:-1,wrong:0,time:0,onCrash(i){i>2&&(we.shake=Math.min(1,we.shake+i*.05),Zn.crash(i)),i>4&&we.drift.cur>0&&(we.drift.cur=0,we.drift.mul=1,we.drift.t=0,kt("\u30C9\u30EA\u30D5\u30C8\u5931\u6557","#ff6b5b"))}};function kt(i,e="#fff",t=1.8){let n=at("msg");n.textContent=i,n.style.color=e,n.style.opacity=1,we.msgT=t}var si=i=>{if(i==null)return"--:--.---";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)},xn={};addEventListener("keydown",i=>{if(i.repeat){xn[i.code]=!0;return}xn[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),we.state==="run"?((i.code==="KeyE"||i.code==="ShiftLeft")&&Cr(1),(i.code==="KeyQ"||i.code==="ControlLeft")&&Cr(-1),i.code==="KeyC"&&(we.camMode=(we.camMode+1)%4),i.code==="KeyH"&&Np(),i.code==="KeyR"&&H_(),i.code==="KeyT"&&z_(),i.code==="KeyM"&&(Pe.sound=!Pe.sound,Zn.setMute(!Pe.sound),Pr()),(i.code==="Escape"||i.code==="KeyP")&&Es(!0)):we.state==="pause"&&(i.code==="Escape"||i.code==="KeyP")&&Es(!1)});addEventListener("keyup",i=>{xn[i.code]=!1});addEventListener("blur",()=>{for(let i in xn)xn[i]=!1});function Cr(i){if(Pe.trans==="mt"){if(T.gear+i===1&&i<0&&T.u>2)return;Ou(i)}}function Np(){let i=Qe.lightsOn;we.lightsManual=!i}function z_(){let i=["day","dusk","night"];Pe.tod=i[(i.indexOf(Pe.tod)+1)%3],we.lightsManual=null,Ea(),Pr(),Yu(),kt({day:"\u663C",dusk:"\u5915\u65B9",night:"\u591C"}[Pe.tod])}function H_(){let i=T.s;Ss(i+2,q.laneCenter(q.idxOf(i),0)),kt("\u30EA\u30BB\u30C3\u30C8"),we.drift.cur=0}var Dt={steer:0,gas:0,brk:0,hb:0,active:!1,sid:null,sx:0};function G_(){let i=at("steerzone"),e=at("steerknob");i.addEventListener("pointerdown",s=>{Dt.sid=s.pointerId,Dt.sx=s.clientX,i.setPointerCapture(s.pointerId),e.style.left=s.clientX+"px",e.style.bottom=innerHeight-s.clientY+"px"}),i.addEventListener("pointermove",s=>{s.pointerId===Dt.sid&&(Dt.steer=Lt((Dt.sx-s.clientX)/90,-1,1),e.style.transform=`translate(calc(-50% + ${-Dt.steer*60}px),50%)`)});let t=s=>{s.pointerId===Dt.sid&&(Dt.sid=null,Dt.steer=0,e.style.transform="translate(-50%,50%)")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);let n=(s,r,a)=>{let o=at(s);o.addEventListener("pointerdown",l=>{l.preventDefault(),o.classList.add("dn"),o.setPointerCapture(l.pointerId),r()});let c=l=>{o.classList.remove("dn"),a&&a()};o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c)};n("t_gas",()=>Dt.gas=1,()=>Dt.gas=0),n("t_brk",()=>Dt.brk=1,()=>Dt.brk=0),n("t_hb",()=>Dt.hb=1,()=>Dt.hb=0),n("t_up",()=>Cr(1)),n("t_dn",()=>Cr(-1)),n("t_cam",()=>we.camMode=(we.camMode+1)%4),n("t_pause",()=>Es(!0))}var xp={prev:[]},Iu=0;function V_(i){let e=xn.ArrowUp||xn.KeyW?1:0,t=xn.ArrowDown||xn.KeyS?1:0,n=xn.Space?1:0,s=xn.ArrowLeft||xn.KeyA?1:0,r=xn.ArrowRight||xn.KeyD?1:0,a=s-r;Iu+=Lt(a-Iu,-i*(a===0?6:4.2),i*(a===0?6:4.2));let o=Iu,c=!1,l=navigator.getGamepads?navigator.getGamepads():[];for(let h of l){if(!h)continue;let u=h.axes[0]||0;Math.abs(u)>.08&&(o=-Math.sign(u)*Math.pow((Math.abs(u)-.08)/.92,1.4),c=!0);let d=b=>h.buttons[b]?h.buttons[b].value||(h.buttons[b].pressed?1:0):0;e=Math.max(e,d(7)),t=Math.max(t,d(6)),n=Math.max(n,d(1)>.5?1:0,d(2)>.5?1:0);let p=xp.prev,g=b=>d(b)>.5&&!(p[b]>.5);g(5)&&Cr(1),g(4)&&Cr(-1),g(3)&&(we.camMode=(we.camMode+1)%4),g(9)&&Es(!0),g(0)&&Pe.trans,g(12)&&Np(),xp.prev=h.buttons.map(b=>b.value||(b.pressed?1:0));break}return(Dt.sid!=null||Dt.gas||Dt.brk)&&(Dt.sid!=null&&(o=Dt.steer,c=!0),e=Math.max(e,Dt.gas),t=Math.max(t,Dt.brk),n=Math.max(n,Dt.hb)),n=Math.max(n,Dt.hb),{thr:e,brk:t,hb:n,steer:o,analog:c}}var Bt={yaw:0,pos:ue(),look:ue(),fov:62,init:!1},bn=ue(),_a=ue(),W_={i:0,f:0,s:0,d:0,y:0};function X_(i){let e=Math.hypot(T.vx,T.vz),t=ue(Math.sin(T.psi),0,Math.cos(T.psi)),n=Qe.root.position;if(window.__CAMO){let p=window.__CAMO,g=Math.sin(T.psi),b=Math.cos(T.psi);St.position.set(n.x+b*p[0]+g*p[2],n.y+p[1],n.z-g*p[0]+b*p[2]),St.lookAt(n.x,n.y+.6,n.z),St.fov=p[3]||40,St.updateProjectionMatrix();return}if(we.state==="menu"){let p=T.psi+.7+Math.sin(performance.now()/1e3*.15)*.9,g=Qe.C.look,b=2.8+g.L*.82;Bt.pos.set(n.x+Math.sin(p)*b,n.y+.6+(g.H||1.3)*.5,n.z+Math.cos(p)*b),St.position.copy(Bt.pos),St.lookAt(n.x,n.y+(g.H||1.3)*.4,n.z),St.fov=42;let m=innerWidth,f=innerHeight;m>700?St.setViewOffset(m,f,-m*.2,0,m,f):St.clearViewOffset(),St.updateProjectionMatrix(),Bt.init=!1;return}let r=(e>4?Math.atan2(T.vx,T.vz):T.psi)-T.psi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let a=T.psi+(T.u>-1?r*.45:0)+(T.u<-1?Math.PI:0);Bt.init||(Bt.yaw=a,Bt.init=!0);let o=a-Bt.yaw;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;Bt.yaw+=o*(1-Math.exp(-i*(we.camMode>=2?30:6)));let c=ue(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),l=60,h=ue(0,1,0),u=-Math.atan(T.grade);if(we.camMode===0||we.camMode===1){let p=Qe.C.look,g=p.L,b=p.H||p.gh.roof,m=(we.camMode===0?3.3:5.5)+g*.55,f=(we.camMode===0?1:1.9)+b*.56;bn.copy(n).addScaledVector(c,-m),bn.y=n.y+f+T.grade*m*-1;let _=q.project(bn.x,bn.z,T.ti,W_),x=q.W[_.i],v=x/2+.2,E=-x/2-q.PADL[_.i]-.2,S=_.d>v?_.d-v:_.d<E?_.d-E:0;S&&(bn.x-=q.R[_.i*3]*S,bn.z-=q.R[_.i*3+2]*S),bn.y=Math.max(bn.y,_.y+1),q.TUN[_.i]&&(bn.y=Math.min(bn.y,_.y+5.4));let C=1-Math.exp(-i*12);Bt.pos.lerp(bn,C),Bt.pos.distanceTo(bn)>30&&Bt.pos.copy(bn),_a.copy(n).addScaledVector(t,2.5+g*.1),_a.y+=.5+b*.35,Bt.look.copy(_a),l=58+Math.min(e*3.6,220)*.075}else{let p=Qe.C.look,g=p.kind==="bus",b=we.camMode===2?[0,g?1.2:.55,p.L/2+.1]:g?[-.75,2.25,p.L/2-.9]:[-.33,p.gh.roof-.2,p.gh.z1*p.L/2-.15],m=Qe.body.getWorldQuaternion(new Rn);bn.set(...b).applyQuaternion(m).add(n),Bt.pos.copy(bn),_a.set(0,b[1]-.08,30).applyQuaternion(m).add(n),Bt.look.copy(_a),l=we.camMode===2?66+e*.12:70}St.position.copy(Bt.pos);let d=we.shake*.25+Math.min(1,e/70)*.012;St.position.x+=(Math.random()-.5)*d,St.position.y+=(Math.random()-.5)*d,St.lookAt(Bt.look),we.camMode===3&&St.rotateZ(-Qe.body.rotation.z*.6),we.shake*=Math.exp(-i*5),Bt.fov=Ge(Bt.fov,l,1-Math.exp(-i*3)),St.fov=Bt.fov,St.updateProjectionMatrix(),Qe.body.visible=we.camMode!==3||!0}var ya=ue();function q_(i){let e=Qe.root;e.position.set(T.x,T.y,T.z),e.rotation.set(-Math.atan(T.grade),T.psi,0,"YXZ"),Qe.body.rotation.z=Ge(Qe.body.rotation.z,Lt(T.ay*(ft.m>5e3?.011:.0075),-.08,.08),1-Math.exp(-i*6)),Qe.body.rotation.x=Ge(Qe.body.rotation.x,Lt(-T.ax*.0045,-.05,.05),1-Math.exp(-i*6)),Qe.body.position.y=-Math.abs(Qe.body.rotation.z)*.3;for(let o of Qe.wheels)o.spin.rotation.x+=(o.front?T.wf:T.wr)*i,o.front&&(o.steer.rotation.y=T.delta);let t=ri.tunnelF>.5,n=we.lightsManual!=null?we.lightsManual:Qe.lightsAuto||t,s=Qe.pods.length>0;Qe.lightsOn=n,Qe.popAngle=Ge(Qe.popAngle,n?1:0,1-Math.exp(-i*7));for(let o of Qe.pods)o.rotation.x=-.7*Qe.popAngle;let r=s?vc(.75,1,Qe.popAngle):n?1:0;Qe.headL.forEach(o=>{o.intensity=r*150,o.visible=r>.01}),Ep(Qe,r,(n?1.2:.08)+T.brk*4.5),Qe.M.rev.emissiveIntensity=T.gear===0?2.5:0,Qe.tailGlow&&(Qe.tailGlow.intensity=((n?1:0)+T.brk*3)*(.2+ri.night)*.6);let a=Math.hypot(T.vx,T.vz);if(T.skid>.25&&a>3){let o=Math.sin(T.psi),c=Math.cos(T.psi),l=Qe.C.look,h=l.zc-l.wb/2,u=l.trR/2;for(let[d,p]of[[0,u],[1,-u]])ya.set(T.x+c*p+o*h,T.y+.02,T.z-o*p+c*h),k_(d,ya),T.slipR>.25&&Math.random()<T.skid*.9&&Rr.emit(ya.x,ya.y+.3,ya.z,T.vx*.25+Ce(-1,1),Ce(.3,1.2),T.vz*.25+Ce(-1,1),.9,Ce(1.4,2.6),3.2)}else sn.last[0]=sn.last[1]=null;if(T.wallHit>2.5){for(let o=0;o<Math.min(30,T.wallHit*3);o++)Cc.emit(T.x+Ce(-1,1),T.y+.5,T.z+Ce(-1,1),T.vx*.5+Ce(-4,4),Ce(1,5),T.vz*.5+Ce(-4,4),.12,Ce(.3,.7),0);we.onCrash(T.wallHit)}Rr.mat.uniforms.uLight.value=.25+(1-ri.night)*.75+(n?.1:0)}var Mr=[];function Y_(i){let e=Aa[Pe.tod],t=q.TUN[T.ti]?1:0;ri.tunnelF=Ge(ri.tunnelF,t,1-Math.exp(-i*2.5));let n=ri.tunnelF;ai.intensity=ai.userData.base*(1-.8*n)+.25*n,ai.color.copy(ai.userData.col).lerp(new ge(16754784),n),Gt.environmentIntensity=e.env*(1-.7*n)+.1*n;let s=Ht.userData.dir,r=Ht.userData.ext,a=ue(T.x+Math.sin(T.psi)*r*.45,T.y,T.z+Math.cos(T.psi)*r*.45),o=s.clone(),c=ue(0,1,0).cross(o).normalize(),l=o.clone().cross(c),h=r*2/Ht.shadow.mapSize.x,u=a.dot(c),d=a.dot(l);a.addScaledVector(c,Math.round(u/h)*h-u).addScaledVector(l,Math.round(d/h)*h-d),Ht.target.position.copy(a),Ht.position.copy(a).addScaledVector(s,500);let p=es[Pe.quality].lampLights;if(p>0&&e.lamps>.3){Mr.length=0;let g=$e.lamps;for(let m=0;m<g.length;m++){let f=g[m],_=f.s-T.s;if(_>q.L/2&&(_-=q.L),_<-q.L/2&&(_+=q.L),_<-45||_>140)continue;let x=Math.hypot(f.p.x-T.x,f.p.z-T.z);Mr.push([x,f])}Mr.sort((m,f)=>m[0]-f[0]);let b=Mr.length>p?Mr[p][0]:200;for(let m=0;m<p;m++){let f=wc[m],_=Mr[m];if(!_){f.intensity=0;continue}let x=_[1];f.position.copy(x.p),f.target.position.set(x.p.x,x.p.y-10,x.p.z),f.color.copy(x.col);let v=Lt((b-_[0])/25,0,1);f.intensity=(x.tunnel?50:170)*v*e.lamps,f.distance=x.tunnel?18:42,f.angle=x.tunnel?1.2:1.05}}else wc.forEach(g=>g.intensity=0);$e.blink&&$e.mats.aviation.color.setRGB(1,.08,.04).multiplyScalar(performance.now()/1e3%1.6<.8?3*(.3+ri.night):.15),mt.waterN.offset.x+=i*.004,mt.waterN.offset.y+=i*.0025,Wt.mat.uniforms.uTime.value+=i,Wt.mesh.position.copy(St.position),Wt.mesh.scale.setScalar(St.far*.9),Ec&&(Ec.uniforms.uAb.value=Math.min(1,Math.hypot(T.vx,T.vz)/60)*.025)}function qu(){let i=we.lap;i.t=0,i.running=!1,i.sec=[],i.cp=0,i.best=Qi.get("best_"+(Pe.traffic?"t":"n"),null),i.bestSec=Qi.get("bestsec_"+(Pe.traffic?"t":"n"),[]);let e=we.drift;if(e.cur=0,e.mul=1,e.t=0,e.total=0,e.best=Qi.get("driftbest",0),Pe.mode==="ta")Ss(q.L-140,q.laneCenter(q.idxOf(q.L-140),0));else{let t=q.PAS.find(n=>n.id===Pe.pa);if(t){let n=t.s0+t.taper+12,s=q.idxOf(n);Ss(n,-q.W[s]/2-q.PADL[s]+3.2)}else Ss(30,q.laneCenter(q.idxOf(30),0))}we.prevS=T.s,we.zone=-1,we.time=0,Ta()}function Fp(i){we.time+=i;let e=T.s,t=we.prevS;we.prevS=e;let n=t>q.L-80&&e<80,s=e>q.L-80&&t<80,r=Math.hypot(T.vx,T.vz),a=q.ZN[T.ti];a!==we.zone&&(we.zone=a,at("zone").textContent=Tr[a].name+"\u3000"+Tr[a].limit+"km/h");let o=Math.sin(T.psi)*q.T[T.ti*3]+Math.cos(T.psi)*q.T[T.ti*3+2];we.wrong=o<-.4&&T.u>4?we.wrong+i:0,we.wrong>1.2&&we.msgT<=0&&kt("\u9006\u8D70\u3057\u3066\u3044\u307E\u3059","#ff5b4b",1);let c=we.lap;if(Pe.mode==="ta"&&(c.running&&(c.t+=i),n&&(c.running&&c.cp>=2?(c.sec[2]=c.t-(c.sec[0]+c.sec[1]),c.last=c.t,c.best==null||c.t<c.best?(c.best=c.t,Qi.set("best_"+(Pe.traffic?"t":"n"),c.best),c.bestSec=c.sec.slice(),Qi.set("bestsec_"+(Pe.traffic?"t":"n"),c.bestSec),kt("\u30D9\u30B9\u30C8\u30E9\u30C3\u30D7 "+si(c.t),"#ffb347",3)):kt("\u30E9\u30C3\u30D7 "+si(c.t),"#fff",2.5)):c.running||kt("\u30BF\u30A4\u30E0\u8A08\u6E2C\u958B\u59CB","#ffb347"),c.running=!0,c.t=0,c.cp=0,c.sec=[]),s&&(c.running=!1),c.running)){let d=[q.L/3,q.L*2/3];if(c.cp<2&&e>d[c.cp]&&e<d[c.cp]+200){let p=c.t-(c.cp?c.sec[0]:0);c.sec[c.cp]=p;let g=c.bestSec[c.cp],b=c.bestSec.length===3?c.bestSec.slice(0,c.cp+1).reduce((m,f)=>m+f,0):null;if(b!=null){let m=c.t-b;kt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2),m<0?"#5bff9a":"#ff8a7a")}else kt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+si(c.t),"#fff");c.cp++}}let l=we.drift,h=Math.abs(T.beta)*180/Math.PI;if(h>11&&r>8&&T.u>0)l.idle=0,l.t+=i,l.cur+=i*(h-8)*Math.min(r*3.6,160)*.06*l.mul,l.mul=Math.min(5,1+Math.floor(l.t/2)*.5);else if(l.cur>0&&(l.idle+=i,l.idle>.9)){let d=Math.round(l.cur);Pe.mode==="drift"&&(l.total+=d,d>l.best&&(l.best=d,Qi.set("driftbest",d)),d>50&&kt("+"+d.toLocaleString()+" pt","#ffb347",1.4)),l.cur=0,l.mul=1,l.t=0}}var bt={pts:[],minX:0,minZ:0,sc:1};function j_(){let i=1e9,e=-1e9,t=1e9,n=-1e9;for(let r=0;r<q.n;r+=10){let a=q.P[r*3],o=q.P[r*3+2];i=Math.min(i,a),e=Math.max(e,a),t=Math.min(t,o),n=Math.max(n,o)}let s=340/Math.max(e-i,n-t);bt.sc=s,bt.ox=190-(i+e)/2*s,bt.oz=190-(t+n)/2*s;for(let r=0;r<q.n;r+=6)bt.pts.push([q.P[r*3]*s+bt.ox,q.P[r*3+2]*s+bt.oz,q.ZN[r]])}function K_(){let i=at("map"),e=i.getContext("2d");e.clearRect(0,0,380,380),e.lineCap="round",e.lineJoin="round",e.lineWidth=12,e.strokeStyle="rgba(0,0,0,.6)",e.beginPath(),bt.pts.forEach((a,o)=>o?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1])),e.closePath(),e.stroke();let t=["#cfd5da","#9fc1e0","#7fd1ff","#cfd5da"];e.lineWidth=6;for(let a=1;a<bt.pts.length;a++){let o=bt.pts[a-1],c=bt.pts[a];e.strokeStyle=t[c[2]],e.beginPath(),e.moveTo(o[0],o[1]),e.lineTo(c[0],c[1]),e.stroke()}let n=bt.pts[0];e.fillStyle="#fff",e.fillRect(n[0]-2,n[1]-9,4,18),e.fillStyle="#1f5fbf",e.strokeStyle="#fff",e.lineWidth=1.5;for(let a of q.PAS){let o=q.at(a.c,-14);e.fillRect(o.x*bt.sc+bt.ox-6,o.z*bt.sc+bt.oz-6,12,12),e.strokeRect(o.x*bt.sc+bt.ox-6,o.z*bt.sc+bt.oz-6,12,12)}for(let a of te.peers.values())e.fillStyle="#5bc0ff",e.beginPath(),e.arc(a.x*bt.sc+bt.ox,a.z*bt.sc+bt.oz,6,0,7),e.fill(),e.strokeStyle="#000",e.stroke();if(Pe.traffic){e.fillStyle="rgba(255,255,255,.75)";for(let a of Un.cars)a.active&&(e.beginPath(),e.arc(a.x*bt.sc+bt.ox,a.z*bt.sc+bt.oz,3.2,0,7),e.fill())}let s=T.x*bt.sc+bt.ox,r=T.z*bt.sc+bt.oz;e.save(),e.translate(s,r),e.rotate(-T.psi+Math.PI),e.fillStyle="#ffb347",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-12),e.lineTo(8,9),e.lineTo(0,5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore()}function J_(){let i=at("meter"),e=i.getContext("2d"),t=520,n=260,s=270,r=230;e.clearRect(0,0,t,t),e.fillStyle="rgba(6,8,10,.82)",e.beginPath(),e.arc(n,s,r,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=3,e.stroke();let a=ft.redline,o=Math.ceil((a+900)/1e3)*1e3,c=o<=4e3?100:250,l=Math.PI*.75,h=Math.PI*2.25,u=b=>l+(h-l)*(b/o);e.strokeStyle="#d62a20",e.lineWidth=18,e.beginPath(),e.arc(n,s,r-28,u(a),u(o)),e.stroke();for(let b=0;b<=o;b+=c){let m=u(b),f=b%1e3===0,_=f?30:14;e.strokeStyle=b>=a?"#ff5b4b":"#e8e8e2",e.lineWidth=f?5:2.5,e.beginPath(),e.moveTo(n+Math.cos(m)*(r-18),s+Math.sin(m)*(r-18)),e.lineTo(n+Math.cos(m)*(r-18-_),s+Math.sin(m)*(r-18-_)),e.stroke(),f&&(e.fillStyle="#e8e8e2",e.font='700 30px "Chakra Petch",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(b/1e3,n+Math.cos(m)*(r-72),s+Math.sin(m)*(r-72)))}e.fillStyle="rgba(232,232,226,.6)",e.font='600 18px "Chakra Petch",sans-serif',e.fillText("\xD71000 r/min",n,s+62);let d=u(Lt(T.rpm,0,o));e.strokeStyle="#ffb347",e.lineWidth=7,e.shadowColor="rgba(255,150,40,.8)",e.shadowBlur=14,e.beginPath(),e.moveTo(n-Math.cos(d)*26,s-Math.sin(d)*26),e.lineTo(n+Math.cos(d)*(r-30),s+Math.sin(d)*(r-30)),e.stroke(),e.shadowBlur=0,e.fillStyle="#222",e.beginPath(),e.arc(n,s,20,0,7),e.fill();let p=Math.round(Math.hypot(T.vx,T.vz)*3.6);e.fillStyle="#fff",e.font='700 84px "Chakra Petch",sans-serif',e.textAlign="center",e.fillText(p,n,s+128),e.font='600 22px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText("km/h",n,s+176);let g=T.gear===0?"R":T.gear===1?"N":String(T.gear-1);e.fillStyle=T.rpm>a*.93?"#ff5b4b":"#ffb347",e.font='700 64px "Chakra Petch",sans-serif',e.fillText(g,n+118,s-56),e.font='600 18px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.6)",e.fillText(Pe.trans.toUpperCase(),n+118,s-12),Qe.lightsOn&&(e.fillStyle="#5bc0ff",e.fillText("LIGHT",n-118,s-12)),T.hb>.5&&(e.fillStyle="#ff5b4b",e.fillText("(P)",n-118,s-40))}function Z_(){let i=at("tl"),e=Math.hypot(T.vx,T.vz)*3.6,t=we.drift,n=we.lap,s="";Pe.mode==="ta"?(s+=`<div class="lbl">\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF${Pe.traffic?"\uFF08\u4EA4\u901A\u3042\u308A\uFF09":""}</div><div class="big num">${n.running?si(n.t):"--:--.---"}</div>`,s+=`<div class="row"><span>\u30D9\u30B9\u30C8</span><span class="num">${si(n.best)}</span></div><div class="row"><span>\u524D\u5468</span><span class="num">${si(n.last)}</span></div>`,s+=`<div class="row"><span>\u30BB\u30AF\u30BF\u30FC</span><span class="num">${n.cp+(n.running?1:0)}/3</span></div>`):Pe.mode==="drift"?(s+=`<div class="lbl">\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1</div><div class="big num">${t.total.toLocaleString()} pt</div>`,s+=`<div class="row"><span>\u6700\u9AD8</span><span class="num">${t.best.toLocaleString()} pt</span></div><div class="row"><span>\u89D2\u5EA6</span><span class="num">${(Math.abs(T.beta)*57.3).toFixed(0)}\xB0</span></div>`):(s+=`<div class="lbl">\u30D5\u30EA\u30FC\u8D70\u884C</div><div class="big num">${(T.dist/1e3).toFixed(2)} km</div>`,s+=`<div class="row"><span>\u8D70\u884C\u6642\u9593</span><span class="num">${si(we.time).slice(0,-2)}</span></div>`,s+=`<div class="row"><span>\u6A2AG</span><span class="num">${(Math.abs(T.ay)/9.81).toFixed(2)} G</span></div>`),pn.cur&&pn.cur.me&&!pn.cur.done&&Date.now()+te.offset>pn.cur.startAt&&(s=`<div class="lbl">\u30EC\u30FC\u30B9\uFF08${pn.cur.grid.length}\u53F0\uFF09</div><div class="big num">${si(pn.cur.t)}</div><div class="row"><span>\u5468\u56DE</span><span class="num">${Math.max(0,Math.min(pn.cur.cross,pn.cur.laps))} / ${pn.cur.laps}</span></div>`+s.replace(/<div class="lbl">.*?<\/div><div class="big num">.*?<\/div>/,"")),Wn&&te.chips!=null&&(s+=`<div class="row"><span>\u30C1\u30C3\u30D7</span><span class="num">${bc(te.chips)}</span></div>`),te.roomState==="in"&&(s+=`<div class="row"><span>\u90E8\u5C4B</span><span class="num">${te.peers.size+1}\u4EBA</span></div>`),i.innerHTML=s;let r=at("drift");t.cur>5&&(Pe.mode==="drift"||Pe.mode==="free")?(r.style.opacity=1,r.children[0].textContent=Math.round(t.cur).toLocaleString(),r.children[1].textContent="x"+t.mul.toFixed(1)+"\u3000"+(Math.abs(T.beta)*57.3).toFixed(0)+"\xB0"):r.style.opacity=0}var Lu=[{k:"mode",t:"\u30E2\u30FC\u30C9",o:[["free","\u30D5\u30EA\u30FC\u8D70\u884C"],["ta","\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF"],["drift","\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1"]]},{k:"course",t:"\u30B3\u30FC\u30B9",o:Object.entries(Ac).map(([i,e])=>[i,e.name.replace(/（.*）/,"")+" "+e.km+"km"])},{k:"pa",t:"\u30B9\u30BF\u30FC\u30C8\u5730\u70B9",o:null},{k:"tod",t:"\u6642\u9593\u5E2F",o:[["day","\u663C"],["dusk","\u5915\u65B9"],["night","\u591C"]]},{k:"traffic",t:"\u4E00\u822C\u8ECA",o:[[!0,"\u3042\u308A"],[!1,"\u306A\u3057"]]},{k:"trans",t:"\u30DF\u30C3\u30B7\u30E7\u30F3",o:[["at","AT"],["mt","MT\uFF08E/Q\uFF09"]]},{k:"assist",t:"\u30AB\u30A6\u30F3\u30BF\u30FC\u30A2\u30B7\u30B9\u30C8",o:[[!0,"ON"],[!1,"OFF"]]},{k:"quality",t:"\u753B\u8CEA",o:[["low","\u4F4E\uFF08iPad\uFF09"],["mid","\u4E2D"],["high","\u9AD8"]]},{k:"sound",t:"\u30B5\u30A6\u30F3\u30C9",o:[[!0,"ON"],[!1,"OFF"]]}];function Pr(){Qi.set("settings",Pe)}function Yu(){for(let i of["opts","opts2"]){let e=at(i);if(e){for(let t of Lu)t.k==="pa"&&(t.o=[["start","\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3"],...q.PAS.map(n=>[n.id,n.name])]);e.innerHTML=Lu.map(t=>`<div class="opt"><div class="t">${t.t}</div><div class="seg">${t.o.map(([n,s],r)=>`<button data-k="${t.k}" data-i="${r}" class="${Pe[t.k]===n?"sel":""}">${s}</button>`).join("")}</div></div>`).join(""),e.onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=Lu.find(o=>o.k===n.dataset.k),r=s.o[+n.dataset.i][0],a=Pe[s.k];if(Pe[s.k]=r,Pr(),Yu(),s.k==="tod"&&(we.lightsManual=null,Ea()),s.k==="quality"&&a!==r&&(Xu(),kt("\u5EFA\u7269\u306E\u91CF\u306F\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u53CD\u6620\u3055\u308C\u307E\u3059","#fff",2.5)),s.k==="traffic"&&Ta(),s.k==="course"&&a!==r){kt("\u30B3\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u307E\u3059\u2026","#fff",3),setTimeout(()=>location.reload(),300);return}(s.k==="pa"||s.k==="mode")&&we.state==="pause"&&kt("\u300C\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u3084\u308A\u76F4\u3059\u300D\u3067\u53CD\u6620","#fff",2),s.k==="sound"&&Zn.setMute(!r),s.k==="trans"&&r==="at"&&T.gear<2&&(T.gear=2)}}}}function Es(i){i&&we.state!=="run"||!i&&we.state!=="pause"||(we.state=i?"pause":"run",at("menu").style.display=i?"flex":"none",at("mtitle").textContent=i?"\u30DD\u30FC\u30BA":"\u9996\u90FD\u9AD8\u30CA\u30A4\u30C8\u30E9\u30F3",at("start").textContent=i?"\u518D\u958B":"\u8D70\u308A\u51FA\u3059",at("restart").hidden=!i,i&&zu(),Zn.ctx&&!te.peers.size&&(i?Zn.ctx.suspend():Zn.ctx.resume()))}function ju(i){if(we.state==="pause"){Es(!1);return}Zn.init(),Zn.setMute(!Pe.sound),at("menu").style.display="none",at("hud").classList.add("on"),St.clearViewOffset(),Ov&&(at("touch").classList.add("on"),document.body.classList.add("tm")),i!==!0?qu():Ta(),we.state="run",Bt.init=!1,kt(Pe.mode==="ta"?"\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u3092\u901A\u904E\u3067\u8A08\u6E2C\u958B\u59CB":Pe.mode==="drift"?"\u6ED1\u3089\u305B\u3066\u30DD\u30A4\u30F3\u30C8\u3092\u7A3C\u3052":"\u9996\u90FD\u9AD8\u3078\u3088\u3046\u3053\u305D","#fff",2.5);try{Mp.focus()}catch{}}function Op(){let i=innerWidth,e=innerHeight;on.setSize(i,e,!1),St.aspect=i/e,St.updateProjectionMatrix(),Sn&&(Sn.setPixelRatio(on.getPixelRatio()),Sn.setSize(i,e)),Rr&&(Rr.mat.uniforms.uScale.value=Cc.mat.uniforms.uScale.value=e*on.getPixelRatio()/2)}addEventListener("resize",Op);var vp=performance.now(),gc=60,Du=0;function Bp(i){requestAnimationFrame(Bp);let e=Math.min(.05,(i-vp)/1e3);if(vp=i,gc=Ge(gc,1/Math.max(e,.001),.05),we.state==="run"){let t=V_(e);D_()&&(t={thr:t.thr,brk:0,hb:1,steer:0,analog:!0});let n=Math.ceil(e/(1/240)),s=e/n;for(let a=0;a<n;a++)Ap(s,t);Rp(),L_(),Lp(e);let r=we.prevS;Fp(e),U_(e,r>q.L-80&&T.s<80),we.msgT>0&&(we.msgT-=e,we.msgT<=0&&(at("msg").style.opacity=0))}else we.state==="pause"&&!te.peers.size&&(e=0);we.state!=="loading"&&(we.state!=="run"&&we.msgT>0&&(we.msgT-=e,we.msgT<=0&&(at("msg").style.opacity=0)),P_(e),I_(e),q_(e),X_(e),Y_(e),Rr.update(e,-.4),Cc.update(e,9.8),Zn.update(e,ri.tunnelF),Du-=e,we.state==="run"&&Du<=0&&(Du=1/30,J_(),Z_(),K_(),at("fps").textContent=Math.round(gc)+" fps"),Sn?Sn.render():on.render(Gt,St))}async function $_(){try{Zi(.05),await _s(),qv(),Jv(),Zi(.15),await _s();let i=new It;Gt.add(i),Zv(i),Zi(.35),await _s(),$v(i),Zi(.5),await _s(),t_(i),n_(i),Zi(.7),await _s(),$e.lamps.sort((e,t)=>e.s-t.s),i_(),N_(),await p_(),Zi(.75),Er(wa(Pe.car)?Pe.car:"ae",Pe.paint,!0),Rr=new Tc(500,null,!1),Cc=new Tc(300,null,!0),B_(),Ss(30,q.laneCenter(q.idxOf(30),0)),M_(es.high.traffic),Zi(.85),await _s(),j_(),G_(),Xu(),Ea(),at("tlen").textContent=(q.L/1e3).toFixed(1),at("cname").textContent=Ac[Hu].name,zu(),te.listeners.push(()=>{Wn&&te.status==="online"&&Qe&&Qe.id!==Pe.car&&wa(Pe.car)&&Er(Pe.car,Pe.paint,!0),zu()}),E_(),on.compile(Gt,St),Zi(1),await _s(),at("loading").style.display="none",we.state="menu",at("start").onclick=()=>ju(),at("restart").onclick=()=>{Es(!1),qu()},document.querySelectorAll(".tabs button").forEach(e=>e.onclick=()=>Q_(e.dataset.tab)),Wn||(at("tabonline").textContent="\u307F\u3093\u306A\u3067\u8D70\u308B"),requestAnimationFrame(Bp),window.__ready=!0}catch(i){at("err").textContent="\u30A8\u30E9\u30FC: "+i.message+`
`+(i.stack||""),console.error(i)}}window.addEventListener("error",i=>{let e=at("err");e&&(e.textContent+=`
`+i.message)});window.__GAME={car:T,GAME:we,S:Pe,TR:q,NET:te,switchCar:Er,CARS:ws,joinRoom:Wu,sendDrive:Ar,RACE:pn,camera:St,renderer:on,scene:Gt,PCARf:()=>Qe,startGame:ju,applyTOD:Ea,applyQuality:Xu,KEYS:xn,placeCarAt:Ss,stepCar:Ap,autoShift:Rp,updateTraffic:Lp,updateMode:Fp,resetMode:qu,setTod:i=>{Pe.tod=i,Ea()},fps:()=>gc};var _p={get car(){return Pe.car},get paint(){return Pe.paint}},mc=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),bc=i=>i==null?"\u2014":Math.floor(i).toLocaleString("ja-JP");function Er(i,e=0,t){wa(i)||(i="ae");let n=Ai(i).look;if(e=Lt(e|0,0,n.paints.length-1),(!t||wa(Pe.car))&&(Pe.car=i,Pe.paint=e,Pr()),Qe&&Qe.id===i){Uu(Qe.M.paint,n,e),te.roomState==="in"&&Ar({type:"meta",car:i,paint:e});return}let s=Math.hypot(T.vx,T.vz);Qe&&Tp(Qe),Qe=wp(i,e),Gt.add(Qe.root),__(i),s>1&&(T.wr=T.wf=T.u/ft.rw,T.gear=Math.min(T.gear,ft.gears.length-1)),Up(),Qe.lightsAuto=Aa[Pe.tod].night>.3,te.roomState==="in"&&Ar({type:"meta",car:i,paint:e})}function Q_(i){document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i));for(let e of["run","garage","online"])at("p_"+e).hidden=e!==i}function ey(i){let e=i.spec,t=0;for(let s=1e3;s<=e.redline;s+=100){let r=(()=>{let a=e.torque;for(let o=1;o<a.length;o++)if(s<a[o][0])return Ge(a[o-1][1],a[o][1],(s-a[o-1][0])/(a[o][0]-a[o-1][0]));return a[a.length-1][1]})();t=Math.max(t,r*s/9549)}let n=e.drive[0]>0&&e.drive[1]>0?"4WD":e.drive[0]>0?"FF":i.look.kind==="bus"?"RR":e.wd<.5?"MR":"FR";return`\u7D04${Math.round(t*1.36)}PS\u30FB${Math.round(e.m).toLocaleString("ja-JP")}kg\u30FB${n}\u30FB${e.gears.length-2}\u901F`}function xc(){let i=at("wallet");Wn?te.status==="online"&&te.joined?i.innerHTML=`<span>\u30AB\u30B8\u30CE\u306E\u6B8B\u9AD8</span><span class="num">${bc(te.chips)}</span>`:te.status==="online"?i.innerHTML='<span class="note">\u307E\u3060\u30AB\u30B8\u30CE\u306B\u53C2\u52A0\u3057\u3066\u306A\u3044\u3088\u3002<a href="./" style="color:#ffb347">\u30AB\u30B8\u30CE\u306E\u30DA\u30FC\u30B8</a>\u3067\u53C2\u52A0\u3059\u308B\u3068\u8ECA\u3092\u8CB7\u3048\u308B\u3002</span>':i.innerHTML='<span class="note">\u8ECA\u3092\u8CB7\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u306D\uFF08\u300C\u307F\u3093\u306A\u3067\u8D70\u308B\u300D\u30BF\u30D6\uFF09\u3002</span>':i.innerHTML='<span class="note">\u3053\u306E\u7248\u306F\u5168\u90E8\u306E\u8ECA\u3092\u8A66\u4E57\u3067\u304D\u308B\u3002\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u7248\u3067\u306F\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8CFC\u5165\u3002</span>',at("garage").innerHTML=ws.map(e=>{let t=wa(e.id),n=Pe.car===e.id,s;n?s='<span class="price">\u904B\u8EE2\u4E2D</span>':t?s=`<button data-sel="${e.id}">${Wn?"\u4E57\u308B":"\u8A66\u4E57"}</button>`:s=`<span class="price">${bc(e.price)} \u30C1\u30C3\u30D7</span><button class="buy" data-buy="${e.id}" ${te.status==="online"&&te.joined&&te.chips>=e.price?"":"disabled"}>\u8CB7\u3046</button>`;let r=n?`<div class="paints">${e.look.paints.map((a,o)=>`<button data-paint="${o}" class="${Pe.paint===o?"sel":""}" aria-label="${mc(a.n)}" title="${mc(a.n)}" style="background:linear-gradient(#${a.top.toString(16).padStart(6,"0")} 55%,#${a.bot.toString(16).padStart(6,"0")} 55%)"></button>`).join("")}</div>`:"";return`<div class="gcar${n?" cur":""}"><b>${mc(e.name)}</b><div class="act">${t&&Wn&&e.price>0&&!n?'<span class="note">\u6240\u6301</span>':""}${s}</div><div class="sub">${mc(e.sub)}</div><div class="sp">${ey(e)}</div>${r}</div>`}).join(""),at("garage").onclick=async e=>{let t=e.target.closest("button");if(t){if(t.dataset.sel)Er(t.dataset.sel,0),xc();else if(t.dataset.paint!=null)Er(Pe.car,+t.dataset.paint),xc();else if(t.dataset.buy){let n=Ai(t.dataset.buy);if(t.dataset.confirm!=="1"){t.dataset.confirm="1",t.textContent=bc(n.price)+" \u3067\u8CB7\u3046\uFF1F";return}t.disabled=!0,t.textContent="\u8CFC\u5165\u4E2D\u2026";try{await T_(n.id),Er(n.id,0),kt(n.name+" \u3092\u8CB7\u3063\u305F\uFF01","#ffb347",2.5)}catch(s){kt(String(s.message||s).slice(0,40),"#ff8a7a",2.5)}xc()}}}}function ty(){let i=at("online");if(!Wn){i.innerHTML='<p class="note">\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308B\u6A5F\u80FD\u306F\u3001\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u306E\u30B5\u30A4\u30C8\u306B\u7F6E\u3044\u305F\u7248\uFF08Google\u30ED\u30B0\u30A4\u30F3\u30FB\u540C\u3058\u90E8\u5C4B\u306B\u5165\u308B\uFF09\u3067\u4F7F\u3048\u308B\u3088\u3002\u3053\u306E\u7248\u306F1\u4EBA\u7528\u3002</p>';return}i.innerHTML="";let e=document.createElement("div");e.className="orow";let t=document.createElement("span");t.className="note",te.status==="loading"?t.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026":te.status==="error"?t.textContent=te.err||"\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u63A5\u7D9A\u3067\u304D\u306A\u3044":te.user?t.textContent=te.status==="online"?"\u30ED\u30B0\u30A4\u30F3\u4E2D\uFF1A"+(te.name||te.user.displayName||""):"\u63A5\u7D9A\u4E2D\u2026":t.textContent="Google\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8ECA\u3092\u8CB7\u3048\u3066\u3001\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u3067\u8D70\u308C\u308B\u3002",e.appendChild(t);let n=document.createElement("button");if(n.className="ob"+(te.user?"":" pri"),n.textContent=te.user?"\u30ED\u30B0\u30A2\u30A6\u30C8":"Google\u3067\u30ED\u30B0\u30A4\u30F3",n.onclick=async()=>{try{te.user?await te.logout():await te.login()}catch{kt("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u306A\u304B\u3063\u305F","#ff8a7a")}},te.status!=="loading"&&te.status!=="error"&&e.appendChild(n),i.appendChild(e),!te.user||te.status!=="online")return;let s=document.createElement("div");s.className="orow";let r=document.createElement("input");r.value=Pe.room,r.maxLength=16,r.setAttribute("aria-label","\u90E8\u5C4B\u306E\u540D\u524D"),r.placeholder="\u90E8\u5C4B\u306E\u540D\u524D\uFF08\u82F1\u6570\u5B57\uFF09";let a=document.createElement("button");a.className="ob pri",a.textContent=te.room?"\u90E8\u5C4B\u3092\u51FA\u308B":"\u90E8\u5C4B\u306B\u5165\u308B",a.onclick=()=>{if(te.room){Sc();return}let c=r.value.trim();if(!/^[A-Za-z0-9_-]{1,16}$/.test(c)){kt("\u90E8\u5C4B\u306E\u540D\u524D\u306F\u82F1\u6570\u5B5716\u6587\u5B57\u307E\u3067","#ff8a7a");return}Pe.room=c,Pr(),Wu(c)},s.append(r,a),i.appendChild(s);let o=document.createElement("p");if(o.className="note",o.textContent=te.room?te.roomState==="in"?`\u90E8\u5C4B\u300C${te.room}\u300D\u306B\u3044\u308B\uFF08${te.peers.size+1}\u4EBA\uFF09\u3002\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u305F\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308C\u308B\u3002`:"\u90E8\u5C4B\u306B\u63A5\u7D9A\u4E2D\u2026":"\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u3066\u300C\u90E8\u5C4B\u306B\u5165\u308B\u300D\u3002",i.appendChild(o),te.roomState==="in"){let c=document.createElement("div");c.className="plist";let l=document.createElement("div"),h=document.createElement("span");h.textContent=(te.name||"\u3042\u306A\u305F")+"\uFF08\u3042\u306A\u305F\uFF09";let u=document.createElement("span");u.textContent=Ai(Pe.car).name,l.append(h,u),c.appendChild(l);for(let m of te.peers.values()){let f=document.createElement("div"),_=document.createElement("span");_.textContent=m.name;let x=document.createElement("span");x.textContent=Ai(m.car).name,f.append(_,x),c.appendChild(f)}i.appendChild(c);let d=document.createElement("div");d.className="orow";let p=document.createElement("select");p.setAttribute("aria-label","\u5468\u56DE\u6570");for(let m of[1,2,3]){let f=document.createElement("option");f.value=m,f.textContent=m+"\u5468",Pe.laps===m&&(f.selected=!0),p.appendChild(f)}p.onchange=()=>{Pe.laps=+p.value,Pr()};let g=document.createElement("button");g.className="ob pri",g.textContent="\u307F\u3093\u306A\u3067\u30EC\u30FC\u30B9\u958B\u59CB",g.onclick=()=>{Ar({type:"race",laps:Pe.laps})},d.append(p,g),i.appendChild(d);let b=document.createElement("p");b.className="note",b.textContent="\u90E8\u5C4B\u306E\u5168\u54E1\u304C\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u624B\u524D\u306B\u4E26\u3093\u3067\u30016\u79D2\u5F8C\u306B\u30B9\u30BF\u30FC\u30C8\u3002\u4E00\u822C\u8ECA\u306E\u6D41\u308C\u306F\u4EBA\u306B\u3088\u3063\u3066\u9055\u3046\u306E\u3067\u3001\u30EC\u30FC\u30B9\u306F\u300C\u4E00\u822C\u8ECA\u306A\u3057\u300D\u304C\u304A\u3059\u3059\u3081\u3002",i.appendChild(b)}}function zu(){Yu(),xc(),ty()}$_();
