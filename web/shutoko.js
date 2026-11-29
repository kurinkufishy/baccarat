var Uh="170";var Wp=0,cf=1,Xp=2;var ja=1,Qa=2,gi=3,ni=0,un=1,Yt=2,ti=0,ki=1,fs=2,hf=3,uf=4,qp=5,hs=100,Yp=101,Zp=102,Kp=103,$p=104,Jp=200,jp=201,Qp=202,em=203,xc=204,_c=205,tm=206,nm=207,im=208,sm=209,rm=210,om=211,am=212,lm=213,cm=214,yc=0,vc=1,Mc=2,js=3,Sc=4,bc=5,wc=6,Ec=7,Dd=0,hm=1,um=2,Hi=0,Fh=1,Oh=2,Bh=3,go=4,fm=5,zh=6,kh=7,ff="attached",dm="detached",Nd=300,Qs=301,er=302,Tc=303,Ac=304,el=306,Mi=1e3,_i=1001,Qr=1002,fn=1003,Hh=1004;var qs=1005;var Mn=1006,qr=1007;var zn=1008;var Si=1009,Ud=1010,Fd=1011,eo=1012,Vh=1013,ds=1014,Jn=1015,Dn=1016,Gh=1017,Wh=1018,tr=1020,Od=35902,Bd=1021,zd=1022,kn=1023,kd=1024,Hd=1025,Ks=1026,nr=1027,Xh=1028,qh=1029,Vd=1030,Yh=1031;var Zh=1033,ha=33776,ua=33777,fa=33778,da=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Nc=37496,Uc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,pa=36492,Kc=36494,$c=36495,Gd=36283,Jc=36284,jc=36285,Qc=36286;var ir=2300,sr=2301,Ul=2302,df=2400,pf=2401,mf=2402,pm=2500;var Wd=0,tl=1,xo=2,mm=3200,gm=3201;var Xd=0,xm=1,Oi="",Gt="srgb",dn="srgb-linear",nl="linear",vt="srgb";var Cn=7680,il=7681;var Kh=517;var ma=519,_m=512,ym=513,vm=514,qd=515,Mm=516,Sm=517,bm=518,wm=519,eh=35044;var gf="300 es",yi=2e3,ga=2001,Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,Yr=Math.PI/180,rr=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function $h(i,e){return(i%e+e)%e}function Em(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Rm(i,e=1){return e-Math.abs($h(i,e*2)-e)}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lm(i,e){return i+Math.random()*(e-i)}function Dm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(xf=i);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(i){return i*Yr}function Fm(i){return i*rr}function Om(i){return(i&i-1)===0&&i!==0}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function km(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sl={DEG2RAD:Yr,RAD2DEG:rr,generateUUID:Hn,clamp:$t,euclideanModulo:$h,mapLinear:Em,inverseLerp:Tm,lerp:Zr,damp:Am,pingpong:Rm,smoothstep:Cm,smootherstep:Pm,randInt:Im,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:zm,setQuaternionFromProperEuler:km,normalize:St,denormalize:$n},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*_+l*b,r[6]=o*p+a*y+l*A,r[1]=c*x+h*v+u*T,r[4]=c*m+h*_+u*b,r[7]=c*p+h*y+u*A,r[2]=f*x+d*v+g*T,r[5]=f*m+d*_+g*b,r[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new nt;function Yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hm(){let i=to("canvas");return i.style.display="block",i}var _f={};function Wr(i){i in _f||(_f[i]=!0,console.warn(i))}function Vm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?nl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yf=[.64,.33,.3,.6,.15,.06],vf=[.2126,.7152,.0722],Mf=[.3127,.329],Sf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[dn]:{primaries:yf,whitePoint:Mf,transfer:nl,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:vf,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:yf,whitePoint:Mf,transfer:vt,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:vf,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var Rs,th=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=to("canvas")),Rs.width=e.width,Rs.height=e.height;let n=Rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,nn=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=Mn,o=zn,a=kn,l=Si,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Hn(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Nd;nn.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,T=(p+1)/2,b=(h+f)/4,A=(u+x)/4,C=(g+m)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends Vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),b=Math.atan2(T,p*v);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let y=a*v;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new U,wf=new Pn,Sn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Lo.subVectors(this.max,Dr),Cs.subVectors(e.a,Dr),Ps.subVectors(e.b,Dr),Is.subVectors(e.c,Dr),Ii.subVectors(Ps,Cs),Li.subVectors(Is,Ps),is.subVectors(Cs,Is);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-is.z,is.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,is.z,0,-is.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-is.y,is.x,0];return!zl(t,Cs,Ps,Is,Lo)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Cs,Ps,Is,Lo))?!1:(Do.crossVectors(Ii,Li),t=[Do.x,Do.y,Do.z],zl(t,Cs,Ps,Is,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,Io=new Sn,Cs=new U,Ps=new U,Is=new U,Ii=new U,Li=new U,is=new U,Dr=new U,Lo=new U,Do=new U,ss=new U;function zl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ym=new Sn,Nr=new U,kl=new U,In=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(kl)),this.expandByPoint(Nr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new U,Hl=new U,No=new U,Di=new U,Vl=new U,Uo=new U,Gl=new U,or=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=Di.dot(this.direction),l=-Di.dot(No),c=Di.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(No,f),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){Vl.subVectors(t,e),Uo.subVectors(n,e),Gl.crossVectors(Vl,Uo);let o=this.direction.dot(Gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let l=a*this.direction.dot(Uo.crossVectors(Di,Uo));if(l<0)return null;let c=a*this.direction.dot(Vl.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(Gl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,Km)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ni.crossVectors(n,An),Ni.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ni.crossVectors(n,An)),Ni.normalize(),Fo.crossVectors(An,Ni),s[0]=Ni.x,s[4]=Fo.x,s[8]=An.x,s[1]=Ni.y,s[5]=Fo.y,s[9]=An.y,s[2]=Ni.z,s[6]=Fo.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],T=n[15],b=s[0],A=s[4],C=s[8],M=s[12],S=s[1],L=s[5],z=s[9],N=s[13],F=s[2],O=s[6],B=s[10],H=s[14],w=s[3],k=s[7],V=s[11],J=s[15];return r[0]=o*b+a*S+l*F+c*w,r[4]=o*A+a*L+l*O+c*k,r[8]=o*C+a*z+l*B+c*V,r[12]=o*M+a*N+l*H+c*J,r[1]=h*b+u*S+f*F+d*w,r[5]=h*A+u*L+f*O+d*k,r[9]=h*C+u*z+f*B+d*V,r[13]=h*M+u*N+f*H+d*J,r[2]=g*b+x*S+m*F+p*w,r[6]=g*A+x*L+m*O+p*k,r[10]=g*C+x*z+m*B+p*V,r[14]=g*M+x*N+m*H+p*J,r[3]=v*b+_*S+y*F+T*w,r[7]=v*A+_*L+y*O+T*k,r[11]=v*C+_*z+y*B+T*V,r[15]=v*M+_*N+y*H+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,b=t*v+n*_+s*y+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=v*A,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=_*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,_=l*h,y=l*u,T=n.x,b=n.y,A=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+y)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+_)*A,s[9]=(m-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===yi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ga)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===yi)g=(o+r)*u,x=-2*u;else if(a===ga)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new U,Zn=new et,Zm=new U(0,0,0),Km=new U(1,1,1),Ni=new U,Fo=new U,An=new U,Ef=new et,Tf=new Pn,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,Af=new U,Ds=new Pn,fi=new et,Oo=new U,Ur=new U,Jm=new U,jm=new Pn,Rf=new U(1,0,0),Cf=new U(0,1,0),Pf=new U(0,0,1),If={type:"added"},Qm={type:"removed"},Ns={type:"childadded",child:null},Wl={type:"childremoved",child:null},wt=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ii,n=new Pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new nt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ur,Oo,this.up):fi.lookAt(Oo,Ur,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(fi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new U(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new U,di=new U,Xl=new U,pi=new U,Us=new U,Fs=new U,Lf=new U,ql=new U,Yl=new U,Zl=new U,Kl=new dt,$l=new dt,Jl=new dt,Bi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),di.subVectors(n,t),Xl.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(di),l=Kn.dot(Xl),c=di.dot(di),h=di.dot(Xl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kl.setScalar(0),$l.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),di.subVectors(e,t),Kn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Kn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Fs.subVectors(r,n),ql.subVectors(e,n);let l=Us.dot(ql),c=Fs.dot(ql);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,s);let h=Us.dot(Yl),u=Fs.dot(Yl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Us,o);Zl.subVectors(e,r);let d=Us.dot(Zl),g=Fs.dot(Zl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Lf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Lf,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=$h(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return at.fromWorkingColorSpace(hn.copy(this),e),Math.round($t(hn.r*255,0,255))*65536+Math.round($t(hn.g*255,0,255))*256+Math.round($t(hn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Gt){at.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Bo);let n=Zr(Ui.h,Bo.h,t),s=Zr(Ui.s,Bo.s,t),r=Zr(Ui.l,Bo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ye;ye.NAMES=Zd;var e0=0,bn=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Hn(),this.name="",this.blending=ki,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ma&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new U,zo=new ue,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}};var va=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},t0=0,Bn=new et,Ql=new wt,Os=new U,Rn=new Sn,Fr=new Sn,tn=new U,Ct=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?Ma:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Rn.min,Fr.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,Fr.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(Fr.min),Rn.expandByPoint(Fr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),tn.add(Os)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,u=new U,f=new ue,d=new ue,g=new ue,x=new U,m=new U;function p(C,M,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[C].add(x),a[M].add(x),a[S].add(x),l[C].add(m),l[M].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,M=v.length;C<M;++C){let S=v[C],L=S.start,z=S.count;for(let N=L,F=L+z;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new U,y=new U,T=new U,b=new U;function A(C){T.fromBufferAttribute(s,C),b.copy(T);let M=a[C];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(b,M);let L=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,M=v.length;C<M;++C){let S=v[C],L=S.start,z=S.count;for(let N=L,F=L+z;N<F;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Df=new et,rs=new or,ko=new In,Nf=new U,Ho=new U,Vo=new U,Go=new U,ec=new U,Wo=new U,Uf=new U,Xo=new U,Ze=class extends wt{constructor(e=new Ct,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ec.fromBufferAttribute(u,e),o?Wo.addScaledVector(ec,h):Wo.addScaledVector(ec.sub(t),h))}t.add(Wo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(ko.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ko,Nf)===null||rs.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Df.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Df),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let b=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=qo(this,p,e,n,c,h,u,b,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=qo(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let b=y,A=y+1,C=y+2;s=qo(this,p,e,n,c,h,u,b,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=qo(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function n0(i,e,t,n,s,r,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:i}}function qo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ho),i.getVertexPosition(l,Vo),i.getVertexPosition(c,Go);let h=n0(i,e,t,n,Ho,Vo,Go,Uf);if(h){let u=new U;Bi.getBarycoord(Uf,Ho,Vo,Go,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,l,c,u,new ue)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,u,new ue)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Bi.getNormal(Ho,Vo,Go,f.normal),h.face=f,h.barycoord=u}return h}var Fe=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(x,m,p,v,_,y,T,b,A,C,M){let S=y/A,L=T/C,z=y/2,N=T/2,F=b/2,O=A+1,B=C+1,H=0,w=0,k=new U;for(let V=0;V<B;V++){let J=V*L-N;for(let re=0;re<O;re++){let ie=re*S-z;k[x]=ie*v,k[m]=J*_,k[p]=F,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(re/A),u.push(1-V/C),H+=1}}for(let V=0;V<C;V++)for(let J=0;J<A;J++){let re=f+J+O*V,ie=f+J+O*(V+1),W=f+(J+1)+O*(V+1),ee=f+(J+1)+O*V;l.push(re,ie,ee),l.push(ie,W,ee),w+=6}a.addGroup(d,w,M),d+=w,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function i0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ki={clone:ar,merge:gn},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sa=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new U,Ff=new ue,Of=new ue,Jt=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Of),t.subVectors(Of,Ff)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,zs=1,sh=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Bs,zs,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Bs,zs,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Bs,zs,e,t);a.layers=this.layers,this.add(a);let l=new Jt(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rh=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ti});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Mn),new sh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tc=new U,o0=new U,a0=new nt,xi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new In,Yo=new U,no=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+o,f+h,m+g,y+v).normalize(),n[3].setComponents(l-o,f-h,m-g,y-v).normalize(),n[4].setComponents(l-a,f-u,m-x,y-_).normalize(),t===yi)n[5].setComponents(l+a,f+u,m+x,y+_).normalize();else if(t===ga)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ot=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),b=v+1+c*p;d.push(_,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:_0,begin_vertex:y0,beginnormal_vertex:v0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:I0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:J0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:yg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Mg,morphcolor_vertex:Sg,morphnormal_vertex:bg,morphtarget_pars_vertex:wg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:zg,dithering_fragment:kg,dithering_pars_fragment:Hg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Kg,skinning_vertex:$g,skinnormal_vertex:Jg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:fx,cube_frag:dx,depth_vert:px,depth_frag:mx,distanceRGBA_vert:gx,distanceRGBA_frag:xx,equirect_vert:_x,equirect_frag:yx,linedashed_vert:vx,linedashed_frag:Mx,meshbasic_vert:Sx,meshbasic_frag:bx,meshlambert_vert:wx,meshlambert_frag:Ex,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Px,meshphong_frag:Ix,meshphysical_vert:Lx,meshphysical_frag:Dx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Ox,shadow_vert:Bx,shadow_frag:zx,sprite_vert:kx,sprite_frag:Hx},Te={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ei={basic:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ye(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ye(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([Te.lights,Te.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ei.physical={uniforms:gn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Zo={r:0,b:0,g:0},as=new ii,Vx=new et;function Gx(i,e,t,n,s,r,o){let a=new ye(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,y=g(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===el)?(h===void 0&&(h=new Ze(new Fe(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:ar(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(_.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(as)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==vt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new Ot(2,2),new kt({name:"BackgroundMaterial",uniforms:ar(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Zo,Kd(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m}}function Wx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,L,z,N,F){let O=!1,B=u(N,z,L);r!==B&&(r=B,c(r.object)),O=d(S,N,z,F),O&&g(S,N,z,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(S,L,z,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,z){let N=z.wireframe===!0,F=n[S.id];F===void 0&&(F={},n[S.id]=F);let O=F[L.id];O===void 0&&(O={},F[L.id]=O);let B=O[N];return B===void 0&&(B=f(l()),O[N]=B),B}function f(S){let L=[],z=[],N=[];for(let F=0;F<t;F++)L[F]=0,z[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,L,z,N){let F=r.attributes,O=L.attributes,B=0,H=z.getAttributes();for(let w in H)if(H[w].location>=0){let V=F[w],J=O[w];if(J===void 0&&(w==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),w==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(S,L,z,N){let F={},O=L.attributes,B=0,H=z.getAttributes();for(let w in H)if(H[w].location>=0){let V=O[w];V===void 0&&(w==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),w==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let J={};J.attribute=V,V&&V.data&&(J.data=V.data),F[w]=J,B++}r.attributes=F,r.attributesNum=B,r.index=N}function x(){let S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let z=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;z[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),F[S]!==L&&(i.vertexAttribDivisor(S,L),F[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let z=0,N=L.length;z<N;z++)L[z]!==S[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function _(S,L,z,N,F,O,B){B===!0?i.vertexAttribIPointer(S,L,z,F,O):i.vertexAttribPointer(S,L,z,N,F,O)}function y(S,L,z,N){x();let F=N.attributes,O=z.getAttributes(),B=L.defaultAttributeValues;for(let H in O){let w=O[H];if(w.location>=0){let k=F[H];if(k===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let V=k.normalized,J=k.itemSize,re=e.get(k);if(re===void 0)continue;let ie=re.buffer,W=re.type,ee=re.bytesPerElement,ne=W===i.INT||W===i.UNSIGNED_INT||k.gpuType===Vh;if(k.isInterleavedBufferAttribute){let j=k.data,xe=j.stride,Z=k.offset;if(j.isInstancedInterleavedBuffer){for(let pe=0;pe<w.locationSize;pe++)p(w.location+pe,j.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<w.locationSize;pe++)m(w.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let pe=0;pe<w.locationSize;pe++)_(w.location+pe,J/w.locationSize,W,V,xe*ee,(Z+J/w.locationSize*pe)*ee,ne)}else{if(k.isInstancedBufferAttribute){for(let j=0;j<w.locationSize;j++)p(w.location+j,k.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<w.locationSize;j++)m(w.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<w.locationSize;j++)_(w.location+j,J/w.locationSize,W,V,J*ee,J/w.locationSize*j*ee,ne)}}else if(B!==void 0){let V=B[H];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(w.location,V);break;case 3:i.vertexAttrib3fv(w.location,V);break;case 4:i.vertexAttrib4fv(w.location,V);break;default:i.vertexAttrib1fv(w.location,V)}}}}v()}function T(){C();for(let S in n){let L=n[S];for(let z in L){let N=L[z];for(let F in N)h(N[F].object),delete N[F];delete L[z]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let z in L){let N=L[z];for(let F in N)h(N[F].object),delete N[F];delete L[z]}delete n[S.id]}function A(S){for(let L in n){let z=n[L];if(z[S.id]===void 0)continue;let N=z[S.id];for(let F in N)h(N[F].object),delete N[F];delete z[S.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Xx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:b}}function Yx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let T=0;T!==_;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Zx(i){let e=new WeakMap;function t(o,a){return a===Tc?o.mapping=Qs:a===Ac&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ac)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gi=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=4,Bf=[.125,.215,.35,.446,.526,.582],us=20,nc=new Gi,zf=new ye,ic=null,sc=0,rc=0,oc=!1,cs=(1+Math.sqrt(5))/2,ks=1/cs,kf=[new U(-cs,ks,0),new U(cs,ks,0),new U(-ks,0,cs),new U(ks,0,cs),new U(0,cs,-ks),new U(0,cs,ks),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=oc,e.scissorTest=!1,Ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Dn,format:kn,colorSpace:dn,depthBuffer:!1},s=Hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(r)),this._blurMaterial=$x(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,s){let a=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(zf),h.toneMapping=Hi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Ze(new Fe,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(zf),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Ko(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ko(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],v=0;for(let A=0;A<us;++A){let C=A/x,M=Math.exp(-C*C/2);p.push(M),A===0?v+=M:A<m&&(v+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],T=3*y*(s>_-Ys?s-_+Ys:0),b=4*(this._cubeSize-y);Ko(t,T,b,3*y,2*y),l.setRenderTarget(t),l.render(u,nc)}};function Kx(i){let e=[],t=[],n=[],s=i,r=i-Ys+1+Bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ys?l=Bf[o-i+Ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,C=b>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(M,x*g*b),_.set(f,m*g*b);let S=[b,b,b,b,b,b];y.set(S,p*g*b)}let T=new Ct;T.setAttribute("position",new Rt(v,x)),T.setAttribute("uv",new Rt(_,m)),T.setAttribute("faceIndex",new Rt(y,p)),e.push(T),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hf(i,e,t){let n=new on(i,e,t);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $x(i,e,t){let n=new Float32Array(us),s=new U(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Vf(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Gf(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function Jx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tc||l===Ac,h=l===Qs||l===er;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new lr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new lr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let T=v[_+0],b=v[_+1],A=v[_+2];f.push(T,b,b,A,A,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let T=_+0,b=_+1,A=_+2;f.push(T,b,b,A,A,T)}}else return;let m=new(Yd(f)?Ma:va)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function e1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n1(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*u),A=new _a(b,y,T,u);A.type=Jn,A.needsUpdate=!0;let C=_*4;for(let S=0;S<u;S++){let L=m[S],z=p[S],N=v[S],F=y*T*4*S;for(let O=0;O<L.count;O++){let B=O*C;d===!0&&(s.fromBufferAttribute(L,O),b[F+B+0]=s.x,b[F+B+1]=s.y,b[F+B+2]=s.z,b[F+B+3]=0),g===!0&&(s.fromBufferAttribute(z,O),b[F+B+4]=s.x,b[F+B+5]=s.y,b[F+B+6]=s.z,b[F+B+7]=0),x===!0&&(s.fromBufferAttribute(N,O),b[F+B+8]=s.x,b[F+B+9]=s.y,b[F+B+10]=s.z,b[F+B+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ue(y,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var wa=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h=Ks){if(h!==Ks&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=ds),n===void 0&&h===nr&&(n=tr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jd=new nn,Wf=new wa(1,1),jd=new _a,Qd=new ih,ep=new ba,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Kf=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Qt(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Qt(t,n)}}function h1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Qt(t,n)}}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wf.compareFunction=qd,r=Wf):r=Jd,t.setTexture2D(e||r,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qd,s)}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ep,s)}function S1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jd,s)}function b1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(i,e){i.uniform1fv(this.addr,e)}function E1(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function T1(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function A1(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function R1(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function C1(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P1(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I1(i,e){i.uniform1iv(this.addr,e)}function L1(i,e){i.uniform2iv(this.addr,e)}function D1(i,e){i.uniform3iv(this.addr,e)}function N1(i,e){i.uniform4iv(this.addr,e)}function U1(i,e){i.uniform1uiv(this.addr,e)}function F1(i,e){i.uniform2uiv(this.addr,e)}function O1(i,e){i.uniform3uiv(this.addr,e)}function B1(i,e){i.uniform4uiv(this.addr,e)}function z1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Jd,r[o])}function k1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qd,r[o])}function H1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ep,r[o])}function V1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jd,r[o])}function G1(i){switch(i){case 5126:return w1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G1(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function W1(i,e,t){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),o=ac.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$f(t,c===void 0?new oh(a,i,e):new ah(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new lh(a),$f(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);W1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var X1=37297,q1=0;function Y1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jf=new nt;function Z1(i){at._getMatrix(jf,at.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case nl:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Y1(i.getShaderSource(e),o)}else return s}function K1(i,e){let t=Z1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $1(i,e){let t;switch(e){case Fh:t="Linear";break;case Oh:t="Reinhard";break;case Bh:t="Cineon";break;case go:t="ACESFilmic";break;case zh:t="AgX";break;case kh:t="Neutral";break;case fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new U;function J1(){at.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xr(i){return i!==""}function ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(t_,i_)}var n_=new Map;function i_(i,e){let t=rt[e];if(t===void 0){let n=n_.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(s_,r_)}function r_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function o_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ja?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function a_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function c_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dd:e="ENVMAP_BLENDING_MULTIPLY";break;case hm:e="ENVMAP_BLENDING_MIX";break;case um:e="ENVMAP_BLENDING_ADD";break}return e}function h_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function u_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=o_(t),c=a_(t),h=l_(t),u=c_(t),f=h_(t),d=j1(t),g=Q1(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?$1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,K1("linearToOutputTexel",t.outputColorSpace),J1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=ch(o),o=ed(o,t),o=td(o,t),a=ch(a),a=ed(a,t),a=td(a,t),o=nd(o),a=nd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,T=Jf(s,s.VERTEX_SHADER,_),b=Jf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(b).trim(),O=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{let H=Qf(s,T,"vertex"),w=Qf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+H+`
`+w)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||F==="")&&(B=!1);B&&(L.diagnostics={runnable:O,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(b),C=new Js(s,x),M=e_(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,X1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var f_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function d_(i,e,t,n,s,r,o){let a=new ya,l=new hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,z,N){let F=z.fog,O=N.geometry,B=M.isMeshStandardMaterial?z.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),w=H&&H.mapping===el?H.image.height:null,k=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=V!==void 0?V.length:0,re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let ie,W,ee,ne;if(k){let ut=ei[k];ie=ut.vertexShader,W=ut.fragmentShader}else ie=M.vertexShader,W=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),ne=l.getFragmentShaderID(M);let j=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Z=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,Pe=!!M.map,$=!!M.matcap,he=!!H,D=!!M.aoMap,Ne=!!M.lightMap,fe=!!M.bumpMap,Se=!!M.normalMap,me=!!M.displacementMap,ke=!!M.emissiveMap,Re=!!M.metalnessMap,I=!!M.roughnessMap,E=M.anisotropy>0,K=M.clearcoat>0,ae=M.dispersion>0,de=M.iridescence>0,le=M.sheen>0,ze=M.transmission>0,we=E&&!!M.anisotropyMap,Ie=K&&!!M.clearcoatMap,st=K&&!!M.clearcoatNormalMap,_e=K&&!!M.clearcoatRoughnessMap,Oe=de&&!!M.iridescenceMap,Ye=de&&!!M.iridescenceThicknessMap,Be=le&&!!M.sheenColorMap,be=le&&!!M.sheenRoughnessMap,$e=!!M.specularMap,qe=!!M.specularColorMap,ct=!!M.specularIntensityMap,G=ze&&!!M.transmissionMap,Ee=ze&&!!M.thicknessMap,se=!!M.gradientMap,ce=!!M.alphaMap,Ce=M.alphaTest>0,ve=!!M.alphaHash,Je=!!M.extensions,gt=Hi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Mt={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:W,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:Z,instancingColor:Z&&N.instanceColor!==null,instancingMorph:Z&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:$,envMap:he,envMapMode:he&&H.mapping,envMapCubeUVHeight:w,aoMap:D,lightMap:Ne,bumpMap:fe,normalMap:Se,displacementMap:f&&me,emissiveMap:ke,normalMapObjectSpace:Se&&M.normalMapType===xm,normalMapTangentSpace:Se&&M.normalMapType===Xd,metalnessMap:Re,roughnessMap:I,anisotropy:E,anisotropyMap:we,clearcoat:K,clearcoatMap:Ie,clearcoatNormalMap:st,clearcoatRoughnessMap:_e,dispersion:ae,iridescence:de,iridescenceMap:Oe,iridescenceThicknessMap:Ye,sheen:le,sheenColorMap:Be,sheenRoughnessMap:be,specularMap:$e,specularColorMap:qe,specularIntensityMap:ct,transmission:ze,transmissionMap:G,thicknessMap:Ee,gradientMap:se,opaque:M.transparent===!1&&M.blending===ki&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ce,alphaHash:ve,combine:M.combine,mapUv:Pe&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:Ne&&x(M.lightMap.channel),bumpMapUv:fe&&x(M.bumpMap.channel),normalMapUv:Se&&x(M.normalMap.channel),displacementMapUv:me&&x(M.displacementMap.channel),emissiveMapUv:ke&&x(M.emissiveMap.channel),metalnessMapUv:Re&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:we&&x(M.anisotropyMap.channel),clearcoatMapUv:Ie&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(M.sheenRoughnessMap.channel),specularMapUv:$e&&x(M.specularMap.channel),specularColorMapUv:qe&&x(M.specularColorMap.channel),specularIntensityMapUv:ct&&x(M.specularIntensityMap.channel),transmissionMapUv:G&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Pe||ce),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Yt,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Je&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&M.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let S=g[M.type],L;if(S){let z=ei[S];L=Ki.clone(z.uniforms)}else L=M.uniforms;return L}function T(M,S){let L;for(let z=0,N=h.length;z<N;z++){let F=h[z];if(F.cacheKey===S){L=F,++L.usedTimes;break}}return L===void 0&&(L=new u_(i,S,M,r),h.push(L)),L}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:C}}function p_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||m_),n.length>1&&n.sort(f||sd),s.length>1&&s.sort(f||sd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function g_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rd,i.set(n,[o])):s>=r.length?(o=new rd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ye};break;case"SpotLight":t={position:new U,direction:new U,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y_=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M_(i){let e=new x_,t=__(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new et,o=new et;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,T=0,b=0,A=0;c.sort(v_);for(let M=0,S=c.length;M<S;M++){let L=c[M],z=L.color,N=L.intensity,F=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*N,u+=z.g*N,f+=z.b*N;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],N);A++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,w=t.get(L);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,n.directionalShadow[d]=w,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=B,d++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(z).multiplyScalar(N),B.distance=F,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[x]=B;let H=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,H.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=H.matrix,L.castShadow){let w=t.get(L);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,n.spotShadow[x]=w,n.spotShadowMap[x]=O,y++}x++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(z).multiplyScalar(N),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=B,m++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let H=L.shadow,w=t.get(L);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,w.shadowCameraNear=H.camera.near,w.shadowCameraFar=H.camera.far,n.pointShadow[g]=w,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=B,g++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(N),B.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=A,n.version=y_++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function od(i){let e=new M_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function S_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new od(i),e.set(s,[a])):r>=o.length?(a=new od(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fh=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`;function E_(i,e,t){let n=new no,s=new ue,r=new ue,o=new dt,a=new fh({depthPacking:gm}),l=new dh,c={},h=t.maxTextureSize,u={[ni]:un,[un]:ni,[Yt]:Yt},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:b_,fragmentShader:w_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let p=this.type;this.render=function(b,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ti),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=p!==gi&&this.type===gi,F=p===gi&&this.type!==gi;for(let O=0,B=b.length;O<B;O++){let H=b[O],w=H.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);let k=w.getFrameExtents();if(s.multiply(k),r.copy(w.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,w.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,w.mapSize.y=r.y)),w.map===null||N===!0||F===!0){let J=this.type!==gi?{minFilter:fn,magFilter:fn}:{};w.map!==null&&w.map.dispose(),w.map=new on(s.x,s.y,J),w.map.texture.name=H.name+".shadowMap",w.camera.updateProjectionMatrix()}i.setRenderTarget(w.map),i.clear();let V=w.getViewportCount();for(let J=0;J<V;J++){let re=w.getViewport(J);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),z.viewport(o),w.updateMatrices(H,J),n=w.getFrustum(),y(A,C,w.camera,H,this.type)}w.isPointLightShadow!==!0&&this.type===gi&&v(w,C),w.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,L)};function v(b,A){let C=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new on(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,C,d,x,null)}function _(b,A,C,M){let S=null,L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=S.uuid,N=A.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let O=F[N];O===void 0&&(O=S.clone(),F[N]=O,A.addEventListener("dispose",T)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,M===gi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=C}return S}function y(b,A,C,M,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let N=e.update(b),F=b.material;if(Array.isArray(F)){let O=N.groups;for(let B=0,H=O.length;B<H;B++){let w=O[B],k=F[w.materialIndex];if(k&&k.visible){let V=_(b,k,M,S);b.onBeforeShadow(i,b,A,C,N,V,w),i.renderBufferDirect(C,null,N,V,b,w),b.onAfterShadow(i,b,A,C,N,V,w)}}}else if(F.visible){let O=_(b,F,M,S);b.onBeforeShadow(i,b,A,C,N,O,null),i.renderBufferDirect(C,null,N,O,b,null),b.onAfterShadow(i,b,A,C,N,O,null)}}let z=b.children;for(let N=0,F=z.length;N<F;N++)y(z[N],A,C,M,S)}function T(b){b.target.removeEventListener("dispose",T);for(let C in c){let M=c[C],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var T_={[yc]:vc,[Mc]:wc,[Sc]:Ec,[js]:bc,[vc]:yc,[wc]:Mc,[Ec]:Sc,[bc]:js};function A_(i,e){function t(){let G=!1,Ee=new dt,se=null,ce=new dt(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!G&&(i.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,ve,Je,gt,Mt){Mt===!0&&(Ce*=gt,ve*=gt,Je*=gt),Ee.set(Ce,ve,Je,gt),ce.equals(Ee)===!1&&(i.clearColor(Ce,ve,Je,gt),ce.copy(Ee))},reset:function(){G=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let G=!1,Ee=!1,se=null,ce=null,Ce=null;return{setReversed:function(ve){if(Ee!==ve){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let gt=Ce;Ce=null,this.setClear(gt)}Ee=ve},getReversed:function(){return Ee},setTest:function(ve){ve?j(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!G&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(Ee&&(ve=T_[ve]),ce!==ve){switch(ve){case yc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ve}},setLocked:function(ve){G=ve},setClear:function(ve){Ce!==ve&&(Ee&&(ve=1-ve),i.clearDepth(ve),Ce=ve)},reset:function(){G=!1,se=null,ce=null,Ce=null,Ee=!1}}}function s(){let G=!1,Ee=null,se=null,ce=null,Ce=null,ve=null,Je=null,gt=null,Mt=null;return{setTest:function(ut){G||(ut?j(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(ut){Ee!==ut&&!G&&(i.stencilMask(ut),Ee=ut)},setFunc:function(ut,En,li){(se!==ut||ce!==En||Ce!==li)&&(i.stencilFunc(ut,En,li),se=ut,ce=En,Ce=li)},setOp:function(ut,En,li){(ve!==ut||Je!==En||gt!==li)&&(i.stencilOp(ut,En,li),ve=ut,Je=En,gt=li)},setLocked:function(ut){G=ut},setClear:function(ut){Mt!==ut&&(i.clearStencil(ut),Mt=ut)},reset:function(){G=!1,Ee=null,se=null,ce=null,Ce=null,ve=null,Je=null,gt=null,Mt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,T=null,b=null,A=new ye(0,0,0),C=0,M=!1,S=null,L=null,z=null,N=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(w)[1]),B=H>=1):w.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),B=H>=2);let k=null,V={},J=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ie=new dt().fromArray(J),W=new dt().fromArray(re);function ee(G,Ee,se,ce){let Ce=new Uint8Array(4),ve=i.createTexture();i.bindTexture(G,ve),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<se;Je++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ve}let ne={};ne[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(js),fe(!1),Se(cf),j(i.CULL_FACE),D(ti);function j(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function xe(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Z(G,Ee){return u[G]!==Ee?(i.bindFramebuffer(G,Ee),u[G]=Ee,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function pe(G,Ee){let se=d,ce=!1;if(G){se=f.get(Ee),se===void 0&&(se=[],f.set(Ee,se));let Ce=G.textures;if(se.length!==Ce.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Je=Ce.length;ve<Je;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=Ce.length,ce=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ce=!0);ce&&i.drawBuffers(se)}function Pe(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let $={[hs]:i.FUNC_ADD,[Yp]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};$[Kp]=i.MIN,$[$p]=i.MAX;let he={[Jp]:i.ZERO,[jp]:i.ONE,[Qp]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[rm]:i.SRC_ALPHA_SATURATE,[im]:i.DST_COLOR,[tm]:i.DST_ALPHA,[em]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[sm]:i.ONE_MINUS_DST_COLOR,[nm]:i.ONE_MINUS_DST_ALPHA,[om]:i.CONSTANT_COLOR,[am]:i.ONE_MINUS_CONSTANT_COLOR,[lm]:i.CONSTANT_ALPHA,[cm]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,Ee,se,ce,Ce,ve,Je,gt,Mt,ut){if(G===ti){x===!0&&(xe(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),G!==qp){if(G!==m||ut!==M){if((p!==hs||y!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,y=hs),ut)switch(G){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,T=null,b=null,A.set(0,0,0),C=0,m=G,M=ut}return}Ce=Ce||Ee,ve=ve||se,Je=Je||ce,(Ee!==p||Ce!==y)&&(i.blendEquationSeparate($[Ee],$[Ce]),p=Ee,y=Ce),(se!==v||ce!==_||ve!==T||Je!==b)&&(i.blendFuncSeparate(he[se],he[ce],he[ve],he[Je]),v=se,_=ce,T=ve,b=Je),(gt.equals(A)===!1||Mt!==C)&&(i.blendColor(gt.r,gt.g,gt.b,Mt),A.copy(gt),C=Mt),m=G,M=!1}function Ne(G,Ee){G.side===Yt?xe(i.CULL_FACE):j(i.CULL_FACE);let se=G.side===un;Ee&&(se=!se),fe(se),G.blending===ki&&G.transparent===!1?D(ti):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ce=G.stencilWrite;a.setTest(ce),ce&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ke(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(G){S!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),S=G)}function Se(G){G!==Wp?(j(i.CULL_FACE),G!==L&&(G===cf?i.cullFace(i.BACK):G===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),L=G}function me(G){G!==z&&(B&&i.lineWidth(G),z=G)}function ke(G,Ee,se){G?(j(i.POLYGON_OFFSET_FILL),(N!==Ee||F!==se)&&(i.polygonOffset(Ee,se),N=Ee,F=se)):xe(i.POLYGON_OFFSET_FILL)}function Re(G){G?j(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+O-1),k!==G&&(i.activeTexture(G),k=G)}function E(G,Ee,se){se===void 0&&(k===null?se=i.TEXTURE0+O-1:se=k);let ce=V[se];ce===void 0&&(ce={type:void 0,texture:void 0},V[se]=ce),(ce.type!==G||ce.texture!==Ee)&&(k!==se&&(i.activeTexture(se),k=se),i.bindTexture(G,Ee||ne[G]),ce.type=G,ce.texture=Ee)}function K(){let G=V[k];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(G){ie.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ie.copy(G))}function be(G){W.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function $e(G,Ee){let se=c.get(Ee);se===void 0&&(se=new WeakMap,c.set(Ee,se));let ce=se.get(G);ce===void 0&&(ce=i.getUniformBlockIndex(Ee,G.name),se.set(G,ce))}function qe(G,Ee){let ce=c.get(Ee).get(G);l.get(Ee)!==ce&&(i.uniformBlockBinding(Ee,ce,G.__bindingPointIndex),l.set(Ee,ce))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,V={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,T=null,b=null,A=new ye(0,0,0),C=0,M=!1,S=null,L=null,z=null,N=null,F=null,ie.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:xe,bindFramebuffer:Z,drawBuffers:pe,useProgram:Pe,setBlending:D,setMaterial:Ne,setFlipSided:fe,setCullFace:Se,setLineWidth:me,setPolygonOffset:ke,setScissorTest:Re,activeTexture:I,bindTexture:E,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:de,texImage2D:Oe,texImage3D:Ye,updateUBOMapping:$e,uniformBlockBinding:qe,texStorage2D:st,texStorage3D:_e,texSubImage2D:le,texSubImage3D:ze,compressedTexSubImage2D:we,compressedTexSubImage3D:Ie,scissor:Be,viewport:be,reset:ct}}function ad(i,e,t,n){let s=R_(n);switch(t){case Bd:return i*e;case kd:return i*e;case Hd:return i*e*2;case Xh:return i*e/s.components*s.byteLength;case qh:return i*e/s.components*s.byteLength;case Vd:return i*e*2/s.components*s.byteLength;case Yh:return i*e*2/s.components*s.byteLength;case zd:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Zh:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case Kc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gd:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R_(i){switch(i){case Si:case Ud:return{byteLength:1,components:1};case eo:case Fd:case Dn:return{byteLength:2,components:1};case Gh:case Wh:return{byteLength:2,components:4};case ds:case Vh:case Jn:return{byteLength:4,components:1};case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function C_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):to("canvas")}function x(I,E,K){let ae=1,de=Re(I);if((de.width>K||de.height>K)&&(ae=K/Math.max(de.width,de.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(ae*de.width),ze=Math.floor(ae*de.height);u===void 0&&(u=g(le,ze));let we=E?g(le,ze):u;return we.width=le,we.height=ze,we.getContext("2d").drawImage(I,0,0,le,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+le+"x"+ze+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,K,ae,de=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le=E;if(E===i.RED&&(K===i.FLOAT&&(le=i.R32F),K===i.HALF_FLOAT&&(le=i.R16F),K===i.UNSIGNED_BYTE&&(le=i.R8)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.R8UI),K===i.UNSIGNED_SHORT&&(le=i.R16UI),K===i.UNSIGNED_INT&&(le=i.R32UI),K===i.BYTE&&(le=i.R8I),K===i.SHORT&&(le=i.R16I),K===i.INT&&(le=i.R32I)),E===i.RG&&(K===i.FLOAT&&(le=i.RG32F),K===i.HALF_FLOAT&&(le=i.RG16F),K===i.UNSIGNED_BYTE&&(le=i.RG8)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RG8UI),K===i.UNSIGNED_SHORT&&(le=i.RG16UI),K===i.UNSIGNED_INT&&(le=i.RG32UI),K===i.BYTE&&(le=i.RG8I),K===i.SHORT&&(le=i.RG16I),K===i.INT&&(le=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGB8UI),K===i.UNSIGNED_SHORT&&(le=i.RGB16UI),K===i.UNSIGNED_INT&&(le=i.RGB32UI),K===i.BYTE&&(le=i.RGB8I),K===i.SHORT&&(le=i.RGB16I),K===i.INT&&(le=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),K===i.UNSIGNED_INT&&(le=i.RGBA32UI),K===i.BYTE&&(le=i.RGBA8I),K===i.SHORT&&(le=i.RGBA16I),K===i.INT&&(le=i.RGBA32I)),E===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),E===i.RGBA){let ze=de?nl:at.getTransfer(ae);K===i.FLOAT&&(le=i.RGBA32F),K===i.HALF_FLOAT&&(le=i.RGBA16F),K===i.UNSIGNED_BYTE&&(le=ze===vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(I,E){let K;return I?E===null||E===ds||E===tr?K=i.DEPTH24_STENCIL8:E===Jn?K=i.DEPTH32F_STENCIL8:E===eo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===tr?K=i.DEPTH_COMPONENT24:E===Jn?K=i.DEPTH_COMPONENT32F:E===eo&&(K=i.DEPTH_COMPONENT16),K}function T(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function b(I){let E=I.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&h.delete(E)}function A(I){let E=I.target;E.removeEventListener("dispose",A),S(E)}function C(I){let E=n.get(I);if(E.__webglInit===void 0)return;let K=I.source,ae=f.get(K);if(ae){let de=ae[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(I),Object.keys(ae).length===0&&f.delete(K)}n.remove(I)}function M(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let K=I.source,ae=f.get(K);delete ae[E.__cacheKey],o.memory.textures--}function S(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let de=0;de<E.__webglFramebuffer[ae].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[ae][de]);else i.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ae]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let K=I.textures;for(let ae=0,de=K.length;ae<de;ae++){let le=n.get(K[ae]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(K[ae])}n.remove(I)}let L=0;function z(){L=0}function N(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function F(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function O(I,E){let K=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(K,I,E);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function B(I,E){let K=n.get(I);if(I.version>0&&K.__version!==I.version){W(K,I,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function H(I,E){let K=n.get(I);if(I.version>0&&K.__version!==I.version){W(K,I,E);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function w(I,E){let K=n.get(I);if(I.version>0&&K.__version!==I.version){ee(K,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let k={[Mi]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},V={[fn]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[qr]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},J={[_m]:i.NEVER,[wm]:i.ALWAYS,[ym]:i.LESS,[qd]:i.LEQUAL,[vm]:i.EQUAL,[bm]:i.GEQUAL,[Mm]:i.GREATER,[Sm]:i.NOTEQUAL};function re(I,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===qr||E.magFilter===qs||E.magFilter===zn||E.minFilter===Mn||E.minFilter===qr||E.minFilter===qs||E.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,k[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==qs&&E.minFilter!==zn||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(I,E){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",b));let ae=E.source,de=f.get(ae);de===void 0&&(de={},f.set(ae,de));let le=F(E);if(le!==I.__cacheKey){de[le]===void 0&&(de[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),de[le].usedTimes++;let ze=de[I.__cacheKey];ze!==void 0&&(de[I.__cacheKey].usedTimes--,ze.usedTimes===0&&M(E)),I.__cacheKey=le,I.__webglTexture=de[le].texture}return K}function W(I,E,K){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let de=ie(I,E),le=E.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+K);let ze=n.get(le);if(le.version!==ze.__version||de===!0){t.activeTexture(i.TEXTURE0+K);let we=at.getPrimaries(at.workingColorSpace),Ie=E.colorSpace===Oi?null:at.getPrimaries(E.colorSpace),st=E.colorSpace===Oi||we===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _e=x(E.image,!1,s.maxTextureSize);_e=ke(E,_e);let Oe=r.convert(E.format,E.colorSpace),Ye=r.convert(E.type),Be=_(E.internalFormat,Oe,Ye,E.colorSpace,E.isVideoTexture);re(ae,E);let be,$e=E.mipmaps,qe=E.isVideoTexture!==!0,ct=ze.__version===void 0||de===!0,G=le.dataReady,Ee=T(E,_e);if(E.isDepthTexture)Be=y(E.format===nr,E.type),ct&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Be,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Be,_e.width,_e.height,0,Oe,Ye,null));else if(E.isDataTexture)if($e.length>0){qe&&ct&&t.texStorage2D(i.TEXTURE_2D,Ee,Be,$e[0].width,$e[0].height);for(let se=0,ce=$e.length;se<ce;se++)be=$e[se],qe?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Oe,Ye,be.data):t.texImage2D(i.TEXTURE_2D,se,Be,be.width,be.height,0,Oe,Ye,be.data);E.generateMipmaps=!1}else qe?(ct&&t.texStorage2D(i.TEXTURE_2D,Ee,Be,_e.width,_e.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,Oe,Ye,_e.data)):t.texImage2D(i.TEXTURE_2D,0,Be,_e.width,_e.height,0,Oe,Ye,_e.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qe&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Be,$e[0].width,$e[0].height,_e.depth);for(let se=0,ce=$e.length;se<ce;se++)if(be=$e[se],E.format!==kn)if(Oe!==null)if(qe){if(G)if(E.layerUpdates.size>0){let Ce=ad(be.width,be.height,E.format,E.type);for(let ve of E.layerUpdates){let Je=be.data.subarray(ve*Ce/be.data.BYTES_PER_ELEMENT,(ve+1)*Ce/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,be.width,be.height,1,Oe,Je)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,be.width,be.height,_e.depth,Oe,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Be,be.width,be.height,_e.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,be.width,be.height,_e.depth,Oe,Ye,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Be,be.width,be.height,_e.depth,0,Oe,Ye,be.data)}else{qe&&ct&&t.texStorage2D(i.TEXTURE_2D,Ee,Be,$e[0].width,$e[0].height);for(let se=0,ce=$e.length;se<ce;se++)be=$e[se],E.format!==kn?Oe!==null?qe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Oe,be.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Be,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Oe,Ye,be.data):t.texImage2D(i.TEXTURE_2D,se,Be,be.width,be.height,0,Oe,Ye,be.data)}else if(E.isDataArrayTexture)if(qe){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Be,_e.width,_e.height,_e.depth),G)if(E.layerUpdates.size>0){let se=ad(_e.width,_e.height,E.format,E.type);for(let ce of E.layerUpdates){let Ce=_e.data.subarray(ce*se/_e.data.BYTES_PER_ELEMENT,(ce+1)*se/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Oe,Ye,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Oe,Ye,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,_e.width,_e.height,_e.depth,0,Oe,Ye,_e.data);else if(E.isData3DTexture)qe?(ct&&t.texStorage3D(i.TEXTURE_3D,Ee,Be,_e.width,_e.height,_e.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Oe,Ye,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Be,_e.width,_e.height,_e.depth,0,Oe,Ye,_e.data);else if(E.isFramebufferTexture){if(ct)if(qe)t.texStorage2D(i.TEXTURE_2D,Ee,Be,_e.width,_e.height);else{let se=_e.width,ce=_e.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Be,se,ce,0,Oe,Ye,null),se>>=1,ce>>=1}}else if($e.length>0){if(qe&&ct){let se=Re($e[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Be,se.width,se.height)}for(let se=0,ce=$e.length;se<ce;se++)be=$e[se],qe?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe,Ye,be):t.texImage2D(i.TEXTURE_2D,se,Be,Oe,Ye,be);E.generateMipmaps=!1}else if(qe){if(ct){let se=Re(_e);t.texStorage2D(i.TEXTURE_2D,Ee,Be,se.width,se.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Ye,_e)}else t.texImage2D(i.TEXTURE_2D,0,Be,Oe,Ye,_e);m(E)&&p(ae),ze.__version=le.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ee(I,E,K){if(E.image.length!==6)return;let ae=ie(I,E),de=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let le=n.get(de);if(de.version!==le.__version||ae===!0){t.activeTexture(i.TEXTURE0+K);let ze=at.getPrimaries(at.workingColorSpace),we=E.colorSpace===Oi?null:at.getPrimaries(E.colorSpace),Ie=E.colorSpace===Oi||ze===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,_e=E.image[0]&&E.image[0].isDataTexture,Oe=[];for(let ce=0;ce<6;ce++)!st&&!_e?Oe[ce]=x(E.image[ce],!0,s.maxCubemapSize):Oe[ce]=_e?E.image[ce].image:E.image[ce],Oe[ce]=ke(E,Oe[ce]);let Ye=Oe[0],Be=r.convert(E.format,E.colorSpace),be=r.convert(E.type),$e=_(E.internalFormat,Be,be,E.colorSpace),qe=E.isVideoTexture!==!0,ct=le.__version===void 0||ae===!0,G=de.dataReady,Ee=T(E,Ye);re(i.TEXTURE_CUBE_MAP,E);let se;if(st){qe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$e,Ye.width,Ye.height);for(let ce=0;ce<6;ce++){se=Oe[ce].mipmaps;for(let Ce=0;Ce<se.length;Ce++){let ve=se[Ce];E.format!==kn?Be!==null?qe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,ve.width,ve.height,Be,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,$e,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,ve.width,ve.height,Be,be,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,$e,ve.width,ve.height,0,Be,be,ve.data)}}}else{if(se=E.mipmaps,qe&&ct){se.length>0&&Ee++;let ce=Re(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$e,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Oe[ce].width,Oe[ce].height,Be,be,Oe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Oe[ce].width,Oe[ce].height,0,Be,be,Oe[ce].data);for(let Ce=0;Ce<se.length;Ce++){let Je=se[Ce].image[ce].image;qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Je.width,Je.height,Be,be,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,$e,Je.width,Je.height,0,Be,be,Je.data)}}else{qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Be,be,Oe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Be,be,Oe[ce]);for(let Ce=0;Ce<se.length;Ce++){let ve=se[Ce];qe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Be,be,ve.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,$e,Be,be,ve.image[ce])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),le.__version=de.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ne(I,E,K,ae,de,le){let ze=r.convert(K.format,K.colorSpace),we=r.convert(K.type),Ie=_(K.internalFormat,ze,we,K.colorSpace),st=n.get(E),_e=n.get(K);if(_e.__renderTarget=E,!st.__hasExternalTextures){let Oe=Math.max(1,E.width>>le),Ye=Math.max(1,E.height>>le);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,le,Ie,Oe,Ye,E.depth,0,ze,we,null):t.texImage2D(de,le,Ie,Oe,Ye,0,ze,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,de,_e.__webglTexture,0,fe(E)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,de,_e.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(I,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ae=E.depthTexture,de=ae&&ae.isDepthTexture?ae.type:null,le=y(E.stencilBuffer,de),ze=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=fe(E);Se(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,le,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,I)}else{let ae=E.textures;for(let de=0;de<ae.length;de++){let le=ae[de],ze=r.convert(le.format,le.colorSpace),we=r.convert(le.type),Ie=_(le.internalFormat,ze,we,le.colorSpace),st=fe(E);K&&Se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Ie,E.width,E.height):Se(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(E.depthTexture);ae.__renderTarget=E,(!ae.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let de=ae.__webglTexture,le=fe(E);if(E.depthTexture.format===Ks)Se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(E.depthTexture.format===nr)Se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Z(I){let E=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",de)};ae.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=ae}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");xe(E.__webglFramebuffer,I)}else if(K){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),j(E.__webglDepthbuffer[ae],I,!1);else{let de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),j(E.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(I,E,K){let ae=n.get(I);E!==void 0&&ne(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Z(I)}function Pe(I){let E=I.texture,K=n.get(I),ae=n.get(E);I.addEventListener("dispose",A);let de=I.textures,le=I.isWebGLCubeRenderTarget===!0,ze=de.length>1;if(ze||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,o.memory.textures++),le){K.__webglFramebuffer=[];for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[we]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)K.__webglFramebuffer[we][Ie]=i.createFramebuffer()}else K.__webglFramebuffer[we]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let we=0;we<E.mipmaps.length;we++)K.__webglFramebuffer[we]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ze)for(let we=0,Ie=de.length;we<Ie;we++){let st=n.get(de[we]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Se(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let we=0;we<de.length;we++){let Ie=de[we];K.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[we]);let st=r.convert(Ie.format,Ie.colorSpace),_e=r.convert(Ie.type),Oe=_(Ie.internalFormat,st,_e,Ie.colorSpace,I.isXRRenderTarget===!0),Ye=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Oe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,K.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),j(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ne(K.__webglFramebuffer[we][Ie],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ie);else ne(K.__webglFramebuffer[we],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let we=0,Ie=de.length;we<Ie;we++){let st=de[we],_e=n.get(st);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),re(i.TEXTURE_2D,st),ne(K.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),m(st)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ae.__webglTexture),re(we,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ne(K.__webglFramebuffer[Ie],I,E,i.COLOR_ATTACHMENT0,we,Ie);else ne(K.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,we,0);m(E)&&p(we),t.unbindTexture()}I.depthBuffer&&Z(I)}function $(I){let E=I.textures;for(let K=0,ae=E.length;K<ae;K++){let de=E[K];if(m(de)){let le=v(I),ze=n.get(de).__webglTexture;t.bindTexture(le,ze),p(le),t.unbindTexture()}}}let he=[],D=[];function Ne(I){if(I.samples>0){if(Se(I)===!1){let E=I.textures,K=I.width,ae=I.height,de=i.COLOR_BUFFER_BIT,le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(I),we=E.length>1;if(we)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);let st=n.get(E[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,K,ae,0,0,K,ae,de,i.NEAREST),l===!0&&(he.length=0,D.length=0,he.push(i.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(le),D.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);let st=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function Se(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function ke(I,E){let K=I.colorSpace,ae=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==dn&&K!==Oi&&(at.getTransfer(K)===vt?(ae!==kn||de!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=w,this.rebindTextures=pe,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Se}function P_(i,e){function t(n,s=Oi){let r,o=at.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.BYTE;if(n===Fd)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===zd)return i.RGB;if(n===kn)return i.RGBA;if(n===kd)return i.LUMINANCE;if(n===Hd)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Xh)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===Vd)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===Zh)return i.RGBA_INTEGER;if(n===ha||n===ua||n===fa||n===da)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===Kc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gd||n===Jc||n===jc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ph=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:L_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new mh,m=t.getContextAttributes(),p=null,v=null,_=[],y=[],T=new ue,b=null,A=new Jt;A.viewport=new dt;let C=new Jt;C.viewport=new dt;let M=[A,C],S=new ph,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=_[W];return ee===void 0&&(ee=new Kr,_[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=_[W];return ee===void 0&&(ee=new Kr,_[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=_[W];return ee===void 0&&(ee=new Kr,_[W]=ee),ee.getHandSpace()};function N(W){let ee=y.indexOf(W.inputSource);if(ee===-1)return;let ne=_[ee];ne!==void 0&&(ne.update(W.inputSource,W.frame,c||o),ne.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let W=0;W<_.length;W++){let ee=y[W];ee!==null&&(y[W]=null,_[W].disconnect(ee))}L=null,z=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new on(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ne=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?nr:Ks,ne=m.stencil?tr:ds);let xe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new on(f.textureWidth,f.textureHeight,{format:kn,type:Si,depthTexture:new wa(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(W){for(let ee=0;ee<W.removed.length;ee++){let ne=W.removed[ee],j=y.indexOf(ne);j>=0&&(y[j]=null,_[j].disconnect(ne))}for(let ee=0;ee<W.added.length;ee++){let ne=W.added[ee],j=y.indexOf(ne);if(j===-1){for(let Z=0;Z<_.length;Z++)if(Z>=y.length){y.push(ne),j=Z;break}else if(y[Z]===null){y[Z]=ne,j=Z;break}if(j===-1)break}let xe=_[j];xe&&xe.connect(ne)}}let B=new U,H=new U;function w(W,ee,ne){B.setFromMatrixPosition(ee.matrixWorld),H.setFromMatrixPosition(ne.matrixWorld);let j=B.distanceTo(H),xe=ee.projectionMatrix.elements,Z=ne.projectionMatrix.elements,pe=xe[14]/(xe[10]-1),Pe=xe[14]/(xe[10]+1),$=(xe[9]+1)/xe[5],he=(xe[9]-1)/xe[5],D=(xe[8]-1)/xe[0],Ne=(Z[8]+1)/Z[0],fe=pe*D,Se=pe*Ne,me=j/(-D+Ne),ke=me*-D;if(ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ke),W.translateZ(me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Re=pe+me,I=Pe+me,E=fe-ke,K=Se+(j-ke),ae=$*Pe/I*Re,de=he*Pe/I*Re;W.projectionMatrix.makePerspective(E,K,ae,de,Re,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function k(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ee=W.near,ne=W.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),S.near=C.near=A.near=ee,S.far=C.far=A.far=ne,(L!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,z=S.far),A.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;let j=W.parent,xe=S.cameras;k(S,j);for(let Z=0;Z<xe.length;Z++)k(xe[Z],j);xe.length===2?w(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),V(W,S,j)};function V(W,ee,ne){ne===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(ne.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=rr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let J=null;function re(W,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let j=!1;ne.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let Z=0;Z<ne.length;Z++){let pe=ne[Z],Pe=null;if(d!==null)Pe=d.getViewport(pe);else{let he=u.getViewSubImage(f,pe);Pe=he.viewport,Z===0&&(e.setRenderTargetTextures(v,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(v))}let $=M[Z];$===void 0&&($=new Jt,$.layers.enable(Z),$.viewport=new dt,M[Z]=$),$.matrix.fromArray(pe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(pe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Z===0&&(S.matrix.copy($.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push($)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){let Z=u.getDepthInformation(ne[0]);Z&&Z.isValid&&Z.texture&&x.init(e,Z,s.renderState)}}for(let ne=0;ne<_.length;ne++){let j=y[ne],xe=_[ne];j!==null&&xe!==void 0&&xe.update(j,ee,c||o)}J&&J(W,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ie=new $d;ie.setAnimationLoop(re),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},ls=new ii,N_=new et;function U_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(v,T);let b=e.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=y.length;b<A;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,S=C.length;M<S;M++){let L=C[M];if(d(L,b,M,T)===!0){let z=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],F=0;for(let O=0;O<N.length;O++){let B=N[O],H=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,z+F,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,F),F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,T){let b=v.value,A=_+"_"+y;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{let C=T[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){let _=v.uniforms,y=0,T=16;for(let A=0,C=_.length;A<C;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,L=M.length;S<L;S++){let z=M[S],N=Array.isArray(z.value)?z.value:[z.value];for(let F=0,O=N.length;F<O;F++){let B=N[F],H=x(B),w=y%T,k=w%H.boundary,V=w+k;y+=k,V!==0&&T-V<H.storage&&(y+=T-V),z.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=H.storage}}}let b=y%T;return b>0&&(y+=T-b),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(e={}){let{canvas:t=Hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,T=!1,b=0,A=0,C=null,M=-1,S=null,L=new dt,z=new dt,N=null,F=new ye(0),O=0,B=t.width,H=t.height,w=1,k=null,V=null,J=new dt(0,0,B,H),re=new dt(0,0,B,H),ie=!1,W=new no,ee=!1,ne=!1,j=new et,xe=new et,Z=new U,pe=new dt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function he(){return C===null?w:1}let D=n;function Ne(P,q){return t.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uh}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let q="webgl2";if(D=Ne(q,P),D===null)throw Ne(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let fe,Se,me,ke,Re,I,E,K,ae,de,le,ze,we,Ie,st,_e,Oe,Ye,Be,be,$e,qe,ct,G;function Ee(){fe=new jx(D),fe.init(),qe=new P_(D,fe),Se=new qx(D,fe,e,qe),me=new A_(D,fe),Se.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),ke=new t1(D),Re=new p_,I=new C_(D,fe,me,Re,Se,qe,ke),E=new Zx(y),K=new Jx(y),ae=new l0(D),ct=new Wx(D,ae),de=new Qx(D,ae,ke,ct),le=new i1(D,de,ae,ke),Be=new n1(D,Se,I),_e=new Yx(Re),ze=new d_(y,E,K,fe,Se,ct,_e),we=new U_(y,Re),Ie=new g_,st=new S_(fe),Ye=new Gx(y,E,K,me,le,d,l),Oe=new E_(y,le,Se),G=new F_(D,ke,Se,me),be=new Xx(D,fe,ke),$e=new e1(D,fe,ke),ke.programs=ze.programs,y.capabilities=Se,y.extensions=fe,y.properties=Re,y.renderLists=Ie,y.shadowMap=Oe,y.state=me,y.info=ke}Ee();let se=new gh(y,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=fe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=fe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(P){P!==void 0&&(w=P,this.setSize(B,H,!1))},this.getSize=function(P){return P.set(B,H)},this.setSize=function(P,q,Q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,H=q,t.width=Math.floor(P*w),t.height=Math.floor(q*w),Q===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(B*w,H*w).floor()},this.setDrawingBufferSize=function(P,q,Q){B=P,H=q,w=Q,t.width=Math.floor(P*Q),t.height=Math.floor(q*Q),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,q,Q,te){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,q,Q,te),me.viewport(L.copy(J).multiplyScalar(w).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,q,Q,te){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,q,Q,te),me.scissor(z.copy(re).multiplyScalar(w).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){me.setScissorTest(ie=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(P=!0,q=!0,Q=!0){let te=0;if(P){let Y=!1;if(C!==null){let Me=C.texture.format;Y=Me===Zh||Me===Yh||Me===qh}if(Y){let Me=C.texture.type,Ue=Me===Si||Me===ds||Me===eo||Me===tr||Me===Gh||Me===Wh,He=Ye.getClearColor(),Ve=Ye.getClearAlpha(),tt=He.r,it=He.g,Ge=He.b;Ue?(g[0]=tt,g[1]=it,g[2]=Ge,g[3]=Ve,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=tt,x[1]=it,x[2]=Ge,x[3]=Ve,D.clearBufferiv(D.COLOR,0,x))}else te|=D.COLOR_BUFFER_BIT}q&&(te|=D.DEPTH_BUFFER_BIT),Q&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ie.dispose(),st.dispose(),Re.dispose(),E.dispose(),K.dispose(),le.dispose(),ct.dispose(),G.dispose(),ze.dispose(),se.dispose(),se.removeEventListener("sessionstart",ef),se.removeEventListener("sessionend",tf),ns.stop()};function ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=ke.autoReset,q=Oe.enabled,Q=Oe.autoUpdate,te=Oe.needsUpdate,Y=Oe.type;Ee(),ke.autoReset=P,Oe.enabled=q,Oe.autoUpdate=Q,Oe.needsUpdate=te,Oe.type=Y}function ve(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Je(P){let q=P.target;q.removeEventListener("dispose",Je),gt(q)}function gt(P){Mt(P),Re.remove(P)}function Mt(P){let q=Re.get(P).programs;q!==void 0&&(q.forEach(function(Q){ze.releaseProgram(Q)}),P.isShaderMaterial&&ze.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,Q,te,Y,Me){q===null&&(q=Pe);let Ue=Y.isMesh&&Y.matrixWorld.determinant()<0,He=Hp(P,q,Q,te,Y);me.setMaterial(te,Ue);let Ve=Q.index,tt=1;if(te.wireframe===!0){if(Ve=de.getWireframeAttribute(Q),Ve===void 0)return;tt=2}let it=Q.drawRange,Ge=Q.attributes.position,pt=it.start*tt,Et=(it.start+it.count)*tt;Me!==null&&(pt=Math.max(pt,Me.start*tt),Et=Math.min(Et,(Me.start+Me.count)*tt)),Ve!==null?(pt=Math.max(pt,0),Et=Math.min(Et,Ve.count)):Ge!=null&&(pt=Math.max(pt,0),Et=Math.min(Et,Ge.count));let Pt=Et-pt;if(Pt<0||Pt===1/0)return;ct.setup(Y,te,He,Q,Ve);let vn,_t=be;if(Ve!==null&&(vn=ae.get(Ve),_t=$e,_t.setIndex(vn)),Y.isMesh)te.wireframe===!0?(me.setLineWidth(te.wireframeLinewidth*he()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(Y.isLine){let Xe=te.linewidth;Xe===void 0&&(Xe=1),me.setLineWidth(Xe*he()),Y.isLineSegments?_t.setMode(D.LINES):Y.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else Y.isPoints?_t.setMode(D.POINTS):Y.isSprite&&_t.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xe=Y._multiDrawStarts,ci=Y._multiDrawCounts,yt=Y._multiDrawCount,qn=Ve?ae.get(Ve).bytesPerElement:1,As=Re.get(te).currentProgram.getUniforms();for(let Tn=0;Tn<yt;Tn++)As.setValue(D,"_gl_DrawID",Tn),_t.render(Xe[Tn]/qn,ci[Tn])}else if(Y.isInstancedMesh)_t.renderInstances(pt,Pt,Y.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ci=Math.min(Q.instanceCount,Xe);_t.renderInstances(pt,Pt,ci)}else _t.render(pt,Pt)};function ut(P,q,Q){P.transparent===!0&&P.side===Yt&&P.forceSinglePass===!1?(P.side=un,P.needsUpdate=!0,Po(P,q,Q),P.side=ni,P.needsUpdate=!0,Po(P,q,Q),P.side=Yt):Po(P,q,Q)}this.compile=function(P,q,Q=null){Q===null&&(Q=P),p=st.get(Q),p.init(q),_.push(p),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==Q&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let te=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ue=0;Ue<Me.length;Ue++){let He=Me[Ue];ut(He,Q,Y),te.add(He)}else ut(Me,Q,Y),te.add(Me)}),_.pop(),p=null,te},this.compileAsync=function(P,q,Q=null){let te=this.compile(P,q,Q);return new Promise(Y=>{function Me(){if(te.forEach(function(Ue){Re.get(Ue).currentProgram.isReady()&&te.delete(Ue)}),te.size===0){Y(P);return}setTimeout(Me,10)}fe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let En=null;function li(P){En&&En(P)}function ef(){ns.stop()}function tf(){ns.start()}let ns=new $d;ns.setAnimationLoop(li),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(P){En=P,se.setAnimationLoop(P),P===null?ns.stop():ns.start()},se.addEventListener("sessionstart",ef),se.addEventListener("sessionend",tf),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(q),q=se.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,q,C),p=st.get(P,_.length),p.init(q),_.push(p),xe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W.setFromProjectionMatrix(xe),ne=this.localClippingEnabled,ee=_e.init(this.clippingPlanes,ne),m=Ie.get(P,v.length),m.init(),v.push(m),se.enabled===!0&&se.isPresenting===!0){let Me=y.xr.getDepthSensingMesh();Me!==null&&Nl(Me,q,-1/0,y.sortObjects)}Nl(P,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(k,V),$=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$&&Ye.addToRenderList(m,P),this.info.render.frame++,ee===!0&&_e.beginShadows();let Q=p.state.shadowsArray;Oe.render(Q,P,q),ee===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Me=q.cameras;if(Y.length>0)for(let Ue=0,He=Me.length;Ue<He;Ue++){let Ve=Me[Ue];sf(te,Y,P,Ve)}$&&Ye.render(P);for(let Ue=0,He=Me.length;Ue<He;Ue++){let Ve=Me[Ue];nf(m,P,Ve,Ve.viewport)}}else Y.length>0&&sf(te,Y,P,q),$&&Ye.render(P),nf(m,P,q);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,q),ct.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],ee===!0&&_e.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Nl(P,q,Q,te){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){te&&pe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xe);let Ue=le.update(P),He=P.material;He.visible&&m.push(P,Ue,He,Q,pe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){let Ue=le.update(P),He=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),pe.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),pe.copy(Ue.boundingSphere.center)),pe.applyMatrix4(P.matrixWorld).applyMatrix4(xe)),Array.isArray(He)){let Ve=Ue.groups;for(let tt=0,it=Ve.length;tt<it;tt++){let Ge=Ve[tt],pt=He[Ge.materialIndex];pt&&pt.visible&&m.push(P,Ue,pt,Q,pe.z,Ge)}}else He.visible&&m.push(P,Ue,He,Q,pe.z,null)}}let Me=P.children;for(let Ue=0,He=Me.length;Ue<He;Ue++)Nl(Me[Ue],q,Q,te)}function nf(P,q,Q,te){let Y=P.opaque,Me=P.transmissive,Ue=P.transparent;p.setupLightsView(Q),ee===!0&&_e.setGlobalState(y.clippingPlanes,Q),te&&me.viewport(L.copy(te)),Y.length>0&&Co(Y,q,Q),Me.length>0&&Co(Me,q,Q),Ue.length>0&&Co(Ue,q,Q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function sf(P,q,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new on(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Dn:Si,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Me=p.state.transmissionRenderTarget[te.id],Ue=te.viewport||L;Me.setSize(Ue.z,Ue.w);let He=y.getRenderTarget();y.setRenderTarget(Me),y.getClearColor(F),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),$&&Ye.render(Q);let Ve=y.toneMapping;y.toneMapping=Hi;let tt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),ee===!0&&_e.setGlobalState(y.clippingPlanes,te),Co(P,Q,te),I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me),fe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ge=0,pt=q.length;Ge<pt;Ge++){let Et=q[Ge],Pt=Et.object,vn=Et.geometry,_t=Et.material,Xe=Et.group;if(_t.side===Yt&&Pt.layers.test(te.layers)){let ci=_t.side;_t.side=un,_t.needsUpdate=!0,rf(Pt,Q,te,vn,_t,Xe),_t.side=ci,_t.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me))}y.setRenderTarget(He),y.setClearColor(F,O),tt!==void 0&&(te.viewport=tt),y.toneMapping=Ve}function Co(P,q,Q){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Me=P.length;Y<Me;Y++){let Ue=P[Y],He=Ue.object,Ve=Ue.geometry,tt=te===null?Ue.material:te,it=Ue.group;He.layers.test(Q.layers)&&rf(He,q,Q,Ve,tt,it)}}function rf(P,q,Q,te,Y,Me){P.onBeforeRender(y,q,Q,te,Y,Me),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,q,Q,te,P,Me),Y.transparent===!0&&Y.side===Yt&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,te,Y,P,Me),Y.side=ni,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,te,Y,P,Me),Y.side=Yt):y.renderBufferDirect(Q,q,te,Y,P,Me),P.onAfterRender(y,q,Q,te,Y,Me)}function Po(P,q,Q){q.isScene!==!0&&(q=Pe);let te=Re.get(P),Y=p.state.lights,Me=p.state.shadowsArray,Ue=Y.state.version,He=ze.getParameters(P,Y.state,Me,q,Q),Ve=ze.getProgramCacheKey(He),tt=te.programs;te.environment=P.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(P.isMeshStandardMaterial?K:E).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,tt===void 0&&(P.addEventListener("dispose",Je),tt=new Map,te.programs=tt);let it=tt.get(Ve);if(it!==void 0){if(te.currentProgram===it&&te.lightsStateVersion===Ue)return af(P,He),it}else He.uniforms=ze.getUniforms(P),P.onBeforeCompile(He,y),it=ze.acquireProgram(He,Ve),tt.set(Ve,it),te.uniforms=He.uniforms;let Ge=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),af(P,He),te.needsLights=Gp(P),te.lightsStateVersion=Ue,te.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMap.value=Y.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotShadowMap.value=Y.state.spotShadowMap,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMap.value=Y.state.pointShadowMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=it,te.uniformsList=null,it}function of(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Js.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function af(P,q){let Q=Re.get(P);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function Hp(P,q,Q,te,Y){q.isScene!==!0&&(q=Pe),I.resetTextureUnits();let Me=q.fog,Ue=te.isMeshStandardMaterial?q.environment:null,He=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:dn,Ve=(te.isMeshStandardMaterial?K:E).get(te.envMap||Ue),tt=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,it=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ge=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color,Pt=Hi;te.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pt=y.toneMapping);let vn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_t=vn!==void 0?vn.length:0,Xe=Re.get(te),ci=p.state.lights;if(ee===!0&&(ne===!0||P!==S)){let On=P===S&&te.id===M;_e.setState(te,P,On)}let yt=!1;te.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==ci.state.version||Xe.outputColorSpace!==He||Y.isBatchedMesh&&Xe.batching===!1||!Y.isBatchedMesh&&Xe.batching===!0||Y.isBatchedMesh&&Xe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xe.instancing===!1||!Y.isInstancedMesh&&Xe.instancing===!0||Y.isSkinnedMesh&&Xe.skinning===!1||!Y.isSkinnedMesh&&Xe.skinning===!0||Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null||Xe.envMap!==Ve||te.fog===!0&&Xe.fog!==Me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==_e.numPlanes||Xe.numIntersection!==_e.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==it||Xe.morphTargets!==Ge||Xe.morphNormals!==pt||Xe.morphColors!==Et||Xe.toneMapping!==Pt||Xe.morphTargetsCount!==_t)&&(yt=!0):(yt=!0,Xe.__version=te.version);let qn=Xe.currentProgram;yt===!0&&(qn=Po(te,q,Y));let As=!1,Tn=!1,Ir=!1,It=qn.getUniforms(),Qn=Xe.uniforms;if(me.useProgram(qn.program)&&(As=!0,Tn=!0,Ir=!0),te.id!==M&&(M=te.id,Tn=!0),As||S!==P){me.buffers.depth.getReversed()?(j.copy(P.projectionMatrix),Gm(j),Wm(j),It.setValue(D,"projectionMatrix",j)):It.setValue(D,"projectionMatrix",P.projectionMatrix),It.setValue(D,"viewMatrix",P.matrixWorldInverse);let Ci=It.map.cameraPosition;Ci!==void 0&&Ci.setValue(D,Z.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&It.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&It.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Tn=!0,Ir=!0)}if(Y.isSkinnedMesh){It.setOptional(D,Y,"bindMatrix"),It.setOptional(D,Y,"bindMatrixInverse");let On=Y.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),It.setValue(D,"boneTexture",On.boneTexture,I))}Y.isBatchedMesh&&(It.setOptional(D,Y,"batchingTexture"),It.setValue(D,"batchingTexture",Y._matricesTexture,I),It.setOptional(D,Y,"batchingIdTexture"),It.setValue(D,"batchingIdTexture",Y._indirectTexture,I),It.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&It.setValue(D,"batchingColorTexture",Y._colorsTexture,I));let Lr=Q.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Be.update(Y,Q,qn),(Tn||Xe.receiveShadow!==Y.receiveShadow)&&(Xe.receiveShadow=Y.receiveShadow,It.setValue(D,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Qn.envMap.value=Ve,Qn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(Qn.envMapIntensity.value=q.environmentIntensity),Tn&&(It.setValue(D,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Vp(Qn,Ir),Me&&te.fog===!0&&we.refreshFogUniforms(Qn,Me),we.refreshMaterialUniforms(Qn,te,w,H,p.state.transmissionRenderTarget[P.id]),Js.upload(D,of(Xe),Qn,I)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Js.upload(D,of(Xe),Qn,I),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&It.setValue(D,"center",Y.center),It.setValue(D,"modelViewMatrix",Y.modelViewMatrix),It.setValue(D,"normalMatrix",Y.normalMatrix),It.setValue(D,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let On=te.uniformsGroups;for(let Ci=0,Pi=On.length;Ci<Pi;Ci++){let lf=On[Ci];G.update(lf,qn),G.bind(lf,qn)}}return qn}function Vp(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Gp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,q,Q){Re.get(P.texture).__webglTexture=q,Re.get(P.depthTexture).__webglTexture=Q;let te=Re.get(P);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=Q===void 0,te.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){let Q=Re.get(P);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,Q=0){C=P,b=q,A=Q;let te=!0,Y=null,Me=!1,Ue=!1;if(P){let Ve=Re.get(P);if(Ve.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(D.FRAMEBUFFER,null),te=!1;else if(Ve.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Ve.__hasExternalTextures)I.rebindTextures(P,Re.get(P.texture).__webglTexture,Re.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ge=P.depthTexture;if(Ve.__boundDepthTexture!==Ge){if(Ge!==null&&Re.has(Ge)&&(P.width!==Ge.image.width||P.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}let tt=P.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ue=!0);let it=Re.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[q])?Y=it[q][Q]:Y=it[q],Me=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?Y=Re.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?Y=it[Q]:Y=it,L.copy(P.viewport),z.copy(P.scissor),N=P.scissorTest}else L.copy(J).multiplyScalar(w).floor(),z.copy(re).multiplyScalar(w).floor(),N=ie;if(me.bindFramebuffer(D.FRAMEBUFFER,Y)&&te&&me.drawBuffers(P,Y),me.viewport(L),me.scissor(z),me.setScissorTest(N),Me){let Ve=Re.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,Q)}else if(Ue){let Ve=Re.get(P.texture),tt=q||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,Q||0,tt)}M=-1},this.readRenderTargetPixels=function(P,q,Q,te,Y,Me,Ue){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(He=He[Ue]),He){me.bindFramebuffer(D.FRAMEBUFFER,He);try{let Ve=P.texture,tt=Ve.format,it=Ve.type;if(!Se.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-te&&Q>=0&&Q<=P.height-Y&&D.readPixels(q,Q,te,Y,qe.convert(tt),qe.convert(it),Me)}finally{let Ve=C!==null?Re.get(C).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,q,Q,te,Y,Me,Ue){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(He=He[Ue]),He){let Ve=P.texture,tt=Ve.format,it=Ve.type;if(!Se.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-te&&Q>=0&&Q<=P.height-Y){me.bindFramebuffer(D.FRAMEBUFFER,He);let Ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.bufferData(D.PIXEL_PACK_BUFFER,Me.byteLength,D.STREAM_READ),D.readPixels(q,Q,te,Y,qe.convert(tt),qe.convert(it),0);let pt=C!==null?Re.get(C).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,pt);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vm(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Me),D.deleteBuffer(Ge),D.deleteSync(Et),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,Q=0){P.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);let te=Math.pow(2,-Q),Y=Math.floor(P.image.width*te),Me=Math.floor(P.image.height*te),Ue=q!==null?q.x:0,He=q!==null?q.y:0;I.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Ue,He,Y,Me),me.unbindTexture()},this.copyTextureToTexture=function(P,q,Q=null,te=null,Y=0){P.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,P=arguments[1],q=arguments[2],Y=arguments[3]||0,Q=null);let Me,Ue,He,Ve,tt,it,Ge,pt,Et,Pt=P.isCompressedTexture?P.mipmaps[Y]:P.image;Q!==null?(Me=Q.max.x-Q.min.x,Ue=Q.max.y-Q.min.y,He=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,tt=Q.min.y,it=Q.isBox3?Q.min.z:0):(Me=Pt.width,Ue=Pt.height,He=Pt.depth||1,Ve=0,tt=0,it=0),te!==null?(Ge=te.x,pt=te.y,Et=te.z):(Ge=0,pt=0,Et=0);let vn=qe.convert(q.format),_t=qe.convert(q.type),Xe;q.isData3DTexture?(I.setTexture3D(q,0),Xe=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Xe=D.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let ci=D.getParameter(D.UNPACK_ROW_LENGTH),yt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qn=D.getParameter(D.UNPACK_SKIP_PIXELS),As=D.getParameter(D.UNPACK_SKIP_ROWS),Tn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,it);let Ir=P.isDataArrayTexture||P.isData3DTexture,It=q.isDataArrayTexture||q.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Qn=Re.get(P),Lr=Re.get(q),On=Re.get(Qn.__renderTarget),Ci=Re.get(Lr.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,On.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Pi=0;Pi<He;Pi++)Ir&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(P).__webglTexture,Y,it+Pi),P.isDepthTexture?(It&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(q).__webglTexture,Y,Et+Pi),D.blitFramebuffer(Ve,tt,Me,Ue,Ge,pt,Me,Ue,D.DEPTH_BUFFER_BIT,D.NEAREST)):It?D.copyTexSubImage3D(Xe,Y,Ge,pt,Et+Pi,Ve,tt,Me,Ue):D.copyTexSubImage2D(Xe,Y,Ge,pt,Et+Pi,Ve,tt,Me,Ue);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else It?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Xe,Y,Ge,pt,Et,Me,Ue,He,vn,_t,Pt.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(Xe,Y,Ge,pt,Et,Me,Ue,He,vn,Pt.data):D.texSubImage3D(Xe,Y,Ge,pt,Et,Me,Ue,He,vn,_t,Pt):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Y,Ge,pt,Me,Ue,vn,_t,Pt.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Y,Ge,pt,Pt.width,Pt.height,vn,Pt.data):D.texSubImage2D(D.TEXTURE_2D,Y,Ge,pt,Me,Ue,vn,_t,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ci),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qn),D.pixelStorei(D.UNPACK_SKIP_ROWS,As),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tn),Y===0&&q.generateMipmaps&&D.generateMipmap(Xe),me.unbindTexture()},this.copyTextureToTexture3D=function(P,q,Q=null,te=null,Y=0){return P.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,te=arguments[1]||null,P=arguments[2],q=arguments[3],Y=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,Q,te,Y)},this.initRenderTarget=function(P){Re.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),me.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,me.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},Ta=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new U,ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=class extends bn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs,Or=new U,Vs=new U,Gs=new U,Ws=new ue,Br=new ue,tp=new et,Jo=new U,zr=new U,jo=new U,ld=new ue,lc=new ue,cd=new ue,Aa=class extends wt{constructor(e=new so){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ps(n,3,0,!1)),Hs.setAttribute("uv",new ps(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Qo(Jo.set(-.5,-.5,0),Gs,o,Vs,s,r),Qo(zr.set(.5,-.5,0),Gs,o,Vs,s,r),Qo(jo.set(.5,.5,0),Gs,o,Vs,s,r),ld.set(0,0),lc.set(1,0),cd.set(1,1);let a=e.ray.intersectTriangle(Jo,zr,jo,!1,Or);if(a===null&&(Qo(zr.set(-.5,.5,0),Gs,o,Vs,s,r),lc.set(0,1),a=e.ray.intersectTriangle(Jo,jo,zr,!1,Or),a===null))return;let l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||t.push({distance:l,point:Or.clone(),uv:Bi.getInterpolation(Or,Jo,zr,jo,ld,lc,cd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qo(i,e,t,n,s,r){Ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Ws.x-s*Ws.y,Br.y=s*Ws.x+r*Ws.y):Br.copy(Ws),i.copy(e),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(tp)}var hd=new U,ud=new dt,fd=new dt,O_=new U,dd=new et,ea=new U,cc=new In,pd=new et,hc=new or,Ra=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ff,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),e.ray.intersectsSphere(cc)!==!1&&(pd.copy(s).invert(),hc.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,e),fd.fromBufferAttribute(s.attributes.skinWeight,e),hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=fd.getComponent(r);if(o!==0){let a=ud.getComponent(r);dd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(O_.copy(hd).applyMatrix4(dd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ca=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=fn,h=fn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new et,B_=new et,Pa=class i{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:B_;md.multiplyMatrices(a,t[r]),md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ca(t,e,e,kn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ms=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new et,gd=new et,ta=[],xd=new Sn,z_=new et,kr=new Ze,Hr=new In,gs=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),xd.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Hr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),gd.multiplyMatrices(n,Xs),kr.matrixWorld=gd,kr.raycast(e,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,Xh,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oo=class extends bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ia=new U,La=new U,_d=new et,Vr=new or,na=new In,uc=new U,yd=new U,hr=class extends wt{constructor(e=new Ct,t=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),La.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(La);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;_d.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),_=ia(this,e,Vr,l,p,v);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=ia(this,e,Vr,l,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=ia(this,e,Vr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=ia(this,e,Vr,l,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ia(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),La.fromBufferAttribute(o,r),t.distanceSqToSegment(Ia,La,uc,yd)>n)return;uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:yd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new U,Md=new U,Da=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vd.fromBufferAttribute(t,s),Md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(Md);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ao=class extends bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new et,xh=new or,sa=new In,ra=new U,ur=class extends wt{constructor(e=new Ct,t=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;Sd.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ra.fromBufferAttribute(u,m),bd(ra,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ra.fromBufferAttribute(u,g),bd(ra,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bd(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let l=new U;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ua=class extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lo=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends lo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var oa=new U,fc=new jh,dc=new jh,pc=new jh,fr=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),fc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),dc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),pc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(fc.calc(l),dc.calc(l),pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function k_(i,e){let t=1-i;return t*t*e}function H_(i,e){return 2*(1-i)*i*e}function V_(i,e){return i*i*e}function $r(i,e,t,n){return k_(i,e)+H_(i,t)+V_(i,n)}function G_(i,e){let t=1-i;return t*t*t*e}function W_(i,e){let t=1-i;return 3*t*t*i*e}function X_(i,e){return 3*(1-i)*i*i*e}function q_(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return G_(i,e)+W_(i,t)+X_(i,n)+q_(i,s)}var Fa=class extends Vn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yh=class extends Vn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Vn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Vn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Vn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Vn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y),$r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wd(a,l.x,c.x,h.x,u.x),wd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:fr,CubicBezierCurve:Fa,CubicBezierCurve3:yh,EllipseCurve:lo,LineCurve:Oa,LineCurve3:vh,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:za,SplineCurve:ka}),Mh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}},Wi=class extends Mh{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oa(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ba(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fa(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new lo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Va=class i extends Ct{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,f=new ue,d=new U,g=new U,x=new U,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let _=n+v*h*s,y=Math.sin(_),T=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=b/(e.length-1),a.push(f.x,f.y);let A=l[3*b+0]*y,C=l[3*b+1],M=l[3*b+0]*T;c.push(A,C,M)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,T=y,b=y+e.length,A=y+e.length+1,C=y+1;r.push(T,b,C),r.push(A,C,b)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ga=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ln=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function v(){let y=new U,T=new U,b=0,A=(t-e)/n;for(let C=0;C<=r;C++){let M=[],S=C/r,L=S*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,F=N*l+a,O=Math.sin(F),B=Math.cos(F);T.x=L*O,T.y=-S*n+m,T.z=L*B,u.push(T.x,T.y,T.z),y.set(O,A,B).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-S),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let S=x[M][C],L=x[M+1][C],z=x[M+1][C+1],N=x[M][C+1];(e>0||M!==0)&&(h.push(S,L,N),b+=3),(t>0||M!==r-1)&&(h.push(L,z,N),b+=3)}c.addGroup(p,b,0),p+=b}function _(y){let T=g,b=new ue,A=new U,C=0,M=y===!0?e:t,S=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let F=z/s*l+a,O=Math.cos(F),B=Math.sin(F);A.x=M*B,A.y=m*S,A.z=M*O,u.push(A.x,A.y,A.z),f.push(0,S,0),b.x=O*.5+.5,b.y=B*.5*S+.5,d.push(b.x,b.y),g++}for(let z=0;z<s;z++){let N=T+z,F=L+z;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dr=class extends Wi{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wi().fromJSON(s))}return this}},Y_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=np(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=j_(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return co(r,o,t,a,l,d,0),o}};function np(i,e,t,n,s){let r,o;if(s===cy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Ed(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ed(r,i[r],i[r+1],o);return o&&ol(o,o.next)&&(uo(o),o=o.next),o}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ol(t,t.next)||Ft(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,s,r,o){if(!i)return;!o&&r&&iy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?K_(i,n,s,r):Z_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$_(xs(i),e,t),co(i,e,t,n,s,r,2)):o===2&&J_(i,e,t,n,s,r):co(xs(i),e,t,n,s,r,1);break}}}function Z_(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zs(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Sh(d,g,e,t,n),v=Sh(x,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ol(s,r)&&ip(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),uo(n),uo(n.next),n=i=r),n=n.next}while(n!==i);return xs(n)}function J_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&oy(o,a)){let l=sp(o,a);o=xs(o,o.next),l=xs(l,l.next),co(o,e,t,n,s,r,0),co(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function j_(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=np(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ry(c));for(s.sort(Q_),r=0;r<s.length;r++)t=ey(s[r],t);return t}function Q_(i,e){return i.x-e.x}function ey(i,e){let t=ty(i,e);if(!t)return e;let n=sp(t,i);return xs(n,n.next),xs(t,t.next)}function ty(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Zs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ho(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&ny(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function ny(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function iy(i,e,t,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sy(s)}function sy(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ry(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function oy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ay(i,e)&&(ho(i,e)&&ho(e,i)&&ly(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||ol(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ol(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){let s=la(Ft(i,e,t)),r=la(Ft(i,e,n)),o=la(Ft(t,n,i)),a=la(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&aa(i,t,e)||r===0&&aa(i,n,e)||o===0&&aa(t,i,n)||a===0&&aa(t,e,n))}function aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function ay(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function ly(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sp(i,e){let t=new bh(i.i,i.x,i.y),n=new bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ed(i,e,t,n){let s=new bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Td(e),Ad(n,e);let o=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ad(n,t[l]);let a=Y_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fo=class i extends Ct{constructor(e=new dr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:hy,_,y=!1,T,b,A,C;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,T=p.computeFrenetFrames(h,!1),b=new U,A=new U,C=new U),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(c),S=M.shape,L=M.holes;if(!jr.isClockWise(S)){S=S.reverse();for(let $=0,he=L.length;$<he;$++){let D=L[$];jr.isClockWise(D)&&(L[$]=D.reverse())}}let N=jr.triangulateShape(S,L),F=S;for(let $=0,he=L.length;$<he;$++){let D=L[$];S=S.concat(D)}function O($,he,D){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(he,D)}let B=S.length,H=N.length;function w($,he,D){let Ne,fe,Se,me=$.x-he.x,ke=$.y-he.y,Re=D.x-$.x,I=D.y-$.y,E=me*me+ke*ke,K=me*I-ke*Re;if(Math.abs(K)>Number.EPSILON){let ae=Math.sqrt(E),de=Math.sqrt(Re*Re+I*I),le=he.x-ke/ae,ze=he.y+me/ae,we=D.x-I/de,Ie=D.y+Re/de,st=((we-le)*I-(Ie-ze)*Re)/(me*I-ke*Re);Ne=le+me*st-$.x,fe=ze+ke*st-$.y;let _e=Ne*Ne+fe*fe;if(_e<=2)return new ue(Ne,fe);Se=Math.sqrt(_e/2)}else{let ae=!1;me>Number.EPSILON?Re>Number.EPSILON&&(ae=!0):me<-Number.EPSILON?Re<-Number.EPSILON&&(ae=!0):Math.sign(ke)===Math.sign(I)&&(ae=!0),ae?(Ne=-ke,fe=me,Se=Math.sqrt(E)):(Ne=me,fe=ke,Se=Math.sqrt(E/2))}return new ue(Ne/Se,fe/Se)}let k=[];for(let $=0,he=F.length,D=he-1,Ne=$+1;$<he;$++,D++,Ne++)D===he&&(D=0),Ne===he&&(Ne=0),k[$]=w(F[$],F[D],F[Ne]);let V=[],J,re=k.concat();for(let $=0,he=L.length;$<he;$++){let D=L[$];J=[];for(let Ne=0,fe=D.length,Se=fe-1,me=Ne+1;Ne<fe;Ne++,Se++,me++)Se===fe&&(Se=0),me===fe&&(me=0),J[Ne]=w(D[Ne],D[Se],D[me]);V.push(J),re=re.concat(J)}for(let $=0;$<m;$++){let he=$/m,D=d*Math.cos(he*Math.PI/2),Ne=g*Math.sin(he*Math.PI/2)+x;for(let fe=0,Se=F.length;fe<Se;fe++){let me=O(F[fe],k[fe],Ne);j(me.x,me.y,-D)}for(let fe=0,Se=L.length;fe<Se;fe++){let me=L[fe];J=V[fe];for(let ke=0,Re=me.length;ke<Re;ke++){let I=O(me[ke],J[ke],Ne);j(I.x,I.y,-D)}}}let ie=g+x;for(let $=0;$<B;$++){let he=f?O(S[$],re[$],ie):S[$];y?(A.copy(T.normals[0]).multiplyScalar(he.x),b.copy(T.binormals[0]).multiplyScalar(he.y),C.copy(_[0]).add(A).add(b),j(C.x,C.y,C.z)):j(he.x,he.y,0)}for(let $=1;$<=h;$++)for(let he=0;he<B;he++){let D=f?O(S[he],re[he],ie):S[he];y?(A.copy(T.normals[$]).multiplyScalar(D.x),b.copy(T.binormals[$]).multiplyScalar(D.y),C.copy(_[$]).add(A).add(b),j(C.x,C.y,C.z)):j(D.x,D.y,u/h*$)}for(let $=m-1;$>=0;$--){let he=$/m,D=d*Math.cos(he*Math.PI/2),Ne=g*Math.sin(he*Math.PI/2)+x;for(let fe=0,Se=F.length;fe<Se;fe++){let me=O(F[fe],k[fe],Ne);j(me.x,me.y,u+D)}for(let fe=0,Se=L.length;fe<Se;fe++){let me=L[fe];J=V[fe];for(let ke=0,Re=me.length;ke<Re;ke++){let I=O(me[ke],J[ke],Ne);y?j(I.x,I.y+_[h-1].y,_[h-1].x+D):j(I.x,I.y,u+D)}}}W(),ee();function W(){let $=s.length/3;if(f){let he=0,D=B*he;for(let Ne=0;Ne<H;Ne++){let fe=N[Ne];xe(fe[2]+D,fe[1]+D,fe[0]+D)}he=h+m*2,D=B*he;for(let Ne=0;Ne<H;Ne++){let fe=N[Ne];xe(fe[0]+D,fe[1]+D,fe[2]+D)}}else{for(let he=0;he<H;he++){let D=N[he];xe(D[2],D[1],D[0])}for(let he=0;he<H;he++){let D=N[he];xe(D[0]+B*h,D[1]+B*h,D[2]+B*h)}}n.addGroup($,s.length/3-$,0)}function ee(){let $=s.length/3,he=0;ne(F,he),he+=F.length;for(let D=0,Ne=L.length;D<Ne;D++){let fe=L[D];ne(fe,he),he+=fe.length}n.addGroup($,s.length/3-$,1)}function ne($,he){let D=$.length;for(;--D>=0;){let Ne=D,fe=D-1;fe<0&&(fe=$.length-1);for(let Se=0,me=h+m*2;Se<me;Se++){let ke=B*Se,Re=B*(Se+1),I=he+Ne+ke,E=he+fe+ke,K=he+fe+Re,ae=he+Ne+Re;Z(I,E,K,ae)}}}function j($,he,D){l.push($),l.push(he),l.push(D)}function xe($,he,D){pe($),pe(he),pe(D);let Ne=s.length/3,fe=v.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Pe(fe[0]),Pe(fe[1]),Pe(fe[2])}function Z($,he,D,Ne){pe($),pe(he),pe(Ne),pe(he),pe(D),pe(Ne);let fe=s.length/3,Se=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Pe(Se[0]),Pe(Se[1]),Pe(Se[3]),Pe(Se[1]),Pe(Se[2]),Pe(Se[3])}function pe($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Pe($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return uy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,e.options)}},hy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-u),new ue(f,1-g),new ue(x,1-p)]:[new ue(a,1-l),new ue(h,1-u),new ue(d,1-g),new ue(m,1-p)]}};function uy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],T=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&d.push(_,y,b),(p!==n-1||l<Math.PI)&&d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wa=class i extends Ct{constructor(e=new za(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ue,h=new U,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),p()}function m(_){h=e.getPointAt(_/t,h);let y=o.normals[_],T=o.binormals[_];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,C=Math.sin(A),M=-Math.cos(A);l.x=M*y.x+C*T.x,l.y=M*y.y+C*T.y,l.z=M*y.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let T=(s+1)*(_-1)+(y-1),b=(s+1)*_+(y-1),A=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(T,b,C),g.push(b,A,C)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xa=class extends kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ke=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Ke{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function rp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pf:r=e,a=2*t-n;break;case mf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pf:o=e,l=2*n-t;break;case mf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[c+T]+_*o[l+T]+y*o[u+T];return r}},Eh=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Th=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=sr;var qi=class extends Gn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ir;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Gn{};qa.prototype.ValueTypeName="color";var bi=class extends Gn{};bi.prototype.ValueTypeName="number";var Ah=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wi=class extends Gn{InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Gn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ir;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Gn{};Ei.prototype.ValueTypeName="vector";var Ya=class{constructor(e="",t=-1,n=[],s=pm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Hn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(my(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=dy(l);l=Rd(l,1,h),c=Rd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];rp(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new bi(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ei,d+".position",f,"pos",s),n(wi,d+".quaternion",f,"rot",s),n(Ei,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function py(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return qa;case"quaternion":return wi;case"bool":case"boolean":return qi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function my(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=py(i.type);if(i.times===void 0){let t=[],n=[];rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},gy=new Rh,Ti=class{constructor(e){this.manager=e!==void 0?e:gy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},po=class extends Ti{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=mi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let b=0,A=h.length;b<A;b++){let C=h[b];C.onProgress&&C.onProgress(T)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{zi.add(e,c);let h=mi[e];delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ph=class extends Ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=to("img");function l(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Za=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new Ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},pr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ka=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mc=new et,Cd=new U,Pd=new U,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=class extends mo{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ys=class extends pr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Id=new et,Gr=new U,gc=new U,Lh=class extends mo{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),gc.copy(n.position),gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gc),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}},mr=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dh=class extends mo{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $a=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,l),r.manager.itemStart(e)}};var Ja=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ld(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ld();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ld(){return performance.now()}var Qh="\\[\\]\\.:\\/",xy=new RegExp("["+Qh+"]","g"),eu="[^"+Qh+"]",_y="[^"+Qh.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",eu),vy=/(WCOD+)?/.source.replace("WCOD",_y),My=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),by=new RegExp("^"+yy+vy+My+Sy+"$"),wy=["material","materials","bones","map"],Nh=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xy,"")}static parseTrackName(e){let t=by.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Nh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uh);var al={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ty=new Gi(-1,1,1,-1,0,1),tu=class extends Ct{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},Ay=new tu,$i=class{constructor(e){this._mesh=new Ze(Ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _r=class extends Nn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ki.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $i(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _o=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ll=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _r(al),this.copyPass.material.blending=ti,this.clock=new Ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_o!==void 0&&(o instanceof _o?n=!0:o instanceof ll&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hl=class extends Nn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var op={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class i extends Nn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new on(r,o,{type:Dn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new on(r,o,{type:Dn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=op;this.highPassUniforms=Ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=al;this.copyUniforms=Ki.clone(h.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new $i(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};yr.BlurDirectionX=new ue(1,0);yr.BlurDirectionY=new ue(0,1);var ap={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ul=class extends Nn{constructor(){super();let e=ap;this.uniforms=Ki.clone(e.uniforms),this.material=new Xa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function fl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=lp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Rt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function nu(i,e){if(e===Wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===xo||e===tl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===xo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var dl=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new bu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);o=Zi.resolveURL(c,this.path)}else o=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new po(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dp){try{o[lt.KHR_BINARY_GLTF]=new wu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Iu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new au;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Eu(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Tu;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Au;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ry(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ou=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mr(h),c.distance=u;break;case"spot":c=new ys(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},au=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let s=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Gt)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},vu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Su=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},bu=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new et,m=new U,p=new Pn,v=new U(1,1,1),_=new gs(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let T=l[y];_.instanceColor=new ms(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);wt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},dp="glTF",yo=12,cp={JSON:1313821514,BIN:5130562},wu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-yo,r=new DataView(e,yo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===cp.JSON){let c=new Uint8Array(e,yo+o,a);this.content=n.decode(c)}else if(l===cp.BIN){let c=yo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Eu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Cu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Cu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=vr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,dn,f)})})}},Tu=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Au=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},pl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+u;for(let y=0;y!==a;y++){let T=o[x+y+a],b=o[x+y+l]*h,A=o[g+y+a],C=o[g+y]*h;r[y]=v*T+_*b+m*A+p*C}return r}},Cy=new Pn,Ru=class extends pl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Cy.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:fn,9729:Mn,9984:Hh,9985:qr,9986:qs,9987:zn},up={33071:_i,33648:Qr,10497:Mi},iu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Py={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),i.DefaultMaterial}function vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ly(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Dy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ny(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=i.indices+":"+ru(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ru(i.targets[n]);return e}function ru(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Pu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Uy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Fy=new et,Iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ry,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Za(this.options.manager):this.textureLoader=new $a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new po(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return vs(r,a,s),Ai(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Zi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=iu[s.type],a=vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Rt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=iu[s.type],c=vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(v);_||(x=new c(a,p*d,s.count*d/h),_=new cr(x,d/h),t.cache.add(v,_)),m=new ps(_,l,f%d/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new Rt(x,l,g);if(s.sparse!==void 0){let p=iu.SCALAR,v=vr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new v(o[1],_,s.sparse.count*p),b=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=T.length;A<C;A++){let M=T[A];if(m.setX(M,b[A*l]),l>=2&&m.setY(M,b[A*l+1]),l>=3&&m.setZ(M,b[A*l+2]),l>=4&&m.setW(M,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=hp[f.magFilter]||Mn,h.minFilter=hp[f.minFilter]||zn,h.wrapS=up[f.wrapS]||Mi,h.wrapT=up[f.wrapT]||Mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==fn&&h.minFilter!==Mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new nn(x);m.needsUpdate=!0,f(m)}),t.load(Zi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ai(u,o),u.userData.mimeType=o.mimeType||Uy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ao,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new oo,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ke}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let u=s[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yt);let h=r.alphaMode||su.OPAQUE;if(h===su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new ye().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==Dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&vs(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return fp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Ny(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=fp(new Ct,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Iy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=c[d];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ra(x,v):new Ze(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=nu(p.geometry,tl):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=nu(p.geometry,xo));else if(m.mode===Wn.LINES)p=new Da(x,v);else if(m.mode===Wn.LINE_STRIP)p=new hr(x,v);else if(m.mode===Wn.LINE_LOOP)p=new Na(x,v);else if(m.mode===Wn.POINTS)p=new ur(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Dy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),m.extensions&&vs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&vs(s,u[0],r),u[0];let f=new At;r.extensions&&vs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(sl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Gi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new et;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,_=f.length;v<_;v++){let y=f[v],T=d[v],b=g[v],A=x[v],C=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,T,b,A,C);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new Ya(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Fy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ro:c.length>1?h=new At:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&vs(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new At;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&vs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof nn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ji[r.path]===Ji.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ji[r.path]){case Ji.weights:c=bi;break;case Ji.rotation:c=wi;break;case Ji.position:case Ji.scale:c=Ei;break;default:switch(n.itemSize){case 1:c=bi;break;case 2:case 3:default:c=Ei;break}break}let h=s.interpolation!==void 0?Py[s.interpolation]:sr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Pu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof wi?Ru:pl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Oy(i,e,t){let n=e.attributes,s=new Sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Pu(vr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Pu(vr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new In;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function fp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Cu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ai(i,e),Oy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ly(i,e.targets,t):i})}var By="./shutoko/",Lt=(i,e,t)=>i<e?e:i>t?t:i,We=(i,e,t)=>i+(e-i)*t,bp=i=>i*i*(3-2*i),Sl=(i,e,t)=>bp(Lt((t-i)/(e-i),0,1)),Lu=1234567,Ut=()=>(Lu=Lu*16807%2147483647,(Lu-1)/2147483646),Le=(i,e)=>i+(e-i)*Ut(),ge=(i=0,e=0,t=0)=>new U(i,e,t),ot=i=>document.getElementById(i),es={get(i,e){try{let t=localStorage.getItem("shutoko_"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("shutoko_"+i,JSON.stringify(e))}catch{}}},ji=i=>{let e=ot("lbar");e&&(e.style.width=(i*100).toFixed(0)+"%")},Ms=()=>new Promise(i=>requestAnimationFrame(()=>i())),zy="ontouchstart"in window||navigator.maxTouchPoints>1,ky=/iPad|iPhone|Android|Mobile/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,De=Object.assign({mode:"free",tod:"night",traffic:!0,trans:"at",quality:ky?"low":"high",assist:!0,sound:!0,car:"ae",paint:0,pa:"start",course:"full",room:"main",laps:1},es.get("settings",{})),ts={low:{pr:1,shadow:1024,soft:!1,bloom:!1,traffic:14,lampLights:0,lampShadows:0,headShadow:!1,density:.45,far:2600,aa:!1},mid:{pr:1.25,shadow:2048,soft:!0,bloom:!0,traffic:26,lampLights:4,lampShadows:0,headShadow:!1,density:.75,far:4200,aa:!0},high:{pr:2,shadow:4096,soft:!0,bloom:!0,traffic:40,lampLights:8,lampShadows:2,headShadow:!0,density:1,far:7e3,aa:!0}},Hy=ts[De.quality],wp=ot("gl"),ln=new Ea({canvas:wp,antialias:!0,powerPreference:"high-performance",stencil:!0});ln.outputColorSpace=Gt;ln.toneMapping=go;ln.shadowMap.enabled=!0;ln.shadowMap.type=Qa;var Vt=new io,bt=new Jt(62,innerWidth/innerHeight,.1,7e3);Vt.add(bt);var Ep=ln.capabilities.getMaxAnisotropy(),Vy=`#1,2,0,1,4,40|-136,-1067 -53,-1270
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
#B,1,0,1,3,80|1966,1122 2080,1046
#11,4,0,1,2,|1924,698 1857,597 1823,551 1777,504 1746,478 1695,446 1642,421 1589,405 1536,396 1485,394 1426,398 1357,410 1309,422 1213,456 993,552 925,574 898,579 855,583 810,580 783,575
#11,4,0,1,2,|783,575 743,564 647,529 -77,245
#11,4,0,1,2,|-77,245 -120,219 -153,190 -170,169 -185,143 -199,101 -203,74 -205,29 -208,-422
#11,4,0,1,2,|-208,-422 -208,-528 -212,-578 -221,-613 -250,-688
#11,3,0,1,2,40|-250,-688 -259,-728 -260,-755 -257,-780 -245,-816 -178,-977
#11,2,0,1,2,40|-178,-977 -136,-1067`,Un={x0:-3800,z0:-7400,cell:50,nx:160,nz:352,rle:"141.1.18,140.2.18,140.1.19,160,160,160,138.1.21,137.2.21,137.1.22,137.1.22,136.2.22,136.1.23,160,160,134.2.24,134.1.25,133.2.25,132.2.26,132.2.26,131.2.27,131.1.28,160,160,160,128.1.31,160,160,160,160,127.2.31,127.2.31,127.2.31,127.2.31,160,54.1.105,54.3.103,55.1.13.2.59.1.29,69.2.58.3.28,130.3.27,64.1.65.4.26,63.2.66.3.26,132.2.26,160,64.1.69.2.24,49.2.12.2.70.1.24,49.2.13.1.70.2.23,135.2.23,134.3.23,134.3.23,134.3.23,76.1.1.1.55.3.23,133.4.23,134.1.25,49.1.84.1.25,49.2.80.2.27,50.2.78.3.27,50.3.77.3.27,51.3.76.2.28,52.3.74.2.29,53.2.74.1.30,54.2.104,55.2.103,55.3.3.2.2.1.94,56.2.3.2.97,126.2.32,126.2.32,74.1.85,73.2.85,125.1.34,124.3.33,124.3.33,124.3.33,122.5.33,122.6.32,121.7.32,121.6.33,121.2.2.2.33,116.1.43,116.3.41,115.4.41,115.3.42,115.2.43,114.3.43,114.3.43,114.3.43,115.1.44,160,160,112.2.15.3.28,112.3.12.6.27,110.4.12.8.26,109.4.13.8.26,109.3.14.9.25,107.5.14.10.24,105.6.15.11.23,103.7.16.12.22,103.6.17.13.21,103.5.18.9.2.2.21,103.4.15.2.4.5.27,99.5.18.2.5.3.28,98.6.17.3.5.3.10.1.17,97.6.26.2.29,97.4.59,97.3.18.1.41,89.3.26.1.41,88.4.68,87.5.2.1.19.2.44,85.6.2.3.17.2.14.1.30,84.6.3.2.34.1.30,83.6.40.1.30,82.8.19.1.19.1.30,85.7.17.1.18.4.18.2.8,84.9.14.1.19.5.28,84.10.12.2.18.6.28,84.5.3.2.31.7.28,83.6.35.8.22.1.5,83.6.33.10.22.2.2.2,83.6.32.12.22.5,82.7.10.2.20.13.22.4,83.6.9.3.20.13.22.4,82.8.7.3.17.1.4.11.24.3,79.2.1.8.5.4.17.3.6.6.26.2.1,78.12.4.4.17.5.5.5.27.2.1,77.13.3.5.16.8.3.3.30.2,77.20.17.9.2.2.33,77.17.16.2.1.11.23.1.12,77.16.16.4.1.10.14.2.6.3.11,76.17.15.4.5.6.16.2.4.3.12,76.6.2.10.12.7.4.5.17.3.3.1.14,77.18.10.10.2.4.18.5.16,77.19.8.15.20.5.16,76.20.7.14.22.5.16,75.22.4.15.22.5.17,75.23.2.16.21.7.16,74.41.20.9.16,74.39.21.11.15,74.38.23.2.1.7.15,76.35.27.6.16,77.6.1.26.20.1.8.5.16,77.6.1.25.19.3.9.3.17,77.31.19.6.27,77.6.5.18.20.6.28,77.8.3.17.24.1.30,77.28.55,63.1.13.29.54,77.30.13.3.37,77.30.10.2.3.1.37,77.31.8.7.37,77.32.5.7.39,77.33.3.8.39,77.18.2.14.3.6.40,77.19.1.15.4.3.41,69.1.7.34.49,67.4.7.32.50,67.4.7.3.1.28.50,68.2.2.7.6.18.6.1.46.4,55.1.9.16.6.11.54.8,64.22.1.10.4.1.49.9,63.27.3.3.3.3.7.1.41.9,62.27.5.2.1.6.6.3.39.9,63.27.4.4.1.5.5.3.39.9,63.24.2.2.1.3.5.5.46.9,62.6.6.12.3.5.6.6.45.9,62.5.8.12.1.6.5.7.45.9,62.5.8.19.2.11.5.2.37.9,62.4.9.32.43.10,63.2.10.18.1.13.8.1.34.10,63.1.11.7.1.23.9.1.33.11,63.1.11.7.1.22.44.11,63.2.10.28.47.10,63.1.11.27.48.10,63.1.11.26.17.2.30.10,62.3.10.25.19.1.30.10,62.3.10.23.21.2.14.1.15.9,62.3.10.13.1.7.23.3.12.2.15.9,62.3.10.20.25.1.9.7.14.9,62.3.10.19.36.8.14.8,62.3.10.17.32.1.6.7.14.8,61.4.10.16.31.3.7.7.13.8,60.5.10.15.30.4.9.7.12.8,59.5.12.14.30.3.10.7.11.9,60.4.12.14.28.5.11.7.10.9,60.4.12.14.27.6.12.7.8.10,61.2.12.15.26.7.12.7.7.11,53.1.8.1.12.15.26.8.12.7.6.11,52.1.9.2.11.15.26.9.12.7.4.12,62.2.11.15.26.9.12.7.4.12,62.1.12.15.26.10.12.7.2.13,52.1.22.14.28.10.12.21,75.14.29.9.12.21,62.2.12.12.30.10.12.20,62.2.12.11.32.10.12.19,53.2.7.2.12.10.4.3.27.9.12.19,53.2.21.9.5.4.26.10.12.18,54.1.20.9.6.4.27.10.11.18,66.17.7.4.28.9.12.17,65.17.9.3.2.3.23.10.12.16,66.15.4.9.3.3.23.10.11.16,69.2.2.7.3.12.2.3.24.9.11.16,74.5.3.20.22.10.9.17,75.3.3.21.23.9.9.17,80.13.1.9.23.9.7.18,79.10.2.2.1.10.22.10.5.19,79.10.2.14.22.10.4.19,61.2.16.26.23.9.3.20,61.2.17.26.22.10.2.20,80.27.22.31,80.28.22.30,81.27.22.9.2.19,81.28.22.8.2.19,81.17.2.10.22.8.2.18,81.29.22.8.2.18,82.29.22.8.2.17,82.29.23.8.2.15.1,82.30.22.8.2.13.3,60.2.21.30.22.8.1.12.4,60.2.21.19.2.9.22.9.1.9.6,83.31.20.19.7,83.32.18.18.9,83.22.1.9.18.17.10,84.32.16.15.13,85.32.15.14.14,85.17.2.13.16.12.15,86.16.2.14.15.11.16,86.16.3.14.11.2.1.11.16,59.2.26.32.10.4.1.9.17,59.2.27.32.8.6.1.8.17,58.2.28.33.7.6.2.6.18,58.2.29.33.5.8.1.5.19,57.2.31.32.5.14.19,56.3.31.33.3.15.19,46.2.8.2.33.32.3.11.1.2.20,46.1.9.1.34.47.22,45.1.46.46.22,92.46.22,44.1.48.45.22,43.2.49.43.18.2.3,43.2.49.42.17.5.2,43.1.10.2.39.40.17.6.2,42.2.10.2.40.39.15.9.1,42.2.10.2.40.38.14.10.2,42.2.10.2.41.37.13.7.4.1.1,53.3.41.36.14.5.6.2,53.2.43.34.15.4.6.3,53.2.44.33.11.1.14.2,99.33.9.4.15,100.31.8.6.15,100.31.7.7.15,100.32.4.7.17,101.32.2.7.18,101.39.20,102.37.21,103.35.22,53.2.48.34.23,53.3.48.33.23,53.5.46.32.24,53.5.47.30.2.4.19,53.5.48.36.18,53.5.48.37.17,48.2.3.5.48.24.3.11.16,45.4.5.3.48.24.3.13.15,42.4.8.3.47.24.3.15.14,42.1.11.3.46.45.12,36.2.17.3.44.47.11,35.4.16.3.43.49.10,35.3.17.3.42.53.7,35.3.17.3.42.23.2.30.5,35.3.18.2.43.21.2.32.4,35.3.64.6.3.10.2.34.3,35.3.20.1.44.2.8.7.2.36.2,36.3.18.3.54.5.2.39,36.3.19.2.55.3.2.40,36.3.19.2.59.41,37.1.21.1.58.42,60.1.23.2.32.42,60.2.57.41,59.3.58.40,60.3.23.1.35.38,60.3.22.2.4.3.29.37,60.3.22.9.30.36,61.3.21.9.31.35,61.3.22.7.32.35,62.2.22.6.33.35,62.3.20.6.32.26.1.10,62.3.57.38,61.5.18.2.36.38,61.5.16.5.35.38,61.5.15.7.33.39,61.4.3.2.4.86,61.3.3.3.4.86,57.2.7.4.5.85,45.4.8.1.7.5.5.85,44.8.13.6.4.10.4.71,45.7.13.7.3.8.17.60,45.6.15.6.28.60,44.6.16.5.28.60.1,44.6.17.4.28.60.1,45.4.18.3.28.62,45.4.18.3.27.63,46.4.17.3.27.63,47.3.17.4.25.64,47.3.18.3.25.64,48.3.17.3.24.65,49.2.18.3.22.22.7.37,51.2.12.1.3.3.21.14.17.36,52.2.11.2.2.3.21.8.23.36,53.1.14.5.19.4.28.36,65.9.17.4.30.35,64.11.16.3.31.35,59.1.3.13.14.4.32.34,59.19.11.4.33.34,59.21.9.3.35.33,59.22.8.3.36.32,60.23.6.2.37.32,60.24.45.31,62.26.42.30,62.27.41.30,64.8.3.13.43.29,65.5.7.10.44.29,66.3.9.9.45.28,66.2.11.7.47.27,80.5.48.27,80.5.49.26,63.2.16.3.50.26,62.3.70.25,62.3.71.24,62.2.72.24,137.23,62.1.74.23,61.3.74.22,61.3.75.21,61.2.76.21,139.21,140.20,141.19,141.19,142.18,142.18,143.17,144.16,144.16,145.15,145.15,146.14,146.14,147.13,147.13,148.12,149.11,149.11,150.10,150.10"},Gy=[{id:"heiwajima",name:"\u5E73\u548C\u5CF6PA",lat:35.58426,lon:139.74379},{id:"oi",name:"\u5927\u4E95PA",lat:35.59264,lon:139.755},{id:"shibaura",name:"\u829D\u6D66PA",lat:35.64394,lon:139.75757}].map(i=>Object.assign(i,{x:(i.lon-139.76)*111320*Math.cos(35.64*Math.PI/180),z:-(i.lat-35.64)*111320})),Il={c1:{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA\uFF08\u5185\u56DE\u308A\uFF09",ways:[2,54],km:13.8},wangan:{name:"\u6E7E\u5CB8\u30FB\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",ways:[55,91],km:21.6},full:{name:"\u30D5\u30EB\u30B3\u30FC\u30B9\uFF08C1\uFF0B\u7FBD\u7530\uFF0B\u6E7E\u5CB8\uFF0B\u53F0\u5834\uFF09",ways:[0,91],km:36.7}},Wy={C1:0,11:1,B:2,1:3},Xy=Vy.trim().split(`
`).map(i=>{let[e,t]=i.split("|"),[n,s,r,o,a,l]=e.slice(1).split(",");return{ref:n,layer:+s,tunnel:r==="1",bridge:o==="1",lanes:+a||(n==="B"?3:2),maxspeed:+l||0,pts:t.trim().split(" ").map(c=>c.split(",").map(Number))}}),bo=(()=>{let i=new Uint8Array(Un.nx*Un.nz);return Un.rle.split(",").forEach((e,t)=>{let n=0,s=0;for(let r of e.split(".")){for(let o=0;o<+r;o++)i[t*Un.nx+n++]=s;s^=1}}),i})();function bl(i,e){let t=Math.floor((i-Un.x0)/Un.cell),n=Math.floor((e-Un.z0)/Un.cell);return t<0||n<0||t>=Un.nx||n>=Un.nz?i>3e3&&e>-2e3:bo[n*Un.nx+t]===1}var si=(i,e)=>!bl(i,e),qu=Il[De.course]?De.course:"full";function qy(i){return i.tunnel?i.ref==="B"?-18:-9:i.layer>=4&&i.ref==="11"?46:i.layer>=1?7+i.layer*5:i.layer<0?-7:i.ref==="C1"?-6.5:1.5}var ml=(()=>{let[i,e]=Il[qu].ways,t=Xy.slice(i,e+1),n=[],s=(o,a,l,c)=>{let h=n[n.length-1];h&&Math.hypot(h[0]-o,h[1]-a)<4||n.push([o,a,qy(l),l.lanes,Wy[l.ref]??0,c])},r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return t.forEach((o,a)=>{let l=o.tunnel?"t":o.ref==="11"&&o.layer>=4&&bl(o.pts[0][0],o.pts[0][1])&&bl(o.pts[o.pts.length-1][0],o.pts[o.pts.length-1][1])?"b":"";for(let y=0;y<o.pts.length-1;y++){let T=o.pts[y],b=o.pts[y+1],A=Math.hypot(b[0]-T[0],b[1]-T[1]),C=Math.max(1,Math.round(A/60));for(let M=0;M<C;M++)s(We(T[0],b[0],M/C),We(T[1],b[1],M/C),o,l)}let c=t[(a+1)%t.length],h=o.pts[o.pts.length-1],u=c.pts[0],f=Math.hypot(u[0]-h[0],u[1]-h[1]);if(f<2)return;let d=r(o.pts[o.pts.length-2],h),g=r(u,c.pts[1]);if(d[0]*g[0]+d[1]*g[1]<-.5&&f<420){let y=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref}),T=Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}),b=u[0]-h[0],A=u[1]-h[1],C=-d[1],M=d[0];C*b+M*A<0&&(C=-C,M=-M);let S=62,L=Math.max(0,b*d[0]+A*d[1]),z=[(h[0]+u[0])/2,(h[1]+u[1])/2],N=z[0]+d[0]*(L/2+S+70),F=z[1]+d[1]*(L/2+S+70),O=[[h[0]+d[0]*45-C*6,h[1]+d[1]*45-M*6]];for(let B=0;B<=12;B++){let H=-Math.PI/2+Math.PI*B/12*1;O.push([N+S*(Math.cos(H)*d[0]+Math.sin(H)*C),F+S*(Math.cos(H)*d[1]+Math.sin(H)*M)])}O.push([u[0]-g[0]*45+C*6,u[1]-g[1]*45+M*6]),O.forEach((B,H)=>s(B[0],B[1],H<O.length/2?T:y,""));return}let x=Lt(f*.55,60,260),m=[h[0]+d[0]*x,h[1]+d[1]*x],p=[u[0]-g[0]*x,u[1]-g[1]*x],v=Math.max(4,Math.round((f+x)/20)),_=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref});for(let y=0;y<=v;y++){let T=y/v,b=1-T,A=b*b*b*h[0]+3*b*b*T*m[0]+3*b*T*T*p[0]+T*T*T*u[0],C=b*b*b*h[1]+3*b*b*T*m[1]+3*b*T*T*p[1]+T*T*T*u[1];s(A,C,T<.5?Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}):_,"")}}),n})(),Tr=[{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA",short:"C1",limit:50,laneW:3.25,shL:.8,shR:.6,lamp:0},{name:"11 \u53F0\u5834\u7DDA",short:"11",limit:60,laneW:3.5,shL:1.2,shR:.8,lamp:1},{name:"B \u6E7E\u5CB8\u7DDA",short:"B",limit:80,laneW:3.6,shL:2.6,shR:1,lamp:1},{name:"1 \u7FBD\u7530\u7DDA",short:"1",limit:60,laneW:3.4,shL:1,shR:.7,lamp:0}],Yy=Gy.map(i=>({id:i.id,name:i.name,x:i.x,z:i.z,len:220,w:24})),X=(()=>{let i=ml.length,e=new fr(ml.map(w=>ge(w[0],w[2],w[1])),!0,"centripetal"),t=[],n=30;for(let w=0;w<i;w++){let k=ml[w],V=ml[(w+1)%i];for(let J=0;J<n;J++){let re=J/n,ie=e.getPoint((w+re)/i),W=bp(re),ee=Tr[k[4]],ne=Tr[V[4]],j=k[3],xe=V[3],Z=We(ee.laneW,ne.laneW,W),pe=We(ee.shL,ne.shL,W),Pe=We(ee.shR,ne.shR,W),$=We(j,xe,W);t.push({p:ie,laneW:Z,shL:pe,shR:Pe,lanesF:$,lanes:re<.5?j:xe,zone:re<.5?k[4]:V[4],tunnel:k[5]==="t"&&V[5]==="t",bridge:k[5]==="b"&&V[5]==="b",cp:w+re})}}let s=0;t[0].s=0;for(let w=1;w<=t.length;w++){let k=t[w-1],V=t[w%t.length];s+=Math.hypot(V.p.x-k.p.x,V.p.y-k.p.y,V.p.z-k.p.z),w<t.length&&(V.s=s)}let r=s,a=Math.floor(r/2),l=r/a,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a),d=new Float32Array(a),g=new Float32Array(a),x=new Float32Array(a),m=new Uint8Array(a),p=new Uint8Array(a),v=new Uint8Array(a),_=new Uint8Array(a),y=0;for(let w=0;w<a;w++){let k=w*l;for(;y<t.length-1&&t[y+1].s<k;)y++;let V=t[y],J=t[(y+1)%t.length],re=y+1<t.length?J.s:r,ie=(k-V.s)/Math.max(1e-6,re-V.s);c[w*3]=We(V.p.x,J.p.x,ie),c[w*3+1]=We(V.p.y,J.p.y,ie),c[w*3+2]=We(V.p.z,J.p.z,ie),d[w]=V.laneW,g[w]=V.shL,x[w]=V.shR,f[w]=V.laneW*V.lanesF+V.shL+V.shR,m[w]=V.lanes,p[w]=V.zone,v[w]=V.tunnel?1:0,_[w]=V.bridge?1:0}for(let w=0;w<a;w++)_[w]=p[w]===1&&c[w*3+1]>40&&bl(c[w*3],c[w*3+2])?1:0;let T=new Float32Array(a*2);for(let w=0;w<a;w++){let k=(w-1+a)%a,V=(w+1)%a,J=c[V*3]-c[k*3],re=c[V*3+2]-c[k*3+2],ie=Math.hypot(J,re)||1;T[w*2]=J/ie,T[w*2+1]=re/ie}for(let w=0;w<3;w++){let V=new Map,J=new Float32Array(a),re=new Float32Array(a),ie=new Float32Array(a);for(let Z=0;Z<a;Z++){let pe=Math.floor(c[Z*3]/40)+","+Math.floor(c[Z*3+2]/40);V.has(pe)||V.set(pe,[]),V.get(pe).push(Z)}let W=0;for(let Z=0;Z<a;Z++){let pe=Math.floor(c[Z*3]/40),Pe=Math.floor(c[Z*3+2]/40),$=-1,he=1e9;for(let Se=-1;Se<=1;Se++)for(let me=-1;me<=1;me++)for(let ke of V.get(pe+Se+","+(Pe+me))||[]){let Re=Math.abs(ke-Z)*l;if(Re=Math.min(Re,r-Re),Re<300)continue;let I=Math.hypot(c[Z*3]-c[ke*3],c[Z*3+2]-c[ke*3+2]);I<he&&(he=I,$=ke)}if($<0)continue;let D=(f[Z]+f[$])/2+1.8;if(he>=D||he<3||Math.abs(c[Z*3+1]-c[$*3+1])>7||Math.abs(T[Z*2]*T[$*2]+T[Z*2+1]*T[$*2+1])<.9)continue;let fe=(D-he)/2+.05;J[Z]+=(c[Z*3]-c[$*3])/he*fe,re[Z]+=(c[Z*3+2]-c[$*3+2])/he*fe,ie[Z]=1,W++}if(!W)break;let ee=40,ne=new Float32Array(a),j=new Float32Array(a);for(let Z=0;Z<a;Z++){let pe=0,Pe=0,$=0;for(let he=-ee;he<=ee;he++){let D=1-Math.abs(he)/(ee+1),Ne=(Z+he+a)%a;pe+=J[Ne]*D,Pe+=re[Ne]*D,$+=D}ne[Z]=pe/$,j[Z]=Pe/$}let xe=new Float32Array(a);for(let Z=0;Z<a;Z++)xe[Z]=Math.hypot(J[Z],re[Z]);for(let Z=0;Z<a;Z++){let pe=Math.hypot(ne[Z],j[Z]);if(pe<1e-5)continue;let Pe=0;for(let $=-ee;$<=ee;$++)Pe=Math.max(Pe,xe[(Z+$+a)%a]*(1-Math.abs($)/(ee+1)));c[Z*3]+=ne[Z]/pe*Pe,c[Z*3+2]+=j[Z]/pe*Pe}}{let w=new Float32Array(a),k=new Float32Array(a),V=70,J=[];for(let ne=-V;ne<=V;ne++)J.push(Math.exp(-(ne*ne)/(2*(V/2.2)**2)));for(let ne=0;ne<a;ne++)w[ne]=c[ne*3+1];for(let ne=0;ne<a;ne++){let j=0,xe=0;for(let Z=-V;Z<=V;Z++){let pe=J[Z+V];j+=w[(ne+Z+a)%a]*pe,xe+=pe}k[ne]=j/xe}for(let ne=0;ne<a;ne++)v[ne]&&(k[ne]=Math.min(k[ne],w[ne]+3)),_[ne]&&(k[ne]=Math.max(k[ne],w[ne]-2));let re=.06*l;for(let ne=0;ne<3;ne++){for(let j=1;j<a*1.2;j++){let xe=(j-1)%a,Z=j%a;k[Z]=Lt(k[Z],k[xe]-re,k[xe]+re)}for(let j=a*1.2;j>0;j--){let xe=Math.ceil(j)%a,Z=(Math.ceil(j)-1+a)%a;k[Z]=Lt(k[Z],k[xe]-re,k[xe]+re)}}let ie=8.5,W=40,ee=new Map;for(let ne=0;ne<a;ne+=2){let j=Math.floor(c[ne*3]/W)+","+Math.floor(c[ne*3+2]/W);ee.has(j)||ee.set(j,[]),ee.get(j).push(ne)}for(let ne=0;ne<1;ne++){let j=new Float32Array(a).fill(-1e9),xe=0;for(let Z=0;Z<a;Z+=2){let pe=Math.floor(c[Z*3]/W),Pe=Math.floor(c[Z*3+2]/W);for(let $=-1;$<=1;$++)for(let he=-1;he<=1;he++)for(let D of ee.get(pe+$+","+(Pe+he))||[]){if(D<=Z)continue;let Ne=(D-Z)*l;if(Ne=Math.min(Ne,r-Ne),Ne<300)continue;let fe=Math.hypot(c[Z*3]-c[D*3],c[Z*3+2]-c[D*3+2]);if(fe>(f[Z]+f[D])/2+4||Math.abs(k[Z]-k[D])>=ie-.5||Math.abs(T[Z*2]*T[D*2]+T[Z*2+1]*T[D*2+1])>.9&&fe>3)continue;let me=v[D]&&!v[Z]||!v[Z]&&k[Z]>k[D]+.5?Z:D,ke=me===Z?D:Z;k[me]<k[ke]+ie&&(j[me]=Math.max(j[me],k[ke]+ie),xe++)}}if(!xe)break;for(let Z=1;Z<a;Z+=2)j[Z]=Math.max(j[Z],Math.min(j[Z-1],j[(Z+1)%a]));for(let Z=0;Z<2;Z++){for(let pe=1;pe<a*1.2;pe++){let Pe=(pe-1)%a,$=pe%a;j[$]=Math.max(j[$],j[Pe]-re)}for(let pe=a*1.2;pe>0;pe--){let Pe=Math.ceil(pe)%a,$=(Math.ceil(pe)-1+a)%a;j[$]=Math.max(j[$],j[Pe]-re)}}for(let Z=0;Z<a;Z++)j[Z]>k[Z]&&(k[Z]=j[Z],v[Z]=0)}for(let ne=0;ne<a;ne++)c[ne*3+1]=k[ne]}for(let w=0;w<a;w++){let k=(w-1+a)%a,V=(w+1)%a,J=c[V*3]-c[k*3],re=c[V*3+1]-c[k*3+1],ie=c[V*3+2]-c[k*3+2],W=Math.hypot(J,re,ie);J/=W,re/=W,ie/=W,h[w*3]=J,h[w*3+1]=re,h[w*3+2]=ie;let ee=Math.hypot(J,ie);u[w*3]=-ie/ee,u[w*3+1]=0,u[w*3+2]=J/ee}let b=new Float32Array(a);for(let w=0;w<a;w++){let k=(w-3+a)%a,V=(w+3)%a,J=Math.atan2(h[k*3],h[k*3+2]),ie=Math.atan2(h[V*3],h[V*3+2])-J;for(;ie>Math.PI;)ie-=2*Math.PI;for(;ie<-Math.PI;)ie+=2*Math.PI;b[w]=ie/(6*l)}let A=40,C=new Map;for(let w=0;w<a;w++){let k=Math.floor(c[w*3]/A)+","+Math.floor(c[w*3+2]/A),V=C.get(k);V||C.set(k,V=[]),V.push(w)}function M(w,k,V=1){let J=Math.floor(w/A),re=Math.floor(k/A),ie=-1,W=1e18;for(let ee=-V;ee<=V;ee++)for(let ne=-V;ne<=V;ne++){let j=C.get(J+ee+","+(re+ne));if(j)for(let xe of j){let Z=c[xe*3]-w,pe=c[xe*3+2]-k,Pe=Z*Z+pe*pe;Pe<W&&(W=Pe,ie=xe)}}return[ie,Math.sqrt(W)]}function S(w,k,V=2){let J=Math.floor(w/A),re=Math.floor(k/A),ie=1e9;for(let W=-V;W<=V;W++)for(let ee=-V;ee<=V;ee++){let ne=C.get(J+W+","+(re+ee));if(ne)for(let j of ne){let xe=c[j*3]-w,Z=c[j*3+2]-k,pe=Math.sqrt(xe*xe+Z*Z)-f[j]*.5-O[j];pe<ie&&(ie=pe)}}return ie}let L={i:0,f:0,s:0,d:0,y:0};function z(w,k,V,J=L){let re=V,ie=1e18;for(let Se=-12;Se<=12;Se++){let me=(V+Se+a)%a,ke=c[me*3]-w,Re=c[me*3+2]-k,I=ke*ke+Re*Re;I<ie&&(ie=I,re=me)}if(ie>400){let Se=M(w,k,2);Se[0]>=0&&(re=Se[0])}let W=h[re*3],ee=h[re*3+2],ne=Math.hypot(W,ee),j=w-c[re*3],xe=k-c[re*3+2],Z=(j*W+xe*ee)/ne,pe=re;Z<0&&(pe=(re-1+a)%a,Z+=l);let Pe=(pe+1)%a,$=Lt(Z/l,0,1),he=We(u[pe*3],u[Pe*3],$),D=We(u[pe*3+2],u[Pe*3+2],$),Ne=We(c[pe*3],c[Pe*3],$),fe=We(c[pe*3+2],c[Pe*3+2],$);return J.i=pe,J.f=$,J.s=(pe+$)*l,J.d=(w-Ne)*he+(k-fe)*D,J.y=We(c[pe*3+1],c[Pe*3+1],$),J}function N(w,k,V=ge()){w=(w%r+r)%r;let J=w/l,re=Math.floor(J)%a,ie=(re+1)%a,W=J-Math.floor(J);return V.set(We(c[re*3],c[ie*3],W)+We(u[re*3],u[ie*3],W)*k,We(c[re*3+1],c[ie*3+1],W),We(c[re*3+2],c[ie*3+2],W)+We(u[re*3+2],u[ie*3+2],W)*k),V}let F=w=>Math.floor((w%r+r)%r/l)%a,O=new Float32Array(a),B=Yy.map(w=>{let[k,V]=M(w.x,w.z,4);if(k<0||V>120)return null;let J=k*l-40,re=w.len/2,ie=Object.assign({},w,{c:J,s0:J-re,s1:J+re,taper:45});for(let W=0;W<a;W++){let ee=W*l,ne=Sl(ie.s0,ie.s0+ie.taper,ee)*(1-Sl(ie.s1-ie.taper,ie.s1,ee));ne>0&&(O[W]=Math.max(O[W],ne*w.w))}return ie}).filter(Boolean);return{n:a,L:r,step:l,P:c,T:h,R:u,W:f,LW:d,SHL:g,SHR:x,LN:m,ZN:p,TUN:v,BRG:_,K:b,PADL:O,PAS:B,nearestIdx:M,roadClear:S,project:z,at:N,idxOf:F,laneCenter:(w,k)=>-f[w]/2+g[w]+d[w]*(k+.5),curve:e}})();function Zt(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Kt(i,e=!0,t=!0){let n=new Ua(i);return e&&(n.wrapS=n.wrapT=Mi),n.anisotropy=Ep,t&&(n.colorSpace=Gt),n.generateMipmaps=!0,n.minFilter=zn,n}function Ss(i,e,t,n,s,r=9e3,o=1.6){i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++){let l=Math.floor(Le(-s,s));i.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`;let c=Le(.6,o);i.fillRect(Le(0,e),Le(0,t),c,c)}}var mt={};function Zy(){{let[i,e]=Zt(512,1024);Ss(e,512,1024,"#3b3c3e",20,9e4,1.6);for(let a=0;a<6;a++)e.fillStyle=`rgba(${Ut()<.5?"20,20,22":"70,70,72"},${Le(.06,.14)})`,e.fillRect(Le(0,480),Le(0,1e3),Le(30,120),Le(40,200));for(let a=0;a<30;a++){e.strokeStyle="rgba(15,15,15,.35)",e.lineWidth=Le(.6,1.4),e.beginPath();let l=Le(0,512),c=Le(0,1024);e.moveTo(l,c);for(let h=0;h<8;h++)l+=Le(-14,14),c+=Le(-20,20),e.lineTo(l,c);e.stroke()}let t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(0,0,0,.25)"),t.addColorStop(.06,"rgba(0,0,0,0)"),t.addColorStop(.94,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=t,e.fillRect(0,0,512,1024),mt.asphalt=Kt(i);let[n,s]=Zt(256,512);Ss(s,256,512,"#808080",90,3e4,2),mt.asphaltBump=Kt(n,!0,!1);let[r,o]=Zt(256,512);Ss(o,256,512,"#d0d0d0",70,12e3,6),mt.asphaltRough=Kt(r,!0,!1)}{let[i,e]=Zt(512,512);Ss(e,512,512,"#9a9893",26,4e4,2);for(let s=0;s<70;s++){let r=Le(0,512),o=Le(2,14),a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,`rgba(40,38,34,${Le(.1,.3)})`),a.addColorStop(Le(.3,1),"rgba(40,38,34,0)"),e.fillStyle=a,e.fillRect(r,0,o,512)}e.fillStyle="rgba(0,0,0,.35)";for(let s=0;s<512;s+=128)e.fillRect(s,0,2,512);mt.concrete=Kt(i);let[t,n]=Zt(256,256);Ss(n,256,256,"#808080",60,14e3,2.5),mt.concreteBump=Kt(t,!0,!1)}{let[i,e]=Zt(256,256);e.fillStyle="#8d949a",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=16)e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,t,256,3),e.fillStyle="rgba(0,0,0,.18)",e.fillRect(0,t+12,256,4);e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,6,256),mt.panel=Kt(i)}{let[i,e]=Zt(128,128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(.7,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),mt.pool=Kt(i,!1);let[n,s]=Zt(128,128),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.6,"rgba(0,0,0,.45)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),mt.blob=Kt(n,!1)}{let[t,n]=Zt(1024,1024);Ss(n,1024,1024,"#57585a",22,5e4,3);for(let c=0;c<40;c++)n.fillStyle=["#6c6d6e","#4d5048","#5f625d","#3f4a3a"][Math.floor(Ut()*4)],n.globalAlpha=.6,n.fillRect(32*6.4+Le(0,110*6.4),32*6.4+Le(0,110*6.4),Le(10,40)*6.4,Le(10,40)*6.4);n.globalAlpha=1,n.fillStyle="#2c2d2f",n.fillRect(0,0,1024,32*6.4),n.fillRect(0,0,32*6.4,1024),n.fillStyle="#8a8a86",n.fillRect(0,32*6.4-4*6.4,1024,4*6.4),n.fillRect(32*6.4-4*6.4,0,4*6.4,1024),n.fillRect(0,0,1024,4*6.4),n.fillRect(0,0,4*6.4,1024),n.strokeStyle="#c9c6b8",n.lineWidth=.18*6.4,n.setLineDash([3*6.4,4*6.4]);for(let c of[11,21])n.beginPath(),n.moveTo(0,c*6.4),n.lineTo(1024,c*6.4),n.stroke(),n.beginPath(),n.moveTo(c*6.4,0),n.lineTo(c*6.4,1024),n.stroke();n.setLineDash([]),n.strokeStyle="#d6b540",n.lineWidth=.25*6.4,n.beginPath(),n.moveTo(0,16*6.4),n.lineTo(1024,16*6.4),n.stroke(),n.beginPath(),n.moveTo(16*6.4,0),n.lineTo(16*6.4,1024),n.stroke(),n.fillStyle="#d8d8d2";for(let c=5;c<28;c+=2)n.fillRect(33*6.4,c*6.4,5*6.4,1*6.4),n.fillRect(c*6.4,33*6.4,1*6.4,5*6.4);mt.city=Kt(t);let[s,r]=Zt(512,512),o=512/160;r.fillStyle="#000",r.fillRect(0,0,512,512);for(let c=0;c<160;c+=12)for(let h of[3,29]){let u=r.createRadialGradient(c*o,h*o,0,c*o,h*o,9*o);u.addColorStop(0,"rgba(255,170,90,.9)"),u.addColorStop(1,"rgba(255,170,90,0)"),r.fillStyle=u,r.fillRect((c-9)*o,(h-9)*o,18*o,18*o);let f=r.createRadialGradient(h*o,c*o,0,h*o,c*o,9*o);f.addColorStop(0,"rgba(255,190,120,.9)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect((h-9)*o,(c-9)*o,18*o,18*o)}for(let c=0;c<26;c++)r.fillStyle=`hsla(${Le(20,220)},80%,70%,${Le(.4,.9)})`,r.fillRect(Le(34,156)*o,(Ut()<.5?34:33)*o,Le(3,9)*o,1.2*o);mt.cityE=Kt(s);let[a,l]=Zt(512,512);Ss(l,512,512,"#77797a",22,3e4,3),l.strokeStyle="rgba(230,200,60,.7)",l.lineWidth=3;for(let c=0;c<512;c+=64)l.beginPath(),l.moveTo(c,0),l.lineTo(c,512),l.stroke();l.fillStyle="rgba(30,30,30,.4)";for(let c=0;c<18;c++)l.fillRect(Le(0,512),Le(0,512),Le(10,90),Le(10,60));mt.port=Kt(a)}{let[e,t]=Zt(256,256),n=t.createImageData(256,256),s=new Float32Array(256*256),r=[];for(let o=0;o<14;o++)r.push([Math.floor(Le(1,9))*(Ut()<.5?-1:1),Math.floor(Le(1,9)),Le(0,6.28),Le(.3,1)/(o*.4+1)]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let c of r)l+=Math.sin((c[0]*a+c[1]*o)/256*6.2832+c[2])*c[3];s[o*256+a]=l}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=s[o*256+(a+1)%256]-s[o*256+(a-1+256)%256],c=s[(o+1)%256*256+a]-s[(o-1+256)%256*256+a],h=-l*2,u=-c*2,f=1,d=Math.hypot(h,u,f),g=(o*256+a)*4;n.data[g]=(h/d*.5+.5)*255,n.data[g+1]=(u/d*.5+.5)*255,n.data[g+2]=(f/d*.5+.5)*255,n.data[g+3]=255}t.putImageData(n,0,0),mt.waterN=Kt(e,!0,!1)}{let[i,e]=Zt(256,64);e.fillStyle="#151516",e.fillRect(0,0,256,64),e.fillStyle="#0b0b0c";for(let t=0;t<256;t+=8)e.fillRect(t,0,4,64);e.fillStyle="#1e1e20",e.fillRect(0,28,256,8),mt.tread=Kt(i)}}function Ky(i,e={}){let t=e.w||1024,n=e.h||384,[s,r]=Zt(t,n);r.fillStyle=e.bg||"#0f6b3c",r.fillRect(0,0,t,n),r.strokeStyle="#fff",r.lineWidth=10,r.strokeRect(14,14,t-28,n-28);let o='"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';i.forEach(l=>{if(l.shield){r.fillStyle=l.color||"#1f5fbf",r.beginPath();let c=l.x,h=l.y,u=l.r||60;r.moveTo(c-u,h-u),r.lineTo(c+u,h-u),r.lineTo(c+u,h+u*.5),r.quadraticCurveTo(c,h+u*1.25,c-u,h+u*.5),r.closePath(),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke(),r.fillStyle="#fff",r.font=`900 ${u*1}px ${o}`,r.textAlign="center",r.textBaseline="middle",r.fillText(l.shield,c,h);return}if(l.arrow){r.fillStyle="#fff";let c=l.x,h=l.y,u=l.s||70;r.beginPath(),r.moveTo(c,h-u),r.lineTo(c+u*.7,h),r.lineTo(c+u*.25,h),r.lineTo(c+u*.25,h+u),r.lineTo(c-u*.25,h+u),r.lineTo(c-u*.25,h),r.lineTo(c-u*.7,h),r.closePath(),r.fill();return}r.fillStyle=l.c||"#fff",r.font=`${l.wt||800} ${l.size||80}px ${o}`,r.textAlign=l.align||"left",r.textBaseline="middle",r.fillText(l.t,l.x,l.y)});let a=Kt(s,!1);return a.anisotropy=Ep,a}function $y(i){let[e,t]=Zt(256,256);return t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,124,0,7),t.fill(),t.strokeStyle="#d0141c",t.lineWidth=26,t.beginPath(),t.arc(128,128,108,0,7),t.stroke(),t.fillStyle="#1b3a9a",t.font='700 120px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(i),128,136),Kt(e,!1)}function Jy(){let[i,e]=Zt(256,128);return e.fillStyle="#f4f4ef",e.fillRect(0,0,256,128),e.strokeStyle="#2c6b3a",e.lineWidth=5,e.strokeRect(4,4,248,120),e.fillStyle="#1e5c30",e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.fillText("\u54C1\u5DDD 59",128,42),e.font='700 64px "Chakra Petch",sans-serif',e.fillText("86-86",140,106),e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.fillText("\u306A",36,96),Kt(i,!1)}var je={lamps:[],tunnelLights:[],mats:{},uniforms:{uLit:{value:1},uWin:{value:1}},chunks:[],blink:null},sn=class{constructor(){this.p=[],this.uv=[],this.ix=[],this.vc=0}quad(e,t,n,s){this.ix.push(e,t,n,e,n,s)}build(){if(!this.vc)return null;let e=new Ct;return e.setAttribute("position",new ht(this.p,3)),e.setAttribute("uv",new ht(this.uv,2)),e.setIndex(this.ix),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function an(i,e,t,n,s=.5,r=1/8,o=!1){let{P:a,R:l,n:c,step:h}=X,u=-1,f=i.vc;for(let g=e;g<=t;g++){let x=g%c,m=n(x);u=m.length;let p=0;for(let v=0;v<m.length;v++){let[_,y]=m[v];v>0&&(p+=Math.hypot(_-m[v-1][0],y-m[v-1][1])),i.p.push(a[x*3]+l[x*3]*_,a[x*3+1]+y,a[x*3+2]+l[x*3+2]*_),o?i.uv.push(g*h*r,p*s):i.uv.push(p*s,g*h*r)}i.vc+=m.length}let d=t-e+1;for(let g=0;g<d-1;g++)for(let x=0;x<u-1;x++){let m=f+g*u+x;i.quad(m,m+1,m+u+1,m+u)}}function vo(i,e,t){let n=[],s=-1;for(let r=i;r<=e;r++){let o=t(r%X.n);o&&s<0&&(s=r),(!o||r===e)&&s>=0&&(n.push([s,o?r:Math.min(r,e)]),s=-1)}return n.filter(r=>r[1]>r[0])}function Du(i,e,t,n,s,r,o=.014){let{P:a,R:l,n:c,step:h}=X;for(let u=e;u<t;u++){let f=u%c,d=(u+1)%c,g=(u+.5)*h,x=n(f),m=n(d);if(x==null||m==null||r&&!r(g))continue;let p=i.vc;for(let[v,_]of[[f,x],[d,m]])for(let y of[-s/2,s/2])i.p.push(a[v*3]+l[v*3]*(_+y),a[v*3+1]+o,a[v*3+2]+l[v*3+2]*(_+y)),i.uv.push(0,0);i.vc+=4,i.ix.push(p,p+1,p+3,p,p+3,p+2)}}function jy(){let i=je.mats;mt.asphalt.repeat.set(1,1),i.road=new Ke({map:mt.asphalt,bumpMap:mt.asphaltBump,bumpScale:.6,roughnessMap:mt.asphaltRough,roughness:1,metalness:0,side:Yt,envMapIntensity:.35}),i.line=new Ke({color:15263970,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2236962}),i.lineY=new Ke({color:14723356,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2233600}),i.concrete=new Ke({map:mt.concrete,bumpMap:mt.concreteBump,bumpScale:.5,roughness:.92,side:Yt,color:14210768}),i.deck=new Ke({map:mt.concrete,roughness:.95,color:9079172,side:Yt}),i.tunnel=new Ke({map:mt.panel,roughness:.55,color:14999764,side:Yt,envMapIntensity:.4}),i.tunnelTop=new Ke({color:4872764,roughness:1,side:Yt}),i.panel=new Ke({map:mt.panel,roughness:.6,metalness:.3,side:Yt}),i.glass=new Ke({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.22,side:Yt,depthWrite:!1}),i.steel=new Ke({color:10199462,roughness:.45,metalness:.65}),i.darkSteel=new Ke({color:4869972,roughness:.5,metalness:.6}),i.white=new Ke({color:15330284,roughness:.5,metalness:.2}),i.lampHead=new Dt({color:16777215}),i.pool=new Dt({map:mt.pool,transparent:!0,blending:fs,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),i.blob=new Dt({map:mt.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i.reflector=new Dt({color:16756768}),i.cableLight=new Dt({color:16777215}),i.aviation=new Dt({color:16719888})}function Qy(i){let{n:e,P:t,W:n,SHL:s,SHR:r,LW:o,LN:a,TUN:l,ZN:c}=X,h=je.mats,u=X.PADL,f=260,d=p=>t[p*3+1],g=p=>-We(1.9,d(p)+.4,Sl(9.5,5.5,d(p))),x=p=>(c[p]===0||c[p]===3)&&!l[p]&&u[p]<.3&&Math.sin(p*X.step/230+1.3)+Math.sin(p*X.step/97)*.5>.2,m=p=>!l[p]&&!x(p);for(let p=0;p*f<e;p++){let v=p*f,_=Math.min(e,v+f),y=new sn,T=new sn,b=new sn,A=new sn,C=new sn,M=new sn,S=new sn,L=new sn,z=new sn,N=new sn;an(y,v,_,O=>[[-n[O]/2-u[O]-.25,0],[n[O]/2+.25,0]],1/16,1/16);for(let O=0;O<y.uv.length;O+=2)y.uv[O]=O/2%2===0?0:1;for(let[O,B]of vo(v,_,H=>!l[H]))an(T,O,B,H=>{let w=-n[H]/2-u[H];return[[w+.02,0],[w-.1,.12],[w-.16,.3],[w-.24,1.05]]},.5,1/8,!0),an(T,O,B,H=>{let w=-n[H]/2-u[H];return[[w-.24,1.05],[w-.58,1.05]]},.5,1/8,!0),an(T,O,B,H=>{let w=n[H]/2;return[[w-.02,0],[w+.1,.12],[w+.16,.3],[w+.24,1.05]]},.5,1/8,!0),an(T,O,B,H=>{let w=n[H]/2;return[[w+.24,1.05],[w+.58,1.05]]},.5,1/8,!0),an(T,O,B,H=>[[-n[H]/2-u[H]-.58,1.05],[-n[H]/2-u[H]-.58,g(H)]],.5,1/8,!0),an(T,O,B,H=>[[n[H]/2+.58,1.05],[n[H]/2+.58,g(H)]],.5,1/8,!0);for(let[O,B]of vo(v,_,H=>d(H)>5))an(b,O,B,H=>[[-n[H]/2-u[H]-.58,-1.9],[-n[H]/2-u[H]+.6,-2.4],[n[H]/2-.6,-2.4],[n[H]/2+.58,-1.9]],.25,1/10);for(let[O,B]of vo(v,_,H=>l[H]))an(A,O,B,H=>{let w=-n[H]/2;return[[w+.02,0],[w-.25,.9],[w-.6,1.2],[w-.6,5.4],[w+.2,6.5]]},.5,1/4),an(A,O,B,H=>{let w=n[H]/2;return[[w-.02,0],[w+.25,.9],[w+.6,1.2],[w+.6,5.4],[w-.2,6.5]]},.5,1/4),an(A,O,B,H=>[[-n[H]/2+.2,6.5],[n[H]/2-.2,6.5]],.5,1/4),an(C,O,B,H=>[[-n[H]/2-1.6,7.6],[n[H]/2+1.6,7.6]]),an(T,O,B,H=>[[-n[H]/2-1.6,7.6],[-n[H]/2-1.6,-d(H)-.4]],.5,1/8,!0),an(T,O,B,H=>[[n[H]/2+1.6,7.6],[n[H]/2+1.6,-d(H)-.4]],.5,1/8,!0);for(let[O,B]of vo(v,_,x))for(let H of[-1,1])an(M,O,B,w=>[[H*(n[w]/2+.45),1.05],[H*(n[w]/2+.45),2.7]],.6,1/4),an(S,O,B,w=>[[H*(n[w]/2+.45),2.7],[H*(n[w]/2+.45+.4),4.2]]);for(let[O,B]of vo(v,_,m))for(let H of[-1,1])for(let w of[1.35,1.7])an(N,O,B,k=>{let V=n[k]/2+(H<0?u[k]:0);return[[H*(V+.3),w],[H*(V+.3),w+.09],[H*(V+.36),w+.09]]});Du(L,v,_,O=>-n[O]/2+s[O]-.1,.18),Du(L,v,_,O=>n[O]/2-r[O]+.1,.18);for(let O=1;O<3;O++)Du(L,v,_,B=>a[B]>O?-n[B]/2+s[B]+o[B]*O:null,.15,B=>B%20<8);let F=(O,B,H=!0,w=!0)=>{let k=O.build();if(!k)return;let V=new Ze(k,B);V.castShadow=H,V.receiveShadow=w,i.add(V)};F(y,h.road,!1),F(T,h.concrete),F(b,h.deck),F(A,h.tunnel),F(C,h.tunnelTop),F(M,h.panel),F(S,h.glass,!1,!1),F(L,h.line,!1),F(N,h.steel),F(z,h.lineY,!1)}for(let p=0;p<e;p++){let v=l[p],_=l[(p+1)%e];if(v!==_){let y=v?p:(p+1)%e,T=n[y],b=new dr;b.moveTo(-T/2-2.2,-.3),b.lineTo(T/2+2.2,-.3),b.lineTo(T/2+2.2,8.6),b.lineTo(-T/2-2.2,8.6),b.closePath();let A=new Wi;A.moveTo(-T/2-.6,0),A.lineTo(-T/2-.6,5.4),A.lineTo(-T/2+.2,6.5),A.lineTo(T/2-.2,6.5),A.lineTo(T/2+.6,5.4),A.lineTo(T/2+.6,0),A.closePath(),b.holes.push(A);let C=new fo(b,{depth:.8,bevelEnabled:!1}),M=new Ze(C,h.concrete);M.castShadow=M.receiveShadow=!0;let S=ge(t[y*3],t[y*3+1],t[y*3+2]),L=Math.atan2(X.T[y*3],X.T[y*3+2]);M.position.copy(S),M.rotation.y=L,M.scale.x=-1,v||M.position.addScaledVector(ge(X.T[y*3],0,X.T[y*3+2]),-.8),i.add(M)}}}function Xt(i,e,t,n=!0,s=!0){if(!t.length)return null;let r=new gs(i,e,t.length),o=new wt;return t.forEach((a,l)=>{o.position.copy(a.p),o.rotation.set(a.rx||0,a.ry||0,a.rz||0),o.scale.copy(a.s||ge(1,1,1)),o.updateMatrix(),r.setMatrixAt(l,o.matrix),a.c&&r.setColorAt(l,a.c)}),r.castShadow=n,r.receiveShadow=s,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r}var pp=[new ye(4.2,2.3,.9),new ye(3.4,3.6,4)];function ev(i){let{n:e,P:t,W:n,T:s,TUN:r,ZN:o,step:a}=X,l=je.mats,c=X.PADL,h=N=>Math.atan2(s[N*3],s[N*3+2]),u=(N,F,O=0)=>ge(t[N*3]+X.R[N*3]*F,t[N*3+1]+O,t[N*3+2]+X.R[N*3+2]*F),f={0:null,1:null};for(let N of[0,1]){let F=N?11:8.5,O=new Ln(.08,.13,F,8);O.translate(0,F/2,0);let B=new Ln(.06,.06,2.2,6);B.rotateZ(Math.PI/2),B.translate(1,F,0),f[N]=fl([O,B])}let d={0:[],1:[]},g=[],x=[],m=[],p=38,v=1;for(let N=10;N<X.L-5;N+=p){let F=X.idxOf(N);if(r[F])continue;let O=Tr[o[F]].lamp;v=-v;for(let B of O?[v,-v]:[v]){let H=O?X.idxOf(N+(B===v?0:p/2)):F;if(r[H])continue;let w=O?11:8.5,k=n[H]+(B<0?2*c[H]:0),V=u(H,B*(k/2+.4),1.05),J=h(H);d[O].push({p:V,ry:J+(B>0?Math.PI/2:-Math.PI/2)});let re=u(H,B*(k/2+.4-2),1.05+w-.1);g.push({p:re,ry:J,c:pp[O]});let ie=u(H,B*(k/2-2.8),.03);x.push({p:ie,rx:-Math.PI/2,s:ge(16,16,1),c:new ye().copy(pp[O]).multiplyScalar(.12)}),je.lamps.push({s:H*a,p:re,col:O?new ye(14673919):new ye(16757866),z:O})}}let _=[];for(let N=0;N<X.L;N+=6){let F=X.idxOf(N);if(r[F])for(let O of[-1,1]){let B=u(F,O*(n[F]/2+.1),6.2);_.push({p:B,ry:h(F),rz:O*.6,c:new ye(5,2.6,.8)}),Math.round(N/6)%2===0&&(x.push({p:u(F,O*(n[F]/2-2),.03),rx:-Math.PI/2,s:ge(9,9,1),c:new ye(.5,.26,.08)}),je.lamps.push({s:F*a,p:B,col:new ye(16752704),z:2,tunnel:!0}))}}for(let N of[0,1]){let F=Xt(f[N],l.steel,d[N]);F&&i.add(F)}let y=new Fe(.45,.14,.9),T=Xt(y,l.lampHead,g,!1,!1);i.add(T);let b=Xt(new Fe(.18,.12,1.6),l.lampHead,_,!1,!1);b&&i.add(b),je.poolMesh=Xt(new Ot(1,1),l.pool,x,!1,!1),i.add(je.poolMesh),je.poolMesh.renderOrder=2;let A=[];for(let N=0;N<X.L;N+=10){let F=X.idxOf(N);if(!r[F])for(let O of[-1,1])A.push({p:u(F,O*(n[F]/2+(O<0?c[F]:0)+.3),1.12),ry:h(F)})}i.add(Xt(new Fe(.06,.06,.03),l.reflector,A,!1,!1));let C=[],M=[];for(let N=0;N<X.L;N+=30){let F=X.idxOf(N),O=t[F*3+1];if(O<7.5||X.BRG[F])continue;let B=h(F),H=O-2.4+1,w=n[F]+c[F],k=-c[F]/2,V=w>11;for(let J of V?[k-w*.3,k+w*.3]:[k])C.push({p:u(F,J,-O-1),ry:B,s:ge(V?1.8:2.4,H,V?1.8:2.4)});M.push({p:u(F,k,-3.1),ry:B,s:ge(w+.8,1.3,2.2)})}let S=new Fe(1,1,1),L=S.clone().translate(0,.5,0);i.add(Xt(L,l.concrete,C)),i.add(Xt(S,l.concrete,M));let z=[];for(let N=0;N<X.L;N+=4){let F=X.idxOf(N);if(r[F])continue;let O=(o[F]===0||o[F]===3)&&c[F]<.3&&Math.sin(F*a/230+1.3)+Math.sin(F*a/97)*.5>.2;if(!(!O&&Math.round(N/4)%2))for(let B of[-1,1])z.push({p:u(F,B*(n[F]/2+(B<0?c[F]:0)+(O?.5:.33)),1.05),ry:h(F),s:ge(.12,O?3.2:.75,.12)})}i.add(Xt(L,l.darkSteel,z)),tv(i),nv(i),lv(i)}function tv(i){let{n:e,P:t,W:n,BRG:s,step:r}=X,o=je.mats,a=-1,l=-1;for(let C=0;C<e;C++)s[C]&&(a<0&&(a=C),l=C);if(a<0)return;let c=a*r,h=l*r,u=h-c,f=c+u*.22,d=c+u*.78,g=n[a]/2+3.2,x=C=>X.at(C,0).y,m=72,p=[],v=[];for(let C of[f,d]){let M=X.idxOf(C),S=Math.atan2(X.T[M*3],X.T[M*3+2]),L=t[M*3+1];for(let z of[-1,1]){let N=X.at(C,z*g);N.y=-1,p.push({p:N,ry:S,s:ge(3.2,L+m+1,3.6)})}for(let z of[-6,30,62,m-2]){let N=X.at(C,0);N.y=L+z,v.push({p:N,ry:S,s:ge(g*2,z<0?4:3,2.6)})}}let _=new Fe(1,1,1).translate(0,.5,0),y=new Fe(1,1,1);i.add(Xt(_,o.white,p)),i.add(Xt(y,o.white,v));let T=C=>{if(C<f){let S=(C-(c-30))/(f-(c-30));return We(2,m,S*S)}if(C>d){let S=(h+30-C)/(h+30-d);return We(2,m,S*S)}let M=(C-f)/(d-f);return m-62*4*M*(1-M)},b=[],A=[];for(let C of[-1,1]){let M=[];for(let z=c-30;z<=h+30;z+=6){let N=X.at(z,C*g);N.y=x(z)+T(z),M.push(N),b.push({p:N.clone().add(ge(0,.7,0))})}let S=new Wa(new fr(M),300,.55,8),L=new Ze(S,o.white);L.castShadow=!0,i.add(L);for(let z=c+6;z<h-6;z+=12){let N=X.at(z,C*g),F=x(z),O=T(z);N.y=F,A.push({p:N,s:ge(.12,O,.12)})}}i.add(Xt(_,o.steel,A)),je.cableLights=Xt(new _s(.35,6,4),o.cableLight,b,!1,!1),i.add(je.cableLights),je.extraAviation=[];for(let C of[f,d])for(let M of[-1,1]){let S=X.at(C,M*g);S.y=x(C)+m+1.5,je.extraAviation.push({p:S})}}function nv(i){let{P:e,W:t,T:n,n:s,step:r}=X,o=je.mats,a=(g,x,m=220)=>{let[p,v]=X.nearestIdx(g,x,4);return p<0||v>80?null:p*r-m},l=(g,x="#1f5fbf")=>({shield:g,x:110,y:150,color:x}),c=[{s:a(8,-1674),lines:[l("C1"),{t:"\u9280\u5EA7",x:220,y:120,size:96},{t:"GINZA",x:222,y:210,size:46,wt:600},{t:"\u4EAC\u6A4B",x:560,y:120,size:96},{t:"KYOBASHI",x:562,y:210,size:46,wt:600},{arrow:1,x:930,y:170},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA \u5185\u56DE\u308A",x:220,y:300,size:54,wt:700}]},{s:a(1379,-4307),lines:[l("6"),{t:"\u5411\u5CF6",x:220,y:120,size:96},{t:"\u7BB1\u5D0E",x:500,y:120,size:96},{t:"MUKOJIMA / HAKOZAKI",x:222,y:210,size:40,wt:600},{t:"\u6C5F\u6238\u6A4BJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(103,-5675),lines:[l("5"),{t:"\u6C60\u888B",x:220,y:120,size:96},{t:"IKEBUKURO",x:222,y:210,size:46,wt:600},{t:"\u7AF9\u6A4BJCT",x:560,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1412,-4584),lines:[l("4"),{t:"\u65B0\u5BBF",x:220,y:120,size:96},{t:"SHINJUKU",x:222,y:210,size:46,wt:600},{t:"\u4E09\u5B85\u5742JCT",x:520,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1951,-2607),lines:[l("3"),{t:"\u6E0B\u8C37",x:220,y:120,size:96},{t:"SHIBUYA",x:222,y:210,size:46,wt:600},{t:"\u971E\u304C\u95A2",x:520,y:120,size:90},{t:"\u8C37\u753AJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-233,-801),lines:[l("1"),{t:"\u7FBD\u7530",x:220,y:120,size:100},{t:"HANEDA",x:222,y:210,size:46,wt:600},{t:"\u6A2A\u6D5C",x:560,y:120,size:96},{t:"1\u53F7\u7FBD\u7530\u7DDA \u4E0B\u308A",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1062,4140),lines:[l("B"),{t:"\u6E7E\u5CB8\u7DDA",x:220,y:120,size:96},{t:"\u6709\u660E",x:600,y:120,size:96},{t:"WANGAN / ARIAKE",x:222,y:210,size:44,wt:600},{t:"\u662D\u548C\u5CF6JCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-430,3796),lines:[l("B"),{t:"\u6709\u660E",x:220,y:120,size:96},{t:"\u845B\u897F",x:520,y:120,size:96},{t:"ARIAKE / KASAI",x:222,y:210,size:44,wt:600},{t:"\u6771\u4EAC\u6E2F\u30C8\u30F3\u30CD\u30EB",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(1966,1122),lines:[l("11"),{t:"\u829D\u6D66",x:220,y:120,size:96},{t:"\u90FD\u5FC3",x:520,y:120,size:96},{t:"SHIBAURA / TOSHIN",x:222,y:210,size:40,wt:600},{t:"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]}].filter(g=>g.s!=null);for(let g=0;g<X.n;g++){if(!X.TUN[g]||X.TUN[(g-1+X.n)%X.n])continue;let x=0;for(;x<2e3&&X.TUN[(g+x)%X.n];)x++;x*r>300&&c.push({s:g*r-160,lines:[{t:"\u3053\u306E\u5148 \u30C8\u30F3\u30CD\u30EB",x:512,y:130,size:92,align:"center"},{t:"\u70B9\u706F\u305B\u3088",x:512,y:260,size:80,align:"center",c:"#ffe14a"}],bg:"#121212"})}let h=new Fe(.35,1,.35).translate(0,.5,0),u=new Fe(1,.5,.5);for(let g of c){let x=X.idxOf(g.s),m=t[x],p=Math.atan2(n[x*3],n[x*3+2]),v=new At;v.position.set(e[x*3],e[x*3+1],e[x*3+2]),v.rotation.y=p;for(let C of[-1,1]){let M=new Ze(h,o.steel);M.scale.y=8.4,M.position.set(-C*(m/2+.9),1.05,0),M.castShadow=!0,v.add(M)}let _=new Ze(u,o.steel);_.scale.x=m+2.2,_.position.set(0,8.9,0),_.castShadow=!0,v.add(_);let y=Math.min(m-1,9.5),T=y*.375,b=new Ze(new Ot(y,T),new Ke({map:Ky(g.lines,{bg:g.bg}),roughness:.5,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));b.material.userData.sign=!0,je.signMats=je.signMats||[],je.signMats.push(b.material),b.position.set(0,8.9-T/2+.6,-.3),b.rotation.y=Math.PI,b.castShadow=!0;let A=new Ze(new Ot(y,T),o.darkSteel);A.position.copy(b.position),A.position.z+=.05,v.add(b,A),i.add(v)}let f={};for(let g=260;g<X.L;g+=700){let x=X.idxOf(g);if(X.TUN[x])continue;let m=Tr[X.ZN[x]].limit;f[m]||(f[m]=new Ke({map:$y(m),transparent:!0,alphaTest:.5,roughness:.5}));let p=Math.atan2(n[x*3],n[x*3+2]),v=new At;v.position.set(e[x*3]+X.R[x*3]*(-d(x)-.4),e[x*3+1]+1.05,e[x*3+2]+X.R[x*3+2]*(-d(x)-.4)),v.rotation.y=p;let _=new Ze(h,o.steel);_.scale.set(.3,3.2,.3),v.add(_);let y=new Ze(new Ga(.6,24),f[m]);y.position.set(0,3.6,-.06),y.rotation.y=Math.PI,v.add(y),i.add(v)}function d(g){return t[g]/2+X.PADL[g]}}var wl=(i,e)=>e>1200||i>600&&e>-1800?"port":"city";function iv(i){let e=je.mats,t=Un;e.city=new Ke({map:mt.city,roughness:.95,emissiveMap:mt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new Ke({map:mt.port,roughness:.95,color:12303291});let n={city:new sn,port:new sn},s=new sn,r=(d,g,x,m,p)=>{let v=n[d],_=v.vc,y=d==="city"?160:64;for(let[T,b]of[[g,x],[m,x],[m,p],[g,p]])v.p.push(T,0,b),v.uv.push(T/y,-b/y);v.vc+=4,v.ix.push(_,_+2,_+1,_,_+3,_+2)},o=(d,g,x,m)=>{let p=s.vc;for(let[v,_,y]of[[d,0,g],[x,0,m],[x,-3,m],[d,-3,g]])s.p.push(v,_,y),s.uv.push(0,0);s.vc+=4,s.ix.push(p,p+1,p+2,p,p+2,p+3)},a=t.cell,l=t.x0+t.nx*a,c=t.z0+t.nz*a;for(let d=0;d<t.nz;d++){let g=0;for(;g<t.nx;){let x=bo[d*t.nx+g],m=g;for(;m<t.nx&&bo[d*t.nx+m]===x;)m++;if(!x){let p=g;for(let v=g;v<=m;v++){let _=v<m?wl(t.x0+(v+.5)*a,t.z0+(d+.5)*a):null,y=wl(t.x0+(p+.5)*a,t.z0+(d+.5)*a);(v===m||_!==y)&&(r(y,t.x0+p*a,t.z0+d*a,t.x0+v*a,t.z0+(d+1)*a),p=v)}for(let v=g;v<m;v++){let _=t.x0+v*a,y=t.z0+d*a;d>0&&bo[(d-1)*t.nx+v]&&o(_,y,_+a,y),d<t.nz-1&&bo[(d+1)*t.nx+v]&&o(_+a,y+a,_,y+a)}g>0&&o(t.x0+g*a,t.z0+(d+1)*a,t.x0+g*a,t.z0+d*a),m<t.nx&&o(t.x0+m*a,t.z0+d*a,t.x0+m*a,t.z0+(d+1)*a)}g=m}}r("city",t.x0-2e4,t.z0-2e4,t.x0,c+2e4),r("city",t.x0,t.z0-2e4,l+2e4,t.z0),r("city",l,t.z0,l+2e4,-2e3);for(let d of[e.city,e.port])Object.assign(d,{stencilWrite:!0,stencilRef:1,stencilFunc:Kh,stencilFail:Cn,stencilZFail:Cn,stencilZPass:Cn});{let d=X.n,g=X.P,x=X.R,m=X.W,p=new Uint8Array(d);for(let A=0;A<d;A++)if(g[A*3+1]<.8&&!X.TUN[A])for(let C=-3;C<=3;C++)p[(A+C+d)%d]=1;let v=new sn,_=new sn,y=(A,C)=>{let M=C<0?m[A]/2+X.PADL[A]+1.3:m[A]/2+1.3;return[g[A*3]+x[A*3]*M*C,g[A*3+2]+x[A*3+2]*M*C]};for(let A=0;A<d;A++){let C=(A+1)%d;if(!p[A]||!p[C])continue;let[M,S]=y(A,-1),[L,z]=y(A,1),[N,F]=y(C,-1),[O,B]=y(C,1),H=v.vc;v.p.push(M,.04,S,L,.04,z,O,.04,B,N,.04,F);for(let re=0;re<4;re++)v.uv.push(0,0);v.vc+=4,v.ix.push(H,H+1,H+2,H,H+2,H+3);let w=Math.min(g[A*3+1],0)-.6,k=Math.min(g[C*3+1],0)-.6,V=A*X.step/6,J=C*X.step/6;for(let[re,ie,W,ee]of[[M,S,N,F],[L,z,O,B]])w>-.2&&k>-.2||(H=_.vc,_.p.push(re,0,ie,W,0,ee,W,k,ee,re,w,ie),_.uv.push(V,0,J,0,J,-k/6,V,-w/6),_.vc+=4,_.ix.push(H,H+1,H+2,H,H+2,H+3))}let T=v.build();if(T){let A=new Ze(T,new Dt({colorWrite:!1,depthWrite:!1,depthTest:!1,side:Yt,stencilWrite:!0,stencilRef:1,stencilFunc:ma,stencilZPass:il,stencilFail:il,stencilZFail:il}));A.renderOrder=-100,A.frustumCulled=!1,i.add(A)}let b=_.build();if(b){b.computeVertexNormals();let A=new Ze(b,e.deck);A.receiveShadow=!0,i.add(A)}}for(let d of["city","port"]){let g=n[d].build();if(g){let x=new Ze(g,d==="city"?e.city:e.port);x.receiveShadow=!0,i.add(x)}}let h=s.build();h&&i.add(new Ze(h,e.deck)),mt.waterN.repeat.set(260,260),e.water=new Ke({color:529952,roughness:.14,metalness:0,normalMap:mt.waterN,normalScale:new ue(.18,.18),envMapIntensity:1}),Object.assign(e.water,{stencilWrite:!0,stencilRef:1,stencilFunc:Kh,stencilFail:Cn,stencilZFail:Cn,stencilZPass:Cn});let u=new Ot(4e4,4e4);u.rotateX(-Math.PI/2);let f=new Ze(u,e.water);f.position.y=-.6,f.receiveShadow=!0,i.add(f),je.water=f}function mp(i){let e=je.uniforms,t=new Ke(Object.assign({roughness:.75,metalness:.05,color:16777215},i));return t.onBeforeCompile=n=>{n.uniforms.uLit=e.uLit,n.uniforms.uWin=e.uWin,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += wc * litA * uWin * (0.55 + hh*0.9);`)},t}function sv(i){let e=Hy.density,t=new Set;for(let m=0;m<X.n;m+=8){let p=Math.floor(X.P[m*3]/100),v=Math.floor(X.P[m*3+2]/100);for(let _=-6;_<=6;_++)for(let y=-6;y<=6;y++)_*_+y*y<=36&&t.add(p+_+","+(v+y))}let n=600,s=new Map,r=(m,p,v,_,y,T,b,A=0)=>{let C=m+Math.floor(p/n)+","+Math.floor(v/n),M=s.get(C);M||s.set(C,M={kind:m,list:[]}),M.list.push({p:ge(p,0,v),s:ge(_,y,T),c:b,ry:A})},o=[],a=[9210502,10130570,7304828,5595243,11051930,8094601,4871520,11841702,3950160,9345700],l=Un,c=qu==="full"?.62:.85;for(let m=l.x0-600;m<l.x0+l.nx*l.cell;m+=32)for(let p=l.z0-600;p<l.z0+l.nz*l.cell;p+=32){let v=Math.floor(m/32),_=Math.floor(p/32),y=m+16+Le(-2,2),T=p+16+Le(-2,2),b=wl(y,T),A=t.has(Math.floor(m/100)+","+Math.floor(p/100));if(b==="city"){if((v%5+5)%5===0||(_%5+5)%5===0||Ut()>e*c*(A?.92:.05)||!si(y,T)||!si(y+12,T+12)||!si(y-12,T-12))continue;let C=Le(17,29),M=Le(17,29);if(X.roadClear(y,T)<Math.max(C,M)*.72+5)continue;let S=Math.min(Math.hypot(y-500,T+3900)/1400,Math.hypot(y-200,T+2300)/900,Math.hypot(y+900,T-300)/1100),L=26+190*Math.exp(-S),z=Le(.25,1)*L;Ut()<.06&&(z*=1.6),z=Math.max(8,z),r("city",y,T,C,z,M,new ye(a[Math.floor(Ut()*a.length)]).multiplyScalar(Le(.75,1.1))),z>24&&Ut()<.6&&r("city",y+Le(-4,4),T+Le(-4,4),Le(4,9),Le(2.5,4.5),Le(4,9),new ye(7039851),0),z>26&&Ut()<.35&&r("city",y,T,C*.66,z+Le(6,26),M*.66,new ye(a[Math.floor(Ut()*a.length)])),z>95&&o.push(ge(y+C/2-1,z+.6,T+M/2-1),ge(y-C/2+1,z+.6,T-M/2+1))}else{if(v&1||_&1||Ut()>.7*Math.max(.55,e)*c*(A?1:.25))continue;let C=Le(30,56),M=Le(24,44),S=Le(8,24);if(!si(y,T)||!si(y+C/2,T+M/2)||!si(y-C/2,T-M/2)||X.roadClear(y,T)<Math.max(C,M)*.72+6)continue;r("port",y,T,C,S,M,new ye([12172479,10465469,13222836,8885923,13817044][Math.floor(Ut()*5)]))}}let h=mp({roughness:.7}),u=mp({roughness:.85});je.mats.city_b=h;let f=new Fe(1,1,1).translate(0,.5,0);for(let m of s.values()){let p=Xt(f,m.kind==="city"?h:u,m.list);i.add(p)}let d=[];for(let m=0;m<400&&d.length<50*Math.max(.5,e);m++){let p=Le(-1500,3e3),v=Le(1500,9e3),_=Le(9,18);wl(p,v)!=="port"||!si(p,v)||!si(p+_,v+_)||!si(p-_,v-_)||X.roadClear(p,v)<30||d.push({p:ge(p,0,v),s:ge(_,Le(10,20),_),c:new ye(14211282)})}i.add(Xt(new Ln(1,1,1,24).translate(0,.5,0),new Ke({color:16777215,roughness:.6,metalness:.3}),d));let g=[];for(let m=2600;m<7e3;m+=240)!si(450,m)||X.roadClear(450,m)<60||g.push({p:ge(450,0,m),s:ge(4,48,4)},{p:ge(450,0,m+30),s:ge(4,48,4)},{p:ge(480,46,m+15),s:ge(90,4,36)});i.add(Xt(new Fe(1,1,1).translate(0,.5,0),new Ke({color:12595242,roughness:.6}),g));let x=o.map(m=>({p:m})).concat(je.extraAviation||[]);je.blink=Xt(new _s(.6,6,4),je.mats.aviation,x,!1,!1),je.blink&&i.add(je.blink)}var Wt={};function rv(){let i=new kt({side:un,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ye},uHor:{value:new ye},uBot:{value:new ye},uSunDir:{value:ge(0,1,0)},uSunCol:{value:new ye},uSunSize:{value:4e-4},uStars:{value:0},uGlow:{value:0},uGlowCol:{value:new ye(1,.55,.25)},uMoon:{value:0},uClouds:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop,uHor,uBot,uSunDir,uSunCol,uGlowCol; uniform float uSunSize,uStars,uGlow,uMoon,uClouds,uTime; varying vec3 vDir;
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
      }`});Wt.mat=i,Wt.mesh=new Ze(new _s(1,48,24),i),Wt.mesh.frustumCulled=!1,Wt.mesh.renderOrder=-10,Vt.add(Wt.mesh),Wt.envScene=new io;let e=new Ze(new _s(100,32,16),i);Wt.envScene.add(e),Wt.envLights=new At,Wt.envScene.add(Wt.envLights);let t=new Dt({color:new ye(3,1.8,.9)});for(let s=0;s<40;s++){let r=Ut()*Math.PI*2,o=new Ze(new Fe(Le(3,10),Le(1,6),1),t);o.position.set(Math.cos(r)*60,Le(-1,6),Math.sin(r)*60),o.lookAt(0,o.position.y,0),Wt.envLights.add(o)}let n=new Dt({color:new ye(6,4,2.4)});for(let s=0;s<6;s++){let r=new Ze(new Fe(2,.5,6),n);r.position.set(Le(-20,20),30,Le(-30,30)),Wt.envLights.add(r)}Wt.pmrem=new lr(ln)}function ov(i){let[e,t]=Zt(512,256);return t.fillStyle="#0f6b3c",t.fillRect(0,0,512,256),t.strokeStyle="#fff",t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle="#1f5fbf",t.fillRect(28,40,150,150),t.fillStyle="#fff",t.font='900 130px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",103,120),t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="left",t.fillText(i.replace("PA",""),200,100),t.font='800 54px "Chakra Petch",sans-serif',t.fillText("PA",200,180),Kt(e,!1)}function av(i){let[e,t]=Zt(1024,128);return t.fillStyle="#f3f1ea",t.fillRect(0,0,1024,128),t.fillStyle="#0f6b3c",t.fillRect(0,0,1024,18),t.fillRect(0,110,1024,18),t.fillStyle="#163a2a",t.font='900 70px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i+"\u3000\u58F2\u5E97\u30FB\u30C8\u30A4\u30EC",512,66),Kt(e,!1)}function lv(i){let e=je.mats,{W:t,PADL:n}=X,s=_=>{let y=X.idxOf(_);return Math.atan2(X.T[y*3],X.T[y*3+2])},r=(_,y,T=0)=>{let b=X.at(_,y);return b.y+=T,b},o=new sn,a={},l=[],c=[],h=[],u=[],f=["sedan","kei","van","taxi","sedan","kei"],d=new Ke({color:15328989,roughness:.8}),g=new Ke({color:4935765,roughness:.6,metalness:.4}),x=new Ke({color:2240568,roughness:.1,metalness:.3,emissive:16767400,emissiveIntensity:0});je.paGlass=x;for(let _ of X.PAS){let y=_.s0+_.taper+4,T=_.s1-_.taper-4,b=ie=>-t[X.idxOf(ie)]/2-n[X.idxOf(ie)],A=Math.min(60,(T-y)*.32),C=_.c-A/2,M=_.c+A/2;for(let ie=y;ie<=T;ie+=2.6){let W=b(ie),ee=W+6.8,ne=W+11.8,j=r(ie-.06,ee,.016),xe=r(ie+.06,ee,.016),Z=r(ie+.06,ne,.016),pe=r(ie-.06,ne,.016),Pe=o.vc;for(let $ of[j,xe,Z,pe])o.p.push($.x,$.y,$.z),o.uv.push(0,0);if(o.vc+=4,o.ix.push(Pe,Pe+1,Pe+2,Pe,Pe+2,Pe+3),ie+2.6<=T&&Ut()<.42){let $=f[Math.floor(Ut()*f.length)],he=Hu[$],D=r(ie+1.3,W+6.8+he.L/2+.3,0);(a[$]=a[$]||[]).push({p:D,ry:s(ie)+Math.PI/2*(Ut()<.5?1:-1),c:new ye(Tl[Math.floor(Ut()*Tl.length)])})}}let S=s(_.c),L=b(_.c),z=new At;z.position.copy(r(_.c,L+3.3,0)),z.rotation.y=S;let N=5.6,F=new Ze(new Fe(N,4.6,A),d);F.position.y=2.3,F.castShadow=F.receiveShadow=!0;let O=new Ze(new Ot(A*.86,2.4),x);O.position.set(-N/2-.01,1.5,0),O.rotation.y=-Math.PI/2;let B=new Ze(new Fe(N+3.2,.3,A+2),g);B.position.set(-1.4,4.75,0),B.castShadow=!0;let H=new Ze(new Ot(A*.9,.9),new Ke({map:av(_.name),roughness:.6,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));H.material.emissiveMap=H.material.map,je.signMats=je.signMats||[],je.signMats.push(H.material),H.position.set(-N/2-1.62-1.4+1.4,4.2,0),H.position.x=-N/2-3,H.rotation.y=-Math.PI/2,z.add(F,O,B,H);for(let ie of[-1,1]){let W=new Ze(new Fe(.2,4.6,.2),g);W.position.set(-N/2-2.8,2.3,ie*A*.45),z.add(W)}i.add(z);for(let ie=0;ie<5;ie++)u.push({p:r(M+2+ie*1,L+1.2,.9),ry:S+Math.PI/2,c:new ye().setHSL([0,.58,.33,.12,.6][ie],.7,.55)});for(let ie=y+5;ie<T;ie+=28){let W=b(ie),ee=W+13.5,ne=r(ie,ee,0);l.push({p:ne,s:ge(1,1,1)});let j=r(ie,ee,10.8);c.push({p:j,ry:s(ie),c:new ye(3.4,3.6,4)}),h.push({p:r(ie,ee,.035),rx:-Math.PI/2,s:ge(22,22,1),c:new ye(.38,.4,.44)}),je.lamps.push({s:ie,p:j,col:new ye(15133951),z:1})}let w=_.s0-160,k=X.idxOf(w),V=new At;V.position.copy(r(w,-t[k]/2-n[k]-.7,1.05)),V.rotation.y=s(w);let J=new Ze(new Fe(.2,4.2,.2).translate(0,2.1,0),e.steel);V.add(J);let re=new Ze(new Ot(3.4,1.7),new Ke({map:ov(_.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));re.material.emissiveMap=re.material.map,je.signMats.push(re.material),re.position.set(-1.2,4.2,-.12),re.rotation.y=Math.PI,V.add(re),i.add(V)}let m=o.build();if(m){let _=new Ze(m,e.line);_.receiveShadow=!0,i.add(_)}for(let _ in a){let y=Xt(Hu[_].geo,new Ke({vertexColors:!0,roughness:.4,metalness:.25}),a[_]);i.add(y)}let p=new Ln(.1,.16,10.8,8).translate(0,5.4,0);i.add(Xt(p,e.steel,l)),i.add(Xt(new Fe(.9,.18,.9),e.lampHead,c,!1,!1));let v=Xt(new Ot(1,1),e.pool,h,!1,!1);v.renderOrder=2,i.add(v),je.vend=Xt(new Fe(.9,1.8,.7),new Ke({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),u,!0,!0),i.add(je.vend)}var Es=[{id:"ae",name:"80s FR \u30CF\u30C3\u30C1",sub:"1.6L NA \u30C4\u30A4\u30F3\u30AB\u30E0\u30FBFR\u3000\u8EFD\u3055\u3067\u632F\u308A\u56DE\u3059",price:0,look:{kind:"car",L:4.2,W:1.63,wb:2.4,zc:0,wr:.295,ww:.185,trF:1.355,trR:1.345,sill:.3,arch:.37,top:[[-1,.62],[-.985,.86],[-.93,.95],[-.62,.925],[.38,.87],[.62,.82],[.9,.72],[.975,.68],[1,.56]],hw:[[-1,.86],[-.94,.965],[-.7,1],[.6,1],[.88,.97],[.97,.9],[1,.84]],gh:{z0:.385,z1:0,z2:-.42,z3:-.93,roof:1.335,inset:.07,tumble:.78},lamps:"popup",tail:"band",wing:"hatch",bump:"black",grille:"slot",model:"ae86.txt",paints:[{n:"\u767D\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:15856108,bot:1184532,split:.64},{n:"\u8D64\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:11736092,bot:1184532,split:.64},{n:"\u30B7\u30EB\u30D0\u30FC",top:12567495,bot:2763566,split:.64,met:1},{n:"\u30D6\u30E9\u30C3\u30AF",top:855568,bot:855568}]},spec:{m:1e3,h:.5,wd:.53,drive:[0,1],cyl:4,gears:[-3.484,0,3.587,2.022,1.384,1,.861],fd:4.3,idle:850,redline:7600,torque:[[0,70],[1e3,108],[2e3,121],[3e3,131],[4e3,140],[4800,147],[5800,149],[6600,140],[7200,128],[7800,110],[8500,80]],mu:1.02,CdA:.68,brake:3900,Ie:.16}},{id:"kei",name:"\u8EFD\u30C8\u30FC\u30EB\u30EF\u30B4\u30F3",sub:"660cc\u30FBFF\u3000\u8857\u4E57\u308A\u4EE3\u8868\u3001\u9996\u90FD\u9AD8\u3067\u306F\u306E\u3093\u3073\u308A",price:3e3,look:{kind:"car",L:3.395,W:1.475,wb:2.46,zc:.03,wr:.28,ww:.155,trF:1.3,trR:1.29,sill:.3,arch:.35,top:[[-1,.6],[-.99,.98],[-.96,1.02],[.5,1],[.62,.96],[.86,.86],[.97,.78],[1,.62]],hw:[[-1,.92],[-.96,.99],[.6,1],[.9,.97],[1,.9]],gh:{z0:.6,z1:.36,z2:-.9,z3:-.975,roof:1.75,inset:.05,tumble:.88},lamps:"slim",tail:"vertical",wing:"none",bump:"body",grille:"smile",paints:[{n:"\u30D1\u30FC\u30EB\u30DB\u30EF\u30A4\u30C8",top:16053230,bot:16053230},{n:"\u30DF\u30F3\u30C8",top:10475204,bot:10475204},{n:"\u30CD\u30A4\u30D3\u30FC",top:1911364,bot:1911364}]},spec:{m:900,h:.62,wd:.6,drive:[1,0],cyl:3,gears:[-3,0,3.2,1.9,1.3,.95],fd:4.6,idle:800,redline:7200,torque:[[0,40],[1500,55],[3500,64],[5e3,62],[6500,55],[7500,45]],mu:.95,CdA:.85,brake:3200,Ie:.08}},{id:"sil",name:"90s FR \u30BF\u30FC\u30DC\u30AF\u30FC\u30DA",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30C9\u30EA\u30D5\u30C8\u306E\u5B9A\u756A",price:5e4,look:{kind:"car",L:4.52,W:1.73,wb:2.525,zc:.02,wr:.315,ww:.215,trF:1.48,trR:1.47,sill:.3,arch:.39,top:[[-1,.62],[-.985,.82],[-.93,.92],[-.56,.935],[.33,.84],[.62,.78],[.9,.68],[.98,.62],[1,.52]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.29,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"duck",bump:"body",grille:"slot",paints:[{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15658730,bot:15658730},{n:"\u30C0\u30FC\u30AF\u30D1\u30FC\u30D7\u30EB",top:3811922,bot:3811922,met:1},{n:"\u30EC\u30C3\u30C9",top:11538968,bot:11538968}]},spec:{m:1280,h:.5,wd:.55,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.08,idle:850,redline:7200,torque:[[0,90],[1500,160],[2500,230],[3500,268],[4800,275],[5800,268],[6400,262],[7200,220],[7800,170]],mu:1.04,CdA:.7,brake:4800,Ie:.2}},{id:"chs",name:"FR \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30BB\u30C0\u30F3",sub:"2.5L \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u30004\u30C9\u30A2\u3067\u6A2A\u5411\u304D",price:15e4,look:{kind:"car",L:4.76,W:1.75,wb:2.73,zc:0,wr:.32,ww:.225,trF:1.49,trR:1.48,sill:.3,arch:.4,top:[[-1,.64],[-.985,.86],[-.93,.95],[-.6,.955],[.3,.9],[.6,.84],[.9,.74],[.98,.68],[1,.58]],hw:[[-1,.9],[-.92,.985],[-.6,1],[.6,1],[.92,.98],[1,.9]],gh:{z0:.31,z1:.1,z2:-.37,z3:-.6,roof:1.39,inset:.07,tumble:.8},lamps:"slim",tail:"band",wing:"lip",bump:"body",grille:"wide",paints:[{n:"\u30B9\u30FC\u30D1\u30FC\u30DB\u30EF\u30A4\u30C8",top:15921902,bot:15921902},{n:"\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4540750,bot:4540750,met:1}]},spec:{m:1530,h:.52,wd:.53,drive:[0,1],cyl:6,gears:[-3.28,0,3.251,1.955,1.31,1,.753],fd:3.92,idle:750,redline:7e3,torque:[[0,120],[1500,230],[2500,330],[3500,370],[4e3,378],[5500,365],[6200,340],[7e3,290],[7600,220]],mu:1.05,CdA:.66,brake:5600,Ie:.22}},{id:"gtr",name:"\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC 4WD GT\u30AF\u30FC\u30DA",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u6E7E\u5CB8\u6700\u901F",price:1e6,look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:.02,wr:.335,ww:.245,trF:1.48,trR:1.49,sill:.3,arch:.42,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.36,inset:.085,tumble:.77},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30C3\u30C9\u30CA\u30A4\u30C8\u30D1\u30FC\u30D7\u30EB",top:2826820,bot:2826820,met:1},{n:"\u30B7\u30EB\u30D0\u30FC",top:12830410,bot:12830410,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109}]},spec:{m:1600,h:.5,wd:.56,drive:[.35,.65],cyl:6,gears:[-3.38,0,3.214,1.925,1.302,1,.752],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"mr",name:"V12 \u30DF\u30C3\u30C9\u30B7\u30C3\u30D7",sub:"6.5L V12\u30FBMR\u3000\u901F\u3059\u304E\u6CE8\u610F",price:3e7,look:{kind:"car",L:4.7,W:2,wb:2.7,zc:-.05,wr:.345,ww:.3,trF:1.69,trR:1.68,sill:.25,arch:.42,top:[[-1,.62],[-.985,.88],[-.9,.98],[-.5,.99],[.1,.88],[.5,.74],[.85,.6],[.97,.52],[1,.42]],hw:[[-1,.88],[-.9,.99],[-.55,1],[.3,.96],[.8,.92],[1,.8]],gh:{z0:.2,z1:-.04,z2:-.3,z3:-.78,roof:1.13,inset:.15,tumble:.72},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30B8\u30A2\u30C3\u30ED",top:15906565,bot:15906565,met:1},{n:"\u30F4\u30A7\u30EB\u30C7",top:6274858,bot:6274858,met:1},{n:"\u30CD\u30ED",top:723724,bot:723724,met:1},{n:"\u30A2\u30E9\u30F3\u30C1\u30E7",top:15229706,bot:15229706,met:1}]},spec:{m:1600,h:.45,wd:.43,drive:[0,1],cyl:12,gears:[-3,0,3.91,2.44,1.81,1.46,1.2,1,.84],fd:3.55,idle:900,redline:8500,torque:[[0,200],[1500,420],[3e3,560],[4500,640],[5500,690],[6500,680],[7500,640],[8300,590],[9e3,480]],mu:1.15,CdA:.62,brake:7800,Ie:.25}},{id:"busA",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u9996\u90FD\u9AD8\u3092\u8DEF\u7DDA\u30D0\u30B9\u3067",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3",top:15854290,bot:3107654,split:.95,stripes:[[1.08,1.2,3107654],[2.55,2.62,3107654]]},{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30EC\u30C3\u30C9",top:15854290,bot:10297896,split:.95,stripes:[[1.08,1.2,10297896]]}],dest:"\u56DE\u9001"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}},{id:"busB",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u884C\u5148\u306F\u300C\u9996\u90FD\u9AD8\u300D",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC",top:15987954,bot:2181786,split:.75,stripes:[[.95,1.12,14715422],[1.12,1.22,2181786]]},{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30AA\u30EC\u30F3\u30B8",top:15987954,bot:14181916,split:.75,stripes:[[.95,1.15,14181916]]}],dest:"\u9996\u90FD\u9AD8 \u7D4C\u7531"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}}],Ri=i=>Es.find(e=>e.id===i)||Es[0];for(let i of Es){let e=i.spec,t=i.look;e.rw=e.rw||t.wr,e.a=t.wb*(1-e.wd),e.b=t.wb*e.wd,e.Iz=e.m*(t.L*t.L+t.W*t.W)/12*.95,e.Iwr=t.kind==="bus"?60:1.8,e.Iwf=t.kind==="bus"?40:1.2,e.eta=.86,e.roll=t.kind==="bus"?.009:.013,e.brakeBias=t.kind==="bus"?.55:.66,e.hbTorque=t.kind==="bus"?2e4:2600*e.m/1e3,e.halfL=t.L/2,e.halfW=t.W/2}function cv(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return We(i[t-1][1],i[t][1],n)}return i[i.length-1][1]}var Qi=(i,e)=>{let t=0;for(let n of[-.03,-.015,0,.015,.03])t+=cv(i,e+n);return t/5};function br(i,e,t=!0){let n=[],s=[],r=0;for(let l of i){let c=e(l),h=c.slice();for(let u=c.length-2;u>=1;u--)h.push([-c[u][0],c[u][1]]);r=h.length;for(let[u,f]of h)n.push(u,f,l)}let o=i.length;for(let l=0;l<o-1;l++)for(let c=0;c<r;c++){let h=l*r+c,u=l*r+(c+1)%r,f=(l+1)*r+(c+1)%r,d=(l+1)*r+c;s.push(h,f,d,h,u,f)}if(t)for(let[l,c]of[[0,!0],[o-1,!1]]){let h=0,u=0;for(let g=0;g<r;g++)h+=n[(l*r+g)*3],u+=n[(l*r+g)*3+1];let f=n.length/3;n.push(h/r,u/r,i[l]);let d=n.length/3;for(let g=0;g<r;g++)n.push(n[(l*r+g)*3],n[(l*r+g)*3+1],n[(l*r+g)*3+2]);for(let g=0;g<r;g++){let x=d+g,m=d+(g+1)%r;c?s.push(f,m,x):s.push(f,x,m)}}let a=new Ct;return a.setAttribute("position",new ht(n,3)),a.setIndex(s),a.computeVertexNormals(),a}var wr=(i,e,t,n,s,r)=>{let o=[];for(let a=0;a<=r;a++){let l=We(n,s,a/r);o.push([i+Math.cos(l)*t,e+Math.sin(l)*t])}return o};function Yu(i,e=90){let t=[];for(let n=0;n<=e;n++){let s=n/e;t.push(-Math.cos(s*Math.PI)*i/2)}return t}function gp(){let i=new en({color:16777215,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});return i.userData.u={uTop:{value:new ye},uBot:{value:new ye},uSplit:{value:0},uS1:{value:new U(-9,-9,0)},uS2:{value:new U(-9,-9,0)},uC1:{value:new ye},uC2:{value:new ye},uBump:{value:new dt(9,-9,0,0)}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP; uniform vec3 uTop, uBot, uC1, uC2; uniform float uSplit; uniform vec3 uS1, uS2; uniform vec4 uBump;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pc = mix(uBot, uTop, smoothstep(uSplit-0.003, uSplit+0.003, vLP.y));
        pc = mix(pc, uC1, step(uS1.x, vLP.y)*step(vLP.y, uS1.y));
        pc = mix(pc, uC2, step(uS2.x, vLP.y)*step(vLP.y, uS2.y));
        float bmp = uBump.w * step(vLP.y, uBump.z) * max(step(uBump.x, vLP.z), step(vLP.z, uBump.y));
        pc = mix(pc, vec3(0.035), bmp);
        diffuseColor.rgb = pc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.65, bmp);`)},i}function zu(i,e,t){let n=e.paints[(t%e.paints.length+e.paints.length)%e.paints.length],s=i.userData.u;s.uTop.value.set(i.userData.bottom?n.bot:n.top),s.uBot.value.set(n.bot),s.uSplit.value=e.model?i.userData.bottom?99:-9:n.split||0;let r=n.stripes||[];s.uS1.value.set(r[0]?r[0][0]:-9,r[0]?r[0][1]:-9,0),r[0]&&s.uC1.value.set(r[0][2]),s.uS2.value.set(r[1]?r[1][0]:-9,r[1]?r[1][1]:-9,0),r[1]&&s.uC2.value.set(r[1][2]),i.metalness=n.met?.7:.08,i.roughness=n.met?.32:.28}var gl=null;function hv(){return gl||(gl={glass:new en({color:659220,roughness:.03,metalness:.3,envMapIntensity:1.7,clearcoat:1}),glassT:new en({color:725528,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,opacity:.62,depthWrite:!1}),black:new Ke({color:789517,roughness:.6,metalness:.1}),trim:new Ke({color:1315862,roughness:.35,metalness:.4}),chrome:new Ke({color:14540253,roughness:.1,metalness:1}),rubber:new Ke({color:1381654,roughness:.92,map:mt.tread}),disc:new Ke({color:5592922,roughness:.4,metalness:.9}),interior:new Ke({color:1776413,roughness:.9}),plate:new Ke({map:Jy(),roughness:.5}),rimS:new Ke({color:12567495,roughness:.25,metalness:.95}),rimD:new Ke({color:2895409,roughness:.3,metalness:.9}),rimG:new Ke({color:11045436,roughness:.3,metalness:.95}),roofUnit:new Ke({color:14277339,roughness:.6})},gl)}function uv(){return{tail:new Ke({color:5899525,roughness:.15,metalness:.1,emissive:16716296,emissiveIntensity:.4}),amber:new Ke({color:8012544,roughness:.2,emissive:16747008,emissiveIntensity:0}),rev:new Ke({color:12369084,roughness:.15,emissive:16777215,emissiveIntensity:0}),lens:new Ke({color:14212578,roughness:.05,metalness:.4,emissive:16773848,emissiveIntensity:0}),headLens:new en({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.35,clearcoat:1,emissive:16773848,emissiveIntensity:0,depthWrite:!1}),tailLens:new en({color:16722464,roughness:.05,metalness:0,transparent:!0,opacity:.55,clearcoat:1,emissive:16716296,emissiveIntensity:0,depthWrite:!1}),heads:[],tails:[]}}function fv(i,e,t,n,s,r){let o=i.wr,a=i.ww,l=o*(i.kind==="bus"?.6:.64),c=[[l,-a/2],[o-.035,-a/2-.004],[o-.008,-a/2+.02],[o,-a/2+.05],[o,a/2-.05],[o-.008,a/2-.02],[o-.035,a/2+.004],[l,a/2]].map(T=>new ue(T[0],T[1])),h=new Va(c,36);h.rotateZ(Math.PI/2);let u=i.kind==="bus"?10:e>1e5?6:8,f=new dr;f.absarc(0,0,l+.004,0,Math.PI*2,!1);for(let T=0;T<u;T++){let b=T/u*Math.PI*2,A=new Wi;A.absellipse(Math.cos(b)*l*.62,Math.sin(b)*l*.62,l*.15,l*.27,0,Math.PI*2,!1,b),f.holes.push(A)}let d=new Wi;d.absarc(0,0,l*.22,0,Math.PI*2,!0),f.holes.push(d);let g=new fo(f,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:28});g.rotateY(Math.PI/2);let x=new Ln(l,l,a*.85,24,1,!0);x.rotateZ(Math.PI/2);let m=new Ln(l*.8,l*.8,.025,24);m.rotateZ(Math.PI/2);let p=new Ln(l*.24,l*.26,.05,16);p.rotateZ(Math.PI/2);let v=[],_=i.zc+i.wb/2,y=i.zc-i.wb/2;for(let[T,b,A]of[[i.trF/2,_,1],[-i.trF/2,_,1],[i.trR/2,y,0],[-i.trR/2,y,0]]){let C=new At;C.position.set(T,o,b),t.add(C);let M=new At;C.add(M);let S=Math.sign(T),L=i.kind==="bus"&&!A?[0,-a*1.05]:[0];for(let z of L)if(r(h,n.rubber,ge(S*z,0,0),M),z===0){let N=r(g,s,ge(S*(a/2-.03),0,0),M);S<0&&(N.rotation.y=Math.PI),r(p,n.chrome,ge(S*(a/2+.005),0,0),M,!1)}r(x,s,null,M,!1),r(m,n.disc,ge(-S*.03,0,0),C,!1),r(new Fe(.05,l*.5,l*.6),n.trim,ge(-S*.02,l*.3,A?-l*.4:l*.4),C,!1),v.push({steer:C,spin:M,front:A})}return v}function dv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=[i.zc+i.wb/2,i.zc-i.wb/2],h=w=>w/l,u=w=>Qi(i.top,h(w)),f=w=>Qi(i.hw,h(w))*a/2,d=w=>{let k=i.sill+(Math.abs(h(w))>.9?(Math.abs(h(w))-.9)*1.2:0);for(let V of c){let J=w-V;Math.abs(J)<i.arch&&(k=Math.max(k,i.wr+Math.sqrt(i.arch*i.arch-J*J)*.98))}return k},g=w=>{let k=d(w),V=u(w),J=f(w),re=.05,ie=Math.min(.11,Math.max(.02,(V-k)*.3)),W=[[0,k],[J*.5,k],[J-re,k]];W.push(...wr(J-re,k+re,re,-Math.PI/2,0,3).slice(1));let ee=V-ie,ne=5;for(let xe=1;xe<=ne;xe++){let Z=xe/ne,pe=We(k+re,ee,Z);W.push([J*(1-.022*Math.pow(1-Z,2)-.03*Math.pow(Z,3)),pe])}let j=J*.97-ie*.3;return W.push(...wr(j-ie,ee,ie,0,Math.PI/2,4).slice(1)),W.push([(j-ie)*.55,V+.012],[0,V+.016]),W};r(br(Yu(o,110),g),s,null,e),i.bump==="black"&&s.userData.u.uBump.value.set(l-.17,-l+.17,.6,1);let x=i.gh,m=x.z0*l,p=x.z1*l,v=x.z2*l,_=x.z3*l,y=w=>{if(w>=p){let V=Lt((m-w)/(m-p),0,1);return We(u(m),x.roof,Math.sin(V*Math.PI/2)*.35+V*.65)}if(w>=v)return x.roof+.012*Math.sin((w-v)/(p-v)*Math.PI);let k=Lt((v-w)/(v-_),0,1);return We(x.roof,u(_),Math.pow(k,1.15))},T=(w,k=0)=>{let V=u(w)-.03,J=y(w)+k,re=f(w)-x.inset+k,ie=re*x.tumble,W=Math.min(.08,Math.max(.005,(J-V)*.35)),ee=[[0,V],[re,V]];for(let ne=1;ne<=3;ne++)ee.push([We(re,ie+W*.4,ne/3),We(V,J-W,ne/3)]);return ee.push(...wr(ie-W*.6,J-W,W,0,Math.PI/2,3).slice(1)),ee.push([0,J+.004]),ee},b=[];for(let w=0;w<=60;w++)b.push(We(_,m,w/60));r(br(b,w=>T(w)),t.glass,null,e,!1);let A=[];for(let w=0;w<=30;w++)A.push(We(v-.02,p+.04,w/30));r(br(A,w=>{let k=T(w,.008);return k.slice(k.length-5)},!1),s,null,e);for(let w of[-1,1]){let k=(j,xe,Z)=>{let pe=[];for(let Pe=0;Pe<=Z;Pe++){let $=We(j,xe,Pe/Z),he=T($,.006),D=he[he.length-4];pe.push(ge(w*D[0],D[1],$))}return pe},V=We(p,v,.42),J=T(V,.004),re=y(V)-u(V),ie=new Ze(new Fe(.03,re,.09),t.trim);ie.position.set(w*(J[1][0]+J[J.length-4][0])/2,(y(V)+u(V))/2,V),ie.rotation.z=-w*Math.atan2(J[1][0]-J[J.length-4][0],re),e.add(ie);let W=m-.12,ee=f(W),ne=r(new Fe(.13,.085,.16),s,ge(w*(ee+.06),u(W)+.08,W));ne.rotation.y=w*.15,r(new Fe(.06,.03,.05),t.black,ge(w*(ee+.01),u(W)+.05,W+.02))}let C=(p+v)/2;r(new Fe(a*.75,.25,.4),t.interior,ge(0,u(m)-.05,m-.25),e,!1);for(let w of[-1,1])r(new Fe(.45,.55,.12),t.interior,ge(w*a*.2,u(C)+.1,C-.2),e,!1);let M=l,S=-l,L=f(M-.04),z=f(S+.04),N=u(M-.06),F=u(S+.06),O=[];if(i.lamps==="popup"){for(let w of[-1,1]){let k=l*.8,V=u(l*.88),J=new At;J.position.set(w*L*.62,V,k),e.add(J),r(new Fe(.42,.035,.32),s,ge(0,0,.16),J),r(new Fe(.4,.15,.28),t.black,ge(0,-.08,.17),J);let re=r(new Ot(.34,.11),n.lens,ge(0,-.075,.315),J,!1);re.rotation.x=.7,O.push(J)}r(new Fe(L*1.1,.04,.02),t.black,ge(0,.6,M-.03));for(let w of[-1,1])r(new Fe(.2,.06,.02),n.amber,ge(w*L*.72,.46,M-.03))}else{let w=N-(i.lamps==="slim"?.07:.1);for(let V of[-1,1])r(new Fe(L*.42,.09,.08),n.lens,ge(V*L*.6,w,M-.06),e,!1),r(new Fe(L*.12,.05,.06),n.amber,ge(V*L*.82,w-.09,M-.06),e,!1);let k=i.grille==="wide"?L*.7:i.grille==="smile"?L*.5:L*.45;r(new Fe(k,i.grille==="wide"?.12:.06,.05),t.black,ge(0,w-(i.grille==="wide"?.03:0),M-.04)),r(new Fe(L*1.3,.1,.05),t.black,ge(0,i.sill+.14,M-.07))}r(new Ot(.33,.165),t.plate,ge(0,i.sill+.2,M+.012),e,!1);let B=Math.min(F-.12,.8);if(i.tail==="vertical")for(let w of[-1,1])r(new Fe(.12,.38,.06),n.tail,ge(w*z*.88,F-.35,S+.02),e,!1);else{r(new Fe(z*1.9,.16,.05),t.trim,ge(0,B,S+.02),e,!1);for(let w of[-1,1])r(new Fe(z*.5,.13,.05),n.tail,ge(w*z*.68,B,S+.005),e,!1),r(new Fe(z*.14,.13,.05),n.amber,ge(w*z*.36,B,S+.005),e,!1),r(new Fe(z*.12,.13,.05),n.rev,ge(w*z*.22,B,S+.005),e,!1)}let H=r(new Ot(.33,.165),t.plate,ge(0,i.sill+.22,S-.012),e,!1);H.rotation.y=Math.PI;for(let w of i.wing==="gt"?[-1,1]:[1]){let k=r(new Ln(.045,.045,.2,12),t.chrome,ge(w*z*.55,i.sill+.03,S+.04),e,!1);k.rotation.x=Math.PI/2}if(i.wing==="gt"){let w=F+.24,k=S+.22;r(new Fe(a*.86,.025,.26),s,ge(0,w,k));for(let V of[-1,1])r(new Fe(.03,.24,.1),t.black,ge(V*a*.3,w-.12,k)),r(new Fe(.02,.1,.3),s,ge(V*a*.43,w+.02,k))}else i.wing==="duck"?r(new Fe(a*.82,.04,.12),s,ge(0,F+.02,S+.1)):i.wing==="hatch"?r(new Fe(a*.7,.03,.22),t.black,ge(0,i.gh.roof+0,v-.12)):i.wing==="lip"&&r(new Fe(a*.78,.025,.08),s,ge(0,F+.015,S+.08));if(i.vents)for(let w of[-1,1])r(new Fe(.03,.06,.28),t.black,ge(w*(f(c[0]-.55)+.003),.66,c[0]-.55),e,!1);return{pods:O,headPos:[ge(-L*.62,N-.05,M+.1),ge(L*.62,N-.05,M+.1)],tailZ:S}}function pv(i){let[e,t]=Zt(512,96);return t.fillStyle="#060606",t.fillRect(0,0,512,96),t.fillStyle="#ffa21a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,50),Kt(e,!1)}function mv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=i.H,h=[i.zc+i.wb/2,i.zc-i.wb/2],u=v=>{let _=i.sill;for(let y of h){let T=v-y;Math.abs(T)<i.arch&&(_=Math.max(_,i.wr+Math.sqrt(i.arch**2-T*T)*.98))}return _},f=v=>{let _=Math.abs(v/l),y=u(v),T=c-(_>.985?(_-.985)*6:0),b=a/2-(_>.97?(_-.97)*3:0),A=.16,C=.06,M=[[0,y],[b-C,y]];M.push(...wr(b-C,y+C,C,-Math.PI/2,0,2).slice(1));for(let S=1;S<=4;S++)M.push([b-.03*(S/4)**2,We(y+C,T-A,S/4)]);return M.push(...wr(b-.03-A,T-A,A,0,Math.PI/2,4).slice(1)),M.push([0,T+.02]),M};r(br(Yu(o,120),f),s,null,e);let d=1.32,g=2.42;for(let v of[-1,1]){r(new Fe(.03,g-d,o*.78),t.glass,ge(v*(a/2-.005),(d+g)/2,-.25),e,!1);for(let _=0;_<7;_++)r(new Fe(.035,g-d,.07),t.black,ge(v*(a/2),(d+g)/2,-.25-o*.39+_*o*.78/6),e,!1);r(new Fe(.12,.35,.18),t.black,ge(v*(a/2+.35),2,l+.25)),r(new Fe(.4,.03,.03),t.black,ge(v*(a/2+.17),2.25,l+.1))}r(new Fe(.03,2.2,1),t.glass,ge(a/2,1.45,l-1.1),e,!1),r(new Fe(.03,2.2,1),t.glass,ge(a/2,1.45,i.zc-.3),e,!1),r(new Fe(a*.94,1.75,.04),t.glass,ge(0,1.72,l+.005),e,!1),r(new Fe(a*.8,.7,.04),t.glass,ge(0,2,-l-.005),e,!1);let x=new Dt({map:pv(i.dest||"\u56DE\u9001")});r(new Ot(a*.75,.3),x,ge(0,c-.32,l+.03),e,!1);let m=r(new Ot(1.4,.26),x,ge(a/2+.02,2.62,l-2),e,!1);m.rotation.y=Math.PI/2;for(let v of[-1,1]){for(let _ of[0,.22]){let y=r(new Ln(.09,.09,.04,16),n.lens,ge(v*(a/2-.3-_),.68,l+.02),e,!1);y.rotation.x=Math.PI/2}r(new Fe(.15,.1,.03),n.amber,ge(v*(a/2-.12),.9,l+.02),e,!1),r(new Fe(.18,.5,.03),n.tail,ge(v*(a/2-.16),.95,-l-.02),e,!1),r(new Fe(.16,.14,.03),n.amber,ge(v*(a/2-.16),1.3,-l-.02),e,!1)}r(new Fe(a,.28,.06),t.black,ge(0,.5,l)),r(new Fe(a,.28,.06),t.black,ge(0,.5,-l)),r(new Ot(.33,.165),t.plate,ge(0,.75,l+.04),e,!1);let p=r(new Ot(.33,.165),t.plate,ge(0,.75,-l-.04),e,!1);p.rotation.y=Math.PI,r(new Fe(a*.7,.22,2.6),t.roofUnit,ge(0,c+.12,-.5));for(let v=0;v<7;v++)for(let _ of[-1,1])r(new Fe(.8,.7,.1),t.interior,ge(_*.6,1.2,l-2.6-v*1.05),e,!1);return{pods:[],headPos:[ge(-a/2+.4,.7,l+.15),ge(a/2-.4,.7,l+.15)],tailZ:-l}}var ku={},El="";async function gv(i){let e=await fetch(i);if(!e.ok)throw new Error("HTTP "+e.status);let t=(await e.text()).trim(),n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);if(typeof DecompressionStream>"u")throw new Error("DecompressionStream unsupported");let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(r).arrayBuffer()}function xv(i){let e=new dl,t=globalThis.createImageBitmap;return new Promise((n,s)=>{try{globalThis.createImageBitmap=void 0,e.parse(i,"",r=>n(r),r=>s(r))}catch(r){s(r)}finally{globalThis.createImageBitmap=t}})}async function _v(){let i=[...new Set(Es.map(e=>e.look.model).filter(Boolean))];i.length&&await Promise.all(i.map(async e=>{try{let t=await Promise.race([xv(await gv(By+e)),new Promise((n,s)=>setTimeout(()=>s(new Error("timeout")),45e3))]);ku[e]=t.scene}catch(t){El=e+": "+(t&&t.message||t),console.warn("model load failed",El)}}))}function yv(i,e,t,n,s,r,o,a,l){let c=i.clone(!0);c.scale.setScalar(100),c.position.z=-.075,c.updateMatrixWorld(!0);let h=r.tail,u=r.lens,f=[],d=[],g=[];c.traverse(_=>{if(!_.isMesh)return;_.castShadow=!0,_.receiveShadow=!0;let y=_.name,T=_.material&&_.material.name||"";if(T==="PAINT_TOP")_.material=o;else if(T==="PAINT_BOT")_.material=a;else if(T==="GLASS")_.material=s.glassT,_.castShadow=!1,_.renderOrder=3;else if(T==="PLASTIC")_.material=s.black;else if(T==="MIRROR")_.material=s.chrome;else if(T==="LENS")_.material=/Light_B|Bumper_B/.test(y)?r.tailLens:r.headLens,_.castShadow=!1;else if(T==="LAMP"){let b=_.material.clone();b.userData.rear=/Light_B|Bumper_B/.test(y),b.emissiveIntensity=0,(b.userData.rear?r.tails:r.heads).push(b),_.material=b}else T==="ENGINE"?_.visible=!1:T==="DASH"&&(_.material=_.material.clone(),_.material.emissiveIntensity=.12);/Ani_Wheel_(FR|BR|BL)\d|Ani_Disc_Scale_FL/.test(y)&&d.push(_),/SK_Light_F/.test(y)&&g.push(_)}),t.add(c),c.updateMatrixWorld(!0);let x=[];if(g.length){t.updateMatrixWorld(!0);let _=new et().copy(t.matrixWorld).invert(),y=new Sn,T=new U,b=new U,A=new nt;for(let S of g)if(S.geometry.computeBoundingBox(),y.union(S.geometry.boundingBox.clone().applyMatrix4(new et().multiplyMatrices(_,S.matrixWorld))),S.material&&(r.heads.includes(S.material)||S.material===r.headLens)){let L=S.geometry.attributes.normal;if(!L)continue;A.getNormalMatrix(new et().multiplyMatrices(_,S.matrixWorld));for(let z=0;z<L.count;z+=3)b.fromBufferAttribute(L,z).applyMatrix3(A).normalize(),b.z>0&&T.add(b)}let C=T.lengthSq()>0?Math.atan2(-T.y,T.z):.7;C=sl.clamp(C,.3,1.4);let M=new At;M.position.set(0,y.max.y,y.min.z),t.add(M),M.updateMatrixWorld(!0);for(let S of g)M.attach(S);M.userData.open=C,x.push(M)}for(let _ of d){let y=/FR|FL/.test(_.name),T=new U;_.getWorldPosition(T),t.worldToLocal(T);let b=new At;b.position.copy(T),n.add(b);let A=new At;b.add(A);let C=new U;_.getWorldScale(C),_.removeFromParent(),_.position.set(0,0,0),_.scale.copy(C),A.add(_),f.push({steer:b,spin:A,front:y})}let m=.62,p=e.L/2-.1,v=e.W/2*.62;return{pods:x,wheels:f,headPos:[ge(-v,m,p),ge(v,m,p)],tailZ:-e.L/2}}function Tp(i,e=0,t={}){let n=Ri(i),s=n.look,r=new At,o=new At;r.add(o);let a=hv(),l=uv(),c=gp();zu(c,s,e);let h=(p,v,_,y=o,T=!0)=>{let b=new Ze(p,v);return _&&b.position.copy(_),b.castShadow=T&&!t.noShadow,b.receiveShadow=!0,y.add(b),b},u,f,d=null;if(s.model&&ku[s.model]){d=gp(),zu(d,s,e),d.userData.bottom=!0;let p=s.paints[(e%s.paints.length+s.paints.length)%s.paints.length];c.userData.u.uSplit.value=-9,d.userData.u.uSplit.value=99,d.userData.u.uBot.value.set(p.bot),u=yv(ku[s.model],s,o,r,a,l,c,d,h),f=u.wheels,t.noShadow&&r.traverse(v=>{v.isMesh&&(v.castShadow=!1)})}else{u=s.kind==="bus"?mv(s,o,a,l,c,h):dv(s,o,a,l,c,h);let p=s.kind==="bus"?a.rimS:n.price>=1e6?a.rimD:n.id==="sil"?a.rimG:a.rimS;f=fv(s,n.price,r,a,p,h)}let g=[];if(!t.noLights)for(let p of u.headPos){let v=new ys(16773596,0,140,.42,.55,1.2);v.position.copy(p),v.target.position.set(p.x*1.5,-.6,p.z+32),r.add(v,v.target),g.push(v)}let x=null;t.noLights||(x=new mr(16718344,0,8,2),x.position.set(0,.45,u.tailZ-.9),r.add(x));let m=new Ze(new Ot(s.W+.7,s.L+.6),je.mats.blob);return m.rotation.x=-Math.PI/2,m.position.y=.02,r.add(m),{id:n.id,C:n,root:r,body:o,M:Object.assign({paint:c,paint2:d},l),wheels:f,pods:u.pods,headL:g,tailGlow:x,blob:m,popAngle:0,lightsOn:!1,lightsAuto:!0}}function Ap(i,e,t){i.M.lens.emissiveIntensity=e*2.5,i.M.headLens.emissiveIntensity=e*2.2,i.M.tail.emissiveIntensity=t,i.M.tailLens.emissiveIntensity=t*.9;for(let n of i.M.heads)n.emissiveIntensity=e*2.4;for(let n of i.M.tails)n.emissiveIntensity=t*1.3}function Rp(i){i.root.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of["paint","paint2","tail","amber","rev","lens","headLens","tailLens"])i.M[e]&&i.M[e].dispose();for(let e of[...i.M.heads||[],...i.M.tails||[]])e.dispose();i.root.removeFromParent()}function Zu(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new Rt(n,3)),i}function bs(i,e,t,n,s,r,o){let a=new Fe(i,e,t);return a.translate(n,s,r),a.deleteAttribute("uv"),Zu(a,o)}function vv(i,e,t,n,s){let r=new Ln(i,i,e,14);return r.rotateZ(Math.PI/2),r.translate(t,n,s),r.deleteAttribute("uv"),Zu(r,[.04,.04,.04])}function Mv(i){let e=i.L,t=i.W,n=e/2,s=i.gh,r=x=>{let m=.3;for(let p of i.axles){let v=x-p,_=i.wr+.06;Math.abs(v)<_&&(m=Math.max(m,i.wr+Math.sqrt(_*_-v*v)))}return m},o=x=>{let m=r(x),p=Qi(i.top,x/n),v=Qi(i.hw,x/n)*t/2,_=.09;return[[0,m],[v-.05,m],[v,m+.06],[v,p-_],...wr(v-_,p-_,_,0,Math.PI/2,3).slice(1),[0,p+.015]]},a=Zu(br(Yu(e,48),o),[1,1,1]),l=x=>{let m=x/n;return m>s[1]?We(s[4],Qi(i.top,s[0]),(m-s[1])/(s[0]-s[1])):m>s[2]?s[4]:We(s[4],Qi(i.top,s[3]),(s[2]-m)/(s[2]-s[3]))},c=x=>{let m=Qi(i.top,x/n)-.02,p=Math.max(m+.01,l(x)),v=Qi(i.hw,x/n)*t/2-.06,_=v*.8;return[[0,m],[v,m],[_,p-.05],[_-.06,p],[0,p+.01]]},h=[];for(let x=0;x<=24;x++)h.push(We(s[3]*n,s[0]*n,x/24));let u=br(h,c),f=u.attributes.position,d=f.count,g=new Float32Array(d*3);for(let x=0;x<d;x++){let m=Math.abs(f.getX(x))<t*.33&&f.getY(x)>s[4]-.03;g.set(m?[1,1,1]:[.04,.05,.06],x*3)}return u.setAttribute("color",new Rt(g,3)),[a,u]}var Hu=(()=>{let i=[.05,.05,.05],e=[.04,.05,.06],t={sedan:{L:4.7,Wd:1.76,mass:1450,r:.32,lights:{y:.86,w:.4},look:{L:4.7,W:1.76,wr:.32,axles:[1.38,-1.42],top:[[-1,.66],[-.95,.95],[-.6,.97],[.3,.92],[.9,.78],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.08,-.4,-.62,1.45]}},kei:{L:3.4,Wd:1.48,mass:900,r:.28,lights:{y:.95,w:.25},look:{L:3.4,W:1.48,wr:.28,axles:[1.2,-1.2],top:[[-1,.7],[-.97,1],[.55,1],[.9,.85],[1,.68]],hw:[[-1,.95],[-.95,1],[1,.92]],gh:[.6,.38,-.9,-.97,1.72]}},van:{L:4.8,Wd:1.82,mass:1800,r:.33,lights:{y:1,w:.35},look:{L:4.8,W:1.82,wr:.33,axles:[1.45,-1.45],top:[[-1,.75],[-.97,1.05],[.5,1.05],[.85,.92],[1,.72]],hw:[[-1,.95],[-.95,1],[1,.93]],gh:[.55,.3,-.92,-.97,1.88]}},taxi:{L:4.6,Wd:1.7,mass:1400,r:.31,lights:{y:.84,w:.36},look:{L:4.6,W:1.7,wr:.31,axles:[1.35,-1.35],top:[[-1,.66],[-.95,.92],[-.6,.94],[.3,.9],[.9,.76],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.1,-.38,-.6,1.42]}},truck:{L:8.6,Wd:2.45,mass:9e3,r:.5,lights:{y:.9,w:.3}}};for(let n in t){let s=t[n],r;n==="truck"?r=[bs(s.Wd,1.6,2.1,0,1.55,s.L/2-1.05,[1,1,1]),bs(s.Wd*.98,.7,.1,0,1.95,s.L/2-.02,e),bs(s.Wd+.05,2.6,6.2,0,2.3,-1.1,[.92,.92,.9]),bs(s.Wd*.95,.35,s.L,0,.8,0,i)]:(r=Mv(s.look),r.push(bs(s.Wd*.98,.14,.1,0,.45,s.L/2-.04,i),bs(s.Wd*.98,.14,.1,0,.45,-s.L/2+.04,i)),n==="taxi"&&r.push(bs(.5,.18,.18,0,1.53,-.15,[1,.85,.5])));let o=s.look?s.look.axles:[3.1,-1.6,-2.9];for(let l of o)for(let c of[-1,1])r.push(vv(s.r,.24,c*(s.Wd/2-.16),s.r,l));s.geo=fl(r.map(l=>l.index?l.toNonIndexed():l)),s.geo.computeBoundingSphere();let a=[];for(let l of[-1,1]){let c=new Fe(s.lights.w,.14,.04);c.translate(l*(s.Wd/2-s.lights.w/2-.08),s.lights.y,-s.L/2-.01),a.push(c)}s.tailGeo=fl(a)}return t})(),ft=Es[0].spec;function Nu(i){let e=ft.torque;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let n=(i-e[t-1][0])/(e[t][0]-e[t-1][0]);return We(e[t-1][1],e[t][1],n)}return e[e.length-1][1]}var xp=i=>Math.sin(1.5*Math.atan(13*i-.25*(13*i-Math.atan(13*i)))),Sv=19.5;function bv(){return{x:0,z:0,y:0,psi:0,vx:0,vz:0,r:0,wr:0,wf:0,gear:2,rpm:800,delta:0,thr:0,brk:0,hb:0,shiftT:0,ax:0,ay:0,u:0,v:0,ti:0,s:0,d:0,grade:0,slipR:0,slipF:0,beta:0,wallHit:0,limiter:0,clutchSlip:0,lastShift:0,revT:0,skid:0,dist:0,t:0}}var R=bv();function wv(i){ft=Ri(i).spec,R.rpm=ft.idle,R.gear>=ft.gears.length&&(R.gear=ft.gears.length-1)}function ws(i,e=0,t={}){let n=X.at(i,e),s=X.idxOf(i);R.x=n.x,R.z=n.z,R.y=n.y,R.psi=Math.atan2(X.T[s*3],X.T[s*3+2]),R.vx=R.vz=R.r=R.wr=R.wf=0,R.gear=2,R.rpm=ft.idle,R.ti=s,R.s=i,R.d=e,R.delta=0,t.speed&&(R.vx=Math.sin(R.psi)*t.speed,R.vz=Math.cos(R.psi)*t.speed,R.wr=R.wf=t.speed/ft.rw)}function Vu(i){let e=ft.gears.length-1,t=R.gear+i;t===1&&(t+=i),!(t<0||t>e)&&(t===0&&R.u>2||(R.gear=t,R.shiftT=ft.m>5e3?.35:.14,R.lastShift=R.t,jn.shift&&jn.shift()))}function Ev(i,e,t){let n=We(X.W[i],X.W[e],t),s=We(X.PADL[i],X.PADL[e],t);return[-n/2-s,n/2]}function Cp(i,e){let t=ft;R.t+=i;let n=Math.sin(R.psi),s=Math.cos(R.psi),r=n,o=s,a=s,l=-n,c=R.vx*r+R.vz*o,h=R.vx*a+R.vz*l,u=Math.hypot(c,h),f=e.thr,d=e.brk;if(De.trans==="at")if(R.gear===0){let Be=d;d=f,f=Be,e.thr>.1&&c>-.5&&(R.gear=2,R.shiftT=.1)}else d>.2&&Math.abs(c)<.8&&e.thr<.05?(R.revT+=i,R.revT>.35&&(R.gear=0,R.revT=0)):R.revT=0;R.thr=We(R.thr,f,1-Math.exp(-i*18)),R.brk=We(R.brk,d,1-Math.exp(-i*22)),R.hb=e.hb;let g=t.m>5e3,x=(g?.6:.62)/(1+c*c/(g?300:520)),m=e.steer*x;R.beta=u>2?Math.atan2(h,Math.abs(c)):0,De.assist&&u>6&&c>0&&(m+=Lt(R.beta*.9,-.5,.5)*(1-Math.abs(e.steer)*.35)),m=Lt(m,-.62,.62);let p=(e.analog?9:3.2+(Math.sign(m)!==Math.sign(R.delta)?3:0))*(g?.6:1);R.delta+=Lt(m-R.delta,-p*i,p*i);let v=R.delta,_=9.81,y=t.a+t.b,T=Lt(t.m*R.ax*t.h/y,-.3*t.m*_,.3*t.m*_),b=Math.max(.12*t.m*_,t.m*_*t.b/y-T),A=Math.max(.12*t.m*_,t.m*_*t.a/y+T);R.shiftT>0&&(R.shiftT-=i);let C=t.gears[R.gear]*t.fd,M=t.drive[0],S=t.drive[1],L=M*R.wf+S*R.wr,z=Math.abs(L*C)*60/(2*Math.PI),N=Nu(t.idle),F=0,O=!1;if(R.clutchSlip=0,R.gear===1||R.shiftT>0){let Be=R.thr>.05?t.idle+R.thr*(t.redline-t.idle)*.9:t.idle;R.rpm=We(R.rpm,Math.min(Be,t.redline+100),1-Math.exp(-i*(R.thr>.05?7:4)))}else{let Be=t.idle*1.7+R.thr*t.redline*.3;if(z<Be&&(Math.abs(R.gear-2)<=1||R.gear===0)&&R.thr>.05){let $e=Math.max(z,t.idle*1.8+R.thr*t.redline*.42);R.rpm=We(R.rpm,$e,1-Math.exp(-i*10)),F=Nu(R.rpm)*R.thr*C*t.eta*.95,R.clutchSlip=1}else if(z<t.idle)R.rpm=We(R.rpm,t.idle+R.thr*400,1-Math.exp(-i*8)),F=(R.brk>.1?0:(.12+R.thr*.3)*N)*C*t.eta;else{R.rpm=z,O=!0;let $e=R.thr*Nu(R.rpm)-(1-R.thr)*N*(.1+R.rpm/t.redline*.35);R.rpm>t.redline&&($e=-N*.25,R.limiter=.08),R.limiter>0&&(R.limiter-=i,$e=Math.min($e,-N*.1)),F=$e*C*t.eta}}let B=O?t.Ie*C*C:0,H=(Be,be,$e,qe,ct,G,Ee)=>{let se=Math.max(Math.abs(G),3.5),ce=-Ee/se,Ce=t.mu*ct*Sv,ve=(Be+i/be*($e+Ce*t.rw*G/se))/(1+i/be*Ce*t.rw*t.rw/se),Je=i/be*qe;Math.abs(ve)<=Je?ve=0:ve-=Math.sign(ve)*Je;let gt=(ve*t.rw-G)/se,Mt=Math.hypot(gt,ce),ut=t.mu*ct*xp(Mt);if(Ce*Math.abs(gt)>ut*1.04&&qe<1){let En=Mt>1e-5?ut*gt/Mt:0;ve=Be+i/be*($e-En*t.rw),Math.abs(ve)<=Je?ve=0:ve-=Math.sign(ve)*Je,gt=(ve*t.rw-G)/se,Mt=Math.hypot(gt,ce),ut=t.mu*ct*xp(Mt)}return[ve,Mt>1e-5?ut*gt/Mt:0,Mt>1e-5?ut*ce/Mt:0,Mt]},w=R.brk*t.brake*(1-t.brakeBias)*t.rw+R.hb*t.hbTorque,k=H(R.wr,t.Iwr+B*S,F*S,w,A,c,h-t.b*R.r);R.wr=k[0];let V=k[1],J=k[2],re=Math.cos(v),ie=Math.sin(v),W=h+t.a*R.r,ee=c*re+W*ie,ne=-c*ie+W*re,j=R.brk*t.brake*t.brakeBias*t.rw,xe=H(R.wf,t.Iwf+B*M,F*M,j,b,ee,ne);R.wf=xe[0];let Z=xe[1]*re-xe[2]*ie,pe=xe[1]*ie+xe[2]*re,Pe=.5*1.2*t.CdA*u,$=V+Z-Pe*c-t.roll*t.m*_*Math.sign(c)*Math.min(1,Math.abs(c)),he=J+pe-Pe*h;$-=t.m*_*R.grade;let D=t.a*pe-t.b*J,Ne=$/t.m,fe=he/t.m;R.vx+=(r*Ne+a*fe)*i,R.vz+=(o*Ne+l*fe)*i,R.r+=D/t.Iz*i,u<.6&&R.thr<.05&&(R.brk>.1||R.hb>.5)&&(R.vx*=.8,R.vz*=.8,R.r*=.8),R.psi+=R.r*i,R.x+=R.vx*i,R.z+=R.vz*i,R.ax=We(R.ax,Ne,1-Math.exp(-i*8)),R.ay=We(R.ay,fe,1-Math.exp(-i*8)),R.u=c,R.v=h,R.slipR=k[3],R.slipF=xe[3],R.skid=Math.max(Lt((k[3]-.14)*3,0,1),Lt((xe[3]-.16)*3,0,1))*Lt(u/6,0,1),R.dist+=u*i;let Se=X.project(R.x,R.z,R.ti);R.ti=Se.i,R.s=Se.s,R.d=Se.d,R.y=Se.y;let me=Se.i,ke=(me+1)%X.n,[Re,I]=Ev(me,ke,Se.f),E=X.R[me*3],K=X.R[me*3+2],ae=X.T[me*3+1],de=Math.hypot(X.T[me*3],X.T[me*3+2]);R.grade=ae/de*(r*X.T[me*3]+o*X.T[me*3+2])/de;let le=Math.sin(R.psi),ze=Math.cos(R.psi),we=t.halfL,Ie=t.halfW,st=-1e9,_e=1e9,Oe=null,Ye=null;for(let[Be,be]of[[we,Ie],[we,-Ie],[-we,Ie],[-we,-Ie],[0,Ie],[0,-Ie]]){let $e=le*Be+ze*be,qe=ze*Be-le*be,ct=R.d+$e*E+qe*K;ct>st&&(st=ct,Oe=[Be,be]),ct<_e&&(_e=ct,Ye=[Be,be])}R.wallHit=0;for(let[Be,be,$e]of[[st-(I-.05),1,Oe],[Re+.05-_e,-1,Ye]]){if(Be<=0)continue;R.x-=E*Be*be,R.z-=K*Be*be;let qe=(R.vx*E+R.vz*K)*be;if(qe>0){let G=1.22*qe*t.m;R.vx-=E*be*qe*(1+.22),R.vz-=K*be*qe*(1+.22);let Ee=-K,se=E,ce=R.vx*Ee+R.vz*se,Ce=Math.min(Math.abs(ce),qe*.5)*Math.sign(ce);R.vx-=Ee*Ce,R.vz-=se*Ce;let ve=-E*be*G,Je=-K*be*G,gt=ve*r+Je*o,Mt=ve*a+Je*l;R.r+=($e[0]*Mt-$e[1]*gt)/t.Iz*.6,R.wallHit=qe}}}function Pp(){if(De.trans!=="at"||R.shiftT>0||R.gear<2||R.t-R.lastShift<.45)return;let i=ft.redline,e=ft.gears.length-1,t=R.thr>.85?i*.955:We(i*.38,i*.9,R.thr);if(R.rpm>t&&R.gear<e&&R.slipR<.3)Vu(1);else if(R.gear>2&&R.rpm<(R.brk>.2?i*.42:i*.29)){let n=ft.gears[R.gear-1]*ft.fd,s=ft.drive,r=s[0]*R.wf+s[1]*R.wr;Math.abs(r*n)*60/(2*Math.PI)<i*.88&&Vu(-1)}}var Fn={cars:[],group:new At,tailMat:null},Tl=[15921904,15921904,1710620,10133155,2965340,7019291,14210248,3885626,12896203];function Tv(i){Vt.add(Fn.group),Fn.tailMat=new Ke({color:4195332,emissive:16717064,emissiveIntensity:1.5});let e=["sedan","sedan","sedan","kei","kei","van","truck","truck","taxi","taxi"];for(let t=0;t<i;t++){let n=e[t%e.length],s=Hu[n],r=Tl[Math.floor(Ut()*Tl.length)];n==="taxi"&&(r=[1118481,14926107,3107644,15921904][t%4]),n==="truck"&&(r=[15921904,3104680,4033098][t%3]);let o=new Ke({color:r,vertexColors:!0,roughness:.38,metalness:.25,envMapIntensity:1}),a=new Ze(s.geo,o);a.castShadow=!0,a.receiveShadow=!0;let l=new Ze(s.tailGeo,Fn.tailMat);a.add(l);let c=new Ze(new Ot(s.Wd+.6,s.L+.8),je.mats.blob);c.rotation.x=-Math.PI/2,c.position.y=.03,a.add(c),Fn.group.add(a),Fn.cars.push({mesh:a,T:s,kind:n,s:0,lane:0,d:0,v:20,v0:22,cool:Le(4,12),pushV:0,pushD:0,yawOff:0,active:!0})}Ao()}function Ip(i){return X.LN[X.idxOf(i)]}function Lp(i,e){let t=X.ZN[X.idxOf(i)],n=t===2?26:t===0?17.5:20.5,s=e.kind==="truck"?.85:1;return n*s*(.85+e.seed*.35)+(e.lane===0?-2:e.lane*1.5)}function Dp(i,e){i.s=(e%X.L+X.L)%X.L;let t=Ip(i.s);i.lane=Math.floor(Ut()*t),i.kind==="truck"&&(i.lane=0),i.d=X.laneCenter(X.idxOf(i.s),i.lane),i.seed=Ut(),i.v=Lp(i.s,i)*.95,i.pushV=0,i.pushD=0,i.yawOff=0}function Ao(){let i=De.traffic,e=Math.min(Fn.cars.length,ts[De.quality].traffic);Fn.group.visible=i,Fn.cars.forEach((t,n)=>{t.active=i&&n<e,t.mesh.visible=t.active;let s=60+n/e*1600-260+Le(-15,15);Math.abs(s)<45&&(s+=110),Dp(t,R.s+s),t.x=t.z=1e9})}var Mr=i=>(i=i%X.L,i>X.L/2&&(i-=X.L),i<-X.L/2&&(i+=X.L),i),Av=ge();function Np(i){if(!De.traffic)return;let e=Fn.cars.filter(t=>t.active);for(let t of e){let n=Mr(t.s-R.s);if(n<-420||n>1500){let s=0,r;do r=R.s+(Ut()<.8?Le(500,1400):Le(-400,-260)),s++;while(s<6&&e.some(o=>o!==t&&Math.abs(Mr(o.s-r))<25));Dp(t,r)}}for(let t of e){let n=Ip(t.s);t.lane>=n&&(t.lane=n-1);let s=1e9,r=0;for(let p of e){if(p===t)continue;let v=Mr(p.s-t.s);v>0&&v<s&&Math.abs(p.d-t.d)<2.6&&(s=v,r=p.v)}let o=Mr(R.s-t.s),a=Math.hypot(R.vx,R.vz);o>0&&o<s&&Math.abs(R.d-t.d)<2.4&&(s=o,r=a),s-=t.T.L/2+2.5;let l=Lp(t.s,t),c=4+t.v*1.3+t.v*(t.v-r)/6,h=1.4*(1-Math.pow(t.v/l,4)-Math.pow(Math.max(0,c)/Math.max(1,s),2));if(h=Lt(h,-7,1.8),t.v=Math.max(0,t.v+h*i+t.pushV*i),t.pushV*=Math.exp(-i*3),t.braking=h<-1.2,t.cool-=i,t.cool<0&&t.kind!=="truck"){t.cool=Le(6,16);let p=t.lane+(s<40?Ut()<.5?1:-1:Ut()<.3?-1:0);if(p!==t.lane&&p>=0&&p<n){let v=X.laneCenter(X.idxOf(t.s),p);!e.some(y=>y!==t&&Math.abs(y.d-v)<2.4&&Math.abs(Mr(y.s-t.s))<22)&&!(Math.abs(R.d-v)<2.4&&Math.abs(Mr(R.s-t.s))<25)&&(t.lane=p)}}t.s=(t.s+t.v*i)%X.L;let u=X.idxOf(t.s),f=X.laneCenter(u,t.lane),d=t.d;t.d+=Lt(f-t.d,-1.6*i,1.6*i)+t.pushD*i,t.pushD*=Math.exp(-i*4);let g=X.W[u];t.d=Lt(t.d,-g/2+t.T.Wd/2+.3,g/2-t.T.Wd/2-.3),t.yawOff=We(t.yawOff,-Math.atan2((t.d-d)/Math.max(i,.001),Math.max(t.v,3)),.2);let x=X.at(t.s,t.d,Av),m=Math.atan2(X.T[u*3],X.T[u*3+2]);t.mesh.position.copy(x),t.mesh.rotation.set(-Math.atan(X.T[u*3+1]/Math.hypot(X.T[u*3],X.T[u*3+2])),m+t.yawOff,0,"YXZ"),t.x=x.x,t.z=x.z,t.yaw=m}Fn.tailMat.emissiveIntensity=oi.night*2.2+.4,Rv()}function Rv(){let i=Math.sin(R.psi),e=Math.cos(R.psi),t=ft.halfW,n=Math.max(3,Math.round(ft.halfL*2/(t*1.6))),s=[];for(let r=0;r<n;r++)s.push([-ft.halfL+t+(ft.halfL*2-2*t)*r/(n-1),t]);for(let r of Fn.cars){if(!r.active)continue;let o=r.x-R.x,a=r.z-R.z;if(o*o+a*a>225)continue;let l=r.yaw,c=Math.sin(l),h=Math.cos(l),u=r.T.Wd/2,f=Math.max(2,Math.round(r.T.L/(r.T.Wd*.9)));for(let[d,g]of s){let x=R.x+i*d,m=R.z+e*d;for(let p=0;p<f;p++){let v=-r.T.L/2+u+(r.T.L-2*u)*(p/(f-1)),_=r.x+c*v,y=r.z+h*v,T=x-_,b=m-y,A=Math.hypot(T,b),C=g+u;if(A>=C||A<1e-4)continue;T/=A,b/=A;let M=C-A,S=ft.m,L=r.T.mass,z=L/(S+L);R.x+=T*M*z,R.z+=b*M*z,r.pushD+=-(T*X.R[X.idxOf(r.s)*3]+b*X.R[X.idxOf(r.s)*3+2])*M*(1-z)*30;let N=c*r.v,F=h*r.v,O=(R.vx-N)*T+(R.vz-F)*b;if(O<0){let H=-1.25*O/(1/S+1/L);R.vx+=H/S*T,R.vz+=H/S*b,r.v=Math.max(0,r.v-H/L*(T*c+b*h)),r.pushD+=-H/L*(T*X.R[X.idxOf(r.s)*3]+b*X.R[X.idxOf(r.s)*3+2])*2;let w=-T*g,k=-b*g,V=d+(w*i+k*e),J=w*e-k*i,re=H*(T*i+b*e),ie=H*(T*e-b*i);R.r+=(V*ie-J*re)/ft.Iz*.5,Ae.onCrash(Math.abs(O))}}}}}var Xn=!0,oe={on:Xn,status:Xn?"loading":"off",user:null,uid:null,name:"",chips:null,cars:["ae"],joined:!1,casino:null,drive:null,room:null,peers:new Map,offset:0,sendT:0,listeners:[],err:""},yn=()=>{for(let i of oe.listeners)try{i()}catch(e){console.error(e)}},Eo=i=>!Xn||Ri(i).price===0||oe.cars.includes(i);async function Cv(){if(Xn)try{let i="https://www.gstatic.com/firebasejs/12.19.0/",e=l=>new URL("./"+l+new URL(import.meta.url).search,import.meta.url).href,[{initializeApp:t},n,s,r,o]=await Promise.all([import(i+"firebase-app.js"),import(i+"firebase-auth.js"),import(e("firebase-config.js")),import(e("net.js")),import(e("server-config.js"))]);oe.DRIVE_URL=o.SERVER_URL.replace(/\/ws$/,"/drive");let a=n.getAuth(t(s.firebaseConfig));oe.login=async()=>{let l=new n.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{await n.signInWithPopup(a,l)}catch(c){if(c&&(c.code==="auth/popup-blocked"||c.code==="auth/operation-not-supported-in-this-environment"))await n.signInWithRedirect(a,l);else throw c}},oe.logout=()=>(Al(),n.signOut(a)),n.onAuthStateChanged(a,l=>{if(oe.user=l,oe.casino&&(oe.casino.close(),oe.casino=null),!l){oe.status="signedout",oe.uid=null,oe.chips=null,oe.cars=["ae"],Al(),yn();return}oe.status="connecting",yn(),oe.getToken=()=>l.getIdToken(),oe.casino=r.connect({getToken:oe.getToken,onReady:(c,h)=>{oe.uid=h,_p(c.players&&c.players[h]),oe.status="online",yn()},onBatch:c=>{let h=!1;for(let u of c)u.type==="player"&&u.uid===oe.uid&&(_p(u.p),h=!0);h&&yn()},onStatus:(c,h)=>{!c&&oe.status==="online"&&(oe.status="connecting",yn()),h&&(oe.err=h,yn())}})})}catch(i){console.error(i),oe.status="error",oe.err="\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F",yn()}}function _p(i){oe.joined=!!i,i&&(oe.chips=i.chips,oe.name=i.name||"",oe.cars=["ae",...Array.isArray(i.cars)?i.cars:[]])}async function Pv(i){let e=await oe.casino.call("carBuy",{car:i});oe.cars=["ae",...e.cars],oe.chips=e.chips,yn()}function Ku(i){if(!Xn||!oe.getToken)return;Al(),oe.room=i,oe.leaving=!1;let e;try{e=new WebSocket(oe.DRIVE_URL+"?room="+encodeURIComponent(i))}catch{oe.err="\u90E8\u5C4B\u306B\u3064\u306A\u304C\u3089\u306A\u304B\u3063\u305F",yn();return}oe.drive=e,oe.roomState="connecting",yn(),e.onopen=async()=>{try{let t=await oe.getToken();e.send(JSON.stringify({type:"auth",token:t,name:oe.name||"\u30C9\u30E9\u30A4\u30D0\u30FC",car:Sp.car,paint:Sp.paint}))}catch{e.close()}},e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.now&&(oe.offset=We(oe.offset||n.now-Date.now(),n.now-Date.now(),.1)),Iv(n)},e.onclose=()=>{oe.drive===e&&(oe.drive=null,oe.roomState="off",Up(),yn(),oe.room===i&&!oe.leaving&&setTimeout(()=>{oe.room===i&&!oe.drive&&Ku(i)},2500))}}function Al(){oe.leaving=!0;let i=oe.drive;if(oe.drive=null,oe.room=null,oe.roomState="off",i)try{i.close()}catch{}Up(),yn()}function Ar(i){oe.drive&&oe.drive.readyState===1&&oe.roomState==="in"&&oe.drive.send(JSON.stringify(i))}function Iv(i){if(i.type==="welcome"){oe.roomState="in",oe.uid=i.you;for(let e of i.peers)Uu(e);i.race&&yp(i.race,!0),yn()}else if(i.type==="join")Uu(i.peer),zt(Ll(i.peer.name)+" \u304C\u6765\u305F","#9fe0ff",1.6),yn();else if(i.type==="leave")Gu(i.uid),yn();else if(i.type==="st"){let e=oe.peers.get(i.u);e&&(e.snaps.push({t:i.now,s:i.p}),e.snaps.length>30&&e.snaps.shift())}else if(i.type==="meta"){let e=oe.peers.get(i.u);e&&(e.car!==i.car||e.paint!==i.paint)&&(Gu(i.u),Uu({uid:i.u,name:i.name,car:i.car,paint:i.paint}))}else i.type==="race"?yp(i.race,!1):i.type==="result"?Wu(i):i.type==="error"&&zt(String(i.error||"\u30A8\u30E9\u30FC").slice(0,40),"#ff8a7a",2)}var Ll=i=>String(i||"\u30C9\u30E9\u30A4\u30D0\u30FC").slice(0,12);function Lv(i){let[e,t]=Zt(256,64);t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.roundRect?t.roundRect(2,8,252,48,14):t.rect(2,8,252,48),t.fill(),t.fillStyle="#fff",t.font='700 32px "Zen Kaku Gothic New","Hiragino Sans",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(Ll(i),128,33);let n=new Aa(new so({map:Kt(e,!1),depthTest:!1,transparent:!0,fog:!1}));return n.scale.set(2.4,.6,1),n.renderOrder=10,n}function Uu(i){if(!i||i.uid===oe.uid||oe.peers.has(i.uid))return;let e=Tp(i.car,i.paint||0,{noLights:!0});Vt.add(e.root);let t=Lv(i.name);t.position.y=Ri(i.car).look.kind==="bus"?4:2.2,e.root.add(t),oe.peers.set(i.uid,{uid:i.uid,name:Ll(i.name),car:i.car,paint:i.paint||0,veh:e,snaps:[],spec:Ri(i.car).spec,x:1e9,z:1e9,yaw:0,vx:0,vz:0,s:0})}function Gu(i){let e=oe.peers.get(i);e&&(Rp(e.veh),oe.peers.delete(i))}function Up(){for(let i of[...oe.peers.keys()])Gu(i)}var Dv=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t};function Nv(i){if(!oe.peers.size)return;let e=Date.now()+oe.offset-140;for(let t of oe.peers.values()){let n=t.snaps;if(!n.length){t.veh.root.visible=!1;continue}t.veh.root.visible=!0;let s=n[0],r=n[n.length-1];for(let _=0;_<n.length-1;_++)if(n[_].t<=e&&n[_+1].t>=e){s=n[_],r=n[_+1];break}let o;if(e>=r.t){let _=Math.min(.3,(e-r.t)/1e3);o=r.s.slice(),o[0]+=o[4]*_,o[2]+=o[5]*_}else{let _=Lt((e-s.t)/Math.max(1,r.t-s.t),0,1);o=s.s.map((y,T)=>T===3?Dv(y,r.s[3],_):We(y,r.s[T],_))}let[a,l,c,h,u,f,d,g,x,m]=o,p=t.veh.root;p.position.set(a,l,c),p.rotation.set(0,h,0);let v=Math.hypot(u,f);for(let _ of t.veh.wheels)_.spin.rotation.x+=v/t.spec.rw*i,_.front&&(_.steer.rotation.y=d);Ap(t.veh,m>.5?1:0,(m>.5?1.2:.08)+x*4.5);for(let _ of t.veh.pods)_.rotation.x=m>.5?-(_.userData.open||.7):0;t.x=a,t.z=c,t.yaw=h,t.vx=u,t.vz=f,t.s=o[10]}}function Uv(i){oe.roomState==="in"&&(oe.sendT-=i,!(oe.sendT>0)&&(oe.sendT=1/12,Ar({type:"st",p:[R.x,R.y,R.z,R.psi,R.vx,R.vz,R.delta,Math.min(R.rpm,19999),R.brk,Qe&&Qe.lightsOn?1:0,R.s,R.gear]})))}function Fv(){if(!oe.peers.size)return;let i=Math.sin(R.psi),e=Math.cos(R.psi),t=ft.halfL,n=ft.halfW,s=[-t+n,0,t-n];for(let r of oe.peers.values()){let o=r.x-R.x,a=r.z-R.z;if(o*o+a*a>400)continue;let l=r.spec,c=Math.sin(r.yaw),h=Math.cos(r.yaw),u=l.halfW,f=Math.max(2,Math.round(l.halfL*2/(l.halfW*1.8)));for(let d of s){let g=R.x+i*d,x=R.z+e*d;for(let m=0;m<f;m++){let p=-l.halfL+u+(l.halfL*2-2*u)*(m/(f-1)),v=g-(r.x+c*p),_=x-(r.z+h*p),y=Math.hypot(v,_),T=n+u;if(y>=T||y<1e-4)continue;v/=y,_/=y;let b=T-y,A=l.m/(ft.m+l.m);R.x+=v*b*A,R.z+=_*b*A;let C=(R.vx-r.vx)*v+(R.vz-r.vz)*_;if(C<0){let M=-1.25*C/(1/ft.m+1/l.m);R.vx+=M/ft.m*v,R.vz+=M/ft.m*_;let S=d-(v*i+_*e)*n,L=-(v*e-_*i)*n;R.r+=(S*M*(v*e-_*i)-L*M*(v*i+_*e))/ft.Iz*.5,Ae.onCrash(Math.abs(C))}}}}}var pn={cur:null};function yp(i,e){if(!i||!Array.isArray(i.grid))return;let t=i.grid.indexOf(oe.uid);if(pn.cur={id:i.id,startAt:i.startAt,laps:i.laps,grid:i.grid,me:t>=0,cross:0,done:!1,results:i.results||[],placed:!1,t:0},t<0){zt("\u30EC\u30FC\u30B9\u304C\u59CB\u307E\u3063\u305F\uFF08\u53C2\u52A0\u306F\u6B21\u304B\u3089\uFF09","#ffb347",2.5);return}if(e&&Date.now()+oe.offset>i.startAt){pn.cur.me=!1;return}let n=Math.floor(t/2),s=t%2,r=X.L-45-n*11;ws(r,X.laneCenter(X.idxOf(r),Math.min(s,X.LN[X.idxOf(r)]-1))),pn.cur.placed=!0,Bt.init=!1,ot("results").style.display="none",Ae.state==="menu"&&Qu(!0),Ae.state==="pause"&&Ts(!1)}function Ov(){let i=pn.cur;return i&&i.me&&!i.done&&Date.now()+oe.offset<i.startAt}function Bv(i,e){let t=pn.cur;if(!t||!t.me){ot("count").style.opacity=0;return}let n=Date.now()+oe.offset,s=(t.startAt-n)/1e3,r=ot("count");s>0?(r.style.opacity=1,r.textContent=s>3?"\u307E\u3082\u306A\u304F\u30B9\u30BF\u30FC\u30C8":String(Math.ceil(s))):s>-1.2?(r.style.opacity=1,r.textContent="GO!"):r.style.opacity=0,!(s>0||t.done)&&(t.t=-s,e&&(t.cross++,t.cross>t.laps?(t.done=!0,Ar({type:"fin",id:t.id,time:t.t}),zt("\u30B4\u30FC\u30EB "+ri(t.t),"#ffb347",3)):t.cross>1&&zt("\u30E9\u30C3\u30D7 "+(t.cross-1)+" / "+t.laps,"#fff",1.5)))}function Wu(i){let e=pn.cur;if(!e||e.id!==i.id)return;e.results=i.results;let t=ot("results");t.style.display="block",t.innerHTML="";let n=document.createElement("div");n.className="rh",n.textContent=`\u30EC\u30FC\u30B9\u7D50\u679C\uFF08${i.results.length}/${i.total}\u4EBA\u30B4\u30FC\u30EB\uFF09`,t.appendChild(n),i.results.forEach((s,r)=>{let o=document.createElement("div");o.className="rr"+(s.uid===oe.uid?" me":"");let a=document.createElement("b");a.textContent=r+1+"\u4F4D";let l=document.createElement("span");l.textContent=Ll(s.name);let c=document.createElement("span");c.className="num",c.textContent=ri(s.time),o.append(a,l,c),t.appendChild(o)}),clearTimeout(Wu.t),Wu.t=setTimeout(()=>{t.style.display="none"},12e3)}var jn={ctx:null,on:!1,init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}let i;try{i=new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ctx=i;let e=i.createGain();e.gain.value=De.sound?.7:0,e.connect(i.destination),this.master=e;let t=i.createConvolver(),n=i.sampleRate*2.2,s=i.createBuffer(2,n,i.sampleRate);for(let N=0;N<2;N++){let F=s.getChannelData(N);for(let O=0;O<n;O++)F[O]=(Math.random()*2-1)*Math.pow(1-O/n,3.2)}t.buffer=s;let r=i.createGain();r.gain.value=0,t.connect(r),r.connect(e),this.wet=r;let o=i.createGain();o.connect(e),o.connect(t),this.bus=o;let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let N=0;N<l.length;N++)l[N]=Math.random()*2-1;this.nb=a;let c=()=>{let N=i.createBufferSource();return N.buffer=a,N.loop=!0,N.start(),N},h=i.createWaveShaper(),u=new Float32Array(1024);for(let N=0;N<1024;N++){let F=N/512-1;u[N]=Math.tanh(F*2.6)}h.curve=u;let f=i.createBiquadFilter();f.type="lowpass",f.Q.value=2.2;let d=i.createGain();d.gain.value=0;let g=i.createGain();g.gain.value=.35;let x=(N,F)=>{let O=i.createOscillator();O.type=N;let B=i.createGain();return B.gain.value=F,O.connect(B),B.connect(g),O.start(),O};this.o1=x("sawtooth",.55),this.o2=x("square",.35),this.o3=x("sawtooth",.22),this.o4=x("triangle",.4),g.connect(h),h.connect(f),f.connect(d),d.connect(o),this.elp=f,this.eg=d;let m=c(),p=i.createBiquadFilter();p.type="bandpass",p.Q.value=1.2;let v=i.createGain();v.gain.value=0,m.connect(p),p.connect(v),v.connect(o),this.ibp=p,this.ig=v;let _=c(),y=i.createBiquadFilter();y.type="bandpass",y.Q.value=7,y.frequency.value=1150;let T=i.createBiquadFilter();T.type="bandpass",T.Q.value=9,T.frequency.value=1750;let b=i.createGain();b.gain.value=0,_.connect(y),_.connect(T),y.connect(b),T.connect(b),b.connect(o),this.tg=b,this.t1=y,this.t2=T;let A=c(),C=i.createBiquadFilter();C.type="lowpass",C.frequency.value=700;let M=i.createGain();M.gain.value=0,A.connect(C),C.connect(M),M.connect(o),this.wg=M;let S=c(),L=i.createBiquadFilter();L.type="lowpass",L.frequency.value=110;let z=i.createGain();z.gain.value=0,S.connect(L),L.connect(z),z.connect(o),this.rg=z,this.on=!0},burst(i,e,t,n="lowpass"){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();r.buffer=this.nb;let o=s.createBiquadFilter();o.type=n,o.frequency.value=e;let a=s.createGain(),l=s.currentTime;a.gain.setValueAtTime(t,l),a.gain.exponentialRampToValueAtTime(.001,l+i),r.connect(o),o.connect(a),a.connect(this.bus),r.start(l,Math.random()),r.stop(l+i+.05)},shift(){this.burst(.08,900,.25,"bandpass")},crash(i){this.burst(.5+Math.min(i,20)*.03,600,Math.min(1.2,.15+i*.06)),this.burst(.2,2500,Math.min(.5,i*.03),"highpass")},pop(){this.burst(.07,700+Math.random()*500,.5+Math.random()*.4)},setMute(i){this.master&&(this.master.gain.value=i?0:.7)},update(i,e){if(!this.on)return;let t=this.ctx.currentTime,n=.04,s=R.rpm,r=s/60*ft.cyl/2,o=s/ft.redline;this.o1.frequency.setTargetAtTime(r,t,.012),this.o2.frequency.setTargetAtTime(r*.5,t,.012),this.o3.frequency.setTargetAtTime(r*2.01,t,.012),this.o4.frequency.setTargetAtTime(r*1.5,t,.012);let a=R.thr;this.elp.frequency.setTargetAtTime(280+a*2600+o*2400,t,n),this.eg.gain.setTargetAtTime(.16+a*.3+o*.18-(R.limiter>0?.15:0),t,.02),this.ibp.frequency.setTargetAtTime(r*3.2,t,n),this.ig.gain.setTargetAtTime(a*o*.22,t,n);let l=Math.hypot(R.vx,R.vz);this.tg.gain.setTargetAtTime(R.skid*.32,t,.05),this.t1.frequency.setTargetAtTime(950+R.slipR*500,t,.1),this.t2.frequency.setTargetAtTime(1600+R.slipF*600,t,.1),this.wg.gain.setTargetAtTime(Math.min(.5,(l/55)**2*.35),t,.1),this.rg.gain.setTargetAtTime(Math.min(.6,l*.012),t,.1),this.wet.gain.setTargetAtTime(e*.55,t,.2),this._lastThr>.7&&R.thr<.3&&o>.68&&ft.m<5e3&&Math.random()<.6&&(this.pop(),setTimeout(()=>this.pop(),70+Math.random()*90)),this._lastThr=R.thr}},Ro={day:{sun:[-.38,.84,.4],sunCol:16773600,sunI:3.6,hs:14017263,hg:7037525,hI:.95,top:3042754,hor:12901359,bot:6975344,sky:16773328,size:35e-5,stars:0,glow:0,fog:12176345,fogD:21e-5,exp:.95,night:0,lamps:.04,win:0,lit:.12,bloom:.1,clouds:.75,moon:0,env:1,shadow:!0},dusk:{sun:[-.93,.075,.36],sunCol:16752990,sunI:2.6,hs:8158896,hg:3811876,hI:.75,top:1912670,hor:16750168,bot:2761256,sky:16747072,size:7e-4,stars:.12,glow:.12,fog:10517620,fogD:27e-5,exp:1.05,night:.55,lamps:.75,win:.6,lit:.55,bloom:.45,clouds:.65,moon:0,env:.9,shadow:!0},night:{sun:[.32,.72,-.5],sunCol:9347792,sunI:.22,hs:1844546,hg:789002,hI:.42,top:132364,hor:1448492,bot:460554,sky:10531032,size:12e-5,stars:1,glow:.32,fog:1053468,fogD:3e-4,exp:1.25,night:1,lamps:1,win:1,lit:1,bloom:.55,clouds:0,moon:1,env:.55,shadow:!1}},oi={night:1,tunnelF:0},Ht,ai,Rl=[],wn,wo,Cl,xl=null;function zv(){Ht=new gr(16777215,3),Ht.castShadow=!0,Ht.shadow.bias=-4e-4,Ht.shadow.normalBias=.04,Vt.add(Ht,Ht.target),ai=new Ka(12375024,6116680,1),Vt.add(ai);for(let i=0;i<8;i++){let e=new ys(16757866,0,42,1.05,.75,1.5);e.visible=!1,e.shadow.mapSize.set(512,512),e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.05,Vt.add(e,e.target),Rl.push(e)}}function Fp(){let i=ts[De.quality];Qe&&Qe.headL.forEach((e,t)=>{e.castShadow=i.headShadow&&t===0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.5,e.shadow.camera.far=80,e.shadow.bias=-6e-4,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function $u(){let i=ts[De.quality];ln.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pr)),ln.shadowMap.type=i.soft?Qa:ja,Ht.shadow.mapSize.set(i.shadow,i.shadow),Ht.shadow.map&&(Ht.shadow.map.dispose(),Ht.shadow.map=null);let e=i.shadow>=4096?115:i.shadow>=2048?95:70;Object.assign(Ht.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:1200}),Ht.shadow.camera.updateProjectionMatrix(),Ht.userData.ext=e,Rl.forEach((t,n)=>{t.visible=n<i.lampLights,t.castShadow=n<i.lampShadows,t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),Fp(),bt.far=i.far,bt.updateProjectionMatrix(),Vt.fog&&(Vt.fog.density=Ro[De.tod].fogD*(i.far<3e3?1.5:1)),Hv(),zp(),Fn.cars.length&&Ao(),ln.shadowMap.needsUpdate=!0,Vt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.needsUpdate=!0)})}var kv={uniforms:{tDiffuse:{value:null},uAmt:{value:.35},uAb:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmt, uAb; varying vec2 vUv;
    void main(){ vec2 c = vUv-0.5; float r = dot(c,c);
      vec3 col; col.r = texture2D(tDiffuse, vUv - c*uAb*r).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*uAb*r).b;
      col *= 1.0 - uAmt*smoothstep(0.08, 0.6, r);
      gl_FragColor = vec4(col,1.0); }`};function Hv(){let i=ts[De.quality];if(wn&&(wn.renderTarget1.dispose(),wn.renderTarget2.dispose(),wn=null),!i.bloom)return;let e=new on(innerWidth,innerHeight,{type:Dn,samples:i.aa?4:0,stencilBuffer:!0});wn=new cl(ln,e),wn.addPass(new hl(Vt,bt)),wo=new yr(new ue(innerWidth/2,innerHeight/2),.5,.45,1.6),wn.addPass(wo),Cl=new _r(kv),wn.addPass(Cl),wn.addPass(new ul),wo.strength=Ro[De.tod].bloom}function To(){let i=Ro[De.tod],e=ge(...i.sun).normalize();Ht.userData.dir=e,Ht.color.set(i.sunCol),Ht.intensity=i.sunI,Ht.castShadow=i.shadow,ai.color.set(i.hs),ai.groundColor.set(i.hg),ai.userData.base=i.hI,ai.userData.col=new ye(i.hs);let t=Wt.mat.uniforms;t.uTop.value.set(i.top),t.uHor.value.set(i.hor),t.uBot.value.set(i.bot),t.uSunDir.value.copy(e),t.uSunCol.value.set(i.sky),t.uSunSize.value=i.size,t.uStars.value=i.stars,t.uGlow.value=i.glow,t.uMoon.value=i.moon,t.uClouds.value=i.clouds,Vt.fog=new Ta(i.fog,i.fogD*(ts[De.quality].far<3e3?1.5:1)),ln.toneMappingExposure=i.exp,oi.night=i.night;let n=je.mats;n.lampHead.color.setScalar(.15+i.lamps*.85),n.pool.opacity=i.lamps*.55,n.city.emissiveIntensity=i.win*.9,n.reflector.color.setRGB(.6+i.night*1.6,.35+i.night*.8,.02),n.cableLight.color.setScalar(.3+i.lamps*2.5),n.line.emissive.setScalar(.02+i.night*.05),je.uniforms.uLit.value=i.lit,je.uniforms.uWin.value=i.win*.85,(je.signMats||[]).forEach(s=>{s.emissiveMap=s.map,s.emissiveIntensity=i.night*.32,s.needsUpdate=!0}),Wt.envLights.visible=i.night>.3,Wt.envLights.children.forEach(s=>{s.material.color.setRGB(3,1.8,.9).multiplyScalar(i.night)}),xl&&xl.dispose(),xl=Wt.pmrem.fromScene(Wt.envScene,.02,.1,1e3),Vt.environment=xl.texture,Vt.environmentIntensity=i.env,wo&&(wo.strength=i.bloom),Qe&&(Qe.lightsAuto=i.night>.3),je.paGlass&&(je.paGlass.emissiveIntensity=.15+i.win*1.3),je.vend&&(je.vend.material.emissiveIntensity=.15+i.night*1.4)}var Pl=class{constructor(e,t,n){this.max=e,this.i=0;let s=new Ct;this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.dur=new Float32Array(e).fill(1),this.size=new Float32Array(e),this.grow=new Float32Array(e),s.setAttribute("position",new Rt(this.pos,3)),s.setAttribute("aLife",new Rt(this.life,1)),s.setAttribute("aSize",new Rt(this.size,1)),this.mat=new kt({transparent:!0,depthWrite:!1,blending:n?fs:ki,fog:!0,uniforms:{uCol:{value:new ye(n?16752704:12567236)},uScale:{value:innerHeight/2},uLight:{value:1},...Te.fog},vertexShader:`attribute float aLife; attribute float aSize; varying float vL; uniform float uScale;
        #include <fog_pars_vertex>
        void main(){ vL = aLife; vec4 mvPosition = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mvPosition; gl_PointSize = aLife > 0.0 ? aSize*uScale/(-mvPosition.z) : 0.0;
        #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uCol; uniform float uLight; varying float vL;
        #include <fog_pars_fragment>
        void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); if(r>0.5) discard; float a = smoothstep(0.5,0.0,r) * vL;
        gl_FragColor = vec4(uCol*uLight, a*${n?"1.0":"0.38"});
        #include <fog_fragment>
        }`}),this.pts=new ur(s,this.mat),this.pts.frustumCulled=!1,Vt.add(this.pts)}emit(e,t,n,s,r,o,a,l,c=1){let h=this.i=(this.i+1)%this.max;this.pos.set([e,t,n],h*3),this.vel.set([s,r,o],h*3),this.life[h]=1,this.dur[h]=l,this.size[h]=a,this.grow[h]=c}update(e,t=0){for(let s=0;s<this.max;s++){if(this.life[s]<=0)continue;this.life[s]-=e/this.dur[s],this.vel[s*3+1]-=t*e;let r=Math.exp(-e*1.5);this.vel[s*3]*=r,this.vel[s*3+2]*=r,this.pos[s*3]+=this.vel[s*3]*e,this.pos[s*3+1]+=this.vel[s*3+1]*e,this.pos[s*3+2]+=this.vel[s*3+2]*e,this.size[s]+=this.grow[s]*e}let n=this.pts.geometry;n.attributes.position.needsUpdate=n.attributes.aLife.needsUpdate=n.attributes.aSize.needsUpdate=!0}},rn={max:2400,i:0,last:[null,null]};function Vv(){rn.mesh=new gs(new Ot(.2,1).rotateX(-Math.PI/2),new Dt({color:0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),rn.max);let i=new wt;i.scale.set(0,0,0),i.updateMatrix();for(let e=0;e<rn.max;e++)rn.mesh.setMatrixAt(e,i.matrix);rn.mesh.frustumCulled=!1,Vt.add(rn.mesh),rn.o=new wt}function Gv(i,e){let t=rn.last[i];if(!(t&&e.distanceTo(t)<.45)){if(t&&e.distanceTo(t)<2.5){let n=rn.o;n.position.copy(t).lerp(e,.5),n.position.y+=.02,n.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0),n.scale.set(1,1,e.distanceTo(t)+.04),n.updateMatrix(),rn.mesh.setMatrixAt(rn.i,n.matrix),rn.i=(rn.i+1)%rn.max,rn.mesh.instanceMatrix.needsUpdate=!0}rn.last[i]=e.clone()}}var Qe=null,Rr,Dl,Ae={state:"loading",camMode:0,shake:0,lightsManual:null,lap:{t:0,running:!1,best:null,last:null,sec:[],bestSec:[],cp:0},drift:{cur:0,mul:1,t:0,idle:0,total:0,best:0},prevS:0,msgT:0,zone:-1,wrong:0,time:0,onCrash(i){i>2&&(Ae.shake=Math.min(1,Ae.shake+i*.05),jn.crash(i)),i>4&&Ae.drift.cur>0&&(Ae.drift.cur=0,Ae.drift.mul=1,Ae.drift.t=0,zt("\u30C9\u30EA\u30D5\u30C8\u5931\u6557","#ff6b5b"))}};function zt(i,e="#fff",t=1.8){let n=ot("msg");n.textContent=i,n.style.color=e,n.style.opacity=1,Ae.msgT=t}var ri=i=>{if(i==null)return"--:--.---";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)},_n={};addEventListener("keydown",i=>{if(i.repeat){_n[i.code]=!0;return}_n[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),Ae.state==="run"?((i.code==="KeyE"||i.code==="ShiftLeft")&&Cr(1),(i.code==="KeyQ"||i.code==="ControlLeft")&&Cr(-1),i.code==="KeyC"&&(Ae.camMode=(Ae.camMode+1)%4),i.code==="KeyH"&&Op(),i.code==="KeyR"&&Xv(),i.code==="KeyT"&&Wv(),i.code==="KeyM"&&(De.sound=!De.sound,jn.setMute(!De.sound),Pr()),(i.code==="Escape"||i.code==="KeyP")&&Ts(!0)):Ae.state==="pause"&&(i.code==="Escape"||i.code==="KeyP")&&Ts(!1)});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});function Cr(i){if(De.trans==="mt"){if(R.gear+i===1&&i<0&&R.u>2)return;Vu(i)}}function Op(){let i=Qe.lightsOn;Ae.lightsManual=!i}function Wv(){let i=["day","dusk","night"];De.tod=i[(i.indexOf(De.tod)+1)%3],Ae.lightsManual=null,To(),Pr(),ju(),zt({day:"\u663C",dusk:"\u5915\u65B9",night:"\u591C"}[De.tod])}function Xv(){let i=R.s;ws(i+2,X.laneCenter(X.idxOf(i),0)),zt("\u30EA\u30BB\u30C3\u30C8"),Ae.drift.cur=0}var Nt={steer:0,gas:0,brk:0,hb:0,active:!1,sid:null,sx:0};function qv(){let i=ot("steerzone"),e=ot("steerknob");i.addEventListener("pointerdown",s=>{Nt.sid=s.pointerId,Nt.sx=s.clientX,i.setPointerCapture(s.pointerId),e.style.left=s.clientX+"px",e.style.bottom=innerHeight-s.clientY+"px"}),i.addEventListener("pointermove",s=>{s.pointerId===Nt.sid&&(Nt.steer=Lt((Nt.sx-s.clientX)/90,-1,1),e.style.transform=`translate(calc(-50% + ${-Nt.steer*60}px),50%)`)});let t=s=>{s.pointerId===Nt.sid&&(Nt.sid=null,Nt.steer=0,e.style.transform="translate(-50%,50%)")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);let n=(s,r,o)=>{let a=ot(s);a.addEventListener("pointerdown",c=>{c.preventDefault(),a.classList.add("dn"),a.setPointerCapture(c.pointerId),r()});let l=c=>{a.classList.remove("dn"),o&&o()};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l)};n("t_gas",()=>Nt.gas=1,()=>Nt.gas=0),n("t_brk",()=>Nt.brk=1,()=>Nt.brk=0),n("t_hb",()=>Nt.hb=1,()=>Nt.hb=0),n("t_up",()=>Cr(1)),n("t_dn",()=>Cr(-1)),n("t_cam",()=>Ae.camMode=(Ae.camMode+1)%4),n("t_pause",()=>Ts(!0))}var vp={prev:[]},Fu=0;function Yv(i){let e=_n.ArrowUp||_n.KeyW?1:0,t=_n.ArrowDown||_n.KeyS?1:0,n=_n.Space?1:0,s=_n.ArrowLeft||_n.KeyA?1:0,r=_n.ArrowRight||_n.KeyD?1:0,o=s-r;Fu+=Lt(o-Fu,-i*(o===0?6:4.2),i*(o===0?6:4.2));let a=Fu,l=!1,c=navigator.getGamepads?navigator.getGamepads():[];for(let h of c){if(!h)continue;let u=h.axes[0]||0;Math.abs(u)>.08&&(a=-Math.sign(u)*Math.pow((Math.abs(u)-.08)/.92,1.4),l=!0);let f=x=>h.buttons[x]?h.buttons[x].value||(h.buttons[x].pressed?1:0):0;e=Math.max(e,f(7)),t=Math.max(t,f(6)),n=Math.max(n,f(1)>.5?1:0,f(2)>.5?1:0);let d=vp.prev,g=x=>f(x)>.5&&!(d[x]>.5);g(5)&&Cr(1),g(4)&&Cr(-1),g(3)&&(Ae.camMode=(Ae.camMode+1)%4),g(9)&&Ts(!0),g(0)&&De.trans,g(12)&&Op(),vp.prev=h.buttons.map(x=>x.value||(x.pressed?1:0));break}return(Nt.sid!=null||Nt.gas||Nt.brk)&&(Nt.sid!=null&&(a=Nt.steer,l=!0),e=Math.max(e,Nt.gas),t=Math.max(t,Nt.brk),n=Math.max(n,Nt.hb)),n=Math.max(n,Nt.hb),{thr:e,brk:t,hb:n,steer:a,analog:l}}var Bt={yaw:0,pos:ge(),look:ge(),fov:62,init:!1},xn=ge(),Mo=ge(),Zv={i:0,f:0,s:0,d:0,y:0};function Kv(i){let e=Math.hypot(R.vx,R.vz),t=ge(Math.sin(R.psi),0,Math.cos(R.psi)),n=Qe.root.position;if(window.__CAMO){let d=window.__CAMO,g=Math.sin(R.psi),x=Math.cos(R.psi);bt.position.set(n.x+x*d[0]+g*d[2],n.y+d[1],n.z-g*d[0]+x*d[2]),bt.lookAt(n.x,n.y+.6,n.z),bt.fov=d[3]||40,bt.updateProjectionMatrix();return}if(Ae.state==="menu"){let d=R.psi+.7+Math.sin(performance.now()/1e3*.15)*.9,g=Qe.C.look,x=2.8+g.L*.82;Bt.pos.set(n.x+Math.sin(d)*x,n.y+.6+(g.H||1.3)*.5,n.z+Math.cos(d)*x),bt.position.copy(Bt.pos),bt.lookAt(n.x,n.y+(g.H||1.3)*.4,n.z),bt.fov=42;let m=innerWidth,p=innerHeight;m>700?bt.setViewOffset(m,p,-m*.2,0,m,p):bt.clearViewOffset(),bt.updateProjectionMatrix(),Bt.init=!1;return}let r=(e>4?Math.atan2(R.vx,R.vz):R.psi)-R.psi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let o=R.psi+(R.u>-1?r*.45:0)+(R.u<-1?Math.PI:0);Bt.init||(Bt.yaw=o,Bt.init=!0);let a=o-Bt.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;Bt.yaw+=a*(1-Math.exp(-i*(Ae.camMode>=2?30:6)));let l=ge(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),c=60,h=ge(0,1,0),u=-Math.atan(R.grade);if(Ae.camMode===0||Ae.camMode===1){let d=Qe.C.look,g=d.L,x=d.H||d.gh.roof,m=(Ae.camMode===0?3.3:5.5)+g*.55,p=(Ae.camMode===0?1:1.9)+x*.56;xn.copy(n).addScaledVector(l,-m),xn.y=n.y+p+R.grade*m*-1;let v=X.project(xn.x,xn.z,R.ti,Zv),_=X.W[v.i],y=_/2+.2,T=-_/2-X.PADL[v.i]-.2,b=v.d>y?v.d-y:v.d<T?v.d-T:0;b&&(xn.x-=X.R[v.i*3]*b,xn.z-=X.R[v.i*3+2]*b),xn.y=Math.max(xn.y,v.y+1),X.TUN[v.i]&&(xn.y=Math.min(xn.y,v.y+5.4));let A=1-Math.exp(-i*12);Bt.pos.lerp(xn,A),Bt.pos.distanceTo(xn)>30&&Bt.pos.copy(xn),Mo.copy(n).addScaledVector(t,2.5+g*.1),Mo.y+=.5+x*.35,Bt.look.copy(Mo),c=58+Math.min(e*3.6,220)*.075}else{let d=Qe.C.look,g=d.kind==="bus",x=Ae.camMode===2?[0,g?1.2:.55,d.L/2+.1]:g?[-.75,2.25,d.L/2-.9]:[-.33,d.gh.roof-.2,d.gh.z1*d.L/2-.15],m=Qe.body.getWorldQuaternion(new Pn);xn.set(...x).applyQuaternion(m).add(n),Bt.pos.copy(xn),Mo.set(0,x[1]-.08,30).applyQuaternion(m).add(n),Bt.look.copy(Mo),c=Ae.camMode===2?66+e*.12:70}bt.position.copy(Bt.pos);let f=Ae.shake*.25+Math.min(1,e/70)*.012;bt.position.x+=(Math.random()-.5)*f,bt.position.y+=(Math.random()-.5)*f,bt.lookAt(Bt.look),Ae.camMode===3&&bt.rotateZ(-Qe.body.rotation.z*.6),Ae.shake*=Math.exp(-i*5),Bt.fov=We(Bt.fov,c,1-Math.exp(-i*3)),bt.fov=Bt.fov,bt.updateProjectionMatrix(),Qe.body.visible=Ae.camMode!==3||!0}var So=ge();function $v(i){let e=Qe.root;e.position.set(R.x,R.y,R.z),e.rotation.set(-Math.atan(R.grade),R.psi,0,"YXZ"),Qe.body.rotation.z=We(Qe.body.rotation.z,Lt(R.ay*(ft.m>5e3?.011:.0075),-.08,.08),1-Math.exp(-i*6)),Qe.body.rotation.x=We(Qe.body.rotation.x,Lt(-R.ax*.0045,-.05,.05),1-Math.exp(-i*6)),Qe.body.position.y=-Math.abs(Qe.body.rotation.z)*.3;for(let a of Qe.wheels)a.spin.rotation.x+=(a.front?R.wf:R.wr)*i,a.front&&(a.steer.rotation.y=R.delta);let t=oi.tunnelF>.5,n=Ae.lightsManual!=null?Ae.lightsManual:Qe.lightsAuto||t,s=Qe.pods.length>0;Qe.lightsOn=n,Qe.popAngle=We(Qe.popAngle,n?1:0,1-Math.exp(-i*7));for(let a of Qe.pods)a.rotation.x=-(a.userData.open||.7)*Qe.popAngle;let r=s?Sl(.75,1,Qe.popAngle):n?1:0;Qe.headL.forEach(a=>{a.intensity=r*150,a.visible=r>.01}),Ap(Qe,r,(n?1.2:.08)+R.brk*4.5),Qe.M.rev.emissiveIntensity=R.gear===0?2.5:0,Qe.tailGlow&&(Qe.tailGlow.intensity=((n?1:0)+R.brk*3)*(.2+oi.night)*.6);let o=Math.hypot(R.vx,R.vz);if(R.skid>.25&&o>3){let a=Math.sin(R.psi),l=Math.cos(R.psi),c=Qe.C.look,h=c.zc-c.wb/2,u=c.trR/2;for(let[f,d]of[[0,u],[1,-u]])So.set(R.x+l*d+a*h,R.y+.02,R.z-a*d+l*h),Gv(f,So),R.slipR>.25&&Math.random()<R.skid*.9&&Rr.emit(So.x,So.y+.3,So.z,R.vx*.25+Le(-1,1),Le(.3,1.2),R.vz*.25+Le(-1,1),.9,Le(1.4,2.6),3.2)}else rn.last[0]=rn.last[1]=null;if(R.wallHit>2.5){for(let a=0;a<Math.min(30,R.wallHit*3);a++)Dl.emit(R.x+Le(-1,1),R.y+.5,R.z+Le(-1,1),R.vx*.5+Le(-4,4),Le(1,5),R.vz*.5+Le(-4,4),.12,Le(.3,.7),0);Ae.onCrash(R.wallHit)}Rr.mat.uniforms.uLight.value=.25+(1-oi.night)*.75+(n?.1:0)}var Sr=[];function Jv(i){let e=Ro[De.tod],t=X.TUN[R.ti]?1:0;oi.tunnelF=We(oi.tunnelF,t,1-Math.exp(-i*2.5));let n=oi.tunnelF;ai.intensity=ai.userData.base*(1-.8*n)+.25*n,ai.color.copy(ai.userData.col).lerp(new ye(16754784),n),Vt.environmentIntensity=e.env*(1-.7*n)+.1*n;let s=Ht.userData.dir,r=Ht.userData.ext,o=ge(R.x+Math.sin(R.psi)*r*.45,R.y,R.z+Math.cos(R.psi)*r*.45),a=s.clone(),l=ge(0,1,0).cross(a).normalize(),c=a.clone().cross(l),h=r*2/Ht.shadow.mapSize.x,u=o.dot(l),f=o.dot(c);o.addScaledVector(l,Math.round(u/h)*h-u).addScaledVector(c,Math.round(f/h)*h-f),Ht.target.position.copy(o),Ht.position.copy(o).addScaledVector(s,500);let d=ts[De.quality].lampLights;if(d>0&&e.lamps>.3){Sr.length=0;let g=je.lamps;for(let m=0;m<g.length;m++){let p=g[m],v=p.s-R.s;if(v>X.L/2&&(v-=X.L),v<-X.L/2&&(v+=X.L),v<-45||v>140)continue;let _=Math.hypot(p.p.x-R.x,p.p.z-R.z);Sr.push([_,p])}Sr.sort((m,p)=>m[0]-p[0]);let x=Sr.length>d?Sr[d][0]:200;for(let m=0;m<d;m++){let p=Rl[m],v=Sr[m];if(!v){p.intensity=0;continue}let _=v[1];p.position.copy(_.p),p.target.position.set(_.p.x,_.p.y-10,_.p.z),p.color.copy(_.col);let y=Lt((x-v[0])/25,0,1);p.intensity=(_.tunnel?50:170)*y*e.lamps,p.distance=_.tunnel?18:42,p.angle=_.tunnel?1.2:1.05}}else Rl.forEach(g=>g.intensity=0);je.blink&&je.mats.aviation.color.setRGB(1,.08,.04).multiplyScalar(performance.now()/1e3%1.6<.8?3*(.3+oi.night):.15),mt.waterN.offset.x+=i*.004,mt.waterN.offset.y+=i*.0025,Wt.mat.uniforms.uTime.value+=i,Wt.mesh.position.copy(bt.position),Wt.mesh.scale.setScalar(bt.far*.9),Cl&&(Cl.uniforms.uAb.value=Math.min(1,Math.hypot(R.vx,R.vz)/60)*.025)}function Ju(){let i=Ae.lap;i.t=0,i.running=!1,i.sec=[],i.cp=0,i.best=es.get("best_"+(De.traffic?"t":"n"),null),i.bestSec=es.get("bestsec_"+(De.traffic?"t":"n"),[]);let e=Ae.drift;if(e.cur=0,e.mul=1,e.t=0,e.total=0,e.best=es.get("driftbest",0),De.mode==="ta")ws(X.L-140,X.laneCenter(X.idxOf(X.L-140),0));else{let t=X.PAS.find(n=>n.id===De.pa);if(t){let n=t.s0+t.taper+12,s=X.idxOf(n);ws(n,-X.W[s]/2-X.PADL[s]+3.2)}else ws(30,X.laneCenter(X.idxOf(30),0))}Ae.prevS=R.s,Ae.zone=-1,Ae.time=0,Ao()}function Bp(i){Ae.time+=i;let e=R.s,t=Ae.prevS;Ae.prevS=e;let n=t>X.L-80&&e<80,s=e>X.L-80&&t<80,r=Math.hypot(R.vx,R.vz),o=X.ZN[R.ti];o!==Ae.zone&&(Ae.zone=o,ot("zone").textContent=Tr[o].name+"\u3000"+Tr[o].limit+"km/h");let a=Math.sin(R.psi)*X.T[R.ti*3]+Math.cos(R.psi)*X.T[R.ti*3+2];Ae.wrong=a<-.4&&R.u>4?Ae.wrong+i:0,Ae.wrong>1.2&&Ae.msgT<=0&&zt("\u9006\u8D70\u3057\u3066\u3044\u307E\u3059","#ff5b4b",1);let l=Ae.lap;if(De.mode==="ta"&&(l.running&&(l.t+=i),n&&(l.running&&l.cp>=2?(l.sec[2]=l.t-(l.sec[0]+l.sec[1]),l.last=l.t,l.best==null||l.t<l.best?(l.best=l.t,es.set("best_"+(De.traffic?"t":"n"),l.best),l.bestSec=l.sec.slice(),es.set("bestsec_"+(De.traffic?"t":"n"),l.bestSec),zt("\u30D9\u30B9\u30C8\u30E9\u30C3\u30D7 "+ri(l.t),"#ffb347",3)):zt("\u30E9\u30C3\u30D7 "+ri(l.t),"#fff",2.5)):l.running||zt("\u30BF\u30A4\u30E0\u8A08\u6E2C\u958B\u59CB","#ffb347"),l.running=!0,l.t=0,l.cp=0,l.sec=[]),s&&(l.running=!1),l.running)){let f=[X.L/3,X.L*2/3];if(l.cp<2&&e>f[l.cp]&&e<f[l.cp]+200){let d=l.t-(l.cp?l.sec[0]:0);l.sec[l.cp]=d;let g=l.bestSec[l.cp],x=l.bestSec.length===3?l.bestSec.slice(0,l.cp+1).reduce((m,p)=>m+p,0):null;if(x!=null){let m=l.t-x;zt("\u30BB\u30AF\u30BF\u30FC"+(l.cp+1)+"\u3000"+(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2),m<0?"#5bff9a":"#ff8a7a")}else zt("\u30BB\u30AF\u30BF\u30FC"+(l.cp+1)+"\u3000"+ri(l.t),"#fff");l.cp++}}let c=Ae.drift,h=Math.abs(R.beta)*180/Math.PI;if(h>11&&r>8&&R.u>0)c.idle=0,c.t+=i,c.cur+=i*(h-8)*Math.min(r*3.6,160)*.06*c.mul,c.mul=Math.min(5,1+Math.floor(c.t/2)*.5);else if(c.cur>0&&(c.idle+=i,c.idle>.9)){let f=Math.round(c.cur);De.mode==="drift"&&(c.total+=f,f>c.best&&(c.best=f,es.set("driftbest",f)),f>50&&zt("+"+f.toLocaleString()+" pt","#ffb347",1.4)),c.cur=0,c.mul=1,c.t=0}}var xt={pts:[],minX:0,minZ:0,sc:1};function jv(){let i=1e9,e=-1e9,t=1e9,n=-1e9;for(let r=0;r<X.n;r+=10){let o=X.P[r*3],a=X.P[r*3+2];i=Math.min(i,o),e=Math.max(e,o),t=Math.min(t,a),n=Math.max(n,a)}let s=340/Math.max(e-i,n-t);xt.sc=s,xt.ox=190-(i+e)/2*s,xt.oz=190-(t+n)/2*s;for(let r=0;r<X.n;r+=6)xt.pts.push([X.P[r*3]*s+xt.ox,X.P[r*3+2]*s+xt.oz,X.ZN[r]])}function Qv(){let i=ot("map"),e=i.getContext("2d");e.clearRect(0,0,380,380),e.lineCap="round",e.lineJoin="round",e.lineWidth=12,e.strokeStyle="rgba(0,0,0,.6)",e.beginPath(),xt.pts.forEach((o,a)=>a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.closePath(),e.stroke();let t=["#cfd5da","#9fc1e0","#7fd1ff","#cfd5da"];e.lineWidth=6;for(let o=1;o<xt.pts.length;o++){let a=xt.pts[o-1],l=xt.pts[o];e.strokeStyle=t[l[2]],e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(l[0],l[1]),e.stroke()}let n=xt.pts[0];e.fillStyle="#fff",e.fillRect(n[0]-2,n[1]-9,4,18),e.fillStyle="#1f5fbf",e.strokeStyle="#fff",e.lineWidth=1.5;for(let o of X.PAS){let a=X.at(o.c,-14);e.fillRect(a.x*xt.sc+xt.ox-6,a.z*xt.sc+xt.oz-6,12,12),e.strokeRect(a.x*xt.sc+xt.ox-6,a.z*xt.sc+xt.oz-6,12,12)}for(let o of oe.peers.values())e.fillStyle="#5bc0ff",e.beginPath(),e.arc(o.x*xt.sc+xt.ox,o.z*xt.sc+xt.oz,6,0,7),e.fill(),e.strokeStyle="#000",e.stroke();if(De.traffic){e.fillStyle="rgba(255,255,255,.75)";for(let o of Fn.cars)o.active&&(e.beginPath(),e.arc(o.x*xt.sc+xt.ox,o.z*xt.sc+xt.oz,3.2,0,7),e.fill())}let s=R.x*xt.sc+xt.ox,r=R.z*xt.sc+xt.oz;e.save(),e.translate(s,r),e.rotate(-R.psi+Math.PI),e.fillStyle="#ffb347",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-12),e.lineTo(8,9),e.lineTo(0,5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore()}function eM(){let i=ot("meter"),e=i.getContext("2d"),t=520,n=260,s=270,r=230;e.clearRect(0,0,t,t),e.fillStyle="rgba(6,8,10,.82)",e.beginPath(),e.arc(n,s,r,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=3,e.stroke();let o=ft.redline,a=Math.ceil((o+900)/1e3)*1e3,l=a<=4e3?100:250,c=Math.PI*.75,h=Math.PI*2.25,u=x=>c+(h-c)*(x/a);e.strokeStyle="#d62a20",e.lineWidth=18,e.beginPath(),e.arc(n,s,r-28,u(o),u(a)),e.stroke();for(let x=0;x<=a;x+=l){let m=u(x),p=x%1e3===0,v=p?30:14;e.strokeStyle=x>=o?"#ff5b4b":"#e8e8e2",e.lineWidth=p?5:2.5,e.beginPath(),e.moveTo(n+Math.cos(m)*(r-18),s+Math.sin(m)*(r-18)),e.lineTo(n+Math.cos(m)*(r-18-v),s+Math.sin(m)*(r-18-v)),e.stroke(),p&&(e.fillStyle="#e8e8e2",e.font='700 30px "Chakra Petch",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(x/1e3,n+Math.cos(m)*(r-72),s+Math.sin(m)*(r-72)))}e.fillStyle="rgba(232,232,226,.6)",e.font='600 18px "Chakra Petch",sans-serif',e.fillText("\xD71000 r/min",n,s+62);let f=u(Lt(R.rpm,0,a));e.strokeStyle="#ffb347",e.lineWidth=7,e.shadowColor="rgba(255,150,40,.8)",e.shadowBlur=14,e.beginPath(),e.moveTo(n-Math.cos(f)*26,s-Math.sin(f)*26),e.lineTo(n+Math.cos(f)*(r-30),s+Math.sin(f)*(r-30)),e.stroke(),e.shadowBlur=0,e.fillStyle="#222",e.beginPath(),e.arc(n,s,20,0,7),e.fill();let d=Math.round(Math.hypot(R.vx,R.vz)*3.6);e.fillStyle="#fff",e.font='700 84px "Chakra Petch",sans-serif',e.textAlign="center",e.fillText(d,n,s+128),e.font='600 22px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText("km/h",n,s+176);let g=R.gear===0?"R":R.gear===1?"N":String(R.gear-1);e.fillStyle=R.rpm>o*.93?"#ff5b4b":"#ffb347",e.font='700 64px "Chakra Petch",sans-serif',e.fillText(g,n+118,s-56),e.font='600 18px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.6)",e.fillText(De.trans.toUpperCase(),n+118,s-12),Qe.lightsOn&&(e.fillStyle="#5bc0ff",e.fillText("LIGHT",n-118,s-12)),R.hb>.5&&(e.fillStyle="#ff5b4b",e.fillText("(P)",n-118,s-40))}function tM(){let i=ot("tl"),e=Math.hypot(R.vx,R.vz)*3.6,t=Ae.drift,n=Ae.lap,s="";De.mode==="ta"?(s+=`<div class="lbl">\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF${De.traffic?"\uFF08\u4EA4\u901A\u3042\u308A\uFF09":""}</div><div class="big num">${n.running?ri(n.t):"--:--.---"}</div>`,s+=`<div class="row"><span>\u30D9\u30B9\u30C8</span><span class="num">${ri(n.best)}</span></div><div class="row"><span>\u524D\u5468</span><span class="num">${ri(n.last)}</span></div>`,s+=`<div class="row"><span>\u30BB\u30AF\u30BF\u30FC</span><span class="num">${n.cp+(n.running?1:0)}/3</span></div>`):De.mode==="drift"?(s+=`<div class="lbl">\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1</div><div class="big num">${t.total.toLocaleString()} pt</div>`,s+=`<div class="row"><span>\u6700\u9AD8</span><span class="num">${t.best.toLocaleString()} pt</span></div><div class="row"><span>\u89D2\u5EA6</span><span class="num">${(Math.abs(R.beta)*57.3).toFixed(0)}\xB0</span></div>`):(s+=`<div class="lbl">\u30D5\u30EA\u30FC\u8D70\u884C</div><div class="big num">${(R.dist/1e3).toFixed(2)} km</div>`,s+=`<div class="row"><span>\u8D70\u884C\u6642\u9593</span><span class="num">${ri(Ae.time).slice(0,-2)}</span></div>`,s+=`<div class="row"><span>\u6A2AG</span><span class="num">${(Math.abs(R.ay)/9.81).toFixed(2)} G</span></div>`),pn.cur&&pn.cur.me&&!pn.cur.done&&Date.now()+oe.offset>pn.cur.startAt&&(s=`<div class="lbl">\u30EC\u30FC\u30B9\uFF08${pn.cur.grid.length}\u53F0\uFF09</div><div class="big num">${ri(pn.cur.t)}</div><div class="row"><span>\u5468\u56DE</span><span class="num">${Math.max(0,Math.min(pn.cur.cross,pn.cur.laps))} / ${pn.cur.laps}</span></div>`+s.replace(/<div class="lbl">.*?<\/div><div class="big num">.*?<\/div>/,"")),Xn&&oe.chips!=null&&(s+=`<div class="row"><span>\u30C1\u30C3\u30D7</span><span class="num">${vl(oe.chips)}</span></div>`),oe.roomState==="in"&&(s+=`<div class="row"><span>\u90E8\u5C4B</span><span class="num">${oe.peers.size+1}\u4EBA</span></div>`),i.innerHTML=s;let r=ot("drift");t.cur>5&&(De.mode==="drift"||De.mode==="free")?(r.style.opacity=1,r.children[0].textContent=Math.round(t.cur).toLocaleString(),r.children[1].textContent="x"+t.mul.toFixed(1)+"\u3000"+(Math.abs(R.beta)*57.3).toFixed(0)+"\xB0"):r.style.opacity=0}var Ou=[{k:"mode",t:"\u30E2\u30FC\u30C9",o:[["free","\u30D5\u30EA\u30FC\u8D70\u884C"],["ta","\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF"],["drift","\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1"]]},{k:"course",t:"\u30B3\u30FC\u30B9",o:Object.entries(Il).map(([i,e])=>[i,e.name.replace(/（.*）/,"")+" "+e.km+"km"])},{k:"pa",t:"\u30B9\u30BF\u30FC\u30C8\u5730\u70B9",o:null},{k:"tod",t:"\u6642\u9593\u5E2F",o:[["day","\u663C"],["dusk","\u5915\u65B9"],["night","\u591C"]]},{k:"traffic",t:"\u4E00\u822C\u8ECA",o:[[!0,"\u3042\u308A"],[!1,"\u306A\u3057"]]},{k:"trans",t:"\u30DF\u30C3\u30B7\u30E7\u30F3",o:[["at","AT"],["mt","MT\uFF08E/Q\uFF09"]]},{k:"assist",t:"\u30AB\u30A6\u30F3\u30BF\u30FC\u30A2\u30B7\u30B9\u30C8",o:[[!0,"ON"],[!1,"OFF"]]},{k:"quality",t:"\u753B\u8CEA",o:[["low","\u4F4E\uFF08iPad\uFF09"],["mid","\u4E2D"],["high","\u9AD8"]]},{k:"sound",t:"\u30B5\u30A6\u30F3\u30C9",o:[[!0,"ON"],[!1,"OFF"]]}];function Pr(){es.set("settings",De)}function ju(){for(let i of["opts","opts2"]){let e=ot(i);if(e){for(let t of Ou)t.k==="pa"&&(t.o=[["start","\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3"],...X.PAS.map(n=>[n.id,n.name])]);e.innerHTML=Ou.map(t=>`<div class="opt"><div class="t">${t.t}</div><div class="seg">${t.o.map(([n,s],r)=>`<button data-k="${t.k}" data-i="${r}" class="${De[t.k]===n?"sel":""}">${s}</button>`).join("")}</div></div>`).join(""),e.onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=Ou.find(a=>a.k===n.dataset.k),r=s.o[+n.dataset.i][0],o=De[s.k];if(De[s.k]=r,Pr(),ju(),s.k==="tod"&&(Ae.lightsManual=null,To()),s.k==="quality"&&o!==r&&($u(),zt("\u5EFA\u7269\u306E\u91CF\u306F\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u53CD\u6620\u3055\u308C\u307E\u3059","#fff",2.5)),s.k==="traffic"&&Ao(),s.k==="course"&&o!==r){zt("\u30B3\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u307E\u3059\u2026","#fff",3),setTimeout(()=>location.reload(),300);return}(s.k==="pa"||s.k==="mode")&&Ae.state==="pause"&&zt("\u300C\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u3084\u308A\u76F4\u3059\u300D\u3067\u53CD\u6620","#fff",2),s.k==="sound"&&jn.setMute(!r),s.k==="trans"&&r==="at"&&R.gear<2&&(R.gear=2)}}}}function Ts(i){i&&Ae.state!=="run"||!i&&Ae.state!=="pause"||(Ae.state=i?"pause":"run",ot("menu").style.display=i?"flex":"none",ot("mtitle").textContent=i?"\u30DD\u30FC\u30BA":"\u9996\u90FD\u9AD8\u30CA\u30A4\u30C8\u30E9\u30F3",ot("start").textContent=i?"\u518D\u958B":"\u8D70\u308A\u51FA\u3059",ot("restart").hidden=!i,i&&Xu(),jn.ctx&&!oe.peers.size&&(i?jn.ctx.suspend():jn.ctx.resume()))}function Qu(i){if(Ae.state==="pause"){Ts(!1);return}jn.init(),jn.setMute(!De.sound),ot("menu").style.display="none",ot("hud").classList.add("on"),bt.clearViewOffset(),zy&&(ot("touch").classList.add("on"),document.body.classList.add("tm")),i!==!0?Ju():Ao(),Ae.state="run",Bt.init=!1,zt(De.mode==="ta"?"\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u3092\u901A\u904E\u3067\u8A08\u6E2C\u958B\u59CB":De.mode==="drift"?"\u6ED1\u3089\u305B\u3066\u30DD\u30A4\u30F3\u30C8\u3092\u7A3C\u3052":"\u9996\u90FD\u9AD8\u3078\u3088\u3046\u3053\u305D","#fff",2.5);try{wp.focus()}catch{}}function zp(){let i=innerWidth,e=innerHeight;ln.setSize(i,e,!1),bt.aspect=i/e,bt.updateProjectionMatrix(),wn&&(wn.setPixelRatio(ln.getPixelRatio()),wn.setSize(i,e)),Rr&&(Rr.mat.uniforms.uScale.value=Dl.mat.uniforms.uScale.value=e*ln.getPixelRatio()/2)}addEventListener("resize",zp);var Mp=performance.now(),yl=60,Bu=0;function kp(i){requestAnimationFrame(kp);let e=Math.min(.05,(i-Mp)/1e3);if(Mp=i,yl=We(yl,1/Math.max(e,.001),.05),Ae.state==="run"){let t=Yv(e);Ov()&&(t={thr:t.thr,brk:0,hb:1,steer:0,analog:!0});let n=Math.ceil(e/(1/240)),s=e/n;for(let o=0;o<n;o++)Cp(s,t);Pp(),Fv(),Np(e);let r=Ae.prevS;Bp(e),Bv(e,r>X.L-80&&R.s<80),Ae.msgT>0&&(Ae.msgT-=e,Ae.msgT<=0&&(ot("msg").style.opacity=0))}else Ae.state==="pause"&&!oe.peers.size&&(e=0);Ae.state!=="loading"&&(Ae.state!=="run"&&Ae.msgT>0&&(Ae.msgT-=e,Ae.msgT<=0&&(ot("msg").style.opacity=0)),Nv(e),Uv(e),$v(e),Kv(e),Jv(e),Rr.update(e,-.4),Dl.update(e,9.8),jn.update(e,oi.tunnelF),Bu-=e,Ae.state==="run"&&Bu<=0&&(Bu=1/30,eM(),tM(),Qv(),ot("fps").textContent=Math.round(yl)+" fps"),wn?wn.render():ln.render(Vt,bt))}async function nM(){try{ji(.05),await Ms(),Zy(),jy(),ji(.15),await Ms();let i=new At;if(Vt.add(i),Qy(i),ji(.35),await Ms(),ev(i),ji(.5),await Ms(),iv(i),sv(i),ji(.7),await Ms(),je.lamps.sort((e,t)=>e.s-t.s),rv(),zv(),await _v(),ji(.75),El){let e=document.createElement("div");e.textContent="\u8ECA\u306E3D\u30E2\u30C7\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08"+El+"\uFF09",e.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:99;background:rgba(160,20,20,.85);color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:6px;max-width:90vw",document.body.appendChild(e),setTimeout(()=>e.remove(),15e3)}Er(Eo(De.car)?De.car:"ae",De.paint,!0),Rr=new Pl(500,null,!1),Dl=new Pl(300,null,!0),Vv(),ws(30,X.laneCenter(X.idxOf(30),0)),Tv(ts.high.traffic),ji(.85),await Ms(),jv(),qv(),$u(),To(),ot("tlen").textContent=(X.L/1e3).toFixed(1),ot("cname").textContent=Il[qu].name,Xu(),oe.listeners.push(()=>{Xn&&oe.status==="online"&&Qe&&Qe.id!==De.car&&Eo(De.car)&&Er(De.car,De.paint,!0),Xu()}),Cv(),ln.compile(Vt,bt),ji(1),await Ms(),ot("loading").style.display="none",Ae.state="menu",ot("start").onclick=()=>Qu(),ot("restart").onclick=()=>{Ts(!1),Ju()},document.querySelectorAll(".tabs button").forEach(e=>e.onclick=()=>iM(e.dataset.tab)),Xn||(ot("tabonline").textContent="\u307F\u3093\u306A\u3067\u8D70\u308B"),requestAnimationFrame(kp),window.__ready=!0}catch(i){ot("err").textContent="\u30A8\u30E9\u30FC: "+i.message+`
`+(i.stack||""),console.error(i)}}window.addEventListener("error",i=>{let e=ot("err");e&&(e.textContent+=`
`+i.message)});window.__GAME={car:R,GAME:Ae,S:De,TR:X,NET:oe,switchCar:Er,CARS:Es,joinRoom:Ku,sendDrive:Ar,RACE:pn,camera:bt,renderer:ln,scene:Vt,PCARf:()=>Qe,startGame:Qu,applyTOD:To,applyQuality:$u,KEYS:_n,placeCarAt:ws,stepCar:Cp,autoShift:Pp,updateTraffic:Np,updateMode:Bp,resetMode:Ju,setTod:i=>{De.tod=i,To()},fps:()=>yl};var Sp={get car(){return De.car},get paint(){return De.paint}},_l=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),vl=i=>i==null?"\u2014":Math.floor(i).toLocaleString("ja-JP");function Er(i,e=0,t){Eo(i)||(i="ae");let n=Ri(i).look;if(e=Lt(e|0,0,n.paints.length-1),(!t||Eo(De.car))&&(De.car=i,De.paint=e,Pr()),Qe&&Qe.id===i){zu(Qe.M.paint,n,e),oe.roomState==="in"&&Ar({type:"meta",car:i,paint:e});return}let s=Math.hypot(R.vx,R.vz);Qe&&Rp(Qe),Qe=Tp(i,e),Vt.add(Qe.root),wv(i),s>1&&(R.wr=R.wf=R.u/ft.rw,R.gear=Math.min(R.gear,ft.gears.length-1)),Fp(),Qe.lightsAuto=Ro[De.tod].night>.3,oe.roomState==="in"&&Ar({type:"meta",car:i,paint:e})}function iM(i){document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i));for(let e of["run","garage","online"])ot("p_"+e).hidden=e!==i}function sM(i){let e=i.spec,t=0;for(let s=1e3;s<=e.redline;s+=100){let r=(()=>{let o=e.torque;for(let a=1;a<o.length;a++)if(s<o[a][0])return We(o[a-1][1],o[a][1],(s-o[a-1][0])/(o[a][0]-o[a-1][0]));return o[o.length-1][1]})();t=Math.max(t,r*s/9549)}let n=e.drive[0]>0&&e.drive[1]>0?"4WD":e.drive[0]>0?"FF":i.look.kind==="bus"?"RR":e.wd<.5?"MR":"FR";return`\u7D04${Math.round(t*1.36)}PS\u30FB${Math.round(e.m).toLocaleString("ja-JP")}kg\u30FB${n}\u30FB${e.gears.length-2}\u901F`}function Ml(){let i=ot("wallet");Xn?oe.status==="online"&&oe.joined?i.innerHTML=`<span>\u30AB\u30B8\u30CE\u306E\u6B8B\u9AD8</span><span class="num">${vl(oe.chips)}</span>`:oe.status==="online"?i.innerHTML='<span class="note">\u307E\u3060\u30AB\u30B8\u30CE\u306B\u53C2\u52A0\u3057\u3066\u306A\u3044\u3088\u3002<a href="./" style="color:#ffb347">\u30AB\u30B8\u30CE\u306E\u30DA\u30FC\u30B8</a>\u3067\u53C2\u52A0\u3059\u308B\u3068\u8ECA\u3092\u8CB7\u3048\u308B\u3002</span>':i.innerHTML='<span class="note">\u8ECA\u3092\u8CB7\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u306D\uFF08\u300C\u307F\u3093\u306A\u3067\u8D70\u308B\u300D\u30BF\u30D6\uFF09\u3002</span>':i.innerHTML='<span class="note">\u3053\u306E\u7248\u306F\u5168\u90E8\u306E\u8ECA\u3092\u8A66\u4E57\u3067\u304D\u308B\u3002\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u7248\u3067\u306F\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8CFC\u5165\u3002</span>',ot("garage").innerHTML=Es.map(e=>{let t=Eo(e.id),n=De.car===e.id,s;n?s='<span class="price">\u904B\u8EE2\u4E2D</span>':t?s=`<button data-sel="${e.id}">${Xn?"\u4E57\u308B":"\u8A66\u4E57"}</button>`:s=`<span class="price">${vl(e.price)} \u30C1\u30C3\u30D7</span><button class="buy" data-buy="${e.id}" ${oe.status==="online"&&oe.joined&&oe.chips>=e.price?"":"disabled"}>\u8CB7\u3046</button>`;let r=n?`<div class="paints">${e.look.paints.map((o,a)=>`<button data-paint="${a}" class="${De.paint===a?"sel":""}" aria-label="${_l(o.n)}" title="${_l(o.n)}" style="background:linear-gradient(#${o.top.toString(16).padStart(6,"0")} 55%,#${o.bot.toString(16).padStart(6,"0")} 55%)"></button>`).join("")}</div>`:"";return`<div class="gcar${n?" cur":""}"><b>${_l(e.name)}</b><div class="act">${t&&Xn&&e.price>0&&!n?'<span class="note">\u6240\u6301</span>':""}${s}</div><div class="sub">${_l(e.sub)}</div><div class="sp">${sM(e)}</div>${r}</div>`}).join(""),ot("garage").onclick=async e=>{let t=e.target.closest("button");if(t){if(t.dataset.sel)Er(t.dataset.sel,0),Ml();else if(t.dataset.paint!=null)Er(De.car,+t.dataset.paint),Ml();else if(t.dataset.buy){let n=Ri(t.dataset.buy);if(t.dataset.confirm!=="1"){t.dataset.confirm="1",t.textContent=vl(n.price)+" \u3067\u8CB7\u3046\uFF1F";return}t.disabled=!0,t.textContent="\u8CFC\u5165\u4E2D\u2026";try{await Pv(n.id),Er(n.id,0),zt(n.name+" \u3092\u8CB7\u3063\u305F\uFF01","#ffb347",2.5)}catch(s){zt(String(s.message||s).slice(0,40),"#ff8a7a",2.5)}Ml()}}}}function rM(){let i=ot("online");if(!Xn){i.innerHTML='<p class="note">\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308B\u6A5F\u80FD\u306F\u3001\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u306E\u30B5\u30A4\u30C8\u306B\u7F6E\u3044\u305F\u7248\uFF08Google\u30ED\u30B0\u30A4\u30F3\u30FB\u540C\u3058\u90E8\u5C4B\u306B\u5165\u308B\uFF09\u3067\u4F7F\u3048\u308B\u3088\u3002\u3053\u306E\u7248\u306F1\u4EBA\u7528\u3002</p>';return}i.innerHTML="";let e=document.createElement("div");e.className="orow";let t=document.createElement("span");t.className="note",oe.status==="loading"?t.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026":oe.status==="error"?t.textContent=oe.err||"\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u63A5\u7D9A\u3067\u304D\u306A\u3044":oe.user?t.textContent=oe.status==="online"?"\u30ED\u30B0\u30A4\u30F3\u4E2D\uFF1A"+(oe.name||oe.user.displayName||""):"\u63A5\u7D9A\u4E2D\u2026":t.textContent="Google\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8ECA\u3092\u8CB7\u3048\u3066\u3001\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u3067\u8D70\u308C\u308B\u3002",e.appendChild(t);let n=document.createElement("button");if(n.className="ob"+(oe.user?"":" pri"),n.textContent=oe.user?"\u30ED\u30B0\u30A2\u30A6\u30C8":"Google\u3067\u30ED\u30B0\u30A4\u30F3",n.onclick=async()=>{try{oe.user?await oe.logout():await oe.login()}catch{zt("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u306A\u304B\u3063\u305F","#ff8a7a")}},oe.status!=="loading"&&oe.status!=="error"&&e.appendChild(n),i.appendChild(e),!oe.user||oe.status!=="online")return;let s=document.createElement("div");s.className="orow";let r=document.createElement("input");r.value=De.room,r.maxLength=16,r.setAttribute("aria-label","\u90E8\u5C4B\u306E\u540D\u524D"),r.placeholder="\u90E8\u5C4B\u306E\u540D\u524D\uFF08\u82F1\u6570\u5B57\uFF09";let o=document.createElement("button");o.className="ob pri",o.textContent=oe.room?"\u90E8\u5C4B\u3092\u51FA\u308B":"\u90E8\u5C4B\u306B\u5165\u308B",o.onclick=()=>{if(oe.room){Al();return}let l=r.value.trim();if(!/^[A-Za-z0-9_-]{1,16}$/.test(l)){zt("\u90E8\u5C4B\u306E\u540D\u524D\u306F\u82F1\u6570\u5B5716\u6587\u5B57\u307E\u3067","#ff8a7a");return}De.room=l,Pr(),Ku(l)},s.append(r,o),i.appendChild(s);let a=document.createElement("p");if(a.className="note",a.textContent=oe.room?oe.roomState==="in"?`\u90E8\u5C4B\u300C${oe.room}\u300D\u306B\u3044\u308B\uFF08${oe.peers.size+1}\u4EBA\uFF09\u3002\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u305F\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308C\u308B\u3002`:"\u90E8\u5C4B\u306B\u63A5\u7D9A\u4E2D\u2026":"\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u3066\u300C\u90E8\u5C4B\u306B\u5165\u308B\u300D\u3002",i.appendChild(a),oe.roomState==="in"){let l=document.createElement("div");l.className="plist";let c=document.createElement("div"),h=document.createElement("span");h.textContent=(oe.name||"\u3042\u306A\u305F")+"\uFF08\u3042\u306A\u305F\uFF09";let u=document.createElement("span");u.textContent=Ri(De.car).name,c.append(h,u),l.appendChild(c);for(let m of oe.peers.values()){let p=document.createElement("div"),v=document.createElement("span");v.textContent=m.name;let _=document.createElement("span");_.textContent=Ri(m.car).name,p.append(v,_),l.appendChild(p)}i.appendChild(l);let f=document.createElement("div");f.className="orow";let d=document.createElement("select");d.setAttribute("aria-label","\u5468\u56DE\u6570");for(let m of[1,2,3]){let p=document.createElement("option");p.value=m,p.textContent=m+"\u5468",De.laps===m&&(p.selected=!0),d.appendChild(p)}d.onchange=()=>{De.laps=+d.value,Pr()};let g=document.createElement("button");g.className="ob pri",g.textContent="\u307F\u3093\u306A\u3067\u30EC\u30FC\u30B9\u958B\u59CB",g.onclick=()=>{Ar({type:"race",laps:De.laps})},f.append(d,g),i.appendChild(f);let x=document.createElement("p");x.className="note",x.textContent="\u90E8\u5C4B\u306E\u5168\u54E1\u304C\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u624B\u524D\u306B\u4E26\u3093\u3067\u30016\u79D2\u5F8C\u306B\u30B9\u30BF\u30FC\u30C8\u3002\u4E00\u822C\u8ECA\u306E\u6D41\u308C\u306F\u4EBA\u306B\u3088\u3063\u3066\u9055\u3046\u306E\u3067\u3001\u30EC\u30FC\u30B9\u306F\u300C\u4E00\u822C\u8ECA\u306A\u3057\u300D\u304C\u304A\u3059\u3059\u3081\u3002",i.appendChild(x)}}function Xu(){ju(),Ml(),rM()}nM();
