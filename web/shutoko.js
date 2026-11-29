var eu="170";var a0=0,bf=1,l0=2;var fl=1,dl=2,Ti=3,fi=0,Sn=1,$t=2,ui=0,Ji=1,Ts=2,wf=3,Ef=4,c0=5,ws=100,h0=101,u0=102,f0=103,d0=104,p0=200,m0=201,g0=202,x0=203,Uc=204,Oc=205,_0=206,y0=207,v0=208,M0=209,S0=210,b0=211,w0=212,E0=213,T0=214,Fc=0,Bc=1,zc=2,dr=3,kc=4,Hc=5,Gc=6,Vc=7,Yd=0,A0=1,R0=2,ji=0,tu=1,nu=2,iu=3,Io=4,C0=5,su=6,ru=7,Tf="attached",P0="detached",Zd=300,pr=301,mr=302,Wc=303,Xc=304,pl=306,Ii=1e3,Ri=1001,mo=1002,bn=1003,ou=1004;var ar=1005;var Ln=1006,ao=1007;var Zn=1008;var Li=1009,Kd=1010,$d=1011,go=1012,au=1013,As=1014,oi=1015,Gn=1016,lu=1017,cu=1018,gr=1020,Jd=35902,jd=1021,Qd=1022,Kn=1023,ep=1024,tp=1025,hr=1026,xr=1027,hu=1028,uu=1029,np=1030,fu=1031;var du=1033,ba=33776,wa=33777,Ea=33778,Ta=33779,qc=35840,Yc=35841,Zc=35842,Kc=35843,$c=36196,Jc=37492,jc=37496,Qc=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,hh=37819,uh=37820,fh=37821,Aa=36492,dh=36494,ph=36495,ip=36283,mh=36284,gh=36285,xh=36286;var _r=2300,yr=2301,Ql=2302,Af=2400,Rf=2401,Cf=2402,I0=2500;var sp=0,ml=1,Lo=2,L0=3200,D0=3201;var rp=0,N0=1,Zi="",Qt="srgb",wn="srgb-linear",gl="linear",Rt="srgb";var zn=7680,xl=7681;var pu=517;var Ra=519,U0=512,O0=513,F0=514,op=515,B0=516,z0=517,k0=518,H0=519,_h=35044;var Pf="300 es",Ci=2e3,Ca=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,lo=Math.PI/180,vr=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function rn(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function G0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function V0(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function W0(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function X0(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Z0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function J0(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(i){return i*lo}function Q0(i){return i*vr}function em(i){return(i&i-1)===0&&i!==0}function tm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function im(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _l={DEG2RAD:lo,RAD2DEG:vr,generateUUID:$n,clamp:rn,euclideanModulo:mu,mapLinear:G0,inverseLerp:V0,lerp:co,damp:W0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:K0,randFloatSpread:$0,seededRandom:J0,degToRad:j0,radToDeg:Q0,isPowerOfTwo:em,ceilPowerOfTwo:tm,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:Pt,denormalize:ri},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],y=s[7],E=s[2],b=s[5],T=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*x+l*b,r[6]=o*p+a*y+l*T,r[1]=c*_+h*v+u*E,r[4]=c*m+h*x+u*b,r[7]=c*p+h*y+u*T,r[2]=f*_+d*v+g*E,r[5]=f*m+d*x+g*b,r[8]=f*p+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ec.makeScale(e,t)),this}rotate(e){return this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ec=new lt;function ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sm(){let i=xo("canvas");return i.style.display="block",i}var Lf={};function ro(i){i in Lf||(Lf[i]=!0,console.warn(i))}function rm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function om(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function am(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?gl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Df=[.64,.33,.3,.6,.15,.06],Nf=[.2126,.7152,.0722],Uf=[.3127,.329],Of=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[wn]:{primaries:Df,whitePoint:Uf,transfer:gl,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:Nf,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Df,whitePoint:Uf,transfer:Rt,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:Nf,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var Vs,yh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=xo("canvas")),Vs.width=e.width,Vs.height=e.height;let n=Vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lm=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,un=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Ln,o=Zn,a=Kn,l=Li,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=$n(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Zd;un.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,E=(p+1)/2,b=(h+f)/4,T=(u+_)/4,A=(g+m)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=T/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let y=a*v;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new F,Bf=new kn,Dn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Xo.subVectors(this.max,Zr),Ws.subVectors(e.a,Zr),Xs.subVectors(e.b,Zr),qs.subVectors(e.c,Zr),Gi.subVectors(Xs,Ws),Vi.subVectors(qs,Xs),xs.subVectors(Ws,qs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-xs.z,xs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,xs.z,0,-xs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-xs.y,xs.x,0];return!ic(t,Ws,Xs,qs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!ic(t,Ws,Xs,qs,Xo))?!1:(qo.crossVectors(Gi,Vi),t=[qo.x,qo.y,qo.z],ic(t,Ws,Xs,qs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,Wo=new Dn,Ws=new F,Xs=new F,qs=new F,Gi=new F,Vi=new F,xs=new F,Zr=new F,Xo=new F,qo=new F,_s=new F;function ic(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hm=new Dn,Kr=new F,sc=new F,Hn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(sc)),this.expandByPoint(Kr.copy(e.center).sub(sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new F,rc=new F,Yo=new F,Wi=new F,oc=new F,Zo=new F,ac=new F,Mr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rc.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(rc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=Wi.dot(this.direction),l=-Wi.dot(Yo),c=Wi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(Yo,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){oc.subVectors(t,e),Zo.subVectors(n,e),ac.crossVectors(oc,Zo);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let l=a*this.direction.dot(Zo.crossVectors(Wi,Zo));if(l<0)return null;let c=a*this.direction.dot(oc.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(ac);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,fm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),Ko.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=Ko.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=Ko.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=Ko.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],E=n[15],b=s[0],T=s[4],A=s[8],M=s[12],S=s[1],I=s[5],k=s[9],N=s[13],z=s[2],Z=s[6],G=s[10],W=s[14],U=s[3],B=s[7],J=s[11],ue=s[15];return r[0]=o*b+a*S+l*z+c*U,r[4]=o*T+a*I+l*Z+c*B,r[8]=o*A+a*k+l*G+c*J,r[12]=o*M+a*N+l*W+c*ue,r[1]=h*b+u*S+f*z+d*U,r[5]=h*T+u*I+f*Z+d*B,r[9]=h*A+u*k+f*G+d*J,r[13]=h*M+u*N+f*W+d*ue,r[2]=g*b+_*S+m*z+p*U,r[6]=g*T+_*I+m*Z+p*B,r[10]=g*A+_*k+m*G+p*J,r[14]=g*M+_*N+m*W+p*ue,r[3]=v*b+x*S+y*z+E*U,r[7]=v*T+x*I+y*Z+E*B,r[11]=v*A+x*k+y*G+E*J,r[15]=v*M+x*N+y*W+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,E=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,b=t*v+n*x+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=v*T,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=x*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=y*T,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*T,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=E*T,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=l*c,x=l*h,y=l*u,E=n.x,b=n.y,T=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+y)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+x)*T,s[9]=(m-v)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,h=1/o,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ci){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ca)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,_;if(a===Ci)g=(o+r)*u,_=-2*u;else if(a===Ca)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new F,ii=new rt,um=new F(0,0,0),fm=new F(1,1,1),Xi=new F,Ko=new F,Fn=new F,zf=new rt,kf=new kn,di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,Hf=new F,Zs=new kn,Si=new rt,$o=new F,$r=new F,pm=new F,mm=new kn,Gf=new F(1,0,0),Vf=new F(0,1,0),Wf=new F(0,0,1),Xf={type:"added"},gm={type:"removed"},Ks={type:"childadded",child:null},lc={type:"childremoved",child:null},Lt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new di,n=new kn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new lt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Gf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt($r,$o,this.up):Si.lookAt($o,$r,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Si),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gm),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new F(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new F,bi=new F,cc=new F,wi=new F,$s=new F,Js=new F,qf=new F,hc=new F,uc=new F,fc=new F,dc=new St,pc=new St,mc=new St,Ki=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),bi.subVectors(n,t),cc.subVectors(e,t);let o=si.dot(si),a=si.dot(bi),l=si.dot(cc),c=bi.dot(bi),h=bi.dot(cc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(e,t),pc.fromBufferAttribute(e,n),mc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),bi.subVectors(e,t),si.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),si.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),Js.subVectors(r,n),hc.subVectors(e,n);let l=$s.dot(hc),c=Js.dot(hc);if(l<=0&&c<=0)return t.copy(n);uc.subVectors(e,s);let h=$s.dot(uc),u=Js.dot(uc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector($s,o);fc.subVectors(e,r);let d=$s.dot(fc),g=Js.dot(fc);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Js,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return qf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(qf,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector($s,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=mu(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gc(o,r,e+1/3),this.g=gc(o,r,e),this.b=gc(o,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return pt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(rn(Mn.r*255,0,255))*65536+Math.round(rn(Mn.g*255,0,255))*256+Math.round(rn(Mn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Qt){pt.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Jo);let n=co(qi.h,Jo.h,t),s=co(qi.s,Jo.s,t),r=co(qi.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ee;Ee.NAMES=lp;var xm=0,Nn=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=$n(),this.name="",this.blending=Ji,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ra,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zn,this.stencilZFail=zn,this.stencilZPass=zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ra&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new F,jo=new ge,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_h&&(e.usage=this.usage),e}};var Da=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Na=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},_m=0,Yn=new rt,xc=new Lt,js=new F,Bn=new Dn,Jr=new Dn,hn=new F,Nt=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Bn.min,Jr.min),Bn.expandByPoint(hn),hn.addVectors(Bn.max,Jr.max),Bn.expandByPoint(hn)):(Bn.expandByPoint(Jr.min),Bn.expandByPoint(Jr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(e,c),hn.add(js)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new F,l[A]=new F;let c=new F,h=new F,u=new F,f=new ge,d=new ge,g=new ge,_=new F,m=new F;function p(A,M,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[A].add(_),a[M].add(_),a[S].add(_),l[A].add(m),l[M].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,M=v.length;A<M;++A){let S=v[A],I=S.start,k=S.count;for(let N=I,z=I+k;N<z;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new F,y=new F,E=new F,b=new F;function T(A){E.fromBufferAttribute(s,A),b.copy(E);let M=a[A];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(b,M);let I=y.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,I)}for(let A=0,M=v.length;A<M;++A){let S=v[A],I=S.start,k=S.count;for(let N=I,z=I+k;N<z;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new rt,ys=new Mr,Qo=new Hn,Zf=new F,ea=new F,ta=new F,na=new F,_c=new F,ia=new F,Kf=new F,sa=new F,$e=class extends Lt{constructor(e=new Nt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(_c.fromBufferAttribute(u,e),o?ia.addScaledVector(_c,h):ia.addScaledVector(_c.sub(t),h))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Qo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Qo,Zf)===null||ys.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=x;y<E;y+=3){let b=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=ra(this,p,e,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=ra(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=x;y<E;y+=3){let b=y,T=y+1,A=y+2;s=ra(this,p,e,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,y=m+2;s=ra(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ym(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fi,a),l===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ea),i.getVertexPosition(l,ta),i.getVertexPosition(c,na);let h=ym(i,e,t,n,ea,ta,na,Kf);if(h){let u=new F;Ki.getBarycoord(Kf,ea,ta,na,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Ki.getNormal(ea,ta,na,f.normal),h.face=f,h.barycoord=u}return h}var Ne=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,p,v,x,y,E,b,T,A,M){let S=y/T,I=E/A,k=y/2,N=E/2,z=b/2,Z=T+1,G=A+1,W=0,U=0,B=new F;for(let J=0;J<G;J++){let ue=J*I-N;for(let Te=0;Te<Z;Te++){let Ge=Te*S-k;B[_]=Ge*v,B[m]=ue*x,B[p]=z,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(Te/T),u.push(1-J/A),W+=1}}for(let J=0;J<A;J++)for(let ue=0;ue<T;ue++){let Te=f+ue+Z*J,Ge=f+ue+Z*(J+1),L=f+(ue+1)+Z*(J+1),q=f+(ue+1)+Z*J;l.push(Te,Ge,q),l.push(Ge,L,q),U+=6}a.addGroup(d,U,M),d+=U,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var os={clone:Sr,merge:Rn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ua=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new F,$f=new ge,Jf=new ge,on=class extends Ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,$f,Jf),t.subVectors(Jf,$f)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,Sh=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new on(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new on(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new on(Qs,er,e,t);a.layers=this.layers,this.add(a);let l=new on(Qs,er,e,t);l.layers=this.layers,this.add(l);let c=new on(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oa=class extends un{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:pr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bh=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ui});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ln),new Sh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},yc=new F,bm=new F,wm=new lt,Ai=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yc.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wm.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Hn,oa=new F,_o=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+o,f+h,m+g,y+v).normalize(),n[3].setComponents(l-o,f-h,m-g,y-v).normalize(),n[4].setComponents(l-a,f-u,m-_,y-x).normalize(),t===Ci)n[5].setComponents(l+a,f+u,m+_,y+x).normalize();else if(t===Ca)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Em(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ut=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let x=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),b=v+1+c*p;d.push(x,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,wg=`struct PhysicalMaterial {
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h1=`float getShadowMask() {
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
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,d1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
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
}`,L1=`#if DEPTH_PACKING == 3200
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
}`,D1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,k1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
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
}`,V1=`#define MATCAP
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
}`,W1=`#define MATCAP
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
}`,X1=`#define NORMAL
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
}`,q1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,K1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,j1=`#define TOON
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
}`,Q1=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Om,beginnormal_vertex:Fm,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:Zm,common:Km,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Jm,displacementmap_pars_vertex:jm,displacementmap_vertex:Qm,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:_g,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:vg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Bg,morphcolor_vertex:zg,morphnormal_vertex:kg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:e1,premultiplied_alpha_fragment:t1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:s1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:h1,skinbase_vertex:u1,skinning_pars_vertex:f1,skinning_vertex:d1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:x1,tonemapping_pars_fragment:_1,transmission_fragment:y1,transmission_pars_fragment:v1,uv_pars_fragment:M1,uv_pars_vertex:S1,uv_vertex:b1,worldpos_vertex:w1,background_vert:E1,background_frag:T1,backgroundCube_vert:A1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:P1,depth_vert:I1,depth_frag:L1,distanceRGBA_vert:D1,distanceRGBA_frag:N1,equirect_vert:U1,equirect_frag:O1,linedashed_vert:F1,linedashed_frag:B1,meshbasic_vert:z1,meshbasic_frag:k1,meshlambert_vert:H1,meshlambert_frag:G1,meshmatcap_vert:V1,meshmatcap_frag:W1,meshnormal_vert:X1,meshnormal_frag:q1,meshphong_vert:Y1,meshphong_frag:Z1,meshphysical_vert:K1,meshphysical_frag:$1,meshtoon_vert:J1,meshtoon_frag:j1,points_vert:Q1,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Oe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},hi={basic:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Rn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Rn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Rn([Oe.points,Oe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Rn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Rn([Oe.common,Oe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Rn([Oe.sprite,Oe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Rn([Oe.common,Oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Rn([Oe.lights,Oe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};hi.physical={uniforms:Rn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var aa={r:0,b:0,g:0},Ms=new di,rx=new rt;function ox(i,e,t,n,s,r,o){let a=new Ee(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,y=g(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===pl)?(h===void 0&&(h=new $e(new Ne(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Sr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(x.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(Ms)),h.material.toneMapped=pt.getTransfer(y.colorSpace)!==Rt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new Ut(2,2),new Jt({name:"BackgroundMaterial",uniforms:Sr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(aa,cp(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m}}function ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,I,k,N,z){let Z=!1,G=u(N,k,I);r!==G&&(r=G,c(r.object)),Z=d(S,N,k,z),Z&&g(S,N,k,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(S,I,k,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,k){let N=k.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let Z=z[I.id];Z===void 0&&(Z={},z[I.id]=Z);let G=Z[N];return G===void 0&&(G=f(l()),Z[N]=G),G}function f(S){let I=[],k=[],N=[];for(let z=0;z<t;z++)I[z]=0,k[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,I,k,N){let z=r.attributes,Z=I.attributes,G=0,W=k.getAttributes();for(let U in W)if(W[U].location>=0){let J=z[U],ue=Z[U];if(ue===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(S,I,k,N){let z={},Z=I.attributes,G=0,W=k.getAttributes();for(let U in W)if(W[U].location>=0){let J=Z[U];J===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),z[U]=ue,G++}r.attributes=z,r.attributesNum=G,r.index=N}function _(){let S=r.newAttributes;for(let I=0,k=S.length;I<k;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let k=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;k[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),z[S]!==I&&(i.vertexAttribDivisor(S,I),z[S]=I)}function v(){let S=r.newAttributes,I=r.enabledAttributes;for(let k=0,N=I.length;k<N;k++)I[k]!==S[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function x(S,I,k,N,z,Z,G){G===!0?i.vertexAttribIPointer(S,I,k,z,Z):i.vertexAttribPointer(S,I,k,N,z,Z)}function y(S,I,k,N){_();let z=N.attributes,Z=k.getAttributes(),G=I.defaultAttributeValues;for(let W in Z){let U=Z[W];if(U.location>=0){let B=z[W];if(B===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let J=B.normalized,ue=B.itemSize,Te=e.get(B);if(Te===void 0)continue;let Ge=Te.buffer,L=Te.type,q=Te.bytesPerElement,te=L===i.INT||L===i.UNSIGNED_INT||B.gpuType===au;if(B.isInterleavedBufferAttribute){let ie=B.data,pe=ie.stride,ve=B.offset;if(ie.isInstancedInterleavedBuffer){for(let Se=0;Se<U.locationSize;Se++)p(U.location+Se,ie.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Se=0;Se<U.locationSize;Se++)m(U.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Se=0;Se<U.locationSize;Se++)x(U.location+Se,ue/U.locationSize,L,J,pe*q,(ve+ue/U.locationSize*Se)*q,te)}else{if(B.isInstancedBufferAttribute){for(let ie=0;ie<U.locationSize;ie++)p(U.location+ie,B.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ie=0;ie<U.locationSize;ie++)m(U.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let ie=0;ie<U.locationSize;ie++)x(U.location+ie,ue/U.locationSize,L,J,ue*q,ue/U.locationSize*ie*q,te)}}else if(G!==void 0){let J=G[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}v()}function E(){A();for(let S in n){let I=n[S];for(let k in I){let N=I[k];for(let z in N)h(N[z].object),delete N[z];delete I[k]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let k in I){let N=I[k];for(let z in N)h(N[z].object),delete N[z];delete I[k]}delete n[S.id]}function T(S){for(let I in n){let k=n[I];if(k[S.id]===void 0)continue;let N=k[S.id];for(let z in N)h(N[z].object),delete N[z];delete k[S.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function lx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Li&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==oi&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function hx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ai,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let E=0;E!==x;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ux(i){let e=new WeakMap;function t(o,a){return a===Wc?o.mapping=pr:a===Xc&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var es=class extends Ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lr=4,jf=[.125,.215,.35,.446,.526,.582],Es=20,vc=new es,Qf=new Ee,Mc=null,Sc=0,bc=0,wc=!1,bs=(1+Math.sqrt(5))/2,tr=1/bs,ed=[new F(-bs,tr,0),new F(bs,tr,0),new F(-tr,0,bs),new F(tr,0,bs),new F(0,bs,-tr),new F(0,bs,tr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mc,Sc,bc),this._renderer.xr.enabled=wc,e.scissorTest=!1,la(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Gn,format:Kn,colorSpace:wn,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(r)),this._blurMaterial=dx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,n,s){let a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qf),h.toneMapping=ji,h.autoClear=!1;let d=new Xt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new $e(new Ne,d),_=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Qf),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;la(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;la(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ed[(s-r-1)%ed.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let p=[],v=0;for(let T=0;T<Es;++T){let A=T/_,M=Math.exp(-A*A/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[s],E=3*y*(s>x-lr?s-x+lr:0),b=4*(this._cubeSize-y);la(t,E,b,3*y,2*y),l.setRenderTarget(t),l.render(u,vc)}};function fx(i){let e=[],t=[],n=[],s=i,r=i-lr+1+jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-lr?l=jf[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,A=b>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(M,_*g*b),x.set(f,m*g*b);let S=[b,b,b,b,b,b];y.set(S,p*g*b)}let E=new Nt;E.setAttribute("position",new Ht(v,_)),E.setAttribute("uv",new Ht(x,m)),E.setAttribute("faceIndex",new Ht(y,p)),e.push(E),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function td(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=pl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function la(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dx(i,e,t){let n=new Float32Array(Es),s=new F(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function nd(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function id(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function px(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wc||l===Xc,h=l===pr||l===mr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new br(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new br(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){let E=v[x+0],b=v[x+1],T=v[x+2];f.push(E,b,b,T,T,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let E=x+0,b=x+1,T=x+2;f.push(E,b,b,T,T,E)}}else return;let m=new(ap(f)?Na:Da)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*u),T=new Ia(b,y,E,u);T.type=oi,T.needsUpdate=!0;let A=x*4;for(let S=0;S<u;S++){let I=m[S],k=p[S],N=v[S],z=y*E*4*S;for(let Z=0;Z<I.count;Z++){let G=Z*A;d===!0&&(s.fromBufferAttribute(I,Z),b[z+G+0]=s.x,b[z+G+1]=s.y,b[z+G+2]=s.z,b[z+G+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),b[z+G+4]=s.x,b[z+G+5]=s.y,b[z+G+6]=s.z,b[z+G+7]=0),_===!0&&(s.fromBufferAttribute(N,Z),b[z+G+8]=s.x,b[z+G+9]=s.y,b[z+G+10]=s.z,b[z+G+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new ge(y,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fa=class extends un{constructor(e,t,n,s,r,o,a,l,c,h=hr){if(h!==hr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hr&&(n=As),n===void 0&&h===xr&&(n=gr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},up=new un,sd=new Fa(1,1),fp=new Ia,dp=new Mh,pp=new Oa,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),ln(t,n)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),ln(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),ln(t,n)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=op,r=sd):r=up,t.setTexture2D(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dp,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pp,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function kx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xx(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yx(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function $x(i,e){i.uniform3iv(this.addr,e)}function Jx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function Qx(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||up,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dp,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pp,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fp,r[o])}function o_(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Kx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function hd(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(t,c===void 0?new wh(a,i,e):new Eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Th(a),hd(t,u)),t=u}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fd=new lt;function u_(i){pt._getMatrix(fd,pt.workingColorSpace,i);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case gl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h_(i.getShaderSource(e),o)}else return s}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d_(i,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="Cineon";break;case Io:t="ACESFilmic";break;case su:t="AgX";break;case ru:t="Neutral";break;case C0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ca=new F;function p_(){pt.getLuminanceCoefficients(ca);let i=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oo(i){return i!==""}function pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(__,v_)}var y_=new Map;function v_(i,e){let t=ut[e];if(t===void 0){let n=y_.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(M_,S_)}function S_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function b_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case pl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function T_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case A0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function A_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=b_(t),c=w_(t),h=E_(t),u=T_(t),f=A_(t),d=m_(t),g=g_(r),_=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(m=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ut.tonemapping_pars_fragment:"",t.toneMapping!==ji?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=Ah(o),o=pd(o,t),o=md(o,t),a=Ah(a),a=pd(a,t),a=md(a,t),o=gd(o),a=gd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,y=v+p+a,E=ud(s,s.VERTEX_SHADER,x),b=ud(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(b).trim(),Z=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{let W=dd(s,E,"vertex"),U=dd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+W+`
`+U)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||z==="")&&(G=!1);G&&(I.diagnostics={runnable:Z,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(b),A=new fr(s,_),M=x_(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,l_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var C_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function P_(i,e,t,n,s,r,o){let a=new La,l=new Rh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,I,k,N){let z=k.fog,Z=N.geometry,G=M.isMeshStandardMaterial?k.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),U=W&&W.mapping===pl?W.image.height:null,B=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ue=J!==void 0?J.length:0,Te=0;Z.morphAttributes.position!==void 0&&(Te=1),Z.morphAttributes.normal!==void 0&&(Te=2),Z.morphAttributes.color!==void 0&&(Te=3);let Ge,L,q,te;if(B){let ct=hi[B];Ge=ct.vertexShader,L=ct.fragmentShader}else Ge=M.vertexShader,L=M.fragmentShader,l.update(M),q=l.getVertexShaderID(M),te=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),ve=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,Ie=!!M.map,K=!!M.matcap,ee=!!W,D=!!M.aoMap,O=!!M.lightMap,Y=!!M.bumpMap,se=!!M.normalMap,Q=!!M.displacementMap,_e=!!M.emissiveMap,fe=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,ne=M.dispersion>0,ce=M.iridescence>0,re=M.sheen>0,Pe=M.transmission>0,be=w&&!!M.anisotropyMap,Me=H&&!!M.clearcoatMap,it=H&&!!M.clearcoatNormalMap,xe=H&&!!M.clearcoatRoughnessMap,Be=ce&&!!M.iridescenceMap,We=ce&&!!M.iridescenceThicknessMap,Ve=re&&!!M.sheenColorMap,we=re&&!!M.sheenRoughnessMap,Je=!!M.specularMap,Ke=!!M.specularColorMap,st=!!M.specularIntensityMap,X=Pe&&!!M.transmissionMap,Le=Pe&&!!M.thicknessMap,le=!!M.gradientMap,de=!!M.alphaMap,De=M.alphaTest>0,Ae=!!M.alphaHash,Qe=!!M.extensions,dt=ji;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Mt={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:L,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:ve,instancingColor:ve&&N.instanceColor!==null,instancingMorph:ve&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:wn,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:K,envMap:ee,envMapMode:ee&&W.mapping,envMapCubeUVHeight:U,aoMap:D,lightMap:O,bumpMap:Y,normalMap:se,displacementMap:f&&Q,emissiveMap:_e,normalMapObjectSpace:se&&M.normalMapType===N0,normalMapTangentSpace:se&&M.normalMapType===rp,metalnessMap:fe,roughnessMap:P,anisotropy:w,anisotropyMap:be,clearcoat:H,clearcoatMap:Me,clearcoatNormalMap:it,clearcoatRoughnessMap:xe,dispersion:ne,iridescence:ce,iridescenceMap:Be,iridescenceThicknessMap:We,sheen:re,sheenColorMap:Ve,sheenRoughnessMap:we,specularMap:Je,specularColorMap:Ke,specularIntensityMap:st,transmission:Pe,transmissionMap:X,thicknessMap:Le,gradientMap:le,opaque:M.transparent===!1&&M.blending===Ji&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:De,alphaHash:Ae,combine:M.combine,mapUv:Ie&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:O&&_(M.lightMap.channel),bumpMapUv:Y&&_(M.bumpMap.channel),normalMapUv:se&&_(M.normalMap.channel),displacementMapUv:Q&&_(M.displacementMap.channel),emissiveMapUv:_e&&_(M.emissiveMap.channel),metalnessMapUv:fe&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:be&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(M.sheenRoughnessMap.channel),specularMapUv:Je&&_(M.specularMap.channel),specularColorMapUv:Ke&&_(M.specularColorMap.channel),specularIntensityMapUv:st&&_(M.specularIntensityMap.channel),transmissionMapUv:X&&_(M.transmissionMap.channel),thicknessMapUv:Le&&_(M.thicknessMap.channel),alphaMapUv:de&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(se||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(Ie||de),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&pt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&pt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&M.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let S=g[M.type],I;if(S){let k=hi[S];I=os.clone(k.uniforms)}else I=M.uniforms;return I}function E(M,S){let I;for(let k=0,N=h.length;k<N;k++){let z=h[k];if(z.cacheKey===S){I=z,++I.usedTimes;break}}return I===void 0&&(I=new R_(i,S,M,r),h.push(I)),I}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:A}}function I_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(f||_d),s.length>1&&s.sort(f||_d)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yd,i.set(n,[o])):s>=r.length?(o=new yd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ee};break;case"SpotLight":t={position:new F,direction:new F,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O_=0;function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B_(i){let e=new N_,t=U_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new rt,o=new rt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,E=0,b=0,T=0;c.sort(F_);for(let M=0,S=c.length;M<S;M++){let I=c[M],k=I.color,N=I.intensity,z=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*N,u+=k.g*N,f+=k.b*N;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],N);T++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,U=t.get(I);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=G,d++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(k).multiplyScalar(N),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let W=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,W.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=Z,y++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(k).multiplyScalar(N),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let W=I.shadow,U=t.get(I);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,U.shadowCameraNear=W.camera.near,U.shadowCameraFar=W.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(N),G.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=E,A.numLightProbes=T,n.version=O_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function vd(i){let e=new B_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function z_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vd(i),e.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ph=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ih=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function G_(i,e,t){let n=new _o,s=new ge,r=new ge,o=new St,a=new Ph({depthPacking:D0}),l=new Ih,c={},h=t.maxTextureSize,u={[fi]:Sn,[Sn]:fi,[$t]:$t},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:k_,fragmentShader:H_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let p=this.type;this.render=function(b,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ui),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==Ti&&this.type===Ti,z=p===Ti&&this.type!==Ti;for(let Z=0,G=b.length;Z<G;Z++){let W=b[Z],U=W.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();if(s.multiply(B),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,U.mapSize.y=r.y)),U.map===null||N===!0||z===!0){let ue=this.type!==Ti?{minFilter:bn,magFilter:bn}:{};U.map!==null&&U.map.dispose(),U.map=new gn(s.x,s.y,ue),U.map.texture.name=W.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let J=U.getViewportCount();for(let ue=0;ue<J;ue++){let Te=U.getViewport(ue);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),k.viewport(o),U.updateMatrices(W,ue),n=U.getFrustum(),y(T,A,U.camera,W,this.type)}U.isPointLightShadow!==!0&&this.type===Ti&&v(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,I)};function v(b,T){let A=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,A,d,_,null)}function x(b,T,A,M){let S=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=S.uuid,N=T.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let Z=z[N];Z===void 0&&(Z=S.clone(),z[N]=Z,T.addEventListener("dispose",E)),S=Z}if(S.visible=T.visible,S.wireframe=T.wireframe,M===Ti?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=i.properties.get(S);k.light=A}return S}function y(b,T,A,M,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ti)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let N=e.update(b),z=b.material;if(Array.isArray(z)){let Z=N.groups;for(let G=0,W=Z.length;G<W;G++){let U=Z[G],B=z[U.materialIndex];if(B&&B.visible){let J=x(b,B,M,S);b.onBeforeShadow(i,b,T,A,N,J,U),i.renderBufferDirect(A,null,N,J,b,U),b.onAfterShadow(i,b,T,A,N,J,U)}}}else if(z.visible){let Z=x(b,z,M,S);b.onBeforeShadow(i,b,T,A,N,Z,null),i.renderBufferDirect(A,null,N,Z,b,null),b.onAfterShadow(i,b,T,A,N,Z,null)}}let k=b.children;for(let N=0,z=k.length;N<z;N++)y(k[N],T,A,M,S)}function E(b){b.target.removeEventListener("dispose",E);for(let A in c){let M=c[A],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var V_={[Fc]:Bc,[zc]:Gc,[kc]:Vc,[dr]:Hc,[Bc]:Fc,[Gc]:zc,[Vc]:kc,[Hc]:dr};function W_(i,e){function t(){let X=!1,Le=new St,le=null,de=new St(0,0,0,0);return{setMask:function(De){le!==De&&!X&&(i.colorMask(De,De,De,De),le=De)},setLocked:function(De){X=De},setClear:function(De,Ae,Qe,dt,Mt){Mt===!0&&(De*=dt,Ae*=dt,Qe*=dt),Le.set(De,Ae,Qe,dt),de.equals(Le)===!1&&(i.clearColor(De,Ae,Qe,dt),de.copy(Le))},reset:function(){X=!1,le=null,de.set(-1,0,0,0)}}}function n(){let X=!1,Le=!1,le=null,de=null,De=null;return{setReversed:function(Ae){if(Le!==Ae){let Qe=e.get("EXT_clip_control");Le?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let dt=De;De=null,this.setClear(dt)}Le=Ae},getReversed:function(){return Le},setTest:function(Ae){Ae?ie(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Ae){le!==Ae&&!X&&(i.depthMask(Ae),le=Ae)},setFunc:function(Ae){if(Le&&(Ae=V_[Ae]),de!==Ae){switch(Ae){case Fc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ae}},setLocked:function(Ae){X=Ae},setClear:function(Ae){De!==Ae&&(Le&&(Ae=1-Ae),i.clearDepth(Ae),De=Ae)},reset:function(){X=!1,le=null,de=null,De=null,Le=!1}}}function s(){let X=!1,Le=null,le=null,de=null,De=null,Ae=null,Qe=null,dt=null,Mt=null;return{setTest:function(ct){X||(ct?ie(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(ct){Le!==ct&&!X&&(i.stencilMask(ct),Le=ct)},setFunc:function(ct,dn,Un){(le!==ct||de!==dn||De!==Un)&&(i.stencilFunc(ct,dn,Un),le=ct,de=dn,De=Un)},setOp:function(ct,dn,Un){(Ae!==ct||Qe!==dn||dt!==Un)&&(i.stencilOp(ct,dn,Un),Ae=ct,Qe=dn,dt=Un)},setLocked:function(ct){X=ct},setClear:function(ct){Mt!==ct&&(i.clearStencil(ct),Mt=ct)},reset:function(){X=!1,Le=null,le=null,de=null,De=null,Ae=null,Qe=null,dt=null,Mt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,E=null,b=null,T=new Ee(0,0,0),A=0,M=!1,S=null,I=null,k=null,N=null,z=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),G=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),G=W>=2);let B=null,J={},ue=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Ge=new St().fromArray(ue),L=new St().fromArray(Te);function q(X,Le,le,de){let De=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(X,Ae),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<le;Qe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Le+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ae}let te={};te[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(dr),Y(!1),se(bf),ie(i.CULL_FACE),D(ui);function ie(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function pe(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ve(X,Le){return u[X]!==Le?(i.bindFramebuffer(X,Le),u[X]=Le,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Le),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function Se(X,Le){let le=d,de=!1;if(X){le=f.get(Le),le===void 0&&(le=[],f.set(Le,le));let De=X.textures;if(le.length!==De.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Qe=De.length;Ae<Qe;Ae++)le[Ae]=i.COLOR_ATTACHMENT0+Ae;le.length=De.length,de=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,de=!0);de&&i.drawBuffers(le)}function Ie(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let K={[ws]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};K[f0]=i.MIN,K[d0]=i.MAX;let ee={[p0]:i.ZERO,[m0]:i.ONE,[g0]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[S0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[_0]:i.DST_ALPHA,[x0]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[M0]:i.ONE_MINUS_DST_COLOR,[y0]:i.ONE_MINUS_DST_ALPHA,[b0]:i.CONSTANT_COLOR,[w0]:i.ONE_MINUS_CONSTANT_COLOR,[E0]:i.CONSTANT_ALPHA,[T0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(X,Le,le,de,De,Ae,Qe,dt,Mt,ct){if(X===ui){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(ie(i.BLEND),_=!0),X!==c0){if(X!==m||ct!==M){if((p!==ws||y!==ws)&&(i.blendEquation(i.FUNC_ADD),p=ws,y=ws),ct)switch(X){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,x=null,E=null,b=null,T.set(0,0,0),A=0,m=X,M=ct}return}De=De||Le,Ae=Ae||le,Qe=Qe||de,(Le!==p||De!==y)&&(i.blendEquationSeparate(K[Le],K[De]),p=Le,y=De),(le!==v||de!==x||Ae!==E||Qe!==b)&&(i.blendFuncSeparate(ee[le],ee[de],ee[Ae],ee[Qe]),v=le,x=de,E=Ae,b=Qe),(dt.equals(T)===!1||Mt!==A)&&(i.blendColor(dt.r,dt.g,dt.b,Mt),T.copy(dt),A=Mt),m=X,M=!1}function O(X,Le){X.side===$t?pe(i.CULL_FACE):ie(i.CULL_FACE);let le=X.side===Sn;Le&&(le=!le),Y(le),X.blending===Ji&&X.transparent===!1?D(ui):D(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let de=X.stencilWrite;a.setTest(de),de&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),_e(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function se(X){X!==a0?(ie(i.CULL_FACE),X!==I&&(X===bf?i.cullFace(i.BACK):X===l0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=X}function Q(X){X!==k&&(G&&i.lineWidth(X),k=X)}function _e(X,Le,le){X?(ie(i.POLYGON_OFFSET_FILL),(N!==Le||z!==le)&&(i.polygonOffset(Le,le),N=Le,z=le)):pe(i.POLYGON_OFFSET_FILL)}function fe(X){X?ie(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+Z-1),B!==X&&(i.activeTexture(X),B=X)}function w(X,Le,le){le===void 0&&(B===null?le=i.TEXTURE0+Z-1:le=B);let de=J[le];de===void 0&&(de={type:void 0,texture:void 0},J[le]=de),(de.type!==X||de.texture!==Le)&&(B!==le&&(i.activeTexture(le),B=le),i.bindTexture(X,Le||te[X]),de.type=X,de.texture=Le)}function H(){let X=J[B];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(X){Ge.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Ge.copy(X))}function we(X){L.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),L.copy(X))}function Je(X,Le){let le=c.get(Le);le===void 0&&(le=new WeakMap,c.set(Le,le));let de=le.get(X);de===void 0&&(de=i.getUniformBlockIndex(Le,X.name),le.set(X,de))}function Ke(X,Le){let de=c.get(Le).get(X);l.get(Le)!==de&&(i.uniformBlockBinding(Le,de,X.__bindingPointIndex),l.set(Le,de))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,J={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,E=null,b=null,T=new Ee(0,0,0),A=0,M=!1,S=null,I=null,k=null,N=null,z=null,Ge.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:pe,bindFramebuffer:ve,drawBuffers:Se,useProgram:Ie,setBlending:D,setMaterial:O,setFlipSided:Y,setCullFace:se,setLineWidth:Q,setPolygonOffset:_e,setScissorTest:fe,activeTexture:P,bindTexture:w,unbindTexture:H,compressedTexImage2D:ne,compressedTexImage3D:ce,texImage2D:Be,texImage3D:We,updateUBOMapping:Je,uniformBlockBinding:Ke,texStorage2D:it,texStorage3D:xe,texSubImage2D:re,texSubImage3D:Pe,compressedTexSubImage2D:be,compressedTexSubImage3D:Me,scissor:Ve,viewport:we,reset:st}}function Md(i,e,t,n){let s=X_(n);switch(t){case jd:return i*e;case ep:return i*e;case tp:return i*e*2;case hu:return i*e/s.components*s.byteLength;case uu:return i*e/s.components*s.byteLength;case np:return i*e*2/s.components*s.byteLength;case fu:return i*e*2/s.components*s.byteLength;case Qd:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case du:return i*e*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case $c:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Aa:case dh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ip:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gh:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X_(i){switch(i){case Li:case Kd:return{byteLength:1,components:1};case go:case $d:case Gn:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case As:case au:case oi:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):xo("canvas")}function _(P,w,H){let ne=1,ce=fe(P);if((ce.width>H||ce.height>H)&&(ne=H/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(ne*ce.width),Pe=Math.floor(ne*ce.height);u===void 0&&(u=g(re,Pe));let be=w?g(re,Pe):u;return be.width=re,be.height=Pe,be.getContext("2d").drawImage(P,0,0,re,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+Pe+")."),be}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,w,H,ne,ce=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let re=w;if(w===i.RED&&(H===i.FLOAT&&(re=i.R32F),H===i.HALF_FLOAT&&(re=i.R16F),H===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.R8UI),H===i.UNSIGNED_SHORT&&(re=i.R16UI),H===i.UNSIGNED_INT&&(re=i.R32UI),H===i.BYTE&&(re=i.R8I),H===i.SHORT&&(re=i.R16I),H===i.INT&&(re=i.R32I)),w===i.RG&&(H===i.FLOAT&&(re=i.RG32F),H===i.HALF_FLOAT&&(re=i.RG16F),H===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RG8UI),H===i.UNSIGNED_SHORT&&(re=i.RG16UI),H===i.UNSIGNED_INT&&(re=i.RG32UI),H===i.BYTE&&(re=i.RG8I),H===i.SHORT&&(re=i.RG16I),H===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGB8UI),H===i.UNSIGNED_SHORT&&(re=i.RGB16UI),H===i.UNSIGNED_INT&&(re=i.RGB32UI),H===i.BYTE&&(re=i.RGB8I),H===i.SHORT&&(re=i.RGB16I),H===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),H===i.UNSIGNED_INT&&(re=i.RGBA32UI),H===i.BYTE&&(re=i.RGBA8I),H===i.SHORT&&(re=i.RGBA16I),H===i.INT&&(re=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),w===i.RGBA){let Pe=ce?gl:pt.getTransfer(ne);H===i.FLOAT&&(re=i.RGBA32F),H===i.HALF_FLOAT&&(re=i.RGBA16F),H===i.UNSIGNED_BYTE&&(re=Pe===Rt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(P,w){let H;return P?w===null||w===As||w===gr?H=i.DEPTH24_STENCIL8:w===oi?H=i.DEPTH32F_STENCIL8:w===go&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===As||w===gr?H=i.DEPTH_COMPONENT24:w===oi?H=i.DEPTH_COMPONENT32F:w===go&&(H=i.DEPTH_COMPONENT16),H}function E(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){let w=P.target;w.removeEventListener("dispose",b),A(w),w.isVideoTexture&&h.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),S(w)}function A(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,ne=f.get(H);if(ne){let ce=ne[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(P),Object.keys(ne).length===0&&f.delete(H)}n.remove(P)}function M(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let H=P.source,ne=f.get(H);delete ne[w.__cacheKey],o.memory.textures--}function S(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let ce=0;ce<w.__webglFramebuffer[ne].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ne][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=P.textures;for(let ne=0,ce=H.length;ne<ce;ne++){let re=n.get(H[ne]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(H[ne])}n.remove(P)}let I=0;function k(){I=0}function N(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function z(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Z(P,w){let H=n.get(P);if(P.isVideoTexture&&Q(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,P,w);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function G(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){L(H,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function W(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){L(H,P,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function U(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){q(H,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let B={[Ii]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},J={[bn]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ue={[U0]:i.NEVER,[H0]:i.ALWAYS,[O0]:i.LESS,[op]:i.LEQUAL,[F0]:i.EQUAL,[k0]:i.GEQUAL,[B0]:i.GREATER,[z0]:i.NOTEQUAL};function Te(P,w){if(w.type===oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ln||w.magFilter===ao||w.magFilter===ar||w.magFilter===Zn||w.minFilter===Ln||w.minFilter===ao||w.minFilter===ar||w.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,B[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,B[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,B[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==ar&&w.minFilter!==Zn||w.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));let ne=w.source,ce=f.get(ne);ce===void 0&&(ce={},f.set(ne,ce));let re=z(w);if(re!==P.__cacheKey){ce[re]===void 0&&(ce[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ce[re].usedTimes++;let Pe=ce[P.__cacheKey];Pe!==void 0&&(ce[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&M(w)),P.__cacheKey=re,P.__webglTexture=ce[re].texture}return H}function L(P,w,H){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let ce=Ge(P,w),re=w.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+H);let Pe=n.get(re);if(re.version!==Pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+H);let be=pt.getPrimaries(pt.workingColorSpace),Me=w.colorSpace===Zi?null:pt.getPrimaries(w.colorSpace),it=w.colorSpace===Zi||be===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xe=_(w.image,!1,s.maxTextureSize);xe=_e(w,xe);let Be=r.convert(w.format,w.colorSpace),We=r.convert(w.type),Ve=x(w.internalFormat,Be,We,w.colorSpace,w.isVideoTexture);Te(ne,w);let we,Je=w.mipmaps,Ke=w.isVideoTexture!==!0,st=Pe.__version===void 0||ce===!0,X=re.dataReady,Le=E(w,xe);if(w.isDepthTexture)Ve=y(w.format===xr,w.type),st&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Ve,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Be,We,null));else if(w.isDataTexture)if(Je.length>0){Ke&&st&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,Je[0].width,Je[0].height);for(let le=0,de=Je.length;le<de;le++)we=Je[le],Ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Be,We,we.data):t.texImage2D(i.TEXTURE_2D,le,Ve,we.width,we.height,0,Be,We,we.data);w.generateMipmaps=!1}else Ke?(st&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,xe.width,xe.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Be,We,xe.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Be,We,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ke&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ve,Je[0].width,Je[0].height,xe.depth);for(let le=0,de=Je.length;le<de;le++)if(we=Je[le],w.format!==Kn)if(Be!==null)if(Ke){if(X)if(w.layerUpdates.size>0){let De=Md(we.width,we.height,w.format,w.type);for(let Ae of w.layerUpdates){let Qe=we.data.subarray(Ae*De/we.data.BYTES_PER_ELEMENT,(Ae+1)*De/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,we.width,we.height,1,Be,Qe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,xe.depth,Be,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ve,we.width,we.height,xe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,xe.depth,Be,We,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ve,we.width,we.height,xe.depth,0,Be,We,we.data)}else{Ke&&st&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,Je[0].width,Je[0].height);for(let le=0,de=Je.length;le<de;le++)we=Je[le],w.format!==Kn?Be!==null?Ke?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Be,we.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ve,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Be,We,we.data):t.texImage2D(i.TEXTURE_2D,le,Ve,we.width,we.height,0,Be,We,we.data)}else if(w.isDataArrayTexture)if(Ke){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ve,xe.width,xe.height,xe.depth),X)if(w.layerUpdates.size>0){let le=Md(xe.width,xe.height,w.format,w.type);for(let de of w.layerUpdates){let De=xe.data.subarray(de*le/xe.data.BYTES_PER_ELEMENT,(de+1)*le/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,xe.width,xe.height,1,Be,We,De)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Be,We,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,xe.width,xe.height,xe.depth,0,Be,We,xe.data);else if(w.isData3DTexture)Ke?(st&&t.texStorage3D(i.TEXTURE_3D,Le,Ve,xe.width,xe.height,xe.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Be,We,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,xe.width,xe.height,xe.depth,0,Be,We,xe.data);else if(w.isFramebufferTexture){if(st)if(Ke)t.texStorage2D(i.TEXTURE_2D,Le,Ve,xe.width,xe.height);else{let le=xe.width,de=xe.height;for(let De=0;De<Le;De++)t.texImage2D(i.TEXTURE_2D,De,Ve,le,de,0,Be,We,null),le>>=1,de>>=1}}else if(Je.length>0){if(Ke&&st){let le=fe(Je[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ve,le.width,le.height)}for(let le=0,de=Je.length;le<de;le++)we=Je[le],Ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Be,We,we):t.texImage2D(i.TEXTURE_2D,le,Ve,Be,We,we);w.generateMipmaps=!1}else if(Ke){if(st){let le=fe(xe);t.texStorage2D(i.TEXTURE_2D,Le,Ve,le.width,le.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,We,xe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Be,We,xe);m(w)&&p(ne),Pe.__version=re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function q(P,w,H){if(w.image.length!==6)return;let ne=Ge(P,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let re=n.get(ce);if(ce.version!==re.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let Pe=pt.getPrimaries(pt.workingColorSpace),be=w.colorSpace===Zi?null:pt.getPrimaries(w.colorSpace),Me=w.colorSpace===Zi||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let it=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,Be=[];for(let de=0;de<6;de++)!it&&!xe?Be[de]=_(w.image[de],!0,s.maxCubemapSize):Be[de]=xe?w.image[de].image:w.image[de],Be[de]=_e(w,Be[de]);let We=Be[0],Ve=r.convert(w.format,w.colorSpace),we=r.convert(w.type),Je=x(w.internalFormat,Ve,we,w.colorSpace),Ke=w.isVideoTexture!==!0,st=re.__version===void 0||ne===!0,X=ce.dataReady,Le=E(w,We);Te(i.TEXTURE_CUBE_MAP,w);let le;if(it){Ke&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,We.width,We.height);for(let de=0;de<6;de++){le=Be[de].mipmaps;for(let De=0;De<le.length;De++){let Ae=le[De];w.format!==Kn?Ve!==null?Ke?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Ae.width,Ae.height,Ve,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,Je,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Ae.width,Ae.height,Ve,we,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,Je,Ae.width,Ae.height,0,Ve,we,Ae.data)}}}else{if(le=w.mipmaps,Ke&&st){le.length>0&&Le++;let de=fe(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,de.width,de.height)}for(let de=0;de<6;de++)if(xe){Ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Be[de].width,Be[de].height,Ve,we,Be[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,Be[de].width,Be[de].height,0,Ve,we,Be[de].data);for(let De=0;De<le.length;De++){let Qe=le[De].image[de].image;Ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,Qe.width,Qe.height,Ve,we,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,Je,Qe.width,Qe.height,0,Ve,we,Qe.data)}}else{Ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ve,we,Be[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,Ve,we,Be[de]);for(let De=0;De<le.length;De++){let Ae=le[De];Ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,Ve,we,Ae.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,Je,Ve,we,Ae.image[de])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),re.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function te(P,w,H,ne,ce,re){let Pe=r.convert(H.format,H.colorSpace),be=r.convert(H.type),Me=x(H.internalFormat,Pe,be,H.colorSpace),it=n.get(w),xe=n.get(H);if(xe.__renderTarget=w,!it.__hasExternalTextures){let Be=Math.max(1,w.width>>re),We=Math.max(1,w.height>>re);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,Me,Be,We,w.depth,0,Pe,be,null):t.texImage2D(ce,re,Me,Be,We,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ce,xe.__webglTexture,0,Y(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ce,xe.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ne=w.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,re=y(w.stencilBuffer,ce),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Y(w);se(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,re,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let ne=w.textures;for(let ce=0;ce<ne.length;ce++){let re=ne[ce],Pe=r.convert(re.format,re.colorSpace),be=r.convert(re.type),Me=x(re.internalFormat,Pe,be,re.colorSpace),it=Y(w);H&&se(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Me,w.width,w.height):se(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let ce=ne.__webglTexture,re=Y(w);if(w.depthTexture.format===hr)se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===xr)se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ve(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ne}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");pe(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),ie(w.__webglDepthbuffer[ne],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ie(w.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,w,H){let ne=n.get(P);w!==void 0&&te(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ve(P)}function Ie(P){let w=P.texture,H=n.get(P),ne=n.get(w);P.addEventListener("dispose",T);let ce=P.textures,re=P.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[be]=[];for(let Me=0;Me<w.mipmaps.length;Me++)H.__webglFramebuffer[be][Me]=i.createFramebuffer()}else H.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)H.__webglFramebuffer[be]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Me=ce.length;be<Me;be++){let it=n.get(ce[be]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&se(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let be=0;be<ce.length;be++){let Me=ce[be];H.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[be]);let it=r.convert(Me.format,Me.colorSpace),xe=r.convert(Me.type),Be=x(Me.internalFormat,it,xe,Me.colorSpace,P.isXRRenderTarget===!0),We=Y(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,H.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Te(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)te(H.__webglFramebuffer[be][Me],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Me);else te(H.__webglFramebuffer[be],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Me=ce.length;be<Me;be++){let it=ce[be],xe=n.get(it);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),Te(i.TEXTURE_2D,it),te(H.__webglFramebuffer,P,it,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),m(it)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ne.__webglTexture),Te(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)te(H.__webglFramebuffer[Me],P,w,i.COLOR_ATTACHMENT0,be,Me);else te(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,be,0);m(w)&&p(be),t.unbindTexture()}P.depthBuffer&&ve(P)}function K(P){let w=P.textures;for(let H=0,ne=w.length;H<ne;H++){let ce=w[H];if(m(ce)){let re=v(P),Pe=n.get(ce).__webglTexture;t.bindTexture(re,Pe),p(re),t.unbindTexture()}}}let ee=[],D=[];function O(P){if(P.samples>0){if(se(P)===!1){let w=P.textures,H=P.width,ne=P.height,ce=i.COLOR_BUFFER_BIT,re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),be=w.length>1;if(be)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Me]);let it=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,H,ne,0,0,H,ne,ce,i.NEAREST),l===!0&&(ee.length=0,D.length=0,ee.push(i.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ee.push(re),D.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Me]);let it=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Y(P){return Math.min(s.maxSamples,P.samples)}function se(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Q(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function _e(P,w){let H=P.colorSpace,ne=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==wn&&H!==Zi&&(pt.getTransfer(H)===Rt?(ne!==Kn||ce!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=Se,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=te,this.useMultisampledRTT=se}function Y_(i,e){function t(n,s=Zi){let r,o=pt.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===lu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kd)return i.BYTE;if(n===$d)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===au)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===Kn)return i.RGBA;if(n===ep)return i.LUMINANCE;if(n===tp)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===uu)return i.RED_INTEGER;if(n===np)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ea||n===Ta)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Jc||n===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Jc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===dh||n===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ip||n===mh||n===gh||n===xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lh=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z_={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:K_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Dh,m=t.getContextAttributes(),p=null,v=null,x=[],y=[],E=new ge,b=null,T=new on;T.viewport=new St;let A=new on;A.viewport=new St;let M=[T,A],S=new Lh,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let q=x[L];return q===void 0&&(q=new ho,x[L]=q),q.getTargetRaySpace()},this.getControllerGrip=function(L){let q=x[L];return q===void 0&&(q=new ho,x[L]=q),q.getGripSpace()},this.getHand=function(L){let q=x[L];return q===void 0&&(q=new ho,x[L]=q),q.getHandSpace()};function N(L){let q=y.indexOf(L.inputSource);if(q===-1)return;let te=x[q];te!==void 0&&(te.update(L.inputSource,L.frame,c||o),te.dispatchEvent({type:L.type,data:L.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let L=0;L<x.length;L++){let q=y[L];q!==null&&(y[L]=null,x[L].disconnect(q))}I=null,k=null,_.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,te=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?xr:hr,te=m.stencil?gr:As);let pe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new gn(f.textureWidth,f.textureHeight,{format:Kn,type:Li,depthTexture:new Fa(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(L){for(let q=0;q<L.removed.length;q++){let te=L.removed[q],ie=y.indexOf(te);ie>=0&&(y[ie]=null,x[ie].disconnect(te))}for(let q=0;q<L.added.length;q++){let te=L.added[q],ie=y.indexOf(te);if(ie===-1){for(let ve=0;ve<x.length;ve++)if(ve>=y.length){y.push(te),ie=ve;break}else if(y[ve]===null){y[ve]=te,ie=ve;break}if(ie===-1)break}let pe=x[ie];pe&&pe.connect(te)}}let G=new F,W=new F;function U(L,q,te){G.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(te.matrixWorld);let ie=G.distanceTo(W),pe=q.projectionMatrix.elements,ve=te.projectionMatrix.elements,Se=pe[14]/(pe[10]-1),Ie=pe[14]/(pe[10]+1),K=(pe[9]+1)/pe[5],ee=(pe[9]-1)/pe[5],D=(pe[8]-1)/pe[0],O=(ve[8]+1)/ve[0],Y=Se*D,se=Se*O,Q=ie/(-D+O),_e=Q*-D;if(q.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(_e),L.translateZ(Q),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),pe[10]===-1)L.projectionMatrix.copy(q.projectionMatrix),L.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let fe=Se+Q,P=Ie+Q,w=Y-_e,H=se+(ie-_e),ne=K*Ie/P*fe,ce=ee*Ie/P*fe;L.projectionMatrix.makePerspective(w,H,ne,ce,fe,P),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function B(L,q){q===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(q.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let q=L.near,te=L.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(te=_.depthFar)),S.near=A.near=T.near=q,S.far=A.far=T.far=te,(I!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,k=S.far),T.layers.mask=L.layers.mask|2,A.layers.mask=L.layers.mask|4,S.layers.mask=T.layers.mask|A.layers.mask;let ie=L.parent,pe=S.cameras;B(S,ie);for(let ve=0;ve<pe.length;ve++)B(pe[ve],ie);pe.length===2?U(S,T,A):S.projectionMatrix.copy(T.projectionMatrix),J(L,S,ie)};function J(L,q,te){te===null?L.matrix.copy(q.matrixWorld):(L.matrix.copy(te.matrixWorld),L.matrix.invert(),L.matrix.multiply(q.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(q.projectionMatrix),L.projectionMatrixInverse.copy(q.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=vr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ue=null;function Te(L,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ie=!1;te.length!==S.cameras.length&&(S.cameras.length=0,ie=!0);for(let ve=0;ve<te.length;ve++){let Se=te[ve],Ie=null;if(d!==null)Ie=d.getViewport(Se);else{let ee=u.getViewSubImage(f,Se);Ie=ee.viewport,ve===0&&(e.setRenderTargetTextures(v,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(v))}let K=M[ve];K===void 0&&(K=new on,K.layers.enable(ve),K.viewport=new St,M[ve]=K),K.matrix.fromArray(Se.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Se.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ve===0&&(S.matrix.copy(K.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ie===!0&&S.cameras.push(K)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let ve=u.getDepthInformation(te[0]);ve&&ve.isValid&&ve.texture&&_.init(e,ve,s.renderState)}}for(let te=0;te<x.length;te++){let ie=y[te],pe=x[te];ie!==null&&pe!==void 0&&pe.update(ie,q,c||o)}ue&&ue(L,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Ge=new hp;Ge.setAnimationLoop(Te),this.setAnimationLoop=function(L){ue=L},this.dispose=function(){}}},Ss=new di,J_=new rt;function j_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Ss)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(v,E);let b=e.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let x=u();v.__bindingPointIndex=x;let y=i.createBuffer(),E=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,T=y.length;b<T;b++){let A=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,S=A.length;M<S;M++){let I=A[M];if(d(I,b,M,E)===!0){let k=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],z=0;for(let Z=0;Z<N.length;Z++){let G=N[Z],W=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,y,E){let b=v.value,T=x+"_"+y;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{let A=E[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let x=v.uniforms,y=0,E=16;for(let T=0,A=x.length;T<A;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,I=M.length;S<I;S++){let k=M[S],N=Array.isArray(k.value)?k.value:[k.value];for(let z=0,Z=N.length;z<Z;z++){let G=N[z],W=_(G),U=y%E,B=U%W.boundary,J=U+B;y+=B,J!==0&&E-J<W.storage&&(y+=E-J),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=W.storage}}}let b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ba=class{constructor(e={}){let{canvas:t=sm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=ji,this.toneMappingExposure=1;let y=this,E=!1,b=0,T=0,A=null,M=-1,S=null,I=new St,k=new St,N=null,z=new Ee(0),Z=0,G=t.width,W=t.height,U=1,B=null,J=null,ue=new St(0,0,G,W),Te=new St(0,0,G,W),Ge=!1,L=new _o,q=!1,te=!1,ie=new rt,pe=new rt,ve=new F,Se=new St,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ee(){return A===null?U:1}let D=n;function O(C,$){return t.getContext(C,$)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),D===null){let $="webgl2";if(D=O($,C),D===null)throw O($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Y,se,Q,_e,fe,P,w,H,ne,ce,re,Pe,be,Me,it,xe,Be,We,Ve,we,Je,Ke,st,X;function Le(){Y=new mx(D),Y.init(),Ke=new Y_(D,Y),se=new cx(D,Y,e,Ke),Q=new W_(D,Y),se.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),_e=new _x(D),fe=new I_,P=new q_(D,Y,Q,fe,se,Ke,_e),w=new ux(y),H=new px(y),ne=new Em(D),st=new ax(D,ne),ce=new gx(D,ne,_e,st),re=new vx(D,ce,ne,_e),Ve=new yx(D,se,P),xe=new hx(fe),Pe=new P_(y,w,H,Y,se,st,xe),be=new j_(y,fe),Me=new D_,it=new z_(Y),We=new ox(y,w,H,Q,re,d,l),Be=new G_(y,re,se),X=new Q_(D,_e,se,Q),we=new lx(D,Y,_e),Je=new xx(D,Y,_e),_e.programs=Pe.programs,y.capabilities=se,y.extensions=Y,y.properties=fe,y.renderLists=Me,y.shadowMap=Be,y.state=Q,y.info=_e}Le();let le=new Nh(y,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Y.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Y.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(G,W,!1))},this.getSize=function(C){return C.set(G,W)},this.setSize=function(C,$,oe=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,W=$,t.width=Math.floor(C*U),t.height=Math.floor($*U),oe===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(G*U,W*U).floor()},this.setDrawingBufferSize=function(C,$,oe){G=C,W=$,U=oe,t.width=Math.floor(C*oe),t.height=Math.floor($*oe),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,$,oe,ae){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,$,oe,ae),Q.viewport(I.copy(ue).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,$,oe,ae){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,$,oe,ae),Q.scissor(k.copy(Te).multiplyScalar(U).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){Q.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(C=!0,$=!0,oe=!0){let ae=0;if(C){let j=!1;if(A!==null){let Ce=A.texture.format;j=Ce===du||Ce===fu||Ce===uu}if(j){let Ce=A.texture.type,ke=Ce===Li||Ce===As||Ce===go||Ce===gr||Ce===lu||Ce===cu,qe=We.getClearColor(),Ye=We.getClearAlpha(),ot=qe.r,ht=qe.g,Ze=qe.b;ke?(g[0]=ot,g[1]=ht,g[2]=Ze,g[3]=Ye,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ot,_[1]=ht,_[2]=Ze,_[3]=Ye,D.clearBufferiv(D.COLOR,0,_))}else ae|=D.COLOR_BUFFER_BIT}$&&(ae|=D.DEPTH_BUFFER_BIT),oe&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Me.dispose(),it.dispose(),fe.dispose(),w.dispose(),H.dispose(),re.dispose(),st.dispose(),X.dispose(),Pe.dispose(),le.dispose(),le.removeEventListener("sessionstart",Xr),le.removeEventListener("sessionend",zi),_i.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=_e.autoReset,$=Be.enabled,oe=Be.autoUpdate,ae=Be.needsUpdate,j=Be.type;Le(),_e.autoReset=C,Be.enabled=$,Be.autoUpdate=oe,Be.needsUpdate=ae,Be.type=j}function Ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){let $=C.target;$.removeEventListener("dispose",Qe),dt($)}function dt(C){Mt(C),fe.remove(C)}function Mt(C){let $=fe.get(C).programs;$!==void 0&&($.forEach(function(oe){Pe.releaseProgram(oe)}),C.isShaderMaterial&&Pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,oe,ae,j,Ce){$===null&&($=Ie);let ke=j.isMesh&&j.matrixWorld.determinant()<0,qe=gs(C,$,oe,ae,j);Q.setMaterial(ae,ke);let Ye=oe.index,ot=1;if(ae.wireframe===!0){if(Ye=ce.getWireframeAttribute(oe),Ye===void 0)return;ot=2}let ht=oe.drawRange,Ze=oe.attributes.position,bt=ht.start*ot,zt=(ht.start+ht.count)*ot;Ce!==null&&(bt=Math.max(bt,Ce.start*ot),zt=Math.min(zt,(Ce.start+Ce.count)*ot)),Ye!==null?(bt=Math.max(bt,0),zt=Math.min(zt,Ye.count)):Ze!=null&&(bt=Math.max(bt,0),zt=Math.min(zt,Ze.count));let Vt=zt-bt;if(Vt<0||Vt===1/0)return;st.setup(j,ae,qe,oe,Ye);let In,Tt=we;if(Ye!==null&&(In=ne.get(Ye),Tt=Je,Tt.setIndex(In)),j.isMesh)ae.wireframe===!0?(Q.setLineWidth(ae.wireframeLinewidth*ee()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(j.isLine){let je=ae.linewidth;je===void 0&&(je=1),Q.setLineWidth(je*ee()),j.isLineSegments?Tt.setMode(D.LINES):j.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else j.isPoints?Tt.setMode(D.POINTS):j.isSprite&&Tt.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Tt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let je=j._multiDrawStarts,yi=j._multiDrawCounts,At=j._multiDrawCount,ti=Ye?ne.get(Ye).bytesPerElement:1,Gs=fe.get(ae).currentProgram.getUniforms();for(let On=0;On<At;On++)Gs.setValue(D,"_gl_DrawID",On),Tt.render(je[On]/ti,yi[On])}else if(j.isInstancedMesh)Tt.renderInstances(bt,Vt,j.count);else if(oe.isInstancedBufferGeometry){let je=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,yi=Math.min(oe.instanceCount,je);Tt.renderInstances(bt,Vt,yi)}else Tt.render(bt,Vt)};function ct(C,$,oe){C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,pn(C,$,oe),C.side=fi,C.needsUpdate=!0,pn(C,$,oe),C.side=$t):pn(C,$,oe)}this.compile=function(C,$,oe=null){oe===null&&(oe=C),p=it.get(oe),p.init($),x.push(p),oe.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==oe&&C.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ae=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ce=j.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let qe=Ce[ke];ct(qe,oe,j),ae.add(qe)}else ct(Ce,oe,j),ae.add(Ce)}),x.pop(),p=null,ae},this.compileAsync=function(C,$,oe=null){let ae=this.compile(C,$,oe);return new Promise(j=>{function Ce(){if(ae.forEach(function(ke){fe.get(ke).currentProgram.isReady()&&ae.delete(ke)}),ae.size===0){j(C);return}setTimeout(Ce,10)}Y.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let dn=null;function Un(C){dn&&dn(C)}function Xr(){_i.stop()}function zi(){_i.start()}let _i=new hp;_i.setAnimationLoop(Un),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(C){dn=C,le.setAnimationLoop(C),C===null?_i.stop():_i.start()},le.addEventListener("sessionstart",Xr),le.addEventListener("sessionend",zi),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera($),$=le.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,$,A),p=it.get(C,x.length),p.init($),x.push(p),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L.setFromProjectionMatrix(pe),te=this.localClippingEnabled,q=xe.init(this.clippingPlanes,te),m=Me.get(C,v.length),m.init(),v.push(m),le.enabled===!0&&le.isPresenting===!0){let Ce=y.xr.getDepthSensingMesh();Ce!==null&&ai(Ce,$,-1/0,y.sortObjects)}ai(C,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,J),K=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,K&&We.addToRenderList(m,C),this.info.render.frame++,q===!0&&xe.beginShadows();let oe=p.state.shadowsArray;Be.render(oe,C,$),q===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,j=m.transmissive;if(p.setupLights(),$.isArrayCamera){let Ce=$.cameras;if(j.length>0)for(let ke=0,qe=Ce.length;ke<qe;ke++){let Ye=Ce[ke];et(ae,j,C,Ye)}K&&We.render(C);for(let ke=0,qe=Ce.length;ke<qe;ke++){let Ye=Ce[ke];me(m,C,Ye,Ye.viewport)}}else j.length>0&&et(ae,j,C,$),K&&We.render(C),me(m,C,$);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,$),st.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ai(C,$,oe,ae){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||L.intersectsSprite(C)){ae&&Se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let ke=re.update(C),qe=C.material;qe.visible&&m.push(C,ke,qe,oe,Se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||L.intersectsObject(C))){let ke=re.update(C),qe=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Se.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Se.copy(ke.boundingSphere.center)),Se.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(qe)){let Ye=ke.groups;for(let ot=0,ht=Ye.length;ot<ht;ot++){let Ze=Ye[ot],bt=qe[Ze.materialIndex];bt&&bt.visible&&m.push(C,ke,bt,oe,Se.z,Ze)}}else qe.visible&&m.push(C,ke,qe,oe,Se.z,null)}}let Ce=C.children;for(let ke=0,qe=Ce.length;ke<qe;ke++)ai(Ce[ke],$,oe,ae)}function me(C,$,oe,ae){let j=C.opaque,Ce=C.transmissive,ke=C.transparent;p.setupLightsView(oe),q===!0&&xe.setGlobalState(y.clippingPlanes,oe),ae&&Q.viewport(I.copy(ae)),j.length>0&&at(j,$,oe),Ce.length>0&&at(Ce,$,oe),ke.length>0&&at(ke,$,oe),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function et(C,$,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new gn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Gn:Li,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[ae.id],ke=ae.viewport||I;Ce.setSize(ke.z,ke.w);let qe=y.getRenderTarget();y.setRenderTarget(Ce),y.getClearColor(z),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),K&&We.render(oe);let Ye=y.toneMapping;y.toneMapping=ji;let ot=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),q===!0&&xe.setGlobalState(y.clippingPlanes,ae),at(C,oe,ae),P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ze=0,bt=$.length;Ze<bt;Ze++){let zt=$[Ze],Vt=zt.object,In=zt.geometry,Tt=zt.material,je=zt.group;if(Tt.side===$t&&Vt.layers.test(ae.layers)){let yi=Tt.side;Tt.side=Sn,Tt.needsUpdate=!0,Bt(Vt,oe,ae,In,Tt,je),Tt.side=yi,Tt.needsUpdate=!0,ht=!0}}ht===!0&&(P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce))}y.setRenderTarget(qe),y.setClearColor(z,Z),ot!==void 0&&(ae.viewport=ot),y.toneMapping=Ye}function at(C,$,oe){let ae=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Ce=C.length;j<Ce;j++){let ke=C[j],qe=ke.object,Ye=ke.geometry,ot=ae===null?ke.material:ae,ht=ke.group;qe.layers.test(oe.layers)&&Bt(qe,$,oe,Ye,ot,ht)}}function Bt(C,$,oe,ae,j,Ce){C.onBeforeRender(y,$,oe,ae,j,Ce),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(y,$,oe,ae,C,Ce),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,y.renderBufferDirect(oe,$,ae,j,C,Ce),j.side=fi,j.needsUpdate=!0,y.renderBufferDirect(oe,$,ae,j,C,Ce),j.side=$t):y.renderBufferDirect(oe,$,ae,j,C,Ce),C.onAfterRender(y,$,oe,ae,j,Ce)}function pn(C,$,oe){$.isScene!==!0&&($=Ie);let ae=fe.get(C),j=p.state.lights,Ce=p.state.shadowsArray,ke=j.state.version,qe=Pe.getParameters(C,j.state,Ce,$,oe),Ye=Pe.getProgramCacheKey(qe),ot=ae.programs;ae.environment=C.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(C.isMeshStandardMaterial?H:w).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",Qe),ot=new Map,ae.programs=ot);let ht=ot.get(Ye);if(ht!==void 0){if(ae.currentProgram===ht&&ae.lightsStateVersion===ke)return mn(C,qe),ht}else qe.uniforms=Pe.getUniforms(C),C.onBeforeCompile(qe,y),ht=Pe.acquireProgram(qe,Ye),ot.set(Ye,ht),ae.uniforms=qe.uniforms;let Ze=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=xe.uniform),mn(C,qe),ae.needsLights=o0(C),ae.lightsStateVersion=ke,ae.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.lightProbe.value=j.state.probe,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.directionalShadowMap.value=j.state.directionalShadowMap,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotShadowMap.value=j.state.spotShadowMap,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMap.value=j.state.pointShadowMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),ae.currentProgram=ht,ae.uniformsList=null,ht}function li(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=fr.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function mn(C,$){let oe=fe.get(C);oe.outputColorSpace=$.outputColorSpace,oe.batching=$.batching,oe.batchingColor=$.batchingColor,oe.instancing=$.instancing,oe.instancingColor=$.instancingColor,oe.instancingMorph=$.instancingMorph,oe.skinning=$.skinning,oe.morphTargets=$.morphTargets,oe.morphNormals=$.morphNormals,oe.morphColors=$.morphColors,oe.morphTargetsCount=$.morphTargetsCount,oe.numClippingPlanes=$.numClippingPlanes,oe.numIntersection=$.numClipIntersection,oe.vertexAlphas=$.vertexAlphas,oe.vertexTangents=$.vertexTangents,oe.toneMapping=$.toneMapping}function gs(C,$,oe,ae,j){$.isScene!==!0&&($=Ie),P.resetTextureUnits();let Ce=$.fog,ke=ae.isMeshStandardMaterial?$.environment:null,qe=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:wn,Ye=(ae.isMeshStandardMaterial?H:w).get(ae.envMap||ke),ot=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ht=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ze=!!oe.morphAttributes.position,bt=!!oe.morphAttributes.normal,zt=!!oe.morphAttributes.color,Vt=ji;ae.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=y.toneMapping);let In=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Tt=In!==void 0?In.length:0,je=fe.get(ae),yi=p.state.lights;if(q===!0&&(te===!0||C!==S)){let qn=C===S&&ae.id===M;xe.setState(ae,C,qn)}let At=!1;ae.version===je.__version?(je.needsLights&&je.lightsStateVersion!==yi.state.version||je.outputColorSpace!==qe||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==Ye||ae.fog===!0&&je.fog!==Ce||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==xe.numPlanes||je.numIntersection!==xe.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==ht||je.morphTargets!==Ze||je.morphNormals!==bt||je.morphColors!==zt||je.toneMapping!==Vt||je.morphTargetsCount!==Tt)&&(At=!0):(At=!0,je.__version=ae.version);let ti=je.currentProgram;At===!0&&(ti=pn(ae,$,j));let Gs=!1,On=!1,qr=!1,Wt=ti.getUniforms(),ci=je.uniforms;if(Q.useProgram(ti.program)&&(Gs=!0,On=!0,qr=!0),ae.id!==M&&(M=ae.id,On=!0),Gs||S!==C){Q.buffers.depth.getReversed()?(ie.copy(C.projectionMatrix),om(ie),am(ie),Wt.setValue(D,"projectionMatrix",ie)):Wt.setValue(D,"projectionMatrix",C.projectionMatrix),Wt.setValue(D,"viewMatrix",C.matrixWorldInverse);let ki=Wt.map.cameraPosition;ki!==void 0&&ki.setValue(D,ve.setFromMatrixPosition(C.matrixWorld)),se.logarithmicDepthBuffer&&Wt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Wt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,On=!0,qr=!0)}if(j.isSkinnedMesh){Wt.setOptional(D,j,"bindMatrix"),Wt.setOptional(D,j,"bindMatrixInverse");let qn=j.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Wt.setValue(D,"boneTexture",qn.boneTexture,P))}j.isBatchedMesh&&(Wt.setOptional(D,j,"batchingTexture"),Wt.setValue(D,"batchingTexture",j._matricesTexture,P),Wt.setOptional(D,j,"batchingIdTexture"),Wt.setValue(D,"batchingIdTexture",j._indirectTexture,P),Wt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&Wt.setValue(D,"batchingColorTexture",j._colorsTexture,P));let Yr=oe.morphAttributes;if((Yr.position!==void 0||Yr.normal!==void 0||Yr.color!==void 0)&&Ve.update(j,oe,ti),(On||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Wt.setValue(D,"receiveShadow",j.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ci.envMap.value=Ye,ci.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(ci.envMapIntensity.value=$.environmentIntensity),On&&(Wt.setValue(D,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&r0(ci,qr),Ce&&ae.fog===!0&&be.refreshFogUniforms(ci,Ce),be.refreshMaterialUniforms(ci,ae,U,W,p.state.transmissionRenderTarget[C.id]),fr.upload(D,li(je),ci,P)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(fr.upload(D,li(je),ci,P),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Wt.setValue(D,"center",j.center),Wt.setValue(D,"modelViewMatrix",j.modelViewMatrix),Wt.setValue(D,"normalMatrix",j.normalMatrix),Wt.setValue(D,"modelMatrix",j.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let qn=ae.uniformsGroups;for(let ki=0,Hi=qn.length;ki<Hi;ki++){let Sf=qn[ki];X.update(Sf,ti),X.bind(Sf,ti)}}return ti}function r0(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function o0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,$,oe){fe.get(C.texture).__webglTexture=$,fe.get(C.depthTexture).__webglTexture=oe;let ae=fe.get(C);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){let oe=fe.get(C);oe.__webglFramebuffer=$,oe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,oe=0){A=C,b=$,T=oe;let ae=!0,j=null,Ce=!1,ke=!1;if(C){let Ye=fe.get(C);if(Ye.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),ae=!1;else if(Ye.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Ye.__hasExternalTextures)P.rebindTextures(C,fe.get(C.texture).__webglTexture,fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ze=C.depthTexture;if(Ye.__boundDepthTexture!==Ze){if(Ze!==null&&fe.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let ot=C.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(ke=!0);let ht=fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ht[$])?j=ht[$][oe]:j=ht[$],Ce=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?j=fe.get(C).__webglMultisampledFramebuffer:Array.isArray(ht)?j=ht[oe]:j=ht,I.copy(C.viewport),k.copy(C.scissor),N=C.scissorTest}else I.copy(ue).multiplyScalar(U).floor(),k.copy(Te).multiplyScalar(U).floor(),N=Ge;if(Q.bindFramebuffer(D.FRAMEBUFFER,j)&&ae&&Q.drawBuffers(C,j),Q.viewport(I),Q.scissor(k),Q.setScissorTest(N),Ce){let Ye=fe.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ye.__webglTexture,oe)}else if(ke){let Ye=fe.get(C.texture),ot=$||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,oe||0,ot)}M=-1},this.readRenderTargetPixels=function(C,$,oe,ae,j,Ce,ke){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe){Q.bindFramebuffer(D.FRAMEBUFFER,qe);try{let Ye=C.texture,ot=Ye.format,ht=Ye.type;if(!se.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ae&&oe>=0&&oe<=C.height-j&&D.readPixels($,oe,ae,j,Ke.convert(ot),Ke.convert(ht),Ce)}finally{let Ye=A!==null?fe.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,$,oe,ae,j,Ce,ke){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe){let Ye=C.texture,ot=Ye.format,ht=Ye.type;if(!se.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-ae&&oe>=0&&oe<=C.height-j){Q.bindFramebuffer(D.FRAMEBUFFER,qe);let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,Ce.byteLength,D.STREAM_READ),D.readPixels($,oe,ae,j,Ke.convert(ot),Ke.convert(ht),0);let bt=A!==null?fe.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,bt);let zt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rm(D,zt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ce),D.deleteBuffer(Ze),D.deleteSync(zt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,oe=0){C.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);let ae=Math.pow(2,-oe),j=Math.floor(C.image.width*ae),Ce=Math.floor(C.image.height*ae),ke=$!==null?$.x:0,qe=$!==null?$.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,oe,0,0,ke,qe,j,Ce),Q.unbindTexture()},this.copyTextureToTexture=function(C,$,oe=null,ae=null,j=0){C.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,C=arguments[1],$=arguments[2],j=arguments[3]||0,oe=null);let Ce,ke,qe,Ye,ot,ht,Ze,bt,zt,Vt=C.isCompressedTexture?C.mipmaps[j]:C.image;oe!==null?(Ce=oe.max.x-oe.min.x,ke=oe.max.y-oe.min.y,qe=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,ot=oe.min.y,ht=oe.isBox3?oe.min.z:0):(Ce=Vt.width,ke=Vt.height,qe=Vt.depth||1,Ye=0,ot=0,ht=0),ae!==null?(Ze=ae.x,bt=ae.y,zt=ae.z):(Ze=0,bt=0,zt=0);let In=Ke.convert($.format),Tt=Ke.convert($.type),je;$.isData3DTexture?(P.setTexture3D($,0),je=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),je=D.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),je=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);let yi=D.getParameter(D.UNPACK_ROW_LENGTH),At=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ti=D.getParameter(D.UNPACK_SKIP_PIXELS),Gs=D.getParameter(D.UNPACK_SKIP_ROWS),On=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ht);let qr=C.isDataArrayTexture||C.isData3DTexture,Wt=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ci=fe.get(C),Yr=fe.get($),qn=fe.get(ci.__renderTarget),ki=fe.get(Yr.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,qn.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Hi=0;Hi<qe;Hi++)qr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get(C).__webglTexture,j,ht+Hi),C.isDepthTexture?(Wt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get($).__webglTexture,j,zt+Hi),D.blitFramebuffer(Ye,ot,Ce,ke,Ze,bt,Ce,ke,D.DEPTH_BUFFER_BIT,D.NEAREST)):Wt?D.copyTexSubImage3D(je,j,Ze,bt,zt+Hi,Ye,ot,Ce,ke):D.copyTexSubImage2D(je,j,Ze,bt,zt+Hi,Ye,ot,Ce,ke);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Wt?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(je,j,Ze,bt,zt,Ce,ke,qe,In,Tt,Vt.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(je,j,Ze,bt,zt,Ce,ke,qe,In,Vt.data):D.texSubImage3D(je,j,Ze,bt,zt,Ce,ke,qe,In,Tt,Vt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,j,Ze,bt,Ce,ke,In,Tt,Vt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,j,Ze,bt,Vt.width,Vt.height,In,Vt.data):D.texSubImage2D(D.TEXTURE_2D,j,Ze,bt,Ce,ke,In,Tt,Vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,yi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ti),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,On),j===0&&$.generateMipmaps&&D.generateMipmap(je),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,$,oe=null,ae=null,j=0){return C.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,C=arguments[2],$=arguments[3],j=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,oe,ae,j)},this.initRenderTarget=function(C){fe.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,Q.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yo=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new F,Rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends Nn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nr,jr=new F,ir=new F,sr=new F,rr=new ge,Qr=new ge,mp=new rt,ha=new F,eo=new F,ua=new F,Sd=new ge,Tc=new ge,bd=new ge,ka=class extends Lt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new Rs(n,3,0,!1)),nr.setAttribute("uv",new Rs(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fa(ha.set(-.5,-.5,0),sr,o,ir,s,r),fa(eo.set(.5,-.5,0),sr,o,ir,s,r),fa(ua.set(.5,.5,0),sr,o,ir,s,r),Sd.set(0,0),Tc.set(1,0),bd.set(1,1);let a=e.ray.intersectTriangle(ha,eo,ua,!1,jr);if(a===null&&(fa(eo.set(-.5,.5,0),sr,o,ir,s,r),Tc.set(0,1),a=e.ray.intersectTriangle(ha,ua,eo,!1,jr),a===null))return;let l=e.ray.origin.distanceTo(jr);l<e.near||l>e.far||t.push({distance:l,point:jr.clone(),uv:Ki.getInterpolation(jr,ha,eo,ua,Sd,Tc,bd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fa(i,e,t,n,s,r){rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*rr.x-s*rr.y,Qr.y=s*rr.x+r*rr.y):Qr.copy(rr),i.copy(e),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(mp)}var wd=new F,Ed=new St,Td=new St,ey=new F,Ad=new rt,da=new F,Ac=new Hn,Rd=new rt,Rc=new Mr,Ha=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tf,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(s),e.ray.intersectsSphere(Ac)!==!1&&(Rd.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(Rd),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===P0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ed.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),wd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Td.getComponent(r);if(o!==0){let a=Ed.getComponent(r);Ad.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ey.copy(wd).applyMatrix4(Ad),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ga=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bn,h=bn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cd=new rt,ty=new rt,Va=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ty;Cd.multiplyMatrices(a,t[r]),Cd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ga(t,e,e,Kn,oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Cs=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new rt,Pd=new rt,pa=[],Id=new Dn,ny=new rt,to=new $e,no=new Hn,Ps=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Id.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),no.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Pd.multiplyMatrices(n,or),to.matrixWorld=Pd,to.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,hu,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var So=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new F,Xa=new F,Ld=new rt,io=new Mr,ma=new Hn,Cc=new F,Dd=new F,Er=class extends Lt{constructor(e=new Nt,t=new So){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wa.fromBufferAttribute(t,s-1),Xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Ld.copy(s).invert(),io.copy(e.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),v=h.getX(_+1),x=ga(this,e,io,l,p,v);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=ga(this,e,io,l,_,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=ga(this,e,io,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=ga(this,e,io,l,g-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ga(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Wa.fromBufferAttribute(o,s),Xa.fromBufferAttribute(o,r),t.distanceSqToSegment(Wa,Xa,Cc,Dd)>n)return;Cc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cc);if(!(l<e.near||l>e.far))return{distance:l,point:Dd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Nd=new F,Ud=new F,qa=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nd.fromBufferAttribute(t,s),Ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Ud);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bo=class extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new rt,Uh=new Mr,xa=new Hn,_a=new F,Tr=class extends Lt{constructor(e=new Nt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Od.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);_a.fromBufferAttribute(u,m),Fd(_a,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)_a.fromBufferAttribute(u,g),Fd(_a,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(i,e,t,n,s,r,o){let a=Uh.distanceSqToPoint(i);if(a<t){let l=new F;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Za=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],o=[],a=new F,l=new rt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wo=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oh=class extends wo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ya=new F,Pc=new xu,Ic=new xu,Lc=new xu,Ar=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),c=ya);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Pc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Ic.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function iy(i,e){let t=1-i;return t*t*e}function sy(i,e){return 2*(1-i)*i*e}function ry(i,e){return i*i*e}function uo(i,e,t,n){return iy(i,e)+sy(i,t)+ry(i,n)}function oy(i,e){let t=1-i;return t*t*t*e}function ay(i,e){let t=1-i;return 3*t*t*i*e}function ly(i,e){return 3*(1-i)*i*i*e}function cy(i,e){return i*i*i*e}function fo(i,e,t,n,s){return oy(i,e)+ay(i,t)+ly(i,n)+cy(i,s)}var Ka=class extends Jn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fh=class extends Jn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Jn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bh=class extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Jn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Jn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bd(a,l.x,c.x,h.x,u.x),Bd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},el=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:Ar,CubicBezierCurve:Ka,CubicBezierCurve3:Fh,EllipseCurve:wo,LineCurve:$a,LineCurve3:Bh,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:ja,SplineCurve:Qa}),zh=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new el[s.type]().fromJSON(s))}return this}},ts=class extends zh{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $a(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ja(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ka(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new wo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tl=class i extends Nt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,f=new ge,d=new F,g=new F,_=new F,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=t;v++){let x=n+v*h*s,y=Math.sin(x),E=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*E,o.push(u.x,u.y,u.z),f.x=v/t,f.y=b/(e.length-1),a.push(f.x,f.y);let T=l[3*b+0]*y,A=l[3*b+1],M=l[3*b+0]*E;c.push(T,A,M)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let y=x+v*e.length,E=y,b=y+e.length,T=y+e.length+1,A=y+1;r.push(E,b,A),r.push(T,A,b)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var nl=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(){let y=new F,E=new F,b=0,T=(t-e)/n;for(let A=0;A<=r;A++){let M=[],S=A/r,I=S*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,z=N*l+a,Z=Math.sin(z),G=Math.cos(z);E.x=I*Z,E.y=-S*n+m,E.z=I*G,u.push(E.x,E.y,E.z),y.set(Z,T,G).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-S),M.push(g++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let S=_[M][A],I=_[M+1][A],k=_[M+1][A+1],N=_[M][A+1];(e>0||M!==0)&&(h.push(S,I,N),b+=3),(t>0||M!==r-1)&&(h.push(I,k,N),b+=3)}c.addGroup(p,b,0),p+=b}function x(y){let E=g,b=new ge,T=new F,A=0,M=y===!0?e:t,S=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let z=k/s*l+a,Z=Math.cos(z),G=Math.sin(z);T.x=M*G,T.y=m*S,T.z=M*Z,u.push(T.x,T.y,T.z),f.push(0,S,0),b.x=Z*.5+.5,b.y=G*.5*S+.5,d.push(b.x,b.y),g++}for(let k=0;k<s;k++){let N=E+k,z=I+k;y===!0?h.push(z,z+1,N):h.push(z+1,z,N),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kh=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new F,y=new F,E=new F;for(let b=0;b<t.length;b+=3)d(t[b+0],x),d(t[b+1],y),d(t[b+2],E),l(x,y,E,v)}function l(v,x,y,E){let b=E+1,T=[];for(let A=0;A<=b;A++){T[A]=[];let M=v.clone().lerp(y,A/b),S=x.clone().lerp(y,A/b),I=b-A;for(let k=0;k<=I;k++)k===0&&A===b?T[A][k]=M:T[A][k]=M.clone().lerp(S,k/I)}for(let A=0;A<b;A++)for(let M=0;M<2*(b-A)-1;M++){let S=Math.floor(M/2);M%2===0?(f(T[A][S+1]),f(T[A+1][S]),f(T[A][S])):(f(T[A][S+1]),f(T[A+1][S+1]),f(T[A+1][S]))}}function c(v){let x=new F;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new F;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],y=o[v+2],E=o[v+4],b=Math.max(x,y,E),T=Math.min(x,y,E);b>.9&&T<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){let y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let v=new F,x=new F,y=new F,E=new F,b=new ge,T=new ge,A=new ge;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),E.copy(v).add(x).add(y).divideScalar(3);let I=m(E);_(b,S+0,v,I),_(T,S+2,x,I),_(A,S+4,y,I)}}function _(v,x,y,E){E<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Rr=class extends ts{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ts().fromJSON(s))}return this}},hy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=my(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Eo(r,o,t,a,l,d,0),o}};function gp(i,e,t,n,s){let r,o;if(s===Ty(i,e,t,n)>0)for(r=e;r<t;r+=n)o=zd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=zd(r,i[r],i[r+1],o);return o&&vl(o,o.next)&&(Ao(o),o=o.next),o}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?fy(i,n,s,r):uy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dy(Is(i),e,t),Eo(i,e,t,n,s,r,2)):o===2&&py(i,e,t,n,s,r):Eo(Is(i),e,t,n,s,r,1);break}}}function uy(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&cr(s,a,r,l,o,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fy(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Hh(d,g,e,t,n),v=Hh(_,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&cr(a,h,l,u,c,f,x.x,x.y)&&Zt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&cr(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&cr(a,h,l,u,c,f,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&cr(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dy(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!vl(s,r)&&xp(s,n,n.next,r)&&To(s,r)&&To(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ao(n),Ao(n.next),n=i=r),n=n.next}while(n!==i);return Is(n)}function py(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&by(o,a)){let l=_p(o,a);o=Is(o,o.next),l=Is(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function my(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Sy(c));for(s.sort(gy),r=0;r<s.length;r++)t=xy(s[r],t);return t}function gy(i,e){return i.x-e.x}function xy(i,e){let t=_y(i,e);if(!t)return e;let n=_p(t,i);return Is(n,n.next),Is(t,t.next)}function _y(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&cr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),To(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&yy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function yy(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function vy(i,e,t,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,My(s)}function My(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Hh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function by(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wy(i,e)&&(To(i,e)&&To(e,i)&&Ey(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||vl(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vl(i,e){return i.x===e.x&&i.y===e.y}function xp(i,e,t,n){let s=Ma(Zt(i,e,t)),r=Ma(Zt(i,e,n)),o=Ma(Zt(t,n,i)),a=Ma(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&va(i,t,e)||r===0&&va(i,n,e)||o===0&&va(t,i,n)||a===0&&va(t,e,n))}function va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ma(i){return i>0?1:i<0?-1:0}function wy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Ey(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=new Gh(i.i,i.x,i.y),n=new Gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(i,e,t,n){let s=new Gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ty(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var po=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kd(e),Hd(n,e);let o=e.length;t.forEach(kd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hd(n,t[l]);let a=hy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ro=class i extends Nt{constructor(e=new Rr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ay,x,y=!1,E,b,T,A;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,E=p.computeFrenetFrames(h,!1),b=new F,T=new F,A=new F),f||(m=0,d=0,g=0,_=0);let M=a.extractPoints(c),S=M.shape,I=M.holes;if(!po.isClockWise(S)){S=S.reverse();for(let K=0,ee=I.length;K<ee;K++){let D=I[K];po.isClockWise(D)&&(I[K]=D.reverse())}}let N=po.triangulateShape(S,I),z=S;for(let K=0,ee=I.length;K<ee;K++){let D=I[K];S=S.concat(D)}function Z(K,ee,D){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ee,D)}let G=S.length,W=N.length;function U(K,ee,D){let O,Y,se,Q=K.x-ee.x,_e=K.y-ee.y,fe=D.x-K.x,P=D.y-K.y,w=Q*Q+_e*_e,H=Q*P-_e*fe;if(Math.abs(H)>Number.EPSILON){let ne=Math.sqrt(w),ce=Math.sqrt(fe*fe+P*P),re=ee.x-_e/ne,Pe=ee.y+Q/ne,be=D.x-P/ce,Me=D.y+fe/ce,it=((be-re)*P-(Me-Pe)*fe)/(Q*P-_e*fe);O=re+Q*it-K.x,Y=Pe+_e*it-K.y;let xe=O*O+Y*Y;if(xe<=2)return new ge(O,Y);se=Math.sqrt(xe/2)}else{let ne=!1;Q>Number.EPSILON?fe>Number.EPSILON&&(ne=!0):Q<-Number.EPSILON?fe<-Number.EPSILON&&(ne=!0):Math.sign(_e)===Math.sign(P)&&(ne=!0),ne?(O=-_e,Y=Q,se=Math.sqrt(w)):(O=Q,Y=_e,se=Math.sqrt(w/2))}return new ge(O/se,Y/se)}let B=[];for(let K=0,ee=z.length,D=ee-1,O=K+1;K<ee;K++,D++,O++)D===ee&&(D=0),O===ee&&(O=0),B[K]=U(z[K],z[D],z[O]);let J=[],ue,Te=B.concat();for(let K=0,ee=I.length;K<ee;K++){let D=I[K];ue=[];for(let O=0,Y=D.length,se=Y-1,Q=O+1;O<Y;O++,se++,Q++)se===Y&&(se=0),Q===Y&&(Q=0),ue[O]=U(D[O],D[se],D[Q]);J.push(ue),Te=Te.concat(ue)}for(let K=0;K<m;K++){let ee=K/m,D=d*Math.cos(ee*Math.PI/2),O=g*Math.sin(ee*Math.PI/2)+_;for(let Y=0,se=z.length;Y<se;Y++){let Q=Z(z[Y],B[Y],O);ie(Q.x,Q.y,-D)}for(let Y=0,se=I.length;Y<se;Y++){let Q=I[Y];ue=J[Y];for(let _e=0,fe=Q.length;_e<fe;_e++){let P=Z(Q[_e],ue[_e],O);ie(P.x,P.y,-D)}}}let Ge=g+_;for(let K=0;K<G;K++){let ee=f?Z(S[K],Te[K],Ge):S[K];y?(T.copy(E.normals[0]).multiplyScalar(ee.x),b.copy(E.binormals[0]).multiplyScalar(ee.y),A.copy(x[0]).add(T).add(b),ie(A.x,A.y,A.z)):ie(ee.x,ee.y,0)}for(let K=1;K<=h;K++)for(let ee=0;ee<G;ee++){let D=f?Z(S[ee],Te[ee],Ge):S[ee];y?(T.copy(E.normals[K]).multiplyScalar(D.x),b.copy(E.binormals[K]).multiplyScalar(D.y),A.copy(x[K]).add(T).add(b),ie(A.x,A.y,A.z)):ie(D.x,D.y,u/h*K)}for(let K=m-1;K>=0;K--){let ee=K/m,D=d*Math.cos(ee*Math.PI/2),O=g*Math.sin(ee*Math.PI/2)+_;for(let Y=0,se=z.length;Y<se;Y++){let Q=Z(z[Y],B[Y],O);ie(Q.x,Q.y,u+D)}for(let Y=0,se=I.length;Y<se;Y++){let Q=I[Y];ue=J[Y];for(let _e=0,fe=Q.length;_e<fe;_e++){let P=Z(Q[_e],ue[_e],O);y?ie(P.x,P.y+x[h-1].y,x[h-1].x+D):ie(P.x,P.y,u+D)}}}L(),q();function L(){let K=s.length/3;if(f){let ee=0,D=G*ee;for(let O=0;O<W;O++){let Y=N[O];pe(Y[2]+D,Y[1]+D,Y[0]+D)}ee=h+m*2,D=G*ee;for(let O=0;O<W;O++){let Y=N[O];pe(Y[0]+D,Y[1]+D,Y[2]+D)}}else{for(let ee=0;ee<W;ee++){let D=N[ee];pe(D[2],D[1],D[0])}for(let ee=0;ee<W;ee++){let D=N[ee];pe(D[0]+G*h,D[1]+G*h,D[2]+G*h)}}n.addGroup(K,s.length/3-K,0)}function q(){let K=s.length/3,ee=0;te(z,ee),ee+=z.length;for(let D=0,O=I.length;D<O;D++){let Y=I[D];te(Y,ee),ee+=Y.length}n.addGroup(K,s.length/3-K,1)}function te(K,ee){let D=K.length;for(;--D>=0;){let O=D,Y=D-1;Y<0&&(Y=K.length-1);for(let se=0,Q=h+m*2;se<Q;se++){let _e=G*se,fe=G*(se+1),P=ee+O+_e,w=ee+Y+_e,H=ee+Y+fe,ne=ee+O+fe;ve(P,w,H,ne)}}}function ie(K,ee,D){l.push(K),l.push(ee),l.push(D)}function pe(K,ee,D){Se(K),Se(ee),Se(D);let O=s.length/3,Y=v.generateTopUV(n,s,O-3,O-2,O-1);Ie(Y[0]),Ie(Y[1]),Ie(Y[2])}function ve(K,ee,D,O){Se(K),Se(ee),Se(O),Se(ee),Se(D),Se(O);let Y=s.length/3,se=v.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);Ie(se[0]),Ie(se[1]),Ie(se[3]),Ie(se[1]),Ie(se[2]),Ie(se[3])}function Se(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ie(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ry(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new el[s.type]().fromJSON(s)),new i(n,e.options)}},Ay={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-u),new ge(f,1-g),new ge(_,1-p)]:[new ge(a,1-l),new ge(h,1-u),new ge(d,1-g),new ge(m,1-p)]}};function Ry(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var il=class i extends kh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ls=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let b=E/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(b+y,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=h[p][v+1],y=h[p][v],E=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&d.push(x,y,b),(p!==n-1||l<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sl=class i extends Nt{constructor(e=new ja(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ge,h=new F,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){h=e.getPointAt(x/t,h);let y=o.normals[x],E=o.binormals[x];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,A=Math.sin(T),M=-Math.cos(T);l.x=M*y.x+A*E.x,l.y=M*y.y+A*E.y,l.z=M*y.z+A*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let E=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),T=(s+1)*x+y,A=(s+1)*(x-1)+y;g.push(E,b,A),g.push(b,T,A)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new el[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rl=class extends Jt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ze=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rp,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Sa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Py(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function yp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vh=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,a=2*t-n;break;case Cf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:o=e,l=2*n-t;break;case Cf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+x*o[l+E]+y*o[u+E];return r}},Wh=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xh=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case Ql:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ql,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=yr;var is=class extends jn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=_r;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends jn{};ol.prototype.ValueTypeName="color";var Di=class extends jn{};Di.prototype.ValueTypeName="number";var qh=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ni=class extends jn{InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends jn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=_r;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends jn{};Ui.prototype.ValueTypeName="vector";var al=class{constructor(e="",t=-1,n=[],s=I0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=$n(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ly(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Py(l);l=Gd(l,1,h),c=Gd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Di(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];yp(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Di(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ui,d+".position",f,"pos",s),n(Ni,d+".quaternion",f,"rot",s),n(Ui,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Iy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return ol;case"quaternion":return Ni;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ly(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Iy(i.type);if(i.times===void 0){let t=[],n=[];yp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Dy=new Yh,Oi=class{constructor(e){this.manager=e!==void 0?e:Dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Zh=class extends Error{constructor(e,t){super(e),this.response=t}},Co=class extends Oi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let b=0,T=h.length;b<T;b++){let A=h[b];A.onProgress&&A.onProgress(E)}p.enqueue(y),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Zh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{$i.add(e,c);let h=Ei[e];delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Kh=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=xo("img");function l(){h(),$i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ll=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new un,o=new Kh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cl=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dc=new rt,Vd=new F,Wd=new F,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$h=class extends Po{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ds=class extends Cr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $h}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xd=new rt,so=new F,Nc=new F,Jh=class extends Po{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),n.position.copy(so),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}},Pr=class extends Cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jh=class extends Po{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hl=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),$i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(e,l),r.manager.itemStart(e)}};var ul=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qd(){return performance.now()}var _u="\\[\\]\\.:\\/",Ny=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",Uy="[^"+_u.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",yu),Fy=/(WCOD+)?/.source.replace("WCOD",Uy),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),ky=new RegExp("^"+Oy+Fy+By+zy+"$"),Hy=["material","materials","bones","map"],Qh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Qh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eu);var Ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vy=new es(-1,1,1,-1,0,1),vu=class extends Nt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},Wy=new vu,as=class{constructor(e){this._mesh=new $e(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Dr=class extends Vn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new as(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Do=class extends Vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sl=class extends Vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var bl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dr(Ml),this.copyPass.material.blending=ui,this.clock=new ul}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?n=!0:o instanceof Sl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wl=class extends Vn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var vp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Nr=class i extends Vn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,o,{type:Gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new gn(r,o,{type:Gn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new gn(r,o,{type:Gn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=vp;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ge(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ml;this.copyUniforms=os.clone(h.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ee,this.oldClearAlpha=1,this.basic=new Xt,this.fsQuad=new as(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Nr.BlurDirectionX=new ge(1,0);Nr.BlurDirectionY=new ge(0,1);var Mp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var El=class extends Vn{constructor(){super();let e=Mp;this.uniforms=os.clone(e.uniforms),this.material=new rl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new as(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Tl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Nt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=Sp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ht(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Mu(i,e){if(e===sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lo||e===ml){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Al=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);o=rs.resolveURL(c,this.path)}else o=rs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Co(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ap){try{o[gt.KHR_BINARY_GLTF]=new Vu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $u(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:o[u]=new Tu;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wu(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[u]=new Xu;break;case gt.KHR_MESH_QUANTIZATION:o[u]=new qu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Xy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ir(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pr(h),c.distance=u;break;case"spot":c=new Ds(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Tu=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],wn),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],wn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Qt)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zu=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ku=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hu=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Gu=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new rt,m=new F,p=new kn,v=new F(1,1,1),x=new Ps(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let E=l[y];x.instanceColor=new Cs(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Lt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ap="glTF",No=12,bp={JSON:1313821514,BIN:5130562},Vu=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,No),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-No,r=new DataView(e,No),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bp.JSON){let c=new Uint8Array(e,No+o,a);this.content=n.decode(c)}else if(l===bp.BIN){let c=No+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Zu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Zu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ur[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},a,c,wn,f)})})}},Xu=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qu=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Rl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,v=1-m,x=p-f+u;for(let y=0;y!==a;y++){let E=o[_+y+a],b=o[_+y+l]*h,T=o[g+y+a],A=o[g+y]*h;r[y]=v*E+x*b+m*T+p*A}return r}},qy=new kn,Yu=class extends Rl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qy.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wp={9728:bn,9729:Ln,9984:ou,9985:ao,9986:ar,9987:Zn},Ep={33071:Ri,33648:mo,10497:Ii},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yy={CUBICSPLINE:void 0,LINEAR:yr,STEP:_r},bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $y(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Qy=new rt,$u=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ll(this.options.manager):this.textureLoader=new hl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ns(r,a,s),Fi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(rs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Su[s.type],a=Ur[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ht(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Su[s.type],c=Ur[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(_=new c(a,p*d,s.count*d/h),x=new wr(_,d/h),t.cache.add(v,x)),m=new Rs(x,l,f%d/h,g)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new Ht(_,l,g);if(s.sparse!==void 0){let p=Su.SCALAR,v=Ur[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new v(o[1],x,s.sparse.count*p),b=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=E.length;T<A;T++){let M=E[T];if(m.setX(M,b[T*l]),l>=2&&m.setY(M,b[T*l+1]),l>=3&&m.setZ(M,b[T*l+2]),l>=4&&m.setW(M,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=wp[f.magFilter]||Ln,h.minFilter=wp[f.minFilter]||Zn,h.wrapS=Ep[f.wrapS]||Ii,h.wrapT=Ep[f.wrapT]||Ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bn&&h.minFilter!==Ln,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new un(_);m.needsUpdate=!0,f(m)}),t.load(rs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Fi(u,o),u.userData.mimeType=o.mimeType||jy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bo,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new So,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ze}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],wn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Qt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);let h=r.alphaMode||bu.OPAQUE;if(h===bu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===bu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xt){let u=r.emissiveFactor;a.emissive=new Ee().setRGB(u[0],u[1],u[2],wn)}return r.emissiveTexture!==void 0&&o!==Xt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ns(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Tp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Jy(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Tp(new Nt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Zy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,v=c[d];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ha(_,v):new $e(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Qn.TRIANGLE_STRIP?p.geometry=Mu(p.geometry,ml):m.mode===Qn.TRIANGLE_FAN&&(p.geometry=Mu(p.geometry,Lo));else if(m.mode===Qn.LINES)p=new qa(_,v);else if(m.mode===Qn.LINE_STRIP)p=new Er(_,v);else if(m.mode===Qn.LINE_LOOP)p=new Ya(_,v);else if(m.mode===Qn.POINTS)p=new Tr(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&$y(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&Ns(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ns(s,u[0],r),u[0];let f=new Ct;r.extensions&&Ns(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(_l.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new rt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Va(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=f.length;v<x;v++){let y=f[v],E=d[v],b=g[v],T=_[v],A=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,E,b,T,A);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new al(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Qy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Mo:c.length>1?h=new Ct:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){let u=new rt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&Ns(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Nn||f instanceof un)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ls[r.path]){case ls.weights:c=Di;break;case ls.rotation:c=Ni;break;case ls.position:case ls.scale:c=Ui;break;default:switch(n.itemSize){case 1:c=Di;break;case 2:case 3:default:c=Ui;break}break}let h=s.interpolation!==void 0?Yy[s.interpolation]:yr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ls[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?Yu:Rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ev(i,e,t){let n=e.attributes,s=new Dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let h=Ku(Ur[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Ku(Ur[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Zu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Fi(i,e),ev(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ky(i,e.targets,t):i})}var tv="./shutoko/",Et=(i,e,t)=>i<e?e:i>t?t:i,Xe=(i,e,t)=>i+(e-i)*t,kp=i=>i*i*(3-2*i),hs=(i,e,t)=>kp(Et((t-i)/(e-i),0,1)),Ju=1234567,_t=()=>(Ju=Ju*16807%2147483647,(Ju-1)/2147483646),Fe=(i,e)=>i+(e-i)*_t(),ye=(i=0,e=0,t=0)=>new F(i,e,t),He=i=>document.getElementById(i),ps={get(i,e){try{let t=localStorage.getItem("shutoko_"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("shutoko_"+i,JSON.stringify(e))}catch{}}},cs=i=>{let e=He("lbar");e&&(e.style.width=(i*100).toFixed(0)+"%")},Us=()=>new Promise(i=>requestAnimationFrame(()=>i())),Hp="ontouchstart"in window||navigator.maxTouchPoints>1,nv=/iPad|iPhone|Android|Mobile/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ue=Object.assign({mode:"free",tod:"night",traffic:!0,trans:"at",quality:nv?"low":"high",assist:!0,sound:!0,car:"ae",paint:0,pa:"start",course:"full",room:"main",laps:1,ghost:!1},ps.get("settings",{})),ms={low:{pr:1,shadow:1024,soft:!1,bloom:!1,traffic:14,lampLights:0,lampShadows:0,headShadow:!1,density:.45,far:2600,aa:!1},mid:{pr:1.25,shadow:2048,soft:!0,bloom:!0,traffic:26,lampLights:4,lampShadows:0,headShadow:!1,density:.75,far:4200,aa:!0},high:{pr:2,shadow:4096,soft:!0,bloom:!0,traffic:40,lampLights:8,lampShadows:2,headShadow:!0,density:1,far:7e3,aa:!0}},iv=ms[Ue.quality],ff=He("gl"),nn=new Ba({canvas:ff,antialias:!0,powerPreference:"high-performance",stencil:!0});nn.outputColorSpace=Qt;nn.toneMapping=Io;nn.shadowMap.enabled=!0;nn.shadowMap.type=dl;var Kt=new yo,xt=new on(62,innerWidth/innerHeight,.1,7e3);Kt.add(xt);var Gp=nn.capabilities.getMaxAnisotropy(),sv=`#1,2,0,1,4,40|-136,-1067 -53,-1270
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
#11,3,0,1,2,|-77,245 -120,219 -153,190 -170,169 -185,143 -199,101 -203,74 -205,29 -208,-422
#11,3,0,1,2,|-208,-422 -208,-528 -212,-578 -221,-613 -250,-688
#11,3,0,1,2,40|-250,-688 -259,-728 -260,-755 -257,-780 -245,-816 -178,-977
#11,2,0,1,2,40|-178,-977 -136,-1067`,Wn={x0:-3800,z0:-7400,cell:50,nx:160,nz:352,rle:"141.1.18,140.2.18,140.1.19,160,160,160,138.1.21,137.2.21,137.1.22,137.1.22,136.2.22,136.1.23,160,160,134.2.24,134.1.25,133.2.25,132.2.26,132.2.26,131.2.27,131.1.28,160,160,160,128.1.31,160,160,160,160,127.2.31,127.2.31,127.2.31,127.2.31,160,54.1.105,54.3.103,55.1.13.2.59.1.29,69.2.58.3.28,130.3.27,64.1.65.4.26,63.2.66.3.26,132.2.26,160,64.1.69.2.24,49.2.12.2.70.1.24,49.2.13.1.70.2.23,135.2.23,134.3.23,134.3.23,134.3.23,76.1.1.1.55.3.23,133.4.23,134.1.25,49.1.84.1.25,49.2.80.2.27,50.2.78.3.27,50.3.77.3.27,51.3.76.2.28,52.3.74.2.29,53.2.74.1.30,54.2.104,55.2.103,55.3.3.2.2.1.94,56.2.3.2.97,126.2.32,126.2.32,74.1.85,73.2.85,125.1.34,124.3.33,124.3.33,124.3.33,122.5.33,122.6.32,121.7.32,121.6.33,121.2.2.2.33,116.1.43,116.3.41,115.4.41,115.3.42,115.2.43,114.3.43,114.3.43,114.3.43,115.1.44,160,160,112.2.15.3.28,112.3.12.6.27,110.4.12.8.26,109.4.13.8.26,109.3.14.9.25,107.5.14.10.24,105.6.15.11.23,103.7.16.12.22,103.6.17.13.21,103.5.18.9.2.2.21,103.4.15.2.4.5.27,99.5.18.2.5.3.28,98.6.17.3.5.3.10.1.17,97.6.26.2.29,97.4.59,97.3.18.1.41,89.3.26.1.41,88.4.68,87.5.2.1.19.2.44,85.6.2.3.17.2.14.1.30,84.6.3.2.34.1.30,83.6.40.1.30,82.8.19.1.19.1.30,85.7.17.1.18.4.18.2.8,84.9.14.1.19.5.28,84.10.12.2.18.6.28,84.5.3.2.31.7.28,83.6.35.8.22.1.5,83.6.33.10.22.2.2.2,83.6.32.12.22.5,82.7.10.2.20.13.22.4,83.6.9.3.20.13.22.4,82.8.7.3.17.1.4.11.24.3,79.2.1.8.5.4.17.3.6.6.26.2.1,78.12.4.4.17.5.5.5.27.2.1,77.13.3.5.16.8.3.3.30.2,77.20.17.9.2.2.33,77.17.16.2.1.11.23.1.12,77.16.16.4.1.10.14.2.6.3.11,76.17.15.4.5.6.16.2.4.3.12,76.6.2.10.12.7.4.5.17.3.3.1.14,77.18.10.10.2.4.18.5.16,77.19.8.15.20.5.16,76.20.7.14.22.5.16,75.22.4.15.22.5.17,75.23.2.16.21.7.16,74.41.20.9.16,74.39.21.11.15,74.38.23.2.1.7.15,76.35.27.6.16,77.6.1.26.20.1.8.5.16,77.6.1.25.19.3.9.3.17,77.31.19.6.27,77.6.5.18.20.6.28,77.8.3.17.24.1.30,77.28.55,63.1.13.29.54,77.30.13.3.37,77.30.10.2.3.1.37,77.31.8.7.37,77.32.5.7.39,77.33.3.8.39,77.18.2.14.3.6.40,77.19.1.15.4.3.41,69.1.7.34.49,67.4.7.32.50,67.4.7.3.1.28.50,68.2.2.7.6.18.6.1.46.4,55.1.9.16.6.11.54.8,64.22.1.10.4.1.49.9,63.27.3.3.3.3.7.1.41.9,62.27.5.2.1.6.6.3.39.9,63.27.4.4.1.5.5.3.39.9,63.24.2.2.1.3.5.5.46.9,62.6.6.12.3.5.6.6.45.9,62.5.8.12.1.6.5.7.45.9,62.5.8.19.2.11.5.2.37.9,62.4.9.32.43.10,63.2.10.18.1.13.8.1.34.10,63.1.11.7.1.23.9.1.33.11,63.1.11.7.1.22.44.11,63.2.10.28.47.10,63.1.11.27.48.10,63.1.11.26.17.2.30.10,62.3.10.25.19.1.30.10,62.3.10.23.21.2.14.1.15.9,62.3.10.13.1.7.23.3.12.2.15.9,62.3.10.20.25.1.9.7.14.9,62.3.10.19.36.8.14.8,62.3.10.17.32.1.6.7.14.8,61.4.10.16.31.3.7.7.13.8,60.5.10.15.30.4.9.7.12.8,59.5.12.14.30.3.10.7.11.9,60.4.12.14.28.5.11.7.10.9,60.4.12.14.27.6.12.7.8.10,61.2.12.15.26.7.12.7.7.11,53.1.8.1.12.15.26.8.12.7.6.11,52.1.9.2.11.15.26.9.12.7.4.12,62.2.11.15.26.9.12.7.4.12,62.1.12.15.26.10.12.7.2.13,52.1.22.14.28.10.12.21,75.14.29.9.12.21,62.2.12.12.30.10.12.20,62.2.12.11.32.10.12.19,53.2.7.2.12.10.4.3.27.9.12.19,53.2.21.9.5.4.26.10.12.18,54.1.20.9.6.4.27.10.11.18,66.17.7.4.28.9.12.17,65.17.9.3.2.3.23.10.12.16,66.15.4.9.3.3.23.10.11.16,69.2.2.7.3.12.2.3.24.9.11.16,74.5.3.20.22.10.9.17,75.3.3.21.23.9.9.17,80.13.1.9.23.9.7.18,79.10.2.2.1.10.22.10.5.19,79.10.2.14.22.10.4.19,61.2.16.26.23.9.3.20,61.2.17.26.22.10.2.20,80.27.22.31,80.28.22.30,81.27.22.9.2.19,81.28.22.8.2.19,81.17.2.10.22.8.2.18,81.29.22.8.2.18,82.29.22.8.2.17,82.29.23.8.2.15.1,82.30.22.8.2.13.3,60.2.21.30.22.8.1.12.4,60.2.21.19.2.9.22.9.1.9.6,83.31.20.19.7,83.32.18.18.9,83.22.1.9.18.17.10,84.32.16.15.13,85.32.15.14.14,85.17.2.13.16.12.15,86.16.2.14.15.11.16,86.16.3.14.11.2.1.11.16,59.2.26.32.10.4.1.9.17,59.2.27.32.8.6.1.8.17,58.2.28.33.7.6.2.6.18,58.2.29.33.5.8.1.5.19,57.2.31.32.5.14.19,56.3.31.33.3.15.19,46.2.8.2.33.32.3.11.1.2.20,46.1.9.1.34.47.22,45.1.46.46.22,92.46.22,44.1.48.45.22,43.2.49.43.18.2.3,43.2.49.42.17.5.2,43.1.10.2.39.40.17.6.2,42.2.10.2.40.39.15.9.1,42.2.10.2.40.38.14.10.2,42.2.10.2.41.37.13.7.4.1.1,53.3.41.36.14.5.6.2,53.2.43.34.15.4.6.3,53.2.44.33.11.1.14.2,99.33.9.4.15,100.31.8.6.15,100.31.7.7.15,100.32.4.7.17,101.32.2.7.18,101.39.20,102.37.21,103.35.22,53.2.48.34.23,53.3.48.33.23,53.5.46.32.24,53.5.47.30.2.4.19,53.5.48.36.18,53.5.48.37.17,48.2.3.5.48.24.3.11.16,45.4.5.3.48.24.3.13.15,42.4.8.3.47.24.3.15.14,42.1.11.3.46.45.12,36.2.17.3.44.47.11,35.4.16.3.43.49.10,35.3.17.3.42.53.7,35.3.17.3.42.23.2.30.5,35.3.18.2.43.21.2.32.4,35.3.64.6.3.10.2.34.3,35.3.20.1.44.2.8.7.2.36.2,36.3.18.3.54.5.2.39,36.3.19.2.55.3.2.40,36.3.19.2.59.41,37.1.21.1.58.42,60.1.23.2.32.42,60.2.57.41,59.3.58.40,60.3.23.1.35.38,60.3.22.2.4.3.29.37,60.3.22.9.30.36,61.3.21.9.31.35,61.3.22.7.32.35,62.2.22.6.33.35,62.3.20.6.32.26.1.10,62.3.57.38,61.5.18.2.36.38,61.5.16.5.35.38,61.5.15.7.33.39,61.4.3.2.4.86,61.3.3.3.4.86,57.2.7.4.5.85,45.4.8.1.7.5.5.85,44.8.13.6.4.10.4.71,45.7.13.7.3.8.17.60,45.6.15.6.28.60,44.6.16.5.28.60.1,44.6.17.4.28.60.1,45.4.18.3.28.62,45.4.18.3.27.63,46.4.17.3.27.63,47.3.17.4.25.64,47.3.18.3.25.64,48.3.17.3.24.65,49.2.18.3.22.22.7.37,51.2.12.1.3.3.21.14.17.36,52.2.11.2.2.3.21.8.23.36,53.1.14.5.19.4.28.36,65.9.17.4.30.35,64.11.16.3.31.35,59.1.3.13.14.4.32.34,59.19.11.4.33.34,59.21.9.3.35.33,59.22.8.3.36.32,60.23.6.2.37.32,60.24.45.31,62.26.42.30,62.27.41.30,64.8.3.13.43.29,65.5.7.10.44.29,66.3.9.9.45.28,66.2.11.7.47.27,80.5.48.27,80.5.49.26,63.2.16.3.50.26,62.3.70.25,62.3.71.24,62.2.72.24,137.23,62.1.74.23,61.3.74.22,61.3.75.21,61.2.76.21,139.21,140.20,141.19,141.19,142.18,142.18,143.17,144.16,144.16,145.15,145.15,146.14,146.14,147.13,147.13,148.12,149.11,149.11,150.10,150.10"},rv=[{id:"heiwajima",name:"\u5E73\u548C\u5CF6PA",lat:35.58426,lon:139.74379},{id:"oi",name:"\u5927\u4E95PA",lat:35.59264,lon:139.755},{id:"shibaura",name:"\u829D\u6D66PA",lat:35.64394,lon:139.75757,lower:!0}].map(i=>Object.assign(i,{x:(i.lon-139.76)*111320*Math.cos(35.64*Math.PI/180),z:-(i.lat-35.64)*111320})),Zl={c1:{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA\uFF08\u5185\u56DE\u308A\uFF09",ways:[2,54],km:13.8},wangan:{name:"\u6E7E\u5CB8\u30FB\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",ways:[55,91],km:24.5},full:{name:"\u30D5\u30EB\u30B3\u30FC\u30B9\uFF08C1\uFF0B\u7FBD\u7530\uFF0B\u6E7E\u5CB8\uFF0B\u53F0\u5834\uFF09",ways:[0,91],km:38.1}},ov={C1:0,11:1,B:2,1:3},av=sv.trim().split(`
`).map(i=>{let[e,t]=i.split("|"),[n,s,r,o,a,l]=e.slice(1).split(",");return{ref:n,layer:+s,tunnel:r==="1",bridge:o==="1",lanes:+a||(n==="B"?3:2),maxspeed:+l||0,pts:t.trim().split(" ").map(c=>c.split(",").map(Number))}}),Fo=(()=>{let i=new Uint8Array(Wn.nx*Wn.nz);return Wn.rle.split(",").forEach((e,t)=>{let n=0,s=0;for(let r of e.split(".")){for(let o=0;o<+r;o++)i[t*Wn.nx+n++]=s;s^=1}}),i})();function zl(i,e){let t=Math.floor((i-Wn.x0)/Wn.cell),n=Math.floor((e-Wn.z0)/Wn.cell);return t<0||n<0||t>=Wn.nx||n>=Wn.nz?i>3e3&&e>-2e3:Fo[n*Wn.nx+t]===1}var pi=(i,e)=>!zl(i,e),df=Zl[Ue.course]?Ue.course:"full";function lv(i){return i.tunnel?i.ref==="B"?-18:-9:i.layer>=4&&i.ref==="11"?46:i.layer>=1?7+i.layer*5:i.layer<0?-7:i.ref==="C1"?-6.5:1.5}var Cl=(()=>{let[i,e]=Zl[df].ways,t=av.slice(i,e+1),n=[],s=(o,a,l,c)=>{let h=n[n.length-1];h&&Math.hypot(h[0]-o,h[1]-a)<4||n.push([o,a,lv(l),l.lanes,ov[l.ref]??0,c])},r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return t.forEach((o,a)=>{let l=o.tunnel?"t":o.ref==="11"&&o.layer>=4&&zl(o.pts[0][0],o.pts[0][1])&&zl(o.pts[o.pts.length-1][0],o.pts[o.pts.length-1][1])?"b":"";for(let y=0;y<o.pts.length-1;y++){let E=o.pts[y],b=o.pts[y+1],T=Math.hypot(b[0]-E[0],b[1]-E[1]),A=Math.max(1,Math.round(T/60));for(let M=0;M<A;M++)s(Xe(E[0],b[0],M/A),Xe(E[1],b[1],M/A),o,l)}let c=t[(a+1)%t.length],h=o.pts[o.pts.length-1],u=c.pts[0],f=Math.hypot(u[0]-h[0],u[1]-h[1]);if(f<2)return;let d=r(o.pts[o.pts.length-2],h),g=r(u,c.pts[1]);if(d[0]*g[0]+d[1]*g[1]<-.5&&f<420){let y=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref}),E=Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}),b=u[0]-h[0],T=u[1]-h[1],A=-d[1],M=d[0];A*b+M*T<0&&(A=-A,M=-M);let S=62,I=Math.max(0,b*d[0]+T*d[1]),k=[(h[0]+u[0])/2,(h[1]+u[1])/2],N=k[0]+d[0]*(I/2+S+70),z=k[1]+d[1]*(I/2+S+70),Z=[[h[0]+d[0]*45-A*6,h[1]+d[1]*45-M*6]];for(let G=0;G<=12;G++){let W=-Math.PI/2+Math.PI*G/12*1;Z.push([N+S*(Math.cos(W)*d[0]+Math.sin(W)*A),z+S*(Math.cos(W)*d[1]+Math.sin(W)*M)])}Z.push([u[0]-g[0]*45+A*6,u[1]-g[1]*45+M*6]),Z.forEach((G,W)=>s(G[0],G[1],W<Z.length/2?E:y,""));return}let _=Et(f*.55,60,260),m=[h[0]+d[0]*_,h[1]+d[1]*_],p=[u[0]-g[0]*_,u[1]-g[1]*_],v=Math.max(4,Math.round((f+_)/20)),x=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref});for(let y=0;y<=v;y++){let E=y/v,b=1-E,T=b*b*b*h[0]+3*b*b*E*m[0]+3*b*E*E*p[0]+E*E*E*u[0],A=b*b*b*h[1]+3*b*b*E*m[1]+3*b*E*E*p[1]+E*E*E*u[1];s(T,A,E<.5?Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}):x,"")}}),n})(),Hr=[{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA",short:"C1",limit:50,laneW:3.25,shL:.8,shR:.6,lamp:0},{name:"11 \u53F0\u5834\u7DDA",short:"11",limit:60,laneW:3.5,shL:1.2,shR:.8,lamp:1},{name:"B \u6E7E\u5CB8\u7DDA",short:"B",limit:80,laneW:3.6,shL:2.6,shR:1,lamp:1},{name:"1 \u7FBD\u7530\u7DDA",short:"1",limit:60,laneW:3.4,shL:1,shR:.7,lamp:0}],cv=rv.map(i=>({id:i.id,name:i.name,x:i.x,z:i.z,len:300,w:26,lower:!!i.lower})),V=(()=>{let i=Cl.length,e=new Ar(Cl.map(L=>ye(L[0],L[2],L[1])),!0,"centripetal"),t=[],n=30;for(let L=0;L<i;L++){let q=Cl[L],te=Cl[(L+1)%i];for(let ie=0;ie<n;ie++){let pe=ie/n,ve=e.getPoint((L+pe)/i),Se=kp(pe),Ie=Hr[q[4]],K=Hr[te[4]],ee=q[3],D=te[3],O=Xe(Ie.laneW,K.laneW,Se),Y=Xe(Ie.shL,K.shL,Se),se=Xe(Ie.shR,K.shR,Se),Q=Xe(ee,D,Se);t.push({p:ve,laneW:O,shL:Y,shR:se,lanesF:Q,lanes:pe<.5?ee:D,zone:pe<.5?q[4]:te[4],tunnel:q[5]==="t"&&te[5]==="t",bridge:q[5]==="b"&&te[5]==="b",cp:L+pe})}}let s=0;t[0].s=0;for(let L=1;L<=t.length;L++){let q=t[L-1],te=t[L%t.length];s+=Math.hypot(te.p.x-q.p.x,te.p.y-q.p.y,te.p.z-q.p.z),L<t.length&&(te.s=s)}let r=s,a=Math.floor(r/2),l=r/a,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a),d=new Float32Array(a),g=new Float32Array(a),_=new Float32Array(a),m=new Uint8Array(a),p=new Uint8Array(a),v=new Uint8Array(a),x=new Uint8Array(a),y=0;for(let L=0;L<a;L++){let q=L*l;for(;y<t.length-1&&t[y+1].s<q;)y++;let te=t[y],ie=t[(y+1)%t.length],pe=y+1<t.length?ie.s:r,ve=(q-te.s)/Math.max(1e-6,pe-te.s);c[L*3]=Xe(te.p.x,ie.p.x,ve),c[L*3+1]=Xe(te.p.y,ie.p.y,ve),c[L*3+2]=Xe(te.p.z,ie.p.z,ve),d[L]=te.laneW,g[L]=te.shL,_[L]=te.shR,f[L]=te.laneW*te.lanesF+te.shL+te.shR,m[L]=te.lanes,p[L]=te.zone,v[L]=te.tunnel?1:0,x[L]=te.bridge?1:0}for(let L=0;L<a;L++)x[L]=p[L]===1&&c[L*3+1]>40&&zl(c[L*3],c[L*3+2])?1:0;let E=new Float32Array(a*2);for(let L=0;L<a;L++){let q=(L-1+a)%a,te=(L+1)%a,ie=c[te*3]-c[q*3],pe=c[te*3+2]-c[q*3+2],ve=Math.hypot(ie,pe)||1;E[L*2]=ie/ve,E[L*2+1]=pe/ve}for(let L=0;L<3;L++){let te=new Map,ie=new Float32Array(a),pe=new Float32Array(a),ve=new Float32Array(a);for(let O=0;O<a;O++){let Y=Math.floor(c[O*3]/40)+","+Math.floor(c[O*3+2]/40);te.has(Y)||te.set(Y,[]),te.get(Y).push(O)}let Se=0;for(let O=0;O<a;O++){let Y=Math.floor(c[O*3]/40),se=Math.floor(c[O*3+2]/40),Q=-1,_e=1e9;for(let H=-1;H<=1;H++)for(let ne=-1;ne<=1;ne++)for(let ce of te.get(Y+H+","+(se+ne))||[]){let re=Math.abs(ce-O)*l;if(re=Math.min(re,r-re),re<300)continue;let Pe=Math.hypot(c[O*3]-c[ce*3],c[O*3+2]-c[ce*3+2]);Pe<_e&&(_e=Pe,Q=ce)}if(Q<0)continue;let fe=(f[O]+f[Q])/2+1.8;if(_e>=fe||_e<3||Math.abs(c[O*3+1]-c[Q*3+1])>7||Math.abs(E[O*2]*E[Q*2]+E[O*2+1]*E[Q*2+1])<.9)continue;let w=(fe-_e)/2+.05;ie[O]+=(c[O*3]-c[Q*3])/_e*w,pe[O]+=(c[O*3+2]-c[Q*3+2])/_e*w,ve[O]=1,Se++}if(!Se)break;let Ie=40,K=new Float32Array(a),ee=new Float32Array(a);for(let O=0;O<a;O++){let Y=0,se=0,Q=0;for(let _e=-Ie;_e<=Ie;_e++){let fe=1-Math.abs(_e)/(Ie+1),P=(O+_e+a)%a;Y+=ie[P]*fe,se+=pe[P]*fe,Q+=fe}K[O]=Y/Q,ee[O]=se/Q}let D=new Float32Array(a);for(let O=0;O<a;O++)D[O]=Math.hypot(ie[O],pe[O]);for(let O=0;O<a;O++){let Y=Math.hypot(K[O],ee[O]);if(Y<1e-5)continue;let se=0;for(let Q=-Ie;Q<=Ie;Q++)se=Math.max(se,D[(O+Q+a)%a]*(1-Math.abs(Q)/(Ie+1)));c[O*3]+=K[O]/Y*se,c[O*3+2]+=ee[O]/Y*se}}{let L=new Float32Array(a),q=new Float32Array(a),te=70,ie=[];for(let K=-te;K<=te;K++)ie.push(Math.exp(-(K*K)/(2*(te/2.2)**2)));for(let K=0;K<a;K++)L[K]=c[K*3+1];for(let K=0;K<a;K++){let ee=0,D=0;for(let O=-te;O<=te;O++){let Y=ie[O+te];ee+=L[(K+O+a)%a]*Y,D+=Y}q[K]=ee/D}for(let K=0;K<a;K++)v[K]&&(q[K]=Math.min(q[K],L[K]+3)),x[K]&&(q[K]=Math.max(q[K],L[K]-2));let pe=.06*l;for(let K=0;K<3;K++){for(let ee=1;ee<a*1.2;ee++){let D=(ee-1)%a,O=ee%a;q[O]=Et(q[O],q[D]-pe,q[D]+pe)}for(let ee=a*1.2;ee>0;ee--){let D=Math.ceil(ee)%a,O=(Math.ceil(ee)-1+a)%a;q[O]=Et(q[O],q[D]-pe,q[D]+pe)}}let ve=8.5,Se=40,Ie=new Map;for(let K=0;K<a;K+=2){let ee=Math.floor(c[K*3]/Se)+","+Math.floor(c[K*3+2]/Se);Ie.has(ee)||Ie.set(ee,[]),Ie.get(ee).push(K)}for(let K=0;K<1;K++){let ee=new Float32Array(a).fill(-1e9),D=0;for(let O=0;O<a;O+=2){let Y=Math.floor(c[O*3]/Se),se=Math.floor(c[O*3+2]/Se);for(let Q=-1;Q<=1;Q++)for(let _e=-1;_e<=1;_e++)for(let fe of Ie.get(Y+Q+","+(se+_e))||[]){if(fe<=O)continue;let P=(fe-O)*l;if(P=Math.min(P,r-P),P<300)continue;let w=Math.hypot(c[O*3]-c[fe*3],c[O*3+2]-c[fe*3+2]);if(w>(f[O]+f[fe])/2+4||Math.abs(q[O]-q[fe])>=ve-.5||Math.abs(E[O*2]*E[fe*2]+E[O*2+1]*E[fe*2+1])>.9&&w>3)continue;let ne=v[fe]&&!v[O]||!v[O]&&q[O]>q[fe]+.5?O:fe,ce=ne===O?fe:O;q[ne]<q[ce]+ve&&(ee[ne]=Math.max(ee[ne],q[ce]+ve),D++)}}if(!D)break;for(let O=1;O<a;O+=2)ee[O]=Math.max(ee[O],Math.min(ee[O-1],ee[(O+1)%a]));for(let O=0;O<2;O++){for(let Y=1;Y<a*1.2;Y++){let se=(Y-1)%a,Q=Y%a;ee[Q]=Math.max(ee[Q],ee[se]-pe)}for(let Y=a*1.2;Y>0;Y--){let se=Math.ceil(Y)%a,Q=(Math.ceil(Y)-1+a)%a;ee[Q]=Math.max(ee[Q],ee[se]-pe)}}for(let O=0;O<a;O++)ee[O]>q[O]&&(q[O]=ee[O],v[O]=0)}for(let K=0;K<a;K++)c[K*3+1]=q[K]}for(let L=0;L<a;L++)v[L]&&c[L*3+1]>-8.2&&(v[L]=0);for(let L=0;L<a;){if(!v[L]){L++;continue}let q=L;for(;q<a&&v[q];)q++;if(q-L<25)for(let te=L;te<q;te++)v[te]=0;L=q}for(let L=0;L<a;L++){let q=(L-1+a)%a,te=(L+1)%a,ie=c[te*3]-c[q*3],pe=c[te*3+1]-c[q*3+1],ve=c[te*3+2]-c[q*3+2],Se=Math.hypot(ie,pe,ve);ie/=Se,pe/=Se,ve/=Se,h[L*3]=ie,h[L*3+1]=pe,h[L*3+2]=ve;let Ie=Math.hypot(ie,ve);u[L*3]=-ve/Ie,u[L*3+1]=0,u[L*3+2]=ie/Ie}let b=new Float32Array(a);for(let L=0;L<a;L++){let q=(L-3+a)%a,te=(L+3)%a,ie=Math.atan2(h[q*3],h[q*3+2]),ve=Math.atan2(h[te*3],h[te*3+2])-ie;for(;ve>Math.PI;)ve-=2*Math.PI;for(;ve<-Math.PI;)ve+=2*Math.PI;b[L]=ve/(6*l)}let T=40,A=new Map;for(let L=0;L<a;L++){let q=Math.floor(c[L*3]/T)+","+Math.floor(c[L*3+2]/T),te=A.get(q);te||A.set(q,te=[]),te.push(L)}function M(L,q,te=1){let ie=Math.floor(L/T),pe=Math.floor(q/T),ve=-1,Se=1e18;for(let Ie=-te;Ie<=te;Ie++)for(let K=-te;K<=te;K++){let ee=A.get(ie+Ie+","+(pe+K));if(ee)for(let D of ee){let O=c[D*3]-L,Y=c[D*3+2]-q,se=O*O+Y*Y;se<Se&&(Se=se,ve=D)}}return[ve,Math.sqrt(Se)]}function S(L,q,te=2){let ie=Math.floor(L/T),pe=Math.floor(q/T),ve=1e9;for(let Se=-te;Se<=te;Se++)for(let Ie=-te;Ie<=te;Ie++){let K=A.get(ie+Se+","+(pe+Ie));if(K)for(let ee of K){let D=c[ee*3]-L,O=c[ee*3+2]-q,Y=Math.sqrt(D*D+O*O)-f[ee]*.5-Z[ee];Y<ve&&(ve=Y)}}return ve}let I={i:0,f:0,s:0,d:0,y:0};function k(L,q,te,ie=I){let pe=te,ve=1e18;for(let H=-12;H<=12;H++){let ne=(te+H+a)%a,ce=c[ne*3]-L,re=c[ne*3+2]-q,Pe=ce*ce+re*re;Pe<ve&&(ve=Pe,pe=ne)}if(ve>400){let H=M(L,q,2);H[0]>=0&&(pe=H[0])}let Se=h[pe*3],Ie=h[pe*3+2],K=Math.hypot(Se,Ie),ee=L-c[pe*3],D=q-c[pe*3+2],O=(ee*Se+D*Ie)/K,Y=pe;O<0&&(Y=(pe-1+a)%a,O+=l);let se=(Y+1)%a,Q=Et(O/l,0,1),_e=Xe(u[Y*3],u[se*3],Q),fe=Xe(u[Y*3+2],u[se*3+2],Q),P=Xe(c[Y*3],c[se*3],Q),w=Xe(c[Y*3+2],c[se*3+2],Q);return ie.i=Y,ie.f=Q,ie.s=(Y+Q)*l,ie.d=(L-P)*_e+(q-w)*fe,ie.y=Xe(c[Y*3+1],c[se*3+1],Q),ie}function N(L,q,te=ye()){L=(L%r+r)%r;let ie=L/l,pe=Math.floor(ie)%a,ve=(pe+1)%a,Se=ie-Math.floor(ie);return te.set(Xe(c[pe*3],c[ve*3],Se)+Xe(u[pe*3],u[ve*3],Se)*q,Xe(c[pe*3+1],c[ve*3+1],Se),Xe(c[pe*3+2],c[ve*3+2],Se)+Xe(u[pe*3+2],u[ve*3+2],Se)*q),te}let z=L=>Math.floor((L%r+r)%r/l)%a,Z=new Float32Array(a),G=new Float32Array(a),W=new Float32Array(a),U=new Float32Array(a),B=new Float32Array(a),J=L=>(L<-r/2&&(L+=r),L>r/2&&(L-=r),L),ue=cv.map(L=>{let[q,te]=M(L.x,L.z,4);if(q<0||te>120)return null;let ie=q*l-40;if(!L.lower){let se=L.len/2,Q=Object.assign({},L,{c:ie,s0:ie-se,s1:ie+se,taper:55});Q.sA=Q.s0+Q.taper,Q.sB=Q.s1-Q.taper;for(let _e=0;_e<a;_e++){let fe=J(_e*l-ie),P=hs(-se,-se+Q.taper,fe)*(1-hs(se-Q.taper,se,fe));P>0&&(Z[_e]=Math.max(Z[_e],P*L.w)),fe>-se+Q.taper*.75+6&&fe<se-Q.taper*.75-6&&(U[_e]=.6,B[_e]=2.2)}return Q}let pe=c[q*3+1],ve=Math.max(0,pe-.3),Se=.075,Ie=Math.max(60,ve/Se),K=100,ee=55,D=9.2,O=ee+Ie+30+K,Y=Object.assign({},L,{c:ie,s0:ie-O,s1:ie+O,taper:ee,lower:!0});Y.sA=ie-K,Y.sB=ie+K;for(let se=0;se<a;se++){let Q=J(se*l-ie);if(Math.abs(Q)>O)continue;let _e=Math.abs(Q),fe=_e>O-ee?D*(1-hs(O-ee,O,_e)):_e>K?D+(L.w-D)*(1-hs(K,K+30,_e)):L.w;Z[se]=Math.max(Z[se],fe);let P=c[se*3+1];W[se]=Et(Math.min((O-ee-_e)*Se,P-.3),0,1e9),W[se]>.05&&(U[se]=.05,B[se]=.6)}return Y}).filter(Boolean);for(let L=0;L<a;L++)G[L]=Z[L];for(let L of ue)for(let q=0;q<a;q++){let te=J(q*l-L.sA),ie=hs(2,6,te)*(1-hs(114,120,te));ie>0&&(G[q]=Xe(Z[q],Math.min(Z[q],14.4),ie))}return{n:a,L:r,step:l,P:c,T:h,R:u,W:f,LW:d,SHL:g,SHR:_,LN:m,ZN:p,TUN:v,BRG:x,K:b,PADL:Z,PADC:G,DROP:W,SEP0:U,SEP1:B,surfDrop:(L,q)=>W[L]>0&&q<-f[L]/2-.3?W[L]:0,PAS:ue,nearestIdx:M,roadClear:S,project:k,at:N,idxOf:z,laneCenter:(L,q)=>-f[L]/2+g[L]+d[L]*(q+.5),curve:e}})();function Ot(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Ft(i,e=!0,t=!0){let n=new Za(i);return e&&(n.wrapS=n.wrapT=Ii),n.anisotropy=Gp,t&&(n.colorSpace=Qt),n.generateMipmaps=!0,n.minFilter=Zn,n}function Os(i,e,t,n,s,r=9e3,o=1.6){i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++){let l=Math.floor(Fe(-s,s));i.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`;let c=Fe(.6,o);i.fillRect(Fe(0,e),Fe(0,t),c,c)}}var vt={};function hv(){{let[i,e]=Ot(512,1024);Os(e,512,1024,"#3b3c3e",20,9e4,1.6);for(let a=0;a<6;a++)e.fillStyle=`rgba(${_t()<.5?"20,20,22":"70,70,72"},${Fe(.06,.14)})`,e.fillRect(Fe(0,480),Fe(0,1e3),Fe(30,120),Fe(40,200));for(let a=0;a<30;a++){e.strokeStyle="rgba(15,15,15,.35)",e.lineWidth=Fe(.6,1.4),e.beginPath();let l=Fe(0,512),c=Fe(0,1024);e.moveTo(l,c);for(let h=0;h<8;h++)l+=Fe(-14,14),c+=Fe(-20,20),e.lineTo(l,c);e.stroke()}let t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(0,0,0,.25)"),t.addColorStop(.06,"rgba(0,0,0,0)"),t.addColorStop(.94,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=t,e.fillRect(0,0,512,1024),vt.asphalt=Ft(i);let[n,s]=Ot(256,512);Os(s,256,512,"#808080",90,3e4,2),vt.asphaltBump=Ft(n,!0,!1);let[r,o]=Ot(256,512);Os(o,256,512,"#d0d0d0",70,12e3,6),vt.asphaltRough=Ft(r,!0,!1)}{let[i,e]=Ot(512,512);Os(e,512,512,"#9a9893",26,4e4,2);for(let s=0;s<70;s++){let r=Fe(0,512),o=Fe(2,14),a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,`rgba(40,38,34,${Fe(.1,.3)})`),a.addColorStop(Fe(.3,1),"rgba(40,38,34,0)"),e.fillStyle=a,e.fillRect(r,0,o,512)}e.fillStyle="rgba(0,0,0,.35)";for(let s=0;s<512;s+=128)e.fillRect(s,0,2,512);vt.concrete=Ft(i);let[t,n]=Ot(256,256);Os(n,256,256,"#808080",60,14e3,2.5),vt.concreteBump=Ft(t,!0,!1)}{let[i,e]=Ot(256,256);e.fillStyle="#8d949a",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=16)e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,t,256,3),e.fillStyle="rgba(0,0,0,.18)",e.fillRect(0,t+12,256,4);e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,6,256),vt.panel=Ft(i)}{let[i,e]=Ot(128,128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(.7,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),vt.pool=Ft(i,!1);let[n,s]=Ot(128,128),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.6,"rgba(0,0,0,.45)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),vt.blob=Ft(n,!1)}{let[t,n]=Ot(1024,1024);Os(n,1024,1024,"#57585a",22,5e4,3);for(let c=0;c<40;c++)n.fillStyle=["#6c6d6e","#4d5048","#5f625d","#3f4a3a"][Math.floor(_t()*4)],n.globalAlpha=.6,n.fillRect(32*6.4+Fe(0,110*6.4),32*6.4+Fe(0,110*6.4),Fe(10,40)*6.4,Fe(10,40)*6.4);n.globalAlpha=1,n.fillStyle="#2c2d2f",n.fillRect(0,0,1024,32*6.4),n.fillRect(0,0,32*6.4,1024),n.fillStyle="#8a8a86",n.fillRect(0,32*6.4-4*6.4,1024,4*6.4),n.fillRect(32*6.4-4*6.4,0,4*6.4,1024),n.fillRect(0,0,1024,4*6.4),n.fillRect(0,0,4*6.4,1024),n.strokeStyle="#c9c6b8",n.lineWidth=.18*6.4,n.setLineDash([3*6.4,4*6.4]);for(let c of[11,21])n.beginPath(),n.moveTo(0,c*6.4),n.lineTo(1024,c*6.4),n.stroke(),n.beginPath(),n.moveTo(c*6.4,0),n.lineTo(c*6.4,1024),n.stroke();n.setLineDash([]),n.strokeStyle="#d6b540",n.lineWidth=.25*6.4,n.beginPath(),n.moveTo(0,16*6.4),n.lineTo(1024,16*6.4),n.stroke(),n.beginPath(),n.moveTo(16*6.4,0),n.lineTo(16*6.4,1024),n.stroke(),n.fillStyle="#d8d8d2";for(let c=5;c<28;c+=2)n.fillRect(33*6.4,c*6.4,5*6.4,1*6.4),n.fillRect(c*6.4,33*6.4,1*6.4,5*6.4);vt.city=Ft(t);let[s,r]=Ot(512,512),o=512/160;r.fillStyle="#000",r.fillRect(0,0,512,512);for(let c=0;c<160;c+=12)for(let h of[3,29]){let u=r.createRadialGradient(c*o,h*o,0,c*o,h*o,9*o);u.addColorStop(0,"rgba(255,170,90,.9)"),u.addColorStop(1,"rgba(255,170,90,0)"),r.fillStyle=u,r.fillRect((c-9)*o,(h-9)*o,18*o,18*o);let f=r.createRadialGradient(h*o,c*o,0,h*o,c*o,9*o);f.addColorStop(0,"rgba(255,190,120,.9)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect((h-9)*o,(c-9)*o,18*o,18*o)}for(let c=0;c<26;c++)r.fillStyle=`hsla(${Fe(20,220)},80%,70%,${Fe(.4,.9)})`,r.fillRect(Fe(34,156)*o,(_t()<.5?34:33)*o,Fe(3,9)*o,1.2*o);vt.cityE=Ft(s);let[a,l]=Ot(512,512);Os(l,512,512,"#77797a",22,3e4,3),l.strokeStyle="rgba(230,200,60,.7)",l.lineWidth=3;for(let c=0;c<512;c+=64)l.beginPath(),l.moveTo(c,0),l.lineTo(c,512),l.stroke();l.fillStyle="rgba(30,30,30,.4)";for(let c=0;c<18;c++)l.fillRect(Fe(0,512),Fe(0,512),Fe(10,90),Fe(10,60));vt.port=Ft(a)}{let[e,t]=Ot(256,256),n=t.createImageData(256,256),s=new Float32Array(256*256),r=[];for(let o=0;o<14;o++)r.push([Math.floor(Fe(1,9))*(_t()<.5?-1:1),Math.floor(Fe(1,9)),Fe(0,6.28),Fe(.3,1)/(o*.4+1)]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let c of r)l+=Math.sin((c[0]*a+c[1]*o)/256*6.2832+c[2])*c[3];s[o*256+a]=l}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=s[o*256+(a+1)%256]-s[o*256+(a-1+256)%256],c=s[(o+1)%256*256+a]-s[(o-1+256)%256*256+a],h=-l*2,u=-c*2,f=1,d=Math.hypot(h,u,f),g=(o*256+a)*4;n.data[g]=(h/d*.5+.5)*255,n.data[g+1]=(u/d*.5+.5)*255,n.data[g+2]=(f/d*.5+.5)*255,n.data[g+3]=255}t.putImageData(n,0,0),vt.waterN=Ft(e,!0,!1)}{let[i,e]=Ot(256,64);e.fillStyle="#151516",e.fillRect(0,0,256,64),e.fillStyle="#0b0b0c";for(let t=0;t<256;t+=8)e.fillRect(t,0,4,64);e.fillStyle="#1e1e20",e.fillRect(0,28,256,8),vt.tread=Ft(i)}}function uv(i,e={}){let t=e.w||1024,n=e.h||384,[s,r]=Ot(t,n);r.fillStyle=e.bg||"#0f6b3c",r.fillRect(0,0,t,n),r.strokeStyle="#fff",r.lineWidth=10,r.strokeRect(14,14,t-28,n-28);let o='"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';i.forEach(l=>{if(l.shield){r.fillStyle=l.color||"#1f5fbf",r.beginPath();let c=l.x,h=l.y,u=l.r||60;r.moveTo(c-u,h-u),r.lineTo(c+u,h-u),r.lineTo(c+u,h+u*.5),r.quadraticCurveTo(c,h+u*1.25,c-u,h+u*.5),r.closePath(),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke(),r.fillStyle="#fff",r.font=`900 ${u*1}px ${o}`,r.textAlign="center",r.textBaseline="middle",r.fillText(l.shield,c,h);return}if(l.arrow){r.fillStyle="#fff";let c=l.x,h=l.y,u=l.s||70;r.beginPath(),r.moveTo(c,h-u),r.lineTo(c+u*.7,h),r.lineTo(c+u*.25,h),r.lineTo(c+u*.25,h+u),r.lineTo(c-u*.25,h+u),r.lineTo(c-u*.25,h),r.lineTo(c-u*.7,h),r.closePath(),r.fill();return}r.fillStyle=l.c||"#fff",r.font=`${l.wt||800} ${l.size||80}px ${o}`,r.textAlign=l.align||"left",r.textBaseline="middle",r.fillText(l.t,l.x,l.y)});let a=Ft(s,!1);return a.anisotropy=Gp,a}function fv(i){let[e,t]=Ot(256,256);return t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,124,0,7),t.fill(),t.strokeStyle="#d0141c",t.lineWidth=26,t.beginPath(),t.arc(128,128,108,0,7),t.stroke(),t.fillStyle="#1b3a9a",t.font='700 120px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(i),128,136),Ft(e,!1)}function dv(){let[i,e]=Ot(256,128);return e.fillStyle="#f4f4ef",e.fillRect(0,0,256,128),e.strokeStyle="#2c6b3a",e.lineWidth=5,e.strokeRect(4,4,248,120),e.fillStyle="#1e5c30",e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.fillText("\u54C1\u5DDD 59",128,42),e.font='700 64px "Chakra Petch",sans-serif',e.fillText("86-86",140,106),e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.fillText("\u306A",36,96),Ft(i,!1)}var tt={lamps:[],tunnelLights:[],mats:{},uniforms:{uLit:{value:1},uWin:{value:1}},chunks:[],blink:null},Gt=class{constructor(){this.p=[],this.uv=[],this.ix=[],this.vc=0}quad(e,t,n,s){this.ix.push(e,t,n,e,n,s)}build(){if(!this.vc)return null;let e=new Nt;return e.setAttribute("position",new ft(this.p,3)),e.setAttribute("uv",new ft(this.uv,2)),e.setIndex(this.ix),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function en(i,e,t,n,s=.5,r=1/8,o=!1){let{P:a,R:l,n:c,step:h}=V,u=-1,f=i.vc;for(let g=e;g<=t;g++){let _=g%c,m=n(_);u=m.length;let p=0;for(let v=0;v<m.length;v++){let[x,y]=m[v];v>0&&(p+=Math.hypot(x-m[v-1][0],y-m[v-1][1])),i.p.push(a[_*3]+l[_*3]*x,a[_*3+1]+y,a[_*3+2]+l[_*3+2]*x),o?i.uv.push(g*h*r,p*s):i.uv.push(p*s,g*h*r)}i.vc+=m.length}let d=t-e+1;for(let g=0;g<d-1;g++)for(let _=0;_<u-1;_++){let m=f+g*u+_;i.quad(m,m+1,m+u+1,m+u)}}function Fs(i,e,t){let n=[],s=-1;for(let r=i;r<=e;r++){let o=t(r%V.n);o&&s<0&&(s=r),(!o||r===e)&&s>=0&&(n.push([s,o?r:Math.min(r,e)]),s=-1)}return n.filter(r=>r[1]>r[0])}function ju(i,e,t,n,s,r,o=.014){let{P:a,R:l,n:c,step:h}=V;for(let u=e;u<t;u++){let f=u%c,d=(u+1)%c,g=(u+.5)*h,_=n(f),m=n(d);if(_==null||m==null||r&&!r(g))continue;let p=i.vc;for(let[v,x]of[[f,_],[d,m]])for(let y of[-s/2,s/2])i.p.push(a[v*3]+l[v*3]*(x+y),a[v*3+1]+o,a[v*3+2]+l[v*3+2]*(x+y)),i.uv.push(0,0);i.vc+=4,i.ix.push(p,p+1,p+3,p,p+3,p+2)}}function pv(){let i=tt.mats;vt.asphalt.repeat.set(1,1),i.road=new ze({map:vt.asphalt,bumpMap:vt.asphaltBump,bumpScale:.6,roughnessMap:vt.asphaltRough,roughness:1,metalness:0,side:$t,envMapIntensity:.35}),i.line=new ze({color:15263970,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2236962}),i.lineY=new ze({color:14723356,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2233600}),i.concrete=new ze({map:vt.concrete,bumpMap:vt.concreteBump,bumpScale:.5,roughness:.92,side:$t,color:14210768}),i.deck=new ze({map:vt.concrete,roughness:.95,color:9079172,side:$t}),i.tunnel=new ze({map:vt.panel,roughness:.55,color:14999764,side:$t,envMapIntensity:.4}),i.tunnelTop=new ze({color:4872764,roughness:1,side:$t}),i.panel=new ze({map:vt.panel,roughness:.6,metalness:.3,side:$t}),i.glass=new ze({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.22,side:$t,depthWrite:!1}),i.steel=new ze({color:10199462,roughness:.45,metalness:.65}),i.darkSteel=new ze({color:4869972,roughness:.5,metalness:.6}),i.white=new ze({color:15330284,roughness:.5,metalness:.2}),i.lampHead=new Xt({color:16777215}),i.pool=new Xt({map:vt.pool,transparent:!0,blending:Ts,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),i.blob=new Xt({map:vt.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i.reflector=new Xt({color:16756768}),i.cableLight=new Xt({color:16777215}),i.aviation=new Xt({color:16719888})}function mv(i){let{n:e,P:t,W:n,SHL:s,SHR:r,LW:o,LN:a,TUN:l,ZN:c}=V,h=tt.mats,u=V.PADL,f=V.DROP,d=260,g=x=>f[x]>.05,_=x=>t[x*3+1],m=x=>-Xe(1.9,_(x)+.4,hs(9.5,5.5,_(x))),p=x=>(c[x]===0||c[x]===3)&&!l[x]&&u[x]<.3&&Math.sin(x*V.step/230+1.3)+Math.sin(x*V.step/97)*.5>.2,v=x=>!l[x]&&!p(x);for(let x=0;x*d<e;x++){let y=x*d,E=Math.min(e,y+d),b=new Gt,T=new Gt,A=new Gt,M=new Gt,S=new Gt,I=new Gt,k=new Gt,N=new Gt,z=new Gt,Z=new Gt;en(b,y,E,W=>[[-n[W]/2-.25,0],[n[W]/2+.25,0]],1/16,1/16);for(let[W,U]of Fs(y,E,B=>u[B]>.01))en(b,W,U,B=>[[-n[B]/2-u[B]-.25,-f[B]],[-n[B]/2-.2,-f[B]]],1/16,1/16);for(let W=0;W<b.uv.length;W+=2)b.uv[W]=W/2%2===0?0:1;for(let[W,U]of Fs(y,E,B=>!l[B]))en(T,W,U,B=>{let J=-n[B]/2-u[B],ue=-f[B];return[[J+.02,ue],[J-.1,ue+.12],[J-.16,ue+.3],[J-.24,ue+1.05]]},.5,1/8,!0),en(T,W,U,B=>{let J=-n[B]/2-u[B],ue=-f[B];return[[J-.24,ue+1.05],[J-.58,ue+1.05]]},.5,1/8,!0),en(T,W,U,B=>{let J=n[B]/2;return[[J-.02,0],[J+.1,.12],[J+.16,.3],[J+.24,1.05]]},.5,1/8,!0),en(T,W,U,B=>{let J=n[B]/2;return[[J+.24,1.05],[J+.58,1.05]]},.5,1/8,!0),en(T,W,U,B=>[[-n[B]/2-u[B]-.58,1.05-f[B]],[-n[B]/2-u[B]-.58,g(B)?-_(B)-.4:m(B)]],.5,1/8,!0),en(T,W,U,B=>[[n[B]/2+.58,1.05],[n[B]/2+.58,m(B)]],.5,1/8,!0);for(let[W,U]of Fs(y,E,g))en(T,W,U,B=>{let J=-n[B]/2;return[[J+.02,0],[J-.1,.12],[J-.16,.3],[J-.24,1.05]]},.5,1/8,!0),en(T,W,U,B=>{let J=-n[B]/2;return[[J-.24,1.05],[J-.58,1.05]]},.5,1/8,!0),en(T,W,U,B=>{let J=-n[B]/2;return[[J-.58,1.05],[J-.58,-_(B)-.4]]},.5,1/8,!0);for(let[W,U]of Fs(y,E,B=>_(B)>5))en(A,W,U,B=>{let J=g(B)?-n[B]/2:-n[B]/2-u[B];return[[J-.58,-1.9],[J+.6,-2.4],[n[B]/2-.6,-2.4],[n[B]/2+.58,-1.9]]},.25,1/10);for(let[W,U]of Fs(y,E,B=>l[B]))en(M,W,U,B=>{let J=-n[B]/2;return[[J+.02,0],[J-.25,.9],[J-.6,1.2],[J-.6,5.4],[J+.2,6.5]]},.5,1/4),en(M,W,U,B=>{let J=n[B]/2;return[[J-.02,0],[J+.25,.9],[J+.6,1.2],[J+.6,5.4],[J-.2,6.5]]},.5,1/4),en(M,W,U,B=>[[-n[B]/2+.2,6.5],[n[B]/2-.2,6.5]],.5,1/4),en(S,W,U,B=>[[-n[B]/2-1.6,7.6],[n[B]/2+1.6,7.6]]),en(T,W,U,B=>[[-n[B]/2-1.6,7.6],[-n[B]/2-1.6,-_(B)-.4]],.5,1/8,!0),en(T,W,U,B=>[[n[B]/2+1.6,7.6],[n[B]/2+1.6,-_(B)-.4]],.5,1/8,!0);for(let[W,U]of Fs(y,E,p))for(let B of[-1,1])en(I,W,U,J=>[[B*(n[J]/2+.45),1.05],[B*(n[J]/2+.45),2.7]],.6,1/4),en(k,W,U,J=>[[B*(n[J]/2+.45),2.7],[B*(n[J]/2+.45+.4),4.2]]);for(let[W,U]of Fs(y,E,v))for(let B of[-1,1])for(let J of[1.35,1.7])en(Z,W,U,ue=>{let Te=n[ue]/2+(B<0?u[ue]:0),Ge=J-(B<0?f[ue]:0);return[[B*(Te+.3),Ge],[B*(Te+.3),Ge+.09],[B*(Te+.36),Ge+.09]]});ju(N,y,E,W=>-n[W]/2+s[W]-.1,.18),ju(N,y,E,W=>n[W]/2-r[W]+.1,.18);for(let W=1;W<3;W++)ju(N,y,E,U=>a[U]>W?-n[U]/2+s[U]+o[U]*W:null,.15,U=>U%20<8);let G=(W,U,B=!0,J=!0)=>{let ue=W.build();if(!ue)return;let Te=new $e(ue,U);Te.castShadow=B,Te.receiveShadow=J,i.add(Te)};G(b,h.road,!1),G(T,h.concrete),G(A,h.deck),G(M,h.tunnel),G(S,h.tunnelTop),G(I,h.panel),G(k,h.glass,!1,!1),G(N,h.line,!1),G(Z,h.steel),G(z,h.lineY,!1)}for(let x=0;x<e;x++){let y=l[x],E=l[(x+1)%e];if(y!==E){let b=y?x:(x+1)%e,T=n[b],A=new Rr;A.moveTo(-T/2-2.2,-.3),A.lineTo(T/2+2.2,-.3),A.lineTo(T/2+2.2,8.6),A.lineTo(-T/2-2.2,8.6),A.closePath();let M=new ts;M.moveTo(-T/2-.6,0),M.lineTo(-T/2-.6,5.4),M.lineTo(-T/2+.2,6.5),M.lineTo(T/2-.2,6.5),M.lineTo(T/2+.6,5.4),M.lineTo(T/2+.6,0),M.closePath(),A.holes.push(M);let S=new Ro(A,{depth:.8,bevelEnabled:!1}),I=new $e(S,h.concrete);I.castShadow=I.receiveShadow=!0;let k=ye(t[b*3],t[b*3+1],t[b*3+2]),N=Math.atan2(V.T[b*3],V.T[b*3+2]);I.position.copy(k),I.rotation.y=N,I.scale.x=-1,y||I.position.addScaledVector(ye(V.T[b*3],0,V.T[b*3+2]),-.8),i.add(I)}}}function Dt(i,e,t,n=!0,s=!0){if(!t.length)return null;let r=new Ps(i,e,t.length),o=new Lt;return t.forEach((a,l)=>{o.position.copy(a.p),o.rotation.set(a.rx||0,a.ry||0,a.rz||0),o.scale.copy(a.s||ye(1,1,1)),o.updateMatrix(),r.setMatrixAt(l,o.matrix),a.c&&r.setColorAt(l,a.c)}),r.castShadow=n,r.receiveShadow=s,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r}var Rp=[new Ee(4.2,2.3,.9),new Ee(3.4,3.6,4)];function gv(i){let{n:e,P:t,W:n,T:s,TUN:r,ZN:o,step:a}=V,l=tt.mats,c=V.PADL,h=N=>Math.atan2(s[N*3],s[N*3+2]),u=(N,z,Z=0)=>ye(t[N*3]+V.R[N*3]*z,t[N*3+1]+Z,t[N*3+2]+V.R[N*3+2]*z),f={0:null,1:null};for(let N of[0,1]){let z=N?11:8.5,Z=new xn(.08,.13,z,8);Z.translate(0,z/2,0);let G=new xn(.06,.06,2.2,6);G.rotateZ(Math.PI/2),G.translate(1,z,0),f[N]=Tl([Z,G])}let d={0:[],1:[]},g=[],_=[],m=[],p=38,v=1;for(let N=10;N<V.L-5;N+=p){let z=V.idxOf(N);if(r[z])continue;let Z=Hr[o[z]].lamp;v=-v;for(let G of Z?[v,-v]:[v]){let W=Z?V.idxOf(N+(G===v?0:p/2)):z;if(r[W])continue;let U=Z?11:8.5,B=n[W]+(G<0?2*c[W]:0),J=G<0?V.DROP[W]:0,ue=u(W,G*(B/2+.4),1.05-J),Te=h(W);d[Z].push({p:ue,ry:Te+(G>0?Math.PI/2:-Math.PI/2)});let Ge=u(W,G*(B/2+.4-2),1.05+U-.1-J);g.push({p:Ge,ry:Te,c:Rp[Z]});let L=u(W,G*(B/2-2.8),.03-J);_.push({p:L,rx:-Math.PI/2,s:ye(16,16,1),c:new Ee().copy(Rp[Z]).multiplyScalar(.12)}),tt.lamps.push({s:W*a,p:Ge,col:Z?new Ee(14673919):new Ee(16757866),z:Z})}}let x=[];for(let N=0;N<V.L;N+=6){let z=V.idxOf(N);if(r[z])for(let Z of[-1,1]){let G=u(z,Z*(n[z]/2+.1),6.2);x.push({p:G,ry:h(z),rz:Z*.6,c:new Ee(5,2.6,.8)}),Math.round(N/6)%2===0&&(_.push({p:u(z,Z*(n[z]/2-2),.03),rx:-Math.PI/2,s:ye(9,9,1),c:new Ee(.5,.26,.08)}),tt.lamps.push({s:z*a,p:G,col:new Ee(16752704),z:2,tunnel:!0}))}}for(let N of[0,1]){let z=Dt(f[N],l.steel,d[N]);z&&i.add(z)}let y=new Ne(.45,.14,.9),E=Dt(y,l.lampHead,g,!1,!1);i.add(E);let b=Dt(new Ne(.18,.12,1.6),l.lampHead,x,!1,!1);b&&i.add(b),tt.poolMesh=Dt(new Ut(1,1),l.pool,_,!1,!1),i.add(tt.poolMesh),tt.poolMesh.renderOrder=2;let T=[];for(let N=0;N<V.L;N+=10){let z=V.idxOf(N);if(!r[z])for(let Z of[-1,1])T.push({p:u(z,Z*(n[z]/2+(Z<0?c[z]:0)+.3),1.12-(Z<0?V.DROP[z]:0)),ry:h(z)})}i.add(Dt(new Ne(.06,.06,.03),l.reflector,T,!1,!1));let A=[],M=[];for(let N=0;N<V.L;N+=30){let z=V.idxOf(N),Z=t[z*3+1];if(Z<7.5||V.BRG[z])continue;let G=h(z),W=Z-2.4+1,U=V.DROP[z]>.05?0:c[z],B=n[z]+U,J=-U/2,ue=B>11;for(let Te of ue?[J-B*.3,J+B*.3]:[J])A.push({p:u(z,Te,-Z-1),ry:G,s:ye(ue?1.8:2.4,W,ue?1.8:2.4)});M.push({p:u(z,J,-3.1),ry:G,s:ye(B+.8,1.3,2.2)})}let S=new Ne(1,1,1),I=S.clone().translate(0,.5,0);i.add(Dt(I,l.concrete,A)),i.add(Dt(S,l.concrete,M));let k=[];for(let N=0;N<V.L;N+=4){let z=V.idxOf(N);if(r[z])continue;let Z=(o[z]===0||o[z]===3)&&c[z]<.3&&Math.sin(z*a/230+1.3)+Math.sin(z*a/97)*.5>.2;if(!(!Z&&Math.round(N/4)%2))for(let G of[-1,1])k.push({p:u(z,G*(n[z]/2+(G<0?c[z]:0)+(Z?.5:.33)),1.05-(G<0?V.DROP[z]:0)),ry:h(z),s:ye(.12,Z?3.2:.75,.12)})}i.add(Dt(I,l.darkSteel,k)),xv(i),_v(i),Pv(i)}function xv(i){let{n:e,P:t,W:n,BRG:s,step:r}=V,o=tt.mats,a=-1,l=-1;for(let A=0;A<e;A++)s[A]&&(a<0&&(a=A),l=A);if(a<0)return;let c=a*r,h=l*r,u=h-c,f=c+u*.22,d=c+u*.78,g=n[a]/2+3.2,_=A=>V.at(A,0).y,m=72,p=[],v=[];for(let A of[f,d]){let M=V.idxOf(A),S=Math.atan2(V.T[M*3],V.T[M*3+2]),I=t[M*3+1];for(let k of[-1,1]){let N=V.at(A,k*g);N.y=-1,p.push({p:N,ry:S,s:ye(3.2,I+m+1,3.6)})}for(let k of[-6,30,62,m-2]){let N=V.at(A,0);N.y=I+k,v.push({p:N,ry:S,s:ye(g*2,k<0?4:3,2.6)})}}let x=new Ne(1,1,1).translate(0,.5,0),y=new Ne(1,1,1);i.add(Dt(x,o.white,p)),i.add(Dt(y,o.white,v));let E=A=>{if(A<f){let S=(A-(c-30))/(f-(c-30));return Xe(2,m,S*S)}if(A>d){let S=(h+30-A)/(h+30-d);return Xe(2,m,S*S)}let M=(A-f)/(d-f);return m-62*4*M*(1-M)},b=[],T=[];for(let A of[-1,1]){let M=[];for(let k=c-30;k<=h+30;k+=6){let N=V.at(k,A*g);N.y=_(k)+E(k),M.push(N),b.push({p:N.clone().add(ye(0,.7,0))})}let S=new sl(new Ar(M),300,.55,8),I=new $e(S,o.white);I.castShadow=!0,i.add(I);for(let k=c+6;k<h-6;k+=12){let N=V.at(k,A*g),z=_(k),Z=E(k);N.y=z,T.push({p:N,s:ye(.12,Z,.12)})}}i.add(Dt(x,o.steel,T)),tt.cableLights=Dt(new Ls(.35,6,4),o.cableLight,b,!1,!1),i.add(tt.cableLights),tt.extraAviation=[];for(let A of[f,d])for(let M of[-1,1]){let S=V.at(A,M*g);S.y=_(A)+m+1.5,tt.extraAviation.push({p:S})}}function _v(i){let{P:e,W:t,T:n,n:s,step:r}=V,o=tt.mats,a=(g,_,m=220)=>{let[p,v]=V.nearestIdx(g,_,4);return p<0||v>80?null:p*r-m},l=(g,_="#1f5fbf")=>({shield:g,x:110,y:150,color:_}),c=[{s:a(8,-1674),lines:[l("C1"),{t:"\u9280\u5EA7",x:220,y:120,size:96},{t:"GINZA",x:222,y:210,size:46,wt:600},{t:"\u4EAC\u6A4B",x:560,y:120,size:96},{t:"KYOBASHI",x:562,y:210,size:46,wt:600},{arrow:1,x:930,y:170},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA \u5185\u56DE\u308A",x:220,y:300,size:54,wt:700}]},{s:a(1379,-4307),lines:[l("6"),{t:"\u5411\u5CF6",x:220,y:120,size:96},{t:"\u7BB1\u5D0E",x:500,y:120,size:96},{t:"MUKOJIMA / HAKOZAKI",x:222,y:210,size:40,wt:600},{t:"\u6C5F\u6238\u6A4BJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(103,-5675),lines:[l("5"),{t:"\u6C60\u888B",x:220,y:120,size:96},{t:"IKEBUKURO",x:222,y:210,size:46,wt:600},{t:"\u7AF9\u6A4BJCT",x:560,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1412,-4584),lines:[l("4"),{t:"\u65B0\u5BBF",x:220,y:120,size:96},{t:"SHINJUKU",x:222,y:210,size:46,wt:600},{t:"\u4E09\u5B85\u5742JCT",x:520,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1951,-2607),lines:[l("3"),{t:"\u6E0B\u8C37",x:220,y:120,size:96},{t:"SHIBUYA",x:222,y:210,size:46,wt:600},{t:"\u971E\u304C\u95A2",x:520,y:120,size:90},{t:"\u8C37\u753AJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-233,-801),lines:[l("1"),{t:"\u7FBD\u7530",x:220,y:120,size:100},{t:"HANEDA",x:222,y:210,size:46,wt:600},{t:"\u6A2A\u6D5C",x:560,y:120,size:96},{t:"1\u53F7\u7FBD\u7530\u7DDA \u4E0B\u308A",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1062,4140),lines:[l("B"),{t:"\u6E7E\u5CB8\u7DDA",x:220,y:120,size:96},{t:"\u6709\u660E",x:600,y:120,size:96},{t:"WANGAN / ARIAKE",x:222,y:210,size:44,wt:600},{t:"\u662D\u548C\u5CF6JCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-430,3796),lines:[l("B"),{t:"\u6709\u660E",x:220,y:120,size:96},{t:"\u845B\u897F",x:520,y:120,size:96},{t:"ARIAKE / KASAI",x:222,y:210,size:44,wt:600},{t:"\u6771\u4EAC\u6E2F\u30C8\u30F3\u30CD\u30EB",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(1966,1122),lines:[l("11"),{t:"\u829D\u6D66",x:220,y:120,size:96},{t:"\u90FD\u5FC3",x:520,y:120,size:96},{t:"SHIBAURA / TOSHIN",x:222,y:210,size:40,wt:600},{t:"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]}].filter(g=>g.s!=null);for(let g=0;g<V.n;g++){if(!V.TUN[g]||V.TUN[(g-1+V.n)%V.n])continue;let _=0;for(;_<2e3&&V.TUN[(g+_)%V.n];)_++;_*r>300&&c.push({s:g*r-160,lines:[{t:"\u3053\u306E\u5148 \u30C8\u30F3\u30CD\u30EB",x:512,y:130,size:92,align:"center"},{t:"\u70B9\u706F\u305B\u3088",x:512,y:260,size:80,align:"center",c:"#ffe14a"}],bg:"#121212"})}let h=new Ne(.35,1,.35).translate(0,.5,0),u=new Ne(1,.5,.5);for(let g of c){let _=V.idxOf(g.s),m=t[_],p=Math.atan2(n[_*3],n[_*3+2]),v=new Ct;v.position.set(e[_*3],e[_*3+1],e[_*3+2]),v.rotation.y=p;for(let A of[-1,1]){let M=new $e(h,o.steel);M.scale.y=8.4,M.position.set(-A*(m/2+.9),1.05,0),M.castShadow=!0,v.add(M)}let x=new $e(u,o.steel);x.scale.x=m+2.2,x.position.set(0,8.9,0),x.castShadow=!0,v.add(x);let y=Math.min(m-1,9.5),E=y*.375,b=new $e(new Ut(y,E),new ze({map:uv(g.lines,{bg:g.bg}),roughness:.5,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));b.material.userData.sign=!0,tt.signMats=tt.signMats||[],tt.signMats.push(b.material),b.position.set(0,8.9-E/2+.6,-.3),b.rotation.y=Math.PI,b.castShadow=!0;let T=new $e(new Ut(y,E),o.darkSteel);T.position.copy(b.position),T.position.z+=.05,v.add(b,T),i.add(v)}let f={};for(let g=260;g<V.L;g+=700){let _=V.idxOf(g);if(V.TUN[_])continue;let m=Hr[V.ZN[_]].limit;f[m]||(f[m]=new ze({map:fv(m),transparent:!0,alphaTest:.5,roughness:.5}));let p=Math.atan2(n[_*3],n[_*3+2]),v=new Ct;v.position.set(e[_*3]+V.R[_*3]*(-d(_)-.4),e[_*3+1]+1.05,e[_*3+2]+V.R[_*3+2]*(-d(_)-.4)),v.rotation.y=p;let x=new $e(h,o.steel);x.scale.set(.3,3.2,.3),v.add(x);let y=new $e(new nl(.6,24),f[m]);y.position.set(0,3.6,-.06),y.rotation.y=Math.PI,v.add(y),i.add(v)}function d(g){return t[g]/2+V.PADL[g]}}var kl=(i,e)=>e>1200||i>600&&e>-1800?"port":"city";function yv(i){let e=tt.mats,t=Wn;e.city=new ze({map:vt.city,roughness:.95,emissiveMap:vt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new ze({map:vt.port,roughness:.95,color:12303291});let n={city:new Gt,port:new Gt},s=new Gt,r=(d,g,_,m,p)=>{let v=n[d],x=v.vc,y=d==="city"?160:64;for(let[E,b]of[[g,_],[m,_],[m,p],[g,p]])v.p.push(E,0,b),v.uv.push(E/y,-b/y);v.vc+=4,v.ix.push(x,x+2,x+1,x,x+3,x+2)},o=(d,g,_,m)=>{let p=s.vc;for(let[v,x,y]of[[d,0,g],[_,0,m],[_,-3,m],[d,-3,g]])s.p.push(v,x,y),s.uv.push(0,0);s.vc+=4,s.ix.push(p,p+1,p+2,p,p+2,p+3)},a=t.cell,l=t.x0+t.nx*a,c=t.z0+t.nz*a;for(let d=0;d<t.nz;d++){let g=0;for(;g<t.nx;){let _=Fo[d*t.nx+g],m=g;for(;m<t.nx&&Fo[d*t.nx+m]===_;)m++;if(!_){let p=g;for(let v=g;v<=m;v++){let x=v<m?kl(t.x0+(v+.5)*a,t.z0+(d+.5)*a):null,y=kl(t.x0+(p+.5)*a,t.z0+(d+.5)*a);(v===m||x!==y)&&(r(y,t.x0+p*a,t.z0+d*a,t.x0+v*a,t.z0+(d+1)*a),p=v)}for(let v=g;v<m;v++){let x=t.x0+v*a,y=t.z0+d*a;d>0&&Fo[(d-1)*t.nx+v]&&o(x,y,x+a,y),d<t.nz-1&&Fo[(d+1)*t.nx+v]&&o(x+a,y+a,x,y+a)}g>0&&o(t.x0+g*a,t.z0+(d+1)*a,t.x0+g*a,t.z0+d*a),m<t.nx&&o(t.x0+m*a,t.z0+d*a,t.x0+m*a,t.z0+(d+1)*a)}g=m}}r("city",t.x0-2e4,t.z0-2e4,t.x0,c+2e4),r("city",t.x0,t.z0-2e4,l+2e4,t.z0),r("city",l,t.z0,l+2e4,-2e3);for(let d of[e.city,e.port])Object.assign(d,{stencilWrite:!0,stencilRef:1,stencilFunc:pu,stencilFail:zn,stencilZFail:zn,stencilZPass:zn});{let d=V.n,g=V.P,_=V.R,m=V.W,p=new Uint8Array(d);for(let T=0;T<d;T++)if(g[T*3+1]<.8&&!V.TUN[T])for(let A=-3;A<=3;A++)p[(T+A+d)%d]=1;let v=new Gt,x=new Gt,y=(T,A)=>{let M=A<0?m[T]/2+V.PADL[T]+1.3:m[T]/2+1.3;return[g[T*3]+_[T*3]*M*A,g[T*3+2]+_[T*3+2]*M*A]};for(let T=0;T<d;T++){let A=(T+1)%d;if(!p[T]||!p[A])continue;let[M,S]=y(T,-1),[I,k]=y(T,1),[N,z]=y(A,-1),[Z,G]=y(A,1),W=v.vc;v.p.push(M,.04,S,I,.04,k,Z,.04,G,N,.04,z);for(let Te=0;Te<4;Te++)v.uv.push(0,0);v.vc+=4,v.ix.push(W,W+1,W+2,W,W+2,W+3);let U=Math.min(g[T*3+1],0)-.6,B=Math.min(g[A*3+1],0)-.6,J=T*V.step/6,ue=A*V.step/6;for(let[Te,Ge,L,q]of[[M,S,N,z],[I,k,Z,G]])U>-.2&&B>-.2||(W=x.vc,x.p.push(Te,0,Ge,L,0,q,L,B,q,Te,U,Ge),x.uv.push(J,0,ue,0,ue,-B/6,J,-U/6),x.vc+=4,x.ix.push(W,W+1,W+2,W,W+2,W+3))}let E=v.build();if(E){let T=new $e(E,new Xt({colorWrite:!1,depthWrite:!1,depthTest:!1,side:$t,stencilWrite:!0,stencilRef:1,stencilFunc:Ra,stencilZPass:xl,stencilFail:xl,stencilZFail:xl}));T.renderOrder=-100,T.frustumCulled=!1,i.add(T)}let b=x.build();if(b){b.computeVertexNormals();let T=new $e(b,e.deck);T.receiveShadow=!0,i.add(T)}}for(let d of["city","port"]){let g=n[d].build();if(g){let _=new $e(g,d==="city"?e.city:e.port);_.receiveShadow=!0,i.add(_)}}let h=s.build();h&&i.add(new $e(h,e.deck)),vt.waterN.repeat.set(260,260),e.water=new ze({color:529952,roughness:.14,metalness:0,normalMap:vt.waterN,normalScale:new ge(.18,.18),envMapIntensity:1}),Object.assign(e.water,{stencilWrite:!0,stencilRef:1,stencilFunc:pu,stencilFail:zn,stencilZFail:zn,stencilZPass:zn});let u=new Ut(4e4,4e4);u.rotateX(-Math.PI/2);let f=new $e(u,e.water);f.position.y=-.6,f.receiveShadow=!0,i.add(f),tt.water=f}function Cp(i){let e=tt.uniforms,t=new ze(Object.assign({roughness:.75,metalness:.05,color:16777215},i));return t.onBeforeCompile=n=>{n.uniforms.uLit=e.uLit,n.uniforms.uWin=e.uWin,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += wc * litA * uWin * (0.55 + hh*0.9);`)},t}function vv(i){let e=iv.density,t=new Set;for(let m=0;m<V.n;m+=8){let p=Math.floor(V.P[m*3]/100),v=Math.floor(V.P[m*3+2]/100);for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)x*x+y*y<=36&&t.add(p+x+","+(v+y))}let n=600,s=new Map,r=(m,p,v,x,y,E,b,T=0)=>{let A=m+Math.floor(p/n)+","+Math.floor(v/n),M=s.get(A);M||s.set(A,M={kind:m,list:[]}),M.list.push({p:ye(p,0,v),s:ye(x,y,E),c:b,ry:T})},o=[],a=[9210502,10130570,7304828,5595243,11051930,8094601,4871520,11841702,3950160,9345700],l=Wn,c=df==="full"?.62:.85;for(let m=l.x0-600;m<l.x0+l.nx*l.cell;m+=32)for(let p=l.z0-600;p<l.z0+l.nz*l.cell;p+=32){let v=Math.floor(m/32),x=Math.floor(p/32),y=m+16+Fe(-2,2),E=p+16+Fe(-2,2),b=kl(y,E),T=t.has(Math.floor(m/100)+","+Math.floor(p/100));if(b==="city"){if((v%5+5)%5===0||(x%5+5)%5===0||_t()>e*c*(T?.92:.05)||!pi(y,E)||!pi(y+12,E+12)||!pi(y-12,E-12))continue;let A=Fe(17,29),M=Fe(17,29);if(V.roadClear(y,E)<Math.max(A,M)*.72+5)continue;let S=Math.min(Math.hypot(y-500,E+3900)/1400,Math.hypot(y-200,E+2300)/900,Math.hypot(y+900,E-300)/1100),I=26+190*Math.exp(-S),k=Fe(.25,1)*I;_t()<.06&&(k*=1.6),k=Math.max(8,k),r("city",y,E,A,k,M,new Ee(a[Math.floor(_t()*a.length)]).multiplyScalar(Fe(.75,1.1))),k>24&&_t()<.6&&r("city",y+Fe(-4,4),E+Fe(-4,4),Fe(4,9),Fe(2.5,4.5),Fe(4,9),new Ee(7039851),0),k>26&&_t()<.35&&r("city",y,E,A*.66,k+Fe(6,26),M*.66,new Ee(a[Math.floor(_t()*a.length)])),k>95&&o.push(ye(y+A/2-1,k+.6,E+M/2-1),ye(y-A/2+1,k+.6,E-M/2+1))}else{if(v&1||x&1||_t()>.7*Math.max(.55,e)*c*(T?1:.25))continue;let A=Fe(30,56),M=Fe(24,44),S=Fe(8,24);if(!pi(y,E)||!pi(y+A/2,E+M/2)||!pi(y-A/2,E-M/2)||V.roadClear(y,E)<Math.max(A,M)*.72+6)continue;r("port",y,E,A,S,M,new Ee([12172479,10465469,13222836,8885923,13817044][Math.floor(_t()*5)]))}}let h=Cp({roughness:.7}),u=Cp({roughness:.85});tt.mats.city_b=h;let f=new Ne(1,1,1).translate(0,.5,0);for(let m of s.values()){let p=Dt(f,m.kind==="city"?h:u,m.list);i.add(p)}let d=[];for(let m=0;m<400&&d.length<50*Math.max(.5,e);m++){let p=Fe(-1500,3e3),v=Fe(1500,9e3),x=Fe(9,18);kl(p,v)!=="port"||!pi(p,v)||!pi(p+x,v+x)||!pi(p-x,v-x)||V.roadClear(p,v)<30||d.push({p:ye(p,0,v),s:ye(x,Fe(10,20),x),c:new Ee(14211282)})}i.add(Dt(new xn(1,1,1,24).translate(0,.5,0),new ze({color:16777215,roughness:.6,metalness:.3}),d));let g=[];for(let m=2600;m<7e3;m+=240)!pi(450,m)||V.roadClear(450,m)<60||g.push({p:ye(450,0,m),s:ye(4,48,4)},{p:ye(450,0,m+30),s:ye(4,48,4)},{p:ye(480,46,m+15),s:ye(90,4,36)});i.add(Dt(new Ne(1,1,1).translate(0,.5,0),new ze({color:12595242,roughness:.6}),g));let _=o.map(m=>({p:m})).concat(tt.extraAviation||[]);tt.blink=Dt(new Ls(.6,6,4),tt.mats.aviation,_,!1,!1),tt.blink&&i.add(tt.blink)}var tn={};function Mv(){let i=new Jt({side:Sn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ee},uHor:{value:new Ee},uBot:{value:new Ee},uSunDir:{value:ye(0,1,0)},uSunCol:{value:new Ee},uSunSize:{value:4e-4},uStars:{value:0},uGlow:{value:0},uGlowCol:{value:new Ee(1,.55,.25)},uMoon:{value:0},uClouds:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop,uHor,uBot,uSunDir,uSunCol,uGlowCol; uniform float uSunSize,uStars,uGlow,uMoon,uClouds,uTime; varying vec3 vDir;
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
      }`});tn.mat=i,tn.mesh=new $e(new Ls(1,48,24),i),tn.mesh.frustumCulled=!1,tn.mesh.renderOrder=-10,Kt.add(tn.mesh),tn.envScene=new yo;let e=new $e(new Ls(100,32,16),i);tn.envScene.add(e),tn.envLights=new Ct,tn.envScene.add(tn.envLights);let t=new Xt({color:new Ee(3,1.8,.9)});for(let s=0;s<40;s++){let r=_t()*Math.PI*2,o=new $e(new Ne(Fe(3,10),Fe(1,6),1),t);o.position.set(Math.cos(r)*60,Fe(-1,6),Math.sin(r)*60),o.lookAt(0,o.position.y,0),tn.envLights.add(o)}let n=new Xt({color:new Ee(6,4,2.4)});for(let s=0;s<6;s++){let r=new $e(new Ne(2,.5,6),n);r.position.set(Fe(-20,20),30,Fe(-30,30)),tn.envLights.add(r)}tn.pmrem=new br(nn)}var Sv={isl0:.6,isl1:2.2,aisle1:9.2,stall1:14.7,walk1:18,bld0:18.3,bld1:25.6};function Pp(i){let[e,t]=Ot(512,256);return t.fillStyle="#0f6b3c",t.fillRect(0,0,512,256),t.strokeStyle="#fff",t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle="#1f5fbf",t.fillRect(28,40,150,150),t.fillStyle="#fff",t.font='900 130px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",103,120),t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="left",t.fillText(i.replace("PA",""),200,100),t.font='800 54px "Chakra Petch",sans-serif',t.fillText("PA",200,180),Ft(e,!1)}function bv(i){let[e,t]=Ot(256,768);t.fillStyle="#0f6b3c",t.fillRect(0,0,256,768),t.fillStyle="#1f5fbf",t.fillRect(28,28,200,200),t.fillStyle="#fff",t.font='900 170px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",128,136),t.font='900 92px "Hiragino Sans","Noto Sans JP",sans-serif';let n=i.replace("PA","");return[...n].forEach((s,r)=>t.fillText(s,128,320+r*104)),t.font='800 70px "Chakra Petch",sans-serif',t.fillText("PA",128,330+n.length*104),Ft(e,!1)}function wv(){let[i,e]=Ot(2048,256);e.fillStyle="#d9d5cb",e.fillRect(0,0,2048,256);let t=(r,o,a)=>{if(a==="glass"){let l=e.createLinearGradient(0,40,0,250);l.addColorStop(0,"#5d7484"),l.addColorStop(1,"#2b3a44"),e.fillStyle=l,e.fillRect(r,40,o,210),e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(r+o*.1,40),e.lineTo(r+o*.35,40),e.lineTo(r+o*.05,250),e.lineTo(r,250),e.fill(),e.fillStyle="#8c8f91";for(let c=0;c<=4;c++)e.fillRect(r+c*o/4-3,40,6,210);e.fillRect(r,140,o,5)}a==="door"&&(e.fillStyle="#20282e",e.fillRect(r,60,o,190),e.fillStyle="#8c8f91",e.fillRect(r+o/2-3,60,6,190),e.fillRect(r,56,o,6),e.fillStyle="#c9d6dd",e.fillRect(r+o/2-22,150,8,26),e.fillRect(r+o/2+14,150,8,26)),a==="wc"&&(e.fillStyle="#b9b3a6",e.fillRect(r,40,o,210),e.fillStyle="#2d343a",e.fillRect(r+o*.3,90,o*.4,160))},n=30;for(let[r,o]of[[260,"glass"],[120,"door"],[300,"glass"],[260,"glass"],[120,"door"],[220,"glass"],[150,"wc"],[150,"wc"],[210,"glass"],[120,"door"],[220,"glass"]])t(n,r,o),n+=r+8;let s=(r,o)=>{e.fillStyle=o,e.fillRect(r-28,6,56,30),e.fillStyle="#fff",e.beginPath(),e.arc(r,13,4,0,7),e.fill(),e.fillRect(r-4,18,8,15)};return s(1310+7*8+75,"#1f5fbf"),s(1460+8*8+75,"#c9302c"),Ft(i,!1)}function Ev(i){let[e,t]=Ot(2048,128);return t.fillStyle="#f4f2ec",t.fillRect(0,0,2048,128),t.fillStyle="#0f6b3c",t.fillRect(0,0,2048,14),t.fillRect(0,114,2048,14),t.fillStyle="#173a2a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillText("\u58F2\u5E97",330,66),t.fillText("\u30B9\u30CA\u30C3\u30AF\u30B3\u30FC\u30CA\u30FC",900,66),t.fillText("\u30C8\u30A4\u30EC",1430,66),t.fillText(i,1820,66),Ft(e,!1)}function Tv(){let[i,e]=Ot(512,256);return e.fillStyle="#0b0d10",e.fillRect(0,0,512,256),e.fillStyle="#1b5e9e",e.fillRect(0,0,512,46),e.fillStyle="#fff",e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textBaseline="middle",e.fillText("\u30CF\u30A4\u30A6\u30A7\u30A4\u60C5\u5831",16,24),e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',[["C1 \u5185\u56DE\u308A","\u9806\u8ABF","#5fe07a"],["1\u53F7\u7FBD\u7530\u7DDA","\u9806\u8ABF","#5fe07a"],["B \u6E7E\u5CB8\u7DDA","\u6DF7\u96D1 3km","#ffb347"],["11\u53F7\u53F0\u5834\u7DDA","\u9806\u8ABF","#5fe07a"]].forEach((n,s)=>{e.fillStyle="#ffd27a",e.fillText(n[0],18,82+s*46),e.fillStyle=n[2],e.fillText(n[1],300,82+s*46)}),Ft(i,!1)}function Pl(i){let e=i.length,[t,n]=Ot(256,256*e);return n.clearRect(0,0,256,256*e),n.fillStyle="#fff",n.font='900 220px "Hiragino Sans","Noto Sans JP",sans-serif',n.textAlign="center",n.textBaseline="middle",[...i].forEach((s,r)=>n.fillText(s,128,256*(e-r)-128)),Ft(t,!1)}function Av(){let[i,e]=Ot(128,512);return e.clearRect(0,0,128,512),e.fillStyle="#fff",e.beginPath(),e.moveTo(64,0),e.lineTo(124,150),e.lineTo(84,150),e.lineTo(84,512),e.lineTo(44,512),e.lineTo(44,150),e.lineTo(4,150),e.closePath(),e.fill(),Ft(i,!1)}function Rv(){let[i,e]=Ot(256,256);e.fillStyle="#b7b2a8",e.fillRect(0,0,256,256);for(let t=0;t<8;t++)for(let n=0;n<4;n++){let s=170+Math.floor(_t()*30);e.fillStyle=`rgb(${s},${s-4},${s-10})`,e.fillRect(n*64+(t&1)*32+1,t*32+1,62,30)}return Ft(i)}function Cv(){let[i,e]=Ot(256,256);e.fillStyle="#2f4a25",e.fillRect(0,0,256,256);for(let t=0;t<2600;t++){let n=.23+_t()*.09,s=.1+_t()*.17;e.fillStyle=`hsl(${n*360},38%,${s*100}%)`,e.beginPath(),e.arc(_t()*256,_t()*256,1+_t()*3,0,7),e.fill()}return Ft(i)}function Pv(i){let e=tt.mats,{W:t,PADL:n}=V,s=Sv,r=O=>{let Y=V.idxOf(O);return Math.atan2(V.T[Y*3],V.T[Y*3+2])},o=O=>-t[V.idxOf(O)]/2,a=(O,Y,se=0)=>{let Q=V.at(O,Y),_e=V.idxOf(O);return Q.y+=se-(Y<o(O)-.3?V.DROP[_e]:0),Q},l=(O,Y)=>o(O)-Y,c=(O,Y)=>Math.atan2(Y.x-O.x,Y.z-O.z),h=new Gt,u=new Gt,f=new Gt,d=new Gt,g=new Gt,_=new Gt,m=new Gt,p=new Gt,v=new Gt,x={},y=[],E=[],b=[],T=[],A=[],M=[],S=[],I=[],k=[],N=[],z=[],Z=["sedan","kei","van","taxi","sedan","kei","sedan"],G=(O,Y,se,Q,_e,fe,P=.018)=>{let w=a(Y,se,P),H=a(Q,_e,P),ne=H.x-w.x,ce=H.z-w.z,re=Math.hypot(ne,ce)||1;ne/=re,ce/=re;let Pe=-ce*fe/2,be=ne*fe/2,Me=O.vc;O.p.push(w.x+Pe,w.y,w.z+be,H.x+Pe,H.y,H.z+be,H.x-Pe,H.y,H.z-be,w.x-Pe,w.y,w.z-be),O.uv.push(0,0,re,0,re,1,0,1),O.vc+=4,O.ix.push(Me,Me+1,Me+2,Me,Me+2,Me+3)},W=(O,Y,se,Q,_e,fe,P,w=1)=>{for(let H=se;H<Q-.01;H+=2){let ne=Math.min(H+2,Q),ce=a(H,l(H,_e),P),re=a(H,l(H,fe),P),Pe=a(ne,l(ne,_e),P),be=a(ne,l(ne,fe),P),Me=O.vc;O.p.push(ce.x,ce.y,ce.z,Pe.x,Pe.y,Pe.z,be.x,be.y,be.z,re.x,re.y,re.z),O.uv.push(H/w,_e/w,ne/w,_e/w,ne/w,fe/w,H/w,fe/w),O.vc+=4,O.ix.push(Me,Me+1,Me+2,Me,Me+2,Me+3);for(let[it,xe]of[[ce,Pe],[be,re]])Me=Y.vc,Y.p.push(it.x,it.y,it.z,xe.x,xe.y,xe.z,xe.x,xe.y-P-.05,xe.z,it.x,it.y-P-.05,it.z),Y.uv.push(0,0,1,0,1,.1,0,.1),Y.vc+=4,Y.ix.push(Me,Me+1,Me+2,Me,Me+2,Me+3)}},U=[],B=(O,Y,se,Q,_e,fe=0)=>U.push({texture:O,s:Y,off:se,w:Q,l:_e,rot:fe}),J=new ze({color:16777215,map:wv(),roughness:.25,metalness:.2,emissive:16767400,emissiveIntensity:0});J.emissiveMap=J.map,tt.paGlass=J;let ue=new ze({color:14209992,roughness:.85,map:vt.concrete}),Te=new ze({color:5922659,roughness:.6,metalness:.4}),Ge=new ze({color:2896181,roughness:.5,metalness:.5}),L=new ze({color:16053488,emissive:16773592,emissiveIntensity:0,roughness:.6});tt.paLights=L;let q=new ze({color:1010492,roughness:.6}),te=Av(),ie=Pl("\u5F90\u884C"),pe=Pl("\u51FA\u53E3"),ve=Pl("\u5927\u578B"),Se=Pl("\u5C0F\u578B");for(let O of V.PAS){let Y=O.sA,se=O.sB,Q=!!O.lower,_e=Y+6,fe=Y+112,P=Y+122,w=se-4,H=50,ne=Y+59,ce=ne-H/2,re=ne+H/2,Pe=O.s0+O.taper*.75,be=O.s1-O.taper*.75;if(Q||W(d,m,Pe+6,be-6,s.isl0,s.isl1,.22,1),Q||W(p,g,Pe+9,be-9,s.isl0+.35,s.isl1-.35,.85,2),!Q)for(let me=Pe;me<be;me+=3)M.push({p:a(me,l(me,s.isl0+.25),.18),c:new Ee(_t()<.5?15921904:16742938)});for(let[me,et]of Q?[[O.s0+O.taper*.35,O.s0+O.taper+4],[O.s1-O.taper-4,O.s1-O.taper*.35]]:[[O.s0+O.taper*.35,Pe+6],[be-6,O.s1-O.taper*.35]]){G(h,me,l(me,.1),et,l(et,s.isl0),.15),G(h,me,l(me,.1),et,l(et,s.isl1),.15);for(let at=me+3;at<et-1;at+=3){let Bt=(at-me)/(et-me);G(v,at,l(at,.15),at+1.6,l(at,.15+Bt*(s.isl1-.2)),.45)}}G(h,Y-(Q?0:10),l(Y,s.aisle1),se+(Q?0:6),l(se,s.aisle1),.12);for(let me of[Y+2,Y+70,P+8])B(te,me,(s.isl1+s.aisle1)/2,1.1,4.4);B(ie,Q?O.s0+O.taper+20:Y-4,(s.isl1+s.aisle1)/2,2.2,5.2),B(Se,_e+16,(s.isl1+s.aisle1)/2,2.2,5.2),B(ve,P+6,(s.isl1+s.aisle1)/2,2.2,5.2),B(pe,Q?se+30:se+10,(s.isl1+s.aisle1)/2,2.2,5.2);let Me=0;for(let me=_e;me<=fe&&(G(h,me,l(me,s.aisle1),me,l(me,s.stall1),.12),!(me+2.5>fe));me+=2.5,Me++){let et=me+1.25,at=Math.abs(et-ne)<3.2;if(at&&G(f,et,l(et,s.aisle1+.3),et,l(et,s.stall1-.3),2.1,.014),A.push({p:a(et,l(et,s.stall1-.75),.07),ry:r(et)}),_t()<(at?.2:.55)){let Bt=Z[Math.floor(_t()*Z.length)],pn=Ul[Bt],li=_t()<.8,mn=a(et,l(et,s.stall1-.95-pn.L/2),0),gs=c(a(et,l(et,9)),a(et,l(et,11)))+(li?0:Math.PI)+Fe(-.03,.03);(x[Bt]=x[Bt]||[]).push({p:mn,ry:gs,c:new Ee(Gl[Math.floor(_t()*Gl.length)])}),Dp(mn,gs,pn.L,pn.Wd,!0)}}for(let me=s.isl1+.4;me<s.aisle1-.3;me+=.9)G(h,fe+4,l(fe+4,me),fe+8,l(fe+8,me),.45);let it=.72,xe=t[V.idxOf(P)]/2+n[V.idxOf(O.c)]-t[V.idxOf(P)]/2-s.aisle1-.8,Be=xe/Math.tan(it),We=4/Math.sin(it);for(let me=P;me+Be<=w;me+=We){if(G(h,me,l(me,s.aisle1),me+Be,l(me+Be,s.aisle1+xe),.15),me+We+Be>w){G(h,me+We,l(me+We,s.aisle1),me+We+Math.min(Be,w-me-We),l(me+We,s.aisle1+xe*Math.min(1,(w-me-We)/Be)),.15);break}if(_t()<.6){let et=Ul.truck,at=me+We/2+Be*.5,Bt=s.aisle1+xe*.5,pn=a(at-Be*.1,l(at,Bt-xe*.1)),li=a(at+Be*.1,l(at,Bt+xe*.1)),mn=a(at,l(at,Bt),0),gs=c(pn,li);(x.truck=x.truck||[]).push({p:mn,ry:gs,c:new Ee([15921904,2965340,10133155,3885626][Math.floor(_t()*4)])}),Dp(mn,gs,et.L,et.Wd,!0)}}W(_,m,_e+2,fe+2,s.stall1,s.walk1+7.8,.15,1),G(u,_e+3,l(_e+3,s.stall1+.8),fe+1,l(fe+1,s.stall1+.8),.3,.17);for(let me=_e+4;me<fe;me+=5)z.push({p:a(me,l(me,s.stall1+.35),.15)});for(let me of[ce-6,ce-12,re+14,re+20])k.push({p:a(me,l(me,s.walk1-1.2),.15),ry:r(me)});for(let me of[ce-3,re+3,re+24])N.push({p:a(me,l(me,s.walk1-.6),.15)});for(let[me,et]of[[_e+5,21],[_e+12,23],[ce-18,22.5],[re+30,21.5],[re+36,23.5],[fe-2,22]]){let at=a(me,l(me,et),.15),Bt=Fe(4.5,6.5);af(at.x,at.z,.3),S.push({p:at,s:ye(1,Bt/5,1)}),I.push({p:at.clone().add(ye(0,Bt*.92,0)),s:ye(1,.85,1).multiplyScalar(Fe(1.5,2.1)),c:new Ee().setHSL(.28+_t()*.05,.38,.14+_t()*.06)})}let Ve=r(ne),we=s.bld1-s.bld0,Je=4.4,Ke=new Ct;Ke.position.copy(a(ne,l(ne,(s.bld0+s.bld1)/2),.15)),Ke.rotation.y=Ve;let st=(me,et,at,Bt,pn,li=!0)=>{let mn=new $e(me,et);return mn.position.set(at,Bt,pn),mn.castShadow=li,mn.receiveShadow=!0,Ke.add(mn),mn};st(new Ne(we,Je,H),ue,0,Je/2,0);let X=st(new Ut(H-1,3.1),J,-we/2-.02,1.6,0,!1);X.rotation.y=-Math.PI/2,st(new Ne(we+.4,.5,H+.4),Te,0,Je+.25,0);let Le=st(new Ut(H-2,.75),new ze({map:Ev(O.name),roughness:.6,emissive:16777215,emissiveIntensity:0}),-we/2-3.25,3.65,0,!1);Le.rotation.y=-Math.PI/2,Le.material.emissiveMap=Le.material.map,tt.signMats.push(Le.material),st(new Ne(3.3,.28,H+1),Te,-we/2-1.65,3.25,0),st(new Ne(.12,.8,H+1),Te,-we/2-3.25,3.65,0);for(let me=-H/2+3;me<=H/2-3;me+=4){let et=st(new Ne(.5,.04,.5),L,-we/2-1.6,3.09,me,!1);et.receiveShadow=!1}for(let me=-H/2+1;me<=H/2-1;me+=8)st(new xn(.09,.09,3.2,8),Ge,-we/2-3.1,1.6,me);for(let me=-H/2+6;me<H/2-4;me+=7)st(new Ne(1.6,1,2.2),e.steel,Fe(-1,1.5),Je+1,me);let le=st(new Ut(9,1.6),new ze({map:Pp(O.name),roughness:.5,emissive:16777215,emissiveIntensity:0}),-we/2+.6,Je+1.4,-H/2+8,!1);le.rotation.y=-Math.PI/2,le.material.emissiveMap=le.material.map,tt.signMats.push(le.material);for(let me of[-H/2+4.5,-H/2+11.5])st(new Ne(.15,1.6,.15),Ge,-we/2+.7,Je+.8,me);i.add(Ke);let de=re+6,De=new Ct;De.position.copy(a(de,l(de,s.bld0+1.6),.15)),De.rotation.y=r(de),i.add(De);{let me=new $e(new Ne(3.6,.2,8.5),Te);me.position.set(-.4,2.8,0),me.castShadow=!0,De.add(me);let et=new $e(new Ne(.3,2.8,8.5),ue);et.position.set(1.3,1.4,0),et.castShadow=!0,De.add(et);for(let at=0;at<6;at++)T.push({p:a(de-3.2+at*1.25,l(de-3.2+at*1.25,s.bld0+2),1.05),ry:r(de)-Math.PI/2,c:new Ee().setHSL([0,.58,.33,.12,.6,0][at],.7,[.5,.45,.5,.55,.5,.92][at])})}let Ae=ce-9,Qe=new Ct;Qe.position.copy(a(Ae,l(Ae,s.bld0+2.5),.15)),Qe.rotation.y=r(Ae),i.add(Qe);{let me=new ze({color:10466495,roughness:.1,metalness:.2,transparent:!0,opacity:.35,depthWrite:!1});for(let[at,Bt,pn,li]of[[-1.6,0,.06,5],[1.6,0,.06,5],[0,2.5,3.2,.06]]){let mn=new $e(new Ne(pn,2.3,li),me);mn.position.set(at,1.15,Bt),Qe.add(mn)}let et=new $e(new Ne(3.6,.15,5.4),Te);et.position.y=2.4,et.castShadow=!0,Qe.add(et)}let dt=new Ct;dt.position.copy(a(_e+10,l(_e+10,s.walk1-.8),.15)),dt.rotation.y=r(_e+10),i.add(dt);{let me=new $e(new Ut(2.4,1.2),new ze({map:Tv(),emissive:16777215,emissiveIntensity:.6,roughness:.4}));me.material.emissiveMap=me.material.map,me.position.set(-.08,1.9,0),me.rotation.y=-Math.PI/2,dt.add(me);let et=new $e(new Ne(.14,1.5,2.6),Ge);et.position.set(0,1.9,0),dt.add(et);for(let at of[-.9,.9]){let Bt=new $e(new Ne(.1,1.2,.1),Ge);Bt.position.set(0,.6,at),dt.add(Bt)}}let Mt=Y+2,ct=new Ct;ct.position.copy(a(Mt,l(Mt,s.walk1+2.5),.15)),ct.rotation.y=r(Mt),i.add(ct);{let me=new $e(new Ne(.5,7.5,1.6),q);me.position.y=3.75,me.castShadow=!0,ct.add(me);let et=new $e(new Ut(1.5,4.5),new ze({map:bv(O.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));et.material.emissiveMap=et.material.map,tt.signMats.push(et.material),et.position.set(-.26,4.6,0),et.rotation.y=-Math.PI/2,ct.add(et)}let dn=(me,et,at)=>{let Bt=a(me,l(me,et),0);y.push({p:Bt,s:ye(1,1,1)}),af(Bt.x,Bt.z,.22);let pn=a(me,l(me,et+at),10.8);E.push({p:pn,ry:r(me),c:new Ee(3.4,3.6,4)}),b.push({p:a(me,l(me,et+at),.035),rx:-Math.PI/2,s:ye(24,24,1),c:new Ee(.38,.4,.44)}),tt.lamps.push({s:me,p:pn,col:new Ee(15133951),z:1})};if(!Q)for(let me=Pe+10;me<be-10;me+=32)dn(me,(s.isl0+s.isl1)/2,2.5);for(let me=_e+14;me<fe;me+=30)dn(me,s.stall1+1.4,-1.5);for(let me=P+12;me<w;me+=28)dn(me,s.aisle1+xe+.2,-3);let Un=O.s0-220,Xr=V.idxOf(Un),zi=new Ct;zi.position.copy(a(Un,-t[Xr]/2-n[Xr]-.7,1.05)),zi.rotation.y=r(Un);let _i=new $e(new Ne(.2,4.2,.2).translate(0,2.1,0),e.steel);zi.add(_i);let ai=new $e(new Ut(3.4,1.7),new ze({map:Pp(O.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));ai.material.emissiveMap=ai.material.map,tt.signMats.push(ai.material),ai.position.set(-1.2,4.2,-.12),ai.rotation.y=Math.PI,zi.add(ai),i.add(zi)}let Ie=(O,Y)=>{let se=O.build();if(se){let Q=new $e(se,Y);Q.receiveShadow=!0,i.add(Q)}};Ie(h,e.line),Ie(v,e.line),Ie(u,new ze({color:14923308,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Ie(f,new ze({color:3110088,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Ie(_,new ze({map:Rv(),roughness:.9}));let K=new ze({map:Cv(),roughness:1,color:10135696,side:$t});Ie(p,K),Ie(g,K),Ie(d,new ze({color:12236462,roughness:.85,map:vt.concrete})),Ie(m,new ze({color:11841962,roughness:.85,side:$t}));for(let O of U){let Y=new ze({map:O.texture,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:!1}),se=new Ut(O.w,O.l);se.rotateX(-Math.PI/2),se.rotateY(Math.PI);let Q=new $e(se,Y);Q.position.copy(a(O.s,l(O.s,O.off),.02)),Q.rotation.y=r(O.s)+O.rot,Q.receiveShadow=!0,Q.renderOrder=1,i.add(Q)}tt.parked=[];for(let O in x){let Y=Dt(Ul[O].geo,new ze({vertexColors:!0,roughness:.4,metalness:.25}),x[O]);Y&&(Y.visible=Ue.traffic,tt.parked.push(Y),i.add(Y))}let ee=O=>O&&i.add(O);ee(Dt(new xn(.1,.16,10.8,8).translate(0,5.4,0),e.steel,y)),ee(Dt(new Ne(.9,.18,.9),e.lampHead,E,!1,!1));let D=Dt(new Ut(1,1),e.pool,b,!1,!1);D&&(D.renderOrder=2,i.add(D)),tt.vend=Dt(new Ne(.95,1.9,.75),new ze({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),T,!0,!0),ee(tt.vend),ee(Dt(new Ne(1.7,.13,.22),new ze({color:13223355,roughness:.9}),A,!1,!0)),ee(Dt(new xn(.05,.05,.8,6).translate(0,.4,0),new ze({vertexColors:!1,color:16777215,roughness:.5}),M,!1,!1)),ee(Dt(new xn(.09,.09,.85,8).translate(0,.42,0),new ze({color:3817284,roughness:.5,metalness:.4}),z,!0,!1)),ee(Dt(new xn(.14,.2,5,6).translate(0,2.5,0),new ze({color:4864556,roughness:.95}),S)),ee(Dt(new il(1.5,1),new ze({roughness:.95,flatShading:!0}),I)),ee(Dt(new Ne(.5,.45,1.8).translate(0,.22,0),new ze({color:8018490,roughness:.8}),k)),ee(Dt(new Ne(.5,.9,1.2).translate(0,.45,0),new ze({color:4156042,roughness:.6}),N))}var ks=[{id:"ae",name:"80s FR \u30CF\u30C3\u30C1",sub:"1.6L NA \u30C4\u30A4\u30F3\u30AB\u30E0\u30FBFR\u3000\u8EFD\u3055\u3067\u632F\u308A\u56DE\u3059",price:0,look:{kind:"car",L:4.2,W:1.63,wb:2.4,zc:0,wr:.295,ww:.185,trF:1.355,trR:1.345,sill:.3,arch:.37,top:[[-1,.62],[-.985,.86],[-.93,.95],[-.62,.925],[.38,.87],[.62,.82],[.9,.72],[.975,.68],[1,.56]],hw:[[-1,.86],[-.94,.965],[-.7,1],[.6,1],[.88,.97],[.97,.9],[1,.84]],gh:{z0:.385,z1:0,z2:-.42,z3:-.93,roof:1.335,inset:.07,tumble:.78},lamps:"popup",tail:"band",wing:"hatch",bump:"black",grille:"slot",model:"ae86.txt",paints:[{n:"\u767D\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:15856108,bot:1184532,split:.64},{n:"\u8D64\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:11736092,bot:1184532,split:.64},{n:"\u30B7\u30EB\u30D0\u30FC",top:12567495,bot:2763566,split:.64,met:1},{n:"\u30D6\u30E9\u30C3\u30AF",top:855568,bot:855568}]},spec:{m:1e3,h:.5,wd:.53,drive:[0,1],cyl:4,gears:[-3.484,0,3.587,2.022,1.384,1,.861],fd:4.3,idle:850,redline:7600,torque:[[0,70],[1e3,108],[2e3,121],[3e3,131],[4e3,140],[4800,147],[5800,149],[6600,140],[7200,128],[7800,110],[8500,80]],mu:1.02,CdA:.68,brake:3900,Ie:.16}},{id:"kei",name:"\u8EFD\u30C8\u30FC\u30EB\u30EF\u30B4\u30F3",sub:"660cc\u30FBFF\u3000\u8857\u4E57\u308A\u4EE3\u8868\u3001\u9996\u90FD\u9AD8\u3067\u306F\u306E\u3093\u3073\u308A",price:3e3,look:{kind:"car",L:3.395,W:1.475,wb:2.46,zc:.03,wr:.28,ww:.155,trF:1.3,trR:1.29,sill:.3,arch:.35,top:[[-1,.6],[-.99,.98],[-.96,1.02],[.5,1],[.62,.96],[.86,.86],[.97,.78],[1,.62]],hw:[[-1,.92],[-.96,.99],[.6,1],[.9,.97],[1,.9]],gh:{z0:.6,z1:.36,z2:-.9,z3:-.975,roof:1.75,inset:.05,tumble:.88},lamps:"slim",tail:"vertical",wing:"none",bump:"body",grille:"smile",paints:[{n:"\u30D1\u30FC\u30EB\u30DB\u30EF\u30A4\u30C8",top:16053230,bot:16053230},{n:"\u30DF\u30F3\u30C8",top:10475204,bot:10475204},{n:"\u30CD\u30A4\u30D3\u30FC",top:1911364,bot:1911364}]},spec:{m:900,h:.62,wd:.6,drive:[1,0],cyl:3,gears:[-3,0,3.2,1.9,1.3,.95],fd:4.6,idle:800,redline:7200,torque:[[0,40],[1500,55],[3500,64],[5e3,62],[6500,55],[7500,45]],mu:.95,CdA:.85,brake:3200,Ie:.08}},{id:"sil",name:"90s FR \u30BF\u30FC\u30DC\u30AF\u30FC\u30DA",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30C9\u30EA\u30D5\u30C8\u306E\u5B9A\u756A",price:5e4,look:{kind:"car",L:4.52,W:1.73,wb:2.525,zc:.02,wr:.315,ww:.215,trF:1.48,trR:1.47,sill:.3,arch:.39,top:[[-1,.62],[-.985,.82],[-.93,.92],[-.56,.935],[.33,.84],[.62,.78],[.9,.68],[.98,.62],[1,.52]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.29,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"duck",bump:"body",grille:"slot",paints:[{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15658730,bot:15658730},{n:"\u30C0\u30FC\u30AF\u30D1\u30FC\u30D7\u30EB",top:3811922,bot:3811922,met:1},{n:"\u30EC\u30C3\u30C9",top:11538968,bot:11538968}]},spec:{m:1280,h:.5,wd:.55,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.08,idle:850,redline:7200,torque:[[0,90],[1500,160],[2500,230],[3500,268],[4800,275],[5800,268],[6400,262],[7200,220],[7800,170]],mu:1.04,CdA:.7,brake:4800,Ie:.2}},{id:"chs",name:"FR \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30BB\u30C0\u30F3",sub:"2.5L \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u30004\u30C9\u30A2\u3067\u6A2A\u5411\u304D",price:15e4,look:{kind:"car",L:4.76,W:1.75,wb:2.73,zc:0,wr:.32,ww:.225,trF:1.49,trR:1.48,sill:.3,arch:.4,top:[[-1,.64],[-.985,.86],[-.93,.95],[-.6,.955],[.3,.9],[.6,.84],[.9,.74],[.98,.68],[1,.58]],hw:[[-1,.9],[-.92,.985],[-.6,1],[.6,1],[.92,.98],[1,.9]],gh:{z0:.31,z1:.1,z2:-.37,z3:-.6,roof:1.39,inset:.07,tumble:.8},lamps:"slim",tail:"band",wing:"lip",bump:"body",grille:"wide",paints:[{n:"\u30B9\u30FC\u30D1\u30FC\u30DB\u30EF\u30A4\u30C8",top:15921902,bot:15921902},{n:"\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4540750,bot:4540750,met:1}]},spec:{m:1530,h:.52,wd:.53,drive:[0,1],cyl:6,gears:[-3.28,0,3.251,1.955,1.31,1,.753],fd:3.92,idle:750,redline:7e3,torque:[[0,120],[1500,230],[2500,330],[3500,370],[4e3,378],[5500,365],[6200,340],[7e3,290],[7600,220]],mu:1.05,CdA:.66,brake:5600,Ie:.22}},{id:"gtr",name:"\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC 4WD GT\u30AF\u30FC\u30DA",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u6E7E\u5CB8\u6700\u901F",price:1e6,look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:.02,wr:.335,ww:.245,trF:1.48,trR:1.49,sill:.3,arch:.42,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.36,inset:.085,tumble:.77},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30C3\u30C9\u30CA\u30A4\u30C8\u30D1\u30FC\u30D7\u30EB",top:2826820,bot:2826820,met:1},{n:"\u30B7\u30EB\u30D0\u30FC",top:12830410,bot:12830410,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109}]},spec:{m:1600,h:.5,wd:.56,drive:[.35,.65],cyl:6,gears:[-3.38,0,3.214,1.925,1.302,1,.752],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"mr",name:"V12 \u30DF\u30C3\u30C9\u30B7\u30C3\u30D7",sub:"6.5L V12\u30FBMR\u3000\u901F\u3059\u304E\u6CE8\u610F",price:3e7,look:{kind:"car",L:4.7,W:2,wb:2.7,zc:-.05,wr:.345,ww:.3,trF:1.69,trR:1.68,sill:.25,arch:.42,top:[[-1,.62],[-.985,.88],[-.9,.98],[-.5,.99],[.1,.88],[.5,.74],[.85,.6],[.97,.52],[1,.42]],hw:[[-1,.88],[-.9,.99],[-.55,1],[.3,.96],[.8,.92],[1,.8]],gh:{z0:.2,z1:-.04,z2:-.3,z3:-.78,roof:1.13,inset:.15,tumble:.72},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30B8\u30A2\u30C3\u30ED",top:15906565,bot:15906565,met:1},{n:"\u30F4\u30A7\u30EB\u30C7",top:6274858,bot:6274858,met:1},{n:"\u30CD\u30ED",top:723724,bot:723724,met:1},{n:"\u30A2\u30E9\u30F3\u30C1\u30E7",top:15229706,bot:15229706,met:1}]},spec:{m:1600,h:.45,wd:.43,drive:[0,1],cyl:12,gears:[-3,0,3.91,2.44,1.81,1.46,1.2,1,.84],fd:3.55,idle:900,redline:8500,torque:[[0,200],[1500,420],[3e3,560],[4500,640],[5500,690],[6500,680],[7500,640],[8300,590],[9e3,480]],mu:1.15,CdA:.62,brake:7800,Ie:.25}},{id:"busA",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u9996\u90FD\u9AD8\u3092\u8DEF\u7DDA\u30D0\u30B9\u3067",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3",top:15854290,bot:3107654,split:.95,stripes:[[1.08,1.2,3107654],[2.55,2.62,3107654]]},{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30EC\u30C3\u30C9",top:15854290,bot:10297896,split:.95,stripes:[[1.08,1.2,10297896]]}],dest:"\u56DE\u9001"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}},{id:"busB",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u884C\u5148\u306F\u300C\u9996\u90FD\u9AD8\u300D",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC",top:15987954,bot:2181786,split:.75,stripes:[[.95,1.12,14715422],[1.12,1.22,2181786]]},{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30AA\u30EC\u30F3\u30B8",top:15987954,bot:14181916,split:.75,stripes:[[.95,1.15,14181916]]}],dest:"\u9996\u90FD\u9AD8 \u7D4C\u7531"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}}],Bi=i=>ks.find(e=>e.id===i)||ks[0];for(let i of ks){let e=i.spec,t=i.look;e.rw=e.rw||t.wr,e.a=t.wb*(1-e.wd),e.b=t.wb*e.wd,e.Iz=e.m*(t.L*t.L+t.W*t.W)/12*.95,e.Iwr=t.kind==="bus"?60:1.8,e.Iwf=t.kind==="bus"?40:1.2,e.eta=.86,e.roll=t.kind==="bus"?.009:.013,e.brakeBias=t.kind==="bus"?.55:.66,e.hbTorque=t.kind==="bus"?2e4:2600*e.m/1e3,e.halfL=t.L/2,e.halfW=t.W/2}function Iv(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return Xe(i[t-1][1],i[t][1],n)}return i[i.length-1][1]}var us=(i,e)=>{let t=0;for(let n of[-.03,-.015,0,.015,.03])t+=Iv(i,e+n);return t/5};function Br(i,e,t=!0){let n=[],s=[],r=0;for(let l of i){let c=e(l),h=c.slice();for(let u=c.length-2;u>=1;u--)h.push([-c[u][0],c[u][1]]);r=h.length;for(let[u,f]of h)n.push(u,f,l)}let o=i.length;for(let l=0;l<o-1;l++)for(let c=0;c<r;c++){let h=l*r+c,u=l*r+(c+1)%r,f=(l+1)*r+(c+1)%r,d=(l+1)*r+c;s.push(h,f,d,h,u,f)}if(t)for(let[l,c]of[[0,!0],[o-1,!1]]){let h=0,u=0;for(let g=0;g<r;g++)h+=n[(l*r+g)*3],u+=n[(l*r+g)*3+1];let f=n.length/3;n.push(h/r,u/r,i[l]);let d=n.length/3;for(let g=0;g<r;g++)n.push(n[(l*r+g)*3],n[(l*r+g)*3+1],n[(l*r+g)*3+2]);for(let g=0;g<r;g++){let _=d+g,m=d+(g+1)%r;c?s.push(f,m,_):s.push(f,_,m)}}let a=new Nt;return a.setAttribute("position",new ft(n,3)),a.setIndex(s),a.computeVertexNormals(),a}var zr=(i,e,t,n,s,r)=>{let o=[];for(let a=0;a<=r;a++){let l=Xe(n,s,a/r);o.push([i+Math.cos(l)*t,e+Math.sin(l)*t])}return o};function pf(i,e=90){let t=[];for(let n=0;n<=e;n++){let s=n/e;t.push(-Math.cos(s*Math.PI)*i/2)}return t}function Ip(){let i=new cn({color:16777215,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});return i.userData.u={uTop:{value:new Ee},uBot:{value:new Ee},uSplit:{value:0},uS1:{value:new F(-9,-9,0)},uS2:{value:new F(-9,-9,0)},uC1:{value:new Ee},uC2:{value:new Ee},uBump:{value:new St(9,-9,0,0)}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP; uniform vec3 uTop, uBot, uC1, uC2; uniform float uSplit; uniform vec3 uS1, uS2; uniform vec4 uBump;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pc = mix(uBot, uTop, smoothstep(uSplit-0.003, uSplit+0.003, vLP.y));
        pc = mix(pc, uC1, step(uS1.x, vLP.y)*step(vLP.y, uS1.y));
        pc = mix(pc, uC2, step(uS2.x, vLP.y)*step(vLP.y, uS2.y));
        float bmp = uBump.w * step(vLP.y, uBump.z) * max(step(uBump.x, vLP.z), step(vLP.z, uBump.y));
        pc = mix(pc, vec3(0.035), bmp);
        diffuseColor.rgb = pc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.65, bmp);`)},i}function sf(i,e,t){let n=e.paints[(t%e.paints.length+e.paints.length)%e.paints.length],s=i.userData.u;s.uTop.value.set(i.userData.bottom?n.bot:n.top),s.uBot.value.set(n.bot),s.uSplit.value=e.model?i.userData.bottom?99:-9:n.split||0;let r=n.stripes||[];s.uS1.value.set(r[0]?r[0][0]:-9,r[0]?r[0][1]:-9,0),r[0]&&s.uC1.value.set(r[0][2]),s.uS2.value.set(r[1]?r[1][0]:-9,r[1]?r[1][1]:-9,0),r[1]&&s.uC2.value.set(r[1][2]),i.metalness=n.met?.7:.08,i.roughness=n.met?.32:.28}var Il=null;function Lv(){return Il||(Il={glass:new cn({color:659220,roughness:.03,metalness:.3,envMapIntensity:1.7,clearcoat:1}),glassT:new cn({color:725528,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,opacity:.62,depthWrite:!1}),black:new ze({color:789517,roughness:.6,metalness:.1}),trim:new ze({color:1315862,roughness:.35,metalness:.4}),chrome:new ze({color:14540253,roughness:.1,metalness:1}),rubber:new ze({color:1381654,roughness:.92,map:vt.tread}),disc:new ze({color:5592922,roughness:.4,metalness:.9}),interior:new ze({color:1776413,roughness:.9}),plate:new ze({map:dv(),roughness:.5}),rimS:new ze({color:12567495,roughness:.25,metalness:.95}),rimD:new ze({color:2895409,roughness:.3,metalness:.9}),rimG:new ze({color:11045436,roughness:.3,metalness:.95}),roofUnit:new ze({color:14277339,roughness:.6})},Il)}function Dv(){return{tail:new ze({color:5899525,roughness:.15,metalness:.1,emissive:16716296,emissiveIntensity:.4}),amber:new ze({color:8012544,roughness:.2,emissive:16747008,emissiveIntensity:0}),rev:new ze({color:12369084,roughness:.15,emissive:16777215,emissiveIntensity:0}),lens:new ze({color:14212578,roughness:.05,metalness:.4,emissive:16773848,emissiveIntensity:0}),headLens:new cn({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.35,clearcoat:1,emissive:16773848,emissiveIntensity:0,depthWrite:!1}),tailLens:new cn({color:16722464,roughness:.05,metalness:0,transparent:!0,opacity:.55,clearcoat:1,emissive:16716296,emissiveIntensity:0,depthWrite:!1}),heads:[],tails:[]}}function Nv(i,e,t,n,s,r){let o=i.wr,a=i.ww,l=o*(i.kind==="bus"?.6:.64),c=[[l,-a/2],[o-.035,-a/2-.004],[o-.008,-a/2+.02],[o,-a/2+.05],[o,a/2-.05],[o-.008,a/2-.02],[o-.035,a/2+.004],[l,a/2]].map(E=>new ge(E[0],E[1])),h=new tl(c,36);h.rotateZ(Math.PI/2);let u=i.kind==="bus"?10:e>1e5?6:8,f=new Rr;f.absarc(0,0,l+.004,0,Math.PI*2,!1);for(let E=0;E<u;E++){let b=E/u*Math.PI*2,T=new ts;T.absellipse(Math.cos(b)*l*.62,Math.sin(b)*l*.62,l*.15,l*.27,0,Math.PI*2,!1,b),f.holes.push(T)}let d=new ts;d.absarc(0,0,l*.22,0,Math.PI*2,!0),f.holes.push(d);let g=new Ro(f,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:28});g.rotateY(Math.PI/2);let _=new xn(l,l,a*.85,24,1,!0);_.rotateZ(Math.PI/2);let m=new xn(l*.8,l*.8,.025,24);m.rotateZ(Math.PI/2);let p=new xn(l*.24,l*.26,.05,16);p.rotateZ(Math.PI/2);let v=[],x=i.zc+i.wb/2,y=i.zc-i.wb/2;for(let[E,b,T]of[[i.trF/2,x,1],[-i.trF/2,x,1],[i.trR/2,y,0],[-i.trR/2,y,0]]){let A=new Ct;A.position.set(E,o,b),t.add(A);let M=new Ct;A.add(M);let S=Math.sign(E),I=i.kind==="bus"&&!T?[0,-a*1.05]:[0];for(let k of I)if(r(h,n.rubber,ye(S*k,0,0),M),k===0){let N=r(g,s,ye(S*(a/2-.03),0,0),M);S<0&&(N.rotation.y=Math.PI),r(p,n.chrome,ye(S*(a/2+.005),0,0),M,!1)}r(_,s,null,M,!1),r(m,n.disc,ye(-S*.03,0,0),A,!1),r(new Ne(.05,l*.5,l*.6),n.trim,ye(-S*.02,l*.3,T?-l*.4:l*.4),A,!1),v.push({steer:A,spin:M,front:T})}return v}function Uv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=[i.zc+i.wb/2,i.zc-i.wb/2],h=U=>U/l,u=U=>us(i.top,h(U)),f=U=>us(i.hw,h(U))*a/2,d=U=>{let B=i.sill+(Math.abs(h(U))>.9?(Math.abs(h(U))-.9)*1.2:0);for(let J of c){let ue=U-J;Math.abs(ue)<i.arch&&(B=Math.max(B,i.wr+Math.sqrt(i.arch*i.arch-ue*ue)*.98))}return B},g=U=>{let B=d(U),J=u(U),ue=f(U),Te=.05,Ge=Math.min(.11,Math.max(.02,(J-B)*.3)),L=[[0,B],[ue*.5,B],[ue-Te,B]];L.push(...zr(ue-Te,B+Te,Te,-Math.PI/2,0,3).slice(1));let q=J-Ge,te=5;for(let pe=1;pe<=te;pe++){let ve=pe/te,Se=Xe(B+Te,q,ve);L.push([ue*(1-.022*Math.pow(1-ve,2)-.03*Math.pow(ve,3)),Se])}let ie=ue*.97-Ge*.3;return L.push(...zr(ie-Ge,q,Ge,0,Math.PI/2,4).slice(1)),L.push([(ie-Ge)*.55,J+.012],[0,J+.016]),L};r(Br(pf(o,110),g),s,null,e),i.bump==="black"&&s.userData.u.uBump.value.set(l-.17,-l+.17,.6,1);let _=i.gh,m=_.z0*l,p=_.z1*l,v=_.z2*l,x=_.z3*l,y=U=>{if(U>=p){let J=Et((m-U)/(m-p),0,1);return Xe(u(m),_.roof,Math.sin(J*Math.PI/2)*.35+J*.65)}if(U>=v)return _.roof+.012*Math.sin((U-v)/(p-v)*Math.PI);let B=Et((v-U)/(v-x),0,1);return Xe(_.roof,u(x),Math.pow(B,1.15))},E=(U,B=0)=>{let J=u(U)-.03,ue=y(U)+B,Te=f(U)-_.inset+B,Ge=Te*_.tumble,L=Math.min(.08,Math.max(.005,(ue-J)*.35)),q=[[0,J],[Te,J]];for(let te=1;te<=3;te++)q.push([Xe(Te,Ge+L*.4,te/3),Xe(J,ue-L,te/3)]);return q.push(...zr(Ge-L*.6,ue-L,L,0,Math.PI/2,3).slice(1)),q.push([0,ue+.004]),q},b=[];for(let U=0;U<=60;U++)b.push(Xe(x,m,U/60));r(Br(b,U=>E(U)),t.glass,null,e,!1);let T=[];for(let U=0;U<=30;U++)T.push(Xe(v-.02,p+.04,U/30));r(Br(T,U=>{let B=E(U,.008);return B.slice(B.length-5)},!1),s,null,e);for(let U of[-1,1]){let B=(ie,pe,ve)=>{let Se=[];for(let Ie=0;Ie<=ve;Ie++){let K=Xe(ie,pe,Ie/ve),ee=E(K,.006),D=ee[ee.length-4];Se.push(ye(U*D[0],D[1],K))}return Se},J=Xe(p,v,.42),ue=E(J,.004),Te=y(J)-u(J),Ge=new $e(new Ne(.03,Te,.09),t.trim);Ge.position.set(U*(ue[1][0]+ue[ue.length-4][0])/2,(y(J)+u(J))/2,J),Ge.rotation.z=-U*Math.atan2(ue[1][0]-ue[ue.length-4][0],Te),e.add(Ge);let L=m-.12,q=f(L),te=r(new Ne(.13,.085,.16),s,ye(U*(q+.06),u(L)+.08,L));te.rotation.y=U*.15,r(new Ne(.06,.03,.05),t.black,ye(U*(q+.01),u(L)+.05,L+.02))}let A=(p+v)/2;r(new Ne(a*.75,.25,.4),t.interior,ye(0,u(m)-.05,m-.25),e,!1);for(let U of[-1,1])r(new Ne(.45,.55,.12),t.interior,ye(U*a*.2,u(A)+.1,A-.2),e,!1);let M=l,S=-l,I=f(M-.04),k=f(S+.04),N=u(M-.06),z=u(S+.06),Z=[];if(i.lamps==="popup"){for(let U of[-1,1]){let B=l*.8,J=u(l*.88),ue=new Ct;ue.position.set(U*I*.62,J,B),e.add(ue),r(new Ne(.42,.035,.32),s,ye(0,0,.16),ue),r(new Ne(.4,.15,.28),t.black,ye(0,-.08,.17),ue);let Te=r(new Ut(.34,.11),n.lens,ye(0,-.075,.315),ue,!1);Te.rotation.x=.7,Z.push(ue)}r(new Ne(I*1.1,.04,.02),t.black,ye(0,.6,M-.03));for(let U of[-1,1])r(new Ne(.2,.06,.02),n.amber,ye(U*I*.72,.46,M-.03))}else{let U=N-(i.lamps==="slim"?.07:.1);for(let J of[-1,1])r(new Ne(I*.42,.09,.08),n.lens,ye(J*I*.6,U,M-.06),e,!1),r(new Ne(I*.12,.05,.06),n.amber,ye(J*I*.82,U-.09,M-.06),e,!1);let B=i.grille==="wide"?I*.7:i.grille==="smile"?I*.5:I*.45;r(new Ne(B,i.grille==="wide"?.12:.06,.05),t.black,ye(0,U-(i.grille==="wide"?.03:0),M-.04)),r(new Ne(I*1.3,.1,.05),t.black,ye(0,i.sill+.14,M-.07))}r(new Ut(.33,.165),t.plate,ye(0,i.sill+.2,M+.012),e,!1);let G=Math.min(z-.12,.8);if(i.tail==="vertical")for(let U of[-1,1])r(new Ne(.12,.38,.06),n.tail,ye(U*k*.88,z-.35,S+.02),e,!1);else{r(new Ne(k*1.9,.16,.05),t.trim,ye(0,G,S+.02),e,!1);for(let U of[-1,1])r(new Ne(k*.5,.13,.05),n.tail,ye(U*k*.68,G,S+.005),e,!1),r(new Ne(k*.14,.13,.05),n.amber,ye(U*k*.36,G,S+.005),e,!1),r(new Ne(k*.12,.13,.05),n.rev,ye(U*k*.22,G,S+.005),e,!1)}let W=r(new Ut(.33,.165),t.plate,ye(0,i.sill+.22,S-.012),e,!1);W.rotation.y=Math.PI;for(let U of i.wing==="gt"?[-1,1]:[1]){let B=r(new xn(.045,.045,.2,12),t.chrome,ye(U*k*.55,i.sill+.03,S+.04),e,!1);B.rotation.x=Math.PI/2}if(i.wing==="gt"){let U=z+.24,B=S+.22;r(new Ne(a*.86,.025,.26),s,ye(0,U,B));for(let J of[-1,1])r(new Ne(.03,.24,.1),t.black,ye(J*a*.3,U-.12,B)),r(new Ne(.02,.1,.3),s,ye(J*a*.43,U+.02,B))}else i.wing==="duck"?r(new Ne(a*.82,.04,.12),s,ye(0,z+.02,S+.1)):i.wing==="hatch"?r(new Ne(a*.7,.03,.22),t.black,ye(0,i.gh.roof+0,v-.12)):i.wing==="lip"&&r(new Ne(a*.78,.025,.08),s,ye(0,z+.015,S+.08));if(i.vents)for(let U of[-1,1])r(new Ne(.03,.06,.28),t.black,ye(U*(f(c[0]-.55)+.003),.66,c[0]-.55),e,!1);return{pods:Z,headPos:[ye(-I*.62,N-.05,M+.1),ye(I*.62,N-.05,M+.1)],tailZ:S}}function Ov(i){let[e,t]=Ot(512,96);return t.fillStyle="#060606",t.fillRect(0,0,512,96),t.fillStyle="#ffa21a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,50),Ft(e,!1)}function Fv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=i.H,h=[i.zc+i.wb/2,i.zc-i.wb/2],u=v=>{let x=i.sill;for(let y of h){let E=v-y;Math.abs(E)<i.arch&&(x=Math.max(x,i.wr+Math.sqrt(i.arch**2-E*E)*.98))}return x},f=v=>{let x=Math.abs(v/l),y=u(v),E=c-(x>.985?(x-.985)*6:0),b=a/2-(x>.97?(x-.97)*3:0),T=.16,A=.06,M=[[0,y],[b-A,y]];M.push(...zr(b-A,y+A,A,-Math.PI/2,0,2).slice(1));for(let S=1;S<=4;S++)M.push([b-.03*(S/4)**2,Xe(y+A,E-T,S/4)]);return M.push(...zr(b-.03-T,E-T,T,0,Math.PI/2,4).slice(1)),M.push([0,E+.02]),M};r(Br(pf(o,120),f),s,null,e);let d=1.32,g=2.42;for(let v of[-1,1]){r(new Ne(.03,g-d,o*.78),t.glass,ye(v*(a/2-.005),(d+g)/2,-.25),e,!1);for(let x=0;x<7;x++)r(new Ne(.035,g-d,.07),t.black,ye(v*(a/2),(d+g)/2,-.25-o*.39+x*o*.78/6),e,!1);r(new Ne(.12,.35,.18),t.black,ye(v*(a/2+.35),2,l+.25)),r(new Ne(.4,.03,.03),t.black,ye(v*(a/2+.17),2.25,l+.1))}r(new Ne(.03,2.2,1),t.glass,ye(a/2,1.45,l-1.1),e,!1),r(new Ne(.03,2.2,1),t.glass,ye(a/2,1.45,i.zc-.3),e,!1),r(new Ne(a*.94,1.75,.04),t.glass,ye(0,1.72,l+.005),e,!1),r(new Ne(a*.8,.7,.04),t.glass,ye(0,2,-l-.005),e,!1);let _=new Xt({map:Ov(i.dest||"\u56DE\u9001")});r(new Ut(a*.75,.3),_,ye(0,c-.32,l+.03),e,!1);let m=r(new Ut(1.4,.26),_,ye(a/2+.02,2.62,l-2),e,!1);m.rotation.y=Math.PI/2;for(let v of[-1,1]){for(let x of[0,.22]){let y=r(new xn(.09,.09,.04,16),n.lens,ye(v*(a/2-.3-x),.68,l+.02),e,!1);y.rotation.x=Math.PI/2}r(new Ne(.15,.1,.03),n.amber,ye(v*(a/2-.12),.9,l+.02),e,!1),r(new Ne(.18,.5,.03),n.tail,ye(v*(a/2-.16),.95,-l-.02),e,!1),r(new Ne(.16,.14,.03),n.amber,ye(v*(a/2-.16),1.3,-l-.02),e,!1)}r(new Ne(a,.28,.06),t.black,ye(0,.5,l)),r(new Ne(a,.28,.06),t.black,ye(0,.5,-l)),r(new Ut(.33,.165),t.plate,ye(0,.75,l+.04),e,!1);let p=r(new Ut(.33,.165),t.plate,ye(0,.75,-l-.04),e,!1);p.rotation.y=Math.PI,r(new Ne(a*.7,.22,2.6),t.roofUnit,ye(0,c+.12,-.5));for(let v=0;v<7;v++)for(let x of[-1,1])r(new Ne(.8,.7,.1),t.interior,ye(x*.6,1.2,l-2.6-v*1.05),e,!1);return{pods:[],headPos:[ye(-a/2+.4,.7,l+.15),ye(a/2-.4,.7,l+.15)],tailZ:-l}}var rf={},Hl="";async function Bv(i){let e=await fetch(i);if(!e.ok)throw new Error("HTTP "+e.status);let t=(await e.text()).trim(),n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);if(typeof DecompressionStream>"u")throw new Error("DecompressionStream unsupported");let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(r).arrayBuffer()}function zv(i){let e=new Al,t=globalThis.createImageBitmap;return new Promise((n,s)=>{try{globalThis.createImageBitmap=void 0,e.parse(i,"",r=>n(r),r=>s(r))}catch(r){s(r)}finally{globalThis.createImageBitmap=t}})}async function kv(){let i=[...new Set(ks.map(e=>e.look.model).filter(Boolean))];i.length&&await Promise.all(i.map(async e=>{try{let t=await Promise.race([zv(await Bv(tv+e)),new Promise((n,s)=>setTimeout(()=>s(new Error("timeout")),45e3))]);rf[e]=t.scene}catch(t){Hl=e+": "+(t&&t.message||t),console.warn("model load failed",Hl)}}))}function Hv(i,e,t,n,s,r,o,a,l){let c=i.clone(!0);c.scale.setScalar(100),c.position.z=-.075,c.updateMatrixWorld(!0);let h=r.tail,u=r.lens,f=[],d=[],g=[];c.traverse(x=>{if(!x.isMesh)return;x.castShadow=!0,x.receiveShadow=!0;let y=x.name,E=x.material&&x.material.name||"";if(E==="PAINT_TOP")x.material=o;else if(E==="PAINT_BOT")x.material=a;else if(E==="GLASS")x.material=s.glassT,x.castShadow=!1,x.renderOrder=3;else if(E==="PLASTIC")x.material=s.black;else if(E==="MIRROR")x.material=s.chrome;else if(E==="LENS")x.material=/Light_B|Bumper_B/.test(y)?r.tailLens:r.headLens,x.castShadow=!1;else if(E==="LAMP"){let b=x.material.clone();b.userData.rear=/Light_B|Bumper_B/.test(y),b.emissiveIntensity=0,(b.userData.rear?r.tails:r.heads).push(b),x.material=b}else E==="ENGINE"?x.visible=!1:E==="DASH"&&(x.material=x.material.clone(),x.material.emissiveIntensity=.12);/Ani_Wheel_(FR|BR|BL)\d|Ani_Disc_Scale_FL/.test(y)&&d.push(x),/SK_Light_F/.test(y)&&g.push(x)}),t.add(c),c.updateMatrixWorld(!0);let _=[];if(g.length){t.updateMatrixWorld(!0);let x=new rt().copy(t.matrixWorld).invert(),y=new Dn,E=new F,b=new F,T=new lt;for(let S of g)if(S.geometry.computeBoundingBox(),y.union(S.geometry.boundingBox.clone().applyMatrix4(new rt().multiplyMatrices(x,S.matrixWorld))),S.material&&(r.heads.includes(S.material)||S.material===r.headLens)){let I=S.geometry.attributes.normal;if(!I)continue;T.getNormalMatrix(new rt().multiplyMatrices(x,S.matrixWorld));for(let k=0;k<I.count;k+=3)b.fromBufferAttribute(I,k).applyMatrix3(T).normalize(),b.z>0&&E.add(b)}let A=E.lengthSq()>0?Math.atan2(-E.y,E.z):.7;A=_l.clamp(A,.3,1.4);let M=new Ct;M.position.set(0,y.max.y,y.min.z),t.add(M),M.updateMatrixWorld(!0);for(let S of g)M.attach(S);M.userData.open=A,_.push(M)}for(let x of d){let y=/FR|FL/.test(x.name),E=new F;x.getWorldPosition(E),t.worldToLocal(E);let b=new Ct;b.position.copy(E),n.add(b);let T=new Ct;b.add(T);let A=new F;x.getWorldScale(A),x.removeFromParent(),x.position.set(0,0,0),x.scale.copy(A),T.add(x),f.push({steer:b,spin:T,front:y})}let m=.62,p=e.L/2-.1,v=e.W/2*.62;return{pods:_,wheels:f,headPos:[ye(-v,m,p),ye(v,m,p)],tailZ:-e.L/2}}function Vp(i,e=0,t={}){let n=Bi(i),s=n.look,r=new Ct,o=new Ct;r.add(o);let a=Lv(),l=Dv(),c=Ip();sf(c,s,e);let h=(p,v,x,y=o,E=!0)=>{let b=new $e(p,v);return x&&b.position.copy(x),b.castShadow=E&&!t.noShadow,b.receiveShadow=!0,y.add(b),b},u,f,d=null;if(s.model&&rf[s.model]){d=Ip(),sf(d,s,e),d.userData.bottom=!0;let p=s.paints[(e%s.paints.length+s.paints.length)%s.paints.length];c.userData.u.uSplit.value=-9,d.userData.u.uSplit.value=99,d.userData.u.uBot.value.set(p.bot),u=Hv(rf[s.model],s,o,r,a,l,c,d,h),f=u.wheels,t.noShadow&&r.traverse(v=>{v.isMesh&&(v.castShadow=!1)})}else{u=s.kind==="bus"?Fv(s,o,a,l,c,h):Uv(s,o,a,l,c,h);let p=s.kind==="bus"?a.rimS:n.price>=1e6?a.rimD:n.id==="sil"?a.rimG:a.rimS;f=Nv(s,n.price,r,a,p,h)}let g=[];if(!t.noLights)for(let p of u.headPos){let v=new Ds(16773596,0,140,.42,.55,1.2);v.position.copy(p),v.target.position.set(p.x*1.5,-.6,p.z+32),r.add(v,v.target),g.push(v)}let _=null;t.noLights||(_=new Pr(16718344,0,8,2),_.position.set(0,.45,u.tailZ-.9),r.add(_));let m=new $e(new Ut(s.W+.7,s.L+.6),tt.mats.blob);return m.rotation.x=-Math.PI/2,m.position.y=.02,r.add(m),{id:n.id,C:n,root:r,body:o,M:Object.assign({paint:c,paint2:d},l),wheels:f,pods:u.pods,headL:g,tailGlow:_,blob:m,popAngle:0,lightsOn:!1,lightsAuto:!0}}function Wp(i,e,t){i.M.lens.emissiveIntensity=e*2.5,i.M.headLens.emissiveIntensity=e*2.2,i.M.tail.emissiveIntensity=t,i.M.tailLens.emissiveIntensity=t*.9;for(let n of i.M.heads)n.emissiveIntensity=e*2.4;for(let n of i.M.tails)n.emissiveIntensity=t*1.3}function Xp(i){i.root.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of["paint","paint2","tail","amber","rev","lens","headLens","tailLens"])i.M[e]&&i.M[e].dispose();for(let e of[...i.M.heads||[],...i.M.tails||[]])e.dispose();i.root.removeFromParent()}function mf(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new Ht(n,3)),i}function Bs(i,e,t,n,s,r,o){let a=new Ne(i,e,t);return a.translate(n,s,r),a.deleteAttribute("uv"),mf(a,o)}function Gv(i,e,t,n,s){let r=new xn(i,i,e,14);return r.rotateZ(Math.PI/2),r.translate(t,n,s),r.deleteAttribute("uv"),mf(r,[.04,.04,.04])}function Vv(i){let e=i.L,t=i.W,n=e/2,s=i.gh,r=_=>{let m=.3;for(let p of i.axles){let v=_-p,x=i.wr+.06;Math.abs(v)<x&&(m=Math.max(m,i.wr+Math.sqrt(x*x-v*v)))}return m},o=_=>{let m=r(_),p=us(i.top,_/n),v=us(i.hw,_/n)*t/2,x=.09;return[[0,m],[v-.05,m],[v,m+.06],[v,p-x],...zr(v-x,p-x,x,0,Math.PI/2,3).slice(1),[0,p+.015]]},a=mf(Br(pf(e,48),o),[1,1,1]),l=_=>{let m=_/n;return m>s[1]?Xe(s[4],us(i.top,s[0]),(m-s[1])/(s[0]-s[1])):m>s[2]?s[4]:Xe(s[4],us(i.top,s[3]),(s[2]-m)/(s[2]-s[3]))},c=_=>{let m=us(i.top,_/n)-.02,p=Math.max(m+.01,l(_)),v=us(i.hw,_/n)*t/2-.06,x=v*.8;return[[0,m],[v,m],[x,p-.05],[x-.06,p],[0,p+.01]]},h=[];for(let _=0;_<=24;_++)h.push(Xe(s[3]*n,s[0]*n,_/24));let u=Br(h,c),f=u.attributes.position,d=f.count,g=new Float32Array(d*3);for(let _=0;_<d;_++){let m=Math.abs(f.getX(_))<t*.33&&f.getY(_)>s[4]-.03;g.set(m?[1,1,1]:[.04,.05,.06],_*3)}return u.setAttribute("color",new Ht(g,3)),[a,u]}var Ul=(()=>{let i=[.05,.05,.05],e=[.04,.05,.06],t={sedan:{L:4.7,Wd:1.76,mass:1450,r:.32,lights:{y:.86,w:.4},look:{L:4.7,W:1.76,wr:.32,axles:[1.38,-1.42],top:[[-1,.66],[-.95,.95],[-.6,.97],[.3,.92],[.9,.78],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.08,-.4,-.62,1.45]}},kei:{L:3.4,Wd:1.48,mass:900,r:.28,lights:{y:.95,w:.25},look:{L:3.4,W:1.48,wr:.28,axles:[1.2,-1.2],top:[[-1,.7],[-.97,1],[.55,1],[.9,.85],[1,.68]],hw:[[-1,.95],[-.95,1],[1,.92]],gh:[.6,.38,-.9,-.97,1.72]}},van:{L:4.8,Wd:1.82,mass:1800,r:.33,lights:{y:1,w:.35},look:{L:4.8,W:1.82,wr:.33,axles:[1.45,-1.45],top:[[-1,.75],[-.97,1.05],[.5,1.05],[.85,.92],[1,.72]],hw:[[-1,.95],[-.95,1],[1,.93]],gh:[.55,.3,-.92,-.97,1.88]}},taxi:{L:4.6,Wd:1.7,mass:1400,r:.31,lights:{y:.84,w:.36},look:{L:4.6,W:1.7,wr:.31,axles:[1.35,-1.35],top:[[-1,.66],[-.95,.92],[-.6,.94],[.3,.9],[.9,.76],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.1,-.38,-.6,1.42]}},truck:{L:8.6,Wd:2.45,mass:9e3,r:.5,lights:{y:.9,w:.3}}};for(let n in t){let s=t[n],r;n==="truck"?r=[Bs(s.Wd,1.6,2.1,0,1.55,s.L/2-1.05,[1,1,1]),Bs(s.Wd*.98,.7,.1,0,1.95,s.L/2-.02,e),Bs(s.Wd+.05,2.6,6.2,0,2.3,-1.1,[.92,.92,.9]),Bs(s.Wd*.95,.35,s.L,0,.8,0,i)]:(r=Vv(s.look),r.push(Bs(s.Wd*.98,.14,.1,0,.45,s.L/2-.04,i),Bs(s.Wd*.98,.14,.1,0,.45,-s.L/2+.04,i)),n==="taxi"&&r.push(Bs(.5,.18,.18,0,1.53,-.15,[1,.85,.5])));let o=s.look?s.look.axles:[3.1,-1.6,-2.9];for(let l of o)for(let c of[-1,1])r.push(Gv(s.r,.24,c*(s.Wd/2-.16),s.r,l));s.geo=Tl(r.map(l=>l.index?l.toNonIndexed():l)),s.geo.computeBoundingSphere();let a=[];for(let l of[-1,1]){let c=new Ne(s.lights.w,.14,.04);c.translate(l*(s.Wd/2-s.lights.w/2-.08),s.lights.y,-s.L/2-.01),a.push(c)}s.tailGeo=Tl(a)}return t})(),yt=ks[0].spec;function Qu(i){let e=yt.torque;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let n=(i-e[t-1][0])/(e[t][0]-e[t-1][0]);return Xe(e[t-1][1],e[t][1],n)}return e[e.length-1][1]}var Lp=i=>Math.sin(1.5*Math.atan(13*i-.25*(13*i-Math.atan(13*i)))),Wv=19.5;function Xv(){return{x:0,z:0,y:0,psi:0,vx:0,vz:0,r:0,wr:0,wf:0,gear:2,rpm:800,delta:0,thr:0,brk:0,hb:0,shiftT:0,ax:0,ay:0,u:0,v:0,ti:0,s:0,d:0,grade:0,slipR:0,slipF:0,beta:0,wallHit:0,limiter:0,clutchSlip:0,lastShift:0,revT:0,skid:0,dist:0,t:0}}var R=Xv();function qv(i){yt=Bi(i).spec,R.rpm=yt.idle,R.gear>=yt.gears.length&&(R.gear=yt.gears.length-1)}function zs(i,e=0,t={}){let n=V.at(i,e),s=V.idxOf(i);R.x=n.x,R.z=n.z,R.y=n.y-V.surfDrop(s,e),R.psi=Math.atan2(V.T[s*3],V.T[s*3+2]),R.vx=R.vz=R.r=R.wr=R.wf=0,R.gear=2,R.rpm=yt.idle,R.ti=s,R.s=i,R.d=e,R.delta=0,t.speed&&(R.vx=Math.sin(R.psi)*t.speed,R.vz=Math.cos(R.psi)*t.speed,R.wr=R.wf=t.speed/yt.rw)}function of(i){let e=yt.gears.length-1,t=R.gear+i;t===1&&(t+=i),!(t<0||t>e)&&(t===0&&R.u>2||(R.gear=t,R.shiftT=yt.m>5e3?.35:.14,R.lastShift=R.t,yn.shift&&yn.shift()))}function Yv(i,e,t,n=0){let s=Xe(V.W[i],V.W[e],t),r=Xe(V.PADC[i],V.PADC[e],t),o=-s/2-r,a=s/2,l=t<.5?i:e,c=V.SEP0[l],h=V.SEP1[l];if(h>0){let u=-s/2;n>u-(c+h)/2?o=Math.max(o,u-c):a=Math.min(a,u-h)}return[o,a]}function qp(i,e){let t=yt;R.t+=i;let n=Math.sin(R.psi),s=Math.cos(R.psi),r=n,o=s,a=s,l=-n,c=R.vx*r+R.vz*o,h=R.vx*a+R.vz*l,u=Math.hypot(c,h),f=e.thr,d=e.brk;if(Ue.trans==="at")if(R.gear===0){let Ve=d;d=f,f=Ve,e.thr>.1&&c>-.5&&(R.gear=2,R.shiftT=.1)}else d>.2&&Math.abs(c)<.8&&e.thr<.05?(R.revT+=i,R.revT>.35&&(R.gear=0,R.revT=0)):R.revT=0;R.thr=Xe(R.thr,f,1-Math.exp(-i*18)),R.brk=Xe(R.brk,d,1-Math.exp(-i*22)),R.hb=e.hb;let g=t.m>5e3,_=(g?.6:.62)/(1+c*c/(g?300:520)),m=e.steer*_;R.beta=u>2?Math.atan2(h,Math.abs(c)):0,Ue.assist&&u>6&&c>0&&(m+=Et(R.beta*.9,-.5,.5)*(1-Math.abs(e.steer)*.35)),m=Et(m,-.62,.62);let p=(e.analog?9:3.2+(Math.sign(m)!==Math.sign(R.delta)?3:0))*(g?.6:1);R.delta+=Et(m-R.delta,-p*i,p*i);let v=R.delta,x=9.81,y=t.a+t.b,E=Et(t.m*R.ax*t.h/y,-.3*t.m*x,.3*t.m*x),b=Math.max(.12*t.m*x,t.m*x*t.b/y-E),T=Math.max(.12*t.m*x,t.m*x*t.a/y+E);R.shiftT>0&&(R.shiftT-=i);let A=t.gears[R.gear]*t.fd,M=t.drive[0],S=t.drive[1],I=M*R.wf+S*R.wr,k=Math.abs(I*A)*60/(2*Math.PI),N=Qu(t.idle),z=0,Z=!1;if(R.clutchSlip=0,R.gear===1||R.shiftT>0){let Ve=R.thr>.05?t.idle+R.thr*(t.redline-t.idle)*.9:t.idle;R.rpm=Xe(R.rpm,Math.min(Ve,t.redline+100),1-Math.exp(-i*(R.thr>.05?7:4)))}else{let Ve=t.idle*1.7+R.thr*t.redline*.3;if(k<Ve&&(Math.abs(R.gear-2)<=1||R.gear===0)&&R.thr>.05){let Je=Math.max(k,t.idle*1.8+R.thr*t.redline*.42);R.rpm=Xe(R.rpm,Je,1-Math.exp(-i*10)),z=Qu(R.rpm)*R.thr*A*t.eta*.95,R.clutchSlip=1}else if(k<t.idle)R.rpm=Xe(R.rpm,t.idle+R.thr*400,1-Math.exp(-i*8)),z=(R.brk>.1?0:(.12+R.thr*.3)*N)*A*t.eta;else{R.rpm=k,Z=!0;let Je=R.thr*Qu(R.rpm)-(1-R.thr)*N*(.1+R.rpm/t.redline*.35);R.rpm>t.redline&&(Je=-N*.25,R.limiter=.08),R.limiter>0&&(R.limiter-=i,Je=Math.min(Je,-N*.1)),z=Je*A*t.eta}}let G=Z?t.Ie*A*A:0,W=(Ve,we,Je,Ke,st,X,Le)=>{let le=Math.max(Math.abs(X),3.5),de=-Le/le,De=t.mu*st*Wv,Ae=(Ve+i/we*(Je+De*t.rw*X/le))/(1+i/we*De*t.rw*t.rw/le),Qe=i/we*Ke;Math.abs(Ae)<=Qe?Ae=0:Ae-=Math.sign(Ae)*Qe;let dt=(Ae*t.rw-X)/le,Mt=Math.hypot(dt,de),ct=t.mu*st*Lp(Mt);if(De*Math.abs(dt)>ct*1.04&&Ke<1){let dn=Mt>1e-5?ct*dt/Mt:0;Ae=Ve+i/we*(Je-dn*t.rw),Math.abs(Ae)<=Qe?Ae=0:Ae-=Math.sign(Ae)*Qe,dt=(Ae*t.rw-X)/le,Mt=Math.hypot(dt,de),ct=t.mu*st*Lp(Mt)}return[Ae,Mt>1e-5?ct*dt/Mt:0,Mt>1e-5?ct*de/Mt:0,Mt]},U=R.brk*t.brake*(1-t.brakeBias)*t.rw+R.hb*t.hbTorque,B=W(R.wr,t.Iwr+G*S,z*S,U,T,c,h-t.b*R.r);R.wr=B[0];let J=B[1],ue=B[2],Te=Math.cos(v),Ge=Math.sin(v),L=h+t.a*R.r,q=c*Te+L*Ge,te=-c*Ge+L*Te,ie=R.brk*t.brake*t.brakeBias*t.rw,pe=W(R.wf,t.Iwf+G*M,z*M,ie,b,q,te);R.wf=pe[0];let ve=pe[1]*Te-pe[2]*Ge,Se=pe[1]*Ge+pe[2]*Te,Ie=.5*1.2*t.CdA*u,K=J+ve-Ie*c-t.roll*t.m*x*Math.sign(c)*Math.min(1,Math.abs(c)),ee=ue+Se-Ie*h;K-=t.m*x*R.grade;let D=t.a*Se-t.b*ue,O=K/t.m,Y=ee/t.m;R.vx+=(r*O+a*Y)*i,R.vz+=(o*O+l*Y)*i,R.r+=D/t.Iz*i,u<.6&&R.thr<.05&&(R.brk>.1||R.hb>.5)&&(R.vx*=.8,R.vz*=.8,R.r*=.8),R.psi+=R.r*i,R.x+=R.vx*i,R.z+=R.vz*i,R.ax=Xe(R.ax,O,1-Math.exp(-i*8)),R.ay=Xe(R.ay,Y,1-Math.exp(-i*8)),R.u=c,R.v=h,R.slipR=B[3],R.slipF=pe[3],R.skid=Math.max(Et((B[3]-.14)*3,0,1),Et((pe[3]-.16)*3,0,1))*Et(u/6,0,1),R.dist+=u*i;let se=V.project(R.x,R.z,R.ti);R.ti=se.i,R.s=se.s,R.d=se.d,R.y=se.y-Xe(V.surfDrop(se.i,se.d),V.surfDrop((se.i+1)%V.n,se.d),se.f);let Q=se.i,_e=(Q+1)%V.n,[fe,P]=Yv(Q,_e,se.f,R.d),w=V.R[Q*3],H=V.R[Q*3+2],ne=V.T[Q*3+1],ce=Math.hypot(V.T[Q*3],V.T[Q*3+2]);R.grade=ne/ce*(r*V.T[Q*3]+o*V.T[Q*3+2])/ce;let re=Math.sin(R.psi),Pe=Math.cos(R.psi),be=t.halfL,Me=t.halfW,it=-1e9,xe=1e9,Be=null,We=null;for(let[Ve,we]of[[be,Me],[be,-Me],[-be,Me],[-be,-Me],[0,Me],[0,-Me]]){let Je=re*Ve+Pe*we,Ke=Pe*Ve-re*we,st=R.d+Je*w+Ke*H;st>it&&(it=st,Be=[Ve,we]),st<xe&&(xe=st,We=[Ve,we])}R.wallHit=0;for(let[Ve,we,Je]of[[it-(P-.05),1,Be],[fe+.05-xe,-1,We]]){if(Ve<=0)continue;R.x-=w*Ve*we,R.z-=H*Ve*we;let Ke=(R.vx*w+R.vz*H)*we;if(Ke>0){let X=1.22*Ke*t.m;R.vx-=w*we*Ke*(1+.22),R.vz-=H*we*Ke*(1+.22);let Le=-H,le=w,de=R.vx*Le+R.vz*le,De=Math.min(Math.abs(de),Ke*.5)*Math.sign(de);R.vx-=Le*De,R.vz-=le*De;let Ae=-w*we*X,Qe=-H*we*X,dt=Ae*r+Qe*o,Mt=Ae*a+Qe*l;R.r+=(Je[0]*Mt-Je[1]*dt)/t.Iz*.6,R.wallHit=Ke}}Zv(t)}var fs={C:16,grid:new Map};function af(i,e,t,n=!1){let s=Math.floor(i/fs.C)+","+Math.floor(e/fs.C);fs.grid.has(s)||fs.grid.set(s,[]),fs.grid.get(s).push({x:i,z:e,r:t,park:n})}function Dp(i,e,t,n,s=!1){let r=n/2,o=Math.max(1,Math.round((t-n)/r)+1),a=Math.sin(e),l=Math.cos(e);for(let c=0;c<o;c++){let h=o===1?0:-(t/2-r)+(t-n)*c/(o-1);af(i.x+a*h,i.z+l*h,r,s)}}function Zv(i){let e=Math.floor(R.x/fs.C),t=Math.floor(R.z/fs.C),n=Math.sin(R.psi),s=Math.cos(R.psi),r=Math.cos(R.psi),o=-Math.sin(R.psi),a=i.halfL,l=i.halfW;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=fs.grid.get(e+c+","+(t+h));if(u)for(let f of u){if(f.park&&!Ue.traffic)continue;let d=f.x-R.x,g=f.z-R.z;if(d*d+g*g>64)continue;let _=d*n+g*s,m=d*r+g*o,p=Et(_,-a,a),v=Et(m,-l,l),x=p-_,y=v-m,E=Math.hypot(x,y),b;if(E<1e-4){let k=a-Math.abs(_),N=l-Math.abs(m);k<N?(x=Math.sign(_)*-1,y=0,b=k+f.r):(x=0,y=Math.sign(m)*-1,b=N+f.r),E=1}else b=f.r-E;if(b<=0)continue;let T=x/E,A=y/E,M=T*n+A*r,S=T*s+A*o;R.x+=M*b,R.z+=S*b;let I=-(R.vx*M+R.vz*S);if(I>0){R.vx+=M*I*(1+.25),R.vz+=S*I*(1+.25);let N=-S,z=M,Z=R.vx*N+R.vz*z,G=Math.min(Math.abs(Z),I*.4)*Math.sign(Z);R.vx-=N*G,R.vz-=z*G;let W=(1+.25)*I*i.m,U=T*W,B=A*W;R.r+=(p*B-v*U)/i.Iz*.6,R.wallHit=Math.max(R.wallHit,I)}}}}function Yp(){if(Ue.trans!=="at"||R.shiftT>0||R.gear<2||R.t-R.lastShift<.45)return;let i=yt.redline,e=yt.gears.length-1,t=R.thr>.85?i*.955:Xe(i*.38,i*.9,R.thr);if(R.rpm>t&&R.gear<e&&R.slipR<.3)of(1);else if(R.gear>2&&R.rpm<(R.brk>.2?i*.42:i*.29)){let n=yt.gears[R.gear-1]*yt.fd,s=yt.drive,r=s[0]*R.wf+s[1]*R.wr;Math.abs(r*n)*60/(2*Math.PI)<i*.88&&of(-1)}}var Xn={cars:[],group:new Ct,tailMat:null},Gl=[15921904,15921904,1710620,10133155,2965340,7019291,14210248,3885626,12896203];function Kv(i){Kt.add(Xn.group),Xn.tailMat=new ze({color:4195332,emissive:16717064,emissiveIntensity:1.5});let e=["sedan","sedan","sedan","kei","kei","van","truck","truck","taxi","taxi"];for(let t=0;t<i;t++){let n=e[t%e.length],s=Ul[n],r=Gl[Math.floor(_t()*Gl.length)];n==="taxi"&&(r=[1118481,14926107,3107644,15921904][t%4]),n==="truck"&&(r=[15921904,3104680,4033098][t%3]);let o=new ze({color:r,vertexColors:!0,roughness:.38,metalness:.25,envMapIntensity:1}),a=new $e(s.geo,o);a.castShadow=!0,a.receiveShadow=!0;let l=new $e(s.tailGeo,Xn.tailMat);a.add(l);let c=new $e(new Ut(s.Wd+.6,s.L+.8),tt.mats.blob);c.rotation.x=-Math.PI/2,c.position.y=.03,a.add(c),Xn.group.add(a),Xn.cars.push({mesh:a,T:s,kind:n,s:0,lane:0,d:0,v:20,v0:22,cool:Fe(4,12),pushV:0,pushD:0,yawOff:0,active:!0})}Go()}function Zp(i){return V.LN[V.idxOf(i)]}function Kp(i,e){let t=V.ZN[V.idxOf(i)],n=t===2?26:t===0?17.5:20.5,s=e.kind==="truck"?.85:1;return n*s*(.85+e.seed*.35)+(e.lane===0?-2:e.lane*1.5)}function $p(i,e){i.s=(e%V.L+V.L)%V.L;let t=Zp(i.s);i.lane=Math.floor(_t()*t),i.kind==="truck"&&(i.lane=0),i.d=V.laneCenter(V.idxOf(i.s),i.lane),i.seed=_t(),i.v=Kp(i.s,i)*.95,i.pushV=0,i.pushD=0,i.yawOff=0}function Go(){let i=Ue.traffic,e=Math.min(Xn.cars.length,ms[Ue.quality].traffic);Xn.group.visible=i;for(let t of tt.parked||[])t.visible=i;Xn.cars.forEach((t,n)=>{t.active=i&&n<e,t.mesh.visible=t.active;let s=60+n/e*1600-260+Fe(-15,15);Math.abs(s)<45&&(s+=110),$p(t,R.s+s),t.x=t.z=1e9})}var Or=i=>(i=i%V.L,i>V.L/2&&(i-=V.L),i<-V.L/2&&(i+=V.L),i),$v=ye();function Jp(i){if(!Ue.traffic)return;let e=Xn.cars.filter(t=>t.active);for(let t of e){let n=Or(t.s-R.s);if(n<-420||n>1500){let s=0,r;do r=R.s+(_t()<.8?Fe(500,1400):Fe(-400,-260)),s++;while(s<6&&e.some(o=>o!==t&&Math.abs(Or(o.s-r))<25));$p(t,r)}}for(let t of e){let n=Zp(t.s);t.lane>=n&&(t.lane=n-1);let s=1e9,r=0;for(let p of e){if(p===t)continue;let v=Or(p.s-t.s);v>0&&v<s&&Math.abs(p.d-t.d)<2.6&&(s=v,r=p.v)}let o=Or(R.s-t.s),a=Math.hypot(R.vx,R.vz);o>0&&o<s&&Math.abs(R.d-t.d)<2.4&&(s=o,r=a),s-=t.T.L/2+2.5;let l=Kp(t.s,t),c=4+t.v*1.3+t.v*(t.v-r)/6,h=1.4*(1-Math.pow(t.v/l,4)-Math.pow(Math.max(0,c)/Math.max(1,s),2));if(h=Et(h,-7,1.8),t.v=Math.max(0,t.v+h*i+t.pushV*i),t.pushV*=Math.exp(-i*3),t.braking=h<-1.2,t.cool-=i,t.cool<0&&t.kind!=="truck"){t.cool=Fe(6,16);let p=t.lane+(s<40?_t()<.5?1:-1:_t()<.3?-1:0);if(p!==t.lane&&p>=0&&p<n){let v=V.laneCenter(V.idxOf(t.s),p);!e.some(y=>y!==t&&Math.abs(y.d-v)<2.4&&Math.abs(Or(y.s-t.s))<22)&&!(Math.abs(R.d-v)<2.4&&Math.abs(Or(R.s-t.s))<25)&&(t.lane=p)}}t.s=(t.s+t.v*i)%V.L;let u=V.idxOf(t.s),f=V.laneCenter(u,t.lane),d=t.d;t.d+=Et(f-t.d,-1.6*i,1.6*i)+t.pushD*i,t.pushD*=Math.exp(-i*4);let g=V.W[u];t.d=Et(t.d,-g/2+t.T.Wd/2+.3,g/2-t.T.Wd/2-.3),t.yawOff=Xe(t.yawOff,-Math.atan2((t.d-d)/Math.max(i,.001),Math.max(t.v,3)),.2);let _=V.at(t.s,t.d,$v),m=Math.atan2(V.T[u*3],V.T[u*3+2]);t.mesh.position.copy(_),t.mesh.rotation.set(-Math.atan(V.T[u*3+1]/Math.hypot(V.T[u*3],V.T[u*3+2])),m+t.yawOff,0,"YXZ"),t.x=_.x,t.z=_.z,t.yaw=m}Xn.tailMat.emissiveIntensity=gi.night*2.2+.4,Jv()}function Jv(){let i=Math.sin(R.psi),e=Math.cos(R.psi),t=yt.halfW,n=Math.max(3,Math.round(yt.halfL*2/(t*1.6))),s=[];for(let r=0;r<n;r++)s.push([-yt.halfL+t+(yt.halfL*2-2*t)*r/(n-1),t]);for(let r of Xn.cars){if(!r.active)continue;let o=r.x-R.x,a=r.z-R.z;if(o*o+a*a>225)continue;let l=r.yaw,c=Math.sin(l),h=Math.cos(l),u=r.T.Wd/2,f=Math.max(2,Math.round(r.T.L/(r.T.Wd*.9)));for(let[d,g]of s){let _=R.x+i*d,m=R.z+e*d;for(let p=0;p<f;p++){let v=-r.T.L/2+u+(r.T.L-2*u)*(p/(f-1)),x=r.x+c*v,y=r.z+h*v,E=_-x,b=m-y,T=Math.hypot(E,b),A=g+u;if(T>=A||T<1e-4)continue;E/=T,b/=T;let M=A-T,S=yt.m,I=r.T.mass,k=I/(S+I);R.x+=E*M*k,R.z+=b*M*k,r.pushD+=-(E*V.R[V.idxOf(r.s)*3]+b*V.R[V.idxOf(r.s)*3+2])*M*(1-k)*30;let N=c*r.v,z=h*r.v,Z=(R.vx-N)*E+(R.vz-z)*b;if(Z<0){let W=-1.25*Z/(1/S+1/I);R.vx+=W/S*E,R.vz+=W/S*b,r.v=Math.max(0,r.v-W/I*(E*c+b*h)),r.pushD+=-W/I*(E*V.R[V.idxOf(r.s)*3]+b*V.R[V.idxOf(r.s)*3+2])*2;let U=-E*g,B=-b*g,J=d+(U*i+B*e),ue=U*e-B*i,Te=W*(E*i+b*e),Ge=W*(E*e-b*i);R.r+=(J*Ge-ue*Te)/yt.Iz*.5,Re.onCrash(Math.abs(Z))}}}}}var ei=!0,he={on:ei,status:ei?"loading":"off",user:null,uid:null,name:"",chips:null,cars:["ae"],joined:!1,casino:null,drive:null,room:null,peers:new Map,offset:0,sendT:0,listeners:[],err:""},Pn=()=>{for(let i of he.listeners)try{i()}catch(e){console.error(e)}},zo=i=>!ei||Bi(i).price===0||he.cars.includes(i);async function jv(){if(ei)try{let i="https://www.gstatic.com/firebasejs/12.19.0/",e=l=>new URL("./"+l+new URL(import.meta.url).search,import.meta.url).href,[{initializeApp:t},n,s,r,o]=await Promise.all([import(i+"firebase-app.js"),import(i+"firebase-auth.js"),import(e("firebase-config.js")),import(e("net.js")),import(e("server-config.js"))]);he.DRIVE_URL=o.SERVER_URL.replace(/\/ws$/,"/drive");let a=n.getAuth(t(s.firebaseConfig));he.login=async()=>{let l=new n.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{await n.signInWithPopup(a,l)}catch(c){if(c&&(c.code==="auth/popup-blocked"||c.code==="auth/operation-not-supported-in-this-environment"))await n.signInWithRedirect(a,l);else throw c}},he.logout=()=>(Vl(),n.signOut(a)),n.onAuthStateChanged(a,l=>{if(he.user=l,he.casino&&(he.casino.close(),he.casino=null),!l){he.status="signedout",he.uid=null,he.chips=null,he.cars=["ae"],Vl(),Pn();return}he.status="connecting",Pn(),he.getToken=()=>l.getIdToken(),he.casino=r.connect({getToken:he.getToken,onReady:(c,h)=>{he.uid=h,Np(c.players&&c.players[h]),he.status="online",Pn()},onBatch:c=>{let h=!1;for(let u of c)u.type==="player"&&u.uid===he.uid&&(Np(u.p),h=!0);h&&Pn()},onStatus:(c,h)=>{!c&&he.status==="online"&&(he.status="connecting",Pn()),h&&(he.err=h,Pn())}})})}catch(i){console.error(i),he.status="error",he.err="\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F",Pn()}}function Np(i){he.joined=!!i,i&&(he.chips=i.chips,he.name=i.name||"",he.cars=["ae",...Array.isArray(i.cars)?i.cars:[]])}async function Qv(i){let e=await he.casino.call("carBuy",{car:i});he.cars=["ae",...e.cars],he.chips=e.chips,Pn()}function gf(i){if(!ei||!he.getToken)return;Vl(),he.room=i,he.leaving=!1;let e;try{e=new WebSocket(he.DRIVE_URL+"?room="+encodeURIComponent(i))}catch{he.err="\u90E8\u5C4B\u306B\u3064\u306A\u304C\u3089\u306A\u304B\u3063\u305F",Pn();return}he.drive=e,he.roomState="connecting",Pn(),e.onopen=async()=>{try{let t=await he.getToken();e.send(JSON.stringify({type:"auth",token:t,name:he.name||"\u30C9\u30E9\u30A4\u30D0\u30FC",car:zp.car,paint:zp.paint}))}catch{e.close()}},e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.now&&(he.offset=Xe(he.offset||n.now-Date.now(),n.now-Date.now(),.1)),eM(n)},e.onclose=()=>{he.drive===e&&(he.drive=null,he.roomState="off",jp(),Pn(),he.room===i&&!he.leaving&&setTimeout(()=>{he.room===i&&!he.drive&&gf(i)},2500))}}function Vl(){he.leaving=!0;let i=he.drive;if(he.drive=null,he.room=null,he.roomState="off",i)try{i.close()}catch{}jp(),Pn()}function Gr(i){he.drive&&he.drive.readyState===1&&he.roomState==="in"&&he.drive.send(JSON.stringify(i))}function eM(i){if(i.type==="welcome"){he.roomState="in",he.uid=i.you;for(let e of i.peers)ef(e);i.race&&Up(i.race,!0),Pn()}else if(i.type==="join")ef(i.peer),Yt(Kl(i.peer.name)+" \u304C\u6765\u305F","#9fe0ff",1.6),Pn();else if(i.type==="leave")lf(i.uid),Pn();else if(i.type==="st"){let e=he.peers.get(i.u);e&&(e.snaps.push({t:i.now,s:i.p}),e.snaps.length>30&&e.snaps.shift())}else if(i.type==="meta"){let e=he.peers.get(i.u);e&&(e.car!==i.car||e.paint!==i.paint)&&(lf(i.u),ef({uid:i.u,name:i.name,car:i.car,paint:i.paint}))}else i.type==="race"?Up(i.race,!1):i.type==="result"?cf(i):i.type==="error"&&Yt(String(i.error||"\u30A8\u30E9\u30FC").slice(0,40),"#ff8a7a",2)}var Kl=i=>String(i||"\u30C9\u30E9\u30A4\u30D0\u30FC").slice(0,12);function tM(i){let[e,t]=Ot(256,64);t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.roundRect?t.roundRect(2,8,252,48,14):t.rect(2,8,252,48),t.fill(),t.fillStyle="#fff",t.font='700 32px "Zen Kaku Gothic New","Hiragino Sans",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(Kl(i),128,33);let n=new ka(new vo({map:Ft(e,!1),depthTest:!1,transparent:!0,fog:!1}));return n.scale.set(2.4,.6,1),n.renderOrder=10,n}function ef(i){if(!i||i.uid===he.uid||he.peers.has(i.uid))return;let e=Vp(i.car,i.paint||0,{noLights:!0});Kt.add(e.root);let t=tM(i.name);t.position.y=Bi(i.car).look.kind==="bus"?4:2.2,e.root.add(t),he.peers.set(i.uid,{uid:i.uid,name:Kl(i.name),car:i.car,paint:i.paint||0,veh:e,snaps:[],spec:Bi(i.car).spec,x:1e9,z:1e9,yaw:0,vx:0,vz:0,s:0})}function lf(i){let e=he.peers.get(i);e&&(Xp(e.veh),he.peers.delete(i))}function jp(){for(let i of[...he.peers.keys()])lf(i)}var nM=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t};function iM(i){if(!he.peers.size)return;let e=Date.now()+he.offset-140;for(let t of he.peers.values()){let n=t.snaps;if(!n.length){t.veh.root.visible=!1;continue}t.veh.root.visible=!0;let s=n[0],r=n[n.length-1];for(let x=0;x<n.length-1;x++)if(n[x].t<=e&&n[x+1].t>=e){s=n[x],r=n[x+1];break}let o;if(e>=r.t){let x=Math.min(.3,(e-r.t)/1e3);o=r.s.slice(),o[0]+=o[4]*x,o[2]+=o[5]*x}else{let x=Et((e-s.t)/Math.max(1,r.t-s.t),0,1);o=s.s.map((y,E)=>E===3?nM(y,r.s[3],x):Xe(y,r.s[E],x))}let[a,l,c,h,u,f,d,g,_,m]=o,p=t.veh.root;p.position.set(a,l,c),p.rotation.set(0,h,0);let v=Math.hypot(u,f);for(let x of t.veh.wheels)x.spin.rotation.x+=v/t.spec.rw*i,x.front&&(x.steer.rotation.y=d);Wp(t.veh,m>.5?1:0,(m>.5?1.2:.08)+_*4.5);for(let x of t.veh.pods)x.rotation.x=m>.5?-(x.userData.open||.7):0;t.x=a,t.z=c,t.yaw=h,t.vx=u,t.vz=f,t.s=o[10]}}function sM(i){he.roomState==="in"&&(he.sendT-=i,!(he.sendT>0)&&(he.sendT=1/12,Gr({type:"st",p:[R.x,R.y,R.z,R.psi,R.vx,R.vz,R.delta,Math.min(R.rpm,19999),R.brk,nt&&nt.lightsOn?1:0,R.s,R.gear]})))}function rM(){if(!he.peers.size||Ue.ghost)return;let i=Math.sin(R.psi),e=Math.cos(R.psi),t=yt.halfL,n=yt.halfW,s=[-t+n,0,t-n];for(let r of he.peers.values()){let o=r.x-R.x,a=r.z-R.z;if(o*o+a*a>400)continue;let l=r.spec,c=Math.sin(r.yaw),h=Math.cos(r.yaw),u=l.halfW,f=Math.max(2,Math.round(l.halfL*2/(l.halfW*1.8)));for(let d of s){let g=R.x+i*d,_=R.z+e*d;for(let m=0;m<f;m++){let p=-l.halfL+u+(l.halfL*2-2*u)*(m/(f-1)),v=g-(r.x+c*p),x=_-(r.z+h*p),y=Math.hypot(v,x),E=n+u;if(y>=E||y<1e-4)continue;v/=y,x/=y;let b=E-y,T=l.m/(yt.m+l.m);R.x+=v*b*T,R.z+=x*b*T;let A=(R.vx-r.vx)*v+(R.vz-r.vz)*x;if(A<0){let M=-1.25*A/(1/yt.m+1/l.m);R.vx+=M/yt.m*v,R.vz+=M/yt.m*x;let S=d-(v*i+x*e)*n,I=-(v*e-x*i)*n;R.r+=(S*M*(v*e-x*i)-I*M*(v*i+x*e))/yt.Iz*.5,Re.onCrash(Math.abs(A))}}}}}var En={cur:null};function Up(i,e){if(!i||!Array.isArray(i.grid))return;let t=i.grid.indexOf(he.uid);if(En.cur={id:i.id,startAt:i.startAt,laps:i.laps,grid:i.grid,me:t>=0,cross:0,done:!1,results:i.results||[],placed:!1,t:0},t<0){Yt("\u30EC\u30FC\u30B9\u304C\u59CB\u307E\u3063\u305F\uFF08\u53C2\u52A0\u306F\u6B21\u304B\u3089\uFF09","#ffb347",2.5);return}if(e&&Date.now()+he.offset>i.startAt){En.cur.me=!1;return}let n=Math.floor(t/2),s=t%2,r=V.L-45-n*11;zs(r,V.laneCenter(V.idxOf(r),Math.min(s,V.LN[V.idxOf(r)]-1))),En.cur.placed=!0,qt.init=!1,He("results").style.display="none",Re.state==="menu"&&jl(!0),Re.state==="pause"&&Hs(!1)}function oM(){let i=En.cur;return i&&i.me&&!i.done&&Date.now()+he.offset<i.startAt}function aM(i,e){let t=En.cur;if(!t||!t.me){He("count").style.opacity=0;return}let n=Date.now()+he.offset,s=(t.startAt-n)/1e3,r=He("count");s>0?(r.style.opacity=1,r.textContent=s>3?"\u307E\u3082\u306A\u304F\u30B9\u30BF\u30FC\u30C8":String(Math.ceil(s))):s>-1.2?(r.style.opacity=1,r.textContent="GO!"):r.style.opacity=0,!(s>0||t.done)&&(t.t=-s,e&&(t.cross++,t.cross>t.laps?(t.done=!0,Gr({type:"fin",id:t.id,time:t.t}),Yt("\u30B4\u30FC\u30EB "+mi(t.t),"#ffb347",3)):t.cross>1&&Yt("\u30E9\u30C3\u30D7 "+(t.cross-1)+" / "+t.laps,"#fff",1.5)))}function cf(i){let e=En.cur;if(!e||e.id!==i.id)return;e.results=i.results;let t=He("results");t.style.display="block",t.innerHTML="";let n=document.createElement("div");n.className="rh",n.textContent=`\u30EC\u30FC\u30B9\u7D50\u679C\uFF08${i.results.length}/${i.total}\u4EBA\u30B4\u30FC\u30EB\uFF09`,t.appendChild(n),i.results.forEach((s,r)=>{let o=document.createElement("div");o.className="rr"+(s.uid===he.uid?" me":"");let a=document.createElement("b");a.textContent=r+1+"\u4F4D";let l=document.createElement("span");l.textContent=Kl(s.name);let c=document.createElement("span");c.className="num",c.textContent=mi(s.time),o.append(a,l,c),t.appendChild(o)}),clearTimeout(cf.t),cf.t=setTimeout(()=>{t.style.display="none"},12e3)}var yn={ctx:null,on:!1,init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}let i;try{i=new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ctx=i;let e=i.createGain();e.gain.value=Ue.sound?.7:0,e.connect(i.destination),this.master=e;let t=i.createConvolver(),n=i.sampleRate*2.2,s=i.createBuffer(2,n,i.sampleRate);for(let N=0;N<2;N++){let z=s.getChannelData(N);for(let Z=0;Z<n;Z++)z[Z]=(Math.random()*2-1)*Math.pow(1-Z/n,3.2)}t.buffer=s;let r=i.createGain();r.gain.value=0,t.connect(r),r.connect(e),this.wet=r;let o=i.createGain();o.connect(e),o.connect(t),this.bus=o;let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let N=0;N<l.length;N++)l[N]=Math.random()*2-1;this.nb=a;let c=()=>{let N=i.createBufferSource();return N.buffer=a,N.loop=!0,N.start(),N},h=i.createWaveShaper(),u=new Float32Array(1024);for(let N=0;N<1024;N++){let z=N/512-1;u[N]=Math.tanh(z*2.6)}h.curve=u;let f=i.createBiquadFilter();f.type="lowpass",f.Q.value=2.2;let d=i.createGain();d.gain.value=0;let g=i.createGain();g.gain.value=.35;let _=(N,z)=>{let Z=i.createOscillator();Z.type=N;let G=i.createGain();return G.gain.value=z,Z.connect(G),G.connect(g),Z.start(),Z};this.o1=_("sawtooth",.55),this.o2=_("square",.35),this.o3=_("sawtooth",.22),this.o4=_("triangle",.4),g.connect(h),h.connect(f),f.connect(d),d.connect(o),this.elp=f,this.eg=d;let m=c(),p=i.createBiquadFilter();p.type="bandpass",p.Q.value=1.2;let v=i.createGain();v.gain.value=0,m.connect(p),p.connect(v),v.connect(o),this.ibp=p,this.ig=v;let x=c(),y=i.createBiquadFilter();y.type="bandpass",y.Q.value=7,y.frequency.value=1150;let E=i.createBiquadFilter();E.type="bandpass",E.Q.value=9,E.frequency.value=1750;let b=i.createGain();b.gain.value=0,x.connect(y),x.connect(E),y.connect(b),E.connect(b),b.connect(o),this.tg=b,this.t1=y,this.t2=E;let T=c(),A=i.createBiquadFilter();A.type="lowpass",A.frequency.value=700;let M=i.createGain();M.gain.value=0,T.connect(A),A.connect(M),M.connect(o),this.wg=M;let S=c(),I=i.createBiquadFilter();I.type="lowpass",I.frequency.value=110;let k=i.createGain();k.gain.value=0,S.connect(I),I.connect(k),k.connect(o),this.rg=k,this.on=!0},burst(i,e,t,n="lowpass"){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();r.buffer=this.nb;let o=s.createBiquadFilter();o.type=n,o.frequency.value=e;let a=s.createGain(),l=s.currentTime;a.gain.setValueAtTime(t,l),a.gain.exponentialRampToValueAtTime(.001,l+i),r.connect(o),o.connect(a),a.connect(this.bus),r.start(l,Math.random()),r.stop(l+i+.05)},shift(){this.burst(.08,900,.25,"bandpass")},crash(i){this.burst(.5+Math.min(i,20)*.03,600,Math.min(1.2,.15+i*.06)),this.burst(.2,2500,Math.min(.5,i*.03),"highpass")},pop(){this.burst(.07,700+Math.random()*500,.5+Math.random()*.4)},setMute(i){this.master&&(this.master.gain.value=i?0:.7)},update(i,e){if(!this.on)return;let t=this.ctx.currentTime,n=.04,s=R.rpm,r=s/60*yt.cyl/2,o=s/yt.redline;this.o1.frequency.setTargetAtTime(r,t,.012),this.o2.frequency.setTargetAtTime(r*.5,t,.012),this.o3.frequency.setTargetAtTime(r*2.01,t,.012),this.o4.frequency.setTargetAtTime(r*1.5,t,.012);let a=R.thr;this.elp.frequency.setTargetAtTime(280+a*2600+o*2400,t,n),this.eg.gain.setTargetAtTime(.16+a*.3+o*.18-(R.limiter>0?.15:0),t,.02),this.ibp.frequency.setTargetAtTime(r*3.2,t,n),this.ig.gain.setTargetAtTime(a*o*.22,t,n);let l=Math.hypot(R.vx,R.vz);this.tg.gain.setTargetAtTime(R.skid*.32,t,.05),this.t1.frequency.setTargetAtTime(950+R.slipR*500,t,.1),this.t2.frequency.setTargetAtTime(1600+R.slipF*600,t,.1),this.wg.gain.setTargetAtTime(Math.min(.5,(l/55)**2*.35),t,.1),this.rg.gain.setTargetAtTime(Math.min(.6,l*.012),t,.1),this.wet.gain.setTargetAtTime(e*.55,t,.2),this._lastThr>.7&&R.thr<.3&&o>.68&&yt.m<5e3&&Math.random()<.6&&(this.pop(),setTimeout(()=>this.pop(),70+Math.random()*90)),this._lastThr=R.thr}},Vo={day:{sun:[-.38,.84,.4],sunCol:16773600,sunI:3.6,hs:14017263,hg:7037525,hI:.95,top:3042754,hor:12901359,bot:6975344,sky:16773328,size:35e-5,stars:0,glow:0,fog:12176345,fogD:21e-5,exp:.95,night:0,lamps:.04,win:0,lit:.12,bloom:.1,clouds:.75,moon:0,env:1,shadow:!0},dusk:{sun:[-.93,.075,.36],sunCol:16752990,sunI:2.6,hs:8158896,hg:3811876,hI:.75,top:1912670,hor:16750168,bot:2761256,sky:16747072,size:7e-4,stars:.12,glow:.12,fog:10517620,fogD:27e-5,exp:1.05,night:.55,lamps:.75,win:.6,lit:.55,bloom:.45,clouds:.65,moon:0,env:.9,shadow:!0},night:{sun:[.32,.72,-.5],sunCol:9347792,sunI:.22,hs:1844546,hg:789002,hI:.42,top:132364,hor:1448492,bot:460554,sky:10531032,size:12e-5,stars:1,glow:.32,fog:1053468,fogD:3e-4,exp:1.25,night:1,lamps:1,win:1,lit:1,bloom:.55,clouds:0,moon:1,env:.55,shadow:!1}},gi={night:1,tunnelF:0},jt,xi,Wl=[],Tn,Bo,Xl,Ll=null;function lM(){jt=new Ir(16777215,3),jt.castShadow=!0,jt.shadow.bias=-4e-4,jt.shadow.normalBias=.04,Kt.add(jt,jt.target),xi=new cl(12375024,6116680,1),Kt.add(xi);for(let i=0;i<8;i++){let e=new Ds(16757866,0,42,1.05,.75,1.5);e.visible=!1,e.shadow.mapSize.set(512,512),e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.05,Kt.add(e,e.target),Wl.push(e)}}function Qp(){let i=ms[Ue.quality];nt&&nt.headL.forEach((e,t)=>{e.castShadow=i.headShadow&&t===0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.5,e.shadow.camera.far=80,e.shadow.bias=-6e-4,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function xf(){let i=ms[Ue.quality];nn.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pr)),nn.shadowMap.type=i.soft?dl:fl,jt.shadow.mapSize.set(i.shadow,i.shadow),jt.shadow.map&&(jt.shadow.map.dispose(),jt.shadow.map=null);let e=i.shadow>=4096?115:i.shadow>=2048?95:70;Object.assign(jt.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:1200}),jt.shadow.camera.updateProjectionMatrix(),jt.userData.ext=e,Wl.forEach((t,n)=>{t.visible=n<i.lampLights,t.castShadow=n<i.lampShadows,t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),Qp(),xt.far=i.far,xt.updateProjectionMatrix(),Kt.fog&&(Kt.fog.density=Vo[Ue.tod].fogD*(i.far<3e3?1.5:1)),hM(),Yl(),Xn.cars.length&&Go(),nn.shadowMap.needsUpdate=!0,Kt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.needsUpdate=!0)})}var cM={uniforms:{tDiffuse:{value:null},uAmt:{value:.35},uAb:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmt, uAb; varying vec2 vUv;
    void main(){ vec2 c = vUv-0.5; float r = dot(c,c);
      vec3 col; col.r = texture2D(tDiffuse, vUv - c*uAb*r).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*uAb*r).b;
      col *= 1.0 - uAmt*smoothstep(0.08, 0.6, r);
      gl_FragColor = vec4(col,1.0); }`};function hM(){let i=ms[Ue.quality];if(Tn&&(Tn.renderTarget1.dispose(),Tn.renderTarget2.dispose(),Tn=null),!i.bloom)return;let e=new gn(innerWidth,innerHeight,{type:Gn,samples:i.aa?4:0,stencilBuffer:!0});Tn=new bl(nn,e),Tn.addPass(new wl(Kt,xt)),Bo=new Nr(new ge(innerWidth/2,innerHeight/2),.5,.45,1.6),Tn.addPass(Bo),Xl=new Dr(cM),Tn.addPass(Xl),Tn.addPass(new El),Bo.strength=Vo[Ue.tod].bloom}function ko(){let i=Vo[Ue.tod],e=ye(...i.sun).normalize();jt.userData.dir=e,jt.color.set(i.sunCol),jt.intensity=i.sunI,jt.castShadow=i.shadow,xi.color.set(i.hs),xi.groundColor.set(i.hg),xi.userData.base=i.hI,xi.userData.col=new Ee(i.hs);let t=tn.mat.uniforms;t.uTop.value.set(i.top),t.uHor.value.set(i.hor),t.uBot.value.set(i.bot),t.uSunDir.value.copy(e),t.uSunCol.value.set(i.sky),t.uSunSize.value=i.size,t.uStars.value=i.stars,t.uGlow.value=i.glow,t.uMoon.value=i.moon,t.uClouds.value=i.clouds,Kt.fog=new za(i.fog,i.fogD*(ms[Ue.quality].far<3e3?1.5:1)),nn.toneMappingExposure=i.exp,gi.night=i.night;let n=tt.mats;n.lampHead.color.setScalar(.15+i.lamps*.85),n.pool.opacity=i.lamps*.55,n.city.emissiveIntensity=i.win*.9,n.reflector.color.setRGB(.6+i.night*1.6,.35+i.night*.8,.02),n.cableLight.color.setScalar(.3+i.lamps*2.5),n.line.emissive.setScalar(.02+i.night*.05),tt.uniforms.uLit.value=i.lit,tt.uniforms.uWin.value=i.win*.85,(tt.signMats||[]).forEach(s=>{s.emissiveMap=s.map,s.emissiveIntensity=i.night*.32,s.needsUpdate=!0}),tn.envLights.visible=i.night>.3,tn.envLights.children.forEach(s=>{s.material.color.setRGB(3,1.8,.9).multiplyScalar(i.night)}),Ll&&Ll.dispose(),Ll=tn.pmrem.fromScene(tn.envScene,.02,.1,1e3),Kt.environment=Ll.texture,Kt.environmentIntensity=i.env,Bo&&(Bo.strength=i.bloom),nt&&(nt.lightsAuto=i.night>.3),tt.paGlass&&(tt.paGlass.emissiveIntensity=.15+i.win*1.3),tt.vend&&(tt.vend.material.emissiveIntensity=.15+i.night*1.4),tt.paLights&&(tt.paLights.emissiveIntensity=i.night*2.2)}var ql=class{constructor(e,t,n){this.max=e,this.i=0;let s=new Nt;this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.dur=new Float32Array(e).fill(1),this.size=new Float32Array(e),this.grow=new Float32Array(e),s.setAttribute("position",new Ht(this.pos,3)),s.setAttribute("aLife",new Ht(this.life,1)),s.setAttribute("aSize",new Ht(this.size,1)),this.mat=new Jt({transparent:!0,depthWrite:!1,blending:n?Ts:Ji,fog:!0,uniforms:{uCol:{value:new Ee(n?16752704:12567236)},uScale:{value:innerHeight/2},uLight:{value:1},...Oe.fog},vertexShader:`attribute float aLife; attribute float aSize; varying float vL; uniform float uScale;
        #include <fog_pars_vertex>
        void main(){ vL = aLife; vec4 mvPosition = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mvPosition; gl_PointSize = aLife > 0.0 ? aSize*uScale/(-mvPosition.z) : 0.0;
        #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uCol; uniform float uLight; varying float vL;
        #include <fog_pars_fragment>
        void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); if(r>0.5) discard; float a = smoothstep(0.5,0.0,r) * vL;
        gl_FragColor = vec4(uCol*uLight, a*${n?"1.0":"0.38"});
        #include <fog_fragment>
        }`}),this.pts=new Tr(s,this.mat),this.pts.frustumCulled=!1,Kt.add(this.pts)}emit(e,t,n,s,r,o,a,l,c=1){let h=this.i=(this.i+1)%this.max;this.pos.set([e,t,n],h*3),this.vel.set([s,r,o],h*3),this.life[h]=1,this.dur[h]=l,this.size[h]=a,this.grow[h]=c}update(e,t=0){for(let s=0;s<this.max;s++){if(this.life[s]<=0)continue;this.life[s]-=e/this.dur[s],this.vel[s*3+1]-=t*e;let r=Math.exp(-e*1.5);this.vel[s*3]*=r,this.vel[s*3+2]*=r,this.pos[s*3]+=this.vel[s*3]*e,this.pos[s*3+1]+=this.vel[s*3+1]*e,this.pos[s*3+2]+=this.vel[s*3+2]*e,this.size[s]+=this.grow[s]*e}let n=this.pts.geometry;n.attributes.position.needsUpdate=n.attributes.aLife.needsUpdate=n.attributes.aSize.needsUpdate=!0}},fn={max:2400,i:0,last:[null,null]};function uM(){fn.mesh=new Ps(new Ut(.2,1).rotateX(-Math.PI/2),new Xt({color:0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),fn.max);let i=new Lt;i.scale.set(0,0,0),i.updateMatrix();for(let e=0;e<fn.max;e++)fn.mesh.setMatrixAt(e,i.matrix);fn.mesh.frustumCulled=!1,Kt.add(fn.mesh),fn.o=new Lt}function fM(i,e){let t=fn.last[i];if(!(t&&e.distanceTo(t)<.45)){if(t&&e.distanceTo(t)<2.5){let n=fn.o;n.position.copy(t).lerp(e,.5),n.position.y+=.02,n.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0),n.scale.set(1,1,e.distanceTo(t)+.04),n.updateMatrix(),fn.mesh.setMatrixAt(fn.i,n.matrix),fn.i=(fn.i+1)%fn.max,fn.mesh.instanceMatrix.needsUpdate=!0}fn.last[i]=e.clone()}}var nt=null,Vr,$l,Re={state:"loading",camMode:0,shake:0,lightsManual:null,lap:{t:0,running:!1,best:null,last:null,sec:[],bestSec:[],cp:0},drift:{cur:0,mul:1,t:0,idle:0,total:0,best:0},prevS:0,msgT:0,zone:-1,wrong:0,time:0,onCrash(i){i>2&&(Re.shake=Math.min(1,Re.shake+i*.05),yn.crash(i)),i>4&&Re.drift.cur>0&&(Re.drift.cur=0,Re.drift.mul=1,Re.drift.t=0,Yt("\u30C9\u30EA\u30D5\u30C8\u5931\u6557","#ff6b5b"))}};function Yt(i,e="#fff",t=1.8){let n=He("msg");n.textContent=i,n.style.color=e,n.style.opacity=1,Re.msgT=t}var mi=i=>{if(i==null)return"--:--.---";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)},_n={};addEventListener("keydown",i=>{if(i.repeat){_n[i.code]=!0;return}if(_n[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),Re.state==="run")(i.code==="KeyE"||i.code==="ShiftLeft")&&Wr(1),(i.code==="KeyQ"||i.code==="ControlLeft")&&Wr(-1),i.code==="KeyC"&&(Re.camMode=(Re.camMode+1)%4),i.code==="KeyH"&&Ho(),i.code==="KeyR"&&dM(),i.code==="KeyT"&&hf(),i.code==="KeyM"&&(Ue.sound=!Ue.sound,yn.setMute(!Ue.sound),ds()),i.code==="KeyF"&&Jl(),(i.code==="Escape"||i.code==="KeyP")&&Hs(!0);else if(Re.state==="pause"&&(i.code==="Escape"||i.code==="KeyP"))Hs(!1);else if(Re.state==="photo"){if(He("shot").classList.contains("on")){i.code==="Escape"&&yf();return}(i.code==="Escape"||i.code==="KeyF")&&e0(),(i.code==="Space"||i.code==="Enter")&&_f(),i.code==="KeyH"&&Ho(),i.code==="KeyT"&&hf(),i.code==="KeyU"&&He("photo").classList.toggle("clean")}});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});function Wr(i){if(Ue.trans==="mt"){if(R.gear+i===1&&i<0&&R.u>2)return;of(i)}}function Ho(){let i=nt.lightsOn;Re.lightsManual=!i}function hf(){let i=["day","dusk","night"];Ue.tod=i[(i.indexOf(Ue.tod)+1)%3],Re.lightsManual=null,ko(),ds(),Mf(),Yt({day:"\u663C",dusk:"\u5915\u65B9",night:"\u591C"}[Ue.tod])}function dM(){let i=R.s;zs(i+2,V.laneCenter(V.idxOf(i),0)),Yt("\u30EA\u30BB\u30C3\u30C8"),Re.drift.cur=0}var It={steer:0,gas:0,brk:0,hb:0,active:!1,sid:null,sx:0};function pM(){let i=He("steerzone"),e=He("steerknob");i.addEventListener("pointerdown",s=>{It.sid=s.pointerId,It.sx=s.clientX,i.setPointerCapture(s.pointerId),e.style.left=s.clientX+"px",e.style.bottom=innerHeight-s.clientY+"px"}),i.addEventListener("pointermove",s=>{s.pointerId===It.sid&&(It.steer=Et((It.sx-s.clientX)/90,-1,1),e.style.transform=`translate(calc(-50% + ${-It.steer*60}px),50%)`)});let t=s=>{s.pointerId===It.sid&&(It.sid=null,It.steer=0,e.style.transform="translate(-50%,50%)")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);let n=(s,r,o)=>{let a=He(s);a.addEventListener("pointerdown",c=>{c.preventDefault(),a.classList.add("dn"),r();try{a.setPointerCapture(c.pointerId)}catch{}});let l=c=>{a.classList.remove("dn"),o&&o()};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l)};n("t_gas",()=>It.gas=1,()=>It.gas=0),n("t_brk",()=>It.brk=1,()=>It.brk=0),n("t_hb",()=>It.hb=1,()=>It.hb=0),n("t_up",()=>Wr(1)),n("t_dn",()=>Wr(-1)),n("t_cam",()=>Re.camMode=(Re.camMode+1)%4),n("t_pause",()=>Hs(!0)),n("t_light",()=>Ho()),n("t_photo",()=>Jl())}var mt={yaw:0,pitch:.18,dist:6,prev:"run",ptr:new Map,pinch:0,url:null,blob:null};function Jl(){if(Re.state!=="run"&&Re.state!=="pause")return;mt.prev="run",Re.state==="pause"&&(He("menu").style.display="none"),Re.state="photo";let i=nt.C.look;mt.yaw=R.psi+.75,mt.pitch=.16,mt.dist=2.6+i.L*.9,He("hud").classList.remove("on"),He("touch").classList.remove("on"),He("photo").classList.add("on");for(let e in _n)_n[e]=!1;It.gas=It.brk=It.hb=0,It.sid=null,It.steer=0,yn.ctx&&!he.peers.size&&yn.ctx.suspend()}function e0(){Re.state==="photo"&&(yf(),He("photo").classList.remove("on"),He("hud").classList.add("on"),Hp&&He("touch").classList.add("on"),Re.state="run",qt.init=!1,yn.ctx&&Ue.sound&&yn.ctx.resume())}function mM(){let i=He("photo");i.addEventListener("pointerdown",t=>{if(t.target===i){try{i.setPointerCapture(t.pointerId)}catch{}mt.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now()}),mt.pinch=0}}),i.addEventListener("pointermove",t=>{let n=mt.ptr.get(t.pointerId);if(n){if(mt.ptr.size===1)mt.yaw-=(t.clientX-n.x)*.008,mt.pitch=Et(mt.pitch+(t.clientY-n.y)*.005,-.05,1.35);else if(mt.ptr.size===2){let[s,r]=[...mt.ptr.values()],o=Object.assign({},n);n.x=t.clientX,n.y=t.clientY;let a=Math.hypot(s.x-r.x,s.y-r.y);mt.pinch&&(mt.dist=Et(mt.dist*mt.pinch/Math.max(a,1),2.2,22)),mt.pinch=a;return}n.x=t.clientX,n.y=t.clientY}});let e=t=>{let n=mt.ptr.get(t.pointerId);n&&t.type==="pointerup"&&mt.ptr.size===1&&i.classList.contains("clean")&&Math.hypot(t.clientX-n.x0,t.clientY-n.y0)<8&&performance.now()-n.t0<350&&i.classList.remove("clean"),mt.ptr.delete(t.pointerId),mt.pinch=0};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("wheel",t=>{t.preventDefault(),mt.dist=Et(mt.dist*Math.exp(t.deltaY*.0015),2.2,22)},{passive:!1}),He("p_back").onclick=()=>e0(),He("p_light").onclick=()=>Ho(),He("p_tod").onclick=()=>hf(),He("p_hud").onclick=()=>i.classList.add("clean"),He("p_shoot").onclick=()=>_f(),He("s_close").onclick=()=>yf(),He("s_save").onclick=()=>xM(),He("photobtn").onclick=()=>Jl()}function t0(){let i=nt.root.position,e=nt.C.look,t=(e.H||1.3)*.42,n=Math.cos(mt.pitch),s=mt.dist,r=Math.sin(mt.yaw),o=Math.cos(mt.yaw),a=n*s,l=i.y+t+Math.sin(mt.pitch)*s,c={i:0,f:0,s:0,d:0,y:0},h=V.idxOf(R.s),u=f=>{V.project(i.x+r*f,i.z+o*f,h,c);let d=c.i,g=c.d<0?V.W[d]/2+V.PADL[d]-.6:V.W[d]/2-.6;return Math.abs(c.d)<=g||l>c.y+5||V.TUN[d]&&!1};if(!u(a)){let f=0,d=a;for(let g=0;g<10;g++){let _=(f+d)/2;u(_)?f=_:d=_}a=f}xt.position.set(i.x+r*a,l,i.z+o*a),xt.position.y=Math.max(xt.position.y,i.y+.25),xt.lookAt(i.x,i.y+t,i.z),xt.clearViewOffset(),xt.fov=38,xt.updateProjectionMatrix()}function gM(){Tn?Tn.render():nn.render(Kt,xt)}function _f(){if(Re.state!=="photo"||He("shot").classList.contains("on"))return;let i=nn.getPixelRatio(),e=Math.min(2,Math.max(i,window.devicePixelRatio||1)),t=e!==i;t&&(nn.setPixelRatio(e),Yl()),t0(),gM(),ff.toBlob(s=>{if(t&&(nn.setPixelRatio(i),Yl()),!s){Yt("\u64AE\u5F71\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F","#ff6b5b");return}mt.blob=s,mt.url&&URL.revokeObjectURL(mt.url),mt.url=URL.createObjectURL(s),He("shotimg").src=mt.url,He("shot").classList.add("on"),He("s_save").hidden=!1,He("s_save").textContent="\u4FDD\u5B58\u3059\u308B"},"image/jpeg",.92);let n=He("flash");n.style.transition="none",n.style.opacity=.85,requestAnimationFrame(()=>{n.style.transition="opacity .35s",n.style.opacity=0}),yn.shutter&&yn.shutter()}function yf(){He("shot").classList.remove("on")}function Op(){let i=new Date,e=t=>String(t).padStart(2,"0");return"shutoko_"+i.getFullYear()+e(i.getMonth()+1)+e(i.getDate())+"_"+e(i.getHours())+e(i.getMinutes())+e(i.getSeconds())+".jpg"}async function xM(){if(!mt.blob)return;let i=He("s_save");if(window.claude&&window.claude.use)try{let e=await window.claude.use("downloads");if(e){await e.save({filename:Op(),data:mt.blob}),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F";return}}catch(e){let t=e&&e.code;if(t==="declined")return;if(t==="rate_limited"){i.textContent="\u5C11\u3057\u5F85\u3063\u3066\u3082\u3046\u4E00\u5EA6";return}if(t==="host_unavailable"){i.hidden=!0,He("stip").textContent="\u3053\u306E\u30A2\u30D7\u30EA\u3067\u306F\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u753B\u50CF\u3092\u9577\u62BC\u3057\u3059\u308B\u304B\u3001\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044";return}}try{let e=document.createElement("a");e.href=mt.url,e.download=Op(),document.body.appendChild(e),e.click(),e.remove(),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F"}catch{i.hidden=!0,He("stip").textContent="\u753B\u50CF\u3092\u9577\u62BC\u3057\u3057\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044"}}var Fp={prev:[]},tf=0;function _M(i){let e=_n.ArrowUp||_n.KeyW?1:0,t=_n.ArrowDown||_n.KeyS?1:0,n=_n.Space?1:0,s=_n.ArrowLeft||_n.KeyA?1:0,r=_n.ArrowRight||_n.KeyD?1:0,o=s-r;tf+=Et(o-tf,-i*(o===0?6:4.2),i*(o===0?6:4.2));let a=tf,l=!1,c=navigator.getGamepads?navigator.getGamepads():[];for(let h of c){if(!h)continue;let u=h.axes[0]||0;Math.abs(u)>.08&&(a=-Math.sign(u)*Math.pow((Math.abs(u)-.08)/.92,1.4),l=!0);let f=_=>h.buttons[_]?h.buttons[_].value||(h.buttons[_].pressed?1:0):0;e=Math.max(e,f(7)),t=Math.max(t,f(6)),n=Math.max(n,f(1)>.5?1:0,f(2)>.5?1:0);let d=Fp.prev,g=_=>f(_)>.5&&!(d[_]>.5);g(5)&&Wr(1),g(4)&&Wr(-1),g(3)&&(Re.camMode=(Re.camMode+1)%4),g(9)&&Hs(!0),g(0)&&Ue.trans,g(12)&&Ho(),Fp.prev=h.buttons.map(_=>_.value||(_.pressed?1:0));break}return(It.sid!=null||It.gas||It.brk)&&(It.sid!=null&&(a=It.steer,l=!0),e=Math.max(e,It.gas),t=Math.max(t,It.brk),n=Math.max(n,It.hb)),n=Math.max(n,It.hb),{thr:e,brk:t,hb:n,steer:a,analog:l}}var qt={yaw:0,pos:ye(),look:ye(),fov:62,init:!1},Cn=ye(),Uo=ye(),yM={i:0,f:0,s:0,d:0,y:0};function vM(i){let e=Math.hypot(R.vx,R.vz),t=ye(Math.sin(R.psi),0,Math.cos(R.psi)),n=nt.root.position;if(Re.state==="photo"&&!window.__CAMO){t0();return}if(window.__CAMO){let d=window.__CAMO,g=Math.sin(R.psi),_=Math.cos(R.psi);xt.position.set(n.x+_*d[0]+g*d[2],n.y+d[1],n.z-g*d[0]+_*d[2]),xt.lookAt(n.x,n.y+.6,n.z),xt.fov=d[3]||40,xt.updateProjectionMatrix();return}if(Re.state==="menu"){let d=R.psi+.7+Math.sin(performance.now()/1e3*.15)*.9,g=nt.C.look,_=2.8+g.L*.82;qt.pos.set(n.x+Math.sin(d)*_,n.y+.6+(g.H||1.3)*.5,n.z+Math.cos(d)*_),xt.position.copy(qt.pos),xt.lookAt(n.x,n.y+(g.H||1.3)*.4,n.z),xt.fov=42;let m=innerWidth,p=innerHeight;m>700?xt.setViewOffset(m,p,-m*.2,0,m,p):xt.clearViewOffset(),xt.updateProjectionMatrix(),qt.init=!1;return}let r=(e>4?Math.atan2(R.vx,R.vz):R.psi)-R.psi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let o=R.psi+(R.u>-1?r*.45:0)+(R.u<-1?Math.PI:0);qt.init||(qt.yaw=o,qt.init=!0);let a=o-qt.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;qt.yaw+=a*(1-Math.exp(-i*(Re.camMode>=2?30:6)));let l=ye(Math.sin(qt.yaw),0,Math.cos(qt.yaw)),c=60,h=ye(0,1,0),u=-Math.atan(R.grade);if(Re.camMode===0||Re.camMode===1){let d=nt.C.look,g=d.L,_=d.H||d.gh.roof,m=(Re.camMode===0?3.3:5.5)+g*.55,p=(Re.camMode===0?1:1.9)+_*.56;Cn.copy(n).addScaledVector(l,-m),Cn.y=n.y+p+R.grade*m*-1;let v=V.project(Cn.x,Cn.z,R.ti,yM),x=V.W[v.i],y=x/2+.2,E=-x/2-V.PADL[v.i]-.2;if(V.SEP1[v.i]>0){let M=-x/2,S=V.SEP0[v.i],I=V.SEP1[v.i];R.d>M-(S+I)/2?E=Math.max(E,M-S+.1):y=Math.min(y,M-I-.1)}let b=v.d>y?v.d-y:v.d<E?v.d-E:0;b&&(Cn.x-=V.R[v.i*3]*b,Cn.z-=V.R[v.i*3+2]*b);let T=v.y-V.surfDrop(v.i,Math.min(v.d-b,R.d));Cn.y=Math.max(Cn.y,T+1),V.TUN[v.i]&&(Cn.y=Math.min(Cn.y,v.y+5.4));let A=1-Math.exp(-i*12);qt.pos.lerp(Cn,A),qt.pos.distanceTo(Cn)>30&&qt.pos.copy(Cn),Uo.copy(n).addScaledVector(t,2.5+g*.1),Uo.y+=.5+_*.35,qt.look.copy(Uo),c=58+Math.min(e*3.6,220)*.075}else{let d=nt.C.look,g=d.kind==="bus",_=Re.camMode===2?[0,g?1.2:.55,d.L/2+.1]:g?[-.75,2.25,d.L/2-.9]:[-.33,d.gh.roof-.2,d.gh.z1*d.L/2-.15],m=nt.body.getWorldQuaternion(new kn);Cn.set(..._).applyQuaternion(m).add(n),qt.pos.copy(Cn),Uo.set(0,_[1]-.08,30).applyQuaternion(m).add(n),qt.look.copy(Uo),c=Re.camMode===2?66+e*.12:70}xt.position.copy(qt.pos);let f=Re.shake*.25+Math.min(1,e/70)*.012;xt.position.x+=(Math.random()-.5)*f,xt.position.y+=(Math.random()-.5)*f,xt.lookAt(qt.look),Re.camMode===3&&xt.rotateZ(-nt.body.rotation.z*.6),Re.shake*=Math.exp(-i*5),qt.fov=Xe(qt.fov,c,1-Math.exp(-i*3)),xt.fov=qt.fov,xt.updateProjectionMatrix(),nt.body.visible=Re.camMode!==3||!0}var Oo=ye();function MM(i){let e=nt.root;e.position.set(R.x,R.y,R.z),e.rotation.set(-Math.atan(R.grade),R.psi,0,"YXZ"),nt.body.rotation.z=Xe(nt.body.rotation.z,Et(R.ay*(yt.m>5e3?.011:.0075),-.08,.08),1-Math.exp(-i*6)),nt.body.rotation.x=Xe(nt.body.rotation.x,Et(-R.ax*.0045,-.05,.05),1-Math.exp(-i*6)),nt.body.position.y=-Math.abs(nt.body.rotation.z)*.3;for(let a of nt.wheels)a.spin.rotation.x+=(a.front?R.wf:R.wr)*i,a.front&&(a.steer.rotation.y=R.delta);let t=gi.tunnelF>.5,n=Re.lightsManual!=null?Re.lightsManual:nt.lightsAuto||t,s=nt.pods.length>0;nt.lightsOn=n,nt.popAngle=Xe(nt.popAngle,n?1:0,1-Math.exp(-i*7));for(let a of nt.pods)a.rotation.x=-(a.userData.open||.7)*nt.popAngle;let r=s?hs(.75,1,nt.popAngle):n?1:0;nt.headL.forEach(a=>{a.intensity=r*150,a.visible=r>.01}),Wp(nt,r,(n?1.2:.08)+R.brk*4.5),nt.M.rev.emissiveIntensity=R.gear===0?2.5:0,nt.tailGlow&&(nt.tailGlow.intensity=((n?1:0)+R.brk*3)*(.2+gi.night)*.6);let o=Math.hypot(R.vx,R.vz);if(R.skid>.25&&o>3){let a=Math.sin(R.psi),l=Math.cos(R.psi),c=nt.C.look,h=c.zc-c.wb/2,u=c.trR/2;for(let[f,d]of[[0,u],[1,-u]])Oo.set(R.x+l*d+a*h,R.y+.02,R.z-a*d+l*h),fM(f,Oo),R.slipR>.25&&Math.random()<R.skid*.9&&Vr.emit(Oo.x,Oo.y+.3,Oo.z,R.vx*.25+Fe(-1,1),Fe(.3,1.2),R.vz*.25+Fe(-1,1),.9,Fe(1.4,2.6),3.2)}else fn.last[0]=fn.last[1]=null;if(R.wallHit>2.5){for(let a=0;a<Math.min(30,R.wallHit*3);a++)$l.emit(R.x+Fe(-1,1),R.y+.5,R.z+Fe(-1,1),R.vx*.5+Fe(-4,4),Fe(1,5),R.vz*.5+Fe(-4,4),.12,Fe(.3,.7),0);Re.onCrash(R.wallHit)}Vr.mat.uniforms.uLight.value=.25+(1-gi.night)*.75+(n?.1:0)}var Fr=[];function SM(i){let e=Vo[Ue.tod],t=V.TUN[R.ti]?1:0;gi.tunnelF=Xe(gi.tunnelF,t,1-Math.exp(-i*2.5));let n=gi.tunnelF;xi.intensity=xi.userData.base*(1-.8*n)+.25*n,xi.color.copy(xi.userData.col).lerp(new Ee(16754784),n),Kt.environmentIntensity=e.env*(1-.7*n)+.1*n;let s=jt.userData.dir,r=jt.userData.ext,o=ye(R.x+Math.sin(R.psi)*r*.45,R.y,R.z+Math.cos(R.psi)*r*.45),a=s.clone(),l=ye(0,1,0).cross(a).normalize(),c=a.clone().cross(l),h=r*2/jt.shadow.mapSize.x,u=o.dot(l),f=o.dot(c);o.addScaledVector(l,Math.round(u/h)*h-u).addScaledVector(c,Math.round(f/h)*h-f),jt.target.position.copy(o),jt.position.copy(o).addScaledVector(s,500);let d=ms[Ue.quality].lampLights;if(d>0&&e.lamps>.3){Fr.length=0;let g=tt.lamps;for(let m=0;m<g.length;m++){let p=g[m],v=p.s-R.s;if(v>V.L/2&&(v-=V.L),v<-V.L/2&&(v+=V.L),v<-45||v>140)continue;let x=Math.hypot(p.p.x-R.x,p.p.z-R.z);Fr.push([x,p])}Fr.sort((m,p)=>m[0]-p[0]);let _=Fr.length>d?Fr[d][0]:200;for(let m=0;m<d;m++){let p=Wl[m],v=Fr[m];if(!v){p.intensity=0;continue}let x=v[1];p.position.copy(x.p),p.target.position.set(x.p.x,x.p.y-10,x.p.z),p.color.copy(x.col);let y=Et((_-v[0])/25,0,1);p.intensity=(x.tunnel?50:170)*y*e.lamps,p.distance=x.tunnel?18:42,p.angle=x.tunnel?1.2:1.05}}else Wl.forEach(g=>g.intensity=0);tt.blink&&tt.mats.aviation.color.setRGB(1,.08,.04).multiplyScalar(performance.now()/1e3%1.6<.8?3*(.3+gi.night):.15),vt.waterN.offset.x+=i*.004,vt.waterN.offset.y+=i*.0025,tn.mat.uniforms.uTime.value+=i,tn.mesh.position.copy(xt.position),tn.mesh.scale.setScalar(xt.far*.9),Xl&&(Xl.uniforms.uAb.value=Math.min(1,Math.hypot(R.vx,R.vz)/60)*.025)}function vf(){let i=Re.lap;i.t=0,i.running=!1,i.sec=[],i.cp=0,i.best=ps.get("best_"+(Ue.traffic?"t":"n"),null),i.bestSec=ps.get("bestsec_"+(Ue.traffic?"t":"n"),[]);let e=Re.drift;if(e.cur=0,e.mul=1,e.t=0,e.total=0,e.best=ps.get("driftbest",0),Ue.mode==="ta")zs(V.L-140,V.laneCenter(V.idxOf(V.L-140),0));else{let t=V.PAS.find(n=>n.id===Ue.pa);if(t){let n=t.sA-2,s=V.idxOf(n);zs(n,-V.W[s]/2-5.7)}else zs(30,V.laneCenter(V.idxOf(30),0))}Re.prevS=R.s,Re.zone=-1,Re.time=0,Go()}function n0(i){Re.time+=i;let e=R.s,t=Re.prevS;Re.prevS=e;let n=t>V.L-80&&e<80,s=e>V.L-80&&t<80,r=Math.hypot(R.vx,R.vz),o=V.ZN[R.ti];o!==Re.zone&&(Re.zone=o,He("zone").textContent=Hr[o].name+"\u3000"+Hr[o].limit+"km/h");let a=Math.sin(R.psi)*V.T[R.ti*3]+Math.cos(R.psi)*V.T[R.ti*3+2];Re.wrong=a<-.4&&R.u>4?Re.wrong+i:0,Re.wrong>1.2&&Re.msgT<=0&&Yt("\u9006\u8D70\u3057\u3066\u3044\u307E\u3059","#ff5b4b",1);let l=Re.lap;if(Ue.mode==="ta"&&(l.running&&(l.t+=i),n&&(l.running&&l.cp>=2?(l.sec[2]=l.t-(l.sec[0]+l.sec[1]),l.last=l.t,l.best==null||l.t<l.best?(l.best=l.t,ps.set("best_"+(Ue.traffic?"t":"n"),l.best),l.bestSec=l.sec.slice(),ps.set("bestsec_"+(Ue.traffic?"t":"n"),l.bestSec),Yt("\u30D9\u30B9\u30C8\u30E9\u30C3\u30D7 "+mi(l.t),"#ffb347",3)):Yt("\u30E9\u30C3\u30D7 "+mi(l.t),"#fff",2.5)):l.running||Yt("\u30BF\u30A4\u30E0\u8A08\u6E2C\u958B\u59CB","#ffb347"),l.running=!0,l.t=0,l.cp=0,l.sec=[]),s&&(l.running=!1),l.running)){let f=[V.L/3,V.L*2/3];if(l.cp<2&&e>f[l.cp]&&e<f[l.cp]+200){let d=l.t-(l.cp?l.sec[0]:0);l.sec[l.cp]=d;let g=l.bestSec[l.cp],_=l.bestSec.length===3?l.bestSec.slice(0,l.cp+1).reduce((m,p)=>m+p,0):null;if(_!=null){let m=l.t-_;Yt("\u30BB\u30AF\u30BF\u30FC"+(l.cp+1)+"\u3000"+(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2),m<0?"#5bff9a":"#ff8a7a")}else Yt("\u30BB\u30AF\u30BF\u30FC"+(l.cp+1)+"\u3000"+mi(l.t),"#fff");l.cp++}}let c=Re.drift,h=Math.abs(R.beta)*180/Math.PI;if(h>11&&r>8&&R.u>0)c.idle=0,c.t+=i,c.cur+=i*(h-8)*Math.min(r*3.6,160)*.06*c.mul,c.mul=Math.min(5,1+Math.floor(c.t/2)*.5);else if(c.cur>0&&(c.idle+=i,c.idle>.9)){let f=Math.round(c.cur);Ue.mode==="drift"&&(c.total+=f,f>c.best&&(c.best=f,ps.set("driftbest",f)),f>50&&Yt("+"+f.toLocaleString()+" pt","#ffb347",1.4)),c.cur=0,c.mul=1,c.t=0}}var wt={pts:[],minX:0,minZ:0,sc:1};function bM(){let i=1e9,e=-1e9,t=1e9,n=-1e9;for(let r=0;r<V.n;r+=10){let o=V.P[r*3],a=V.P[r*3+2];i=Math.min(i,o),e=Math.max(e,o),t=Math.min(t,a),n=Math.max(n,a)}let s=340/Math.max(e-i,n-t);wt.sc=s,wt.ox=190-(i+e)/2*s,wt.oz=190-(t+n)/2*s;for(let r=0;r<V.n;r+=6)wt.pts.push([V.P[r*3]*s+wt.ox,V.P[r*3+2]*s+wt.oz,V.ZN[r]])}function wM(){let i=He("map"),e=i.getContext("2d");e.clearRect(0,0,380,380),e.lineCap="round",e.lineJoin="round",e.lineWidth=12,e.strokeStyle="rgba(0,0,0,.6)",e.beginPath(),wt.pts.forEach((o,a)=>a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.closePath(),e.stroke();let t=["#cfd5da","#9fc1e0","#7fd1ff","#cfd5da"];e.lineWidth=6;for(let o=1;o<wt.pts.length;o++){let a=wt.pts[o-1],l=wt.pts[o];e.strokeStyle=t[l[2]],e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(l[0],l[1]),e.stroke()}let n=wt.pts[0];e.fillStyle="#fff",e.fillRect(n[0]-2,n[1]-9,4,18),e.fillStyle="#1f5fbf",e.strokeStyle="#fff",e.lineWidth=1.5;for(let o of V.PAS){let a=V.at(o.c,-14);e.fillRect(a.x*wt.sc+wt.ox-6,a.z*wt.sc+wt.oz-6,12,12),e.strokeRect(a.x*wt.sc+wt.ox-6,a.z*wt.sc+wt.oz-6,12,12)}for(let o of he.peers.values())e.fillStyle="#5bc0ff",e.beginPath(),e.arc(o.x*wt.sc+wt.ox,o.z*wt.sc+wt.oz,6,0,7),e.fill(),e.strokeStyle="#000",e.stroke();if(Ue.traffic){e.fillStyle="rgba(255,255,255,.75)";for(let o of Xn.cars)o.active&&(e.beginPath(),e.arc(o.x*wt.sc+wt.ox,o.z*wt.sc+wt.oz,3.2,0,7),e.fill())}let s=R.x*wt.sc+wt.ox,r=R.z*wt.sc+wt.oz;e.save(),e.translate(s,r),e.rotate(-R.psi+Math.PI),e.fillStyle="#ffb347",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-12),e.lineTo(8,9),e.lineTo(0,5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore()}function EM(){let i=He("meter"),e=i.getContext("2d"),t=520,n=260,s=270,r=230;e.clearRect(0,0,t,t),e.fillStyle="rgba(6,8,10,.82)",e.beginPath(),e.arc(n,s,r,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=3,e.stroke();let o=yt.redline,a=Math.ceil((o+900)/1e3)*1e3,l=a<=4e3?100:250,c=Math.PI*.75,h=Math.PI*2.25,u=_=>c+(h-c)*(_/a);e.strokeStyle="#d62a20",e.lineWidth=18,e.beginPath(),e.arc(n,s,r-28,u(o),u(a)),e.stroke();for(let _=0;_<=a;_+=l){let m=u(_),p=_%1e3===0,v=p?30:14;e.strokeStyle=_>=o?"#ff5b4b":"#e8e8e2",e.lineWidth=p?5:2.5,e.beginPath(),e.moveTo(n+Math.cos(m)*(r-18),s+Math.sin(m)*(r-18)),e.lineTo(n+Math.cos(m)*(r-18-v),s+Math.sin(m)*(r-18-v)),e.stroke(),p&&(e.fillStyle="#e8e8e2",e.font='700 30px "Chakra Petch",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(_/1e3,n+Math.cos(m)*(r-72),s+Math.sin(m)*(r-72)))}e.fillStyle="rgba(232,232,226,.6)",e.font='600 18px "Chakra Petch",sans-serif',e.fillText("\xD71000 r/min",n,s+62);let f=u(Et(R.rpm,0,a));e.strokeStyle="#ffb347",e.lineWidth=7,e.shadowColor="rgba(255,150,40,.8)",e.shadowBlur=14,e.beginPath(),e.moveTo(n-Math.cos(f)*26,s-Math.sin(f)*26),e.lineTo(n+Math.cos(f)*(r-30),s+Math.sin(f)*(r-30)),e.stroke(),e.shadowBlur=0,e.fillStyle="#222",e.beginPath(),e.arc(n,s,20,0,7),e.fill();let d=Math.round(Math.hypot(R.vx,R.vz)*3.6);e.fillStyle="#fff",e.font='700 84px "Chakra Petch",sans-serif',e.textAlign="center",e.fillText(d,n,s+128),e.font='600 22px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText("km/h",n,s+176);let g=R.gear===0?"R":R.gear===1?"N":String(R.gear-1);e.fillStyle=R.rpm>o*.93?"#ff5b4b":"#ffb347",e.font='700 64px "Chakra Petch",sans-serif',e.fillText(g,n+118,s-56),e.font='600 18px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.6)",e.fillText(Ue.trans.toUpperCase(),n+118,s-12),nt.lightsOn&&(e.fillStyle="#5bc0ff",e.fillText("LIGHT",n-118,s-12)),R.hb>.5&&(e.fillStyle="#ff5b4b",e.fillText("(P)",n-118,s-40))}function TM(){let i=He("tl"),e=Math.hypot(R.vx,R.vz)*3.6,t=Re.drift,n=Re.lap,s="";Ue.mode==="ta"?(s+=`<div class="lbl">\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF${Ue.traffic?"\uFF08\u4EA4\u901A\u3042\u308A\uFF09":""}</div><div class="big num">${n.running?mi(n.t):"--:--.---"}</div>`,s+=`<div class="row"><span>\u30D9\u30B9\u30C8</span><span class="num">${mi(n.best)}</span></div><div class="row"><span>\u524D\u5468</span><span class="num">${mi(n.last)}</span></div>`,s+=`<div class="row"><span>\u30BB\u30AF\u30BF\u30FC</span><span class="num">${n.cp+(n.running?1:0)}/3</span></div>`):Ue.mode==="drift"?(s+=`<div class="lbl">\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1</div><div class="big num">${t.total.toLocaleString()} pt</div>`,s+=`<div class="row"><span>\u6700\u9AD8</span><span class="num">${t.best.toLocaleString()} pt</span></div><div class="row"><span>\u89D2\u5EA6</span><span class="num">${(Math.abs(R.beta)*57.3).toFixed(0)}\xB0</span></div>`):(s+=`<div class="lbl">\u30D5\u30EA\u30FC\u8D70\u884C</div><div class="big num">${(R.dist/1e3).toFixed(2)} km</div>`,s+=`<div class="row"><span>\u8D70\u884C\u6642\u9593</span><span class="num">${mi(Re.time).slice(0,-2)}</span></div>`,s+=`<div class="row"><span>\u6A2AG</span><span class="num">${(Math.abs(R.ay)/9.81).toFixed(2)} G</span></div>`),En.cur&&En.cur.me&&!En.cur.done&&Date.now()+he.offset>En.cur.startAt&&(s=`<div class="lbl">\u30EC\u30FC\u30B9\uFF08${En.cur.grid.length}\u53F0\uFF09</div><div class="big num">${mi(En.cur.t)}</div><div class="row"><span>\u5468\u56DE</span><span class="num">${Math.max(0,Math.min(En.cur.cross,En.cur.laps))} / ${En.cur.laps}</span></div>`+s.replace(/<div class="lbl">.*?<\/div><div class="big num">.*?<\/div>/,"")),ei&&he.chips!=null&&(s+=`<div class="row"><span>\u30C1\u30C3\u30D7</span><span class="num">${Fl(he.chips)}</span></div>`),he.roomState==="in"&&(s+=`<div class="row"><span>\u90E8\u5C4B</span><span class="num">${he.peers.size+1}\u4EBA</span></div>`),i.innerHTML=s;let r=He("drift");t.cur>5&&(Ue.mode==="drift"||Ue.mode==="free")?(r.style.opacity=1,r.children[0].textContent=Math.round(t.cur).toLocaleString(),r.children[1].textContent="x"+t.mul.toFixed(1)+"\u3000"+(Math.abs(R.beta)*57.3).toFixed(0)+"\xB0"):r.style.opacity=0}var nf=[{k:"mode",t:"\u30E2\u30FC\u30C9",o:[["free","\u30D5\u30EA\u30FC\u8D70\u884C"],["ta","\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF"],["drift","\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1"]]},{k:"course",t:"\u30B3\u30FC\u30B9",o:Object.entries(Zl).map(([i,e])=>[i,e.name.replace(/（.*）/,"")+" "+e.km+"km"])},{k:"pa",t:"\u30B9\u30BF\u30FC\u30C8\u5730\u70B9",o:null},{k:"tod",t:"\u6642\u9593\u5E2F",o:[["day","\u663C"],["dusk","\u5915\u65B9"],["night","\u591C"]]},{k:"traffic",t:"\u4E00\u822C\u8ECA\uFF08CPU\uFF09",o:[[!0,"\u3042\u308A"],[!1,"\u306A\u3057\uFF08\u8CB8\u3057\u5207\u308A\uFF09"]]},{k:"trans",t:"\u30DF\u30C3\u30B7\u30E7\u30F3",o:[["at","AT"],["mt","MT\uFF08E/Q\uFF09"]]},{k:"assist",t:"\u30AB\u30A6\u30F3\u30BF\u30FC\u30A2\u30B7\u30B9\u30C8",o:[[!0,"ON"],[!1,"OFF"]]},{k:"quality",t:"\u753B\u8CEA",o:[["low","\u4F4E\uFF08iPad\uFF09"],["mid","\u4E2D"],["high","\u9AD8"]]},{k:"sound",t:"\u30B5\u30A6\u30F3\u30C9",o:[[!0,"ON"],[!1,"OFF"]]}];function ds(){ps.set("settings",Ue)}function Mf(){for(let i of["opts","opts2"]){let e=He(i);if(e){for(let t of nf)t.k==="pa"&&(t.o=[["start","\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3"],...V.PAS.map(n=>[n.id,n.name])]);e.innerHTML=nf.map(t=>`<div class="opt"><div class="t">${t.t}</div><div class="seg">${t.o.map(([n,s],r)=>`<button data-k="${t.k}" data-i="${r}" class="${Ue[t.k]===n?"sel":""}">${s}</button>`).join("")}</div></div>`).join(""),e.onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=nf.find(a=>a.k===n.dataset.k),r=s.o[+n.dataset.i][0],o=Ue[s.k];if(Ue[s.k]=r,ds(),Mf(),s.k==="tod"&&(Re.lightsManual=null,ko()),s.k==="quality"&&o!==r&&(xf(),Yt("\u5EFA\u7269\u306E\u91CF\u306F\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u53CD\u6620\u3055\u308C\u307E\u3059","#fff",2.5)),s.k==="traffic"&&Go(),s.k==="course"&&o!==r){Yt("\u30B3\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u307E\u3059\u2026","#fff",3),setTimeout(()=>location.reload(),300);return}(s.k==="pa"||s.k==="mode")&&Re.state==="pause"&&Yt("\u300C\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u3084\u308A\u76F4\u3059\u300D\u3067\u53CD\u6620","#fff",2),s.k==="sound"&&yn.setMute(!r),s.k==="trans"&&r==="at"&&R.gear<2&&(R.gear=2)}}}}function Hs(i){i&&Re.state!=="run"||!i&&Re.state!=="pause"||(Re.state=i?"pause":"run",He("menu").style.display=i?"flex":"none",He("mtitle").textContent=i?"\u30DD\u30FC\u30BA":"\u9996\u90FD\u9AD8\u30CA\u30A4\u30C8\u30E9\u30F3",He("start").textContent=i?"\u518D\u958B":"\u8D70\u308A\u51FA\u3059",He("restart").hidden=!i,He("photobtn").hidden=!i,i&&uf(),yn.ctx&&!he.peers.size&&(i?yn.ctx.suspend():yn.ctx.resume()))}function jl(i){if(Re.state==="pause"){Hs(!1);return}yn.init(),yn.setMute(!Ue.sound),He("menu").style.display="none",He("hud").classList.add("on"),xt.clearViewOffset(),Hp&&(He("touch").classList.add("on"),document.body.classList.add("tm")),i!==!0?vf():Go(),Re.state="run",qt.init=!1,Yt(Ue.mode==="ta"?"\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u3092\u901A\u904E\u3067\u8A08\u6E2C\u958B\u59CB":Ue.mode==="drift"?"\u6ED1\u3089\u305B\u3066\u30DD\u30A4\u30F3\u30C8\u3092\u7A3C\u3052":"\u9996\u90FD\u9AD8\u3078\u3088\u3046\u3053\u305D","#fff",2.5);try{ff.focus()}catch{}}function Yl(){let i=innerWidth,e=innerHeight;nn.setSize(i,e,!1),xt.aspect=i/e,xt.updateProjectionMatrix(),Tn&&(Tn.setPixelRatio(nn.getPixelRatio()),Tn.setSize(i,e)),Vr&&(Vr.mat.uniforms.uScale.value=$l.mat.uniforms.uScale.value=e*nn.getPixelRatio()/2)}addEventListener("resize",Yl);var Bp=performance.now(),Ol=60,Dl=0;function i0(i){requestAnimationFrame(i0);let e=Math.min(.05,(i-Bp)/1e3);if(Bp=i,Ol=Xe(Ol,1/Math.max(e,.001),.05),Re.state==="run"){let t=_M(e);oM()&&(t={thr:t.thr,brk:0,hb:1,steer:0,analog:!0});let n=Math.ceil(e/(1/240)),s=e/n;for(let o=0;o<n;o++)qp(s,t);Yp(),rM(),Jp(e);let r=Re.prevS;n0(e),aM(e,r>V.L-80&&R.s<80),Re.msgT>0&&(Re.msgT-=e,Re.msgT<=0&&(He("msg").style.opacity=0))}else Re.state==="pause"&&!he.peers.size&&(e=0);nt&&Dl<=0&&(He("t_light").classList.toggle("lit",!!nt.lightsOn),He("p_light").classList.toggle("lit",!!nt.lightsOn)),Re.state!=="loading"&&(Re.state!=="run"&&Re.msgT>0&&(Re.msgT-=e,Re.msgT<=0&&(He("msg").style.opacity=0)),iM(e),sM(e),MM(e),vM(e),SM(e),Vr.update(e,-.4),$l.update(e,9.8),yn.update(e,gi.tunnelF),Dl-=e,Re.state==="run"&&Dl<=0&&(Dl=1/30,EM(),TM(),wM(),He("fps").textContent=Math.round(Ol)+" fps"),Tn?Tn.render():nn.render(Kt,xt))}async function AM(){try{cs(.05),await Us(),hv(),pv(),cs(.15),await Us();let i=new Ct;if(Kt.add(i),mv(i),cs(.35),await Us(),gv(i),cs(.5),await Us(),yv(i),vv(i),cs(.7),await Us(),tt.lamps.sort((e,t)=>e.s-t.s),Mv(),lM(),await kv(),cs(.75),Hl){let e=document.createElement("div");e.textContent="\u8ECA\u306E3D\u30E2\u30C7\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08"+Hl+"\uFF09",e.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:99;background:rgba(160,20,20,.85);color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:6px;max-width:90vw",document.body.appendChild(e),setTimeout(()=>e.remove(),15e3)}kr(zo(Ue.car)?Ue.car:"ae",Ue.paint,!0),Vr=new ql(500,null,!1),$l=new ql(300,null,!0),uM(),zs(30,V.laneCenter(V.idxOf(30),0)),Kv(ms.high.traffic),cs(.85),await Us(),bM(),pM(),mM(),xf(),ko(),He("tlen").textContent=(V.L/1e3).toFixed(1),He("cname").textContent=Zl[df].name,uf(),he.listeners.push(()=>{ei&&he.status==="online"&&nt&&nt.id!==Ue.car&&zo(Ue.car)&&kr(Ue.car,Ue.paint,!0),uf()}),jv(),nn.compile(Kt,xt),cs(1),await Us(),He("loading").style.display="none",Re.state="menu",He("start").onclick=()=>jl(),He("restart").onclick=()=>{Hs(!1),vf()},document.querySelectorAll(".tabs button").forEach(e=>e.onclick=()=>RM(e.dataset.tab)),ei||(He("tabonline").textContent="\u307F\u3093\u306A\u3067\u8D70\u308B"),requestAnimationFrame(i0),window.__ready=!0}catch(i){He("err").textContent="\u30A8\u30E9\u30FC: "+i.message+`
`+(i.stack||""),console.error(i)}}window.addEventListener("error",i=>{let e=He("err");e&&(e.textContent+=`
`+i.message)});window.__GAME={enterPhoto:Jl,takeShot:_f,PHOTO:mt,car:R,GAME:Re,S:Ue,TR:V,NET:he,switchCar:kr,CARS:ks,joinRoom:gf,sendDrive:Gr,RACE:En,camera:xt,renderer:nn,scene:Kt,PCARf:()=>nt,startGame:jl,applyTOD:ko,applyQuality:xf,KEYS:_n,placeCarAt:zs,stepCar:qp,autoShift:Yp,updateTraffic:Jp,updateMode:n0,resetMode:vf,setTod:i=>{Ue.tod=i,ko()},fps:()=>Ol};var zp={get car(){return Ue.car},get paint(){return Ue.paint}},Nl=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Fl=i=>i==null?"\u2014":Math.floor(i).toLocaleString("ja-JP");function kr(i,e=0,t){zo(i)||(i="ae");let n=Bi(i).look;if(e=Et(e|0,0,n.paints.length-1),(!t||zo(Ue.car))&&(Ue.car=i,Ue.paint=e,ds()),nt&&nt.id===i){sf(nt.M.paint,n,e),he.roomState==="in"&&Gr({type:"meta",car:i,paint:e});return}let s=Math.hypot(R.vx,R.vz);nt&&Xp(nt),nt=Vp(i,e),Kt.add(nt.root),qv(i),s>1&&(R.wr=R.wf=R.u/yt.rw,R.gear=Math.min(R.gear,yt.gears.length-1)),Qp(),nt.lightsAuto=Vo[Ue.tod].night>.3,he.roomState==="in"&&Gr({type:"meta",car:i,paint:e})}function RM(i){document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i));for(let e of["run","garage","online"])He("p_"+e).hidden=e!==i}function CM(i){let e=i.spec,t=0;for(let s=1e3;s<=e.redline;s+=100){let r=(()=>{let o=e.torque;for(let a=1;a<o.length;a++)if(s<o[a][0])return Xe(o[a-1][1],o[a][1],(s-o[a-1][0])/(o[a][0]-o[a-1][0]));return o[o.length-1][1]})();t=Math.max(t,r*s/9549)}let n=e.drive[0]>0&&e.drive[1]>0?"4WD":e.drive[0]>0?"FF":i.look.kind==="bus"?"RR":e.wd<.5?"MR":"FR";return`\u7D04${Math.round(t*1.36)}PS\u30FB${Math.round(e.m).toLocaleString("ja-JP")}kg\u30FB${n}\u30FB${e.gears.length-2}\u901F`}function Bl(){let i=He("wallet");ei?he.status==="online"&&he.joined?i.innerHTML=`<span>\u30AB\u30B8\u30CE\u306E\u6B8B\u9AD8</span><span class="num">${Fl(he.chips)}</span>`:he.status==="online"?i.innerHTML='<span class="note">\u307E\u3060\u30AB\u30B8\u30CE\u306B\u53C2\u52A0\u3057\u3066\u306A\u3044\u3088\u3002<a href="./" style="color:#ffb347">\u30AB\u30B8\u30CE\u306E\u30DA\u30FC\u30B8</a>\u3067\u53C2\u52A0\u3059\u308B\u3068\u8ECA\u3092\u8CB7\u3048\u308B\u3002</span>':i.innerHTML='<span class="note">\u8ECA\u3092\u8CB7\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u306D\uFF08\u300C\u307F\u3093\u306A\u3067\u8D70\u308B\u300D\u30BF\u30D6\uFF09\u3002</span>':i.innerHTML='<span class="note">\u3053\u306E\u7248\u306F\u5168\u90E8\u306E\u8ECA\u3092\u8A66\u4E57\u3067\u304D\u308B\u3002\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u7248\u3067\u306F\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8CFC\u5165\u3002</span>',He("garage").innerHTML=ks.map(e=>{let t=zo(e.id),n=Ue.car===e.id,s;n?s='<span class="price">\u904B\u8EE2\u4E2D</span>':t?s=`<button data-sel="${e.id}">${ei?"\u4E57\u308B":"\u8A66\u4E57"}</button>`:s=`<span class="price">${Fl(e.price)} \u30C1\u30C3\u30D7</span><button class="buy" data-buy="${e.id}" ${he.status==="online"&&he.joined&&he.chips>=e.price?"":"disabled"}>\u8CB7\u3046</button>`;let r=n?`<div class="paints">${e.look.paints.map((o,a)=>`<button data-paint="${a}" class="${Ue.paint===a?"sel":""}" aria-label="${Nl(o.n)}" title="${Nl(o.n)}" style="background:linear-gradient(#${o.top.toString(16).padStart(6,"0")} 55%,#${o.bot.toString(16).padStart(6,"0")} 55%)"></button>`).join("")}</div>`:"";return`<div class="gcar${n?" cur":""}"><b>${Nl(e.name)}</b><div class="act">${t&&ei&&e.price>0&&!n?'<span class="note">\u6240\u6301</span>':""}${s}</div><div class="sub">${Nl(e.sub)}</div><div class="sp">${CM(e)}</div>${r}</div>`}).join(""),He("garage").onclick=async e=>{let t=e.target.closest("button");if(t){if(t.dataset.sel)kr(t.dataset.sel,0),Bl();else if(t.dataset.paint!=null)kr(Ue.car,+t.dataset.paint),Bl();else if(t.dataset.buy){let n=Bi(t.dataset.buy);if(t.dataset.confirm!=="1"){t.dataset.confirm="1",t.textContent=Fl(n.price)+" \u3067\u8CB7\u3046\uFF1F";return}t.disabled=!0,t.textContent="\u8CFC\u5165\u4E2D\u2026";try{await Qv(n.id),kr(n.id,0),Yt(n.name+" \u3092\u8CB7\u3063\u305F\uFF01","#ffb347",2.5)}catch(s){Yt(String(s.message||s).slice(0,40),"#ff8a7a",2.5)}Bl()}}}}function s0(){let i=He("online");if(!ei){i.innerHTML='<p class="note">\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308B\u6A5F\u80FD\u306F\u3001\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u306E\u30B5\u30A4\u30C8\u306B\u7F6E\u3044\u305F\u7248\uFF08Google\u30ED\u30B0\u30A4\u30F3\u30FB\u540C\u3058\u90E8\u5C4B\u306B\u5165\u308B\uFF09\u3067\u4F7F\u3048\u308B\u3088\u3002\u3053\u306E\u7248\u306F1\u4EBA\u7528\u3002</p>';return}i.innerHTML="";let e=document.createElement("div");e.className="orow";let t=document.createElement("span");t.className="note",he.status==="loading"?t.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026":he.status==="error"?t.textContent=he.err||"\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u63A5\u7D9A\u3067\u304D\u306A\u3044":he.user?t.textContent=he.status==="online"?"\u30ED\u30B0\u30A4\u30F3\u4E2D\uFF1A"+(he.name||he.user.displayName||""):"\u63A5\u7D9A\u4E2D\u2026":t.textContent="Google\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8ECA\u3092\u8CB7\u3048\u3066\u3001\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u3067\u8D70\u308C\u308B\u3002",e.appendChild(t);let n=document.createElement("button");if(n.className="ob"+(he.user?"":" pri"),n.textContent=he.user?"\u30ED\u30B0\u30A2\u30A6\u30C8":"Google\u3067\u30ED\u30B0\u30A4\u30F3",n.onclick=async()=>{try{he.user?await he.logout():await he.login()}catch{Yt("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u306A\u304B\u3063\u305F","#ff8a7a")}},he.status!=="loading"&&he.status!=="error"&&e.appendChild(n),i.appendChild(e),!he.user||he.status!=="online")return;let s=document.createElement("div");s.className="orow";let r=document.createElement("input");r.value=Ue.room,r.maxLength=16,r.setAttribute("aria-label","\u90E8\u5C4B\u306E\u540D\u524D"),r.placeholder="\u90E8\u5C4B\u306E\u540D\u524D\uFF08\u82F1\u6570\u5B57\uFF09";let o=document.createElement("button");o.className="ob pri",o.textContent=he.room?"\u90E8\u5C4B\u3092\u51FA\u308B":"\u4E00\u7DD2\u306B\u8D70\u308B\uFF08\u52DD\u8CA0\u306A\u3057\uFF09",o.onclick=()=>{if(he.room){Vl();return}let h=r.value.trim();if(!/^[A-Za-z0-9_-]{1,16}$/.test(h)){Yt("\u90E8\u5C4B\u306E\u540D\u524D\u306F\u82F1\u6570\u5B5716\u6587\u5B57\u307E\u3067","#ff8a7a");return}Ue.room=h,ds(),gf(h),Ue.mode!=="free"&&(Ue.mode="free",ds()),jl()},s.append(r,o),i.appendChild(s);let a=document.createElement("p");a.className="note",a.textContent=he.room?he.roomState==="in"?`\u90E8\u5C4B\u300C${he.room}\u300D\u3067\u4E00\u7DD2\u306B\u8D70\u3063\u3066\u308B\uFF08${he.peers.size+1}\u4EBA\uFF09\u3002\u52DD\u8CA0\u306F\u306A\u3057\u3001\u597D\u304D\u306B\u6D41\u3057\u3066OK\u3002`:"\u90E8\u5C4B\u306B\u63A5\u7D9A\u4E2D\u2026":"\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u3066\u300C\u4E00\u7DD2\u306B\u8D70\u308B\u300D\u3002\u52DD\u8CA0\u306A\u3057\u3067\u540C\u3058\u9996\u90FD\u9AD8\u3092\u6D41\u305B\u308B\u3002",i.appendChild(a);let l=document.createElement("div");l.className="orow";let c=document.createElement("span");c.className="note",c.textContent="\u53CB\u9054\u306E\u8ECA\u3068";for(let[h,u]of[[!1,"\u3076\u3064\u304B\u308B"],[!0,"\u3059\u308A\u629C\u3051\u308B"]]){let f=document.createElement("button");f.className="ob"+(Ue.ghost===h?" pri":""),f.textContent=u,f.onclick=()=>{Ue.ghost=h,ds(),s0()},c.after,l.appendChild(f)}if(l.prepend(c),i.appendChild(l),he.roomState==="in"){let h=document.createElement("div");h.className="plist";let u=document.createElement("div"),f=document.createElement("span");f.textContent=(he.name||"\u3042\u306A\u305F")+"\uFF08\u3042\u306A\u305F\uFF09";let d=document.createElement("span");d.textContent=Bi(Ue.car).name,u.append(f,d),h.appendChild(u);for(let x of he.peers.values()){let y=document.createElement("div"),E=document.createElement("span");E.textContent=x.name;let b=document.createElement("span");b.textContent=Bi(x.car).name,y.append(E,b),h.appendChild(y)}i.appendChild(h);let g=document.createElement("p");g.className="note",g.style.marginTop="14px",g.textContent="\u30EC\u30FC\u30B9\u3082\u3057\u305F\u304F\u306A\u3063\u305F\u3089\uFF08\u3084\u3089\u306A\u304F\u3066\u3082OK\uFF09",i.appendChild(g);let _=document.createElement("div");_.className="orow";let m=document.createElement("select");m.setAttribute("aria-label","\u5468\u56DE\u6570");for(let x of[1,2,3]){let y=document.createElement("option");y.value=x,y.textContent=x+"\u5468",Ue.laps===x&&(y.selected=!0),m.appendChild(y)}m.onchange=()=>{Ue.laps=+m.value,ds()};let p=document.createElement("button");p.className="ob pri",p.textContent="\u30EC\u30FC\u30B9\u3092\u59CB\u3081\u308B",p.onclick=()=>{Gr({type:"race",laps:Ue.laps})},_.append(m,p),i.appendChild(_);let v=document.createElement("p");v.className="note",v.textContent="\u90E8\u5C4B\u306E\u5168\u54E1\u304C\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u624B\u524D\u306B\u4E26\u3093\u3067\u30016\u79D2\u5F8C\u306B\u30B9\u30BF\u30FC\u30C8\u3002\u4E00\u822C\u8ECA\u306E\u6D41\u308C\u306F\u4EBA\u306B\u3088\u3063\u3066\u9055\u3046\u306E\u3067\u3001\u30EC\u30FC\u30B9\u306F\u300C\u4E00\u822C\u8ECA\u306A\u3057\u300D\u304C\u304A\u3059\u3059\u3081\u3002",i.appendChild(v)}}function uf(){Mf(),Bl(),s0()}AM();
