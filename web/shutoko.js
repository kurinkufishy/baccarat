var du="170";var I0=0,Vf=1,L0=2;var Cl=1,Pl=2,Oi=3,vi=0,Sn=1,$t=2,_i=0,hs=1,Hs=2,Wf=3,Xf=4,D0=5,zs=100,N0=101,U0=102,O0=103,B0=104,F0=200,z0=201,k0=202,H0=203,Kc=204,Zc=205,G0=206,V0=207,W0=208,X0=209,q0=210,Y0=211,K0=212,Z0=213,$0=214,$c=0,Jc=1,jc=2,Tr=3,Qc=4,eh=5,th=6,nh=7,dp=0,J0=1,j0=2,us=0,pu=1,mu=2,gu=3,Zo=4,Q0=5,xu=6,yu=7,qf="attached",em="detached",pp=300,Ar=301,Rr=302,ih=303,sh=304,Il=306,Hi=1e3,Fi=1001,Lo=1002,wn=1003,_u=1004;var vr=1005;var Nn=1006,To=1007;var jn=1008;var Gi=1009,mp=1010,gp=1011,Do=1012,vu=1013,Gs=1014,ui=1015,Wn=1016,Mu=1017,bu=1018,Cr=1020,xp=35902,yp=1021,_p=1022,Qn=1023,vp=1024,Mp=1025,Sr=1026,Pr=1027,Su=1028,wu=1029,bp=1030,Eu=1031;var Tu=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,yh=37814,_h=37815,vh=37816,Mh=37817,bh=37818,Sh=37819,wh=37820,Eh=37821,qa=36492,Th=36494,Ah=36495,Sp=36283,Rh=36284,Ch=36285,Ph=36286;var Ir=2300,Lr=2301,fc=2302,Yf=2400,Kf=2401,Zf=2402,tm=2500;var wp=0,Ll=1,$o=2,nm=3200,im=3201;var Ep=0,sm=1,as="",Qt="srgb",Tn="srgb-linear",Dl="linear",Nt="srgb";var Hn=7680,Nl=7681;var Au=517;var Ya=519,rm=512,om=513,am=514,Tp=515,lm=516,cm=517,hm=518,um=519,Ih=35044;var $f="300 es",zi=2e3,Ka=2001,ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=1234567,Ao=Math.PI/180,Dr=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function Ru(i,e){return(i%e+e)%e}function fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ro(i,e,t){return(1-t)*i+t*e}function pm(i,e,t,n){return Ro(i,e,1-Math.exp(-t*n))}function mm(i,e=1){return e-Math.abs(Ru(i,e*2)-e)}function gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _m(i,e){return i+Math.random()*(e-i)}function vm(i){return i*(.5-Math.random())}function Mm(i){i!==void 0&&(Jf=i);let e=Jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*Ao}function Sm(i){return i*Dr}function wm(i){return(i&i-1)===0&&i!==0}function Em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Am(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ul={DEG2RAD:Ao,RAD2DEG:Dr,generateUUID:ei,clamp:an,euclideanModulo:Ru,mapLinear:fm,inverseLerp:dm,lerp:Ro,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:ym,randFloat:_m,randFloatSpread:vm,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:wm,ceilPowerOfTwo:Em,floorPowerOfTwo:Tm,setQuaternionFromProperEuler:Am,normalize:Ft,denormalize:hi},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],_=s[1],g=s[4],y=s[7],S=s[2],w=s[5],T=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*g+l*w,r[6]=o*f+a*y+l*T,r[1]=c*v+h*_+u*S,r[4]=c*m+h*g+u*w,r[7]=c*f+h*y+u*T,r[2]=d*v+p*_+x*S,r[5]=d*m+p*g+x*w,r[8]=d*f+p*y+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,x=t*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dc.makeScale(e,t)),this}rotate(e){return this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new ut;function Ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rm(){let i=No("canvas");return i.style.display="block",i}var jf={};function wo(i){i in jf||(jf[i]=!0,console.warn(i))}function Cm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Pm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Im(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _t={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===as?Dl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qf=[.64,.33,.3,.6,.15,.06],ed=[.2126,.7152,.0722],td=[.3127,.329],nd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[Tn]:{primaries:Qf,whitePoint:td,transfer:Dl,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Qf,whitePoint:td,transfer:Nt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var nr,Lh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=No("canvas")),nr.width=e.width,nr.height=e.height;let n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,Za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,dn=class i extends ds{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Nn,o=jn,a=Qn,l=Gi,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ei(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=pp;dn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,y=(p+1)/2,S=(f+1)/2,w=(h+d)/4,T=(u+v)/4,C=(x+m)/4;return g>y&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=w/n,r=T/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dh=class extends ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Dh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$a=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nh=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==x){let m=1-a,f=l*d+c*p+h*x+u*v,_=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){let S=Math.sqrt(g),w=Math.atan2(S,f*_);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let y=a*_;if(l=l*m+d*y,c=c*m+p*y,h=h*m+x*y,u=u*m+v*y,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*d,e[t+1]=l*x+h*d+c*u-a*p,e[t+2]=c*x+h*p+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new V,sd=new Gn,En=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),ha.subVectors(this.max,fo),ir.subVectors(e.a,fo),sr.subVectors(e.b,fo),rr.subVectors(e.c,fo),ts.subVectors(sr,ir),ns.subVectors(rr,sr),Ls.subVectors(ir,rr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ls.z,Ls.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ls.z,0,-Ls.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ls.y,Ls.x,0];return!gc(t,ir,sr,rr,ha)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,ir,sr,rr,ha))?!1:(ua.crossVectors(ts,ns),t=[ua.x,ua.y,ua.z],gc(t,ir,sr,rr,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pi=[new V,new V,new V,new V,new V,new V,new V,new V],ai=new V,ca=new En,ir=new V,sr=new V,rr=new V,ts=new V,ns=new V,Ls=new V,fo=new V,ha=new V,ua=new V,Ds=new V;function gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nm=new En,po=new V,xc=new V,Vn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(xc)),this.expandByPoint(po.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new V,yc=new V,fa=new V,is=new V,_c=new V,da=new V,vc=new V,Nr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),is.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=is.dot(this.direction),l=-is.dot(fa),c=is.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yc).addScaledVector(fa,d),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){_c.subVectors(t,e),da.subVectors(n,e),vc.crossVectors(_c,da);let o=this.direction.dot(vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(da.crossVectors(is,da));if(l<0)return null;let c=a*this.direction.dot(_c.cross(is));if(c<0||l+c>o)return null;let h=-a*is.dot(vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Om)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ss.crossVectors(n,zn),ss.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ss.crossVectors(n,zn)),ss.normalize(),pa.crossVectors(zn,ss),s[0]=ss.x,s[4]=pa.x,s[8]=zn.x,s[1]=ss.y,s[5]=pa.y,s[9]=zn.y,s[2]=ss.z,s[6]=pa.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],_=n[3],g=n[7],y=n[11],S=n[15],w=s[0],T=s[4],C=s[8],M=s[12],b=s[1],L=s[5],G=s[9],U=s[13],W=s[2],Z=s[6],X=s[10],se=s[14],R=s[3],k=s[7],F=s[11],B=s[15];return r[0]=o*w+a*b+l*W+c*R,r[4]=o*T+a*L+l*Z+c*k,r[8]=o*C+a*G+l*X+c*F,r[12]=o*M+a*U+l*se+c*B,r[1]=h*w+u*b+d*W+p*R,r[5]=h*T+u*L+d*Z+p*k,r[9]=h*C+u*G+d*X+p*F,r[13]=h*M+u*U+d*se+p*B,r[2]=x*w+v*b+m*W+f*R,r[6]=x*T+v*L+m*Z+f*k,r[10]=x*C+v*G+m*X+f*F,r[14]=x*M+v*U+m*se+f*B,r[3]=_*w+g*b+y*W+S*R,r[7]=_*T+g*L+y*Z+S*k,r[11]=_*C+g*G+y*X+S*F,r[15]=_*M+g*U+y*se+S*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+v*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],f=e[15],_=u*m*c-v*d*c+v*l*p-a*m*p-u*l*f+a*d*f,g=x*d*c-h*m*c-x*l*p+o*m*p+h*l*f-o*d*f,y=h*v*c-x*u*c+x*a*p-o*v*p-h*a*f+o*u*f,S=x*u*l-h*v*l-x*a*d+o*v*d+h*a*m-o*u*m,w=t*_+n*g+s*y+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*T,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*f+n*l*f)*T,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*T,e[4]=g*T,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*f+t*d*f)*T,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*f-t*l*f)*T,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*T,e[8]=y*T,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*f-t*u*f)*T,e[10]=(o*v*r-x*a*r+x*n*c-t*v*c-o*n*f+t*a*f)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*T,e[12]=S*T,e[13]=(h*v*s-x*u*s+x*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(x*a*s-o*v*s-x*n*l+t*v*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,x=r*u,v=o*h,m=o*u,f=a*u,_=l*c,g=l*h,y=l*u,S=n.x,w=n.y,T=n.z;return s[0]=(1-(v+f))*S,s[1]=(p+y)*S,s[2]=(x-g)*S,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(x+g)*T,s[9]=(m-_)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let c=1/r,h=1/o,u=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(a===zi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ka)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,p=(n+s)*h,x,v;if(a===zi)x=(o+r)*u,v=-2*u;else if(a===Ka)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new V,li=new ot,Um=new V(0,0,0),Om=new V(1,1,1),ss=new V,pa=new V,zn=new V,rd=new ot,od=new Gn,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,ad=new V,ar=new Gn,Li=new ot,ma=new V,mo=new V,Fm=new V,zm=new Gn,ld=new V(1,0,0),cd=new V(0,1,0),hd=new V(0,0,1),ud={type:"added"},km={type:"removed"},lr={type:"childadded",child:null},Mc={type:"childremoved",child:null},Ht=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Mi,n=new Gn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ut}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(mo,ma,this.up):Li.lookAt(ma,mo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Li),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new V(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new V,Di=new V,bc=new V,Ni=new V,cr=new V,hr=new V,fd=new V,Sc=new V,wc=new V,Ec=new V,Tc=new Rt,Ac=new Rt,Rc=new Rt,ls=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Di.subVectors(n,t),bc.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Di),l=ci.dot(bc),c=Di.dot(Di),h=Di.dot(bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Di.subVectors(e,t),ci.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Sc.subVectors(e,n);let l=cr.dot(Sc),c=hr.dot(Sc);if(l<=0&&c<=0)return t.copy(n);wc.subVectors(e,s);let h=cr.dot(wc),u=hr.dot(wc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cr,o);Ec.subVectors(e,r);let p=cr.dot(Ec),x=hr.dot(Ec);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(hr,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(fd,a);let f=1/(m+v+d);return o=v*f,a=d*f,t.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Ru(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cc(o,r,e+1/3),this.g=Cc(o,r,e),this.b=Cc(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return _t.fromWorkingColorSpace(bn.copy(this),e),Math.round(an(bn.r*255,0,255))*65536+Math.round(an(bn.g*255,0,255))*256+Math.round(an(bn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Qt){_t.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(ga);let n=Ro(rs.h,ga.h,t),s=Ro(rs.s,ga.s,t),r=Ro(rs.l,ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ce;Ce.NAMES=Rp;var Hm=0,Un=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=ei(),this.name="",this.blending=hs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new V,xa=new Ee,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ih&&(e.usage=this.usage),e}};var ja=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=0,Jn=new ot,Pc=new Ht,ur=new V,kn=new En,go=new En,fn=new V,Pt=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ap(e)?Qa:ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(kn.min,go.min),kn.expandByPoint(fn),fn.addVectors(kn.max,go.max),kn.expandByPoint(fn)):(kn.expandByPoint(go.min),kn.expandByPoint(go.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(e,c),fn.add(ur)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new V,l[C]=new V;let c=new V,h=new V,u=new V,d=new Ee,p=new Ee,x=new Ee,v=new V,m=new V;function f(C,M,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),a[C].add(v),a[M].add(v),a[b].add(v),l[C].add(m),l[M].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let b=_[C],L=b.start,G=b.count;for(let U=L,W=L+G;U<W;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let g=new V,y=new V,S=new V,w=new V;function T(C){S.fromBufferAttribute(s,C),w.copy(S);let M=a[C];g.copy(M),g.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(w,M);let L=y.dot(l[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,L)}for(let C=0,M=_.length;C<M;++C){let b=_[C],L=b.start,G=b.count;for(let U=L,W=L+G;U<W;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new ot,Ns=new Nr,ya=new Vn,pd=new V,_a=new V,va=new V,Ma=new V,Ic=new V,ba=new V,md=new V,Sa=new V,Ve=class extends Ht{constructor(e=new Pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ic.fromBufferAttribute(u,e),o?ba.addScaledVector(Ic,h):ba.addScaledVector(Ic.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(ya.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(ya,pd)===null||Ns.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(dd),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=g;y<S;y+=3){let w=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=wa(this,f,e,n,c,h,u,w,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let _=a.getX(m),g=a.getX(m+1),y=a.getX(m+2);s=wa(this,o,e,n,c,h,u,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=g;y<S;y+=3){let w=y,T=y+1,C=y+2;s=wa(this,f,e,n,c,h,u,w,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let _=m,g=m+1,y=m+2;s=wa(this,o,e,n,c,h,u,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vm(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===vi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function wa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,va),i.getVertexPosition(c,Ma);let h=Vm(i,e,t,n,_a,va,Ma,md);if(h){let u=new V;ls.getBarycoord(md,_a,va,Ma,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,u,new Ee)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,u,new Ee)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(_a,va,Ma,d.normal),h.face=d,h.barycoord=u}return h}var Re=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function x(v,m,f,_,g,y,S,w,T,C,M){let b=y/T,L=S/C,G=y/2,U=S/2,W=w/2,Z=T+1,X=C+1,se=0,R=0,k=new V;for(let F=0;F<X;F++){let B=F*L-U;for(let he=0;he<Z;he++){let Se=he*b-G;k[v]=Se*_,k[m]=B*g,k[f]=W,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[f]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(he/T),u.push(1-F/C),se+=1}}for(let F=0;F<C;F++)for(let B=0;B<T;B++){let he=d+B+Z*F,Se=d+B+Z*(F+1),te=d+(B+1)+Z*(F+1),fe=d+(B+1)+Z*F;l.push(he,Se,fe),l.push(Se,te,fe),R+=6}a.addGroup(p,R,M),p+=R,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var bs={clone:Ur,merge:Pn},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},el=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new V,gd=new Ee,xd=new Ee,ln=class extends el{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Uh=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new ln(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new ln(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new ln(fr,dr,e,t);a.layers=this.layers,this.add(a);let l=new ln(fr,dr,e,t);l.layers=this.layers,this.add(l);let c=new ln(fr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},tl=class extends dn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ar,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oh=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:_i});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Nn),new Uh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lc=new V,Ym=new V,Km=new ut,Bi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lc.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new Vn,Ea=new V,Uo=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],v=s[10],m=s[11],f=s[12],_=s[13],g=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+o,d+h,m+x,y+_).normalize(),n[3].setComponents(l-o,d-h,m-x,y-_).normalize(),n[4].setComponents(l-a,d-u,m-v,y-g).normalize(),t===zi)n[5].setComponents(l+a,d+u,m+v,y+g).normalize();else if(t===Ka)n[5].setComponents(a,u,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var St=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let _=f*d-o;for(let g=0;g<c;g++){let y=g*u-r;x.push(y,-_,0),v.push(0,0,1),m.push(g/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let g=_+c*f,y=_+c*(f+1),S=_+1+c*(f+1),w=_+1+c*f;p.push(g,y,w),p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
}`,Zg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:$m,alphahash_pars_fragment:Jm,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:yg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Fg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:kg,lights_pars_begin:Hg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Zg,lights_fragment_maps:$g,lights_fragment_end:Jg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:b1,opaque_fragment:S1,packing:w1,premultiplied_alpha_fragment:E1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:N1,skinbase_vertex:U1,skinning_pars_vertex:O1,skinning_vertex:B1,skinnormal_vertex:F1,specularmap_fragment:z1,specularmap_pars_fragment:k1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:K1,background_vert:Z1,background_frag:$1,backgroundCube_vert:J1,backgroundCube_frag:j1,cube_vert:Q1,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:yx,meshphysical_vert:_x,meshphysical_frag:vx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:wx,shadow_vert:Ex,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Rx},Ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},yi={basic:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Pn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Pn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Pn([Ge.points,Ge.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Pn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Pn([Ge.common,Ge.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Pn([Ge.sprite,Ge.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Pn([Ge.common,Ge.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Pn([Ge.lights,Ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};yi.physical={uniforms:Pn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Ta={r:0,b:0,g:0},Os=new Mi,Cx=new ot;function Px(i,e,t,n,s,r,o){let a=new Ce(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(_){let g=_.isScene===!0?_.background:null;return g&&g.isTexture&&(g=(_.backgroundBlurriness>0?t:e).get(g)),g}function v(_){let g=!1,y=x(_);y===null?f(a,l):y&&y.isColor&&(f(y,1),g=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,g){let y=x(g);y&&(y.isCubeTexture||y.mapping===Il)?(h===void 0&&(h=new Ve(new Re(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ur(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(g.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Os)),h.material.toneMapped=_t.getTransfer(y.colorSpace)!==Nt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ve(new St(2,2),new en({name:"BackgroundMaterial",uniforms:Ur(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,g){_.getRGB(Ta,Cp(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(_,g=1){a.set(_),l=g,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:v,addToRenderList:m}}function Ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,L,G,U,W){let Z=!1,X=u(U,G,L);r!==X&&(r=X,c(r.object)),Z=p(b,U,G,W),Z&&x(b,U,G,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(b,L,G,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,G){let U=G.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let Z=W[L.id];Z===void 0&&(Z={},W[L.id]=Z);let X=Z[U];return X===void 0&&(X=d(l()),Z[U]=X),X}function d(b){let L=[],G=[],U=[];for(let W=0;W<t;W++)L[W]=0,G[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,L,G,U){let W=r.attributes,Z=L.attributes,X=0,se=G.getAttributes();for(let R in se)if(se[R].location>=0){let F=W[R],B=Z[R];if(B===void 0&&(R==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),R==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;X++}return r.attributesNum!==X||r.index!==U}function x(b,L,G,U){let W={},Z=L.attributes,X=0,se=G.getAttributes();for(let R in se)if(se[R].location>=0){let F=Z[R];F===void 0&&(R==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),R==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let B={};B.attribute=F,F&&F.data&&(B.data=F.data),W[R]=B,X++}r.attributes=W,r.attributesNum=X,r.index=U}function v(){let b=r.newAttributes;for(let L=0,G=b.length;L<G;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){let G=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;G[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),W[b]!==L&&(i.vertexAttribDivisor(b,L),W[b]=L)}function _(){let b=r.newAttributes,L=r.enabledAttributes;for(let G=0,U=L.length;G<U;G++)L[G]!==b[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function g(b,L,G,U,W,Z,X){X===!0?i.vertexAttribIPointer(b,L,G,W,Z):i.vertexAttribPointer(b,L,G,U,W,Z)}function y(b,L,G,U){v();let W=U.attributes,Z=G.getAttributes(),X=L.defaultAttributeValues;for(let se in Z){let R=Z[se];if(R.location>=0){let k=W[se];if(k===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let F=k.normalized,B=k.itemSize,he=e.get(k);if(he===void 0)continue;let Se=he.buffer,te=he.type,fe=he.bytesPerElement,ge=te===i.INT||te===i.UNSIGNED_INT||k.gpuType===vu;if(k.isInterleavedBufferAttribute){let O=k.data,J=O.stride,ee=k.offset;if(O.isInstancedInterleavedBuffer){for(let ue=0;ue<R.locationSize;ue++)f(R.location+ue,O.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ue=0;ue<R.locationSize;ue++)m(R.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let ue=0;ue<R.locationSize;ue++)g(R.location+ue,B/R.locationSize,te,F,J*fe,(ee+B/R.locationSize*ue)*fe,ge)}else{if(k.isInstancedBufferAttribute){for(let O=0;O<R.locationSize;O++)f(R.location+O,k.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let O=0;O<R.locationSize;O++)m(R.location+O);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let O=0;O<R.locationSize;O++)g(R.location+O,B/R.locationSize,te,F,B*fe,B/R.locationSize*O*fe,ge)}}else if(X!==void 0){let F=X[se];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(R.location,F);break;case 3:i.vertexAttrib3fv(R.location,F);break;case 4:i.vertexAttrib4fv(R.location,F);break;default:i.vertexAttrib1fv(R.location,F)}}}}_()}function S(){C();for(let b in n){let L=n[b];for(let G in L){let U=L[G];for(let W in U)h(U[W].object),delete U[W];delete L[G]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let G in L){let U=L[G];for(let W in U)h(U[W].object),delete U[W];delete L[G]}delete n[b.id]}function T(b){for(let L in n){let G=n[L];if(G[b.id]===void 0)continue;let U=G[b.id];for(let W in U)h(U[W].object),delete U[W];delete G[b.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Lx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function Nx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bi,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,g=_*4,y=f.clippingState||null;l.value=y,y=h(x,d,g,p);for(let S=0;S!==g;++S)y[S]=t[S];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let f=p+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let g=0,y=p;g!==v;++g,y+=4)o.copy(u[g]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ux(i){let e=new WeakMap;function t(o,a){return a===ih?o.mapping=Ar:a===sh&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ih||a===sh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=class extends el{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mr=4,yd=[.125,.215,.35,.446,.526,.582],ks=20,Dc=new ps,_d=new Ce,Nc=null,Uc=0,Oc=0,Bc=!1,Fs=(1+Math.sqrt(5))/2,pr=1/Fs,vd=[new V(-Fs,pr,0),new V(Fs,pr,0),new V(-pr,0,Fs),new V(pr,0,Fs),new V(0,Fs,-pr),new V(0,Fs,pr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Uc,Oc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Wn,format:Qn,colorSpace:Tn,depthBuffer:!1},s=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,s){let a=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_d),h.toneMapping=us,h.autoClear=!1;let p=new Xt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),x=new Ve(new Re,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(_d),v=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let g=this._cubeSize;Aa(s,_*g,f>2?g:0,g,g),h.setRenderTarget(s),v&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ar||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(s-r-1)%vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ks-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):ks;m>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ks}`);let f=[],_=0;for(let T=0;T<ks;++T){let C=T/v,M=Math.exp(-C*C/2);f.push(M),T===0?_+=M:T<m&&(_+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:g}=this;d.dTheta.value=x,d.mipInt.value=g-n;let y=this._sizeLods[s],S=3*y*(s>g-Mr?s-g+Mr:0),w=4*(this._cubeSize-y);Aa(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,Dc)}};function Ox(i){let e=[],t=[],n=[],s=i,r=i-Mr+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Mr?l=yd[o-i+Mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,f=1,_=new Float32Array(v*x*p),g=new Float32Array(m*x*p),y=new Float32Array(f*x*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,C=w>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(M,v*x*w),g.set(d,m*x*w);let b=[w,w,w,w,w,w];y.set(b,f*x*w)}let S=new Pt;S.setAttribute("position",new kt(_,v)),S.setAttribute("uv",new kt(g,m)),S.setAttribute("faceIndex",new kt(y,f)),e.push(S),s>Mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=Il,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(ks),s=new V(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function bd(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Sd(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Cu(){return`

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
	`}function Fx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ih||l===sh,h=l===Ar||l===Rr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Or(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Or(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let v=p[x];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let g=0,y=_.length;g<y;g+=3){let S=_[g+0],w=_[g+1],T=_[g+2];d.push(S,w,w,T,T,S)}}else if(x!==void 0){let _=x.array;v=x.version;for(let g=0,y=_.length/3-1;g<y;g+=3){let S=g+0,w=g+1,T=g+2;d.push(S,w,w,T,T,S)}}else return;let m=new(Ap(d)?Qa:ja)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*o,x),t.update(p,n,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function u(d,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,x);let f=0;for(let _=0;_<x;_++)f+=p[_]*v[_];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],g=0;p===!0&&(g=1),x===!0&&(g=2),v===!0&&(g=3);let y=a.attributes.position.count*g,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),T=new $a(w,y,S,u);T.type=ui,T.needsUpdate=!0;let C=g*4;for(let b=0;b<u;b++){let L=m[b],G=f[b],U=_[b],W=y*S*4*b;for(let Z=0;Z<L.count;Z++){let X=Z*C;p===!0&&(s.fromBufferAttribute(L,Z),w[W+X+0]=s.x,w[W+X+1]=s.y,w[W+X+2]=s.z,w[W+X+3]=0),x===!0&&(s.fromBufferAttribute(G,Z),w[W+X+4]=s.x,w[W+X+5]=s.y,w[W+X+6]=s.z,w[W+X+7]=0),v===!0&&(s.fromBufferAttribute(U,Z),w[W+X+8]=s.x,w[W+X+9]=s.y,w[W+X+10]=s.z,w[W+X+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ee(y,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var nl=class extends dn{constructor(e,t,n,s,r,o,a,l,c,h=Sr){if(h!==Sr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=Gs),n===void 0&&h===Pr&&(n=Cr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ip=new dn,wd=new nl(1,1),Lp=new $a,Dp=new Nh,Np=new tl,Ed=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ol(i,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),hn(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),hn(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),hn(t,n)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function n2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function o2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=Tp,r=wd):r=Ip,t.setTexture2D(e||r,s)}function a2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dp,s)}function l2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Np,s)}function c2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lp,s)}function h2(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Kx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}function u2(i,e){i.uniform1fv(this.addr,e)}function f2(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function d2(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function p2(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function m2(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g2(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x2(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y2(i,e){i.uniform1iv(this.addr,e)}function _2(i,e){i.uniform2iv(this.addr,e)}function v2(i,e){i.uniform3iv(this.addr,e)}function M2(i,e){i.uniform4iv(this.addr,e)}function b2(i,e){i.uniform1uiv(this.addr,e)}function S2(i,e){i.uniform2uiv(this.addr,e)}function w2(i,e){i.uniform3uiv(this.addr,e)}function E2(i,e){i.uniform4uiv(this.addr,e)}function T2(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ip,r[o])}function A2(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dp,r[o])}function R2(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Np,r[o])}function C2(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lp,r[o])}function P2(i){switch(i){case 5126:return u2;case 35664:return f2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return y2;case 35667:case 35671:return _2;case 35668:case 35672:return v2;case 35669:case 35673:return M2;case 5125:return b2;case 36294:return S2;case 36295:return w2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h2(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P2(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function I2(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),o=Fc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(t,c===void 0?new Bh(a,i,e):new Fh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zh(a),Pd(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);I2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L2=37297,D2=0;function N2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ld=new ut;function U2(i){_t._getMatrix(Ld,_t.workingColorSpace,i);let e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Dl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+N2(i.getShaderSource(e),o)}else return s}function O2(i,e){let t=U2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B2(i,e){let t;switch(e){case pu:t="Linear";break;case mu:t="Reinhard";break;case gu:t="Cineon";break;case Zo:t="ACESFilmic";break;case xu:t="AgX";break;case yu:t="Neutral";break;case Q0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new V;function F2(){_t.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function k2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Eo(i){return i!==""}function Nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(G2,W2)}var V2=new Map;function W2(i,e){let t=gt[e];if(t===void 0){let n=V2.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(X2,q2)}function q2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Y2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function K2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Rr:e="ENVMAP_TYPE_CUBE";break;case Il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rr:e="ENVMAP_MODE_REFRACTION";break}return e}function $2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dp:e="ENVMAP_BLENDING_MULTIPLY";break;case J0:e="ENVMAP_BLENDING_MIX";break;case j0:e="ENVMAP_BLENDING_ADD";break}return e}function J2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function j2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Y2(t),c=K2(t),h=Z2(t),u=$2(t),d=J2(t),p=z2(t),x=k2(r),v=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Eo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Eo).join(`
`),f.length>0&&(f+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),f=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==us?"#define TONE_MAPPING":"",t.toneMapping!==us?gt.tonemapping_pars_fragment:"",t.toneMapping!==us?B2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,O2("linearToOutputTexel",t.outputColorSpace),F2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=kh(o),o=Nd(o,t),o=Ud(o,t),a=kh(a),a=Nd(a,t),a=Ud(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let g=_+m+o,y=_+f+a,S=Id(s,s.VERTEX_SHADER,g),w=Id(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(S).trim(),W=s.getShaderInfoLog(w).trim(),Z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{let se=Dd(s,S,"vertex"),R=Dd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+se+`
`+R)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(U===""||W==="")&&(X=!1);X&&(L.diagnostics={runnable:Z,programLog:G,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(S),s.deleteShader(w),C=new Er(s,v),M=H2(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,L2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var Q2=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}};function ey(i,e,t,n,s,r,o){let a=new Ja,l=new Hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,L,G,U){let W=G.fog,Z=U.geometry,X=M.isMeshStandardMaterial?G.environment:null,se=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),R=se&&se.mapping===Il?se.image.height:null,k=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let F=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,B=F!==void 0?F.length:0,he=0;Z.morphAttributes.position!==void 0&&(he=1),Z.morphAttributes.normal!==void 0&&(he=2),Z.morphAttributes.color!==void 0&&(he=3);let Se,te,fe,ge;if(k){let ft=yi[k];Se=ft.vertexShader,te=ft.fragmentShader}else Se=M.vertexShader,te=M.fragmentShader,l.update(M),fe=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);let O=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ee=U.isInstancedMesh===!0,ue=U.isBatchedMesh===!0,ye=!!M.map,j=!!M.matcap,ce=!!se,N=!!M.aoMap,q=!!M.lightMap,K=!!M.bumpMap,le=!!M.normalMap,I=!!M.displacementMap,Y=!!M.emissiveMap,$=!!M.metalnessMap,A=!!M.roughnessMap,E=M.anisotropy>0,z=M.clearcoat>0,ie=M.dispersion>0,ne=M.iridescence>0,ae=M.sheen>0,Te=M.transmission>0,xe=E&&!!M.anisotropyMap,_e=z&&!!M.clearcoatMap,Fe=z&&!!M.clearcoatNormalMap,Me=z&&!!M.clearcoatRoughnessMap,Ie=ne&&!!M.iridescenceMap,Ke=ne&&!!M.iridescenceThicknessMap,We=ae&&!!M.sheenColorMap,Le=ae&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Je=!!M.specularColorMap,rt=!!M.specularIntensityMap,Q=Te&&!!M.transmissionMap,ze=Te&&!!M.thicknessMap,me=!!M.gradientMap,we=!!M.alphaMap,ke=M.alphaTest>0,Ue=!!M.alphaHash,nt=!!M.extensions,yt=us;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(yt=i.toneMapping);let At={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:te,defines:M.defines,customVertexShaderID:fe,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ue,batchingColor:ue&&U._colorsTexture!==null,instancing:ee,instancingColor:ee&&U.instanceColor!==null,instancingMorph:ee&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Tn,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:j,envMap:ce,envMapMode:ce&&se.mapping,envMapCubeUVHeight:R,aoMap:N,lightMap:q,bumpMap:K,normalMap:le,displacementMap:d&&I,emissiveMap:Y,normalMapObjectSpace:le&&M.normalMapType===sm,normalMapTangentSpace:le&&M.normalMapType===Ep,metalnessMap:$,roughnessMap:A,anisotropy:E,anisotropyMap:xe,clearcoat:z,clearcoatMap:_e,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Me,dispersion:ie,iridescence:ne,iridescenceMap:Ie,iridescenceThicknessMap:Ke,sheen:ae,sheenColorMap:We,sheenRoughnessMap:Le,specularMap:Ze,specularColorMap:Je,specularIntensityMap:rt,transmission:Te,transmissionMap:Q,thicknessMap:ze,gradientMap:me,opaque:M.transparent===!1&&M.blending===hs&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:ke,alphaHash:Ue,combine:M.combine,mapUv:ye&&v(M.map.channel),aoMapUv:N&&v(M.aoMap.channel),lightMapUv:q&&v(M.lightMap.channel),bumpMapUv:K&&v(M.bumpMap.channel),normalMapUv:le&&v(M.normalMap.channel),displacementMapUv:I&&v(M.displacementMap.channel),emissiveMapUv:Y&&v(M.emissiveMap.channel),metalnessMapUv:$&&v(M.metalnessMap.channel),roughnessMapUv:A&&v(M.roughnessMap.channel),anisotropyMapUv:xe&&v(M.anisotropyMap.channel),clearcoatMapUv:_e&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(M.sheenRoughnessMap.channel),specularMapUv:Ze&&v(M.specularMap.channel),specularColorMapUv:Je&&v(M.specularColorMap.channel),specularIntensityMapUv:rt&&v(M.specularIntensityMap.channel),transmissionMapUv:Q&&v(M.transmissionMap.channel),thicknessMapUv:ze&&v(M.thicknessMap.channel),alphaMapUv:we&&v(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(le||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(ye||we),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&_t.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:Y&&M.emissiveMap.isVideoTexture===!0&&_t.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:nt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=x[M.type],L;if(b){let G=yi[b];L=bs.clone(G.uniforms)}else L=M.uniforms;return L}function S(M,b){let L;for(let G=0,U=h.length;G<U;G++){let W=h[G];if(W.cacheKey===b){L=W,++L.usedTimes;break}}return L===void 0&&(L=new j2(i,b,M,r),h.push(L)),L}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function ty(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,x,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function a(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||ny),n.length>1&&n.sort(d||Fd),s.length>1&&s.sort(d||Fd)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new zd,i.set(n,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ce};break;case"SpotLight":t={position:new V,direction:new V,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oy=0;function ay(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ly(i){let e=new sy,t=ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new ot,o=new ot;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,_=0,g=0,y=0,S=0,w=0,T=0;c.sort(ay);for(let M=0,b=c.length;M<b;M++){let L=c[M],G=L.color,U=L.intensity,W=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*U,u+=G.g*U,d+=G.b*U;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],U);T++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let se=L.shadow,R=t.get(L);R.shadowIntensity=se.intensity,R.shadowBias=se.bias,R.shadowNormalBias=se.normalBias,R.shadowRadius=se.radius,R.shadowMapSize=se.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=X,p++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(G).multiplyScalar(U),X.distance=W,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;let se=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,se.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=se.matrix,L.castShadow){let R=t.get(L);R.shadowIntensity=se.intensity,R.shadowBias=se.bias,R.shadowNormalBias=se.normalBias,R.shadowRadius=se.radius,R.shadowMapSize=se.mapSize,n.spotShadow[v]=R,n.spotShadowMap[v]=Z,y++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(G).multiplyScalar(U),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let se=L.shadow,R=t.get(L);R.shadowIntensity=se.intensity,R.shadowBias=se.bias,R.shadowNormalBias=se.normalBias,R.shadowRadius=se.radius,R.shadowMapSize=se.mapSize,R.shadowCameraNear=se.camera.near,R.shadowCameraFar=se.camera.far,n.pointShadow[x]=R,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=L.shadow.matrix,g++}n.point[x]=X,x++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(U),X.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==g||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=p,C.pointLength=x,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=g,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=T,n.version=oy++)}function l(c,h){let u=0,d=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let g=c[f];if(g.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(g.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(g.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(g.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(g.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function kd(i){let e=new ly(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kd(i),e.set(s,[a])):r>=o.length?(a=new kd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vh=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wh=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function fy(i,e,t){let n=new Uo,s=new Ee,r=new Ee,o=new Rt,a=new Vh({depthPacking:im}),l=new Wh,c={},h=t.maxTextureSize,u={[vi]:Sn,[Sn]:vi,[$t]:$t},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Pt;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let f=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(_i),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=f!==Oi&&this.type===Oi,W=f===Oi&&this.type!==Oi;for(let Z=0,X=w.length;Z<X;Z++){let se=w[Z],R=se.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let k=R.getFrameExtents();if(s.multiply(k),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,R.mapSize.y=r.y)),R.map===null||U===!0||W===!0){let B=this.type!==Oi?{minFilter:wn,magFilter:wn}:{};R.map!==null&&R.map.dispose(),R.map=new yn(s.x,s.y,B),R.map.texture.name=se.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let F=R.getViewportCount();for(let B=0;B<F;B++){let he=R.getViewport(B);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),G.viewport(o),R.updateMatrices(se,B),n=R.getFrustum(),y(T,C,R.camera,se,this.type)}R.isPointLightShadow!==!0&&this.type===Oi&&_(R,C),R.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,L)};function _(w,T){let C=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,C,p,v,null)}function g(w,T,C,M){let b=null,L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let G=b.uuid,U=T.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let Z=W[U];Z===void 0&&(Z=b.clone(),W[U]=Z,T.addEventListener("dispose",S)),b=Z}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Oi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=C}return b}function y(w,T,C,M,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Oi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let U=e.update(w),W=w.material;if(Array.isArray(W)){let Z=U.groups;for(let X=0,se=Z.length;X<se;X++){let R=Z[X],k=W[R.materialIndex];if(k&&k.visible){let F=g(w,k,M,b);w.onBeforeShadow(i,w,T,C,U,F,R),i.renderBufferDirect(C,null,U,F,w,R),w.onAfterShadow(i,w,T,C,U,F,R)}}}else if(W.visible){let Z=g(w,W,M,b);w.onBeforeShadow(i,w,T,C,U,Z,null),i.renderBufferDirect(C,null,U,Z,w,null),w.onAfterShadow(i,w,T,C,U,Z,null)}}let G=w.children;for(let U=0,W=G.length;U<W;U++)y(G[U],T,C,M,b)}function S(w){w.target.removeEventListener("dispose",S);for(let C in c){let M=c[C],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var dy={[$c]:Jc,[jc]:th,[Qc]:nh,[Tr]:eh,[Jc]:$c,[th]:jc,[nh]:Qc,[eh]:Tr};function py(i,e){function t(){let Q=!1,ze=new Rt,me=null,we=new Rt(0,0,0,0);return{setMask:function(ke){me!==ke&&!Q&&(i.colorMask(ke,ke,ke,ke),me=ke)},setLocked:function(ke){Q=ke},setClear:function(ke,Ue,nt,yt,At){At===!0&&(ke*=yt,Ue*=yt,nt*=yt),ze.set(ke,Ue,nt,yt),we.equals(ze)===!1&&(i.clearColor(ke,Ue,nt,yt),we.copy(ze))},reset:function(){Q=!1,me=null,we.set(-1,0,0,0)}}}function n(){let Q=!1,ze=!1,me=null,we=null,ke=null;return{setReversed:function(Ue){if(ze!==Ue){let nt=e.get("EXT_clip_control");ze?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let yt=ke;ke=null,this.setClear(yt)}ze=Ue},getReversed:function(){return ze},setTest:function(Ue){Ue?O(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ue){me!==Ue&&!Q&&(i.depthMask(Ue),me=Ue)},setFunc:function(Ue){if(ze&&(Ue=dy[Ue]),we!==Ue){switch(Ue){case $c:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case jc:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Qc:i.depthFunc(i.EQUAL);break;case eh:i.depthFunc(i.GEQUAL);break;case th:i.depthFunc(i.GREATER);break;case nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ue}},setLocked:function(Ue){Q=Ue},setClear:function(Ue){ke!==Ue&&(ze&&(Ue=1-Ue),i.clearDepth(Ue),ke=Ue)},reset:function(){Q=!1,me=null,we=null,ke=null,ze=!1}}}function s(){let Q=!1,ze=null,me=null,we=null,ke=null,Ue=null,nt=null,yt=null,At=null;return{setTest:function(ft){Q||(ft?O(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ft){ze!==ft&&!Q&&(i.stencilMask(ft),ze=ft)},setFunc:function(ft,mn,Bn){(me!==ft||we!==mn||ke!==Bn)&&(i.stencilFunc(ft,mn,Bn),me=ft,we=mn,ke=Bn)},setOp:function(ft,mn,Bn){(Ue!==ft||nt!==mn||yt!==Bn)&&(i.stencilOp(ft,mn,Bn),Ue=ft,nt=mn,yt=Bn)},setLocked:function(ft){Q=ft},setClear:function(ft){At!==ft&&(i.clearStencil(ft),At=ft)},reset:function(){Q=!1,ze=null,me=null,we=null,ke=null,Ue=null,nt=null,yt=null,At=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,_=null,g=null,y=null,S=null,w=null,T=new Ce(0,0,0),C=0,M=!1,b=null,L=null,G=null,U=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(R)[1]),X=se>=1):R.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),X=se>=2);let k=null,F={},B=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Se=new Rt().fromArray(B),te=new Rt().fromArray(he);function fe(Q,ze,me,we){let ke=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(Q,Ue),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<me;nt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(ze+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ue}let ge={};ge[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(Tr),K(!1),le(Vf),O(i.CULL_FACE),N(_i);function O(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function J(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function ee(Q,ze){return u[Q]!==ze?(i.bindFramebuffer(Q,ze),u[Q]=ze,Q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),Q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function ue(Q,ze){let me=p,we=!1;if(Q){me=d.get(ze),me===void 0&&(me=[],d.set(ze,me));let ke=Q.textures;if(me.length!==ke.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,nt=ke.length;Ue<nt;Ue++)me[Ue]=i.COLOR_ATTACHMENT0+Ue;me.length=ke.length,we=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,we=!0);we&&i.drawBuffers(me)}function ye(Q){return x!==Q?(i.useProgram(Q),x=Q,!0):!1}let j={[zs]:i.FUNC_ADD,[N0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};j[O0]=i.MIN,j[B0]=i.MAX;let ce={[F0]:i.ZERO,[z0]:i.ONE,[k0]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[q0]:i.SRC_ALPHA_SATURATE,[W0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[H0]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[X0]:i.ONE_MINUS_DST_COLOR,[V0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[K0]:i.ONE_MINUS_CONSTANT_COLOR,[Z0]:i.CONSTANT_ALPHA,[$0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(Q,ze,me,we,ke,Ue,nt,yt,At,ft){if(Q===_i){v===!0&&(J(i.BLEND),v=!1);return}if(v===!1&&(O(i.BLEND),v=!0),Q!==D0){if(Q!==m||ft!==M){if((f!==zs||y!==zs)&&(i.blendEquation(i.FUNC_ADD),f=zs,y=zs),ft)switch(Q){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}_=null,g=null,S=null,w=null,T.set(0,0,0),C=0,m=Q,M=ft}return}ke=ke||ze,Ue=Ue||me,nt=nt||we,(ze!==f||ke!==y)&&(i.blendEquationSeparate(j[ze],j[ke]),f=ze,y=ke),(me!==_||we!==g||Ue!==S||nt!==w)&&(i.blendFuncSeparate(ce[me],ce[we],ce[Ue],ce[nt]),_=me,g=we,S=Ue,w=nt),(yt.equals(T)===!1||At!==C)&&(i.blendColor(yt.r,yt.g,yt.b,At),T.copy(yt),C=At),m=Q,M=!1}function q(Q,ze){Q.side===$t?J(i.CULL_FACE):O(i.CULL_FACE);let me=Q.side===Sn;ze&&(me=!me),K(me),Q.blending===hs&&Q.transparent===!1?N(_i):N(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let we=Q.stencilWrite;a.setTest(we),we&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Y(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(Q){b!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),b=Q)}function le(Q){Q!==I0?(O(i.CULL_FACE),Q!==L&&(Q===Vf?i.cullFace(i.BACK):Q===L0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),L=Q}function I(Q){Q!==G&&(X&&i.lineWidth(Q),G=Q)}function Y(Q,ze,me){Q?(O(i.POLYGON_OFFSET_FILL),(U!==ze||W!==me)&&(i.polygonOffset(ze,me),U=ze,W=me)):J(i.POLYGON_OFFSET_FILL)}function $(Q){Q?O(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function A(Q){Q===void 0&&(Q=i.TEXTURE0+Z-1),k!==Q&&(i.activeTexture(Q),k=Q)}function E(Q,ze,me){me===void 0&&(k===null?me=i.TEXTURE0+Z-1:me=k);let we=F[me];we===void 0&&(we={type:void 0,texture:void 0},F[me]=we),(we.type!==Q||we.texture!==ze)&&(k!==me&&(i.activeTexture(me),k=me),i.bindTexture(Q,ze||ge[Q]),we.type=Q,we.texture=ze)}function z(){let Q=F[k];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Fe(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ie(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function We(Q){Se.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Se.copy(Q))}function Le(Q){te.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),te.copy(Q))}function Ze(Q,ze){let me=c.get(ze);me===void 0&&(me=new WeakMap,c.set(ze,me));let we=me.get(Q);we===void 0&&(we=i.getUniformBlockIndex(ze,Q.name),me.set(Q,we))}function Je(Q,ze){let we=c.get(ze).get(Q);l.get(ze)!==we&&(i.uniformBlockBinding(ze,we,Q.__bindingPointIndex),l.set(ze,we))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,F={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,_=null,g=null,y=null,S=null,w=null,T=new Ce(0,0,0),C=0,M=!1,b=null,L=null,G=null,U=null,W=null,Se.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:J,bindFramebuffer:ee,drawBuffers:ue,useProgram:ye,setBlending:N,setMaterial:q,setFlipSided:K,setCullFace:le,setLineWidth:I,setPolygonOffset:Y,setScissorTest:$,activeTexture:A,bindTexture:E,unbindTexture:z,compressedTexImage2D:ie,compressedTexImage3D:ne,texImage2D:Ie,texImage3D:Ke,updateUBOMapping:Ze,uniformBlockBinding:Je,texStorage2D:Fe,texStorage3D:Me,texSubImage2D:ae,texSubImage3D:Te,compressedTexSubImage2D:xe,compressedTexSubImage3D:_e,scissor:We,viewport:Le,reset:rt}}function Hd(i,e,t,n){let s=my(n);switch(t){case yp:return i*e;case vp:return i*e;case Mp:return i*e*2;case Su:return i*e/s.components*s.byteLength;case wu:return i*e/s.components*s.byteLength;case bp:return i*e*2/s.components*s.byteLength;case Eu:return i*e*2/s.components*s.byteLength;case _p:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Tu:return i*e*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(e,8)/4;case rh:case ah:return Math.max(i,8)*Math.max(e,8)/2;case ch:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case Th:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sp:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function my(i){switch(i){case Gi:case mp:return{byteLength:1,components:1};case Do:case gp:case Wn:return{byteLength:2,components:1};case Mu:case bu:return{byteLength:2,components:4};case Gs:case vu:case ui:return{byteLength:4,components:1};case xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,E){return p?new OffscreenCanvas(A,E):No("canvas")}function v(A,E,z){let ie=1,ne=$(A);if((ne.width>z||ne.height>z)&&(ie=z/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(ie*ne.width),Te=Math.floor(ie*ne.height);u===void 0&&(u=x(ae,Te));let xe=E?x(ae,Te):u;return xe.width=ae,xe.height=Te,xe.getContext("2d").drawImage(A,0,0,ae,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ae+"x"+Te+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(A,E,z,ie,ne=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae=E;if(E===i.RED&&(z===i.FLOAT&&(ae=i.R32F),z===i.HALF_FLOAT&&(ae=i.R16F),z===i.UNSIGNED_BYTE&&(ae=i.R8)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ae=i.R8UI),z===i.UNSIGNED_SHORT&&(ae=i.R16UI),z===i.UNSIGNED_INT&&(ae=i.R32UI),z===i.BYTE&&(ae=i.R8I),z===i.SHORT&&(ae=i.R16I),z===i.INT&&(ae=i.R32I)),E===i.RG&&(z===i.FLOAT&&(ae=i.RG32F),z===i.HALF_FLOAT&&(ae=i.RG16F),z===i.UNSIGNED_BYTE&&(ae=i.RG8)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ae=i.RG8UI),z===i.UNSIGNED_SHORT&&(ae=i.RG16UI),z===i.UNSIGNED_INT&&(ae=i.RG32UI),z===i.BYTE&&(ae=i.RG8I),z===i.SHORT&&(ae=i.RG16I),z===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),z===i.UNSIGNED_INT&&(ae=i.RGB32UI),z===i.BYTE&&(ae=i.RGB8I),z===i.SHORT&&(ae=i.RGB16I),z===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),z===i.UNSIGNED_INT&&(ae=i.RGBA32UI),z===i.BYTE&&(ae=i.RGBA8I),z===i.SHORT&&(ae=i.RGBA16I),z===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),E===i.RGBA){let Te=ne?Dl:_t.getTransfer(ie);z===i.FLOAT&&(ae=i.RGBA32F),z===i.HALF_FLOAT&&(ae=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ae=Te===Nt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(A,E){let z;return A?E===null||E===Gs||E===Cr?z=i.DEPTH24_STENCIL8:E===ui?z=i.DEPTH32F_STENCIL8:E===Do&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gs||E===Cr?z=i.DEPTH_COMPONENT24:E===ui?z=i.DEPTH_COMPONENT32F:E===Do&&(z=i.DEPTH_COMPONENT16),z}function S(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function w(A){let E=A.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&h.delete(E)}function T(A){let E=A.target;E.removeEventListener("dispose",T),b(E)}function C(A){let E=n.get(A);if(E.__webglInit===void 0)return;let z=A.source,ie=d.get(z);if(ie){let ne=ie[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(A),Object.keys(ie).length===0&&d.delete(z)}n.remove(A)}function M(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let z=A.source,ie=d.get(z);delete ie[E.__cacheKey],o.memory.textures--}function b(A){let E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ne=0;ne<E.__webglFramebuffer[ie].length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ie][ne]);else i.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[ie]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let z=A.textures;for(let ie=0,ne=z.length;ie<ne;ie++){let ae=n.get(z[ie]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(z[ie])}n.remove(A)}let L=0;function G(){L=0}function U(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function W(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function Z(A,E){let z=n.get(A);if(A.isVideoTexture&&I(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let ie=A.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(z,A,E);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function X(A,E){let z=n.get(A);if(A.version>0&&z.__version!==A.version){te(z,A,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function se(A,E){let z=n.get(A);if(A.version>0&&z.__version!==A.version){te(z,A,E);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function R(A,E){let z=n.get(A);if(A.version>0&&z.__version!==A.version){fe(z,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let k={[Hi]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},F={[wn]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},B={[rm]:i.NEVER,[um]:i.ALWAYS,[om]:i.LESS,[Tp]:i.LEQUAL,[am]:i.EQUAL,[hm]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function he(A,E){if(E.type===ui&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===To||E.magFilter===vr||E.magFilter===jn||E.minFilter===Nn||E.minFilter===To||E.minFilter===vr||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,k[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,k[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,k[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,F[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,F[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,B[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wn||E.minFilter!==vr&&E.minFilter!==jn||E.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Se(A,E){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",w));let ie=E.source,ne=d.get(ie);ne===void 0&&(ne={},d.set(ie,ne));let ae=W(E);if(ae!==A.__cacheKey){ne[ae]===void 0&&(ne[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[ae].usedTimes++;let Te=ne[A.__cacheKey];Te!==void 0&&(ne[A.__cacheKey].usedTimes--,Te.usedTimes===0&&M(E)),A.__cacheKey=ae,A.__webglTexture=ne[ae].texture}return z}function te(A,E,z){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let ne=Se(A,E),ae=E.source;t.bindTexture(ie,A.__webglTexture,i.TEXTURE0+z);let Te=n.get(ae);if(ae.version!==Te.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);let xe=_t.getPrimaries(_t.workingColorSpace),_e=E.colorSpace===as?null:_t.getPrimaries(E.colorSpace),Fe=E.colorSpace===as||xe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Me=v(E.image,!1,s.maxTextureSize);Me=Y(E,Me);let Ie=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type),We=g(E.internalFormat,Ie,Ke,E.colorSpace,E.isVideoTexture);he(ie,E);let Le,Ze=E.mipmaps,Je=E.isVideoTexture!==!0,rt=Te.__version===void 0||ne===!0,Q=ae.dataReady,ze=S(E,Me);if(E.isDepthTexture)We=y(E.format===Pr,E.type),rt&&(Je?t.texStorage2D(i.TEXTURE_2D,1,We,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,We,Me.width,Me.height,0,Ie,Ke,null));else if(E.isDataTexture)if(Ze.length>0){Je&&rt&&t.texStorage2D(i.TEXTURE_2D,ze,We,Ze[0].width,Ze[0].height);for(let me=0,we=Ze.length;me<we;me++)Le=Ze[me],Je?Q&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ie,Ke,Le.data):t.texImage2D(i.TEXTURE_2D,me,We,Le.width,Le.height,0,Ie,Ke,Le.data);E.generateMipmaps=!1}else Je?(rt&&t.texStorage2D(i.TEXTURE_2D,ze,We,Me.width,Me.height),Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Ie,Ke,Me.data)):t.texImage2D(i.TEXTURE_2D,0,We,Me.width,Me.height,0,Ie,Ke,Me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Je&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,We,Ze[0].width,Ze[0].height,Me.depth);for(let me=0,we=Ze.length;me<we;me++)if(Le=Ze[me],E.format!==Qn)if(Ie!==null)if(Je){if(Q)if(E.layerUpdates.size>0){let ke=Hd(Le.width,Le.height,E.format,E.type);for(let Ue of E.layerUpdates){let nt=Le.data.subarray(Ue*ke/Le.data.BYTES_PER_ELEMENT,(Ue+1)*ke/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ue,Le.width,Le.height,1,Ie,nt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,Me.depth,Ie,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,We,Le.width,Le.height,Me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?Q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,Me.depth,Ie,Ke,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,We,Le.width,Le.height,Me.depth,0,Ie,Ke,Le.data)}else{Je&&rt&&t.texStorage2D(i.TEXTURE_2D,ze,We,Ze[0].width,Ze[0].height);for(let me=0,we=Ze.length;me<we;me++)Le=Ze[me],E.format!==Qn?Ie!==null?Je?Q&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ie,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,me,We,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?Q&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ie,Ke,Le.data):t.texImage2D(i.TEXTURE_2D,me,We,Le.width,Le.height,0,Ie,Ke,Le.data)}else if(E.isDataArrayTexture)if(Je){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,We,Me.width,Me.height,Me.depth),Q)if(E.layerUpdates.size>0){let me=Hd(Me.width,Me.height,E.format,E.type);for(let we of E.layerUpdates){let ke=Me.data.subarray(we*me/Me.data.BYTES_PER_ELEMENT,(we+1)*me/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Me.width,Me.height,1,Ie,Ke,ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ie,Ke,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,Me.width,Me.height,Me.depth,0,Ie,Ke,Me.data);else if(E.isData3DTexture)Je?(rt&&t.texStorage3D(i.TEXTURE_3D,ze,We,Me.width,Me.height,Me.depth),Q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ie,Ke,Me.data)):t.texImage3D(i.TEXTURE_3D,0,We,Me.width,Me.height,Me.depth,0,Ie,Ke,Me.data);else if(E.isFramebufferTexture){if(rt)if(Je)t.texStorage2D(i.TEXTURE_2D,ze,We,Me.width,Me.height);else{let me=Me.width,we=Me.height;for(let ke=0;ke<ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,We,me,we,0,Ie,Ke,null),me>>=1,we>>=1}}else if(Ze.length>0){if(Je&&rt){let me=$(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ze,We,me.width,me.height)}for(let me=0,we=Ze.length;me<we;me++)Le=Ze[me],Je?Q&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ie,Ke,Le):t.texImage2D(i.TEXTURE_2D,me,We,Ie,Ke,Le);E.generateMipmaps=!1}else if(Je){if(rt){let me=$(Me);t.texStorage2D(i.TEXTURE_2D,ze,We,me.width,me.height)}Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ke,Me)}else t.texImage2D(i.TEXTURE_2D,0,We,Ie,Ke,Me);m(E)&&f(ie),Te.__version=ae.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function fe(A,E,z){if(E.image.length!==6)return;let ie=Se(A,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let ae=n.get(ne);if(ne.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);let Te=_t.getPrimaries(_t.workingColorSpace),xe=E.colorSpace===as?null:_t.getPrimaries(E.colorSpace),_e=E.colorSpace===as||Te===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Me=E.image[0]&&E.image[0].isDataTexture,Ie=[];for(let we=0;we<6;we++)!Fe&&!Me?Ie[we]=v(E.image[we],!0,s.maxCubemapSize):Ie[we]=Me?E.image[we].image:E.image[we],Ie[we]=Y(E,Ie[we]);let Ke=Ie[0],We=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Ze=g(E.internalFormat,We,Le,E.colorSpace),Je=E.isVideoTexture!==!0,rt=ae.__version===void 0||ie===!0,Q=ne.dataReady,ze=S(E,Ke);he(i.TEXTURE_CUBE_MAP,E);let me;if(Fe){Je&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ze,Ke.width,Ke.height);for(let we=0;we<6;we++){me=Ie[we].mipmaps;for(let ke=0;ke<me.length;ke++){let Ue=me[ke];E.format!==Qn?We!==null?Je?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke,0,0,Ue.width,Ue.height,We,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke,Ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke,0,0,Ue.width,Ue.height,We,Le,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke,Ze,Ue.width,Ue.height,0,We,Le,Ue.data)}}}else{if(me=E.mipmaps,Je&&rt){me.length>0&&ze++;let we=$(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ze,we.width,we.height)}for(let we=0;we<6;we++)if(Me){Je?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ie[we].width,Ie[we].height,We,Le,Ie[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ze,Ie[we].width,Ie[we].height,0,We,Le,Ie[we].data);for(let ke=0;ke<me.length;ke++){let nt=me[ke].image[we].image;Je?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke+1,0,0,nt.width,nt.height,We,Le,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke+1,Ze,nt.width,nt.height,0,We,Le,nt.data)}}else{Je?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,We,Le,Ie[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ze,We,Le,Ie[we]);for(let ke=0;ke<me.length;ke++){let Ue=me[ke];Je?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke+1,0,0,We,Le,Ue.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ke+1,Ze,We,Le,Ue.image[we])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),ae.__version=ne.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ge(A,E,z,ie,ne,ae){let Te=r.convert(z.format,z.colorSpace),xe=r.convert(z.type),_e=g(z.internalFormat,Te,xe,z.colorSpace),Fe=n.get(E),Me=n.get(z);if(Me.__renderTarget=E,!Fe.__hasExternalTextures){let Ie=Math.max(1,E.width>>ae),Ke=Math.max(1,E.height>>ae);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ae,_e,Ie,Ke,E.depth,0,Te,xe,null):t.texImage2D(ne,ae,_e,Ie,Ke,0,Te,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ne,Me.__webglTexture,0,K(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ne,Me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(A,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let ie=E.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ae=y(E.stencilBuffer,ne),Te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=K(E);le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ae,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,A)}else{let ie=E.textures;for(let ne=0;ne<ie.length;ne++){let ae=ie[ne],Te=r.convert(ae.format,ae.colorSpace),xe=r.convert(ae.type),_e=g(ae.internalFormat,Te,xe,ae.colorSpace),Fe=K(E);z&&le(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,_e,E.width,E.height):le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(E.depthTexture);ie.__renderTarget=E,(!ie.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);let ne=ie.__webglTexture,ae=K(E);if(E.depthTexture.format===Sr)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(E.depthTexture.format===Pr)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ee(A){let E=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=ie}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");J(E.__webglFramebuffer,A)}else if(z){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),O(E.__webglDepthbuffer[ie],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),O(E.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(A,E,z){let ie=n.get(A);E!==void 0&&ge(ie.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ee(A)}function ye(A){let E=A.texture,z=n.get(A),ie=n.get(E);A.addEventListener("dispose",T);let ne=A.textures,ae=A.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),ae){z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[xe]=[];for(let _e=0;_e<E.mipmaps.length;_e++)z.__webglFramebuffer[xe][_e]=i.createFramebuffer()}else z.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)z.__webglFramebuffer[xe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let xe=0,_e=ne.length;xe<_e;xe++){let Fe=n.get(ne[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&le(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let xe=0;xe<ne.length;xe++){let _e=ne[xe];z.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let Fe=r.convert(_e.format,_e.colorSpace),Me=r.convert(_e.type),Ie=g(_e.internalFormat,Fe,Me,_e.colorSpace,A.isXRRenderTarget===!0),Ke=K(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,z.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),O(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),he(i.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)ge(z.__webglFramebuffer[xe][_e],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e);else ge(z.__webglFramebuffer[xe],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let xe=0,_e=ne.length;xe<_e;xe++){let Fe=ne[xe],Me=n.get(Fe);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),he(i.TEXTURE_2D,Fe),ge(z.__webglFramebuffer,A,Fe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Fe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ie.__webglTexture),he(xe,E),E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)ge(z.__webglFramebuffer[_e],A,E,i.COLOR_ATTACHMENT0,xe,_e);else ge(z.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,xe,0);m(E)&&f(xe),t.unbindTexture()}A.depthBuffer&&ee(A)}function j(A){let E=A.textures;for(let z=0,ie=E.length;z<ie;z++){let ne=E[z];if(m(ne)){let ae=_(A),Te=n.get(ne).__webglTexture;t.bindTexture(ae,Te),f(ae),t.unbindTexture()}}}let ce=[],N=[];function q(A){if(A.samples>0){if(le(A)===!1){let E=A.textures,z=A.width,ie=A.height,ne=i.COLOR_BUFFER_BIT,ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(A),xe=E.length>1;if(xe)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);let Fe=n.get(E[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,z,ie,0,0,z,ie,ne,i.NEAREST),l===!0&&(ce.length=0,N.length=0,ce.push(i.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(ae),N.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);let Fe=n.get(E[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function K(A){return Math.min(s.maxSamples,A.samples)}function le(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(A){let E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function Y(A,E){let z=A.colorSpace,ie=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Tn&&z!==as&&(_t.getTransfer(z)===Nt?(ie!==Qn||ne!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function $(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=se,this.setTextureCube=R,this.rebindTextures=ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=le}function xy(i,e){function t(n,s=as){let r,o=_t.getTransfer(s);if(n===Gi)return i.UNSIGNED_BYTE;if(n===Mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mp)return i.BYTE;if(n===gp)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===vu)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===yp)return i.ALPHA;if(n===_p)return i.RGB;if(n===Qn)return i.RGBA;if(n===vp)return i.LUMINANCE;if(n===Mp)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Su)return i.RED;if(n===wu)return i.RED_INTEGER;if(n===bp)return i.RG;if(n===Eu)return i.RG_INTEGER;if(n===Tu)return i.RGBA_INTEGER;if(n===Ga||n===Va||n===Wa||n===Xa)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===oh||n===ah||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===hh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh||n===bh||n===Sh||n===wh||n===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sp||n===Rh||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xh=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},yy={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends ds{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,v=new qh,m=t.getContextAttributes(),f=null,_=null,g=[],y=[],S=new Ee,w=null,T=new ln;T.viewport=new Rt;let C=new ln;C.viewport=new Rt;let M=[T,C],b=new Xh,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=g[te];return fe===void 0&&(fe=new Co,g[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=g[te];return fe===void 0&&(fe=new Co,g[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=g[te];return fe===void 0&&(fe=new Co,g[te]=fe),fe.getHandSpace()};function U(te){let fe=y.indexOf(te.inputSource);if(fe===-1)return;let ge=g[fe];ge!==void 0&&(ge.update(te.inputSource,te.frame,c||o),ge.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let te=0;te<g.length;te++){let fe=y[te];fe!==null&&(y[te]=null,g[te].disconnect(fe))}L=null,G=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,_=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0){let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new yn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,ge=null,O=null;m.depth&&(O=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Pr:Sr,ge=m.stencil?Cr:Gs);let J={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(J),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new yn(d.textureWidth,d.textureHeight,{format:Qn,type:Gi,depthTexture:new nl(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(te){for(let fe=0;fe<te.removed.length;fe++){let ge=te.removed[fe],O=y.indexOf(ge);O>=0&&(y[O]=null,g[O].disconnect(ge))}for(let fe=0;fe<te.added.length;fe++){let ge=te.added[fe],O=y.indexOf(ge);if(O===-1){for(let ee=0;ee<g.length;ee++)if(ee>=y.length){y.push(ge),O=ee;break}else if(y[ee]===null){y[ee]=ge,O=ee;break}if(O===-1)break}let J=g[O];J&&J.connect(ge)}}let X=new V,se=new V;function R(te,fe,ge){X.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(ge.matrixWorld);let O=X.distanceTo(se),J=fe.projectionMatrix.elements,ee=ge.projectionMatrix.elements,ue=J[14]/(J[10]-1),ye=J[14]/(J[10]+1),j=(J[9]+1)/J[5],ce=(J[9]-1)/J[5],N=(J[8]-1)/J[0],q=(ee[8]+1)/ee[0],K=ue*N,le=ue*q,I=O/(-N+q),Y=I*-N;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Y),te.translateZ(I),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),J[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let $=ue+I,A=ye+I,E=K-Y,z=le+(O-Y),ie=j*ye/A*$,ne=ce*ye/A*$;te.projectionMatrix.makePerspective(E,z,ie,ne,$,A),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function k(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,ge=te.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),b.near=C.near=T.near=fe,b.far=C.far=T.far=ge,(L!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,G=b.far),T.layers.mask=te.layers.mask|2,C.layers.mask=te.layers.mask|4,b.layers.mask=T.layers.mask|C.layers.mask;let O=te.parent,J=b.cameras;k(b,O);for(let ee=0;ee<J.length;ee++)k(J[ee],O);J.length===2?R(b,T,C):b.projectionMatrix.copy(T.projectionMatrix),F(te,b,O)};function F(te,fe,ge){ge===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(ge.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Dr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let B=null;function he(te,fe){if(h=fe.getViewerPose(c||o),x=fe,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let O=!1;ge.length!==b.cameras.length&&(b.cameras.length=0,O=!0);for(let ee=0;ee<ge.length;ee++){let ue=ge[ee],ye=null;if(p!==null)ye=p.getViewport(ue);else{let ce=u.getViewSubImage(d,ue);ye=ce.viewport,ee===0&&(e.setRenderTargetTextures(_,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(_))}let j=M[ee];j===void 0&&(j=new ln,j.layers.enable(ee),j.viewport=new Rt,M[ee]=j),j.matrix.fromArray(ue.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ue.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ye.x,ye.y,ye.width,ye.height),ee===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),O===!0&&b.cameras.push(j)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")){let ee=u.getDepthInformation(ge[0]);ee&&ee.isValid&&ee.texture&&v.init(e,ee,s.renderState)}}for(let ge=0;ge<g.length;ge++){let O=y[ge],J=g[ge];O!==null&&J!==void 0&&J.update(O,fe,c||o)}B&&B(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let Se=new Pp;Se.setAnimationLoop(he),this.setAnimationLoop=function(te){B=te},this.dispose=function(){}}},Bs=new Mi,My=new ot;function by(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Cp(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,g,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,_,g):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),g=_.envMap,y=_.envMapRotation;g&&(m.envMap.value=g,Bs.copy(y),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(Bs)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,g){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=g*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,g){let y=g.program;n.uniformBlockBinding(_,y)}function c(_,g){let y=s[_.id];y===void 0&&(x(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let S=g.program;n.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let g=u();_.__bindingPointIndex=g;let y=i.createBuffer(),S=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let g=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,T=y.length;w<T;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,b=C.length;M<b;M++){let L=C[M];if(p(L,w,M,S)===!0){let G=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],W=0;for(let Z=0;Z<U.length;Z++){let X=U[Z],se=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+W,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,W),W+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,g,y,S){let w=_.value,T=g+"_"+y;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{let C=S[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(_){let g=_.uniforms,y=0,S=16;for(let T=0,C=g.length;T<C;T++){let M=Array.isArray(g[T])?g[T]:[g[T]];for(let b=0,L=M.length;b<L;b++){let G=M[b],U=Array.isArray(G.value)?G.value:[G.value];for(let W=0,Z=U.length;W<Z;W++){let X=U[W],se=v(X),R=y%S,k=R%se.boundary,F=R+k;y+=k,F!==0&&S-F<se.storage&&(y+=S-F),G.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=se.storage}}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function v(_){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),g}function m(_){let g=_.target;g.removeEventListener("dispose",m);let y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var il=class{constructor(e={}){let{canvas:t=Rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=us,this.toneMappingExposure=1;let y=this,S=!1,w=0,T=0,C=null,M=-1,b=null,L=new Rt,G=new Rt,U=null,W=new Ce(0),Z=0,X=t.width,se=t.height,R=1,k=null,F=null,B=new Rt(0,0,X,se),he=new Rt(0,0,X,se),Se=!1,te=new Uo,fe=!1,ge=!1,O=new ot,J=new ot,ee=new V,ue=new Rt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ce(){return C===null?R:1}let N=n;function q(D,re){return t.getContext(D,re)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${du}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),N===null){let re="webgl2";if(N=q(re,D),N===null)throw q(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let K,le,I,Y,$,A,E,z,ie,ne,ae,Te,xe,_e,Fe,Me,Ie,Ke,We,Le,Ze,Je,rt,Q;function ze(){K=new zx(N),K.init(),Je=new xy(N,K),le=new Dx(N,K,e,Je),I=new py(N,K),le.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),Y=new Gx(N),$=new ty,A=new gy(N,K,I,$,le,Je,Y),E=new Ux(y),z=new Fx(y),ie=new Zm(N),rt=new Ix(N,ie),ne=new kx(N,ie,Y,rt),ae=new Wx(N,ne,ie,Y),We=new Vx(N,le,A),Me=new Nx($),Te=new ey(y,E,z,K,le,rt,Me),xe=new by(y,$),_e=new iy,Fe=new cy(K),Ke=new Px(y,E,z,I,ae,p,l),Ie=new fy(y,ae,le),Q=new Sy(N,Y,le,I),Le=new Lx(N,K,Y),Ze=new Hx(N,K,Y),Y.programs=Te.programs,y.capabilities=le,y.extensions=K,y.properties=$,y.renderLists=_e,y.shadowMap=Ie,y.state=I,y.info=Y}ze();let me=new Yh(y,N);this.xr=me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=K.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=K.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(D){D!==void 0&&(R=D,this.setSize(X,se,!1))},this.getSize=function(D){return D.set(X,se)},this.setSize=function(D,re,de=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,se=re,t.width=Math.floor(D*R),t.height=Math.floor(re*R),de===!0&&(t.style.width=D+"px",t.style.height=re+"px"),this.setViewport(0,0,D,re)},this.getDrawingBufferSize=function(D){return D.set(X*R,se*R).floor()},this.setDrawingBufferSize=function(D,re,de){X=D,se=re,R=de,t.width=Math.floor(D*de),t.height=Math.floor(re*de),this.setViewport(0,0,D,re)},this.getCurrentViewport=function(D){return D.copy(L)},this.getViewport=function(D){return D.copy(B)},this.setViewport=function(D,re,de,pe){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,re,de,pe),I.viewport(L.copy(B).multiplyScalar(R).round())},this.getScissor=function(D){return D.copy(he)},this.setScissor=function(D,re,de,pe){D.isVector4?he.set(D.x,D.y,D.z,D.w):he.set(D,re,de,pe),I.scissor(G.copy(he).multiplyScalar(R).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(D){I.setScissorTest(Se=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){F=D},this.getClearColor=function(D){return D.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(D=!0,re=!0,de=!0){let pe=0;if(D){let oe=!1;if(C!==null){let Be=C.texture.format;oe=Be===Tu||Be===Eu||Be===wu}if(oe){let Be=C.texture.type,Ye=Be===Gi||Be===Gs||Be===Do||Be===Cr||Be===Mu||Be===bu,je=Ke.getClearColor(),Qe=Ke.getClearAlpha(),ct=je.r,dt=je.g,et=je.b;Ye?(x[0]=ct,x[1]=dt,x[2]=et,x[3]=Qe,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=ct,v[1]=dt,v[2]=et,v[3]=Qe,N.clearBufferiv(N.COLOR,0,v))}else pe|=N.COLOR_BUFFER_BIT}re&&(pe|=N.DEPTH_BUFFER_BIT),de&&(pe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),_e.dispose(),Fe.dispose(),$.dispose(),E.dispose(),z.dispose(),ae.dispose(),rt.dispose(),Q.dispose(),Te.dispose(),me.dispose(),me.removeEventListener("sessionstart",co),me.removeEventListener("sessionend",ji),Ri.stop()};function we(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let D=Y.autoReset,re=Ie.enabled,de=Ie.autoUpdate,pe=Ie.needsUpdate,oe=Ie.type;ze(),Y.autoReset=D,Ie.enabled=re,Ie.autoUpdate=de,Ie.needsUpdate=pe,Ie.type=oe}function Ue(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){let re=D.target;re.removeEventListener("dispose",nt),yt(re)}function yt(D){At(D),$.remove(D)}function At(D){let re=$.get(D).programs;re!==void 0&&(re.forEach(function(de){Te.releaseProgram(de)}),D.isShaderMaterial&&Te.releaseShaderCache(D))}this.renderBufferDirect=function(D,re,de,pe,oe,Be){re===null&&(re=ye);let Ye=oe.isMesh&&oe.matrixWorld.determinant()<0,je=Is(D,re,de,pe,oe);I.setMaterial(pe,Ye);let Qe=de.index,ct=1;if(pe.wireframe===!0){if(Qe=ne.getWireframeAttribute(de),Qe===void 0)return;ct=2}let dt=de.drawRange,et=de.attributes.position,Ct=dt.start*ct,Vt=(dt.start+dt.count)*ct;Be!==null&&(Ct=Math.max(Ct,Be.start*ct),Vt=Math.min(Vt,(Be.start+Be.count)*ct)),Qe!==null?(Ct=Math.max(Ct,0),Vt=Math.min(Vt,Qe.count)):et!=null&&(Ct=Math.max(Ct,0),Vt=Math.min(Vt,et.count));let qt=Vt-Ct;if(qt<0||qt===1/0)return;rt.setup(oe,pe,je,de,Qe);let Dn,Lt=Le;if(Qe!==null&&(Dn=ie.get(Qe),Lt=Ze,Lt.setIndex(Dn)),oe.isMesh)pe.wireframe===!0?(I.setLineWidth(pe.wireframeLinewidth*ce()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(oe.isLine){let tt=pe.linewidth;tt===void 0&&(tt=1),I.setLineWidth(tt*ce()),oe.isLineSegments?Lt.setMode(N.LINES):oe.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else oe.isPoints?Lt.setMode(N.POINTS):oe.isSprite&&Lt.setMode(N.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Lt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Lt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let tt=oe._multiDrawStarts,Ci=oe._multiDrawCounts,Dt=oe._multiDrawCount,oi=Qe?ie.get(Qe).bytesPerElement:1,tr=$.get(pe).currentProgram.getUniforms();for(let Fn=0;Fn<Dt;Fn++)tr.setValue(N,"_gl_DrawID",Fn),Lt.render(tt[Fn]/oi,Ci[Fn])}else if(oe.isInstancedMesh)Lt.renderInstances(Ct,qt,oe.count);else if(de.isInstancedBufferGeometry){let tt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ci=Math.min(de.instanceCount,tt);Lt.renderInstances(Ct,qt,Ci)}else Lt.render(Ct,qt)};function ft(D,re,de){D.transparent===!0&&D.side===$t&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,gn(D,re,de),D.side=vi,D.needsUpdate=!0,gn(D,re,de),D.side=$t):gn(D,re,de)}this.compile=function(D,re,de=null){de===null&&(de=D),f=Fe.get(de),f.init(re),g.push(f),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),D!==de&&D.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),f.setupLights();let pe=new Set;return D.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Be=oe.material;if(Be)if(Array.isArray(Be))for(let Ye=0;Ye<Be.length;Ye++){let je=Be[Ye];ft(je,de,oe),pe.add(je)}else ft(Be,de,oe),pe.add(Be)}),g.pop(),f=null,pe},this.compileAsync=function(D,re,de=null){let pe=this.compile(D,re,de);return new Promise(oe=>{function Be(){if(pe.forEach(function(Ye){$.get(Ye).currentProgram.isReady()&&pe.delete(Ye)}),pe.size===0){oe(D);return}setTimeout(Be,10)}K.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let mn=null;function Bn(D){mn&&mn(D)}function co(){Ri.stop()}function ji(){Ri.start()}let Ri=new Pp;Ri.setAnimationLoop(Bn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(D){mn=D,me.setAnimationLoop(D),D===null?Ri.stop():Ri.start()},me.addEventListener("sessionstart",co),me.addEventListener("sessionend",ji),this.render=function(D,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(re),re=me.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,re,C),f=Fe.get(D,g.length),f.init(re),g.push(f),J.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),te.setFromProjectionMatrix(J),ge=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,ge),m=_e.get(D,_.length),m.init(),_.push(m),me.enabled===!0&&me.isPresenting===!0){let Be=y.xr.getDepthSensingMesh();Be!==null&&mi(Be,re,-1/0,y.sortObjects)}mi(D,re,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(k,F),j=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,j&&Ke.addToRenderList(m,D),this.info.render.frame++,fe===!0&&Me.beginShadows();let de=f.state.shadowsArray;Ie.render(de,D,re),fe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=m.opaque,oe=m.transmissive;if(f.setupLights(),re.isArrayCamera){let Be=re.cameras;if(oe.length>0)for(let Ye=0,je=Be.length;Ye<je;Ye++){let Qe=Be[Ye];it(pe,oe,D,Qe)}j&&Ke.render(D);for(let Ye=0,je=Be.length;Ye<je;Ye++){let Qe=Be[Ye];Ae(m,D,Qe,Qe.viewport)}}else oe.length>0&&it(pe,oe,D,re),j&&Ke.render(D),Ae(m,D,re);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(y,D,re),rt.resetDefaultState(),M=-1,b=null,g.pop(),g.length>0?(f=g[g.length-1],fe===!0&&Me.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function mi(D,re,de,pe){if(D.visible===!1)return;if(D.layers.test(re.layers)){if(D.isGroup)de=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(re);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||te.intersectsSprite(D)){pe&&ue.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);let Ye=ae.update(D),je=D.material;je.visible&&m.push(D,Ye,je,de,ue.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||te.intersectsObject(D))){let Ye=ae.update(D),je=D.material;if(pe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ue.copy(D.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),ue.copy(Ye.boundingSphere.center)),ue.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(je)){let Qe=Ye.groups;for(let ct=0,dt=Qe.length;ct<dt;ct++){let et=Qe[ct],Ct=je[et.materialIndex];Ct&&Ct.visible&&m.push(D,Ye,Ct,de,ue.z,et)}}else je.visible&&m.push(D,Ye,je,de,ue.z,null)}}let Be=D.children;for(let Ye=0,je=Be.length;Ye<je;Ye++)mi(Be[Ye],re,de,pe)}function Ae(D,re,de,pe){let oe=D.opaque,Be=D.transmissive,Ye=D.transparent;f.setupLightsView(de),fe===!0&&Me.setGlobalState(y.clippingPlanes,de),pe&&I.viewport(L.copy(pe)),oe.length>0&&lt(oe,re,de),Be.length>0&&lt(Be,re,de),Ye.length>0&&lt(Ye,re,de),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function it(D,re,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[pe.id]===void 0&&(f.state.transmissionRenderTarget[pe.id]=new yn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Wn:Gi,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let Be=f.state.transmissionRenderTarget[pe.id],Ye=pe.viewport||L;Be.setSize(Ye.z,Ye.w);let je=y.getRenderTarget();y.setRenderTarget(Be),y.getClearColor(W),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),j&&Ke.render(de);let Qe=y.toneMapping;y.toneMapping=us;let ct=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),f.setupLightsView(pe),fe===!0&&Me.setGlobalState(y.clippingPlanes,pe),lt(D,de,pe),A.updateMultisampleRenderTarget(Be),A.updateRenderTargetMipmap(Be),K.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let et=0,Ct=re.length;et<Ct;et++){let Vt=re[et],qt=Vt.object,Dn=Vt.geometry,Lt=Vt.material,tt=Vt.group;if(Lt.side===$t&&qt.layers.test(pe.layers)){let Ci=Lt.side;Lt.side=Sn,Lt.needsUpdate=!0,Gt(qt,de,pe,Dn,Lt,tt),Lt.side=Ci,Lt.needsUpdate=!0,dt=!0}}dt===!0&&(A.updateMultisampleRenderTarget(Be),A.updateRenderTargetMipmap(Be))}y.setRenderTarget(je),y.setClearColor(W,Z),ct!==void 0&&(pe.viewport=ct),y.toneMapping=Qe}function lt(D,re,de){let pe=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Be=D.length;oe<Be;oe++){let Ye=D[oe],je=Ye.object,Qe=Ye.geometry,ct=pe===null?Ye.material:pe,dt=Ye.group;je.layers.test(de.layers)&&Gt(je,re,de,Qe,ct,dt)}}function Gt(D,re,de,pe,oe,Be){D.onBeforeRender(y,re,de,pe,oe,Be),D.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),oe.onBeforeRender(y,re,de,pe,D,Be),oe.transparent===!0&&oe.side===$t&&oe.forceSinglePass===!1?(oe.side=Sn,oe.needsUpdate=!0,y.renderBufferDirect(de,re,pe,oe,D,Be),oe.side=vi,oe.needsUpdate=!0,y.renderBufferDirect(de,re,pe,oe,D,Be),oe.side=$t):y.renderBufferDirect(de,re,pe,oe,D,Be),D.onAfterRender(y,re,de,pe,oe,Be)}function gn(D,re,de){re.isScene!==!0&&(re=ye);let pe=$.get(D),oe=f.state.lights,Be=f.state.shadowsArray,Ye=oe.state.version,je=Te.getParameters(D,oe.state,Be,re,de),Qe=Te.getProgramCacheKey(je),ct=pe.programs;pe.environment=D.isMeshStandardMaterial?re.environment:null,pe.fog=re.fog,pe.envMap=(D.isMeshStandardMaterial?z:E).get(D.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&D.envMap===null?re.environmentRotation:D.envMapRotation,ct===void 0&&(D.addEventListener("dispose",nt),ct=new Map,pe.programs=ct);let dt=ct.get(Qe);if(dt!==void 0){if(pe.currentProgram===dt&&pe.lightsStateVersion===Ye)return xn(D,je),dt}else je.uniforms=Te.getUniforms(D),D.onBeforeCompile(je,y),dt=Te.acquireProgram(je,Qe),ct.set(Qe,dt),pe.uniforms=je.uniforms;let et=pe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(et.clippingPlanes=Me.uniform),xn(D,je),pe.needsLights=P0(D),pe.lightsStateVersion=Ye,pe.needsLights&&(et.ambientLightColor.value=oe.state.ambient,et.lightProbe.value=oe.state.probe,et.directionalLights.value=oe.state.directional,et.directionalLightShadows.value=oe.state.directionalShadow,et.spotLights.value=oe.state.spot,et.spotLightShadows.value=oe.state.spotShadow,et.rectAreaLights.value=oe.state.rectArea,et.ltc_1.value=oe.state.rectAreaLTC1,et.ltc_2.value=oe.state.rectAreaLTC2,et.pointLights.value=oe.state.point,et.pointLightShadows.value=oe.state.pointShadow,et.hemisphereLights.value=oe.state.hemi,et.directionalShadowMap.value=oe.state.directionalShadowMap,et.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,et.spotShadowMap.value=oe.state.spotShadowMap,et.spotLightMatrix.value=oe.state.spotLightMatrix,et.spotLightMap.value=oe.state.spotLightMap,et.pointShadowMap.value=oe.state.pointShadowMap,et.pointShadowMatrix.value=oe.state.pointShadowMatrix),pe.currentProgram=dt,pe.uniformsList=null,dt}function gi(D){if(D.uniformsList===null){let re=D.currentProgram.getUniforms();D.uniformsList=Er.seqWithValue(re.seq,D.uniforms)}return D.uniformsList}function xn(D,re){let de=$.get(D);de.outputColorSpace=re.outputColorSpace,de.batching=re.batching,de.batchingColor=re.batchingColor,de.instancing=re.instancing,de.instancingColor=re.instancingColor,de.instancingMorph=re.instancingMorph,de.skinning=re.skinning,de.morphTargets=re.morphTargets,de.morphNormals=re.morphNormals,de.morphColors=re.morphColors,de.morphTargetsCount=re.morphTargetsCount,de.numClippingPlanes=re.numClippingPlanes,de.numIntersection=re.numClipIntersection,de.vertexAlphas=re.vertexAlphas,de.vertexTangents=re.vertexTangents,de.toneMapping=re.toneMapping}function Is(D,re,de,pe,oe){re.isScene!==!0&&(re=ye),A.resetTextureUnits();let Be=re.fog,Ye=pe.isMeshStandardMaterial?re.environment:null,je=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Tn,Qe=(pe.isMeshStandardMaterial?z:E).get(pe.envMap||Ye),ct=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,dt=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),et=!!de.morphAttributes.position,Ct=!!de.morphAttributes.normal,Vt=!!de.morphAttributes.color,qt=us;pe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Dn=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Lt=Dn!==void 0?Dn.length:0,tt=$.get(pe),Ci=f.state.lights;if(fe===!0&&(ge===!0||D!==b)){let $n=D===b&&pe.id===M;Me.setState(pe,D,$n)}let Dt=!1;pe.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Ci.state.version||tt.outputColorSpace!==je||oe.isBatchedMesh&&tt.batching===!1||!oe.isBatchedMesh&&tt.batching===!0||oe.isBatchedMesh&&tt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&tt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&tt.instancing===!1||!oe.isInstancedMesh&&tt.instancing===!0||oe.isSkinnedMesh&&tt.skinning===!1||!oe.isSkinnedMesh&&tt.skinning===!0||oe.isInstancedMesh&&tt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&tt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&tt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&tt.instancingMorph===!1&&oe.morphTexture!==null||tt.envMap!==Qe||pe.fog===!0&&tt.fog!==Be||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Me.numPlanes||tt.numIntersection!==Me.numIntersection)||tt.vertexAlphas!==ct||tt.vertexTangents!==dt||tt.morphTargets!==et||tt.morphNormals!==Ct||tt.morphColors!==Vt||tt.toneMapping!==qt||tt.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,tt.__version=pe.version);let oi=tt.currentProgram;Dt===!0&&(oi=gn(pe,re,oe));let tr=!1,Fn=!1,ho=!1,Yt=oi.getUniforms(),xi=tt.uniforms;if(I.useProgram(oi.program)&&(tr=!0,Fn=!0,ho=!0),pe.id!==M&&(M=pe.id,Fn=!0),tr||b!==D){I.buffers.depth.getReversed()?(O.copy(D.projectionMatrix),Pm(O),Im(O),Yt.setValue(N,"projectionMatrix",O)):Yt.setValue(N,"projectionMatrix",D.projectionMatrix),Yt.setValue(N,"viewMatrix",D.matrixWorldInverse);let Qi=Yt.map.cameraPosition;Qi!==void 0&&Qi.setValue(N,ee.setFromMatrixPosition(D.matrixWorld)),le.logarithmicDepthBuffer&&Yt.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Yt.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,Fn=!0,ho=!0)}if(oe.isSkinnedMesh){Yt.setOptional(N,oe,"bindMatrix"),Yt.setOptional(N,oe,"bindMatrixInverse");let $n=oe.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Yt.setValue(N,"boneTexture",$n.boneTexture,A))}oe.isBatchedMesh&&(Yt.setOptional(N,oe,"batchingTexture"),Yt.setValue(N,"batchingTexture",oe._matricesTexture,A),Yt.setOptional(N,oe,"batchingIdTexture"),Yt.setValue(N,"batchingIdTexture",oe._indirectTexture,A),Yt.setOptional(N,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Yt.setValue(N,"batchingColorTexture",oe._colorsTexture,A));let uo=de.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&We.update(oe,de,oi),(Fn||tt.receiveShadow!==oe.receiveShadow)&&(tt.receiveShadow=oe.receiveShadow,Yt.setValue(N,"receiveShadow",oe.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(xi.envMap.value=Qe,xi.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&re.environment!==null&&(xi.envMapIntensity.value=re.environmentIntensity),Fn&&(Yt.setValue(N,"toneMappingExposure",y.toneMappingExposure),tt.needsLights&&C0(xi,ho),Be&&pe.fog===!0&&xe.refreshFogUniforms(xi,Be),xe.refreshMaterialUniforms(xi,pe,R,se,f.state.transmissionRenderTarget[D.id]),Er.upload(N,gi(tt),xi,A)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Er.upload(N,gi(tt),xi,A),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Yt.setValue(N,"center",oe.center),Yt.setValue(N,"modelViewMatrix",oe.modelViewMatrix),Yt.setValue(N,"normalMatrix",oe.normalMatrix),Yt.setValue(N,"modelMatrix",oe.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let $n=pe.uniformsGroups;for(let Qi=0,es=$n.length;Qi<es;Qi++){let Gf=$n[Qi];Q.update(Gf,oi),Q.bind(Gf,oi)}}return oi}function C0(D,re){D.ambientLightColor.needsUpdate=re,D.lightProbe.needsUpdate=re,D.directionalLights.needsUpdate=re,D.directionalLightShadows.needsUpdate=re,D.pointLights.needsUpdate=re,D.pointLightShadows.needsUpdate=re,D.spotLights.needsUpdate=re,D.spotLightShadows.needsUpdate=re,D.rectAreaLights.needsUpdate=re,D.hemisphereLights.needsUpdate=re}function P0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,re,de){$.get(D.texture).__webglTexture=re,$.get(D.depthTexture).__webglTexture=de;let pe=$.get(D);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=de===void 0,pe.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,re){let de=$.get(D);de.__webglFramebuffer=re,de.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(D,re=0,de=0){C=D,w=re,T=de;let pe=!0,oe=null,Be=!1,Ye=!1;if(D){let Qe=$.get(D);if(Qe.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(N.FRAMEBUFFER,null),pe=!1;else if(Qe.__webglFramebuffer===void 0)A.setupRenderTarget(D);else if(Qe.__hasExternalTextures)A.rebindTextures(D,$.get(D.texture).__webglTexture,$.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let et=D.depthTexture;if(Qe.__boundDepthTexture!==et){if(et!==null&&$.has(et)&&(D.width!==et.image.width||D.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(D)}}let ct=D.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ye=!0);let dt=$.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(dt[re])?oe=dt[re][de]:oe=dt[re],Be=!0):D.samples>0&&A.useMultisampledRTT(D)===!1?oe=$.get(D).__webglMultisampledFramebuffer:Array.isArray(dt)?oe=dt[de]:oe=dt,L.copy(D.viewport),G.copy(D.scissor),U=D.scissorTest}else L.copy(B).multiplyScalar(R).floor(),G.copy(he).multiplyScalar(R).floor(),U=Se;if(I.bindFramebuffer(N.FRAMEBUFFER,oe)&&pe&&I.drawBuffers(D,oe),I.viewport(L),I.scissor(G),I.setScissorTest(U),Be){let Qe=$.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+re,Qe.__webglTexture,de)}else if(Ye){let Qe=$.get(D.texture),ct=re||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qe.__webglTexture,de||0,ct)}M=-1},this.readRenderTargetPixels=function(D,re,de,pe,oe,Be,Ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=$.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(je=je[Ye]),je){I.bindFramebuffer(N.FRAMEBUFFER,je);try{let Qe=D.texture,ct=Qe.format,dt=Qe.type;if(!le.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=D.width-pe&&de>=0&&de<=D.height-oe&&N.readPixels(re,de,pe,oe,Je.convert(ct),Je.convert(dt),Be)}finally{let Qe=C!==null?$.get(C).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(D,re,de,pe,oe,Be,Ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=$.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(je=je[Ye]),je){let Qe=D.texture,ct=Qe.format,dt=Qe.type;if(!le.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=D.width-pe&&de>=0&&de<=D.height-oe){I.bindFramebuffer(N.FRAMEBUFFER,je);let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,Be.byteLength,N.STREAM_READ),N.readPixels(re,de,pe,oe,Je.convert(ct),Je.convert(dt),0);let Ct=C!==null?$.get(C).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,Ct);let Vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cm(N,Vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Be),N.deleteBuffer(et),N.deleteSync(Vt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,re=null,de=0){D.isTexture!==!0&&(wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,D=arguments[1]);let pe=Math.pow(2,-de),oe=Math.floor(D.image.width*pe),Be=Math.floor(D.image.height*pe),Ye=re!==null?re.x:0,je=re!==null?re.y:0;A.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,de,0,0,Ye,je,oe,Be),I.unbindTexture()},this.copyTextureToTexture=function(D,re,de=null,pe=null,oe=0){D.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,D=arguments[1],re=arguments[2],oe=arguments[3]||0,de=null);let Be,Ye,je,Qe,ct,dt,et,Ct,Vt,qt=D.isCompressedTexture?D.mipmaps[oe]:D.image;de!==null?(Be=de.max.x-de.min.x,Ye=de.max.y-de.min.y,je=de.isBox3?de.max.z-de.min.z:1,Qe=de.min.x,ct=de.min.y,dt=de.isBox3?de.min.z:0):(Be=qt.width,Ye=qt.height,je=qt.depth||1,Qe=0,ct=0,dt=0),pe!==null?(et=pe.x,Ct=pe.y,Vt=pe.z):(et=0,Ct=0,Vt=0);let Dn=Je.convert(re.format),Lt=Je.convert(re.type),tt;re.isData3DTexture?(A.setTexture3D(re,0),tt=N.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(A.setTexture2DArray(re,0),tt=N.TEXTURE_2D_ARRAY):(A.setTexture2D(re,0),tt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,re.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,re.unpackAlignment);let Ci=N.getParameter(N.UNPACK_ROW_LENGTH),Dt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),oi=N.getParameter(N.UNPACK_SKIP_PIXELS),tr=N.getParameter(N.UNPACK_SKIP_ROWS),Fn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,qt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ct),N.pixelStorei(N.UNPACK_SKIP_IMAGES,dt);let ho=D.isDataArrayTexture||D.isData3DTexture,Yt=re.isDataArrayTexture||re.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let xi=$.get(D),uo=$.get(re),$n=$.get(xi.__renderTarget),Qi=$.get(uo.__renderTarget);I.bindFramebuffer(N.READ_FRAMEBUFFER,$n.__webglFramebuffer),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let es=0;es<je;es++)ho&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(D).__webglTexture,oe,dt+es),D.isDepthTexture?(Yt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(re).__webglTexture,oe,Vt+es),N.blitFramebuffer(Qe,ct,Be,Ye,et,Ct,Be,Ye,N.DEPTH_BUFFER_BIT,N.NEAREST)):Yt?N.copyTexSubImage3D(tt,oe,et,Ct,Vt+es,Qe,ct,Be,Ye):N.copyTexSubImage2D(tt,oe,et,Ct,Vt+es,Qe,ct,Be,Ye);I.bindFramebuffer(N.READ_FRAMEBUFFER,null),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Yt?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(tt,oe,et,Ct,Vt,Be,Ye,je,Dn,Lt,qt.data):re.isCompressedArrayTexture?N.compressedTexSubImage3D(tt,oe,et,Ct,Vt,Be,Ye,je,Dn,qt.data):N.texSubImage3D(tt,oe,et,Ct,Vt,Be,Ye,je,Dn,Lt,qt):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,oe,et,Ct,Be,Ye,Dn,Lt,qt.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,oe,et,Ct,qt.width,qt.height,Dn,qt.data):N.texSubImage2D(N.TEXTURE_2D,oe,et,Ct,Be,Ye,Dn,Lt,qt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ci),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,oi),N.pixelStorei(N.UNPACK_SKIP_ROWS,tr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fn),oe===0&&re.generateMipmaps&&N.generateMipmap(tt),I.unbindTexture()},this.copyTextureToTexture3D=function(D,re,de=null,pe=null,oe=0){return D.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,pe=arguments[1]||null,D=arguments[2],re=arguments[3],oe=arguments[4]||0),wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,re,de,pe,oe)},this.initRenderTarget=function(D){$.get(D).__webglFramebuffer===void 0&&A.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?A.setTextureCube(D,0):D.isData3DTexture?A.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?A.setTexture2DArray(D,0):A.setTexture2D(D,0),I.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},sl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oo=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new V,Vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bo=class extends Un{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,xo=new V,gr=new V,xr=new V,yr=new Ee,yo=new Ee,Up=new ot,Ca=new V,_o=new V,Pa=new V,Gd=new Ee,zc=new Ee,Vd=new Ee,rl=class extends Ht{constructor(e=new Bo){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Br(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Vs(n,3,0,!1)),mr.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ia(Ca.set(-.5,-.5,0),xr,o,gr,s,r),Ia(_o.set(.5,-.5,0),xr,o,gr,s,r),Ia(Pa.set(.5,.5,0),xr,o,gr,s,r),Gd.set(0,0),zc.set(1,0),Vd.set(1,1);let a=e.ray.intersectTriangle(Ca,_o,Pa,!1,xo);if(a===null&&(Ia(_o.set(-.5,.5,0),xr,o,gr,s,r),zc.set(0,1),a=e.ray.intersectTriangle(Ca,Pa,_o,!1,xo),a===null))return;let l=e.ray.origin.distanceTo(xo);l<e.near||l>e.far||t.push({distance:l,point:xo.clone(),uv:ls.getInterpolation(xo,Ca,_o,Pa,Gd,zc,Vd,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ia(i,e,t,n,s,r){yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*yr.x-s*yr.y,yo.y=s*yr.x+r*yr.y):yo.copy(yr),i.copy(e),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(Up)}var Wd=new V,Xd=new Rt,qd=new Rt,wy=new V,Yd=new ot,La=new V,kc=new Vn,Kd=new ot,Hc=new Nr,ol=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(s),e.ray.intersectsSphere(kc)!==!1&&(Kd.copy(s).invert(),Hc.copy(e.ray).applyMatrix4(Kd),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===em?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xd.fromBufferAttribute(s.attributes.skinIndex,e),qd.fromBufferAttribute(s.attributes.skinWeight,e),Wd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=qd.getComponent(r);if(o!==0){let a=Xd.getComponent(r);Yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wy.copy(Wd).applyMatrix4(Yd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fo=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},al=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new ot,Ey=new ot,ll=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ey;Zd.multiplyMatrices(a,t[r]),Zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new al(t,e,e,Qn,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fo),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ws=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new ot,$d=new ot,Da=[],Jd=new En,Ty=new ot,vo=new Ve,Mo=new Vn,Xs=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ty)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Jd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Mo.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),$d.multiplyMatrices(n,_r),vo.matrixWorld=$d,vo.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,Su,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ms=class extends Un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new V,hl=new V,jd=new ot,bo=new Nr,Na=new Vn,Gc=new V,Qd=new V,Fr=class extends Ht{constructor(e=new Pt,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cl.fromBufferAttribute(t,s-1),hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;jd.copy(s).invert(),bo.copy(e.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=p,m=x-1;v<m;v+=c){let f=h.getX(v),_=h.getX(v+1),g=Ua(this,e,bo,l,f,_);g&&t.push(g)}if(this.isLineLoop){let v=h.getX(x-1),m=h.getX(p),f=Ua(this,e,bo,l,v,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let v=p,m=x-1;v<m;v+=c){let f=Ua(this,e,bo,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=Ua(this,e,bo,l,x-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ua(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(cl.fromBufferAttribute(o,s),hl.fromBufferAttribute(o,r),t.distanceSqToSegment(cl,hl,Gc,Qd)>n)return;Gc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gc);if(!(l<e.near||l>e.far))return{distance:l,point:Qd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ep=new V,tp=new V,qs=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ep.fromBufferAttribute(t,s),tp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ep.distanceTo(tp);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends Fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zo=class extends Un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new ot,Kh=new Nr,Oa=new Vn,Ba=new V,zr=class extends Ht{constructor(e=new Pt,t=new zo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;np.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,v=p;x<v;x++){let m=c.getX(x);Ba.fromBufferAttribute(u,m),ip(Ba,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,v=p;x<v;x++)Ba.fromBufferAttribute(u,x),ip(Ba,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ip(i,e,t,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<t){let l=new V;Kh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,s=[],r=[],o=[],a=new V,l=new ot;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(an(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(an(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ho=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zh=class extends Ho{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fa=new V,Vc=new Pu,Wc=new Pu,Xc=new Pu,kr=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),c=Fa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Vc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,m),Wc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,m),Xc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vc.calc(l),Wc.calc(l),Xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ay(i,e){let t=1-i;return t*t*e}function Ry(i,e){return 2*(1-i)*i*e}function Cy(i,e){return i*i*e}function Po(i,e,t,n){return Ay(i,e)+Ry(i,t)+Cy(i,n)}function Py(i,e){let t=1-i;return t*t*t*e}function Iy(i,e){let t=1-i;return 3*t*t*i*e}function Ly(i,e){return 3*(1-i)*i*i*e}function Dy(i,e){return i*i*i*e}function Io(i,e,t,n,s){return Py(i,e)+Iy(i,t)+Ly(i,n)+Dy(i,s)}var fl=class extends ti{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$h=class extends ti{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y),Io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends ti{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jh=class extends ti{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends ti{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends ti{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y),Po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sp(a,l.x,c.x,h.x,u.x),sp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:kr,CubicBezierCurve:fl,CubicBezierCurve3:$h,EllipseCurve:Ho,LineCurve:dl,LineCurve3:Jh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:gl}),jh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xl[s.type]().fromJSON(s))}return this}},gs=class extends jh{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pl(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new fl(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ho(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yl=class i extends Pt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,d=new Ee,p=new V,x=new V,v=new V,m=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let _=0;_<=t;_++){let g=n+_*h*s,y=Math.sin(g),S=Math.cos(g);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),a.push(d.x,d.y);let T=l[3*w+0]*y,C=l[3*w+1],M=l[3*w+0]*S;c.push(T,C,M)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let y=g+_*e.length,S=y,w=y+e.length,T=y+e.length+1,C=y+1;r.push(S,w,C),r.push(T,C,w)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _l=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,v=[],m=n/2,f=0;_(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function _(){let y=new V,S=new V,w=0,T=(t-e)/n;for(let C=0;C<=r;C++){let M=[],b=C/r,L=b*(t-e)+e;for(let G=0;G<=s;G++){let U=G/s,W=U*l+a,Z=Math.sin(W),X=Math.cos(W);S.x=L*Z,S.y=-b*n+m,S.z=L*X,u.push(S.x,S.y,S.z),y.set(Z,T,X).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-b),M.push(x++)}v.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let b=v[M][C],L=v[M+1][C],G=v[M+1][C+1],U=v[M][C+1];(e>0||M!==0)&&(h.push(b,L,U),w+=3),(t>0||M!==r-1)&&(h.push(L,G,U),w+=3)}c.addGroup(f,w,0),f+=w}function g(y){let S=x,w=new Ee,T=new V,C=0,M=y===!0?e:t,b=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),x++;let L=x;for(let G=0;G<=s;G++){let W=G/s*l+a,Z=Math.cos(W),X=Math.sin(W);T.x=M*X,T.y=m*b,T.z=M*Z,u.push(T.x,T.y,T.z),d.push(0,b,0),w.x=Z*.5+.5,w.y=X*.5*b+.5,p.push(w.x,w.y),x++}for(let G=0;G<s;G++){let U=S+G,W=L+G;y===!0?h.push(W,W+1,U):h.push(W+1,W,U),C+=3}c.addGroup(f,C,y===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qh=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let g=new V,y=new V,S=new V;for(let w=0;w<t.length;w+=3)p(t[w+0],g),p(t[w+1],y),p(t[w+2],S),l(g,y,S,_)}function l(_,g,y,S){let w=S+1,T=[];for(let C=0;C<=w;C++){T[C]=[];let M=_.clone().lerp(y,C/w),b=g.clone().lerp(y,C/w),L=w-C;for(let G=0;G<=L;G++)G===0&&C===w?T[C][G]=M:T[C][G]=M.clone().lerp(b,G/L)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[C][b+1]),d(T[C+1][b]),d(T[C][b])):(d(T[C][b+1]),d(T[C+1][b+1]),d(T[C+1][b]))}}function c(_){let g=new V;for(let y=0;y<r.length;y+=3)g.x=r[y+0],g.y=r[y+1],g.z=r[y+2],g.normalize().multiplyScalar(_),r[y+0]=g.x,r[y+1]=g.y,r[y+2]=g.z}function h(){let _=new V;for(let g=0;g<r.length;g+=3){_.x=r[g+0],_.y=r[g+1],_.z=r[g+2];let y=m(_)/2/Math.PI+.5,S=f(_)/Math.PI+.5;o.push(y,1-S)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let g=o[_+0],y=o[_+2],S=o[_+4],w=Math.max(g,y,S),T=Math.min(g,y,S);w>.9&&T<.1&&(g<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,g){let y=_*3;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function x(){let _=new V,g=new V,y=new V,S=new V,w=new Ee,T=new Ee,C=new Ee;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),S.copy(_).add(g).add(y).divideScalar(3);let L=m(S);v(w,b+0,_,L),v(T,b+2,g,L),v(C,b+4,y,L)}}function v(_,g,y,S){S<0&&_.x===1&&(o[g]=_.x-1),y.x===0&&y.z===0&&(o[g]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Vi=class extends gs{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gs().fromJSON(s))}return this}},Ny={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Op(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=zy(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let x=t;x<s;x+=t)u=i[x],d=i[x+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Go(r,o,t,a,l,p,0),o}};function Op(i,e,t,n,s){let r,o;if(s===$y(i,e,t,n)>0)for(r=e;r<t;r+=n)o=rp(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=rp(r,i[r],i[r+1],o);return o&&Bl(o,o.next)&&(Wo(o),o=o.next),o}function Ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Bl(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Wy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Oy(i,n,s,r):Uy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=By(Ys(i),e,t),Go(i,e,t,n,s,r,2)):o===2&&Fy(i,e,t,n,s,r):Go(Ys(i),e,t,n,s,r,1);break}}}function Uy(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&br(s,a,r,l,o,c,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Oy(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,x=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=eu(p,x,e,t,n),_=eu(v,m,e,t,n),g=i.prevZ,y=i.nextZ;for(;g&&g.z>=f&&y&&y.z<=_;){if(g.x>=p&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&br(a,h,l,u,c,d,g.x,g.y)&&Jt(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&br(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=f;){if(g.x>=p&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&br(a,h,l,u,c,d,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&br(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function By(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Bl(s,r)&&Bp(s,n,n.next,r)&&Vo(s,r)&&Vo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Wo(n),Wo(n.next),n=i=r),n=n.next}while(n!==i);return Ys(n)}function Fy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yy(o,a)){let l=Fp(o,a);o=Ys(o,o.next),l=Ys(l,l.next),Go(o,e,t,n,s,r,0),Go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zy(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Op(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(qy(c));for(s.sort(ky),r=0;r<s.length;r++)t=Hy(s[r],t);return t}function ky(i,e){return i.x-e.x}function Hy(i,e){let t=Gy(i,e);if(!t)return e;let n=Fp(t,i);return Ys(n,n.next),Ys(t,t.next)}function Gy(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&br(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Vo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Vy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Vy(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function Wy(i,e,t,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xy(s)}function Xy(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function eu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function br(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ky(i,e)&&(Vo(i,e)&&Vo(e,i)&&Zy(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||Bl(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Bl(i,e){return i.x===e.x&&i.y===e.y}function Bp(i,e,t,n){let s=ka(Jt(i,e,t)),r=ka(Jt(i,e,n)),o=ka(Jt(t,n,i)),a=ka(Jt(t,n,e));return!!(s!==r&&o!==a||s===0&&za(i,t,e)||r===0&&za(i,n,e)||o===0&&za(t,i,n)||a===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function Ky(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vo(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function Zy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fp(i,e){let t=new tu(i.i,i.x,i.y),n=new tu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rp(i,e,t,n){let s=new tu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $y(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];op(e),ap(n,e);let o=e.length;t.forEach(op);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ap(n,t[l]);let a=Ny.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function op(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ap(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hr=class i extends Pt{constructor(e=new Vi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Jy,g,y=!1,S,w,T,C;f&&(g=f.getSpacedPoints(h),y=!0,d=!1,S=f.computeFrenetFrames(h,!1),w=new V,T=new V,C=new V),d||(m=0,p=0,x=0,v=0);let M=a.extractPoints(c),b=M.shape,L=M.holes;if(!fs.isClockWise(b)){b=b.reverse();for(let j=0,ce=L.length;j<ce;j++){let N=L[j];fs.isClockWise(N)&&(L[j]=N.reverse())}}let U=fs.triangulateShape(b,L),W=b;for(let j=0,ce=L.length;j<ce;j++){let N=L[j];b=b.concat(N)}function Z(j,ce,N){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,N)}let X=b.length,se=U.length;function R(j,ce,N){let q,K,le,I=j.x-ce.x,Y=j.y-ce.y,$=N.x-j.x,A=N.y-j.y,E=I*I+Y*Y,z=I*A-Y*$;if(Math.abs(z)>Number.EPSILON){let ie=Math.sqrt(E),ne=Math.sqrt($*$+A*A),ae=ce.x-Y/ie,Te=ce.y+I/ie,xe=N.x-A/ne,_e=N.y+$/ne,Fe=((xe-ae)*A-(_e-Te)*$)/(I*A-Y*$);q=ae+I*Fe-j.x,K=Te+Y*Fe-j.y;let Me=q*q+K*K;if(Me<=2)return new Ee(q,K);le=Math.sqrt(Me/2)}else{let ie=!1;I>Number.EPSILON?$>Number.EPSILON&&(ie=!0):I<-Number.EPSILON?$<-Number.EPSILON&&(ie=!0):Math.sign(Y)===Math.sign(A)&&(ie=!0),ie?(q=-Y,K=I,le=Math.sqrt(E)):(q=I,K=Y,le=Math.sqrt(E/2))}return new Ee(q/le,K/le)}let k=[];for(let j=0,ce=W.length,N=ce-1,q=j+1;j<ce;j++,N++,q++)N===ce&&(N=0),q===ce&&(q=0),k[j]=R(W[j],W[N],W[q]);let F=[],B,he=k.concat();for(let j=0,ce=L.length;j<ce;j++){let N=L[j];B=[];for(let q=0,K=N.length,le=K-1,I=q+1;q<K;q++,le++,I++)le===K&&(le=0),I===K&&(I=0),B[q]=R(N[q],N[le],N[I]);F.push(B),he=he.concat(B)}for(let j=0;j<m;j++){let ce=j/m,N=p*Math.cos(ce*Math.PI/2),q=x*Math.sin(ce*Math.PI/2)+v;for(let K=0,le=W.length;K<le;K++){let I=Z(W[K],k[K],q);O(I.x,I.y,-N)}for(let K=0,le=L.length;K<le;K++){let I=L[K];B=F[K];for(let Y=0,$=I.length;Y<$;Y++){let A=Z(I[Y],B[Y],q);O(A.x,A.y,-N)}}}let Se=x+v;for(let j=0;j<X;j++){let ce=d?Z(b[j],he[j],Se):b[j];y?(T.copy(S.normals[0]).multiplyScalar(ce.x),w.copy(S.binormals[0]).multiplyScalar(ce.y),C.copy(g[0]).add(T).add(w),O(C.x,C.y,C.z)):O(ce.x,ce.y,0)}for(let j=1;j<=h;j++)for(let ce=0;ce<X;ce++){let N=d?Z(b[ce],he[ce],Se):b[ce];y?(T.copy(S.normals[j]).multiplyScalar(N.x),w.copy(S.binormals[j]).multiplyScalar(N.y),C.copy(g[j]).add(T).add(w),O(C.x,C.y,C.z)):O(N.x,N.y,u/h*j)}for(let j=m-1;j>=0;j--){let ce=j/m,N=p*Math.cos(ce*Math.PI/2),q=x*Math.sin(ce*Math.PI/2)+v;for(let K=0,le=W.length;K<le;K++){let I=Z(W[K],k[K],q);O(I.x,I.y,u+N)}for(let K=0,le=L.length;K<le;K++){let I=L[K];B=F[K];for(let Y=0,$=I.length;Y<$;Y++){let A=Z(I[Y],B[Y],q);y?O(A.x,A.y+g[h-1].y,g[h-1].x+N):O(A.x,A.y,u+N)}}}te(),fe();function te(){let j=s.length/3;if(d){let ce=0,N=X*ce;for(let q=0;q<se;q++){let K=U[q];J(K[2]+N,K[1]+N,K[0]+N)}ce=h+m*2,N=X*ce;for(let q=0;q<se;q++){let K=U[q];J(K[0]+N,K[1]+N,K[2]+N)}}else{for(let ce=0;ce<se;ce++){let N=U[ce];J(N[2],N[1],N[0])}for(let ce=0;ce<se;ce++){let N=U[ce];J(N[0]+X*h,N[1]+X*h,N[2]+X*h)}}n.addGroup(j,s.length/3-j,0)}function fe(){let j=s.length/3,ce=0;ge(W,ce),ce+=W.length;for(let N=0,q=L.length;N<q;N++){let K=L[N];ge(K,ce),ce+=K.length}n.addGroup(j,s.length/3-j,1)}function ge(j,ce){let N=j.length;for(;--N>=0;){let q=N,K=N-1;K<0&&(K=j.length-1);for(let le=0,I=h+m*2;le<I;le++){let Y=X*le,$=X*(le+1),A=ce+q+Y,E=ce+K+Y,z=ce+K+$,ie=ce+q+$;ee(A,E,z,ie)}}}function O(j,ce,N){l.push(j),l.push(ce),l.push(N)}function J(j,ce,N){ue(j),ue(ce),ue(N);let q=s.length/3,K=_.generateTopUV(n,s,q-3,q-2,q-1);ye(K[0]),ye(K[1]),ye(K[2])}function ee(j,ce,N,q){ue(j),ue(ce),ue(q),ue(ce),ue(N),ue(q);let K=s.length/3,le=_.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);ye(le[0]),ye(le[1]),ye(le[3]),ye(le[1]),ye(le[2]),ye(le[3])}function ue(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ye(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xl[s.type]().fromJSON(s)),new i(n,e.options)}},Jy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(d,1-x),new Ee(v,1-f)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(p,1-x),new Ee(m,1-f)]}};function jy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xo=class i extends Qh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vl=class i extends Pt{constructor(e=new Vi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,x=d.holes;fs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=x.length;m<f;m++){let _=x[m];fs.isClockWise(_)===!0&&(x[m]=_.reverse())}let v=fs.triangulateShape(p,x);for(let m=0,f=x.length;m<f;m++){let _=x[m];p=p.concat(_)}for(let m=0,f=p.length;m<f;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,f=v.length;m<f;m++){let _=v[m],g=_[0]+u,y=_[1]+u,S=_[2]+u;n.push(g,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Qy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xs=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,p=[],x=[],v=[],m=[];for(let f=0;f<=n;f++){let _=[],g=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+g*a),u.y=e*Math.cos(o+g*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+g*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+y,1-g),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let g=h[f][_+1],y=h[f][_],S=h[f+1][_],w=h[f+1][_+1];(f!==0||o>0)&&p.push(g,y,w),(f!==n-1||l<Math.PI)&&p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qo=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new V,u=new V,d=new V;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,_=(s+1)*p+x;o.push(v,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ml=class i extends Pt{constructor(e=new ml(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Ee,h=new V,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function v(){for(let g=0;g<t;g++)m(g);m(r===!1?t:0),_(),f()}function m(g){h=e.getPointAt(g/t,h);let y=o.normals[g],S=o.binormals[g];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);l.x=M*y.x+C*S.x,l.y=M*y.y+C*S.y,l.z=M*y.z+C*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let g=1;g<=t;g++)for(let y=1;y<=s;y++){let S=(s+1)*(g-1)+(y-1),w=(s+1)*g+(y-1),T=(s+1)*g+y,C=(s+1)*(g-1)+y;x.push(S,w,C),x.push(w,T,C)}}function _(){for(let g=0;g<=t;g++)for(let y=0;y<=s;y++)c.x=g/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bl=class extends en{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},De=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ep,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends De{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function e_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function t_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function zp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yf,endingEnd:Yf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kf:r=e,a=2*t-n;break;case Zf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:o=e,l=2*n-t;break;case Zf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,f=-d*m+2*d*v-d*x,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,g=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+_*o[c+S]+g*o[l+S]+y*o[u+S];return r}},iu=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},su=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&e_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Lr;var _s=class extends ni{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ir;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends ni{};Sl.prototype.ValueTypeName="color";var Wi=class extends ni{};Wi.prototype.ValueTypeName="number";var ru=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xi=class extends ni{InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ni{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ir;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends ni{};qi.prototype.ValueTypeName="vector";var wl=class{constructor(e="",t=-1,n=[],s=tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ei(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(i_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=t_(l);l=lp(l,1,h),c=lp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,x,v){if(p.length!==0){let m=[],f=[];zp(p,m,f,x),m.length!==0&&v.push(new u(d,m,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let v=0;v<d[x].morphTargets.length;v++)p[d[x].morphTargets[v]]=-1;for(let v in p){let m=[],f=[];for(let _=0;_!==d[x].morphTargets.length;++_){let g=d[x];m.push(g.time),f.push(g.morphTarget===v?1:0)}s.push(new Wi(".morphTargetInfluence["+v+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(qi,p+".position",d,"pos",s),n(Xi,p+".quaternion",d,"rot",s),n(qi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function n_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Sl;case"quaternion":return Xi;case"bool":case"boolean":return _s;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function i_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=n_(i.type);if(i.times===void 0){let t=[],n=[];zp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var cs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ou=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},s_=new ou,Yi=class{constructor(e){this.manager=e!==void 0?e:s_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Yo=class extends Yi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=cs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,x=p!==0,v=0,m=new ReadableStream({start(f){_();function _(){u.read().then(({done:g,value:y})=>{if(g)f.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:p});for(let w=0,T=h.length;w<T;w++){let C=h[w];C.onProgress&&C.onProgress(S)}f.enqueue(y),_()}},g=>{f.error(g)})}}});return new Response(m)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{cs.add(e,c);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lu=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=No("img");function l(){h(),cs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var El=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new lu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Tl=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new ot,cp=new V,hp=new V,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=class extends Ko{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ks=class extends Gr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},up=new ot,So=new V,Yc=new V,hu=class extends Ko{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),So.setFromMatrixPosition(e.matrixWorld),n.position.copy(So),Yc.copy(n.position),Yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yc),n.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),up.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(up)}},Vr=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uu=class extends Ko{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Al=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return cs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),cs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});cs.add(e,l),r.manager.itemStart(e)}};var Rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=fp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function fp(){return performance.now()}var Iu="\\[\\]\\.:\\/",r_=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",o_="[^"+Iu.replace("\\.","")+"]",a_=/((?:WC+[\/:])*)/.source.replace("WC",Lu),l_=/(WCOD+)?/.source.replace("WCOD",o_),c_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),h_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),u_=new RegExp("^"+a_+l_+c_+h_+"$"),f_=["material","materials","bones","map"],fu=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r_,"")}static parseTrackName(e){let t=u_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=fu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);var Fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},p_=new ps(-1,1,1,-1,0,1),Du=class extends Pt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},m_=new Du,Ss=class{constructor(e){this._mesh=new Ve(m_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qr=class extends Xn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bs.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ss(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jo=class extends Xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qr(Fl),this.copyPass.material.blending=_i,this.clock=new Rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(o instanceof Jo?n=!0:o instanceof zl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends Xn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var kp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yr=class i extends Xn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new yn(r,o,{type:Wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new yn(r,o,{type:Wn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=kp;this.highPassUniforms=bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Fl;this.copyUniforms=bs.clone(h.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ce,this.oldClearAlpha=1,this.basic=new Xt,this.fsQuad=new Ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Yr.BlurDirectionX=new Ee(1,0);Yr.BlurDirectionY=new Ee(0,1);var Hp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gl=class extends Xn{constructor(){super();let e=Hp;this.uniforms=bs.clone(e.uniforms),this.material=new bl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Kr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);let x=Gp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Gp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new kt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<t;x++){let v=h.getComponent(d,x);a.setComponent(d+u,x,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Nu(i,e){if(e===wp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$o||e===Ll){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$o)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Vl=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ms.extractUrlBase(e);o=Ms.resolveURL(c,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Yo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yp){try{o[bt.KHR_BINARY_GLTF]=new nf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:o[u]=new zu;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[u]=new sf(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[u]=new rf;break;case bt.KHR_MESH_QUANTIZATION:o[u]=new of;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function g_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fu=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vr(h),c.distance=u;break;case"spot":c=new Ks(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zu=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],Tn),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],Tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Qt)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ju=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qu=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ef=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},tf=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let x of u){let v=new ot,m=new V,f=new Gn,_=new V(1,1,1),g=new Xs(x.geometry,x.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),g.setMatrixAt(y,v.compose(m,f,_));for(let y in l)if(y==="_COLOR_0"){let S=l[y];g.instanceColor=new Ws(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&x.geometry.setAttribute(y,l[y]);Ht.prototype.copy.call(g,x),this.parser.assignFinalMaterial(g),p.push(g)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Yp="glTF",jo=12,Vp={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-jo,r=new DataView(e,jo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Vp.JSON){let c=new Uint8Array(e,jo+o,a);this.content=n.decode(c)}else if(l===Vp.BIN){let c=jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=lf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=lf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Zr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let v=p.attributes[x],m=l[x];m!==void 0&&(v.normalized=m)}u(p)},a,c,Tn,d)})})}},rf=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},of=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Wl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,x=e*c,v=x-c,m=-2*p+3*d,f=p-d,_=1-m,g=f-d+u;for(let y=0;y!==a;y++){let S=o[v+y+a],w=o[v+y+l]*h,T=o[x+y+a],C=o[x+y]*h;r[y]=_*S+g*w+m*T+f*C}return r}},x_=new Gn,af=class extends Wl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return x_.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wp={9728:wn,9729:Nn,9984:_u,9985:To,9986:vr,9987:jn},Xp={33071:Fi,33648:Lo,10497:Hi},Uu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y_={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Ir},Ou={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function __(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new De({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function M_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b_(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=i.indices+":"+Bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bu(i.targets[n]);return e}function Bu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w_=new ot,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new g_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new El(this.options.manager):this.textureLoader=new Al(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Zs(r,a,s),Ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Uu[s.type],a=Zr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Uu[s.type],c=Zr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,m;if(p&&p!==u){let f=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,g=t.cache.get(_);g||(v=new c(a,f*p,s.count*p/h),g=new Br(v,p/h),t.cache.add(_,g)),m=new Vs(g,l,d%p/h,x)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new kt(v,l,x);if(s.sparse!==void 0){let f=Uu.SCALAR,_=Zr[s.sparse.indices.componentType],g=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new _(o[1],g,s.sparse.count*f),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=S.length;T<C;T++){let M=S[T];if(m.setX(M,w[T*l]),l>=2&&m.setY(M,w[T*l+1]),l>=3&&m.setZ(M,w[T*l+2]),l>=4&&m.setW(M,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wp[d.magFilter]||Nn,h.minFilter=Wp[d.minFilter]||jn,h.wrapS=Xp[d.wrapS]||Hi,h.wrapT=Xp[d.wrapT]||Hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(v){let m=new dn(v);m.needsUpdate=!0,d(m)}),t.load(Ms.resolveURL(u,r.path),x,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ki(u,o),u.userData.mimeType=o.mimeType||S_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zo,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ms,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return De}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let u=s[bt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Tn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Qt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);let h=r.alphaMode||Ou.OPAQUE;if(h===Ou.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ou.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xt){let u=r.emissiveFactor;a.emissive=new Ce().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&o!==Xt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&Zs(s,u,r),u})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=b_(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=qp(new Pt,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?__(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,x=h.length;p<x;p++){let v=h[p],m=o[p],f,_=c[p];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new ol(v,_):new Ve(v,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===ii.TRIANGLE_STRIP?f.geometry=Nu(f.geometry,Ll):m.mode===ii.TRIANGLE_FAN&&(f.geometry=Nu(f.geometry,$o));else if(m.mode===ii.LINES)f=new qs(v,_);else if(m.mode===ii.LINE_STRIP)f=new Fr(v,_);else if(m.mode===ii.LINE_LOOP)f=new ul(v,_);else if(m.mode===ii.POINTS)f=new zr(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&M_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ki(f,r),m.extensions&&Zs(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,x=u.length;p<x;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Zs(s,u[0],r),u[0];let d=new xt;r.extensions&&Zs(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,x=u.length;p<x;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Ul.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ot;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ll(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],x=s.samplers[p.sampler],v=p.target,m=v.node,f=s.parameters!==void 0?s.parameters[x.input]:x.input,_=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",_)),c.push(x),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],x=u[2],v=u[3],m=u[4],f=[];for(let _=0,g=d.length;_<g;_++){let y=d[_],S=p[_],w=x[_],T=v[_],C=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,S,w,T,C);if(M)for(let b=0;b<M.length;b++)f.push(M[b])}return new wl(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,w_)});for(let p=0,x=u.length;p<x;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Fo:c.length>1?h=new xt:c.length===1?h=c[0]:h=new Ht,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ki(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){let u=new ot;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new xt;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Un||d instanceof dn)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ws[r.path]===ws.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ws[r.path]){case ws.weights:c=Wi;break;case ws.rotation:c=Xi;break;case ws.position:case ws.scale:c=qi;break;default:switch(n.itemSize){case 1:c=Wi;break;case 2:case 3:default:c=qi;break}break}let h=s.interpolation!==void 0?y_[s.interpolation]:Lr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new c(l[d]+"."+ws[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?af:Wl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E_(i,e,t){let n=e.attributes,s=new En;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let h=cf(Zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,x=d.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),d.normalized){let v=cf(Zr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function qp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Ki(i,e),E_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?v_(i,e.targets,t):i})}var T_="./shutoko/",Mt=(i,e,t)=>i<e?e:i>t?t:i,Xe=(i,e,t)=>i+(e-i)*t,o0=i=>i*i*(3-2*i),Yn=(i,e,t)=>o0(Mt((t-i)/(e-i),0,1)),uf=1234567,st=()=>(uf=uf*16807%2147483647,(uf-1)/2147483646),Ne=(i,e)=>i+(e-i)*st(),ve=(i=0,e=0,t=0)=>new V(i,e,t),qe=i=>document.getElementById(i),Rs={get(i,e){try{let t=localStorage.getItem("shutoko_"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("shutoko_"+i,JSON.stringify(e))}catch{}}},Es=i=>{let e=qe("lbar");e&&(e.style.width=(i*100).toFixed(0)+"%")},$s=()=>new Promise(i=>requestAnimationFrame(()=>i())),a0="ontouchstart"in window||navigator.maxTouchPoints>1,A_=/iPad|iPhone|Android|Mobile/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Pe=Object.assign({mode:"free",tod:"night",traffic:!0,trans:"at",quality:A_?"low":"high",assist:!0,sound:!0,car:"ae",paint:0,pa:"start",course:"full",room:"main",laps:1,ghost:!1},Rs.get("settings",{})),Ps={low:{pr:1,shadow:1024,soft:!1,bloom:!1,traffic:14,lampLights:0,lampShadows:0,headShadow:!1,density:.45,far:2600,aa:!1},mid:{pr:1.25,shadow:2048,soft:!0,bloom:!0,traffic:26,lampLights:4,lampShadows:0,headShadow:!1,density:.75,far:4200,aa:!0},high:{pr:2,shadow:4096,soft:!0,bloom:!0,traffic:40,lampLights:8,lampShadows:2,headShadow:!0,density:1,far:7e3,aa:!0}},R_=Ps[Pe.quality],Pf=qe("gl"),rn=new il({canvas:Pf,antialias:!0,powerPreference:"high-performance",stencil:!0});rn.outputColorSpace=Qt;rn.toneMapping=Zo;rn.shadowMap.enabled=!0;rn.shadowMap.type=Pl;var jt=new Oo,pt=new ln(62,innerWidth/innerHeight,.1,7e3);jt.add(pt);var l0=rn.capabilities.getMaxAnisotropy(),C_=`#1,2,0,1,4,40|-136,-1067 -53,-1270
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
#11,2,0,1,2,40|-178,-977 -136,-1067`,qn={x0:-3800,z0:-7400,cell:50,nx:160,nz:352,rle:"141.1.18,140.2.18,140.1.19,160,160,160,138.1.21,137.2.21,137.1.22,137.1.22,136.2.22,136.1.23,160,160,134.2.24,134.1.25,133.2.25,132.2.26,132.2.26,131.2.27,131.1.28,160,160,160,128.1.31,160,160,160,160,127.2.31,127.2.31,127.2.31,127.2.31,160,54.1.105,54.3.103,55.1.13.2.59.1.29,69.2.58.3.28,130.3.27,64.1.65.4.26,63.2.66.3.26,132.2.26,160,64.1.69.2.24,49.2.12.2.70.1.24,49.2.13.1.70.2.23,135.2.23,134.3.23,134.3.23,134.3.23,76.1.1.1.55.3.23,133.4.23,134.1.25,49.1.84.1.25,49.2.80.2.27,50.2.78.3.27,50.3.77.3.27,51.3.76.2.28,52.3.74.2.29,53.2.74.1.30,54.2.104,55.2.103,55.3.3.2.2.1.94,56.2.3.2.97,126.2.32,126.2.32,74.1.85,73.2.85,125.1.34,124.3.33,124.3.33,124.3.33,122.5.33,122.6.32,121.7.32,121.6.33,121.2.2.2.33,116.1.43,116.3.41,115.4.41,115.3.42,115.2.43,114.3.43,114.3.43,114.3.43,115.1.44,160,160,112.2.15.3.28,112.3.12.6.27,110.4.12.8.26,109.4.13.8.26,109.3.14.9.25,107.5.14.10.24,105.6.15.11.23,103.7.16.12.22,103.6.17.13.21,103.5.18.9.2.2.21,103.4.15.2.4.5.27,99.5.18.2.5.3.28,98.6.17.3.5.3.10.1.17,97.6.26.2.29,97.4.59,97.3.18.1.41,89.3.26.1.41,88.4.68,87.5.2.1.19.2.44,85.6.2.3.17.2.14.1.30,84.6.3.2.34.1.30,83.6.40.1.30,82.8.19.1.19.1.30,85.7.17.1.18.4.18.2.8,84.9.14.1.19.5.28,84.10.12.2.18.6.28,84.5.3.2.31.7.28,83.6.35.8.22.1.5,83.6.33.10.22.2.2.2,83.6.32.12.22.5,82.7.10.2.20.13.22.4,83.6.9.3.20.13.22.4,82.8.7.3.17.1.4.11.24.3,79.2.1.8.5.4.17.3.6.6.26.2.1,78.12.4.4.17.5.5.5.27.2.1,77.13.3.5.16.8.3.3.30.2,77.20.17.9.2.2.33,77.17.16.2.1.11.23.1.12,77.16.16.4.1.10.14.2.6.3.11,76.17.15.4.5.6.16.2.4.3.12,76.6.2.10.12.7.4.5.17.3.3.1.14,77.18.10.10.2.4.18.5.16,77.19.8.15.20.5.16,76.20.7.14.22.5.16,75.22.4.15.22.5.17,75.23.2.16.21.7.16,74.41.20.9.16,74.39.21.11.15,74.38.23.2.1.7.15,76.35.27.6.16,77.6.1.26.20.1.8.5.16,77.6.1.25.19.3.9.3.17,77.31.19.6.27,77.6.5.18.20.6.28,77.8.3.17.24.1.30,77.28.55,63.1.13.29.54,77.30.13.3.37,77.30.10.2.3.1.37,77.31.8.7.37,77.32.5.7.39,77.33.3.8.39,77.18.2.14.3.6.40,77.19.1.15.4.3.41,69.1.7.34.49,67.4.7.32.50,67.4.7.3.1.28.50,68.2.2.7.6.18.6.1.46.4,55.1.9.16.6.11.54.8,64.22.1.10.4.1.49.9,63.27.3.3.3.3.7.1.41.9,62.27.5.2.1.6.6.3.39.9,63.27.4.4.1.5.5.3.39.9,63.24.2.2.1.3.5.5.46.9,62.6.6.12.3.5.6.6.45.9,62.5.8.12.1.6.5.7.45.9,62.5.8.19.2.11.5.2.37.9,62.4.9.32.43.10,63.2.10.18.1.13.8.1.34.10,63.1.11.7.1.23.9.1.33.11,63.1.11.7.1.22.44.11,63.2.10.28.47.10,63.1.11.27.48.10,63.1.11.26.17.2.30.10,62.3.10.25.19.1.30.10,62.3.10.23.21.2.14.1.15.9,62.3.10.13.1.7.23.3.12.2.15.9,62.3.10.20.25.1.9.7.14.9,62.3.10.19.36.8.14.8,62.3.10.17.32.1.6.7.14.8,61.4.10.16.31.3.7.7.13.8,60.5.10.15.30.4.9.7.12.8,59.5.12.14.30.3.10.7.11.9,60.4.12.14.28.5.11.7.10.9,60.4.12.14.27.6.12.7.8.10,61.2.12.15.26.7.12.7.7.11,53.1.8.1.12.15.26.8.12.7.6.11,52.1.9.2.11.15.26.9.12.7.4.12,62.2.11.15.26.9.12.7.4.12,62.1.12.15.26.10.12.7.2.13,52.1.22.14.28.10.12.21,75.14.29.9.12.21,62.2.12.12.30.10.12.20,62.2.12.11.32.10.12.19,53.2.7.2.12.10.4.3.27.9.12.19,53.2.21.9.5.4.26.10.12.18,54.1.20.9.6.4.27.10.11.18,66.17.7.4.28.9.12.17,65.17.9.3.2.3.23.10.12.16,66.15.4.9.3.3.23.10.11.16,69.2.2.7.3.12.2.3.24.9.11.16,74.5.3.20.22.10.9.17,75.3.3.21.23.9.9.17,80.13.1.9.23.9.7.18,79.10.2.2.1.10.22.10.5.19,79.10.2.14.22.10.4.19,61.2.16.26.23.9.3.20,61.2.17.26.22.10.2.20,80.27.22.31,80.28.22.30,81.27.22.9.2.19,81.28.22.8.2.19,81.17.2.10.22.8.2.18,81.29.22.8.2.18,82.29.22.8.2.17,82.29.23.8.2.15.1,82.30.22.8.2.13.3,60.2.21.30.22.8.1.12.4,60.2.21.19.2.9.22.9.1.9.6,83.31.20.19.7,83.32.18.18.9,83.22.1.9.18.17.10,84.32.16.15.13,85.32.15.14.14,85.17.2.13.16.12.15,86.16.2.14.15.11.16,86.16.3.14.11.2.1.11.16,59.2.26.32.10.4.1.9.17,59.2.27.32.8.6.1.8.17,58.2.28.33.7.6.2.6.18,58.2.29.33.5.8.1.5.19,57.2.31.32.5.14.19,56.3.31.33.3.15.19,46.2.8.2.33.32.3.11.1.2.20,46.1.9.1.34.47.22,45.1.46.46.22,92.46.22,44.1.48.45.22,43.2.49.43.18.2.3,43.2.49.42.17.5.2,43.1.10.2.39.40.17.6.2,42.2.10.2.40.39.15.9.1,42.2.10.2.40.38.14.10.2,42.2.10.2.41.37.13.7.4.1.1,53.3.41.36.14.5.6.2,53.2.43.34.15.4.6.3,53.2.44.33.11.1.14.2,99.33.9.4.15,100.31.8.6.15,100.31.7.7.15,100.32.4.7.17,101.32.2.7.18,101.39.20,102.37.21,103.35.22,53.2.48.34.23,53.3.48.33.23,53.5.46.32.24,53.5.47.30.2.4.19,53.5.48.36.18,53.5.48.37.17,48.2.3.5.48.24.3.11.16,45.4.5.3.48.24.3.13.15,42.4.8.3.47.24.3.15.14,42.1.11.3.46.45.12,36.2.17.3.44.47.11,35.4.16.3.43.49.10,35.3.17.3.42.53.7,35.3.17.3.42.23.2.30.5,35.3.18.2.43.21.2.32.4,35.3.64.6.3.10.2.34.3,35.3.20.1.44.2.8.7.2.36.2,36.3.18.3.54.5.2.39,36.3.19.2.55.3.2.40,36.3.19.2.59.41,37.1.21.1.58.42,60.1.23.2.32.42,60.2.57.41,59.3.58.40,60.3.23.1.35.38,60.3.22.2.4.3.29.37,60.3.22.9.30.36,61.3.21.9.31.35,61.3.22.7.32.35,62.2.22.6.33.35,62.3.20.6.32.26.1.10,62.3.57.38,61.5.18.2.36.38,61.5.16.5.35.38,61.5.15.7.33.39,61.4.3.2.4.86,61.3.3.3.4.86,57.2.7.4.5.85,45.4.8.1.7.5.5.85,44.8.13.6.4.10.4.71,45.7.13.7.3.8.17.60,45.6.15.6.28.60,44.6.16.5.28.60.1,44.6.17.4.28.60.1,45.4.18.3.28.62,45.4.18.3.27.63,46.4.17.3.27.63,47.3.17.4.25.64,47.3.18.3.25.64,48.3.17.3.24.65,49.2.18.3.22.22.7.37,51.2.12.1.3.3.21.14.17.36,52.2.11.2.2.3.21.8.23.36,53.1.14.5.19.4.28.36,65.9.17.4.30.35,64.11.16.3.31.35,59.1.3.13.14.4.32.34,59.19.11.4.33.34,59.21.9.3.35.33,59.22.8.3.36.32,60.23.6.2.37.32,60.24.45.31,62.26.42.30,62.27.41.30,64.8.3.13.43.29,65.5.7.10.44.29,66.3.9.9.45.28,66.2.11.7.47.27,80.5.48.27,80.5.49.26,63.2.16.3.50.26,62.3.70.25,62.3.71.24,62.2.72.24,137.23,62.1.74.23,61.3.74.22,61.3.75.21,61.2.76.21,139.21,140.20,141.19,141.19,142.18,142.18,143.17,144.16,144.16,145.15,145.15,146.14,146.14,147.13,147.13,148.12,149.11,149.11,150.10,150.10"},P_=[{id:"heiwajima",name:"\u5E73\u548C\u5CF6PA",lat:35.58426,lon:139.74379},{id:"oi",name:"\u5927\u4E95PA",lat:35.59264,lon:139.755},{id:"shibaura",name:"\u829D\u6D66PA",lat:35.64394,lon:139.75757,lower:!0}].map(i=>Object.assign(i,{x:(i.lon-139.76)*111320*Math.cos(35.64*Math.PI/180),z:-(i.lat-35.64)*111320})),I_=`R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|-861,1307 -283,238 -199,96 -153,27 -110,-31 -79,-69 -20,-135 79,-228 115,-259 202,-325 277,-374 368,-427 705,-612
R,4,1,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|562,-518 354,-388 313,-356 297,-341
R,4,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|-251,182 -222,123 -143,-8 -68,-105
R,2,,,,|159,-308 175,-301 200,-286 223,-268 247,-245 264,-215 267,-197 266,-189 261,-173 244,-153 215,-131 185,-114 157,-93 104,-35
R,2,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|-774,-3178 -611,-2857 -519,-2690 -443,-2541 -427,-2505 -418,-2474 -413,-2436 -415,-2378 -486,-1811 -486,-1734 -468,-1429 -464,-1400 -436,-1224 -429,-1191 -411,-1131 -367,-1010 -360,-980 -228,-216 -209,-144 -183,-84 -170,-61 -138,-16 -99,24 -79,40 -39,68 -19,79
S,0,,,,|104,-35 27,48 10,62 -11,73 -72,12 -71,7 29,-91 36,-91 92,-38
R,0,1,,,|92,-38 135,-83 190,-150 201,-171 203,-183 203,-204
R,3,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|24,98 41,103 66,106 94,104
R,3,,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|-21,82 -58,59 -81,42 -101,25 -140,-14 -172,-58 -199,-111 -211,-142 -221,-176 -237,-252 -362,-979 -382,-1046 -423,-1158 -439,-1224 -467,-1399 -489,-1734 -489,-1812 -484,-1864 -417,-2397 -416,-2436 -421,-2473 -437,-2522 -522,-2689 -594,-2814 -683,-2989
R,5,1,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|-68,-105 -43,-132 -22,-151 3,-167 29,-177 58,-182 87,-181 116,-175 152,-158 173,-142 182,-132 202,-100 214,-66 215,-30 209,7 200,31 188,54 173,71 153,85 131,97 94,108
R,3,,,,|-58,59 -119,0 -147,-38 -167,-73 -178,-103 -181,-117 -182,-143 -177,-168 -164,-194 -156,-205 -141,-219 -112,-237 -80,-254 37,-305 67,-313 98,-317 130,-315 159,-308
R,4,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|321,-419 361,-443 636,-583 705,-612
R,5,1,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|297,-341 283,-326 260,-291 252,-273 240,-233 235,-188 234,-52 228,-12 222,8 206,43 184,69 175,76
R,4,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|84,-143 62,-142 42,-137 25,-130 -11,-107 -66,-51 -165,67
R,1,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|482,-495 491,-486 497,-474 500,-450 496,-432 491,-424 479,-412 462,-403
T,0,2,,,|-349,227 -513,114 -518,107 -520,92 -516,80 -465,-40 -461,-62 -466,-85 -488,-138 -552,-313 -554,-325 -548,-340 -318,-450
T,0,2,,,|-488,-138 -289,-215
R,0,1,,,|-43,133 50,42
R,0,,,,|92,29 -32,144
R,1,,,,|457,-347 456,-371 447,-394 432,-413 412,-427 399,-432 371,-436 342,-429 267,-391
R,0,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|513,-401 503,-379 480,-339 446,-295 404,-251 332,-184 316,-166 299,-141 290,-119 283,-93 276,-52 268,-23 237,40 213,76 207,90 206,104 208,111 243,186
R,1,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|267,-391 385,-473 415,-492 428,-498 451,-502 463,-501 482,-495 504,-477 513,-463 517,-453 520,-431 517,-410 513,-401
R,0,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|462,-403 446,-400 359,-399 309,-391 284,-383 262,-374 242,-363 192,-330 113,-260 95,-247 75,-236 53,-227 -44,-196
R,2,,,,|159,-308 199,-293 239,-264 253,-250 277,-218 286,-197 288,-188 288,-159 276,-129 261,-111 179,-46 92,29
R,2,1,,,|209,-206 205,-218 192,-240 175,-258 164,-266 151,-274 126,-284 101,-290 87,-291 36,-288 -25,-274 -78,-252 -123,-228 -145,-212 -163,-191 -169,-180 -178,-155 -180,-130 -176,-104 -165,-74 -157,-58 -134,-22 -117,-2 -56,56
R,1,2,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|-45,-119 14,-232 31,-257 51,-279 74,-298 93,-310 207,-357 238,-373 267,-391
R,1,1,357,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|-986,1562 -283,260 -243,189 -190,101 -144,34 -89,-39 -54,-107 -45,-119
R,3,1,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|94,104 121,99 133,94 156,81 172,69 195,43 205,26 212,9 217,-8 223,-44 224,-204 227,-260 231,-294
T,1,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-268,-226 -407,-1019
R,2,,,,|87,-291 61,-295 38,-293 -56,-276 -96,-272 -129,-273 -155,-279
R,3,1,,,|-148,-264 -118,-259 -90,-260 -61,-267 -8,-289 22,-299
R,3,,,,|-155,-279 -179,-289 -210,-311 -227,-331 -240,-353 -255,-399 -273,-490 -291,-566
R,2,,,,|-268,-450 -251,-372 -239,-340 -230,-325 -221,-312 -200,-290 -176,-275 -148,-264
R,5,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|94,108 57,108 23,100
R,0,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|243,186 226,161 203,121 200,114 199,105 200,89 207,73 218,58 244,13 262,-25 274,-67 284,-122 293,-143 311,-170 330,-191 372,-229
T,1,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-397,-1017 -255,-225
T,0,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-255,-225 -235,-126 -226,-101 -218,-85 -194,-49 -138,19
R,0,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|50,42 103,-1 159,-42 182,-61 215,-89 278,-149 344,-208 372,-229
A,0,,,,|27,48 -39,-24
T,0,2,,,|243,186 400,446 419,467 500,510 963,766 991,776 1018,779 1172,689 1180,689 1188,695 1343,961
T,0,4,,,|927,-415 751,-311 648,-253 440,-129 435,-117 506,15 506,23 496,33 243,186
T,0,,,,|566,-395 529,-375 459,-287 419,-244 382,-209 353,-186 338,-167 323,-138 304,-93 305,-79 310,-64 401,91
T,0,2,,,|493,-527 343,-465 121,-379 -83,-294
A,0,,,,|-19,-45 48,26
S,0,,,,|16,-79 75,-20 92,-38
A,0,,,,|-10,-53 56,17
A,0,,,,|-52,-12 15,58
A,0,,,,|-63,-1 1,67
A,0,,,,|-31,-33 38,36
T,0,2,,,|-318,-450 -191,-510 -178,-514 -173,-513 -164,-505 -83,-294
T,0,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-141,26 -196,-38 -214,-61 -227,-82 -241,-117 -268,-226
T,0,2,,,|-141,26 -291,267 -349,227
T,0,2,,,|-83,-294 -36,-178 -33,-158 -35,-129 -42,-110 -138,19
T,0,,,,|493,-527 529,-458 648,-253
T,0,2,,,|103,290 -43,133
T,0,4,,,|103,290 71,336 63,339 53,339 46,337 -143,230 -153,229 -166,235 -171,241 -206,304 -212,309 -231,309 -237,306 -291,267
R,0,1,,,|50,42 128,-38 199,-124 205,-135 212,-157 213,-181 209,-206
T,0,2,,,|-138,19 -141,26
T,0,2,,,|1281,995 220,403 193,384 174,366 103,290
T,0,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-138,19 -34,124
R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|562,-518 376,-415 280,-359 199,-304 161,-276 124,-247 56,-188 -7,-127 -70,-57 -104,-15 -165,67 -188,102 -213,142 -261,226 -850,1313
T,0,4,,,|243,186 152,240 128,260 103,290
T,0,2,,,\u5927\u9ED2\u6A4B\u901A\u308A|-43,133 -141,26
T,0,2,,,|-34,124 114,275 195,366 231,391 1162,911
R,2,1,,,|203,-204 193,-231 181,-247 164,-264 151,-274
R,5,,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|231,-294 240,-327 254,-357 264,-371 285,-394 321,-419
R,3,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|94,104 120,97 143,86 154,79 174,60 188,39 198,15 203,-9 204,-32 201,-52 189,-82 168,-109 155,-119 123,-135 104,-141 84,-143
R,0,,,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|372,-229 402,-256 431,-287 447,-311 452,-323 457,-347
R,5,1,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|175,76 144,95 120,103 94,108
R,3,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|-19,79 24,98
R,5,2,K5,,\u9996\u90FD\u9AD8\u901F\u795E\u5948\u5DDD5\u53F7\u5927\u9ED2\u7DDA|23,100 -21,82
R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|1134,-847 2280,-1470
R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|2286,-1456 1142,-833
R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|705,-612 1134,-847
R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|1142,-833 562,-518
R,1,1,357,,\u6771\u4EAC\u6E7E\u5CB8\u9053\u8DEF|-45,-119 -50,-105 -77,-51 -94,-25 -140,36 -187,105 -211,143 -259,227 -983,1563
PK,0,,,,\u5927\u9ED2\u3075\u982D\u30D1\u30FC\u30AD\u30F3\u30B0\u30A8\u30EA\u30A2|-79,11 32,-98 102,-29 33,46 2,74 -7,76 -14,76 -23,71 -58,36
RA,0,,,,\u5927\u9ED2PA|-20,-93 -6,-77 -17,-66 -25,-62 -53,-34 -57,-26 -96,11 -84,24 -98,37 -29,105 34,48 105,-28 12,-122
B,0,,,,\u30D5\u30A9\u30F3\u30BF\u30FC\u30CA\u30FB\u30C0\u30A4\u30B3\u30AF|7,-108 16,-117 28,-105 10,-87 14,-84 5,-76 1,-79 -3,-75 -18,-92 3,-112
B,0,,,,|-36,-77 -32,-72 -17,-88 -21,-93
B,0,,,,|-94,-6 -105,4 -99,12 -88,0
B,0,,,,|-82,-23 -89,-17 -80,-7 -72,-14
B,0,,,,|152,269 219,232 230,250 162,288
B,0,,,39.6,|308,56 336,40 364,88 337,104
B,0,,,,|293,176 339,149 373,204 327,232
B,0,,,42.3,|331,-120 396,-156 419,-116 354,-79
B,0,,,,|308,256 388,210 407,242 326,288
B,0,,,37.6,|244,62 288,36 332,112 287,138
B,0,,,,|231,334 297,295 328,349 262,388
B,0,,,,|385,187 439,155 457,186 403,218
B,0,,,,|96,443 117,407 194,451 173,487
B,0,,,28.9,|392,-172 428,-193 449,-156 413,-136
B,0,,,35.6,|359,-6 449,-59 476,-13 386,40
B,0,,,37.4,|281,10 323,-13 344,27 303,49
B,0,,,16.7,|-422,-144 -400,-153 -386,-117 -408,-109
B,0,,,14.9,|-183,187 -238,275 -258,262 -182,142 -162,154 -166,160 -99,202 -116,229
B,0,,,9.6,|-81,211 -39,234 -54,262 -96,239
B,0,,,13.0,|-468,-121 -448,-128 -430,-81 -451,-73
B,0,,,19.1,|-15,241 5,222 37,254 17,274
B,0,,,17.7,|100,-434 110,-410 125,-415 115,-439
B,0,,,,|-38,-354 9,-372 17,-353 -31,-335
B,0,,,,|34,166 40,160 45,165 39,171
B,0,,,3.6,|10,138 22,126 28,133 16,144
B,0,,,3.4,|29,143 36,137 49,151 43,157
B,0,,,33.2,|94,169 180,118 202,156 116,207
B,0,,,,|49,169 55,163 74,182 68,188
B,0,,,,|-363,258 -361,259 -365,266 -367,265
B,0,,,37.1,|-115,140 -80,162 -65,137 -85,125 -81,119 -96,107 -95,104 -104,102 -102,98 -141,74 -163,110 -121,137 -124,142 -119,147
B,0,,,11.9,|13,505 38,461 46,466 23,509 49,524 84,461 23,426 -13,490
BR,1,,,,\u6A2A\u6D5C\u30D9\u30A4\u30D6\u30EA\u30C3\u30B8|-963,1471 -931,1489 -203,156 -234,138
BR,1,,,,\u9DB4\u898B\u3064\u3070\u3055\u6A4B|1130,-853 1144,-828 2289,-1451 2278,-1475
IS,0,,,,\u5927\u9ED2\u3075\u982D|1377,1324 1206,1530 1219,1542 1834,809 2439,560 2432,553 2420,565 1991,733 1612,88 1646,67 1611,7 737,523 414,343 399,317 1324,-228 1287,-832 1099,-1149 -193,-645 -881,-311 -879,-305 -698,-392 -572,-57 -651,121 -854,-24 -914,-158 -920,-155 -858,-18 -245,415 1102,1168`,wt=(()=>{let i=I_.trim().split(`
`).map(n=>{let[s,r]=n.split("|"),[o,a,l,c,h,u]=s.split(",");return{kind:o,layer:+a||0,lanes:+l||0,ref:c,height:+h||0,name:u,pts:r.trim().split(" ").map(d=>d.split(",").map(Number))}}),e=n=>i.filter(s=>s.kind===n);return{items:i,of:e,find:(n,s,r)=>i.find(o=>o.kind===n&&o.pts[0][0]===s&&o.pts[0][1]===r),lot:e("PK")[0].pts,rest:e("RA")[0].pts,island:e("IS")[0].pts}})();function Zn(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var yf=[.3,8,16,25,34,43];function L_(i,e){return!(Zn(wt.island,i,e)||i<-2600&&e>1500||e<-1700)}function D_(){let i=[],e=yf,t=(f,_,g,y,S)=>{let w=i[i.length-1];w&&Math.hypot(w[0]-f,w[1]-_)<5||i.push([f,_,g,S,y,""])},n=(f,_,g)=>wt.find(f,_,g).pts,s=(f,_,g)=>{let y=T=>{let C={d:1e9};for(let M=0;M<f.length-1;M++){let b=f[M],L=f[M+1],G=L[0]-b[0],U=L[1]-b[1],W=G*G+U*U||1,Z=Mt(((T[0]-b[0])*G+(T[1]-b[1])*U)/W,0,1),X=[b[0]+G*Z,b[1]+U*Z],se=Math.hypot(T[0]-X[0],T[1]-X[1]);se<C.d&&(C={d:se,i:M,q:X})}return C},S=_?y(_):{i:0,q:f[0]},w=g?y(g):{i:f.length-2,q:f[f.length-1]};return[S.q,...f.slice(S.i+1,w.i+1),w.q]},r=(f,_,g,y,S)=>{let w=0,T=[];for(let M=0;M<f.length-1;M++){let b=Math.hypot(f[M+1][0]-f[M][0],f[M+1][1]-f[M][1]);T.push(b),w+=b}let C=0;for(let M=0;M<f.length-1;M++){let b=Math.max(1,Math.round(T[M]/12));for(let L=0;L<b;L++){let G=L/b;t(Xe(f[M][0],f[M+1][0],G),Xe(f[M][1],f[M+1][1],G),Xe(_,g,(C+T[M]*G)/(w||1)),y,S)}C+=T[M]}};r(n("S",104,-35),e[0],e[0],5,2),r(s(n("R",92,-38),null,[203,-190]),e[0],e[2],4,1),r(s(n("R",209,-206),[200,-228],null),e[2],e[2],4,1),r(s(n("R",-774,-3178),[-56,56],null),e[2],e[2],4,2),r(n("R",-19,79),e[2],e[3],4,2),r(n("R",24,98),e[3],e[3],4,2),r(n("R",94,104),e[3],e[3],4,1),r(n("R",231,-294),e[3],e[5],4,1),r(n("R",321,-419),e[5],e[4],4,2);let o=s(n("R",705,-612),null,[790,-660]);r(o,e[4],e[4],2,3);let a=n("R",1142,-833),l=o[o.length-1],c=o[o.length-2],h=[l[0]-c[0],l[1]-c[1]];{let f=Math.hypot(h[0],h[1]);h=[h[0]/f,h[1]/f]}let u=s(a,[l[0],l[1]],null)[0],d=-h[1],p=h[0];(u[0]-l[0])*d+(u[1]-l[1])*p<0&&(d=-d,p=-p);let x=70,v=[(l[0]+u[0])/2,(l[1]+u[1])/2],m=[v[0]+h[0]*(x+60),v[1]+h[1]*(x+60)];t(l[0]+h[0]*40-d*10,l[1]+h[1]*40-p*10,e[4],2,2);for(let f=0;f<=14;f++){let _=-Math.PI/2+Math.PI*f/14;t(m[0]+x*(Math.cos(_)*h[0]+Math.sin(_)*d),m[1]+x*(Math.cos(_)*h[1]+Math.sin(_)*p),e[4],2,2)}return t(u[0]+h[0]*40+d*10,u[1]+h[1]*40+p*10,e[4],2,2),r(s(a,u,null),e[4],e[4],2,3),r(n("R",562,-518),e[4],e[4],4,1),r(n("R",297,-341),e[4],e[5],4,1),r(n("R",175,76),e[5],e[5],4,1),r(n("R",94,108),e[5],e[5],4,2),r(n("R",23,100),e[5],e[4],4,2),r(s(n("R",-21,82),null,[-58,59]),e[4],e[3],4,1),r(n("R",-58,59),e[3],e[3],4,1),r(n("R",159,-308),e[3],e[0],4,1),i}var no={c1:{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA\uFF08\u5185\u56DE\u308A\uFF09",ways:[2,54],km:13.8},wangan:{name:"\u6E7E\u5CB8\u30FB\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",ways:[55,91],km:24.5},full:{name:"\u30D5\u30EB\u30B3\u30FC\u30B9\uFF08C1\uFF0B\u7FBD\u7530\uFF0B\u6E7E\u5CB8\uFF0B\u53F0\u5834\uFF09",ways:[0,91],km:38.1},daikoku:{name:"\u5927\u9ED2PA\uFF08\u5358\u4F53\u30DE\u30C3\u30D7\uFF09",custom:!0,km:5.6}},N_={C1:0,11:1,B:2,1:3},U_=C_.trim().split(`
`).map(i=>{let[e,t]=i.split("|"),[n,s,r,o,a,l]=e.slice(1).split(",");return{ref:n,layer:+s,tunnel:r==="1",bridge:o==="1",lanes:+a||(n==="B"?3:2),maxspeed:+l||0,pts:t.trim().split(" ").map(c=>c.split(",").map(Number))}}),ta=(()=>{let i=new Uint8Array(qn.nx*qn.nz);return qn.rle.split(",").forEach((e,t)=>{let n=0,s=0;for(let r of e.split(".")){for(let o=0;o<+r;o++)i[t*qn.nx+n++]=s;s^=1}}),i})();function Jl(i,e){if(Pe.course==="daikoku")return L_(i,e);let t=Math.floor((i-qn.x0)/qn.cell),n=Math.floor((e-qn.z0)/qn.cell);return t<0||n<0||t>=qn.nx||n>=qn.nz?i>3e3&&e>-2e3:ta[n*qn.nx+t]===1}var bi=(i,e)=>!Jl(i,e),si=no[Pe.course]?Pe.course:"full";function O_(i){return i.tunnel?i.ref==="B"?-18:-9:i.layer>=4&&i.ref==="11"?46:i.layer>=1?7+i.layer*5:i.layer<0?-7:i.ref==="C1"?-6.5:1.5}var Xl=no[si].custom?D_():(()=>{let[i,e]=no[si].ways,t=U_.slice(i,e+1),n=[],s=(o,a,l,c)=>{let h=n[n.length-1];h&&Math.hypot(h[0]-o,h[1]-a)<4||n.push([o,a,O_(l),l.lanes,N_[l.ref]??0,c])},r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return t.forEach((o,a)=>{let l=o.tunnel?"t":o.ref==="11"&&o.layer>=4&&Jl(o.pts[0][0],o.pts[0][1])&&Jl(o.pts[o.pts.length-1][0],o.pts[o.pts.length-1][1])?"b":"";for(let y=0;y<o.pts.length-1;y++){let S=o.pts[y],w=o.pts[y+1],T=Math.hypot(w[0]-S[0],w[1]-S[1]),C=Math.max(1,Math.round(T/60));for(let M=0;M<C;M++)s(Xe(S[0],w[0],M/C),Xe(S[1],w[1],M/C),o,l)}let c=t[(a+1)%t.length],h=o.pts[o.pts.length-1],u=c.pts[0],d=Math.hypot(u[0]-h[0],u[1]-h[1]);if(d<2)return;let p=r(o.pts[o.pts.length-2],h),x=r(u,c.pts[1]);if(p[0]*x[0]+p[1]*x[1]<-.5&&d<420){let y=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref}),S=Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}),w=u[0]-h[0],T=u[1]-h[1],C=-p[1],M=p[0];C*w+M*T<0&&(C=-C,M=-M);let b=62,L=Math.max(0,w*p[0]+T*p[1]),G=[(h[0]+u[0])/2,(h[1]+u[1])/2],U=G[0]+p[0]*(L/2+b+70),W=G[1]+p[1]*(L/2+b+70),Z=[[h[0]+p[0]*45-C*6,h[1]+p[1]*45-M*6]];for(let X=0;X<=12;X++){let se=-Math.PI/2+Math.PI*X/12*1;Z.push([U+b*(Math.cos(se)*p[0]+Math.sin(se)*C),W+b*(Math.cos(se)*p[1]+Math.sin(se)*M)])}Z.push([u[0]-x[0]*45+C*6,u[1]-x[1]*45+M*6]),Z.forEach((X,se)=>s(X[0],X[1],se<Z.length/2?S:y,""));return}let v=Mt(d*.55,60,260),m=[h[0]+p[0]*v,h[1]+p[1]*v],f=[u[0]-x[0]*v,u[1]-x[1]*v],_=Math.max(4,Math.round((d+v)/20)),g=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref});for(let y=0;y<=_;y++){let S=y/_,w=1-S,T=w*w*w*h[0]+3*w*w*S*m[0]+3*w*S*S*f[0]+S*S*S*u[0],C=w*w*w*h[1]+3*w*w*S*m[1]+3*w*S*S*f[1]+S*S*S*u[1];s(T,C,S<.5?Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}):g,"")}}),n})(),io=[{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA",short:"C1",limit:50,laneW:3.25,shL:.8,shR:.6,lamp:0},{name:"11 \u53F0\u5834\u7DDA",short:"11",limit:60,laneW:3.5,shL:1.2,shR:.8,lamp:1},{name:"B \u6E7E\u5CB8\u7DDA",short:"B",limit:80,laneW:3.6,shL:2.6,shR:1,lamp:1},{name:"1 \u7FBD\u7530\u7DDA",short:"1",limit:60,laneW:3.4,shL:1,shR:.7,lamp:0},{name:"K5 \u5927\u9ED2\u7DDA",short:"K5",limit:60,laneW:3.5,shL:1,shR:.8,lamp:0},{name:"\u5927\u9ED2PA",short:"PA",limit:20,laneW:3.5,shL:.8,shR:.8,lamp:1}],B_=P_.map(i=>({id:i.id,name:i.name,x:i.x,z:i.z,len:300,w:26,lower:!!i.lower})),H=(()=>{let i=Xl.length,e=new kr(Xl.map(O=>ve(O[0],O[2],O[1])),!0,"centripetal"),t=[],n=30;for(let O=0;O<i;O++){let J=Xl[O],ee=Xl[(O+1)%i];for(let ue=0;ue<n;ue++){let ye=ue/n,j=e.getPoint((O+ye)/i),ce=o0(ye),N=io[J[4]],q=io[ee[4]],K=J[3],le=ee[3],I=Xe(N.laneW,q.laneW,ce),Y=Xe(N.shL,q.shL,ce),$=Xe(N.shR,q.shR,ce),A=Xe(K,le,ce);t.push({p:j,laneW:I,shL:Y,shR:$,lanesF:A,lanes:ye<.5?K:le,zone:ye<.5?J[4]:ee[4],tunnel:J[5]==="t"&&ee[5]==="t",bridge:J[5]==="b"&&ee[5]==="b",cp:O+ye})}}let s=0;t[0].s=0;for(let O=1;O<=t.length;O++){let J=t[O-1],ee=t[O%t.length];s+=Math.hypot(ee.p.x-J.p.x,ee.p.y-J.p.y,ee.p.z-J.p.z),O<t.length&&(ee.s=s)}let r=s,a=Math.floor(r/2),l=r/a,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=new Float32Array(a),p=new Float32Array(a),x=new Float32Array(a),v=new Float32Array(a),m=new Uint8Array(a),f=new Uint8Array(a),_=new Uint8Array(a),g=new Uint8Array(a),y=0;for(let O=0;O<a;O++){let J=O*l;for(;y<t.length-1&&t[y+1].s<J;)y++;let ee=t[y],ue=t[(y+1)%t.length],ye=y+1<t.length?ue.s:r,j=(J-ee.s)/Math.max(1e-6,ye-ee.s);c[O*3]=Xe(ee.p.x,ue.p.x,j),c[O*3+1]=Xe(ee.p.y,ue.p.y,j),c[O*3+2]=Xe(ee.p.z,ue.p.z,j),p[O]=ee.laneW,x[O]=ee.shL,v[O]=ee.shR,d[O]=ee.laneW*ee.lanesF+ee.shL+ee.shR,m[O]=ee.lanes,f[O]=ee.zone,_[O]=ee.tunnel?1:0,g[O]=ee.bridge?1:0}if(no[si].custom)for(let O of[d,p,x,v])for(let J=0;J<2;J++){let ee=Math.round(20/l),ue=Float32Array.from(O),ye=0;for(let j=-ee;j<=ee;j++)ye+=ue[(j+a)%a];for(let j=0;j<a;j++)O[j]=ye/(2*ee+1),ye+=ue[(j+ee+1)%a]-ue[(j-ee+a)%a]}for(let O=0;O<a;O++)g[O]=f[O]===1&&c[O*3+1]>40&&Jl(c[O*3],c[O*3+2])?1:0;let S=new Float32Array(a*2);for(let O=0;O<a;O++){let J=(O-1+a)%a,ee=(O+1)%a,ue=c[ee*3]-c[J*3],ye=c[ee*3+2]-c[J*3+2],j=Math.hypot(ue,ye)||1;S[O*2]=ue/j,S[O*2+1]=ye/j}for(let O=0;O<3;O++){let ee=new Map,ue=new Float32Array(a),ye=new Float32Array(a),j=new Float32Array(a);for(let I=0;I<a;I++){let Y=Math.floor(c[I*3]/40)+","+Math.floor(c[I*3+2]/40);ee.has(Y)||ee.set(Y,[]),ee.get(Y).push(I)}let ce=0;for(let I=0;I<a;I++){let Y=Math.floor(c[I*3]/40),$=Math.floor(c[I*3+2]/40),A=-1,E=1e9;for(let ae=-1;ae<=1;ae++)for(let Te=-1;Te<=1;Te++)for(let xe of ee.get(Y+ae+","+($+Te))||[]){let _e=Math.abs(xe-I)*l;if(_e=Math.min(_e,r-_e),_e<300)continue;let Fe=Math.hypot(c[I*3]-c[xe*3],c[I*3+2]-c[xe*3+2]);Fe<E&&(E=Fe,A=xe)}if(A<0)continue;let z=(d[I]+d[A])/2+1.8;if(si==="daikoku"&&c[I*3+1]<9&&c[A*3+1]<9||E>=z||E<3||Math.abs(c[I*3+1]-c[A*3+1])>7||Math.abs(S[I*2]*S[A*2]+S[I*2+1]*S[A*2+1])<.9)continue;let ne=(z-E)/2+.05;ue[I]+=(c[I*3]-c[A*3])/E*ne,ye[I]+=(c[I*3+2]-c[A*3+2])/E*ne,j[I]=1,ce++}if(!ce)break;let N=40,q=new Float32Array(a),K=new Float32Array(a);for(let I=0;I<a;I++){let Y=0,$=0,A=0;for(let E=-N;E<=N;E++){let z=1-Math.abs(E)/(N+1),ie=(I+E+a)%a;Y+=ue[ie]*z,$+=ye[ie]*z,A+=z}q[I]=Y/A,K[I]=$/A}let le=new Float32Array(a);for(let I=0;I<a;I++)le[I]=Math.hypot(ue[I],ye[I]);for(let I=0;I<a;I++){let Y=Math.hypot(q[I],K[I]);if(Y<1e-5)continue;let $=0;for(let A=-N;A<=N;A++)$=Math.max($,le[(I+A+a)%a]*(1-Math.abs(A)/(N+1)));c[I*3]+=q[I]/Y*$,c[I*3+2]+=K[I]/Y*$}}{let O=new Float32Array(a),J=new Float32Array(a),ee=70,ue=[];for(let q=-ee;q<=ee;q++)ue.push(Math.exp(-(q*q)/(2*(ee/2.2)**2)));for(let q=0;q<a;q++)O[q]=c[q*3+1];for(let q=0;q<a;q++){let K=0,le=0;for(let I=-ee;I<=ee;I++){let Y=ue[I+ee];K+=O[(q+I+a)%a]*Y,le+=Y}J[q]=K/le}for(let q=0;q<a;q++)f[q]===5&&(J[q]=O[q]);for(let q=0;q<a;q++)_[q]&&(J[q]=Math.min(J[q],O[q]+3)),g[q]&&(J[q]=Math.max(J[q],O[q]-2));let ye=.06*l;for(let q=0;q<3;q++){for(let K=1;K<a*1.2;K++){let le=(K-1)%a,I=K%a;(f[I]!==5||si!=="daikoku")&&(J[I]=Mt(J[I],J[le]-ye,J[le]+ye))}for(let K=a*1.2;K>0;K--){let le=Math.ceil(K)%a,I=(Math.ceil(K)-1+a)%a;(f[I]!==5||si!=="daikoku")&&(J[I]=Mt(J[I],J[le]-ye,J[le]+ye))}}let j=8.5,ce=40,N=new Map;for(let q=0;q<a;q+=2){let K=Math.floor(c[q*3]/ce)+","+Math.floor(c[q*3+2]/ce);N.has(K)||N.set(K,[]),N.get(K).push(q)}for(let q=0;q<1;q++){let K=new Float32Array(a).fill(-1e9),le=0;for(let I=0;I<a;I+=2){let Y=Math.floor(c[I*3]/ce),$=Math.floor(c[I*3+2]/ce);for(let A=-1;A<=1;A++)for(let E=-1;E<=1;E++)for(let z of N.get(Y+A+","+($+E))||[]){if(z<=I)continue;let ie=(z-I)*l;if(ie=Math.min(ie,r-ie),ie<300)continue;let ne=Math.hypot(c[I*3]-c[z*3],c[I*3+2]-c[z*3+2]);if(ne>(d[I]+d[z])/2+4||Math.abs(J[I]-J[z])>=j-.5||si==="daikoku"&&J[I]<9&&J[z]<9||Math.abs(S[I*2]*S[z*2]+S[I*2+1]*S[z*2+1])>.9&&ne>(d[I]+d[z])/2+1)continue;let Te=_[z]&&!_[I]||!_[I]&&J[I]>J[z]+.5?I:z,xe=Te===I?z:I;J[Te]<J[xe]+j&&(K[Te]=Math.max(K[Te],J[xe]+j),le++)}}if(!le)break;for(let I=1;I<a;I+=2)K[I]=Math.max(K[I],Math.min(K[I-1],K[(I+1)%a]));for(let I=0;I<2;I++){for(let Y=1;Y<a*1.2;Y++){let $=(Y-1)%a,A=Y%a;K[A]=Math.max(K[A],K[$]-ye)}for(let Y=a*1.2;Y>0;Y--){let $=Math.ceil(Y)%a,A=(Math.ceil(Y)-1+a)%a;K[A]=Math.max(K[A],K[$]-ye)}}for(let I=0;I<a;I++)K[I]>J[I]&&(J[I]=K[I],_[I]=0)}for(let q=0;q<a;q++)c[q*3+1]=J[q]}for(let O=0;O<a;O++)_[O]&&c[O*3+1]>-8.2&&(_[O]=0);for(let O=0;O<a;){if(!_[O]){O++;continue}let J=O;for(;J<a&&_[J];)J++;if(J-O<25)for(let ee=O;ee<J;ee++)_[ee]=0;O=J}for(let O=0;O<a;O++){let J=(O-1+a)%a,ee=(O+1)%a,ue=c[ee*3]-c[J*3],ye=c[ee*3+1]-c[J*3+1],j=c[ee*3+2]-c[J*3+2],ce=Math.hypot(ue,ye,j);ue/=ce,ye/=ce,j/=ce,h[O*3]=ue,h[O*3+1]=ye,h[O*3+2]=j;let N=Math.hypot(ue,j);u[O*3]=-j/N,u[O*3+1]=0,u[O*3+2]=ue/N}let w=new Float32Array(a);for(let O=0;O<a;O++){let J=(O-3+a)%a,ee=(O+3)%a,ue=Math.atan2(h[J*3],h[J*3+2]),j=Math.atan2(h[ee*3],h[ee*3+2])-ue;for(;j>Math.PI;)j-=2*Math.PI;for(;j<-Math.PI;)j+=2*Math.PI;w[O]=j/(6*l)}let T=40,C=new Map;for(let O=0;O<a;O++){let J=Math.floor(c[O*3]/T)+","+Math.floor(c[O*3+2]/T),ee=C.get(J);ee||C.set(J,ee=[]),ee.push(O)}function M(O,J,ee=1){let ue=Math.floor(O/T),ye=Math.floor(J/T),j=-1,ce=1e18;for(let N=-ee;N<=ee;N++)for(let q=-ee;q<=ee;q++){let K=C.get(ue+N+","+(ye+q));if(K)for(let le of K){let I=c[le*3]-O,Y=c[le*3+2]-J,$=I*I+Y*Y;$<ce&&(ce=$,j=le)}}return[j,Math.sqrt(ce)]}function b(O,J,ee=2){let ue=Math.floor(O/T),ye=Math.floor(J/T),j=1e9;for(let ce=-ee;ce<=ee;ce++)for(let N=-ee;N<=ee;N++){let q=C.get(ue+ce+","+(ye+N));if(q)for(let K of q){let le=c[K*3]-O,I=c[K*3+2]-J,Y=Math.sqrt(le*le+I*I)-d[K]*.5-Z[K];Y<j&&(j=Y)}}return j}let L={i:0,f:0,s:0,d:0,y:0};function G(O,J,ee,ue=L){let ye=ee,j=1e18;for(let ae=-12;ae<=12;ae++){let Te=(ee+ae+a)%a,xe=c[Te*3]-O,_e=c[Te*3+2]-J,Fe=xe*xe+_e*_e;Fe<j&&(j=Fe,ye=Te)}if(j>400){let ae=!1;if(Se&&Zn(Se.poly8,O,J)){for(let Te of Se.ring){let xe=c[Te*3]-O,_e=c[Te*3+2]-J,Fe=xe*xe+_e*_e;Fe<j&&(j=Fe,ye=Te)}ae=!0}if(!ae){let Te=M(O,J,2);Te[0]>=0&&(ye=Te[0])}}let ce=h[ye*3],N=h[ye*3+2],q=Math.hypot(ce,N),K=O-c[ye*3],le=J-c[ye*3+2],I=(K*ce+le*N)/q,Y=ye;I<0&&(Y=(ye-1+a)%a,I+=l);let $=(Y+1)%a,A=Mt(I/l,0,1),E=Xe(u[Y*3],u[$*3],A),z=Xe(u[Y*3+2],u[$*3+2],A),ie=Xe(c[Y*3],c[$*3],A),ne=Xe(c[Y*3+2],c[$*3+2],A);return ue.i=Y,ue.f=A,ue.s=(Y+A)*l,ue.d=(O-ie)*E+(J-ne)*z,ue.y=Xe(c[Y*3+1],c[$*3+1],A),ue}function U(O,J,ee=ve()){O=(O%r+r)%r;let ue=O/l,ye=Math.floor(ue)%a,j=(ye+1)%a,ce=ue-Math.floor(ue);return ee.set(Xe(c[ye*3],c[j*3],ce)+Xe(u[ye*3],u[j*3],ce)*J,Xe(c[ye*3+1],c[j*3+1],ce),Xe(c[ye*3+2],c[j*3+2],ce)+Xe(u[ye*3+2],u[j*3+2],ce)*J),ee}let W=O=>Math.floor((O%r+r)%r/l)%a,Z=new Float32Array(a),X=new Float32Array(a),se=new Float32Array(a),R=new Float32Array(a),k=new Float32Array(a),F=O=>Math.floor((O%r+r)%r/l)%a,B=O=>(O<-r/2&&(O+=r),O>r/2&&(O-=r),O),he=B_.map(O=>{let[J,ee]=M(O.x,O.z,4);if(J<0||ee>120)return null;let ue=J*l-40;if(!O.lower){let A=O.len/2,E=Object.assign({},O,{c:ue,s0:ue-A,s1:ue+A,taper:55});E.sA=E.s0+E.taper,E.sB=E.s1-E.taper;for(let z=0;z<a;z++){let ie=B(z*l-ue),ne=Yn(-A,-A+E.taper,ie)*(1-Yn(A-E.taper,A,ie));ne>0&&(Z[z]=Math.max(Z[z],ne*O.w)),ie>-A+E.taper*.75+6&&ie<A-E.taper*.75-6&&(R[z]=.6,k[z]=2.2)}return E}let ye=ue-100,j=c[F(ye)*3+1],ce=Math.max(0,j-.3),N=.085,q=Math.max(60,ce/N),K=100,le=55,I=9.2,Y=le+q+30+K,$=Object.assign({},O,{c:ye,s0:ye-Y,s1:ye+Y,taper:le,lower:!0});$.sA=ye-K,$.sB=ye+K;for(let A=0;A<a;A++){let E=B(A*l-ye);if(Math.abs(E)>Y)continue;let z=Math.abs(E),ie=z>Y-le?I*(1-Yn(Y-le,Y,z)):z>K?I+(O.w-I)*(1-Yn(K,K+30,z)):O.w;Z[A]=Math.max(Z[A],ie);let ne=c[A*3+1];se[A]=Mt(Math.min((Y-le-z)*N,ne-.3),0,1e9),se[A]>.05&&(R[A]=.05,k[A]=.6)}return $}).filter(Boolean),Se=null,te=new Uint8Array(a);if(si==="daikoku"){let O=wt.lot.reduce((ue,ye)=>[ue[0]+ye[0]/wt.lot.length,ue[1]+ye[1]/wt.lot.length],[0,0]),J=(ue,ye)=>ue.map(([j,ce])=>{let N=j-O[0],q=ce-O[1],K=Math.hypot(N,q)||1;return[j+N/K*ye,ce+q/K*ye]}),ee=[];for(let ue=0;ue<a;ue++)f[ue]===5&&(ee.push(ue),te[ue]=3);Se={poly:wt.lot,poly2:J(wt.lot,2.5),poly8:J(wt.lot,10),y:c[ee[0]*3+1],ring:ee,c:O}}for(let O=0;O<a;O++)X[O]=Z[O];for(let O of he)for(let J=0;J<a;J++){let ee=B(J*l-O.sA),ue=Yn(2,6,ee)*(1-Yn(114,120,ee));ue>0&&(X[J]=Xe(Z[J],Math.min(Z[J],14.4),ue))}return{n:a,L:r,step:l,P:c,T:h,R:u,W:d,LW:p,SHL:x,SHR:v,LN:m,ZN:f,TUN:_,BRG:g,K:w,PADL:Z,PADC:X,LOT:Se,OPEN:te,DROP:se,SEP0:R,SEP1:k,surfDrop:(O,J)=>se[O]>0&&J<-d[O]/2-.3?se[O]:0,PAS:he,nearestIdx:M,roadClear:b,project:G,at:U,idxOf:W,laneCenter:(O,J)=>-d[O]/2+x[O]+p[O]*(J+.5),curve:e}})();function Ut(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Ot(i,e=!0,t=!0){let n=new ko(i);return e&&(n.wrapS=n.wrapT=Hi),n.anisotropy=l0,t&&(n.colorSpace=Qt),n.generateMipmaps=!0,n.minFilter=jn,n}function Js(i,e,t,n,s,r=9e3,o=1.6){i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++){let l=Math.floor(Ne(-s,s));i.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`;let c=Ne(.6,o);i.fillRect(Ne(0,e),Ne(0,t),c,c)}}var mt={};function F_(){{let[i,e]=Ut(512,1024);Js(e,512,1024,"#3b3c3e",20,9e4,1.6);for(let a=0;a<6;a++)e.fillStyle=`rgba(${st()<.5?"20,20,22":"70,70,72"},${Ne(.06,.14)})`,e.fillRect(Ne(0,480),Ne(0,1e3),Ne(30,120),Ne(40,200));for(let a=0;a<30;a++){e.strokeStyle="rgba(15,15,15,.35)",e.lineWidth=Ne(.6,1.4),e.beginPath();let l=Ne(0,512),c=Ne(0,1024);e.moveTo(l,c);for(let h=0;h<8;h++)l+=Ne(-14,14),c+=Ne(-20,20),e.lineTo(l,c);e.stroke()}let t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(0,0,0,.25)"),t.addColorStop(.06,"rgba(0,0,0,0)"),t.addColorStop(.94,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=t,e.fillRect(0,0,512,1024),mt.asphalt=Ot(i);let[n,s]=Ut(256,512);Js(s,256,512,"#808080",90,3e4,2),mt.asphaltBump=Ot(n,!0,!1);let[r,o]=Ut(256,512);Js(o,256,512,"#d0d0d0",70,12e3,6),mt.asphaltRough=Ot(r,!0,!1)}{let[i,e]=Ut(512,512);Js(e,512,512,"#9a9893",26,4e4,2);for(let s=0;s<70;s++){let r=Ne(0,512),o=Ne(2,14),a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,`rgba(40,38,34,${Ne(.1,.3)})`),a.addColorStop(Ne(.3,1),"rgba(40,38,34,0)"),e.fillStyle=a,e.fillRect(r,0,o,512)}e.fillStyle="rgba(0,0,0,.35)";for(let s=0;s<512;s+=128)e.fillRect(s,0,2,512);mt.concrete=Ot(i);let[t,n]=Ut(256,256);Js(n,256,256,"#808080",60,14e3,2.5),mt.concreteBump=Ot(t,!0,!1)}{let[i,e]=Ut(256,256);e.fillStyle="#8d949a",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=16)e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,t,256,3),e.fillStyle="rgba(0,0,0,.18)",e.fillRect(0,t+12,256,4);e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,6,256),mt.panel=Ot(i)}{let[i,e]=Ut(128,128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(.7,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),mt.pool=Ot(i,!1);let[n,s]=Ut(128,128),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.6,"rgba(0,0,0,.45)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),mt.blob=Ot(n,!1)}{let[t,n]=Ut(1024,1024);Js(n,1024,1024,"#57585a",22,5e4,3);for(let c=0;c<40;c++)n.fillStyle=["#6c6d6e","#4d5048","#5f625d","#3f4a3a"][Math.floor(st()*4)],n.globalAlpha=.6,n.fillRect(32*6.4+Ne(0,110*6.4),32*6.4+Ne(0,110*6.4),Ne(10,40)*6.4,Ne(10,40)*6.4);n.globalAlpha=1,n.fillStyle="#2c2d2f",n.fillRect(0,0,1024,32*6.4),n.fillRect(0,0,32*6.4,1024),n.fillStyle="#8a8a86",n.fillRect(0,32*6.4-4*6.4,1024,4*6.4),n.fillRect(32*6.4-4*6.4,0,4*6.4,1024),n.fillRect(0,0,1024,4*6.4),n.fillRect(0,0,4*6.4,1024),n.strokeStyle="#c9c6b8",n.lineWidth=.18*6.4,n.setLineDash([3*6.4,4*6.4]);for(let c of[11,21])n.beginPath(),n.moveTo(0,c*6.4),n.lineTo(1024,c*6.4),n.stroke(),n.beginPath(),n.moveTo(c*6.4,0),n.lineTo(c*6.4,1024),n.stroke();n.setLineDash([]),n.strokeStyle="#d6b540",n.lineWidth=.25*6.4,n.beginPath(),n.moveTo(0,16*6.4),n.lineTo(1024,16*6.4),n.stroke(),n.beginPath(),n.moveTo(16*6.4,0),n.lineTo(16*6.4,1024),n.stroke(),n.fillStyle="#d8d8d2";for(let c=5;c<28;c+=2)n.fillRect(33*6.4,c*6.4,5*6.4,1*6.4),n.fillRect(c*6.4,33*6.4,1*6.4,5*6.4);mt.city=Ot(t);let[s,r]=Ut(512,512),o=512/160;r.fillStyle="#000",r.fillRect(0,0,512,512);for(let c=0;c<160;c+=12)for(let h of[3,29]){let u=r.createRadialGradient(c*o,h*o,0,c*o,h*o,9*o);u.addColorStop(0,"rgba(255,170,90,.9)"),u.addColorStop(1,"rgba(255,170,90,0)"),r.fillStyle=u,r.fillRect((c-9)*o,(h-9)*o,18*o,18*o);let d=r.createRadialGradient(h*o,c*o,0,h*o,c*o,9*o);d.addColorStop(0,"rgba(255,190,120,.9)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect((h-9)*o,(c-9)*o,18*o,18*o)}for(let c=0;c<26;c++)r.fillStyle=`hsla(${Ne(20,220)},80%,70%,${Ne(.4,.9)})`,r.fillRect(Ne(34,156)*o,(st()<.5?34:33)*o,Ne(3,9)*o,1.2*o);mt.cityE=Ot(s);let[a,l]=Ut(512,512);Js(l,512,512,"#77797a",22,3e4,3),l.strokeStyle="rgba(230,200,60,.7)",l.lineWidth=3;for(let c=0;c<512;c+=64)l.beginPath(),l.moveTo(c,0),l.lineTo(c,512),l.stroke();l.fillStyle="rgba(30,30,30,.4)";for(let c=0;c<18;c++)l.fillRect(Ne(0,512),Ne(0,512),Ne(10,90),Ne(10,60));mt.port=Ot(a)}{let[e,t]=Ut(256,256),n=t.createImageData(256,256),s=new Float32Array(256*256),r=[];for(let o=0;o<14;o++)r.push([Math.floor(Ne(1,9))*(st()<.5?-1:1),Math.floor(Ne(1,9)),Ne(0,6.28),Ne(.3,1)/(o*.4+1)]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let c of r)l+=Math.sin((c[0]*a+c[1]*o)/256*6.2832+c[2])*c[3];s[o*256+a]=l}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=s[o*256+(a+1)%256]-s[o*256+(a-1+256)%256],c=s[(o+1)%256*256+a]-s[(o-1+256)%256*256+a],h=-l*2,u=-c*2,d=1,p=Math.hypot(h,u,d),x=(o*256+a)*4;n.data[x]=(h/p*.5+.5)*255,n.data[x+1]=(u/p*.5+.5)*255,n.data[x+2]=(d/p*.5+.5)*255,n.data[x+3]=255}t.putImageData(n,0,0),mt.waterN=Ot(e,!0,!1)}{let[i,e]=Ut(256,64);e.fillStyle="#151516",e.fillRect(0,0,256,64),e.fillStyle="#0b0b0c";for(let t=0;t<256;t+=8)e.fillRect(t,0,4,64);e.fillStyle="#1e1e20",e.fillRect(0,28,256,8),mt.tread=Ot(i)}}function z_(i,e={}){let t=e.w||1024,n=e.h||384,[s,r]=Ut(t,n);r.fillStyle=e.bg||"#0f6b3c",r.fillRect(0,0,t,n),r.strokeStyle="#fff",r.lineWidth=10,r.strokeRect(14,14,t-28,n-28);let o='"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';i.forEach(l=>{if(l.shield){r.fillStyle=l.color||"#1f5fbf",r.beginPath();let c=l.x,h=l.y,u=l.r||60;r.moveTo(c-u,h-u),r.lineTo(c+u,h-u),r.lineTo(c+u,h+u*.5),r.quadraticCurveTo(c,h+u*1.25,c-u,h+u*.5),r.closePath(),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke(),r.fillStyle="#fff",r.font=`900 ${u*1}px ${o}`,r.textAlign="center",r.textBaseline="middle",r.fillText(l.shield,c,h);return}if(l.arrow){r.fillStyle="#fff";let c=l.x,h=l.y,u=l.s||70;r.beginPath(),r.moveTo(c,h-u),r.lineTo(c+u*.7,h),r.lineTo(c+u*.25,h),r.lineTo(c+u*.25,h+u),r.lineTo(c-u*.25,h+u),r.lineTo(c-u*.25,h),r.lineTo(c-u*.7,h),r.closePath(),r.fill();return}r.fillStyle=l.c||"#fff",r.font=`${l.wt||800} ${l.size||80}px ${o}`,r.textAlign=l.align||"left",r.textBaseline="middle",r.fillText(l.t,l.x,l.y)});let a=Ot(s,!1);return a.anisotropy=l0,a}function k_(i){let[e,t]=Ut(256,256);return t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,124,0,7),t.fill(),t.strokeStyle="#d0141c",t.lineWidth=26,t.beginPath(),t.arc(128,128,108,0,7),t.stroke(),t.fillStyle="#1b3a9a",t.font='700 120px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(i),128,136),Ot(e,!1)}function H_(){let[i,e]=Ut(256,128);return e.fillStyle="#f4f4ef",e.fillRect(0,0,256,128),e.strokeStyle="#2c6b3a",e.lineWidth=5,e.strokeRect(4,4,248,120),e.fillStyle="#1e5c30",e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.fillText("\u54C1\u5DDD 59",128,42),e.font='700 64px "Chakra Petch",sans-serif',e.fillText("86-86",140,106),e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.fillText("\u306A",36,96),Ot(i,!1)}var He={lamps:[],tunnelLights:[],mats:{},uniforms:{uLit:{value:1},uWin:{value:1}},chunks:[],blink:null},Tt=class{constructor(){this.p=[],this.uv=[],this.ix=[],this.vc=0}quad(e,t,n,s){this.ix.push(e,t,n,e,n,s)}build(){if(!this.vc)return null;let e=new Pt;return e.setAttribute("position",new at(this.p,3)),e.setAttribute("uv",new at(this.uv,2)),e.setIndex(this.ix),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function tn(i,e,t,n,s=.5,r=1/8,o=!1){let{P:a,R:l,n:c,step:h}=H,u=-1,d=i.vc;for(let x=e;x<=t;x++){let v=x%c,m=n(v);u=m.length;let f=0;for(let _=0;_<m.length;_++){let[g,y]=m[_];_>0&&(f+=Math.hypot(g-m[_-1][0],y-m[_-1][1])),i.p.push(a[v*3]+l[v*3]*g,a[v*3+1]+y,a[v*3+2]+l[v*3+2]*g),o?i.uv.push(x*h*r,f*s):i.uv.push(f*s,x*h*r)}i.vc+=m.length}let p=t-e+1;for(let x=0;x<p-1;x++)for(let v=0;v<u-1;v++){let m=d+x*u+v;i.quad(m,m+1,m+u+1,m+u)}}function Zi(i,e,t){let n=[],s=-1;for(let r=i;r<=e;r++){let o=t(r%H.n);o&&s<0&&(s=r),(!o||r===e)&&s>=0&&(n.push([s,o?r:Math.min(r,e)]),s=-1)}return n.filter(r=>r[1]>r[0])}function ff(i,e,t,n,s,r,o=.014){let{P:a,R:l,n:c,step:h}=H;for(let u=e;u<t;u++){let d=u%c,p=(u+1)%c,x=(u+.5)*h,v=n(d),m=n(p);if(v==null||m==null||r&&!r(x))continue;let f=i.vc;for(let[_,g]of[[d,v],[p,m]])for(let y of[-s/2,s/2])i.p.push(a[_*3]+l[_*3]*(g+y),a[_*3+1]+o,a[_*3+2]+l[_*3+2]*(g+y)),i.uv.push(0,0);i.vc+=4,i.ix.push(f,f+1,f+3,f,f+3,f+2)}}function G_(){let i=He.mats;mt.asphalt.repeat.set(1,1),i.road=new De({map:mt.asphalt,bumpMap:mt.asphaltBump,bumpScale:.6,roughnessMap:mt.asphaltRough,roughness:1,metalness:0,side:$t,envMapIntensity:.35}),i.line=new De({color:15263970,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2236962}),i.lineY=new De({color:14723356,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2233600}),i.concrete=new De({map:mt.concrete,bumpMap:mt.concreteBump,bumpScale:.5,roughness:.92,side:$t,color:14210768}),i.deck=new De({map:mt.concrete,roughness:.95,color:9079172,side:$t}),i.tunnel=new De({map:mt.panel,roughness:.55,color:14999764,side:$t,envMapIntensity:.4}),i.tunnelTop=new De({color:4872764,roughness:1,side:$t}),i.panel=new De({map:mt.panel,roughness:.6,metalness:.3,side:$t}),i.glass=new De({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.22,side:$t,depthWrite:!1}),i.steel=new De({color:10199462,roughness:.45,metalness:.65}),i.darkSteel=new De({color:4869972,roughness:.5,metalness:.6}),i.white=new De({color:15330284,roughness:.5,metalness:.2}),i.lampHead=new Xt({color:16777215}),i.pool=new Xt({map:mt.pool,transparent:!0,blending:Hs,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),i.blob=new Xt({map:mt.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i.reflector=new Xt({color:16756768}),i.cableLight=new Xt({color:16777215}),i.aviation=new Xt({color:16719888})}function V_(i){let{n:e,P:t,W:n,SHL:s,SHR:r,LW:o,LN:a,TUN:l,ZN:c}=H,h=He.mats,u=H.PADL,d=H.DROP,p=260,x=g=>d[g]>.05,v=g=>t[g*3+1],m=g=>-Xe(1.9,v(g)+.4,Yn(9.5,5.5,v(g))),f=g=>(c[g]===0||c[g]===3)&&!l[g]&&u[g]<.3&&Math.sin(g*H.step/230+1.3)+Math.sin(g*H.step/97)*.5>.2,_=g=>!l[g]&&!f(g);for(let g=0;g*p<e;g++){let y=g*p,S=Math.min(e,y+p),w=new Tt,T=new Tt,C=new Tt,M=new Tt,b=new Tt,L=new Tt,G=new Tt,U=new Tt,W=new Tt,Z=new Tt;tn(w,y,S,R=>[[-n[R]/2-.25,0],[n[R]/2+.25,0]],1/16,1/16);for(let[R,k]of Zi(y,S,F=>u[F]>.01))tn(w,R,k,F=>[[-n[F]/2-u[F]-.25,-d[F]],[-n[F]/2-.2,-d[F]]],1/16,1/16);for(let R=0;R<w.uv.length;R+=2)w.uv[R]=R/2%2===0?0:1;let X=H.OPEN;for(let[R,k]of Zi(y,S,F=>!l[F]&&!(X[F]&1)))tn(T,R,k,F=>{let B=-n[F]/2-u[F],he=-d[F];return[[B+.02,he],[B-.1,he+.12],[B-.16,he+.3],[B-.24,he+1.05]]},.5,1/8,!0),tn(T,R,k,F=>{let B=-n[F]/2-u[F],he=-d[F];return[[B-.24,he+1.05],[B-.58,he+1.05]]},.5,1/8,!0),tn(T,R,k,F=>[[-n[F]/2-u[F]-.58,1.05-d[F]],[-n[F]/2-u[F]-.58,x(F)?-v(F)-.4:m(F)]],.5,1/8,!0);for(let[R,k]of Zi(y,S,F=>!l[F]&&!(X[F]&2)))tn(T,R,k,F=>{let B=n[F]/2;return[[B-.02,0],[B+.1,.12],[B+.16,.3],[B+.24,1.05]]},.5,1/8,!0),tn(T,R,k,F=>{let B=n[F]/2;return[[B+.24,1.05],[B+.58,1.05]]},.5,1/8,!0),tn(T,R,k,F=>[[n[F]/2+.58,1.05],[n[F]/2+.58,m(F)]],.5,1/8,!0);for(let[R,k]of Zi(y,S,F=>X[F]&1))tn(T,R,k,F=>{let B=-n[F]/2;return[[B+.02,0],[B-.05,.15],[B-.4,.15]]},.5,1/8,!0);for(let[R,k]of Zi(y,S,x))tn(T,R,k,F=>{let B=-n[F]/2;return[[B+.02,0],[B-.1,.12],[B-.16,.3],[B-.24,1.05]]},.5,1/8,!0),tn(T,R,k,F=>{let B=-n[F]/2;return[[B-.24,1.05],[B-.58,1.05]]},.5,1/8,!0),tn(T,R,k,F=>{let B=-n[F]/2;return[[B-.58,1.05],[B-.58,-v(F)-.4]]},.5,1/8,!0);for(let[R,k]of Zi(y,S,F=>v(F)>5))tn(C,R,k,F=>{let B=x(F)?-n[F]/2:-n[F]/2-u[F];return[[B-.58,-1.9],[B+.6,-2.4],[n[F]/2-.6,-2.4],[n[F]/2+.58,-1.9]]},.25,1/10);for(let[R,k]of Zi(y,S,F=>l[F]))tn(M,R,k,F=>{let B=-n[F]/2;return[[B+.02,0],[B-.25,.9],[B-.6,1.2],[B-.6,5.4],[B+.2,6.5]]},.5,1/4),tn(M,R,k,F=>{let B=n[F]/2;return[[B-.02,0],[B+.25,.9],[B+.6,1.2],[B+.6,5.4],[B-.2,6.5]]},.5,1/4),tn(M,R,k,F=>[[-n[F]/2+.2,6.5],[n[F]/2-.2,6.5]],.5,1/4),tn(b,R,k,F=>[[-n[F]/2-1.6,7.6],[n[F]/2+1.6,7.6]]),tn(T,R,k,F=>[[-n[F]/2-1.6,7.6],[-n[F]/2-1.6,-v(F)-.4]],.5,1/8,!0),tn(T,R,k,F=>[[n[F]/2+1.6,7.6],[n[F]/2+1.6,-v(F)-.4]],.5,1/8,!0);for(let[R,k]of Zi(y,S,f))for(let F of[-1,1])tn(L,R,k,B=>[[F*(n[B]/2+.45),1.05],[F*(n[B]/2+.45),2.7]],.6,1/4),tn(G,R,k,B=>[[F*(n[B]/2+.45),2.7],[F*(n[B]/2+.45+.4),4.2]]);for(let R of[-1,1])for(let[k,F]of Zi(y,S,B=>_(B)&&!(X[B]&(R<0?1:2))))for(let B of[1.35,1.7])tn(Z,k,F,he=>{let Se=n[he]/2+(R<0?u[he]:0),te=B-(R<0?d[he]:0);return[[R*(Se+.3),te],[R*(Se+.3),te+.09],[R*(Se+.36),te+.09]]});ff(U,y,S,R=>-n[R]/2+s[R]-.1,.18),ff(U,y,S,R=>n[R]/2-r[R]+.1,.18);for(let R=1;R<3;R++)ff(U,y,S,k=>a[k]>R?-n[k]/2+s[k]+o[k]*R:null,.15,k=>k%20<8);let se=(R,k,F=!0,B=!0)=>{let he=R.build();if(!he)return;let Se=new Ve(he,k);Se.castShadow=F,Se.receiveShadow=B,i.add(Se)};se(w,h.road,!1),se(T,h.concrete),se(C,h.deck),se(M,h.tunnel),se(b,h.tunnelTop),se(L,h.panel),se(G,h.glass,!1,!1),se(U,h.line,!1),se(Z,h.steel),se(W,h.lineY,!1)}for(let g=0;g<e;g++){let y=l[g],S=l[(g+1)%e];if(y!==S){let w=y?g:(g+1)%e,T=n[w],C=new Vi;C.moveTo(-T/2-2.2,-.3),C.lineTo(T/2+2.2,-.3),C.lineTo(T/2+2.2,8.6),C.lineTo(-T/2-2.2,8.6),C.closePath();let M=new gs;M.moveTo(-T/2-.6,0),M.lineTo(-T/2-.6,5.4),M.lineTo(-T/2+.2,6.5),M.lineTo(T/2-.2,6.5),M.lineTo(T/2+.6,5.4),M.lineTo(T/2+.6,0),M.closePath(),C.holes.push(M);let b=new Hr(C,{depth:.8,bevelEnabled:!1}),L=new Ve(b,h.concrete);L.castShadow=L.receiveShadow=!0;let G=ve(t[w*3],t[w*3+1],t[w*3+2]),U=Math.atan2(H.T[w*3],H.T[w*3+2]);L.position.copy(G),L.rotation.y=U,L.scale.x=-1,y||L.position.addScaledVector(ve(H.T[w*3],0,H.T[w*3+2]),-.8),i.add(L)}}}function ht(i,e,t,n=!0,s=!0){if(!t.length)return null;let r=new Xs(i,e,t.length),o=new Ht;return t.forEach((a,l)=>{o.position.copy(a.p),o.rotation.set(a.rx||0,a.ry||0,a.rz||0),o.scale.copy(a.s||ve(1,1,1)),o.updateMatrix(),r.setMatrixAt(l,o.matrix),a.c&&r.setColorAt(l,a.c)}),r.castShadow=n,r.receiveShadow=s,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r}var _f=[new Ce(4.2,2.3,.9),new Ce(3.4,3.6,4)];function W_(i){let{n:e,P:t,W:n,T:s,TUN:r,ZN:o,step:a}=H,l=He.mats,c=H.PADL,h=U=>Math.atan2(s[U*3],s[U*3+2]),u=(U,W,Z=0)=>ve(t[U*3]+H.R[U*3]*W,t[U*3+1]+Z,t[U*3+2]+H.R[U*3+2]*W),d={0:null,1:null};for(let U of[0,1]){let W=U?11:8.5,Z=new Kt(.08,.13,W,8);Z.translate(0,W/2,0);let X=new Kt(.06,.06,2.2,6);X.rotateZ(Math.PI/2),X.translate(1,W,0),d[U]=Kr([Z,X])}let p={0:[],1:[]},x=[],v=[],m=[],f=38,_=1;for(let U=10;U<H.L-5;U+=f){let W=H.idxOf(U);if(r[W])continue;let Z=io[o[W]].lamp;_=-_;for(let X of Z?[_,-_]:[_]){let se=Z?H.idxOf(U+(X===_?0:f/2)):W;if(r[se]||H.OPEN[se]&(X<0?1:2))continue;let R=Z?11:8.5,k=n[se]+(X<0?2*c[se]:0),F=X<0?H.DROP[se]:0,B=u(se,X*(k/2+.4),1.05-F),he=h(se);p[Z].push({p:B,ry:he+(X>0?Math.PI/2:-Math.PI/2)});let Se=u(se,X*(k/2+.4-2),1.05+R-.1-F);x.push({p:Se,ry:he,c:_f[Z]});let te=u(se,X*(k/2-2.8),.03-F);v.push({p:te,rx:-Math.PI/2,s:ve(16,16,1),c:new Ce().copy(_f[Z]).multiplyScalar(.12)}),He.lamps.push({s:se*a,p:Se,col:Z?new Ce(14673919):new Ce(16757866),z:Z})}}let g=[];for(let U=0;U<H.L;U+=6){let W=H.idxOf(U);if(r[W])for(let Z of[-1,1]){let X=u(W,Z*(n[W]/2+.1),6.2);g.push({p:X,ry:h(W),rz:Z*.6,c:new Ce(5,2.6,.8)}),Math.round(U/6)%2===0&&(v.push({p:u(W,Z*(n[W]/2-2),.03),rx:-Math.PI/2,s:ve(9,9,1),c:new Ce(.5,.26,.08)}),He.lamps.push({s:W*a,p:X,col:new Ce(16752704),z:2,tunnel:!0}))}}for(let U of[0,1]){let W=ht(d[U],l.steel,p[U]);W&&i.add(W)}let y=new Re(.45,.14,.9),S=ht(y,l.lampHead,x,!1,!1);i.add(S);let w=ht(new Re(.18,.12,1.6),l.lampHead,g,!1,!1);w&&i.add(w),He.poolMesh=ht(new St(1,1),l.pool,v,!1,!1),i.add(He.poolMesh),He.poolMesh.renderOrder=2;let T=[];for(let U=0;U<H.L;U+=10){let W=H.idxOf(U);if(!r[W])for(let Z of[-1,1])H.OPEN[W]&(Z<0?1:2)||T.push({p:u(W,Z*(n[W]/2+(Z<0?c[W]:0)+.3),1.12-(Z<0?H.DROP[W]:0)),ry:h(W)})}i.add(ht(new Re(.06,.06,.03),l.reflector,T,!1,!1));let C=[],M=[];for(let U=0;U<H.L;U+=30){let W=H.idxOf(U),Z=t[W*3+1];if(Z<7.5||H.BRG[W])continue;let X=h(W),se=Z-2.4+1,R=H.DROP[W]>.05?0:c[W],k=n[W]+R,F=-R/2,B=k>11;for(let he of B?[F-k*.3,F+k*.3]:[F])C.push({p:u(W,he,-Z-1),ry:X,s:ve(B?1.8:2.4,se,B?1.8:2.4)});M.push({p:u(W,F,-3.1),ry:X,s:ve(k+.8,1.3,2.2)})}let b=new Re(1,1,1),L=b.clone().translate(0,.5,0);i.add(ht(L,l.concrete,C)),i.add(ht(b,l.concrete,M));let G=[];for(let U=0;U<H.L;U+=4){let W=H.idxOf(U);if(r[W])continue;let Z=(o[W]===0||o[W]===3)&&c[W]<.3&&Math.sin(W*a/230+1.3)+Math.sin(W*a/97)*.5>.2;if(!(!Z&&Math.round(U/4)%2))for(let X of[-1,1])H.OPEN[W]&(X<0?1:2)||G.push({p:u(W,X*(n[W]/2+(X<0?c[W]:0)+(Z?.5:.33)),1.05-(X<0?H.DROP[W]:0)),ry:h(W),s:ve(.12,Z?3.2:.75,.12)})}i.add(ht(L,l.darkSteel,G)),X_(i),q_(i),nv(i),lv(i)}function X_(i){let{n:e,P:t,W:n,BRG:s,step:r}=H,o=He.mats,a=-1,l=-1;for(let C=0;C<e;C++)s[C]&&(a<0&&(a=C),l=C);if(a<0)return;let c=a*r,h=l*r,u=h-c,d=c+u*.22,p=c+u*.78,x=n[a]/2+3.2,v=C=>H.at(C,0).y,m=72,f=[],_=[];for(let C of[d,p]){let M=H.idxOf(C),b=Math.atan2(H.T[M*3],H.T[M*3+2]),L=t[M*3+1];for(let G of[-1,1]){let U=H.at(C,G*x);U.y=-1,f.push({p:U,ry:b,s:ve(3.2,L+m+1,3.6)})}for(let G of[-6,30,62,m-2]){let U=H.at(C,0);U.y=L+G,_.push({p:U,ry:b,s:ve(x*2,G<0?4:3,2.6)})}}let g=new Re(1,1,1).translate(0,.5,0),y=new Re(1,1,1);i.add(ht(g,o.white,f)),i.add(ht(y,o.white,_));let S=C=>{if(C<d){let b=(C-(c-30))/(d-(c-30));return Xe(2,m,b*b)}if(C>p){let b=(h+30-C)/(h+30-p);return Xe(2,m,b*b)}let M=(C-d)/(p-d);return m-62*4*M*(1-M)},w=[],T=[];for(let C of[-1,1]){let M=[];for(let G=c-30;G<=h+30;G+=6){let U=H.at(G,C*x);U.y=v(G)+S(G),M.push(U),w.push({p:U.clone().add(ve(0,.7,0))})}let b=new Ml(new kr(M),300,.55,8),L=new Ve(b,o.white);L.castShadow=!0,i.add(L);for(let G=c+6;G<h-6;G+=12){let U=H.at(G,C*x),W=v(G),Z=S(G);U.y=W,T.push({p:U,s:ve(.12,Z,.12)})}}i.add(ht(g,o.steel,T)),He.cableLights=ht(new xs(.35,6,4),o.cableLight,w,!1,!1),i.add(He.cableLights),He.extraAviation=[];for(let C of[d,p])for(let M of[-1,1]){let b=H.at(C,M*x);b.y=v(C)+m+1.5,He.extraAviation.push({p:b})}}function q_(i){let{P:e,W:t,T:n,n:s,step:r}=H,o=He.mats,a=(x,v,m=220)=>{let[f,_]=H.nearestIdx(x,v,4);return f<0||_>80?null:f*r-m},l=(x,v="#1f5fbf")=>({shield:x,x:110,y:150,color:v}),c=[{s:a(8,-1674),lines:[l("C1"),{t:"\u9280\u5EA7",x:220,y:120,size:96},{t:"GINZA",x:222,y:210,size:46,wt:600},{t:"\u4EAC\u6A4B",x:560,y:120,size:96},{t:"KYOBASHI",x:562,y:210,size:46,wt:600},{arrow:1,x:930,y:170},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA \u5185\u56DE\u308A",x:220,y:300,size:54,wt:700}]},{s:a(1379,-4307),lines:[l("6"),{t:"\u5411\u5CF6",x:220,y:120,size:96},{t:"\u7BB1\u5D0E",x:500,y:120,size:96},{t:"MUKOJIMA / HAKOZAKI",x:222,y:210,size:40,wt:600},{t:"\u6C5F\u6238\u6A4BJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(103,-5675),lines:[l("5"),{t:"\u6C60\u888B",x:220,y:120,size:96},{t:"IKEBUKURO",x:222,y:210,size:46,wt:600},{t:"\u7AF9\u6A4BJCT",x:560,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1412,-4584),lines:[l("4"),{t:"\u65B0\u5BBF",x:220,y:120,size:96},{t:"SHINJUKU",x:222,y:210,size:46,wt:600},{t:"\u4E09\u5B85\u5742JCT",x:520,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1951,-2607),lines:[l("3"),{t:"\u6E0B\u8C37",x:220,y:120,size:96},{t:"SHIBUYA",x:222,y:210,size:46,wt:600},{t:"\u971E\u304C\u95A2",x:520,y:120,size:90},{t:"\u8C37\u753AJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-233,-801),lines:[l("1"),{t:"\u7FBD\u7530",x:220,y:120,size:100},{t:"HANEDA",x:222,y:210,size:46,wt:600},{t:"\u6A2A\u6D5C",x:560,y:120,size:96},{t:"1\u53F7\u7FBD\u7530\u7DDA \u4E0B\u308A",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1062,4140),lines:[l("B"),{t:"\u6E7E\u5CB8\u7DDA",x:220,y:120,size:96},{t:"\u6709\u660E",x:600,y:120,size:96},{t:"WANGAN / ARIAKE",x:222,y:210,size:44,wt:600},{t:"\u662D\u548C\u5CF6JCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-430,3796),lines:[l("B"),{t:"\u6709\u660E",x:220,y:120,size:96},{t:"\u845B\u897F",x:520,y:120,size:96},{t:"ARIAKE / KASAI",x:222,y:210,size:44,wt:600},{t:"\u6771\u4EAC\u6E2F\u30C8\u30F3\u30CD\u30EB",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(1966,1122),lines:[l("11"),{t:"\u829D\u6D66",x:220,y:120,size:96},{t:"\u90FD\u5FC3",x:520,y:120,size:96},{t:"SHIBAURA / TOSHIN",x:222,y:210,size:40,wt:600},{t:"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]}].filter(x=>x.s!=null);for(let x=0;x<H.n;x++){if(!H.TUN[x]||H.TUN[(x-1+H.n)%H.n])continue;let v=0;for(;v<2e3&&H.TUN[(x+v)%H.n];)v++;v*r>300&&c.push({s:x*r-160,lines:[{t:"\u3053\u306E\u5148 \u30C8\u30F3\u30CD\u30EB",x:512,y:130,size:92,align:"center"},{t:"\u70B9\u706F\u305B\u3088",x:512,y:260,size:80,align:"center",c:"#ffe14a"}],bg:"#121212"})}let h=new Re(.35,1,.35).translate(0,.5,0),u=new Re(1,.5,.5);for(let x of c){let v=H.idxOf(x.s),m=t[v],f=Math.atan2(n[v*3],n[v*3+2]),_=new xt;_.position.set(e[v*3],e[v*3+1],e[v*3+2]),_.rotation.y=f;for(let C of[-1,1]){let M=new Ve(h,o.steel);M.scale.y=8.4,M.position.set(-C*(m/2+.9),1.05,0),M.castShadow=!0,_.add(M)}let g=new Ve(u,o.steel);g.scale.x=m+2.2,g.position.set(0,8.9,0),g.castShadow=!0,_.add(g);let y=Math.min(m-1,9.5),S=y*.375,w=new Ve(new St(y,S),new De({map:z_(x.lines,{bg:x.bg}),roughness:.5,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));w.material.userData.sign=!0,He.signMats=He.signMats||[],He.signMats.push(w.material),w.position.set(0,8.9-S/2+.6,-.3),w.rotation.y=Math.PI,w.castShadow=!0;let T=new Ve(new St(y,S),o.darkSteel);T.position.copy(w.position),T.position.z+=.05,_.add(w,T),i.add(_)}let d={};for(let x=260;x<H.L;x+=700){let v=H.idxOf(x);if(H.TUN[v])continue;let m=io[H.ZN[v]].limit;d[m]||(d[m]=new De({map:k_(m),transparent:!0,alphaTest:.5,roughness:.5}));let f=Math.atan2(n[v*3],n[v*3+2]),_=new xt;_.position.set(e[v*3]+H.R[v*3]*(-p(v)-.4),e[v*3+1]+1.05,e[v*3+2]+H.R[v*3+2]*(-p(v)-.4)),_.rotation.y=f;let g=new Ve(h,o.steel);g.scale.set(.3,3.2,.3),_.add(g);let y=new Ve(new _l(.6,24),d[m]);y.position.set(0,3.6,-.06),y.rotation.y=Math.PI,_.add(y),i.add(_)}function p(x){return t[x]/2+H.PADL[x]}}var jl=(i,e)=>e>1200||i>600&&e>-1800?"port":"city";function Y_(i){if(si==="daikoku")return rv(i);let e=He.mats,t=qn;e.city=new De({map:mt.city,roughness:.95,emissiveMap:mt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new De({map:mt.port,roughness:.95,color:12303291});let n={city:new Tt,port:new Tt},s=new Tt,r=(p,x,v,m,f)=>{let _=n[p],g=_.vc,y=p==="city"?160:64;for(let[S,w]of[[x,v],[m,v],[m,f],[x,f]])_.p.push(S,0,w),_.uv.push(S/y,-w/y);_.vc+=4,_.ix.push(g,g+2,g+1,g,g+3,g+2)},o=(p,x,v,m)=>{let f=s.vc;for(let[_,g,y]of[[p,0,x],[v,0,m],[v,-3,m],[p,-3,x]])s.p.push(_,g,y),s.uv.push(0,0);s.vc+=4,s.ix.push(f,f+1,f+2,f,f+2,f+3)},a=t.cell,l=t.x0+t.nx*a,c=t.z0+t.nz*a;for(let p=0;p<t.nz;p++){let x=0;for(;x<t.nx;){let v=ta[p*t.nx+x],m=x;for(;m<t.nx&&ta[p*t.nx+m]===v;)m++;if(!v){let f=x;for(let _=x;_<=m;_++){let g=_<m?jl(t.x0+(_+.5)*a,t.z0+(p+.5)*a):null,y=jl(t.x0+(f+.5)*a,t.z0+(p+.5)*a);(_===m||g!==y)&&(r(y,t.x0+f*a,t.z0+p*a,t.x0+_*a,t.z0+(p+1)*a),f=_)}for(let _=x;_<m;_++){let g=t.x0+_*a,y=t.z0+p*a;p>0&&ta[(p-1)*t.nx+_]&&o(g,y,g+a,y),p<t.nz-1&&ta[(p+1)*t.nx+_]&&o(g+a,y+a,g,y+a)}x>0&&o(t.x0+x*a,t.z0+(p+1)*a,t.x0+x*a,t.z0+p*a),m<t.nx&&o(t.x0+m*a,t.z0+p*a,t.x0+m*a,t.z0+(p+1)*a)}x=m}}r("city",t.x0-2e4,t.z0-2e4,t.x0,c+2e4),r("city",t.x0,t.z0-2e4,l+2e4,t.z0),r("city",l,t.z0,l+2e4,-2e3);for(let p of[e.city,e.port])Object.assign(p,{stencilWrite:!0,stencilRef:1,stencilFunc:Au,stencilFail:Hn,stencilZFail:Hn,stencilZPass:Hn});{let p=H.n,x=H.P,v=H.R,m=H.W,f=new Uint8Array(p);for(let T=0;T<p;T++)if(x[T*3+1]<.8&&!H.TUN[T])for(let C=-3;C<=3;C++)f[(T+C+p)%p]=1;let _=new Tt,g=new Tt,y=(T,C)=>{let M=C<0?m[T]/2+H.PADL[T]+1.3:m[T]/2+1.3;return[x[T*3]+v[T*3]*M*C,x[T*3+2]+v[T*3+2]*M*C]};for(let T=0;T<p;T++){let C=(T+1)%p;if(!f[T]||!f[C])continue;let[M,b]=y(T,-1),[L,G]=y(T,1),[U,W]=y(C,-1),[Z,X]=y(C,1),se=_.vc;_.p.push(M,.04,b,L,.04,G,Z,.04,X,U,.04,W);for(let he=0;he<4;he++)_.uv.push(0,0);_.vc+=4,_.ix.push(se,se+1,se+2,se,se+2,se+3);let R=Math.min(x[T*3+1],0)-.6,k=Math.min(x[C*3+1],0)-.6,F=T*H.step/6,B=C*H.step/6;for(let[he,Se,te,fe]of[[M,b,U,W],[L,G,Z,X]])R>-.2&&k>-.2||(se=g.vc,g.p.push(he,0,Se,te,0,fe,te,k,fe,he,R,Se),g.uv.push(F,0,B,0,B,-k/6,F,-R/6),g.vc+=4,g.ix.push(se,se+1,se+2,se,se+2,se+3))}let S=_.build();if(S){let T=new Ve(S,new Xt({colorWrite:!1,depthWrite:!1,depthTest:!1,side:$t,stencilWrite:!0,stencilRef:1,stencilFunc:Ya,stencilZPass:Nl,stencilFail:Nl,stencilZFail:Nl}));T.renderOrder=-100,T.frustumCulled=!1,i.add(T)}let w=g.build();if(w){w.computeVertexNormals();let T=new Ve(w,e.deck);T.receiveShadow=!0,i.add(T)}}for(let p of["city","port"]){let x=n[p].build();if(x){let v=new Ve(x,p==="city"?e.city:e.port);v.receiveShadow=!0,i.add(v)}}let h=s.build();h&&i.add(new Ve(h,e.deck)),mt.waterN.repeat.set(260,260),e.water=new De({color:529952,roughness:.14,metalness:0,normalMap:mt.waterN,normalScale:new Ee(.18,.18),envMapIntensity:1}),Object.assign(e.water,{stencilWrite:!0,stencilRef:1,stencilFunc:Au,stencilFail:Hn,stencilZFail:Hn,stencilZPass:Hn});let u=new St(4e4,4e4);u.rotateX(-Math.PI/2);let d=new Ve(u,e.water);d.position.y=-.6,d.receiveShadow=!0,i.add(d),He.water=d}function vf(i){let e=He.uniforms,t=new De(Object.assign({roughness:.75,metalness:.05,color:16777215},i));return t.onBeforeCompile=n=>{n.uniforms.uLit=e.uLit,n.uniforms.uWin=e.uWin,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += wc * litA * uWin * (0.55 + hh*0.9);`)},t}function K_(i){if(si==="daikoku")return av(i);let e=R_.density,t=new Set;for(let m=0;m<H.n;m+=8){let f=Math.floor(H.P[m*3]/100),_=Math.floor(H.P[m*3+2]/100);for(let g=-6;g<=6;g++)for(let y=-6;y<=6;y++)g*g+y*y<=36&&t.add(f+g+","+(_+y))}let n=600,s=new Map,r=(m,f,_,g,y,S,w,T=0)=>{let C=m+Math.floor(f/n)+","+Math.floor(_/n),M=s.get(C);M||s.set(C,M={kind:m,list:[]}),M.list.push({p:ve(f,0,_),s:ve(g,y,S),c:w,ry:T})},o=[],a=[9210502,10130570,7304828,5595243,11051930,8094601,4871520,11841702,3950160,9345700],l=qn,c=si==="full"?.62:.85;for(let m=l.x0-600;m<l.x0+l.nx*l.cell;m+=32)for(let f=l.z0-600;f<l.z0+l.nz*l.cell;f+=32){let _=Math.floor(m/32),g=Math.floor(f/32),y=m+16+Ne(-2,2),S=f+16+Ne(-2,2),w=jl(y,S),T=t.has(Math.floor(m/100)+","+Math.floor(f/100));if(w==="city"){if((_%5+5)%5===0||(g%5+5)%5===0||st()>e*c*(T?.92:.05)||!bi(y,S)||!bi(y+12,S+12)||!bi(y-12,S-12))continue;let C=Ne(17,29),M=Ne(17,29);if(H.roadClear(y,S)<Math.max(C,M)*.72+5)continue;let b=Math.min(Math.hypot(y-500,S+3900)/1400,Math.hypot(y-200,S+2300)/900,Math.hypot(y+900,S-300)/1100),L=26+190*Math.exp(-b),G=Ne(.25,1)*L;st()<.06&&(G*=1.6),G=Math.max(8,G),r("city",y,S,C,G,M,new Ce(a[Math.floor(st()*a.length)]).multiplyScalar(Ne(.75,1.1))),G>24&&st()<.6&&r("city",y+Ne(-4,4),S+Ne(-4,4),Ne(4,9),Ne(2.5,4.5),Ne(4,9),new Ce(7039851),0),G>26&&st()<.35&&r("city",y,S,C*.66,G+Ne(6,26),M*.66,new Ce(a[Math.floor(st()*a.length)])),G>95&&o.push(ve(y+C/2-1,G+.6,S+M/2-1),ve(y-C/2+1,G+.6,S-M/2+1))}else{if(_&1||g&1||st()>.7*Math.max(.55,e)*c*(T?1:.25))continue;let C=Ne(30,56),M=Ne(24,44),b=Ne(8,24);if(!bi(y,S)||!bi(y+C/2,S+M/2)||!bi(y-C/2,S-M/2)||H.roadClear(y,S)<Math.max(C,M)*.72+6)continue;r("port",y,S,C,b,M,new Ce([12172479,10465469,13222836,8885923,13817044][Math.floor(st()*5)]))}}let h=vf({roughness:.7}),u=vf({roughness:.85});He.mats.city_b=h;let d=new Re(1,1,1).translate(0,.5,0);for(let m of s.values()){let f=ht(d,m.kind==="city"?h:u,m.list);i.add(f)}let p=[];for(let m=0;m<400&&p.length<50*Math.max(.5,e);m++){let f=Ne(-1500,3e3),_=Ne(1500,9e3),g=Ne(9,18);jl(f,_)!=="port"||!bi(f,_)||!bi(f+g,_+g)||!bi(f-g,_-g)||H.roadClear(f,_)<30||p.push({p:ve(f,0,_),s:ve(g,Ne(10,20),g),c:new Ce(14211282)})}i.add(ht(new Kt(1,1,1,24).translate(0,.5,0),new De({color:16777215,roughness:.6,metalness:.3}),p));let x=[];for(let m=2600;m<7e3;m+=240)!bi(450,m)||H.roadClear(450,m)<60||x.push({p:ve(450,0,m),s:ve(4,48,4)},{p:ve(450,0,m+30),s:ve(4,48,4)},{p:ve(480,46,m+15),s:ve(90,4,36)});i.add(ht(new Re(1,1,1).translate(0,.5,0),new De({color:12595242,roughness:.6}),x));let v=o.map(m=>({p:m})).concat(He.extraAviation||[]);He.blink=ht(new xs(.6,6,4),He.mats.aviation,v,!1,!1),He.blink&&i.add(He.blink)}var sn={};function Z_(){let i=new en({side:Sn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ce},uHor:{value:new Ce},uBot:{value:new Ce},uSunDir:{value:ve(0,1,0)},uSunCol:{value:new Ce},uSunSize:{value:4e-4},uStars:{value:0},uGlow:{value:0},uGlowCol:{value:new Ce(1,.55,.25)},uMoon:{value:0},uClouds:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop,uHor,uBot,uSunDir,uSunCol,uGlowCol; uniform float uSunSize,uStars,uGlow,uMoon,uClouds,uTime; varying vec3 vDir;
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
      }`});sn.mat=i,sn.mesh=new Ve(new xs(1,48,24),i),sn.mesh.frustumCulled=!1,sn.mesh.renderOrder=-10,jt.add(sn.mesh),sn.envScene=new Oo;let e=new Ve(new xs(100,32,16),i);sn.envScene.add(e),sn.envLights=new xt,sn.envScene.add(sn.envLights);let t=new Xt({color:new Ce(3,1.8,.9)});for(let s=0;s<40;s++){let r=st()*Math.PI*2,o=new Ve(new Re(Ne(3,10),Ne(1,6),1),t);o.position.set(Math.cos(r)*60,Ne(-1,6),Math.sin(r)*60),o.lookAt(0,o.position.y,0),sn.envLights.add(o)}let n=new Xt({color:new Ce(6,4,2.4)});for(let s=0;s<6;s++){let r=new Ve(new Re(2,.5,6),n);r.position.set(Ne(-20,20),30,Ne(-30,30)),sn.envLights.add(r)}sn.pmrem=new Or(rn)}var $_={isl0:.6,isl1:2.2,aisle1:9.2,stall1:14.7,walk1:18,bld0:18.3,bld1:25.6};function Kp(i){let[e,t]=Ut(512,256);return t.fillStyle="#0f6b3c",t.fillRect(0,0,512,256),t.strokeStyle="#fff",t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle="#1f5fbf",t.fillRect(28,40,150,150),t.fillStyle="#fff",t.font='900 130px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",103,120),t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="left",t.fillText(i.replace("PA",""),200,100),t.font='800 54px "Chakra Petch",sans-serif',t.fillText("PA",200,180),Ot(e,!1)}function c0(i){let[e,t]=Ut(256,768);t.fillStyle="#0f6b3c",t.fillRect(0,0,256,768),t.fillStyle="#1f5fbf",t.fillRect(28,28,200,200),t.fillStyle="#fff",t.font='900 170px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",128,136),t.font='900 92px "Hiragino Sans","Noto Sans JP",sans-serif';let n=i.replace("PA","");return[...n].forEach((s,r)=>t.fillText(s,128,320+r*104)),t.font='800 70px "Chakra Petch",sans-serif',t.fillText("PA",128,330+n.length*104),Ot(e,!1)}function J_(){let[i,e]=Ut(2048,256);e.fillStyle="#d9d5cb",e.fillRect(0,0,2048,256);let t=(r,o,a)=>{if(a==="glass"){let l=e.createLinearGradient(0,40,0,250);l.addColorStop(0,"#5d7484"),l.addColorStop(1,"#2b3a44"),e.fillStyle=l,e.fillRect(r,40,o,210),e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(r+o*.1,40),e.lineTo(r+o*.35,40),e.lineTo(r+o*.05,250),e.lineTo(r,250),e.fill(),e.fillStyle="#8c8f91";for(let c=0;c<=4;c++)e.fillRect(r+c*o/4-3,40,6,210);e.fillRect(r,140,o,5)}a==="door"&&(e.fillStyle="#20282e",e.fillRect(r,60,o,190),e.fillStyle="#8c8f91",e.fillRect(r+o/2-3,60,6,190),e.fillRect(r,56,o,6),e.fillStyle="#c9d6dd",e.fillRect(r+o/2-22,150,8,26),e.fillRect(r+o/2+14,150,8,26)),a==="wc"&&(e.fillStyle="#b9b3a6",e.fillRect(r,40,o,210),e.fillStyle="#2d343a",e.fillRect(r+o*.3,90,o*.4,160))},n=30;for(let[r,o]of[[260,"glass"],[120,"door"],[300,"glass"],[260,"glass"],[120,"door"],[220,"glass"],[150,"wc"],[150,"wc"],[210,"glass"],[120,"door"],[220,"glass"]])t(n,r,o),n+=r+8;let s=(r,o)=>{e.fillStyle=o,e.fillRect(r-28,6,56,30),e.fillStyle="#fff",e.beginPath(),e.arc(r,13,4,0,7),e.fill(),e.fillRect(r-4,18,8,15)};return s(1310+7*8+75,"#1f5fbf"),s(1460+8*8+75,"#c9302c"),Ot(i,!1)}function j_(i){let[e,t]=Ut(2048,128);return t.fillStyle="#f4f2ec",t.fillRect(0,0,2048,128),t.fillStyle="#0f6b3c",t.fillRect(0,0,2048,14),t.fillRect(0,114,2048,14),t.fillStyle="#173a2a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillText("\u58F2\u5E97",330,66),t.fillText("\u30B9\u30CA\u30C3\u30AF\u30B3\u30FC\u30CA\u30FC",900,66),t.fillText("\u30C8\u30A4\u30EC",1430,66),t.fillText(i,1820,66),Ot(e,!1)}function Q_(){let[i,e]=Ut(512,256);return e.fillStyle="#0b0d10",e.fillRect(0,0,512,256),e.fillStyle="#1b5e9e",e.fillRect(0,0,512,46),e.fillStyle="#fff",e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textBaseline="middle",e.fillText("\u30CF\u30A4\u30A6\u30A7\u30A4\u60C5\u5831",16,24),e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',[["C1 \u5185\u56DE\u308A","\u9806\u8ABF","#5fe07a"],["1\u53F7\u7FBD\u7530\u7DDA","\u9806\u8ABF","#5fe07a"],["B \u6E7E\u5CB8\u7DDA","\u6DF7\u96D1 3km","#ffb347"],["11\u53F7\u53F0\u5834\u7DDA","\u9806\u8ABF","#5fe07a"]].forEach((n,s)=>{e.fillStyle="#ffd27a",e.fillText(n[0],18,82+s*46),e.fillStyle=n[2],e.fillText(n[1],300,82+s*46)}),Ot(i,!1)}function na(i){let e=i.length,[t,n]=Ut(256,256*e);return n.clearRect(0,0,256,256*e),n.fillStyle="#fff",n.font='900 220px "Hiragino Sans","Noto Sans JP",sans-serif',n.textAlign="center",n.textBaseline="middle",[...i].forEach((s,r)=>n.fillText(s,128,256*(e-r)-128)),Ot(t,!1)}function ev(){let[i,e]=Ut(128,512);return e.clearRect(0,0,128,512),e.fillStyle="#fff",e.beginPath(),e.moveTo(64,0),e.lineTo(124,150),e.lineTo(84,150),e.lineTo(84,512),e.lineTo(44,512),e.lineTo(44,150),e.lineTo(4,150),e.closePath(),e.fill(),Ot(i,!1)}function h0(){let[i,e]=Ut(256,256);e.fillStyle="#b7b2a8",e.fillRect(0,0,256,256);for(let t=0;t<8;t++)for(let n=0;n<4;n++){let s=170+Math.floor(st()*30);e.fillStyle=`rgb(${s},${s-4},${s-10})`,e.fillRect(n*64+(t&1)*32+1,t*32+1,62,30)}return Ot(i)}function tv(){let[i,e]=Ut(256,256);e.fillStyle="#2f4a25",e.fillRect(0,0,256,256);for(let t=0;t<2600;t++){let n=.23+st()*.09,s=.1+st()*.17;e.fillStyle=`hsl(${n*360},38%,${s*100}%)`,e.beginPath(),e.arc(st()*256,st()*256,1+st()*3,0,7),e.fill()}return Ot(i)}function nv(i){let e=He.mats,{W:t,PADL:n}=H,s=$_,r=q=>{let K=H.idxOf(q);return Math.atan2(H.T[K*3],H.T[K*3+2])},o=q=>-t[H.idxOf(q)]/2,a=(q,K,le=0)=>{let I=H.at(q,K),Y=H.idxOf(q);return I.y+=le-(K<o(q)-.3?H.DROP[Y]:0),I},l=(q,K)=>o(q)-K,c=(q,K)=>Math.atan2(K.x-q.x,K.z-q.z),h=new Tt,u=new Tt,d=new Tt,p=new Tt,x=new Tt,v=new Tt,m=new Tt,f=new Tt,_=new Tt,g={},y=[],S=[],w=[],T=[],C=[],M=[],b=[],L=[],G=[],U=[],W=[],Z=["sedan","kei","van","taxi","sedan","kei","sedan"],X=(q,K,le,I,Y,$,A=.018)=>{let E=a(K,le,A),z=a(I,Y,A),ie=z.x-E.x,ne=z.z-E.z,ae=Math.hypot(ie,ne)||1;ie/=ae,ne/=ae;let Te=-ne*$/2,xe=ie*$/2,_e=q.vc;q.p.push(E.x+Te,E.y,E.z+xe,z.x+Te,z.y,z.z+xe,z.x-Te,z.y,z.z-xe,E.x-Te,E.y,E.z-xe),q.uv.push(0,0,ae,0,ae,1,0,1),q.vc+=4,q.ix.push(_e,_e+1,_e+2,_e,_e+2,_e+3)},se=(q,K,le,I,Y,$,A,E=1)=>{for(let z=le;z<I-.01;z+=2){let ie=Math.min(z+2,I),ne=a(z,l(z,Y),A),ae=a(z,l(z,$),A),Te=a(ie,l(ie,Y),A),xe=a(ie,l(ie,$),A),_e=q.vc;q.p.push(ne.x,ne.y,ne.z,Te.x,Te.y,Te.z,xe.x,xe.y,xe.z,ae.x,ae.y,ae.z),q.uv.push(z/E,Y/E,ie/E,Y/E,ie/E,$/E,z/E,$/E),q.vc+=4,q.ix.push(_e,_e+1,_e+2,_e,_e+2,_e+3);for(let[Fe,Me]of[[ne,Te],[xe,ae]])_e=K.vc,K.p.push(Fe.x,Fe.y,Fe.z,Me.x,Me.y,Me.z,Me.x,Me.y-A-.05,Me.z,Fe.x,Fe.y-A-.05,Fe.z),K.uv.push(0,0,1,0,1,.1,0,.1),K.vc+=4,K.ix.push(_e,_e+1,_e+2,_e,_e+2,_e+3)}},R=[],k=(q,K,le,I,Y,$=0)=>R.push({texture:q,s:K,off:le,w:I,l:Y,rot:$}),F=new De({color:16777215,map:J_(),roughness:.25,metalness:.2,emissive:16767400,emissiveIntensity:0});F.emissiveMap=F.map,He.paGlass=F;let B=new De({color:14209992,roughness:.85,map:mt.concrete}),he=new De({color:5922659,roughness:.6,metalness:.4}),Se=new De({color:2896181,roughness:.5,metalness:.5}),te=new De({color:16053488,emissive:16773592,emissiveIntensity:0,roughness:.6});He.paLights=te;let fe=new De({color:1010492,roughness:.6}),ge=ev(),O=na("\u5F90\u884C"),J=na("\u51FA\u53E3"),ee=na("\u5927\u578B"),ue=na("\u5C0F\u578B");for(let q of H.PAS){let K=q.sA,le=q.sB,I=!!q.lower,Y=K+6,$=K+112,A=K+122,E=le-4,z=50,ie=K+59,ne=ie-z/2,ae=ie+z/2,Te=q.s0+q.taper*.75,xe=q.s1-q.taper*.75;if(I||se(p,m,Te+6,xe-6,s.isl0,s.isl1,.22,1),I||se(f,x,Te+9,xe-9,s.isl0+.35,s.isl1-.35,.85,2),!I)for(let Ae=Te;Ae<xe;Ae+=3)M.push({p:a(Ae,l(Ae,s.isl0+.25),.18),c:new Ce(st()<.5?15921904:16742938)});for(let[Ae,it]of I?[[q.s0+q.taper*.35,q.s0+q.taper+4],[q.s1-q.taper-4,q.s1-q.taper*.35]]:[[q.s0+q.taper*.35,Te+6],[xe-6,q.s1-q.taper*.35]]){X(h,Ae,l(Ae,.1),it,l(it,s.isl0),.15),X(h,Ae,l(Ae,.1),it,l(it,s.isl1),.15);for(let lt=Ae+3;lt<it-1;lt+=3){let Gt=(lt-Ae)/(it-Ae);X(_,lt,l(lt,.15),lt+1.6,l(lt,.15+Gt*(s.isl1-.2)),.45)}}X(h,K-(I?0:10),l(K,s.aisle1),le+(I?0:6),l(le,s.aisle1),.12);for(let Ae of[K+2,K+70,A+8])k(ge,Ae,(s.isl1+s.aisle1)/2,1.1,4.4);k(O,I?q.s0+q.taper+20:K-4,(s.isl1+s.aisle1)/2,2.2,5.2),k(ue,Y+16,(s.isl1+s.aisle1)/2,2.2,5.2),k(ee,A+6,(s.isl1+s.aisle1)/2,2.2,5.2),k(J,I?le+30:le+10,(s.isl1+s.aisle1)/2,2.2,5.2);let _e=0;for(let Ae=Y;Ae<=$&&(X(h,Ae,l(Ae,s.aisle1),Ae,l(Ae,s.stall1),.12),!(Ae+2.5>$));Ae+=2.5,_e++){let it=Ae+1.25,lt=Math.abs(it-ie)<3.2;if(lt&&X(d,it,l(it,s.aisle1+.3),it,l(it,s.stall1-.3),2.1,.014),C.push({p:a(it,l(it,s.stall1-.75),.07),ry:r(it)+Math.PI/2}),st()<(lt?.2:.55)){let Gt=Z[Math.floor(st()*Z.length)],gn=fi[Gt],gi=st()<.8,xn=a(it,l(it,s.stall1-.95-gn.L/2),0),Is=c(a(it,l(it,9)),a(it,l(it,11)))+(gi?0:Math.PI)+Ne(-.03,.03);(g[Gt]=g[Gt]||[]).push({p:xn,ry:Is,c:new Ce(ro[Math.floor(st()*ro.length)])}),ia(xn,Is,gn.L,gn.Wd,!0)}}for(let Ae=s.isl1+.4;Ae<s.aisle1-.3;Ae+=.9)X(h,$+4,l($+4,Ae),$+8,l($+8,Ae),.45);let Fe=.72,Me=t[H.idxOf(A)]/2+n[H.idxOf(q.c)]-t[H.idxOf(A)]/2-s.aisle1-.8,Ie=Me/Math.tan(Fe),Ke=4/Math.sin(Fe);for(let Ae=A;Ae+Ie<=E;Ae+=Ke){if(X(h,Ae,l(Ae,s.aisle1),Ae+Ie,l(Ae+Ie,s.aisle1+Me),.15),Ae+Ke+Ie>E){X(h,Ae+Ke,l(Ae+Ke,s.aisle1),Ae+Ke+Math.min(Ie,E-Ae-Ke),l(Ae+Ke,s.aisle1+Me*Math.min(1,(E-Ae-Ke)/Ie)),.15);break}if(st()<.6){let it=fi.truck,lt=Ae+Ke/2+Ie*.5,Gt=s.aisle1+Me*.5,gn=a(lt-Ie*.1,l(lt,Gt-Me*.1)),gi=a(lt+Ie*.1,l(lt,Gt+Me*.1)),xn=a(lt,l(lt,Gt),0),Is=c(gn,gi);(g.truck=g.truck||[]).push({p:xn,ry:Is,c:new Ce([15921904,2965340,10133155,3885626][Math.floor(st()*4)])}),ia(xn,Is,it.L,it.Wd,!0)}}se(v,m,Y+2,$+2,s.stall1,s.walk1+7.8,.15,1),X(u,Y+3,l(Y+3,s.stall1+.8),$+1,l($+1,s.stall1+.8),.3,.17);for(let Ae=Y+4;Ae<$;Ae+=5)W.push({p:a(Ae,l(Ae,s.stall1+.35),.15)});for(let Ae of[ne-6,ne-12,ae+14,ae+20])G.push({p:a(Ae,l(Ae,s.walk1-1.2),.15),ry:r(Ae)});for(let Ae of[ne-3,ae+3,ae+24])U.push({p:a(Ae,l(Ae,s.walk1-.6),.15)});for(let[Ae,it]of[[Y+5,21],[Y+12,23],[ne-18,22.5],[ae+30,21.5],[ae+36,23.5],[$-2,22]]){let lt=a(Ae,l(Ae,it),.15),Gt=Ne(4.5,6.5);Qs(lt.x,lt.z,.3,!1,lt.y),b.push({p:lt,s:ve(1,Gt/5,1)}),L.push({p:lt.clone().add(ve(0,Gt*.92,0)),s:ve(1,.85,1).multiplyScalar(Ne(1.5,2.1)),c:new Ce().setHSL(.28+st()*.05,.38,.14+st()*.06)})}let We=r(ie),Le=s.bld1-s.bld0,Ze=4.4,Je=new xt;Je.position.copy(a(ie,l(ie,(s.bld0+s.bld1)/2),.15)),Je.rotation.y=We;let rt=(Ae,it,lt,Gt,gn,gi=!0)=>{let xn=new Ve(Ae,it);return xn.position.set(lt,Gt,gn),xn.castShadow=gi,xn.receiveShadow=!0,Je.add(xn),xn};rt(new Re(Le,Ze,z),B,0,Ze/2,0);let Q=rt(new St(z-1,3.1),F,-Le/2-.02,1.6,0,!1);Q.rotation.y=-Math.PI/2,rt(new Re(Le+.4,.5,z+.4),he,0,Ze+.25,0);let ze=rt(new St(z-2,.75),new De({map:j_(q.name),roughness:.6,emissive:16777215,emissiveIntensity:0}),-Le/2-3.25,3.65,0,!1);ze.rotation.y=-Math.PI/2,ze.material.emissiveMap=ze.material.map,He.signMats.push(ze.material),rt(new Re(3.3,.28,z+1),he,-Le/2-1.65,3.25,0),rt(new Re(.12,.8,z+1),he,-Le/2-3.25,3.65,0);for(let Ae=-z/2+3;Ae<=z/2-3;Ae+=4){let it=rt(new Re(.5,.04,.5),te,-Le/2-1.6,3.09,Ae,!1);it.receiveShadow=!1}for(let Ae=-z/2+1;Ae<=z/2-1;Ae+=8)rt(new Kt(.09,.09,3.2,8),Se,-Le/2-3.1,1.6,Ae);for(let Ae=-z/2+6;Ae<z/2-4;Ae+=7)rt(new Re(1.6,1,2.2),e.steel,Ne(-1,1.5),Ze+1,Ae);let me=rt(new St(9,1.6),new De({map:Kp(q.name),roughness:.5,emissive:16777215,emissiveIntensity:0}),-Le/2+.6,Ze+1.4,-z/2+8,!1);me.rotation.y=-Math.PI/2,me.material.emissiveMap=me.material.map,He.signMats.push(me.material);for(let Ae of[-z/2+4.5,-z/2+11.5])rt(new Re(.15,1.6,.15),Se,-Le/2+.7,Ze+.8,Ae);i.add(Je);let we=ae+6,ke=new xt;ke.position.copy(a(we,l(we,s.bld0+1.6),.15)),ke.rotation.y=r(we),i.add(ke);{let Ae=new Ve(new Re(3.6,.2,8.5),he);Ae.position.set(-.4,2.8,0),Ae.castShadow=!0,ke.add(Ae);let it=new Ve(new Re(.3,2.8,8.5),B);it.position.set(1.3,1.4,0),it.castShadow=!0,ke.add(it);for(let lt=0;lt<6;lt++)T.push({p:a(we-3.2+lt*1.25,l(we-3.2+lt*1.25,s.bld0+2),1.05),ry:r(we)-Math.PI/2,c:new Ce().setHSL([0,.58,.33,.12,.6,0][lt],.7,[.5,.45,.5,.55,.5,.92][lt])})}let Ue=ne-9,nt=new xt;nt.position.copy(a(Ue,l(Ue,s.bld0+2.5),.15)),nt.rotation.y=r(Ue),i.add(nt);{let Ae=new De({color:10466495,roughness:.1,metalness:.2,transparent:!0,opacity:.35,depthWrite:!1});for(let[lt,Gt,gn,gi]of[[-1.6,0,.06,5],[1.6,0,.06,5],[0,2.5,3.2,.06]]){let xn=new Ve(new Re(gn,2.3,gi),Ae);xn.position.set(lt,1.15,Gt),nt.add(xn)}let it=new Ve(new Re(3.6,.15,5.4),he);it.position.y=2.4,it.castShadow=!0,nt.add(it)}let yt=new xt;yt.position.copy(a(Y+10,l(Y+10,s.walk1-.8),.15)),yt.rotation.y=r(Y+10),i.add(yt);{let Ae=new Ve(new St(2.4,1.2),new De({map:Q_(),emissive:16777215,emissiveIntensity:.6,roughness:.4}));Ae.material.emissiveMap=Ae.material.map,Ae.position.set(-.08,1.9,0),Ae.rotation.y=-Math.PI/2,yt.add(Ae);let it=new Ve(new Re(.14,1.5,2.6),Se);it.position.set(0,1.9,0),yt.add(it);for(let lt of[-.9,.9]){let Gt=new Ve(new Re(.1,1.2,.1),Se);Gt.position.set(0,.6,lt),yt.add(Gt)}}let At=K+2,ft=new xt;ft.position.copy(a(At,l(At,s.walk1+2.5),.15)),ft.rotation.y=r(At),i.add(ft);{let Ae=new Ve(new Re(.5,7.5,1.6),fe);Ae.position.y=3.75,Ae.castShadow=!0,ft.add(Ae);let it=new Ve(new St(1.5,4.5),new De({map:c0(q.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));it.material.emissiveMap=it.material.map,He.signMats.push(it.material),it.position.set(-.26,4.6,0),it.rotation.y=-Math.PI/2,ft.add(it)}let mn=(Ae,it,lt)=>{let Gt=a(Ae,l(Ae,it),0);y.push({p:Gt,s:ve(1,1,1)}),Qs(Gt.x,Gt.z,.22,!1,Gt.y);let gn=a(Ae,l(Ae,it+lt),10.8);S.push({p:gn,ry:r(Ae),c:new Ce(3.4,3.6,4)}),w.push({p:a(Ae,l(Ae,it+lt),.035),rx:-Math.PI/2,s:ve(24,24,1),c:new Ce(.38,.4,.44)}),He.lamps.push({s:Ae,p:gn,col:new Ce(15133951),z:1})};if(!I)for(let Ae=Te+10;Ae<xe-10;Ae+=32)mn(Ae,(s.isl0+s.isl1)/2,2.5);for(let Ae=Y+14;Ae<$;Ae+=30)mn(Ae,s.stall1+1.4,-1.5);for(let Ae=A+12;Ae<E;Ae+=28)mn(Ae,s.aisle1+Me+.2,-3);let Bn=q.s0-220,co=H.idxOf(Bn),ji=new xt;ji.position.copy(a(Bn,-t[co]/2-n[co]-.7,1.05)),ji.rotation.y=r(Bn);let Ri=new Ve(new Re(.2,4.2,.2).translate(0,2.1,0),e.steel);ji.add(Ri);let mi=new Ve(new St(3.4,1.7),new De({map:Kp(q.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));mi.material.emissiveMap=mi.material.map,He.signMats.push(mi.material),mi.position.set(-1.2,4.2,-.12),mi.rotation.y=Math.PI,ji.add(mi),i.add(ji)}let ye=(q,K)=>{let le=q.build();if(le){let I=new Ve(le,K);I.receiveShadow=!0,i.add(I)}};ye(h,e.line),ye(_,e.line),ye(u,new De({color:14923308,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ye(d,new De({color:3110088,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ye(v,new De({map:h0(),roughness:.9}));let j=new De({map:tv(),roughness:1,color:10135696,side:$t});ye(f,j),ye(x,j),ye(p,new De({color:12236462,roughness:.85,map:mt.concrete})),ye(m,new De({color:11841962,roughness:.85,side:$t}));for(let q of R){let K=new De({map:q.texture,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:!1}),le=new St(q.w,q.l);le.rotateX(-Math.PI/2),le.rotateY(Math.PI);let I=new Ve(le,K);I.position.copy(a(q.s,l(q.s,q.off),.02)),I.rotation.y=r(q.s)+q.rot,I.receiveShadow=!0,I.renderOrder=1,i.add(I)}He.parked=[];for(let q in g){let K=ht(fi[q].geo,new De({vertexColors:!0,roughness:.4,metalness:.25}),g[q]);K&&(K.visible=Pe.traffic,He.parked.push(K),i.add(K))}let ce=q=>q&&i.add(q);ce(ht(new Kt(.1,.16,10.8,8).translate(0,5.4,0),e.steel,y)),ce(ht(new Re(.9,.18,.9),e.lampHead,S,!1,!1));let N=ht(new St(1,1),e.pool,w,!1,!1);N&&(N.renderOrder=2,i.add(N)),He.vend=ht(new Re(.95,1.9,.75),new De({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),T,!0,!0),ce(He.vend),ce(ht(new Re(1.7,.13,.22),new De({color:13223355,roughness:.9}),C,!1,!0)),ce(ht(new Kt(.05,.05,.8,6).translate(0,.4,0),new De({vertexColors:!1,color:16777215,roughness:.5}),M,!1,!1)),ce(ht(new Kt(.09,.09,.85,8).translate(0,.42,0),new De({color:3817284,roughness:.5,metalness:.4}),W,!0,!1)),ce(ht(new Kt(.14,.2,5,6).translate(0,2.5,0),new De({color:4864556,roughness:.95}),b)),ce(ht(new Xo(1.5,1),new De({roughness:.95,flatShading:!0}),L)),ce(ht(new Re(.5,.45,1.8).translate(0,.22,0),new De({color:8018490,roughness:.8}),G)),ce(ht(new Re(.5,.9,1.2).translate(0,.45,0),new De({color:4156042,roughness:.6}),U))}function df(i,e=1024,t=256,n="#0f6b3c",s="#fff",r=120){let[o,a]=Ut(e,t);return a.fillStyle=n,a.fillRect(0,0,e,t),a.fillStyle=s,a.textAlign="center",a.textBaseline="middle",i.forEach((l,c)=>{a.font=`900 ${c?r*.45:r}px "Hiragino Sans","Noto Sans JP",sans-serif`,a.fillText(l,e/2,t*(i.length>1?c?.8:.4:.5))}),Ot(o,!1)}function iv(i){let[e,t]=Ut(2048,512);t.fillStyle="#cfcac0",t.fillRect(0,0,2048,512);let n=(r,o,a,l)=>{let c=t.createLinearGradient(0,o,0,o+l);c.addColorStop(0,"#6d8596"),c.addColorStop(1,"#2a3944"),t.fillStyle=c,t.fillRect(r,o,a,l),t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.moveTo(r+a*.15,o),t.lineTo(r+a*.4,o),t.lineTo(r+a*.1,o+l),t.lineTo(r,o+l),t.fill(),t.fillStyle="#7f8487";for(let h=0;h<=6;h++)t.fillRect(r+h*a/6-3,o,6,l);t.fillRect(r,o+l*.42,a,5)},s=(r,o,a,l)=>{t.fillStyle=l,t.fillRect(r-150,o,300,34),t.fillStyle="#fff",t.font='900 26px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a,r,o+17)};if(i==="main"){n(0,40,2048,220),t.fillStyle="#b8b2a6",t.fillRect(0,262,2048,24),n(0,290,2048,222);for(let r of[300,980,1640])t.fillStyle="#1c2328",t.fillRect(r,330,150,182),t.fillStyle="#8c9296",t.fillRect(r+72,330,6,182);s(180,294,"\u30D5\u30FC\u30C9\u30B3\u30FC\u30C8","#b8452b"),s(640,294,"\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30B3\u30FC\u30CA\u30FC","#1f5fbf"),s(1300,294,"\u30A4\u30F3\u30D5\u30A9\u30E1\u30FC\u30B7\u30E7\u30F3","#0f6b3c"),s(1840,294,"\u30C8\u30A4\u30EC","#33414d")}else i==="store"?(n(0,120,1500,392),t.fillStyle="#ece9e2",t.fillRect(1500,0,548,512),t.fillStyle="#1c2328",t.fillRect(620,250,260,262)):(t.fillStyle="#b9b3a6",t.fillRect(0,0,2048,512),t.fillStyle="#1c2328",t.fillRect(560,200,200,312),t.fillRect(1260,200,200,312),t.fillStyle="#1f5fbf",t.fillRect(560,120,200,60),t.fillStyle="#c9302c",t.fillRect(1260,120,200,60));return Ot(e,!1)}function sv(){let[i,e]=Ut(1024,128);return e.fillStyle="#f7f7f4",e.fillRect(0,0,1024,128),e.fillStyle="#2b7a3d",e.fillRect(0,0,1024,16),e.fillRect(0,112,1024,16),e.fillStyle="#20402a",e.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("\u30B3\u30F3\u30D3\u30CB\u300024\u6642\u9593\u55B6\u696D",512,66),Ot(i,!1)}function Ql(i,e,t,n=8){let s=new Vi(i.map(([c,h])=>new Ee(c,-h))),r=new vl(s);r.rotateX(-Math.PI/2),r.translate(0,e,0);let o=r.attributes.position,a=new Float32Array(o.count*2);for(let c=0;c<o.count;c++)a[c*2]=o.getX(c)/n,a[c*2+1]=-o.getZ(c)/n;r.setAttribute("uv",new kt(a,2)),r.computeVertexNormals();let l=new Ve(r,t);return l.receiveShadow=!0,l}function rv(i){let e=He.mats;e.city=new De({map:mt.city,roughness:.95,emissiveMap:mt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new De({map:mt.port,roughness:.95,color:11842736}),i.add(Ql(wt.island,0,e.port,64));let t=(l,c,h,u,d,p)=>i.add(Ql([[l,c],[h,c],[h,u],[l,u]],0,d,p));t(-14e3,1500,-2600,14e3,e.city,160),t(-14e3,-14e3,14e3,-1700,e.city,160);let n=new Tt,s=wt.island;for(let l=0;l<s.length;l++){let[c,h]=s[l],[u,d]=s[(l+1)%s.length],p=n.vc;for(let[x,v,m]of[[c,0,h],[u,0,d],[u,-3,d],[c,-3,h]])n.p.push(x,v,m),n.uv.push(0,0);n.vc+=4,n.ix.push(p,p+1,p+2,p,p+2,p+3)}let r=n.build();r&&i.add(new Ve(r,e.deck)),mt.waterN.repeat.set(260,260),e.water=new De({color:529952,roughness:.14,metalness:0,normalMap:mt.waterN,normalScale:new Ee(.18,.18),envMapIntensity:1});let o=new St(4e4,4e4);o.rotateX(-Math.PI/2);let a=new Ve(o,e.water);a.position.y=-.6,a.receiveShadow=!0,i.add(a),He.water=a}function ov(i){let e=7.6,t=.05,n=32,s=i.map(f=>{let _=f.d,g=f.hw,y=[0];for(let S=1;S<_.length;S++)y.push(y[S-1]+Math.hypot(_[S][0]-_[S-1][0],_[S][1]-_[S-1][1]));return{...f,hw:g,cum:y,fixed:!1}});{let f=[],_=[];for(let g=0;g<H.n;g+=4)f.push([H.P[g*3],H.P[g*3+2],H.P[g*3+1]]),_.push(g*H.step);f.push(f[0].slice()),_.push(H.L),s.push({it:{layer:9,kind:"X"},d:f,cum:_,fixed:!0})}for(let f of s){if(f.fixed)continue;let _=[],g=f.d.map(y=>y[2]);f.dup=f.d.map((y,S)=>{_.push(0);let[w,T]=H.nearestIdx(y[0],y[1],1);if(w<0)return 0;let C=(w+1)%H.n,M=H.P[C*3]-H.P[w*3],b=H.P[C*3+2]-H.P[w*3+2],L=f.d[Math.max(0,S-1)],G=f.d[Math.min(f.d.length-1,S+1)],U=G[0]-L[0],W=G[1]-L[1],Z=Math.abs(M*U+b*W)/(Math.hypot(M,b)*Math.hypot(U,W)||1),X=H.P[w*3+1];return _[S]=((y[0]-H.P[w*3])*b-(y[1]-H.P[w*3+2])*M)/(Math.hypot(M,b)||1),T<Math.max(6,H.W[w]/2+f.hw-.5)&&Z>.8&&Math.abs(X-y[2])<12?f.hw>H.W[w]/2+1.2?(y[2]=X-.12,2):(y[2]=X,1):T<H.W[w]/2+f.hw-.3&&Math.abs(X-y[2])<4?(y[2]=X-.12,2):0});for(let y=0;y<f.d.length;){if(!f.dup[y]){y++;continue}let S=y;for(;S+1<f.d.length&&f.dup[S+1];)S++;let w=_[Math.max(0,y-1)],T=_[Math.min(f.d.length-1,S+1)];if(y>0&&S<f.d.length-1&&w*T<0&&Math.min(Math.abs(w),Math.abs(T))>3)for(let C=y;C<=S;C++)f.dup[C]=0,f.d[C][2]=g[C];y=S+1}}let r=f=>{if(f.fixed)return;let _=f.d.length,g=new Float32Array(_).fill(1e9),y=new Float32Array(_).fill(-1e9);for(let S=0;S<_;S++)if(f.dup[S])g[S]=y[S]=f.d[S][2];else if(S){let w=.07*(f.cum[S]-f.cum[S-1]);g[S]=g[S-1]+w,y[S]=y[S-1]-w}for(let S=_-2;S>=0;S--){let w=.07*(f.cum[S+1]-f.cum[S]);g[S]=Math.min(g[S],g[S+1]+w),y[S]=Math.max(y[S],y[S+1]-w)}for(let S=0;S<_;S++)f.dup[S]||(f.d[S][2]=Mt(f.d[S][2],y[S],g[S]))};s.forEach(r);let o=(f,_)=>{let g=0;for(let y of f.ends)g=Math.max(g,1-Math.abs(_-y)/80);return Math.max(0,g)};for(let f of s)if(f.ends=[],!f.fixed)for(let[_,g]of[[0,0],[f.d.length-1,f.cum[f.cum.length-1]]]){let y=f.d[_];s.some(S=>S!==f&&S.d.some(w=>Math.hypot(w[0]-y[0],w[1]-y[1])<12))&&f.ends.push(g)}let a=new Map,l=(f,_)=>Math.floor(f/n)+","+Math.floor(_/n);s.forEach((f,_)=>{for(let g=0;g<f.d.length-1;g++){let y=f.d[g],S=f.d[g+1],w=new Set([l(y[0],y[1]),l(S[0],S[1]),l((y[0]+S[0])/2,(y[1]+S[1])/2)]);for(let T of w)a.has(T)||a.set(T,[]),a.get(T).push([_,g])}});let c=[],h=new Set;for(let f of a.values())for(let _=0;_<f.length;_++)for(let g=_+1;g<f.length;g++){let[y,S]=f[_],[w,T]=f[g];if(y===w&&Math.abs(s[y].cum[S]-s[y].cum[T])<160)continue;(y>w||y===w&&S>T)&&([y,S,w,T]=[w,T,y,S]);let C=y+":"+S+":"+w+":"+T;if(h.has(C))continue;h.add(C);let M=s[y],b=s[w];if(M.fixed&&b.fixed||M.dup&&(M.dup[S]===1||M.dup[S+1]===1)||b.dup&&(b.dup[T]===1||b.dup[T+1]===1)||b.fixed&&(M.dup[S]||M.dup[S+1])||M.fixed&&(b.dup[T]||b.dup[T+1]))continue;let L=M.d[S],G=M.d[S+1],U=b.d[T],W=b.d[T+1],Z=G[0]-L[0],X=G[1]-L[1],se=W[0]-U[0],R=W[1]-U[1],k=Z*R-X*se;if(Math.abs(k)<1e-6)continue;let F=((U[0]-L[0])*R-(U[1]-L[1])*se)/k,B=((U[0]-L[0])*X-(U[1]-L[1])*Z)/k;if(!(F<0||F>1||B<0||B>1||Math.abs(k)/(Math.hypot(Z,X)*Math.hypot(se,R))<.2&&!M.fixed&&!b.fixed)){{let Se=M.cum[S]+F*(M.cum[S+1]-M.cum[S]),te=b.cum[T]+B*(b.cum[T+1]-b.cum[T]),fe=!1;if(!M.fixed&&!b.fixed)for(let ge of[0,M.d.length-1])for(let O of[0,b.d.length-1])Math.hypot(M.d[ge][0]-b.d[O][0],M.d[ge][1]-b.d[O][1])<4&&Math.abs(Se-M.cum[ge])<45&&Math.abs(te-b.cum[O])<45&&(fe=!0);if(fe)continue}c.push({la:y,lb:w,sa:M.cum[S]+F*(M.cum[S+1]-M.cum[S]),sb:b.cum[T]+B*(b.cum[T+1]-b.cum[T])})}}let u=s.length-1;s.forEach((f,_)=>{if(f.fixed)return;let g=-1e9;for(let y=0;y<f.d.length;y++){if(f.dup[y]||f.cum[y]-g<10)continue;let S=!1;for(let M=0;M<f.d.length;M++)if(f.dup[M]&&Math.abs(f.cum[M]-f.cum[y])<70){S=!0;break}if(S)continue;let w=f.d[y],[T,C]=H.nearestIdx(w[0],w[1],1);T<0||C>H.W[T]/2+f.hw+.5||(g=f.cum[y],c.push({la:_,lb:u,sa:f.cum[y],sb:T*H.step,side:!0}))}});let d=(f,_)=>{let g=0;for(;g<f.cum.length-2&&f.cum[g+1]<_;)g++;let y=Mt((_-f.cum[g])/(f.cum[g+1]-f.cum[g]||1),0,1);return Xe(f.d[g][2],f.d[g+1][2],y)},p=(f,_,g,y)=>{if(!(y&&g>52))for(let S=0;S<f.d.length;S++){if(f.dup[S])continue;let w=g+(y?-1:1)*Math.abs(f.cum[S]-_)*t;f.d[S][2]=y?Math.max(f.d[S][2],w):Math.min(f.d[S][2],w)}},x=0,v=[];s.forEach((f,_)=>{if(!f.fixed)for(let g of[0,f.d.length-1])s.forEach((y,S)=>{if(!(S<=_||y.fixed))for(let w of[0,y.d.length-1])Math.hypot(f.d[g][0]-y.d[w][0],f.d[g][1]-y.d[w][1])<3&&!f.dup[g]&&!y.dup[w]&&f.it.layer&&y.it.layer&&v.push([f,g,y,w])})});for(let f=0;f<48;f++){f===24&&(t=.1,e=6.2);let _=!1;for(let g of c){let y=s[g.la],S=s[g.lb],w=d(y,g.sa),T=d(S,g.sb);if(Math.abs(w-T)>=e-.05||w<1&&T<1||!y.fixed&&!S.fixed&&!y.it.layer&&!S.it.layer)continue;if(g.aTop==null&&(y.fixed||S.fixed)){let W=c.find(Z=>Z!==g&&Z.aTop!=null&&Z.la===g.la&&Z.lb===g.lb&&Math.abs(Z.sa-g.sa)<150&&Math.abs(Z.sb-g.sb)<150);W&&(g.aTop=W.aTop)}g.aTop==null&&(g.aTop=y.fixed?w>=T:S.fixed?!(T>=w):y.it.layer!==S.it.layer?y.it.layer>S.it.layer:w>=T);let[C,M,b,L,G,U]=g.aTop?[y,g.sa,w,S,g.sb,T]:[S,g.sb,T,y,g.sa,w];b-U>=e-.05||(C.fixed?b-e>.3||L.it.kind==="T"?p(L,G,Math.max(b-e,.06),!1):(p(L,G,b+e,!0),g.aTop=!g.aTop):p(C,M,U+e,!0),_=!0,x++)}for(let[g,y,S,w]of v){let T=g.d[y][2],C=S.d[w][2];Math.abs(T-C)<.2||(T<C?p(g,g.cum[y],C,!0):p(S,S.cum[w],T,!0),_=!0)}if(s.forEach(r),!_)break}let m=c.filter(f=>{let _=s[f.la],g=s[f.lb],y=d(_,f.sa),S=d(g,f.sb);return Math.abs(y-S)<e-.3&&!(y<1&&S<1)&&!(!_.fixed&&!g.fixed&&!_.it.layer&&!g.it.layer)});for(let f of m){let _=s[f.la],g=s[f.lb];if(!(!g.fixed||Math.abs(d(_,f.sa)-d(g,f.sb))>4.5))for(let y=0;y<_.d.length;y++)Math.abs(_.cum[y]-f.sa)<14&&(_.dup[y]=1)}console.log("\u5927\u9ED2JCT crossings: "+c.length+", adjusted "+x+", left "+m.length+" "+m.slice(0,8).map(f=>{let _=s[f.la],g=_.d.findIndex((S,w)=>_.cum[w]>=f.sa),y=_.d[Math.max(0,g)];return y[0].toFixed(0)+","+y[1].toFixed(0)+" y"+d(_,f.sa).toFixed(1)+"/"+d(s[f.lb],f.sb).toFixed(1)+(s[f.lb].fixed?"T":"")}).join(" | "));for(let f of s)if(!f.fixed){for(let _=0;_<2;_++){for(let g=1;g<f.d.length;g++)f.dup[g]||(f.d[g][2]=Math.max(f.d[g][2],f.d[g-1][2]-.08*(f.cum[g]-f.cum[g-1])));for(let g=f.d.length-2;g>=0;g--)f.dup[g]||(f.d[g][2]=Math.max(f.d[g][2],f.d[g+1][2]-.08*(f.cum[g+1]-f.cum[g])))}r(f)}return s.filter(f=>!f.fixed)}function av(i){let e=He.mats;He.glowMats=He.glowMats||[];let t=new Re(1,1,1).translate(0,.5,0),n=vf({roughness:.8});He.mats.city_b=n;let s=[],r=wt.items.filter(R=>R.kind==="R"||R.kind==="T"),o=(R,k,F)=>{let[B,he]=H.nearestIdx(R,k,1);return B>=0&&he<H.W[B]/2+1.2&&Math.abs(H.P[B*3+1]-F)<3.5},a=(R,k,F,B)=>{let[he,Se]=H.nearestIdx(R,k,1);return he>=0&&Se<4.5&&Math.abs(H.P[he*3+1]-F)<6&&B<=H.W[he]/2+1.2},l=[];for(let R of wt.items)if(R.kind==="R"||R.kind==="T"||R.kind==="S")for(let k of[R.pts[0],R.pts[R.pts.length-1]])l.push({p:k,y:yf[Math.min(5,R.layer)],it:R});let c=(R,k)=>{let[F,B]=H.nearestIdx(R,k,1);return F>=0&&B<9?H.P[F*3+1]:null},h=(R,k,F,B)=>R.ref==="B"&&k<-150?Xe(B,56,Yn(0,260,Math.hypot(k+150,F-30))):R.ref==="357"&&k<-60?Xe(B,46,Yn(0,320,Math.hypot(k+60,F+90))):R.ref==="B"&&k>700?Xe(B,42,Yn(0,400,k-700)):B,u=R=>{let k=yf[Math.min(5,R.layer)],F=R.pts.length,B=ge=>{let O=c(ge[0],ge[1]);if(O!=null)return O;let J=null;for(let ee of l)ee.it!==R&&Math.hypot(ee.p[0]-ge[0],ee.p[1]-ge[1])<10&&(J==null||Math.abs(ee.y-k)>Math.abs(J-k))&&(J=ee.y);return J??k},he=B(R.pts[0]),Se=B(R.pts[F-1]),te=0,fe=[0];for(let ge=1;ge<F;ge++)te+=Math.hypot(R.pts[ge][0]-R.pts[ge-1][0],R.pts[ge][1]-R.pts[ge-1][1]),fe.push(te);return R.pts.map((ge,O)=>{let J=fe[O]/(te||1),ee=J<.35?Xe(he,k,Yn(0,.35,J)):J>.65?Xe(k,Se,Yn(.65,1,J)):k;return h(R,ge[0],ge[1],ee)})},d=(R,k)=>{let F=[];for(let he=0;he<R.length-1;he++){let Se=Math.hypot(R[he+1][0]-R[he][0],R[he+1][1]-R[he][1]),te=Math.max(1,Math.round(Se/8));for(let fe=0;fe<te;fe++){let ge=fe/te;F.push([Xe(R[he][0],R[he+1][0],ge),Xe(R[he][1],R[he+1][1],ge),Xe(k[he],k[he+1],ge)])}}let B=R.length-1;return F.push([R[B][0],R[B][1],k[B]]),F},p=new Tt,x=new Tt,v=new Tt,m=new Tt,f=[],_=[],g=new Tt,y=(R,k,F,B,he)=>{let Se=R.vc;for(let te of[k,F,B,he])R.p.push(te[0],te[1],te[2]),R.uv.push(0,0);R.vc+=4,R.ix.push(Se,Se+1,Se+2,Se,Se+2,Se+3)},S=R=>R.kind==="T"?(Math.max(2,R.lanes)*3.2+1)/2:(Math.max(1,R.lanes||1)*3.5+2.2)/2,w=ov(r.map(R=>({it:R,hw:S(R),d:d(R.pts,u(R))})));for(let{it:R,d:k,dup:F}of w){let B=S(R),he=-1e9,Se=0,te=-1e9;for(let fe=0;fe<k.length-1;fe++){let[ge,O,J]=k[fe],[ee,ue,ye]=k[fe+1],j=ee-ge,ce=ue-O,N=Math.hypot(j,ce)||1;if(j/=N,ce/=N,F[fe]===1&&F[fe+1]===1||!F[fe]&&!F[fe+1]&&(a(ge,O,J,B)||a(ee,ue,ye,B)))continue;let q=-ce,K=j,le=($,A,E,z,ie)=>[$+q*z,E+ie,A+K*z],I=Math.max(J,.06),Y=Math.max(ye,.06);if(R.kind==="T"&&!R.layer){y(g,le(ge,O,I,B,0),le(ee,ue,Y,B,0),le(ee,ue,Y,-B,0),le(ge,O,I,-B,0));continue}y(p,le(ge,O,I,B,0),le(ee,ue,Y,B,0),le(ee,ue,Y,-B,0),le(ge,O,I,-B,0));for(let $ of[-1,1])o(ge+q*$*B,O+K*$*B,I)||o(ee+q*$*B,ue+K*$*B,Y)||(y(x,le(ge,O,I,$*B,0),le(ee,ue,Y,$*B,0),le(ee,ue,Y,$*B,1.05),le(ge,O,I,$*B,1.05)),y(x,le(ge,O,I,$*(B+.5),1.05),le(ee,ue,Y,$*(B+.5),1.05),le(ee,ue,Y,$*(B+.5),-1.9),le(ge,O,I,$*(B+.5),-1.9)),y(x,le(ge,O,I,$*B,1.05),le(ee,ue,Y,$*B,1.05),le(ee,ue,Y,$*(B+.5),1.05),le(ge,O,I,$*(B+.5),1.05)));(J>3||ye>3)&&y(v,le(ge,O,I,-B-.5,-1.9),le(ee,ue,Y,-B-.5,-1.9),le(ee,ue,Y,B+.5,-1.9),le(ge,O,I,B+.5,-1.9));for(let $ of[-1,1]){let A=$*(B-.6);y(m,le(ge,O,I,A+.08,.03),le(ee,ue,Y,A+.08,.03),le(ee,ue,Y,A-.08,.03),le(ge,O,I,A-.08,.03))}Se+=N,J>4&&Se-he>34&&(he=Se,f.push({p:ve(ge,-1,O),s:ve(2.2,J-1.9+1,2.2),ry:Math.atan2(j,ce)})),J>2&&Se-te>60&&(te=Se,_.push({p:ve(ge+q*(B-.3),J+9,O+K*(B-.3)),c:_f[0].clone()}))}}let T=(R,k,F=!0)=>{let B=R.build();if(B){B.computeVertexNormals();let he=new Ve(B,k);he.castShadow=F,he.receiveShadow=!0,i.add(he)}};T(p,e.road,!1),T(g,e.road,!1),T(x,e.concrete),T(v,e.deck),T(m,e.line,!1),i.add(ht(t,e.concrete,f));let C=ht(new Re(.9,.2,.6),e.lampHead,_,!1,!1);C&&i.add(C);let M=[];for(let R of wt.of("B")){if(Zn(wt.rest,R.pts[0][0],R.pts[0][1]))continue;let k=R.pts,F=0,B=0;for(let j=0;j<k.length;j++){let ce=k[j],N=k[(j+1)%k.length],q=Math.hypot(N[0]-ce[0],N[1]-ce[1]);q>F&&(F=q,B=Math.atan2(N[0]-ce[0],N[1]-ce[1]))}let he=Math.cos(B),Se=Math.sin(B),te=1e9,fe=-1e9,ge=1e9,O=-1e9;for(let[j,ce]of k){let N=j*Se+ce*he,q=j*he-ce*Se;te=Math.min(te,N),fe=Math.max(fe,N),ge=Math.min(ge,q),O=Math.max(O,q)}let J=(te+fe)/2,ee=(ge+O)/2,ue=J*Se+ee*he,ye=J*he-ee*Se;M.push({p:ve(ue,0,ye),s:ve(O-ge,R.height||Ne(10,16),fe-te),ry:B,c:new Ce([14276303,12174284,13157042,10135216,15000284][Math.floor(st()*5)])})}let b=[];for(let R of wt.items)if(R.kind==="R"||R.kind==="T"||R.kind==="S")for(let k=0;k<R.pts.length-1;k++)b.push([R.pts[k],R.pts[k+1]]);let L=(R,k,F)=>{for(let[B,he]of b){let Se=he[0]-B[0],te=he[1]-B[1],fe=Se*Se+te*te||1,ge=Mt(((R-B[0])*Se+(k-B[1])*te)/fe,0,1);if(Math.hypot(R-B[0]-Se*ge,k-B[1]-te*ge)<F)return!0}return!1},G=(R,k,F)=>Zn(wt.island,R,k)&&!L(R,k,F+10)&&!Zn(wt.rest,R,k)&&Math.hypot(R-40,k+100)>330&&!M.some(B=>Math.hypot(B.p.x-R,B.p.z-k)<F+Math.max(B.s.x,B.s.z)*.6);for(let R=0;R<900&&M.length<110;R++){let k=Ne(-850,1300),F=Ne(-1100,1300),B=Ne(40,110),he=Ne(30,70);G(k,F,Math.max(B,he)*.6)&&M.push({p:ve(k,0,F),s:ve(B,st()<.25?Ne(18,32):Ne(9,16),he),ry:st()<.5?.78:-.78,c:new Ce([14276303,12174284,13157042,10135216,15000284][Math.floor(st()*5)])})}i.add(ht(t,n,M));let U=[],W=[11745838,2907535,4029002,13673018,9080724,15066592,7027578,12999722];for(let R=0;R<400&&U.length<2600;R++){let k=Ne(-800,1250),F=Ne(-1050,1250);if(!G(k,F,45))continue;let B=st()<.5?.78:-.78,he=Math.cos(B),Se=Math.sin(B);for(let te=0;te<8;te++)for(let fe=0;fe<5;fe++){let ge=1+Math.floor(st()*4),O=te*6.6-23,J=fe*3-6;for(let ee=0;ee<ge;ee++)U.push({p:ve(k+O*he+J*Se,ee*2.6,F-O*Se+J*he),ry:B,s:ve(6.06,2.55,2.44),c:new Ce(W[Math.floor(st()*W.length)]).multiplyScalar(Ne(.75,1.05))})}}i.add(ht(t,new De({roughness:.7,metalness:.2}),U));let Z=(R,k,F)=>{let B=R.pts,he=[(B[0][0]+B[1][0])/2,(B[0][1]+B[1][1])/2],Se=[(B[2][0]+B[3][0])/2,(B[2][1]+B[3][1])/2],te=Math.hypot(Se[0]-he[0],Se[1]-he[1]),fe=Math.hypot(B[1][0]-B[0][0],B[1][1]-B[0][1]),ge=new xt;ge.position.set(he[0],0,he[1]),ge.rotation.y=Math.atan2(Se[0]-he[0],Se[1]-he[1]),i.add(ge),ge.updateMatrixWorld(!0);let O=new De({color:15330537,roughness:.55,metalness:.2}),J=new De({color:16777215,emissive:14674175,emissiveIntensity:0,roughness:.4});He.glowMats.push(J);let ee=(q,K,le,I,Y)=>{let $=new Ve(q,K);return $.position.set(le,I,Y),$.castShadow=!0,ge.add($),$},ue=F?183:172,ye=te/2,j=F?[ye]:[ye-230,ye+230],ce=[];if(!F)for(let q of[-1,1])ee(new Re(3,15,te),O,q*(fe/2-1.5),k-7.5,ye);ee(new Re(fe+.4,.5,te),J,0,k-(F?2:15.2),ye);for(let q of j){if(F)ee(new Re(5,ue,9).translate(0,ue/2,0),O,0,0,q);else{for(let K of[-fe/2+1,fe/2-1])ee(new Re(6,ue+3,8).translate(0,(ue+3)/2,0),O,K,-3,q);for(let K of[k-16,110,ue-8])ee(new Re(fe,6,7),O,0,K,q);ee(new Re(fe+1,1.2,8.5),J,0,ue-4.6,q)}for(let K=1;K<=12;K++)for(let le of[-1,1])for(let I of F?[0]:[-fe/2+1,fe/2-1]){let Y=ue-12-K*(F?6:4.5);ce.push(I,Y,q,I*.95,k+1,q+le*(20+K*(F?36:17)))}s.push(ge.localToWorld(ve(0,ue+1,q)))}let N=new Pt;N.setAttribute("position",new at(ce,3)),ge.add(new qs(N,new ms({color:14673646,transparent:!0,opacity:.85})));for(let q=30;q<te;q+=70)if(Math.abs(q-ye)>(F?160:300)){let K=k-(F?2:15);ee(new Re(12,K,9).translate(0,-K/2,0),e.concrete,0,K,q)}};for(let R of wt.of("BR"))Z(R,R.name.includes("\u30D9\u30A4")?56:42,!R.name.includes("\u30D9\u30A4"));let X=[];for(let R=0;R<70;R++){let k=Ne(-6800,-3600),F=Ne(2300,4600),B=Ne(30,60);X.push({p:ve(k,0,F),s:ve(B,Ne(30,140)*(st()<.15?1.6:1),B*Ne(.7,1.2)),c:new Ce(11975876).multiplyScalar(Ne(.7,1.1))})}let se=ve(-4600,0,3300);X.push({p:se.clone(),s:ve(64,296,64),c:new Ce(13225168)}),s.push(ve(se.x,297,se.z));for(let[R,k,F]of[[-4380,3150,180],[-4300,3060,152],[-4200,2980,140]])X.push({p:ve(R,0,k),s:ve(48,F,48),c:new Ce(11450048)}),s.push(ve(R,F+1,k));i.add(ht(t,n,X));{let R=new xt;R.position.set(-4150,60,3500),R.rotation.y=.7,i.add(R);let k=new Ve(new qo(52,1.4,8,96),new De({color:16777215,emissive:10473727,emissiveIntensity:0,roughness:.5}));He.glowMats.push(k.material),R.add(k);let F=[];for(let he=0;he<30;he++){let Se=he/30*Math.PI*2;F.push(0,0,0,Math.cos(Se)*52,Math.sin(Se)*52,0)}let B=new Pt;B.setAttribute("position",new at(F,3)),R.add(new qs(B,new ms({color:13621472}))),R.add(new Ve(new Re(3,64,3).translate(0,-30,0),e.steel))}He.blink=ht(new xs(.8,6,4),He.mats.aviation,s.map(R=>({p:R})),!1,!1),He.blink&&i.add(He.blink)}function lv(i){let e=H.LOT;if(!e)return;let t=He.mats,n=e.y;He.glowMats=He.glowMats||[],He.parked=He.parked||[],He.signMats=He.signMats||[];let s=wt.lot[0],r=wt.lot[1],o=Math.hypot(r[0]-s[0],r[1]-s[1]),a=[(r[0]-s[0])/o,(r[1]-s[1])/o],l=[-a[1],a[0]];(e.c[0]-s[0])*l[0]+(e.c[1]-s[1])*l[1]<0&&(l=[a[1],-a[0]]);let c=(I,Y)=>[s[0]+a[0]*I+l[0]*Y,s[1]+a[1]*I+l[1]*Y],h=(I,Y)=>[(I-s[0])*a[0]+(Y-s[1])*a[1],(I-s[0])*l[0]+(Y-s[1])*l[1]],u=(I,Y,$=0)=>{let[A,E]=c(I,Y);return ve(A,n+$,E)},d=Math.atan2(a[0],a[1]),p=Math.atan2(l[0],l[1]);i.add(Ql(wt.rest,n-.02,new De({map:h0(),roughness:.9}),4)),i.add(Ql(wt.lot,n+.004,new De({map:mt.asphalt,roughness:.92,color:10132122,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),6));let x=new Tt,v=new Tt,m=(I,Y,$,A,E,z,ie=.025)=>{let ne=u(Y,$,ie),ae=u(A,E,ie),Te=ae.x-ne.x,xe=ae.z-ne.z,_e=Math.hypot(Te,xe)||1;Te/=_e,xe/=_e;let Fe=-xe*z/2,Me=Te*z/2,Ie=I.vc;I.p.push(ne.x+Fe,ne.y,ne.z+Me,ae.x+Fe,ae.y,ae.z+Me,ae.x-Fe,ae.y,ae.z-Me,ne.x-Fe,ne.y,ne.z-Me),I.uv.push(0,0,1,0,1,1,0,1),I.vc+=4,I.ix.push(Ie,Ie+1,Ie+2,Ie,Ie+2,Ie+3)},f={},_=[],g=[],y=[],S=[],w=[],T=[],C=[],M=[],b=[],L=["sedan","kei","van","taxi","sedan","sedan","kei"],G=(I,Y,$)=>{(f[I]=f[I]||[]).push({p:Y,ry:$,c:new Ce(ro[Math.floor(st()*ro.length)])});let A=fi[I];ia(Y,$,A.L,A.Wd,!0)},U=wt.of("A").map(I=>{let[Y]=h(...I.pts[0]),[$]=h(...I.pts[I.pts.length-1]);return{u:(Y+$)/2}}).sort((I,Y)=>I.u-Y.u),W=wt.find("S",16,-79),Z=(h(...W.pts[0])[0]+h(...W.pts[1])[0])/2,X=10,se=88,R=2.5,k=5,F=0,B=0,he=(I,Y,$)=>{let A=Math.sign(Y-I),E=Math.abs(Y-I);F++;for(let z=X;z<=se+.01;z+=R)m(x,I,z,Y,z,.12);m(x,I,X,I,se,.12);for(let z=X;z+R<=se+.01;z+=R){let ie=z+R/2,ne=$&&ie<X+5*R;if(B++,ne&&m(v,I+A*.3,ie,Y-A*.3,ie,2.1,.018),_.push({p:u(I+A*.8,ie,.07),ry:p}),st()<(ne?.2:.6)){let ae=L[Math.floor(st()*L.length)],Te=fi[ae],xe=I+A*(Math.min(E,Te.L+.6)/2+.3);G(ae,u(xe,ie),(A>0?d+Math.PI:d)+(st()<.85?0:Math.PI)+Ne(-.03,.03))}}},Se=4,te=[];U.forEach((I,Y)=>{let $=I.u-3.25-Se;if($>=9.5){let A=Math.min(k,$/2);he(I.u-3.25-A*2,I.u-3.25-A,!1),he(I.u-3.25-A,I.u-3.25,Y===U.length-1),te.push(I.u-3.25-A)}else $>=4.5&&he(Se,I.u-3.25,!1);Se=I.u+3.25}),Z-3.5-Se>=4.5&&he(Se+Math.min(k,Z-3.5-Se),Se,!1);let fe=0;{let I=Math.PI/3,Y=15,$=4/Math.sin(I),A=h(...wt.lot[2])[0];for(let z of[-1,1]){let ie=Z+z*3.5,ne=z<0?ie-Se-.5:A-ie-2,ae=Math.min(Y*Math.sin(I),ne),Te=ae/Math.tan(I);if(!(ae<8)){for(let xe=X;xe+Te+$<se;xe+=$)if(m(x,ie,xe,ie+z*ae,xe+Te,.15),fe++,st()<.55){let _e=fi.truck,Fe=ie+z*ae/2,Me=xe+$/2+Te/2,Ie=u(Fe,Me),Ke=u(Fe+z*ae*.2,Me+Te*.2),We=Math.atan2(Ke.x-Ie.x,Ke.z-Ie.z);(f.truck=f.truck||[]).push({p:Ie,ry:We,c:new Ce([15921904,2965340,10133155,3885626,8006178][Math.floor(st()*5)])}),ia(Ie,We,_e.L,_e.Wd,!0)}}}let E=new Ve(new St(3,7).rotateX(-Math.PI/2).rotateY(Math.PI),new De({map:na("\u5927\u578B"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));E.position.copy(u(Z,X+4,.03)),E.rotation.y=p,E.renderOrder=1,i.add(E)}console.log("\u5927\u9ED2PA layout:",F,"rows,",B,"stalls,",fe,"\u5927\u578B bays");let ge=new De({color:14078406,roughness:.85,map:mt.concrete}),O=new De({color:5791331,roughness:.6,metalness:.4}),J=I=>{let Y=new De({map:iv(I),roughness:.25,metalness:.15,emissive:16769725,emissiveIntensity:0});return Y.emissiveMap=Y.map,He.glowMats.push(Y),Y},ee=(I,Y,$)=>{let A=new De({map:I,roughness:.5,emissive:16777215,emissiveIntensity:0,side:$t});return A.emissiveMap=I,He.signMats.push(A),new Ve(new St(Y,$),A)},ue=e.c,ye=wt.find("B",7,-108),j=(I,Y,$,A)=>{let E=new Vi(I.pts.map(([xe,_e])=>new Ee(xe,-_e))),z=new Hr(E,{depth:Y,bevelEnabled:!1});z.rotateX(-Math.PI/2),z.translate(0,n-.02,0);let ie=new Ve(z,[O,ge]);ie.castShadow=ie.receiveShadow=!0,i.add(ie);let ne=null,ae=I.pts.length,Te=I.pts.reduce((xe,_e)=>[xe[0]+_e[0]/ae,xe[1]+_e[1]/ae],[0,0]);for(let xe=0;xe<ae;xe++){let _e=I.pts[xe],Fe=I.pts[(xe+1)%ae],Me=Math.hypot(Fe[0]-_e[0],Fe[1]-_e[1]);if(Me<4)continue;let Ie=(_e[0]+Fe[0])/2,Ke=(_e[1]+Fe[1])/2,We=-(Fe[1]-_e[1])/Me,Le=(Fe[0]-_e[0])/Me;if((Ie-Te[0])*We+(Ke-Te[1])*Le<0&&(We=-We,Le=-Le),(ue[0]-Ie)*We+(ue[1]-Ke)*Le<0)continue;let Ze=new Ve(new St(Me-.6,Y-1.2),J($));Ze.position.set(Ie+We*.06,n+(Y-1.2)/2+.1,Ke+Le*.06),Ze.rotation.y=Math.atan2(We,Le),i.add(Ze),(!ne||Me>ne.l)&&(ne={l:Me,mx:Ie,mz:Ke,nx:We,nz:Le})}if(ne&&A){let xe=Math.min(ne.l*.8,18),_e=ee(A,xe,xe*.3);_e.position.set(ne.mx+ne.nx*.3,n+Y+xe*.15+.6,ne.mz+ne.nz*.3),_e.rotation.y=Math.atan2(ne.nx,ne.nz),i.add(_e)}if(ne&&$==="main"){let xe=Math.atan2(ne.nx,ne.nz),_e=new Ve(new Re(ne.l,.4,5),O);_e.position.set(ne.mx+ne.nx*2.6,n+4.4,ne.mz+ne.nz*2.6),_e.rotation.y=xe,_e.castShadow=!0,i.add(_e);for(let Fe=0;Fe<8;Fe++){let Me=(Fe+.5)/8-.5,Ie=new Ve(new Re(.6,.05,.6),He.paLights);Ie.position.set(ne.mx+ne.nz*ne.l*Me+ne.nx*2.6,n+4.17,ne.mz-ne.nx*ne.l*Me+ne.nz*2.6),i.add(Ie)}for(let Fe=0;Fe<5;Fe++){let Me=(Fe/4-.5)*.95,Ie=new Ve(new Kt(.2,.2,4.3,8),O);Ie.position.set(ne.mx+ne.nz*ne.l*Me+ne.nx*4.8,n+2.2,ne.mz-ne.nx*ne.l*Me+ne.nz*4.8),i.add(Ie),Qs(Ie.position.x,Ie.position.z,.3,!1,n)}}};j(ye,9.6,"main",df(["\u5927\u9ED2PA","DAIKOKU PARKING AREA"],1024,320)),j(wt.find("B",-36,-77),4.6,"store",sv()),j(wt.find("B",-94,-6),4.2,"wc",df(["\u30C8\u30A4\u30EC"],512,160,"#33414d")),j(wt.find("B",-82,-23),4.2,"wc",df(["\u4F11\u61A9\u6240"],512,160,"#0f6b3c"));{let I=ye.pts.reduce(($,A)=>[$[0]+A[0]/ye.pts.length,$[1]+A[1]/ye.pts.length],[0,0]),[Y]=h(...I);for(let $=0;$<6;$++){let A=u(Y-34+$*2.6,-2.2,-.02),E=new xt;E.position.copy(A),E.rotation.y=p,i.add(E);let z=new Ve(new Re(.8,1.7,.5).translate(0,.85,0),new De({color:15790832,roughness:.4}));z.castShadow=!0,E.add(z);let ie=new Ve(new St(.5,.35),new De({color:1927994,emissive:3133546,emissiveIntensity:.9}));ie.position.set(0,1.3,.26),E.add(ie),Qs(A.x,A.z,.55,!1,n)}for(let $=0;$<6;$++)b.push({p:u(Y-14+$*1.2,-4.5,1.08),ry:p,c:new Ce().setHSL([0,.58,.33,.12,.6,0][$],.7,[.5,.45,.5,.55,.5,.9][$])})}{let I=wt.find("S",104,-35).pts[0],Y=new xt;Y.position.set(I[0]-10,n,I[1]+2),Y.rotation.y=d,i.add(Y);let $=new Ve(new Re(.6,9,2.2).translate(0,4.5,0),new De({color:1010492,roughness:.6}));$.castShadow=!0,Y.add($);let A=ee(c0("\u5927\u9ED2PA"),2,6);A.position.set(-.31,5.4,0),A.rotation.y=-Math.PI/2,Y.add(A)}let ce=wt.rest;for(let I=0;I<ce.length;I++){let Y=ce[I],$=ce[(I+1)%ce.length],A=Math.hypot($[0]-Y[0],$[1]-Y[1]);for(let E=4;E<A-4;E+=9){let z=Xe(Y[0],$[0],E/A)+(ue[0]-Y[0])*.03,ie=Xe(Y[1],$[1],E/A)+(ue[1]-Y[1])*.03;if(Zn(e.poly2,z,ie)||wt.of("B").some(Te=>Zn(Te.pts,z,ie))||H.roadClear(z,ie,1)<1.5)continue;let ne=ve(z,n-.02,ie),ae=Ne(4.5,7);w.push({p:ne,s:ve(1,ae/5,1)}),T.push({p:ne.clone().add(ve(0,ae*.92,0)),s:ve(1,.85,1).multiplyScalar(Ne(1.5,2.2)),c:new Ce().setHSL(.28+st()*.05,.36,.13+st()*.06)}),Qs(z,ie,.3,!1,n)}}for(let I=0;I<10;I++){let Y=u(20+I*12,-5);Zn(wt.rest,Y.x,Y.z)&&!wt.of("B").some($=>Zn($.pts,Y.x,Y.z))&&C.push({p:ve(Y.x,n-.02,Y.z),ry:d})}for(let I of te)for(let Y=X+13.75;Y<se;Y+=30){let $=u(I,Y,0);g.push({p:$}),Qs($.x,$.z,.35,!1,n);for(let[A,E]of[[-.8,0],[.8,0],[0,-.8],[0,.8]])y.push({p:u(I+A,Y+E,19.8),ry:d,c:new Ce(3.6,3.4,3)});S.push({p:u(I,Y,.04),rx:-Math.PI/2,s:ve(30,30,1),c:new Ce(.2,.19,.17)}),He.lamps.push({s:0,p:u(I,Y,19.8),col:new Ce(16773340),z:1})}{let I=["gtr","sil","chs","mr","gtr","sil"],Y=U[U.length-1];I.forEach(($,A)=>{try{let E=Nf($,Math.floor(st()*4),{noLights:!0});E.root.position.copy(u(Y.u+3.25+2.6,X+20+A*5)),E.root.rotation.y=d+Math.PI,E.root.visible=Pe.traffic,i.add(E.root),He.parked.push(E.root),ia(E.root.position,E.root.rotation.y,E.C.look.L,E.C.look.W,!0)}catch(E){console.warn("show car",E)}})}let N=(I,Y)=>{let $=I.build();if($){let A=new Ve($,Y);A.receiveShadow=!0,i.add(A)}};N(x,t.line),N(v,new De({color:3110088,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let I in f){let Y=ht(fi[I].geo,new De({vertexColors:!0,roughness:.4,metalness:.25}),f[I]);Y&&(Y.visible=Pe.traffic,He.parked.push(Y),i.add(Y))}let q=I=>I&&i.add(I);q(ht(new Re(.22,.13,1.7),new De({color:13223355,roughness:.9}),_,!1,!0)),q(ht(new Kt(.16,.3,20,10).translate(0,10,0),t.steel,g)),q(ht(new Re(.9,.25,.9),t.lampHead,y,!1,!1));let K=ht(new St(1,1),t.pool,S,!1,!1);K&&(K.renderOrder=2,i.add(K)),q(ht(new Kt(.14,.2,5,6).translate(0,2.5,0),new De({color:4864556,roughness:.95}),w)),q(ht(new Xo(1.5,1),new De({roughness:.95,flatShading:!0}),T)),q(ht(new Re(.5,.45,1.8).translate(0,.22,0),new De({color:8018490,roughness:.8}),C)),q(ht(new Kt(.09,.09,.85,8).translate(0,.42,0),new De({color:3817284,roughness:.5,metalness:.4}),M,!0,!1));let le=ht(new Re(.95,1.9,.75),new De({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),b,!0,!0);le&&(i.add(le),He.vend=le)}var pi=[{id:"ae",name:"80s FR \u30CF\u30C3\u30C1",sub:"1.6L NA \u30C4\u30A4\u30F3\u30AB\u30E0\u30FBFR\u3000\u8EFD\u3055\u3067\u632F\u308A\u56DE\u3059",price:0,look:{kind:"car",L:4.2,W:1.63,wb:2.4,zc:0,wr:.295,ww:.185,trF:1.355,trR:1.345,sill:.3,arch:.37,top:[[-1,.62],[-.985,.86],[-.93,.95],[-.62,.925],[.38,.87],[.62,.82],[.9,.72],[.975,.68],[1,.56]],hw:[[-1,.86],[-.94,.965],[-.7,1],[.6,1],[.88,.97],[.97,.9],[1,.84]],gh:{z0:.385,z1:0,z2:-.42,z3:-.93,roof:1.335,inset:.07,tumble:.78},lamps:"popup",tail:"band",wing:"hatch",bump:"black",grille:"slot",model:"ae86.txt",interior:!0,paints:[{n:"\u767D\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:15856108,bot:1184532,split:.64},{n:"\u8D64\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:11736092,bot:1184532,split:.64},{n:"\u30B7\u30EB\u30D0\u30FC",top:12567495,bot:2763566,split:.64,met:1},{n:"\u30D6\u30E9\u30C3\u30AF",top:855568,bot:855568}]},spec:{m:1e3,h:.5,wd:.53,drive:[0,1],cyl:4,gears:[-3.484,0,3.587,2.022,1.384,1,.861],fd:4.3,idle:850,redline:7600,torque:[[0,70],[1e3,108],[2e3,121],[3e3,131],[4e3,140],[4800,147],[5800,149],[6600,140],[7200,128],[7800,110],[8500,80]],mu:1.02,CdA:.68,brake:3900,Ie:.16}},{id:"kei",name:"\u8EFD\u30C8\u30FC\u30EB\u30EF\u30B4\u30F3",sub:"660cc\u30FBFF\u3000\u8857\u4E57\u308A\u4EE3\u8868\u3001\u9996\u90FD\u9AD8\u3067\u306F\u306E\u3093\u3073\u308A",price:3e3,look:{kind:"car",L:3.395,W:1.475,wb:2.46,zc:.03,wr:.28,ww:.155,trF:1.3,trR:1.29,sill:.3,arch:.35,top:[[-1,.6],[-.99,.98],[-.96,1.02],[.5,1],[.62,.96],[.86,.86],[.97,.78],[1,.62]],hw:[[-1,.92],[-.96,.99],[.6,1],[.9,.97],[1,.9]],gh:{z0:.6,z1:.36,z2:-.9,z3:-.975,roof:1.75,inset:.05,tumble:.88},lamps:"slim",tail:"vertical",wing:"none",bump:"body",grille:"smile",paints:[{n:"\u30D1\u30FC\u30EB\u30DB\u30EF\u30A4\u30C8",top:16053230,bot:16053230},{n:"\u30DF\u30F3\u30C8",top:10475204,bot:10475204},{n:"\u30CD\u30A4\u30D3\u30FC",top:1911364,bot:1911364}]},spec:{m:900,h:.62,wd:.6,drive:[1,0],cyl:3,gears:[-3,0,3.2,1.9,1.3,.95],fd:4.6,idle:800,redline:7200,torque:[[0,40],[1500,55],[3500,64],[5e3,62],[6500,55],[7500,45]],mu:.95,CdA:.85,brake:3200,Ie:.08}},{id:"sil",name:"90s FR \u30BF\u30FC\u30DC\u30AF\u30FC\u30DA",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30C9\u30EA\u30D5\u30C8\u306E\u5B9A\u756A",price:5e4,look:{kind:"car",L:4.52,W:1.73,wb:2.525,zc:.02,wr:.315,ww:.215,trF:1.48,trR:1.47,sill:.3,arch:.39,top:[[-1,.62],[-.985,.82],[-.93,.92],[-.56,.935],[.33,.84],[.62,.78],[.9,.68],[.98,.62],[1,.52]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.29,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"duck",bump:"body",grille:"slot",paints:[{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15658730,bot:15658730},{n:"\u30C0\u30FC\u30AF\u30D1\u30FC\u30D7\u30EB",top:3811922,bot:3811922,met:1},{n:"\u30EC\u30C3\u30C9",top:11538968,bot:11538968}]},spec:{m:1280,h:.5,wd:.55,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.08,idle:850,redline:7200,torque:[[0,90],[1500,160],[2500,230],[3500,268],[4800,275],[5800,268],[6400,262],[7200,220],[7800,170]],mu:1.04,CdA:.7,brake:4800,Ie:.2}},{id:"s13",name:"90s FR \u30AF\u30FC\u30DA\uFF08DLUX\u30A8\u30A2\u30ED\uFF09",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30EF\u30A4\u30C9\u30DC\u30C7\u30A3\u306E\u30C9\u30EA\u8ECA",price:4e4,credit:'3D\u30E2\u30C7\u30EB: <a href="https://sketchfab.com/3d-models/1992-nissan-silvia-s13-6fa8f1948f954e3b980b5e96f203815a" target="_blank" rel="noopener">\u201C1992 Nissan Silvia S13\u201D</a> by bagged_ls\uFF08DLUX\u4ED5\u69D8\u3078\u306E\u6539\u9020: yan555fctry\uFF09\u3001<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>\u3002\u30B2\u30FC\u30E0\u7528\u306B\u30DB\u30A4\u30FC\u30EB\u3092\u5916\u3057\u3066\u8EFD\u91CF\u5316',look:{kind:"car",L:4.48,W:1.8,wb:2.48,zc:0,wr:.325,ww:.245,trF:1.6,trR:1.6,sill:.25,arch:.38,top:[[-1,.6],[-.985,.8],[-.93,.9],[-.56,.9],[.33,.82],[.62,.76],[.9,.66],[.98,.6],[1,.5]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.18,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"none",bump:"body",grille:"slot",model:"s13.txt",lod:"s13l.txt",mScale:1,procWheels:!0,paints:[{n:"\u30DB\u30EF\u30A4\u30C8",top:15724523,bot:15724523},{n:"\u30D6\u30E9\u30C3\u30AF",top:789775,bot:789775,met:1},{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30EF\u30A4\u30F3\u30EC\u30C3\u30C9",top:6165536,bot:6165536,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4474957,bot:4474957,met:1}]},spec:{m:1220,h:.48,wd:.54,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.11,idle:850,redline:7500,torque:[[0,90],[1500,170],[2500,250],[3500,300],[4500,310],[5500,300],[6400,285],[7200,240],[7800,180]],mu:1.06,CdA:.69,brake:4800,Ie:.19}},{id:"fd",name:"FD\u578B \u30ED\u30FC\u30BF\u30EA\u30FC\u30BF\u30FC\u30DC",sub:"13B \u30C4\u30A4\u30F3\u30ED\u30FC\u30BF\u30FC\u30FB\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u3000\u8EFD\u304F\u3066\u92ED\u3044",price:12e4,credit:'3D\u30E2\u30C7\u30EB: <a href="https://sketchfab.com/3d-models/mazda-rx-7-fd-d35ff630df614771b82e7b2f59035b1e" target="_blank" rel="noopener">\u201CMazda RX-7 FD\u201D</a> by Lexyc16\u3001<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>\u3002\u30B2\u30FC\u30E0\u7528\u306B\u30DB\u30A4\u30FC\u30EB\u3092\u5916\u3057\u3066\u8EFD\u91CF\u5316',look:{kind:"car",L:4.295,W:1.76,wb:2.44,zc:0,wr:.326,ww:.235,trF:1.47,trR:1.47,sill:.25,arch:.38,top:[[-1,.6],[-.98,.78],[-.9,.86],[-.5,.92],[.2,.84],[.55,.7],[.9,.55],[1,.45]],hw:[[-1,.88],[-.9,.98],[-.55,1],[.55,1],[.9,.95],[1,.82]],gh:{z0:.3,z1:0,z2:-.4,z3:-.75,roof:1.23,inset:.1,tumble:.72},lamps:"popup",tail:"band",wing:"duck",bump:"body",grille:"slot",model:"fd.txt",lod:"fdl.txt",mScale:1,procWheels:!0,paints:[{n:"\u30B3\u30F3\u30DA\u30C6\u30A3\u30B7\u30E7\u30F3\u30A4\u30A8\u30ED\u30FC",top:15910170,bot:15910170},{n:"\u30F4\u30A3\u30F3\u30C6\u30FC\u30B8\u30EC\u30C3\u30C9",top:10687002,bot:10687002},{n:"\u30B7\u30E3\u30B9\u30C8\u30DB\u30EF\u30A4\u30C8",top:15724522,bot:15724522},{n:"\u30D6\u30EA\u30EA\u30A2\u30F3\u30C8\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30A4\u30CE\u30BB\u30F3\u30C8\u30D6\u30EB\u30FC",top:2775695,bot:2775695,met:1}]},spec:{m:1260,h:.46,wd:.5,drive:[0,1],cyl:4,gears:[-3.28,0,3.483,2.015,1.391,1,.762],fd:4.1,idle:900,redline:8e3,torque:[[0,90],[1500,170],[2500,250],[3500,285],[5e3,294],[6e3,285],[6800,270],[7600,230],[8300,170]],mu:1.07,CdA:.62,brake:5e3,Ie:.17}},{id:"r34",name:"R34\u578B 4WD\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC\u306E\u540D\u8ECA",price:8e5,credit:'3D\u30E2\u30C7\u30EB: <a href="https://sketchfab.com/3d-models/nissan-skyline-r34-gt-r-ff8fb2251dfa4bb9979e7022c5a6666c" target="_blank" rel="noopener">\u201CNissan Skyline R34 GT-R\u201D</a> by Lexyc16\u3001<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>\u3002\u30B2\u30FC\u30E0\u7528\u306B\u30DB\u30A4\u30FC\u30EB\u3092\u5916\u3057\u3066\u8EFD\u91CF\u5316',look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:0,wr:.324,ww:.245,trF:1.5,trR:1.5,sill:.28,arch:.4,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.33,inset:.085,tumble:.77},lamps:"slim",tail:"round",wing:"gt",bump:"body",grille:"wide",model:"r34.txt",lod:"r34l.txt",mScale:1,procWheels:!0,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30EC\u30CB\u30A2\u30E0\u30B8\u30A7\u30A4\u30C9",top:11121576,bot:11121576,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109},{n:"\u30D6\u30E9\u30C3\u30AF\u30D1\u30FC\u30EB",top:789776,bot:789776,met:1},{n:"\u30A2\u30AF\u30C6\u30A3\u30D6\u30EC\u30C3\u30C9",top:11014682,bot:11014682}]},spec:{m:1560,h:.5,wd:.55,drive:[.3,.7],cyl:6,gears:[-3.38,0,3.827,2.36,1.685,1.312,1,.793],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"chs",name:"FR \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30BB\u30C0\u30F3",sub:"2.5L \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u30004\u30C9\u30A2\u3067\u6A2A\u5411\u304D",price:15e4,look:{kind:"car",L:4.76,W:1.75,wb:2.73,zc:0,wr:.32,ww:.225,trF:1.49,trR:1.48,sill:.3,arch:.4,top:[[-1,.64],[-.985,.86],[-.93,.95],[-.6,.955],[.3,.9],[.6,.84],[.9,.74],[.98,.68],[1,.58]],hw:[[-1,.9],[-.92,.985],[-.6,1],[.6,1],[.92,.98],[1,.9]],gh:{z0:.31,z1:.1,z2:-.37,z3:-.6,roof:1.39,inset:.07,tumble:.8},lamps:"slim",tail:"band",wing:"lip",bump:"body",grille:"wide",paints:[{n:"\u30B9\u30FC\u30D1\u30FC\u30DB\u30EF\u30A4\u30C8",top:15921902,bot:15921902},{n:"\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4540750,bot:4540750,met:1}]},spec:{m:1530,h:.52,wd:.53,drive:[0,1],cyl:6,gears:[-3.28,0,3.251,1.955,1.31,1,.753],fd:3.92,idle:750,redline:7e3,torque:[[0,120],[1500,230],[2500,330],[3500,370],[4e3,378],[5500,365],[6200,340],[7e3,290],[7600,220]],mu:1.05,CdA:.66,brake:5600,Ie:.22}},{id:"gtr",name:"\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC 4WD GT\u30AF\u30FC\u30DA",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u6E7E\u5CB8\u6700\u901F",price:1e6,look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:.02,wr:.335,ww:.245,trF:1.48,trR:1.49,sill:.3,arch:.42,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.36,inset:.085,tumble:.77},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30C3\u30C9\u30CA\u30A4\u30C8\u30D1\u30FC\u30D7\u30EB",top:2826820,bot:2826820,met:1},{n:"\u30B7\u30EB\u30D0\u30FC",top:12830410,bot:12830410,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109}]},spec:{m:1600,h:.5,wd:.56,drive:[.35,.65],cyl:6,gears:[-3.38,0,3.214,1.925,1.302,1,.752],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"mr",name:"V12 \u30DF\u30C3\u30C9\u30B7\u30C3\u30D7",sub:"6.5L V12\u30FBMR\u3000\u901F\u3059\u304E\u6CE8\u610F",price:3e7,look:{kind:"car",L:4.7,W:2,wb:2.7,zc:-.05,wr:.345,ww:.3,trF:1.69,trR:1.68,sill:.25,arch:.42,top:[[-1,.62],[-.985,.88],[-.9,.98],[-.5,.99],[.1,.88],[.5,.74],[.85,.6],[.97,.52],[1,.42]],hw:[[-1,.88],[-.9,.99],[-.55,1],[.3,.96],[.8,.92],[1,.8]],gh:{z0:.2,z1:-.04,z2:-.3,z3:-.78,roof:1.13,inset:.15,tumble:.72},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,eye:[-.36,1.02,-.4],paints:[{n:"\u30B8\u30A2\u30C3\u30ED",top:15906565,bot:15906565,met:1},{n:"\u30F4\u30A7\u30EB\u30C7",top:6274858,bot:6274858,met:1},{n:"\u30CD\u30ED",top:723724,bot:723724,met:1},{n:"\u30A2\u30E9\u30F3\u30C1\u30E7",top:15229706,bot:15229706,met:1}]},spec:{m:1600,h:.45,wd:.43,drive:[0,1],cyl:12,gears:[-3,0,3.91,2.44,1.81,1.46,1.2,1,.84],fd:3.55,idle:900,redline:8500,torque:[[0,200],[1500,420],[3e3,560],[4500,640],[5500,690],[6500,680],[7500,640],[8300,590],[9e3,480]],mu:1.15,CdA:.62,brake:7800,Ie:.25}},{id:"busA",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u9996\u90FD\u9AD8\u3092\u8DEF\u7DDA\u30D0\u30B9\u3067",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3",top:15854290,bot:3107654,split:.95,stripes:[[1.08,1.2,3107654],[2.55,2.62,3107654]]},{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30EC\u30C3\u30C9",top:15854290,bot:10297896,split:.95,stripes:[[1.08,1.2,10297896]]}],dest:"\u56DE\u9001"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}},{id:"busB",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u884C\u5148\u306F\u300C\u9996\u90FD\u9AD8\u300D",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC",top:15987954,bot:2181786,split:.75,stripes:[[.95,1.12,14715422],[1.12,1.22,2181786]]},{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30AA\u30EC\u30F3\u30B8",top:15987954,bot:14181916,split:.75,stripes:[[.95,1.15,14181916]]}],dest:"\u9996\u90FD\u9AD8 \u7D4C\u7531"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}}],Kn=null,Mf="__mine",Ai=i=>i==="mine"&&Kn?Kn:pi.find(e=>e.id===i)||pi[0],bf=i=>i==="mine"&&Kn?Kn.base:i,If=(()=>{let i=()=>new Promise((t,n)=>{let s=indexedDB.open("shutoko_mine",1);s.onupgradeneeded=()=>s.result.createObjectStore("f"),s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)}),e=async(t,n)=>{let s=await i();return new Promise((r,o)=>{let a=s.transaction("f",t),l=a.objectStore("f"),c=n(l);a.oncomplete=()=>r(c&&c.result),a.onerror=()=>o(a.error)})};return{get:()=>e("readonly",t=>t.get("model")),put:t=>e("readwrite",n=>n.put(t,"model")),del:()=>e("readwrite",t=>t.delete("model"))}})(),oc=null;function Lf(i){let e=pi.find(l=>l.id===i.base)||pi[0],t=new xt,n=new xt;t.add(n),n.add(oc.clone(!0)),n.rotation.y=(i.rot?Math.PI/2:0)+(i.flip?Math.PI:0),t.updateMatrixWorld(!0);let s=new En().setFromObject(t,!0),r=s.getSize(new V),o=e.look.L/Math.max(1e-6,r.z);n.scale.setScalar(o),t.updateMatrixWorld(!0),s=new En().setFromObject(t,!0);let a=s.getCenter(new V);return n.position.set(-a.x,-s.min.y,-a.z),so[Mf]=t,Kn={id:"mine",base:e.id,name:"\u81EA\u5206\u306E\u30E2\u30C7\u30EB\uFF08"+(i.name||"glb")+"\uFF09",sub:e.name+" \u306E\u6027\u80FD\u3067\u8D70\u308B",price:0,look:Object.assign({},e.look,{model:Mf,mScale:1,lod:null,procWheels:!1,interior:!1,eye:Uf(e.look),paints:[{n:"\u30E2\u30C7\u30EB\u306E\u8272",top:16777215,bot:16777215}]}),spec:e.spec},{len:r.z,w:r.x,h:r.y}}async function u0(i,e){return oc=(await f0(i)).scene,Lf(e)}for(let i of pi){let e=i.spec,t=i.look;e.rw=e.rw||t.wr,e.a=t.wb*(1-e.wd),e.b=t.wb*e.wd,e.Iz=e.m*(t.L*t.L+t.W*t.W)/12*.95,e.Iwr=t.kind==="bus"?60:1.8,e.Iwf=t.kind==="bus"?40:1.2,e.eta=.86,e.roll=t.kind==="bus"?.009:.013,e.brakeBias=t.kind==="bus"?.55:.66,e.hbTorque=t.kind==="bus"?2e4:2600*e.m/1e3,e.halfL=t.L/2,e.halfW=t.W/2}function cv(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return Xe(i[t-1][1],i[t][1],n)}return i[i.length-1][1]}var $i=(i,e)=>{let t=0;for(let n of[-.03,-.015,0,.015,.03])t+=cv(i,e+n);return t/5};function eo(i,e,t=!0){let n=[],s=[],r=0;for(let l of i){let c=e(l),h=c.slice();for(let u=c.length-2;u>=1;u--)h.push([-c[u][0],c[u][1]]);r=h.length;for(let[u,d]of h)n.push(u,d,l)}let o=i.length;for(let l=0;l<o-1;l++)for(let c=0;c<r;c++){let h=l*r+c,u=l*r+(c+1)%r,d=(l+1)*r+(c+1)%r,p=(l+1)*r+c;s.push(h,d,p,h,u,d)}if(t)for(let[l,c]of[[0,!0],[o-1,!1]]){let h=0,u=0;for(let x=0;x<r;x++)h+=n[(l*r+x)*3],u+=n[(l*r+x)*3+1];let d=n.length/3;n.push(h/r,u/r,i[l]);let p=n.length/3;for(let x=0;x<r;x++)n.push(n[(l*r+x)*3],n[(l*r+x)*3+1],n[(l*r+x)*3+2]);for(let x=0;x<r;x++){let v=p+x,m=p+(x+1)%r;c?s.push(d,m,v):s.push(d,v,m)}}let a=new Pt;return a.setAttribute("position",new at(n,3)),a.setIndex(s),a.computeVertexNormals(),a}var to=(i,e,t,n,s,r)=>{let o=[];for(let a=0;a<=r;a++){let l=Xe(n,s,a/r);o.push([i+Math.cos(l)*t,e+Math.sin(l)*t])}return o};function Df(i,e=90){let t=[];for(let n=0;n<=e;n++){let s=n/e;t.push(-Math.cos(s*Math.PI)*i/2)}return t}function Zp(){let i=new un({color:16777215,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});return i.userData.u={uTop:{value:new Ce},uBot:{value:new Ce},uSplit:{value:0},uS1:{value:new V(-9,-9,0)},uS2:{value:new V(-9,-9,0)},uC1:{value:new Ce},uC2:{value:new Ce},uBump:{value:new Rt(9,-9,0,0)}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP; uniform vec3 uTop, uBot, uC1, uC2; uniform float uSplit; uniform vec3 uS1, uS2; uniform vec4 uBump;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pc = mix(uBot, uTop, smoothstep(uSplit-0.003, uSplit+0.003, vLP.y));
        pc = mix(pc, uC1, step(uS1.x, vLP.y)*step(vLP.y, uS1.y));
        pc = mix(pc, uC2, step(uS2.x, vLP.y)*step(vLP.y, uS2.y));
        float bmp = uBump.w * step(vLP.y, uBump.z) * max(step(uBump.x, vLP.z), step(vLP.z, uBump.y));
        pc = mix(pc, vec3(0.035), bmp);
        diffuseColor.rgb = pc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.65, bmp);`)},i}function Sf(i,e,t){let n=e.paints[(t%e.paints.length+e.paints.length)%e.paints.length],s=i.userData.u;s.uTop.value.set(i.userData.bottom?n.bot:n.top),s.uBot.value.set(n.bot),s.uSplit.value=e.model?i.userData.bottom?99:-9:n.split||0;let r=n.stripes||[];s.uS1.value.set(r[0]?r[0][0]:-9,r[0]?r[0][1]:-9,0),r[0]&&s.uC1.value.set(r[0][2]),s.uS2.value.set(r[1]?r[1][0]:-9,r[1]?r[1][1]:-9,0),r[1]&&s.uC2.value.set(r[1][2]),i.metalness=n.met?.7:.08,i.roughness=n.met?.32:.28}var ql=null;function hv(){return ql||(ql={glass:new un({color:659220,roughness:.03,metalness:.3,envMapIntensity:1.7,clearcoat:1}),glassT:new un({color:725528,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,opacity:.62,depthWrite:!1}),black:new De({color:789517,roughness:.6,metalness:.1}),trim:new De({color:1315862,roughness:.35,metalness:.4}),chrome:new De({color:14540253,roughness:.1,metalness:1}),rubber:new De({color:1381654,roughness:.92,map:mt.tread}),disc:new De({color:5592922,roughness:.4,metalness:.9}),interior:new De({color:1776413,roughness:.9}),plate:new De({map:H_(),roughness:.5}),rimS:new De({color:12567495,roughness:.25,metalness:.95}),rimD:new De({color:2895409,roughness:.3,metalness:.9}),rimG:new De({color:11045436,roughness:.3,metalness:.95}),roofUnit:new De({color:14277339,roughness:.6})},ql)}function uv(){return{tail:new De({color:5899525,roughness:.15,metalness:.1,emissive:16716296,emissiveIntensity:.4}),amber:new De({color:8012544,roughness:.2,emissive:16747008,emissiveIntensity:0}),rev:new De({color:12369084,roughness:.15,emissive:16777215,emissiveIntensity:0}),lens:new De({color:14212578,roughness:.05,metalness:.4,emissive:16773848,emissiveIntensity:0}),headLens:new un({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.35,clearcoat:1,emissive:16773848,emissiveIntensity:0,depthWrite:!1}),tailLens:new un({color:16722464,roughness:.05,metalness:0,transparent:!0,opacity:.55,clearcoat:1,emissive:16716296,emissiveIntensity:0,depthWrite:!1}),heads:[],tails:[]}}function $p(i,e,t,n,s,r){let o=i.wr,a=i.ww,l=o*(i.kind==="bus"?.6:.64),c=[[l,-a/2],[o-.035,-a/2-.004],[o-.008,-a/2+.02],[o,-a/2+.05],[o,a/2-.05],[o-.008,a/2-.02],[o-.035,a/2+.004],[l,a/2]].map(S=>new Ee(S[0],S[1])),h=new yl(c,36);h.rotateZ(Math.PI/2);let u=i.kind==="bus"?10:e>1e5?6:8,d=new Vi;d.absarc(0,0,l+.004,0,Math.PI*2,!1);for(let S=0;S<u;S++){let w=S/u*Math.PI*2,T=new gs;T.absellipse(Math.cos(w)*l*.62,Math.sin(w)*l*.62,l*.15,l*.27,0,Math.PI*2,!1,w),d.holes.push(T)}let p=new gs;p.absarc(0,0,l*.22,0,Math.PI*2,!0),d.holes.push(p);let x=new Hr(d,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:28});x.rotateY(Math.PI/2);let v=new Kt(l,l,a*.85,24,1,!0);v.rotateZ(Math.PI/2);let m=new Kt(l*.8,l*.8,.025,24);m.rotateZ(Math.PI/2);let f=new Kt(l*.24,l*.26,.05,16);f.rotateZ(Math.PI/2);let _=[],g=i.zc+i.wb/2,y=i.zc-i.wb/2;for(let[S,w,T]of[[i.trF/2,g,1],[-i.trF/2,g,1],[i.trR/2,y,0],[-i.trR/2,y,0]]){let C=new xt;C.position.set(S,o,w),t.add(C);let M=new xt;C.add(M);let b=Math.sign(S),L=i.kind==="bus"&&!T?[0,-a*1.05]:[0];for(let G of L)if(r(h,n.rubber,ve(b*G,0,0),M),G===0){let U=r(x,s,ve(b*(a/2-.03),0,0),M);b<0&&(U.rotation.y=Math.PI),r(f,n.chrome,ve(b*(a/2+.005),0,0),M,!1)}r(v,s,null,M,!1),r(m,n.disc,ve(-b*.03,0,0),C,!1),r(new Re(.05,l*.5,l*.6),n.trim,ve(-b*.02,l*.3,T?-l*.4:l*.4),C,!1),_.push({steer:C,spin:M,front:T})}return _}function fv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=[i.zc+i.wb/2,i.zc-i.wb/2],h=R=>R/l,u=R=>$i(i.top,h(R)),d=R=>$i(i.hw,h(R))*a/2,p=R=>{let k=i.sill+(Math.abs(h(R))>.9?(Math.abs(h(R))-.9)*1.2:0);for(let F of c){let B=R-F;Math.abs(B)<i.arch&&(k=Math.max(k,i.wr+Math.sqrt(i.arch*i.arch-B*B)*.98))}return k},x=R=>{let k=p(R),F=u(R),B=d(R),he=.05,Se=Math.min(.11,Math.max(.02,(F-k)*.3)),te=[[0,k],[B*.5,k],[B-he,k]];te.push(...to(B-he,k+he,he,-Math.PI/2,0,3).slice(1));let fe=F-Se,ge=5;for(let J=1;J<=ge;J++){let ee=J/ge,ue=Xe(k+he,fe,ee);te.push([B*(1-.022*Math.pow(1-ee,2)-.03*Math.pow(ee,3)),ue])}let O=B*.97-Se*.3;return te.push(...to(O-Se,fe,Se,0,Math.PI/2,4).slice(1)),te.push([(O-Se)*.55,F+.012],[0,F+.016]),te};r(eo(Df(o,110),x),s,null,e),i.bump==="black"&&s.userData.u.uBump.value.set(l-.17,-l+.17,.6,1);let v=i.gh,m=v.z0*l,f=v.z1*l,_=v.z2*l,g=v.z3*l,y=R=>{if(R>=f){let F=Mt((m-R)/(m-f),0,1);return Xe(u(m),v.roof,Math.sin(F*Math.PI/2)*.35+F*.65)}if(R>=_)return v.roof+.012*Math.sin((R-_)/(f-_)*Math.PI);let k=Mt((_-R)/(_-g),0,1);return Xe(v.roof,u(g),Math.pow(k,1.15))},S=(R,k=0)=>{let F=u(R)-.03,B=y(R)+k,he=d(R)-v.inset+k,Se=he*v.tumble,te=Math.min(.08,Math.max(.005,(B-F)*.35)),fe=[[0,F],[he,F]];for(let ge=1;ge<=3;ge++)fe.push([Xe(he,Se+te*.4,ge/3),Xe(F,B-te,ge/3)]);return fe.push(...to(Se-te*.6,B-te,te,0,Math.PI/2,3).slice(1)),fe.push([0,B+.004]),fe},w=[];for(let R=0;R<=60;R++)w.push(Xe(g,m,R/60));r(eo(w,R=>S(R)),t.glass,null,e,!1);let T=[];for(let R=0;R<=30;R++)T.push(Xe(_-.02,f+.04,R/30));r(eo(T,R=>{let k=S(R,.008);return k.slice(k.length-5)},!1),s,null,e);for(let R of[-1,1]){let k=(O,J,ee)=>{let ue=[];for(let ye=0;ye<=ee;ye++){let j=Xe(O,J,ye/ee),ce=S(j,.006),N=ce[ce.length-4];ue.push(ve(R*N[0],N[1],j))}return ue},F=Xe(f,_,.42),B=S(F,.004),he=y(F)-u(F),Se=new Ve(new Re(.03,he,.09),t.trim);Se.position.set(R*(B[1][0]+B[B.length-4][0])/2,(y(F)+u(F))/2,F),Se.rotation.z=-R*Math.atan2(B[1][0]-B[B.length-4][0],he),e.add(Se);let te=m-.12,fe=d(te),ge=r(new Re(.13,.085,.16),s,ve(R*(fe+.06),u(te)+.08,te));ge.rotation.y=R*.15,r(new Re(.06,.03,.05),t.black,ve(R*(fe+.01),u(te)+.05,te+.02))}let C=(f+_)/2;r(new Re(a*.75,.25,.4),t.interior,ve(0,u(m)-.05,m-.25),e,!1).name="outerDash";for(let R of[-1,1])r(new Re(.45,.55,.12),t.interior,ve(R*a*.2,u(C)+.1,C-.2),e,!1);let M=l,b=-l,L=d(M-.04),G=d(b+.04),U=u(M-.06),W=u(b+.06),Z=[];if(i.lamps==="popup"){for(let R of[-1,1]){let k=l*.8,F=u(l*.88),B=new xt;B.position.set(R*L*.62,F,k),e.add(B),r(new Re(.42,.035,.32),s,ve(0,0,.16),B),r(new Re(.4,.15,.28),t.black,ve(0,-.08,.17),B);let he=r(new St(.34,.11),n.lens,ve(0,-.075,.315),B,!1);he.rotation.x=.7,Z.push(B)}r(new Re(L*1.1,.04,.02),t.black,ve(0,.6,M-.03));for(let R of[-1,1])r(new Re(.2,.06,.02),n.amber,ve(R*L*.72,.46,M-.03))}else{let R=U-(i.lamps==="slim"?.07:.1);for(let F of[-1,1])r(new Re(L*.42,.09,.08),n.lens,ve(F*L*.6,R,M-.06),e,!1),r(new Re(L*.12,.05,.06),n.amber,ve(F*L*.82,R-.09,M-.06),e,!1);let k=i.grille==="wide"?L*.7:i.grille==="smile"?L*.5:L*.45;r(new Re(k,i.grille==="wide"?.12:.06,.05),t.black,ve(0,R-(i.grille==="wide"?.03:0),M-.04)),r(new Re(L*1.3,.1,.05),t.black,ve(0,i.sill+.14,M-.07))}r(new St(.33,.165),t.plate,ve(0,i.sill+.2,M+.012),e,!1);let X=Math.min(W-.12,.8);if(i.tail==="vertical")for(let R of[-1,1])r(new Re(.12,.38,.06),n.tail,ve(R*G*.88,W-.35,b+.02),e,!1);else{r(new Re(G*1.9,.16,.05),t.trim,ve(0,X,b+.02),e,!1);for(let R of[-1,1])r(new Re(G*.5,.13,.05),n.tail,ve(R*G*.68,X,b+.005),e,!1),r(new Re(G*.14,.13,.05),n.amber,ve(R*G*.36,X,b+.005),e,!1),r(new Re(G*.12,.13,.05),n.rev,ve(R*G*.22,X,b+.005),e,!1)}let se=r(new St(.33,.165),t.plate,ve(0,i.sill+.22,b-.012),e,!1);se.rotation.y=Math.PI;for(let R of i.wing==="gt"?[-1,1]:[1]){let k=r(new Kt(.045,.045,.2,12),t.chrome,ve(R*G*.55,i.sill+.03,b+.04),e,!1);k.rotation.x=Math.PI/2}if(i.wing==="gt"){let R=W+.24,k=b+.22;r(new Re(a*.86,.025,.26),s,ve(0,R,k));for(let F of[-1,1])r(new Re(.03,.24,.1),t.black,ve(F*a*.3,R-.12,k)),r(new Re(.02,.1,.3),s,ve(F*a*.43,R+.02,k))}else i.wing==="duck"?r(new Re(a*.82,.04,.12),s,ve(0,W+.02,b+.1)):i.wing==="hatch"?r(new Re(a*.7,.03,.22),t.black,ve(0,i.gh.roof+0,_-.12)):i.wing==="lip"&&r(new Re(a*.78,.025,.08),s,ve(0,W+.015,b+.08));if(i.vents)for(let R of[-1,1])r(new Re(.03,.06,.28),t.black,ve(R*(d(c[0]-.55)+.003),.66,c[0]-.55),e,!1);return{pods:Z,headPos:[ve(-L*.62,U-.05,M+.1),ve(L*.62,U-.05,M+.1)],tailZ:b}}function dv(i){let[e,t]=Ut(512,96);return t.fillStyle="#060606",t.fillRect(0,0,512,96),t.fillStyle="#ffa21a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,50),Ot(e,!1)}function pv(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=i.H,h=[i.zc+i.wb/2,i.zc-i.wb/2],u=_=>{let g=i.sill;for(let y of h){let S=_-y;Math.abs(S)<i.arch&&(g=Math.max(g,i.wr+Math.sqrt(i.arch**2-S*S)*.98))}return g},d=_=>{let g=Math.abs(_/l),y=u(_),S=c-(g>.985?(g-.985)*6:0),w=a/2-(g>.97?(g-.97)*3:0),T=.16,C=.06,M=[[0,y],[w-C,y]];M.push(...to(w-C,y+C,C,-Math.PI/2,0,2).slice(1));for(let b=1;b<=4;b++)M.push([w-.03*(b/4)**2,Xe(y+C,S-T,b/4)]);return M.push(...to(w-.03-T,S-T,T,0,Math.PI/2,4).slice(1)),M.push([0,S+.02]),M};r(eo(Df(o,120),d),s,null,e);let p=1.32,x=2.42;for(let _ of[-1,1]){r(new Re(.03,x-p,o*.78),t.glass,ve(_*(a/2-.005),(p+x)/2,-.25),e,!1);for(let g=0;g<7;g++)r(new Re(.035,x-p,.07),t.black,ve(_*(a/2),(p+x)/2,-.25-o*.39+g*o*.78/6),e,!1);r(new Re(.12,.35,.18),t.black,ve(_*(a/2+.35),2,l+.25)),r(new Re(.4,.03,.03),t.black,ve(_*(a/2+.17),2.25,l+.1))}r(new Re(.03,2.2,1),t.glass,ve(a/2,1.45,l-1.1),e,!1),r(new Re(.03,2.2,1),t.glass,ve(a/2,1.45,i.zc-.3),e,!1),r(new Re(a*.94,1.75,.04),t.glassT,ve(0,1.72,l+.005),e,!1).renderOrder=3,r(new Re(a*.8,.7,.04),t.glass,ve(0,2,-l-.005),e,!1);let v=new Xt({map:dv(i.dest||"\u56DE\u9001")});r(new St(a*.75,.3),v,ve(0,c-.32,l+.03),e,!1);let m=r(new St(1.4,.26),v,ve(a/2+.02,2.62,l-2),e,!1);m.rotation.y=Math.PI/2;for(let _ of[-1,1]){for(let g of[0,.22]){let y=r(new Kt(.09,.09,.04,16),n.lens,ve(_*(a/2-.3-g),.68,l+.02),e,!1);y.rotation.x=Math.PI/2}r(new Re(.15,.1,.03),n.amber,ve(_*(a/2-.12),.9,l+.02),e,!1),r(new Re(.18,.5,.03),n.tail,ve(_*(a/2-.16),.95,-l-.02),e,!1),r(new Re(.16,.14,.03),n.amber,ve(_*(a/2-.16),1.3,-l-.02),e,!1)}r(new Re(a,.28,.06),t.black,ve(0,.5,l)),r(new Re(a,.28,.06),t.black,ve(0,.5,-l)),r(new St(.33,.165),t.plate,ve(0,.75,l+.04),e,!1);let f=r(new St(.33,.165),t.plate,ve(0,.75,-l-.04),e,!1);f.rotation.y=Math.PI,r(new Re(a*.7,.22,2.6),t.roofUnit,ve(0,c+.12,-.5));for(let _=0;_<7;_++)for(let g of[-1,1])r(new Re(.8,.7,.1),t.interior,ve(g*.6,1.2,l-2.6-_*1.05),e,!1);return{pods:[],headPos:[ve(-a/2+.4,.7,l+.15),ve(a/2-.4,.7,l+.15)],tailZ:-l}}var so={},ec="";async function mv(i){let e=await fetch(i);if(!e.ok)throw new Error("HTTP "+e.status);let t=(await e.text()).trim(),n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);if(typeof DecompressionStream>"u")throw new Error("DecompressionStream unsupported");let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(r).arrayBuffer()}function f0(i){let e=new Vl,t=globalThis.createImageBitmap;return new Promise((n,s)=>{try{globalThis.createImageBitmap=void 0,e.parse(i,"",r=>n(r),r=>s(r))}catch(r){s(r)}finally{globalThis.createImageBitmap=t}})}async function gv(){let i=[...new Set(pi.flatMap(e=>[e.look.model,e.look.lod]).filter(Boolean))];i.length&&await Promise.all(i.map(async e=>{try{let t=await Promise.race([f0(await mv(T_+e)),new Promise((n,s)=>setTimeout(()=>s(new Error("timeout")),45e3))]);so[e]=t.scene}catch(t){ec=e+": "+(t&&t.message||t),console.warn("model load failed",ec)}}))}function xv(i,e,t,n,s,r,o,a,l){let c=i.clone(!0);e.mScale?c.scale.setScalar(e.mScale):(c.scale.setScalar(100),c.position.z=-.075),c.updateMatrixWorld(!0);let h=r.tail,u=r.lens,d=[],p=[],x=[];c.traverse(g=>{if(!g.isMesh)return;g.castShadow=!0,g.receiveShadow=!0;let y=g.name,S=g.material&&g.material.name||"";if(S==="PAINT_TOP")g.material=o;else if(S==="PAINT_BOT")g.material=a;else if(S==="GLASS")g.material=s.glassT,g.castShadow=!1,g.renderOrder=3;else if(S==="PLASTIC")g.material=s.black;else if(S==="MIRROR")g.material=s.chrome;else if(S==="LENS")g.material=/Light_B|Bumper_B/.test(y)?r.tailLens:r.headLens,g.castShadow=!1;else if(S==="LAMP"){let w=g.material.clone();w.userData.rear=/Light_B|Bumper_B/.test(y),w.emissiveIntensity=0,(w.userData.rear?r.tails:r.heads).push(w),g.material=w}else S==="ENGINE"?g.visible=!1:S==="DASH"&&(g.material=g.material.clone(),g.material.emissiveIntensity=.12);/Ani_Wheel_(FR|BR|BL)\d|Ani_Disc_Scale_FL/.test(y)&&p.push(g),/SK_Light_F/.test(y)&&x.push(g)}),t.add(c),c.updateMatrixWorld(!0);let v=[];if(x.length){t.updateMatrixWorld(!0);let g=new ot().copy(t.matrixWorld).invert(),y=new En,S=new V,w=new V,T=new ut;for(let b of x)if(b.geometry.computeBoundingBox(),y.union(b.geometry.boundingBox.clone().applyMatrix4(new ot().multiplyMatrices(g,b.matrixWorld))),b.material&&(r.heads.includes(b.material)||b.material===r.headLens)){let L=b.geometry.attributes.normal;if(!L)continue;T.getNormalMatrix(new ot().multiplyMatrices(g,b.matrixWorld));for(let G=0;G<L.count;G+=3)w.fromBufferAttribute(L,G).applyMatrix3(T).normalize(),w.z>0&&S.add(w)}let C=S.lengthSq()>0?Math.atan2(-S.y,S.z):.7;C=Ul.clamp(C,.3,1.4);let M=new xt;M.position.set(0,y.max.y,y.min.z),t.add(M),M.updateMatrixWorld(!0);for(let b of x)M.attach(b);M.userData.open=C,v.push(M)}for(let g of p){let y=/FR|FL/.test(g.name),S=new V;g.getWorldPosition(S),t.worldToLocal(S);let w=new xt;w.position.copy(S),n.add(w);let T=new xt;w.add(T);let C=new V;g.getWorldScale(C),g.removeFromParent(),g.position.set(0,0,0),g.scale.copy(C),T.add(g),d.push({steer:w,spin:T,front:y})}let m=.62,f=e.L/2-.1,_=e.W/2*.62;return{pods:v,wheels:d,headPos:[ve(-_,m,f),ve(_,m,f)],tailZ:-e.L/2}}function Nf(i,e=0,t={}){let n=Ai(i),s=n.look,r=new xt,o=new xt;r.add(o);let a=hv(),l=uv(),c=Zp();Sf(c,s,e);let h=(f,_,g,y=o,S=!0)=>{let w=new Ve(f,_);return g&&w.position.copy(g),w.castShadow=S&&!t.noShadow,w.receiveShadow=!0,y.add(w),w},u,d,p=null;if(s.model&&so[s.model]){p=Zp(),Sf(p,s,e),p.userData.bottom=!0;let f=s.paints[(e%s.paints.length+s.paints.length)%s.paints.length];c.userData.u.uSplit.value=-9,p.userData.u.uSplit.value=99,p.userData.u.uBot.value.set(f.bot),u=xv(so[s.model],s,o,r,a,l,c,p,h),d=u.wheels,s.procWheels&&(d=$p(s,n.price,r,a,a.rimS,h)),t.noShadow&&r.traverse(_=>{_.isMesh&&(_.castShadow=!1)})}else{u=s.kind==="bus"?pv(s,o,a,l,c,h):fv(s,o,a,l,c,h);let f=s.kind==="bus"?a.rimS:n.price>=1e6?a.rimD:n.id==="sil"?a.rimG:a.rimS;d=$p(s,n.price,r,a,f,h)}let x=[];if(!t.noLights)for(let f of u.headPos){let _=new Ks(16773596,0,140,.42,.55,1.2);_.position.copy(f),_.target.position.set(f.x*1.5,-.6,f.z+32),r.add(_,_.target),x.push(_)}let v=null;t.noLights||(v=new Vr(16718344,0,8,2),v.position.set(0,.45,u.tailZ-.9),r.add(v));let m=new Ve(new St(s.W+.7,s.L+.6),He.mats.blob);return m.rotation.x=-Math.PI/2,m.position.y=.02,r.add(m),{id:n.id,C:n,root:r,body:o,M:Object.assign({paint:c,paint2:p},l),wheels:d,pods:u.pods,headL:x,tailGlow:v,blob:m,popAngle:0,lightsOn:!1,lightsAuto:!0}}function Uf(i){return i.eye?i.eye:i.kind==="bus"?[-.75,2.25,i.L/2-.9]:[-.33,i.gh.roof-.2,i.gh.z1*i.L/2-.15]}var $r=null;function yv(){if($r)return $r;let i=document.createElement("canvas");i.width=512,i.height=200;let e=i.getContext("2d");e.fillStyle="#070809",e.fillRect(0,0,512,200);let t=(n,s,r,o,a)=>{e.fillStyle="#0d0f12",e.beginPath(),e.arc(n,100,92,0,Math.PI*2),e.fill(),e.strokeStyle="#2a2d33",e.lineWidth=3,e.stroke();let c=Math.PI*.75,h=Math.PI*2.25;for(let u=0;u<=s+1e-6;u+=r/2){let d=c+(h-c)*u/s,p=Math.abs(u/r-Math.round(u/r))<1e-6;e.strokeStyle=a!=null&&u>=a?"#e23b2e":"#e9edf2",e.lineWidth=p?3:1.5,e.beginPath(),e.moveTo(n+Math.cos(d)*(86-(p?13:7)),100+Math.sin(d)*(86-(p?13:7))),e.lineTo(n+Math.cos(d)*86,100+Math.sin(d)*86),e.stroke(),p&&(e.fillStyle=e.strokeStyle,e.font="bold 15px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(o(u)),n+Math.cos(d)*59,100+Math.sin(d)*59))}};return t(128,9,1,n=>n,7.5),t(384,260,20,n=>n,null),e.fillStyle="#9aa3ad",e.font="11px sans-serif",e.textAlign="center",e.fillText("x1000r/min",128,150),e.fillText("km/h",384,150),$r=new ko(i),$r.colorSpace=Qt,$r.anisotropy=4,$r}function _v(i){let e=i.C.look,t=e.kind==="bus",[n,s,r]=Uf(e),o=new xt;o.visible=!1,i.body.add(o);let a=new De({color:1579291,roughness:.85}),l=new De({color:2303015,roughness:.95}),c=(b,L,G,U,W,Z=o)=>{let X=new Ve(b,L);return X.position.set(G,U,W),Z.add(X),X},h=Math.min(e.W*.92,t?2.3:1.62),u=s-(t?.62:.32),d=r+(t?.6:.58),p=d+(t?.5:.95),x=!e.model&&!t&&e.top?Mt($i(e.top,d/(e.L/2))+.03-u,0,.1):0;u+=x,c(new Re(h,.36,p-d),a,0,u-.18,(d+p)/2);let v=c(new Kt(.07,.07,h,12),l,0,u-.05,d+.02);if(v.rotation.z=Math.PI/2,c(new Re(h*.96,.3,.12),l,0,u-.36,d+.05),!t){c(new Re(.26,.42,.75),a,0,u-.5,d-.1);for(let b of[-.12,.12])c(new Re(.16,.06,.02),vv(),b,u-.12,d-.06)}let m=n,f=u+.1,_=d+.16;c(new Re(.5,.2,.2),a,m,u+.1,_+.1),c(new Re(.52,.02,.3),a,m,u+.205,_+.06);let g=c(new St(.44,.172),new Xt({map:yv(),toneMapped:!1}),m,f,_-.005);g.rotation.set(-.12,Math.PI,0);let y=b=>{let L=new xt;L.position.set(b,0,.003),g.add(L);let G=new Ve(new St(.006,.065).translate(0,.028,0),new Xt({color:16734751,toneMapped:!1}));return L.add(G),L},S=y(-.11),w=y(.11),T=new xt;T.position.set(n,s-(t?.38:.3)+x*.8,r+(t?.62:.42)),T.rotation.x=t?-.85:-.3,o.add(T);let C=new xt;T.add(C);let M=t?.24:.18;c(new qo(M,.019,10,40),a,0,0,0,C);for(let b of[Math.PI/2+0,Math.PI*7/6,-Math.PI/6]){let L=c(new Re(.03,M,.014),l,0,0,0,C);L.position.set(Math.cos(b)*M/2,Math.sin(b)*M/2,0),L.rotation.z=b-Math.PI/2}if(c(new Kt(.055,.055,.05,16).rotateX(Math.PI/2),l,0,0,.005,C),t||c(new Kt(.03,.04,.4,10).rotateX(Math.PI/2),a,0,0,.22,T),!e.model&&!t){let b=e.L/2,L=e.gh.z0*b,G=e.gh.z1*b,U=e.gh.z2*b,W=e.gh.roof;c(new Re(e.W*.86,.02,G-U+.3),l,0,W-.015,(G+U)/2+.1);for(let Z of[-1,1]){let X=ve(Z*h*.5,u,L-.05),se=ve(Z*e.W*.4,W-.04,G+.05),R=se.clone().sub(X);c(new Re(.07,R.length(),.09),a,(X.x+se.x)/2,(X.y+se.y)/2,(X.z+se.z)/2).quaternion.setFromUnitVectors(ve(0,1,0),R.normalize())}}return{G:o,tach:S,spd:w,sw:C,maxRpm:9e3,maxKmh:260,outer:i.body.getObjectByName("outerDash")}}var Jp=null;function vv(){return Jp||(Jp=new De({color:328966,roughness:.6}))}function Mv(i,e,t,n,s){if(i.G.visible=s,i.outer&&(i.outer.visible=!s),!s)return;let r=o=>Math.PI*.75+Math.PI*1.5*Mt(o,0,1);i.tach.rotation.z=-r(e/i.maxRpm)-Math.PI/2,i.spd.rotation.z=-r(t/i.maxKmh)-Math.PI/2,i.sw.rotation.z=-n*9}function d0(i,e,t){i.M.lens.emissiveIntensity=e*2.5,i.M.headLens.emissiveIntensity=e*2.2,i.M.tail.emissiveIntensity=t,i.M.tailLens.emissiveIntensity=t*.9;for(let n of i.M.heads)n.emissiveIntensity=e*2.4;for(let n of i.M.tails)n.emissiveIntensity=t*1.3}function p0(i){i.root.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of["paint","paint2","tail","amber","rev","lens","headLens","tailLens"])i.M[e]&&i.M[e].dispose();for(let e of[...i.M.heads||[],...i.M.tails||[]])e.dispose();i.root.removeFromParent()}function ac(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new kt(n,3)),i}function js(i,e,t,n,s,r,o){let a=new Re(i,e,t);return a.translate(n,s,r),a.deleteAttribute("uv"),ac(a,o)}function m0(i,e,t,n,s){let r=new Kt(i,i,e,14);return r.rotateZ(Math.PI/2),r.translate(t,n,s),r.deleteAttribute("uv"),ac(r,[.04,.04,.04])}function bv(i){let e=i.L,t=i.W,n=e/2,s=i.gh,r=v=>{let m=.3;for(let f of i.axles){let _=v-f,g=i.wr+.06;Math.abs(_)<g&&(m=Math.max(m,i.wr+Math.sqrt(g*g-_*_)))}return m},o=v=>{let m=r(v),f=$i(i.top,v/n),_=$i(i.hw,v/n)*t/2,g=.09;return[[0,m],[_-.05,m],[_,m+.06],[_,f-g],...to(_-g,f-g,g,0,Math.PI/2,3).slice(1),[0,f+.015]]},a=ac(eo(Df(e,48),o),[1,1,1]),l=v=>{let m=v/n;return m>s[1]?Xe(s[4],$i(i.top,s[0]),(m-s[1])/(s[0]-s[1])):m>s[2]?s[4]:Xe(s[4],$i(i.top,s[3]),(s[2]-m)/(s[2]-s[3]))},c=v=>{let m=$i(i.top,v/n)-.02,f=Math.max(m+.01,l(v)),_=$i(i.hw,v/n)*t/2-.06,g=_*.8;return[[0,m],[_,m],[g,f-.05],[g-.06,f],[0,f+.01]]},h=[];for(let v=0;v<=24;v++)h.push(Xe(s[3]*n,s[0]*n,v/24));let u=eo(h,c),d=u.attributes.position,p=d.count,x=new Float32Array(p*3);for(let v=0;v<p;v++){let m=Math.abs(d.getX(v))<t*.33&&d.getY(v)>s[4]-.03;x.set(m?[1,1,1]:[.04,.05,.06],v*3)}return u.setAttribute("color",new kt(x,3)),[a,u]}function Sv(i){let e=Ai(i),t=e.look,n=so[t.lod];if(!n)return null;n.updateMatrixWorld(!0);let s=[];n.traverse(a=>{if(!a.isMesh)return;let l=a.geometry,c=l.attributes.position,h=new Float32Array(c.count*3),u=new V;for(let m=0;m<c.count;m++)u.fromBufferAttribute(c,m).applyMatrix4(a.matrixWorld),h.set([u.x,u.y,u.z],m*3);let d=new Pt;d.setAttribute("position",new kt(h,3)),l.index&&d.setIndex(Array.from(l.index.array)),d.computeVertexNormals(),d.index&&(d=d.toNonIndexed());let p=a.material&&a.material.name||"",x=/Light_B/.test(a.name),v=a.material&&a.material.color?a.material.color:new Ce(.1,.1,.1);s.push(ac(d,p==="PAINT_TOP"?[1,1,1]:p==="GLASS"?[.04,.05,.06]:p==="LAMP"?x?[.55,.06,.04]:[.85,.85,.8]:[v.r*.6,v.g*.6,v.b*.6]))});for(let a of[t.zc+t.wb/2,t.zc-t.wb/2])for(let l of[-1,1])s.push(m0(t.wr,t.ww,l*(t.trF/2),t.wr,a));let r=Kr(s.map(a=>a.index?a.toNonIndexed():a));r.computeBoundingSphere();let o=[];for(let a of[-1,1]){let l=new Re(.42,.1,.04);l.translate(a*.55,.74,-t.L/2+.16),o.push(l)}return{L:t.L,Wd:t.W,mass:e.spec.m,r:t.wr,lights:{y:.74,w:.42},geo:r,tailGeo:Kr(o)}}var fi=(()=>{let i=[.05,.05,.05],e=[.04,.05,.06],t={sedan:{L:4.7,Wd:1.76,mass:1450,r:.32,lights:{y:.86,w:.4},look:{L:4.7,W:1.76,wr:.32,axles:[1.38,-1.42],top:[[-1,.66],[-.95,.95],[-.6,.97],[.3,.92],[.9,.78],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.08,-.4,-.62,1.45]}},kei:{L:3.4,Wd:1.48,mass:900,r:.28,lights:{y:.95,w:.25},look:{L:3.4,W:1.48,wr:.28,axles:[1.2,-1.2],top:[[-1,.7],[-.97,1],[.55,1],[.9,.85],[1,.68]],hw:[[-1,.95],[-.95,1],[1,.92]],gh:[.6,.38,-.9,-.97,1.72]}},van:{L:4.8,Wd:1.82,mass:1800,r:.33,lights:{y:1,w:.35},look:{L:4.8,W:1.82,wr:.33,axles:[1.45,-1.45],top:[[-1,.75],[-.97,1.05],[.5,1.05],[.85,.92],[1,.72]],hw:[[-1,.95],[-.95,1],[1,.93]],gh:[.55,.3,-.92,-.97,1.88]}},taxi:{L:4.6,Wd:1.7,mass:1400,r:.31,lights:{y:.84,w:.36},look:{L:4.6,W:1.7,wr:.31,axles:[1.35,-1.35],top:[[-1,.66],[-.95,.92],[-.6,.94],[.3,.9],[.9,.76],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.1,-.38,-.6,1.42]}},truck:{L:8.6,Wd:2.45,mass:9e3,r:.5,lights:{y:.9,w:.3}}};for(let n in t){let s=t[n],r;n==="truck"?r=[js(s.Wd,1.6,2.1,0,1.55,s.L/2-1.05,[1,1,1]),js(s.Wd*.98,.7,.1,0,1.95,s.L/2-.02,e),js(s.Wd+.05,2.6,6.2,0,2.3,-1.1,[.92,.92,.9]),js(s.Wd*.95,.35,s.L,0,.8,0,i)]:(r=bv(s.look),r.push(js(s.Wd*.98,.14,.1,0,.45,s.L/2-.04,i),js(s.Wd*.98,.14,.1,0,.45,-s.L/2+.04,i)),n==="taxi"&&r.push(js(.5,.18,.18,0,1.53,-.15,[1,.85,.5])));let o=s.look?s.look.axles:[3.1,-1.6,-2.9];for(let l of o)for(let c of[-1,1])r.push(m0(s.r,.24,c*(s.Wd/2-.16),s.r,l));s.geo=Kr(r.map(l=>l.index?l.toNonIndexed():l)),s.geo.computeBoundingSphere();let a=[];for(let l of[-1,1]){let c=new Re(s.lights.w,.14,.04);c.translate(l*(s.Wd/2-s.lights.w/2-.08),s.lights.y,-s.L/2-.01),a.push(c)}s.tailGeo=Kr(a)}return t})(),Et=pi[0].spec;function pf(i){let e=Et.torque;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let n=(i-e[t-1][0])/(e[t][0]-e[t-1][0]);return Xe(e[t-1][1],e[t][1],n)}return e[e.length-1][1]}var jp=i=>Math.sin(1.5*Math.atan(13*i-.25*(13*i-Math.atan(13*i)))),wv=19.5;function Ev(){return{x:0,z:0,y:0,psi:0,vx:0,vz:0,r:0,wr:0,wf:0,gear:2,rpm:800,delta:0,thr:0,brk:0,hb:0,shiftT:0,ax:0,ay:0,u:0,v:0,ti:0,s:0,d:0,grade:0,slipR:0,slipF:0,beta:0,wallHit:0,limiter:0,clutchSlip:0,lastShift:0,revT:0,skid:0,dist:0,t:0}}var P=Ev();function Tv(i){Et=Ai(i).spec,P.rpm=Et.idle,P.gear>=Et.gears.length&&(P.gear=Et.gears.length-1)}function As(i,e=0,t={}){let n=H.at(i,e),s=H.idxOf(i);P.x=n.x,P.z=n.z,P.y=n.y-H.surfDrop(s,e),P.psi=Math.atan2(H.T[s*3],H.T[s*3+2]),P.vx=P.vz=P.r=P.wr=P.wf=0,P.gear=2,P.rpm=Et.idle,P.ti=s,P.s=i,P.d=e,P.delta=0,t.speed&&(P.vx=Math.sin(P.psi)*t.speed,P.vz=Math.cos(P.psi)*t.speed,P.wr=P.wf=t.speed/Et.rw)}function wf(i){let e=Et.gears.length-1,t=P.gear+i;t===1&&(t+=i),!(t<0||t>e)&&(t===0&&P.u>2||(P.gear=t,P.shiftT=Et.m>5e3?.35:.14,P.lastShift=P.t,vn.shift&&vn.shift()))}function Av(i,e,t,n=0){let s=Xe(H.W[i],H.W[e],t),r=Xe(H.PADC[i],H.PADC[e],t),o=-s/2-r,a=s/2,l=t<.5?i:e,c=H.SEP0[l],h=H.SEP1[l];if(h>0){let u=-s/2;n>u-(c+h)/2?o=Math.max(o,u-c):a=Math.min(a,u-h)}return[o,a]}function g0(i,e){let t=Et;P.t+=i;let n=Math.sin(P.psi),s=Math.cos(P.psi),r=n,o=s,a=s,l=-n,c=P.vx*r+P.vz*o,h=P.vx*a+P.vz*l,u=Math.hypot(c,h),d=e.thr,p=e.brk;if(Pe.trans==="at")if(P.gear===0){let We=p;p=d,d=We,e.thr>.1&&c>-.5&&(P.gear=2,P.shiftT=.1)}else p>.2&&Math.abs(c)<.8&&e.thr<.05?(P.revT+=i,P.revT>.35&&(P.gear=0,P.revT=0)):P.revT=0;P.thr=Xe(P.thr,d,1-Math.exp(-i*18)),P.brk=Xe(P.brk,p,1-Math.exp(-i*22)),P.hb=e.hb;let x=t.m>5e3,v=(x?.6:.62)/(1+c*c/(x?300:520)),m=e.steer*v;P.beta=u>2?Math.atan2(h,Math.abs(c)):0,Pe.assist&&u>6&&c>0&&(m+=Mt(P.beta*.9,-.5,.5)*(1-Math.abs(e.steer)*.35)),m=Mt(m,-.62,.62);let f=(e.analog?9:3.2+(Math.sign(m)!==Math.sign(P.delta)?3:0))*(x?.6:1);P.delta+=Mt(m-P.delta,-f*i,f*i);let _=P.delta,g=9.81,y=t.a+t.b,S=Mt(t.m*P.ax*t.h/y,-.3*t.m*g,.3*t.m*g),w=Math.max(.12*t.m*g,t.m*g*t.b/y-S),T=Math.max(.12*t.m*g,t.m*g*t.a/y+S);P.shiftT>0&&(P.shiftT-=i);let C=t.gears[P.gear]*t.fd,M=t.drive[0],b=t.drive[1],L=M*P.wf+b*P.wr,G=Math.abs(L*C)*60/(2*Math.PI),U=pf(t.idle),W=0,Z=!1;if(P.clutchSlip=0,P.gear===1||P.shiftT>0){let We=P.thr>.05?t.idle+P.thr*(t.redline-t.idle)*.9:t.idle;P.rpm=Xe(P.rpm,Math.min(We,t.redline+100),1-Math.exp(-i*(P.thr>.05?7:4)))}else{let We=t.idle*1.7+P.thr*t.redline*.3;if(G<We&&(Math.abs(P.gear-2)<=1||P.gear===0)&&P.thr>.05){let Ze=Math.max(G,t.idle*1.8+P.thr*t.redline*.42);P.rpm=Xe(P.rpm,Ze,1-Math.exp(-i*10)),W=pf(P.rpm)*P.thr*C*t.eta*.95,P.clutchSlip=1}else if(G<t.idle)P.rpm=Xe(P.rpm,t.idle+P.thr*400,1-Math.exp(-i*8)),W=(P.brk>.1?0:(.12+P.thr*.3)*U)*C*t.eta;else{P.rpm=G,Z=!0;let Ze=P.thr*pf(P.rpm)-(1-P.thr)*U*(.1+P.rpm/t.redline*.35);P.rpm>t.redline&&(Ze=-U*.25,P.limiter=.08),P.limiter>0&&(P.limiter-=i,Ze=Math.min(Ze,-U*.1)),W=Ze*C*t.eta}}let X=Z?t.Ie*C*C:0,se=(We,Le,Ze,Je,rt,Q,ze)=>{let me=Math.max(Math.abs(Q),3.5),we=-ze/me,ke=t.mu*rt*wv,Ue=(We+i/Le*(Ze+ke*t.rw*Q/me))/(1+i/Le*ke*t.rw*t.rw/me),nt=i/Le*Je;Math.abs(Ue)<=nt?Ue=0:Ue-=Math.sign(Ue)*nt;let yt=(Ue*t.rw-Q)/me,At=Math.hypot(yt,we),ft=t.mu*rt*jp(At);if(ke*Math.abs(yt)>ft*1.04&&Je<1){let mn=At>1e-5?ft*yt/At:0;Ue=We+i/Le*(Ze-mn*t.rw),Math.abs(Ue)<=nt?Ue=0:Ue-=Math.sign(Ue)*nt,yt=(Ue*t.rw-Q)/me,At=Math.hypot(yt,we),ft=t.mu*rt*jp(At)}return[Ue,At>1e-5?ft*yt/At:0,At>1e-5?ft*we/At:0,At]},R=P.brk*t.brake*(1-t.brakeBias)*t.rw+P.hb*t.hbTorque,k=se(P.wr,t.Iwr+X*b,W*b,R,T,c,h-t.b*P.r);P.wr=k[0];let F=k[1],B=k[2],he=Math.cos(_),Se=Math.sin(_),te=h+t.a*P.r,fe=c*he+te*Se,ge=-c*Se+te*he,O=P.brk*t.brake*t.brakeBias*t.rw,J=se(P.wf,t.Iwf+X*M,W*M,O,w,fe,ge);P.wf=J[0];let ee=J[1]*he-J[2]*Se,ue=J[1]*Se+J[2]*he,ye=.5*1.2*t.CdA*u,j=F+ee-ye*c-t.roll*t.m*g*Math.sign(c)*Math.min(1,Math.abs(c)),ce=B+ue-ye*h;j-=t.m*g*P.grade;let N=t.a*ue-t.b*B,q=j/t.m,K=ce/t.m;P.vx+=(r*q+a*K)*i,P.vz+=(o*q+l*K)*i,P.r+=N/t.Iz*i,u<.6&&P.thr<.05&&(P.brk>.1||P.hb>.5)&&(P.vx*=.8,P.vz*=.8,P.r*=.8),P.psi+=P.r*i,P.x+=P.vx*i,P.z+=P.vz*i,P.ax=Xe(P.ax,q,1-Math.exp(-i*8)),P.ay=Xe(P.ay,K,1-Math.exp(-i*8)),P.u=c,P.v=h,P.slipR=k[3],P.slipF=J[3],P.skid=Math.max(Mt((k[3]-.14)*3,0,1),Mt((J[3]-.16)*3,0,1))*Mt(u/6,0,1),P.dist+=u*i;let le=H.project(P.x,P.z,P.ti);P.ti=le.i,P.s=le.s,P.d=le.d,P.y=le.y-Xe(H.surfDrop(le.i,le.d),H.surfDrop((le.i+1)%H.n,le.d),le.f),P.inLot=!!(H.LOT&&Zn(H.LOT.poly2,P.x,P.z)),P.inLot&&(P.y=Math.abs(P.d)<H.W[le.i]/2+.5?Math.max(H.LOT.y,Math.min(P.y,H.LOT.y+3)):H.LOT.y);let I=le.i,Y=(I+1)%H.n,[$,A]=Av(I,Y,le.f,P.d),E=H.R[I*3],z=H.R[I*3+2],ie=H.T[I*3+1],ne=Math.hypot(H.T[I*3],H.T[I*3+2]);P.grade=ie/ne*(r*H.T[I*3]+o*H.T[I*3+2])/ne;let ae=Math.sin(P.psi),Te=Math.cos(P.psi),xe=t.halfL,_e=t.halfW,Fe=-1e9,Me=1e9,Ie=null,Ke=null;for(let[We,Le]of[[xe,_e],[xe,-_e],[-xe,_e],[-xe,-_e],[0,_e],[0,-_e]]){let Ze=ae*We+Te*Le,Je=Te*We-ae*Le;if(H.LOT&&Zn(H.LOT.poly2,P.x+Ze,P.z+Je))continue;let rt=P.d+Ze*E+Je*z;rt>Fe&&(Fe=rt,Ie=[We,Le]),rt<Me&&(Me=rt,Ke=[We,Le])}if(P.wallHit=0,P.inLot){Rv(t,E,z,$,A),Qp(t);return}for(let[We,Le,Ze]of[[Fe-(A-.05),1,Ie],[$+.05-Me,-1,Ke]]){if(We<=0)continue;P.x-=E*We*Le,P.z-=z*We*Le;let Je=(P.vx*E+P.vz*z)*Le;if(Je>0){let Q=1.22*Je*t.m;P.vx-=E*Le*Je*(1+.22),P.vz-=z*Le*Je*(1+.22);let ze=-z,me=E,we=P.vx*ze+P.vz*me,ke=Math.min(Math.abs(we),Je*.5)*Math.sign(we);P.vx-=ze*ke,P.vz-=me*ke;let Ue=-E*Le*Q,nt=-z*Le*Q,yt=Ue*r+nt*o,At=Ue*a+nt*l;P.r+=(Ze[0]*At-Ze[1]*yt)/t.Iz*.6,P.wallHit=Je}}Qp(t)}function Rv(i,e,t,n,s){let r=H.LOT.poly2,o=Math.sin(P.psi),a=Math.cos(P.psi);for(let[l,c]of[[i.halfL,i.halfW],[i.halfL,-i.halfW],[-i.halfL,i.halfW],[-i.halfL,-i.halfW]]){let h=o*l+a*c,u=a*l-o*c,d=P.x+h,p=P.z+u;if(Zn(r,d,p))continue;let x=P.d+h*e+u*t;if(x>n&&x<s)continue;let v=1e9,m=0,f=0;for(let S=0,w=r.length-1;S<r.length;w=S++){let[T,C]=r[w],[M,b]=r[S],L=M-T,G=b-C,U=L*L+G*G||1,W=Mt(((d-T)*L+(p-C)*G)/U,0,1),Z=T+L*W,X=C+G*W,se=Math.hypot(d-Z,p-X);se<v&&(v=se,m=Z,f=X)}if(v>3)continue;let _=(m-d)/(v||1),g=(f-p)/(v||1);P.x+=_*(v+.02),P.z+=g*(v+.02);let y=-(P.vx*_+P.vz*g);y>0&&(P.vx+=_*y*1.25,P.vz+=g*y*1.25,P.wallHit=Math.max(P.wallHit,y))}}var Ts={C:16,grid:new Map};function Qs(i,e,t,n=!1,s=null){let r=Math.floor(i/Ts.C)+","+Math.floor(e/Ts.C);Ts.grid.has(r)||Ts.grid.set(r,[]),Ts.grid.get(r).push({x:i,z:e,r:t,park:n,y:s})}function ia(i,e,t,n,s=!1){let r=n/2,o=Math.max(1,Math.round((t-n)/r)+1),a=Math.sin(e),l=Math.cos(e);for(let c=0;c<o;c++){let h=o===1?0:-(t/2-r)+(t-n)*c/(o-1);Qs(i.x+a*h,i.z+l*h,r,s,i.y)}}function Qp(i){let e=Math.floor(P.x/Ts.C),t=Math.floor(P.z/Ts.C),n=Math.sin(P.psi),s=Math.cos(P.psi),r=Math.cos(P.psi),o=-Math.sin(P.psi),a=i.halfL,l=i.halfW;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=Ts.grid.get(e+c+","+(t+h));if(u)for(let d of u){if(d.park&&!Pe.traffic||d.y!=null&&Math.abs(d.y-P.y)>3)continue;let p=d.x-P.x,x=d.z-P.z;if(p*p+x*x>64)continue;let v=p*n+x*s,m=p*r+x*o,f=Mt(v,-a,a),_=Mt(m,-l,l),g=f-v,y=_-m,S=Math.hypot(g,y),w;if(S<1e-4){let G=a-Math.abs(v),U=l-Math.abs(m);G<U?(g=Math.sign(v)*-1,y=0,w=G+d.r):(g=0,y=Math.sign(m)*-1,w=U+d.r),S=1}else w=d.r-S;if(w<=0)continue;let T=g/S,C=y/S,M=T*n+C*r,b=T*s+C*o;P.x+=M*w,P.z+=b*w;let L=-(P.vx*M+P.vz*b);if(L>0){P.vx+=M*L*(1+.25),P.vz+=b*L*(1+.25);let U=-b,W=M,Z=P.vx*U+P.vz*W,X=Math.min(Math.abs(Z),L*.4)*Math.sign(Z);P.vx-=U*X,P.vz-=W*X;let se=(1+.25)*L*i.m,R=T*se,k=C*se;P.r+=(f*k-_*R)/i.Iz*.6,P.wallHit=Math.max(P.wallHit,L)}}}}function x0(){if(Pe.trans!=="at"||P.shiftT>0||P.gear<2||P.t-P.lastShift<.45)return;let i=Et.redline,e=Et.gears.length-1,t=P.thr>.85?i*.955:Xe(i*.38,i*.9,P.thr);if(P.rpm>t&&P.gear<e&&P.slipR<.3)wf(1);else if(P.gear>2&&P.rpm<(P.brk>.2?i*.42:i*.29)){let n=Et.gears[P.gear-1]*Et.fd,s=Et.drive,r=s[0]*P.wf+s[1]*P.wr;Math.abs(r*n)*60/(2*Math.PI)<i*.88&&wf(-1)}}var On={cars:[],group:new xt,tailMat:null},ro=[15921904,15921904,1710620,10133155,2965340,7019291,14210248,3885626,12896203];function Cv(i){jt.add(On.group),On.tailMat=new De({color:4195332,emissive:16717064,emissiveIntensity:1.5});for(let t of["s13","r34","fd"])if(!fi[t]){let n=Sv(t);n&&(fi[t]=n)}let e=["s13","r34","fd","s13","r34","van","truck","truck","taxi","fd"].map((t,n)=>fi[t]?t:["sedan","sedan","sedan","kei","kei","van","truck","truck","taxi","taxi"][n]);for(let t=0;t<i;t++){let n=e[t%e.length],s=fi[n],r=ro[Math.floor(st()*ro.length)];n==="taxi"&&(r=[1118481,14926107,3107644,15921904][t%4]),n==="truck"&&(r=[15921904,3104680,4033098][t%3]);let o=new De({color:r,vertexColors:!0,roughness:.38,metalness:.25,envMapIntensity:1}),a=new Ve(s.geo,o);a.castShadow=!0,a.receiveShadow=!0;let l=new Ve(s.tailGeo,On.tailMat);a.add(l);let c=new Ve(new St(s.Wd+.6,s.L+.8),He.mats.blob);c.rotation.x=-Math.PI/2,c.position.y=.03,a.add(c),On.group.add(a),On.cars.push({mesh:a,T:s,kind:n,s:0,lane:0,d:0,v:20,v0:22,cool:Ne(4,12),pushV:0,pushD:0,yawOff:0,active:!0})}aa()}function y0(i){return H.LN[H.idxOf(i)]}function _0(i,e){let t=H.ZN[H.idxOf(i)],n=t===2?26:t===0?17.5:20.5,s=e.kind==="truck"?.85:1;return n*s*(.85+e.seed*.35)+(e.lane===0?-2:e.lane*1.5)}function v0(i,e){i.s=(e%H.L+H.L)%H.L;let t=y0(i.s);i.lane=Math.floor(st()*t),i.kind==="truck"&&(i.lane=0),i.d=H.laneCenter(H.idxOf(i.s),i.lane),i.seed=st(),i.v=_0(i.s,i)*.95,i.pushV=0,i.pushD=0,i.yawOff=0}function aa(){let i=Pe.traffic,e=Math.min(On.cars.length,Ps[Pe.quality].traffic);On.group.visible=i;for(let t of He.parked||[])t.visible=i;On.cars.forEach((t,n)=>{t.active=i&&n<e,t.mesh.visible=t.active;let s=60+n/e*1600-260+Ne(-15,15);Math.abs(s)<45&&(s+=110),v0(t,P.s+s),t.x=t.z=1e9})}var Jr=i=>(i=i%H.L,i>H.L/2&&(i-=H.L),i<-H.L/2&&(i+=H.L),i),Pv=ve();function M0(i){if(!Pe.traffic)return;let e=On.cars.filter(t=>t.active);for(let t of e){let n=Jr(t.s-P.s);if(n<-420||n>1500){let s=0,r;do r=P.s+(st()<.8?Ne(500,1400):Ne(-400,-260)),s++;while(s<6&&e.some(o=>o!==t&&Math.abs(Jr(o.s-r))<25));v0(t,r)}}for(let t of e){let n=y0(t.s);t.lane>=n&&(t.lane=n-1);let s=1e9,r=0;for(let f of e){if(f===t)continue;let _=Jr(f.s-t.s);_>0&&_<s&&Math.abs(f.d-t.d)<2.6&&(s=_,r=f.v)}let o=Jr(P.s-t.s),a=Math.hypot(P.vx,P.vz);o>0&&o<s&&Math.abs(P.d-t.d)<2.4&&(s=o,r=a),s-=t.T.L/2+2.5;let l=_0(t.s,t),c=4+t.v*1.3+t.v*(t.v-r)/6,h=1.4*(1-Math.pow(t.v/l,4)-Math.pow(Math.max(0,c)/Math.max(1,s),2));if(h=Mt(h,-7,1.8),t.v=Math.max(0,t.v+h*i+t.pushV*i),t.pushV*=Math.exp(-i*3),t.braking=h<-1.2,t.cool-=i,t.cool<0&&t.kind!=="truck"){t.cool=Ne(6,16);let f=t.lane+(s<40?st()<.5?1:-1:st()<.3?-1:0);if(f!==t.lane&&f>=0&&f<n){let _=H.laneCenter(H.idxOf(t.s),f);!e.some(y=>y!==t&&Math.abs(y.d-_)<2.4&&Math.abs(Jr(y.s-t.s))<22)&&!(Math.abs(P.d-_)<2.4&&Math.abs(Jr(P.s-t.s))<25)&&(t.lane=f)}}t.s=(t.s+t.v*i)%H.L;let u=H.idxOf(t.s),d=H.laneCenter(u,t.lane),p=t.d;t.d+=Mt(d-t.d,-1.6*i,1.6*i)+t.pushD*i,t.pushD*=Math.exp(-i*4);let x=H.W[u];t.d=Mt(t.d,-x/2+t.T.Wd/2+.3,x/2-t.T.Wd/2-.3),t.yawOff=Xe(t.yawOff,-Math.atan2((t.d-p)/Math.max(i,.001),Math.max(t.v,3)),.2);let v=H.at(t.s,t.d,Pv),m=Math.atan2(H.T[u*3],H.T[u*3+2]);t.mesh.position.copy(v),t.mesh.rotation.set(-Math.atan(H.T[u*3+1]/Math.hypot(H.T[u*3],H.T[u*3+2])),m+t.yawOff,0,"YXZ"),t.x=v.x,t.z=v.z,t.yaw=m}On.tailMat.emissiveIntensity=wi.night*2.2+.4,Iv()}function Iv(){let i=Math.sin(P.psi),e=Math.cos(P.psi),t=Et.halfW,n=Math.max(3,Math.round(Et.halfL*2/(t*1.6))),s=[];for(let r=0;r<n;r++)s.push([-Et.halfL+t+(Et.halfL*2-2*t)*r/(n-1),t]);for(let r of On.cars){if(!r.active)continue;let o=r.x-P.x,a=r.z-P.z;if(o*o+a*a>225)continue;let l=r.yaw,c=Math.sin(l),h=Math.cos(l),u=r.T.Wd/2,d=Math.max(2,Math.round(r.T.L/(r.T.Wd*.9)));for(let[p,x]of s){let v=P.x+i*p,m=P.z+e*p;for(let f=0;f<d;f++){let _=-r.T.L/2+u+(r.T.L-2*u)*(f/(d-1)),g=r.x+c*_,y=r.z+h*_,S=v-g,w=m-y,T=Math.hypot(S,w),C=x+u;if(T>=C||T<1e-4)continue;S/=T,w/=T;let M=C-T,b=Et.m,L=r.T.mass,G=L/(b+L);P.x+=S*M*G,P.z+=w*M*G,r.pushD+=-(S*H.R[H.idxOf(r.s)*3]+w*H.R[H.idxOf(r.s)*3+2])*M*(1-G)*30;let U=c*r.v,W=h*r.v,Z=(P.vx-U)*S+(P.vz-W)*w;if(Z<0){let se=-1.25*Z/(1/b+1/L);P.vx+=se/b*S,P.vz+=se/b*w,r.v=Math.max(0,r.v-se/L*(S*c+w*h)),r.pushD+=-se/L*(S*H.R[H.idxOf(r.s)*3]+w*H.R[H.idxOf(r.s)*3+2])*2;let R=-S*x,k=-w*x,F=p+(R*i+k*e),B=R*e-k*i,he=se*(S*i+w*e),Se=se*(S*e-w*i);P.r+=(F*Se-B*he)/Et.Iz*.5,Oe.onCrash(Math.abs(Z))}}}}}var ri=!0,be={on:ri,status:ri?"loading":"off",user:null,uid:null,name:"",chips:null,cars:["ae"],joined:!1,casino:null,drive:null,room:null,peers:new Map,offset:0,sendT:0,listeners:[],err:""},Ln=()=>{for(let i of be.listeners)try{i()}catch(e){console.error(e)}},Ji=i=>i==="mine"?!!Kn&&Ji(Kn.base):!ri||Ai(i).price===0||be.cars.includes(i);async function Lv(){if(ri)try{let i="https://www.gstatic.com/firebasejs/12.19.0/",e=l=>new URL("./"+l+new URL(import.meta.url).search,import.meta.url).href,[{initializeApp:t},n,s,r,o]=await Promise.all([import(i+"firebase-app.js"),import(i+"firebase-auth.js"),import(e("firebase-config.js")),import(e("net.js")),import(e("server-config.js"))]);be.DRIVE_URL=o.SERVER_URL.replace(/\/ws$/,"/drive");let a=n.getAuth(t(s.firebaseConfig));be.login=async()=>{let l=new n.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{await n.signInWithPopup(a,l)}catch(c){if(c&&(c.code==="auth/popup-blocked"||c.code==="auth/operation-not-supported-in-this-environment"))await n.signInWithRedirect(a,l);else throw c}},be.logout=()=>(tc(),n.signOut(a)),n.onAuthStateChanged(a,l=>{if(be.user=l,be.casino&&(be.casino.close(),be.casino=null),!l){be.status="signedout",be.uid=null,be.chips=null,be.cars=["ae"],tc(),Ln();return}be.status="connecting",Ln(),be.getToken=()=>l.getIdToken(),be.casino=r.connect({getToken:be.getToken,onReady:(c,h)=>{be.uid=h,e0(c.players&&c.players[h]),be.status="online",Ln()},onBatch:c=>{let h=!1;for(let u of c)u.type==="player"&&u.uid===be.uid&&(e0(u.p),h=!0);h&&Ln()},onStatus:(c,h)=>{!c&&be.status==="online"&&(be.status="connecting",Ln()),h&&(be.err=h,Ln())}})})}catch(i){console.error(i),be.status="error",be.err="\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F",Ln()}}function e0(i){be.joined=!!i,i&&(be.chips=i.chips,be.name=i.name||"",be.cars=["ae",...Array.isArray(i.cars)?i.cars:[]])}async function Dv(i){let e=await be.casino.call("carBuy",{car:i});be.cars=["ae",...e.cars],be.chips=e.chips,Ln()}function Of(i){if(!ri||!be.getToken)return;tc(),be.room=i,be.leaving=!1;let e;try{e=new WebSocket(be.DRIVE_URL+"?room="+encodeURIComponent(i))}catch{be.err="\u90E8\u5C4B\u306B\u3064\u306A\u304C\u3089\u306A\u304B\u3063\u305F",Ln();return}be.drive=e,be.roomState="connecting",Ln(),e.onopen=async()=>{try{let t=await be.getToken();e.send(JSON.stringify({type:"auth",token:t,name:be.name||"\u30C9\u30E9\u30A4\u30D0\u30FC",car:r0.car,paint:r0.paint}))}catch{e.close()}},e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.now&&(be.offset=Xe(be.offset||n.now-Date.now(),n.now-Date.now(),.1)),Nv(n)},e.onclose=()=>{be.drive===e&&(be.drive=null,be.roomState="off",b0(),Ln(),be.room===i&&!be.leaving&&setTimeout(()=>{be.room===i&&!be.drive&&Of(i)},2500))}}function tc(){be.leaving=!0;let i=be.drive;if(be.drive=null,be.room=null,be.roomState="off",i)try{i.close()}catch{}b0(),Ln()}function oo(i){be.drive&&be.drive.readyState===1&&be.roomState==="in"&&be.drive.send(JSON.stringify(i))}function Nv(i){if(i.type==="welcome"){be.roomState="in",be.uid=i.you;for(let e of i.peers)mf(e);i.race&&t0(i.race,!0),Ln()}else if(i.type==="join")mf(i.peer),Bt(lc(i.peer.name)+" \u304C\u6765\u305F","#9fe0ff",1.6),Ln();else if(i.type==="leave")Ef(i.uid),Ln();else if(i.type==="st"){let e=be.peers.get(i.u);e&&(e.snaps.push({t:i.now,s:i.p}),e.snaps.length>30&&e.snaps.shift())}else if(i.type==="meta"){let e=be.peers.get(i.u);e&&(e.car!==i.car||e.paint!==i.paint)&&(Ef(i.u),mf({uid:i.u,name:i.name,car:i.car,paint:i.paint}))}else i.type==="race"?t0(i.race,!1):i.type==="result"?Tf(i):i.type==="error"&&Bt(String(i.error||"\u30A8\u30E9\u30FC").slice(0,40),"#ff8a7a",2)}var lc=i=>String(i||"\u30C9\u30E9\u30A4\u30D0\u30FC").slice(0,12);function Uv(i){let[e,t]=Ut(256,64);t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.roundRect?t.roundRect(2,8,252,48,14):t.rect(2,8,252,48),t.fill(),t.fillStyle="#fff",t.font='700 32px "Zen Kaku Gothic New","Hiragino Sans",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(lc(i),128,33);let n=new rl(new Bo({map:Ot(e,!1),depthTest:!1,transparent:!0,fog:!1}));return n.scale.set(2.4,.6,1),n.renderOrder=10,n}function mf(i){if(!i||i.uid===be.uid||be.peers.has(i.uid))return;let e=Nf(i.car,i.paint||0,{noLights:!0});jt.add(e.root);let t=Uv(i.name);t.position.y=Ai(i.car).look.kind==="bus"?4:2.2,e.root.add(t),be.peers.set(i.uid,{uid:i.uid,name:lc(i.name),car:i.car,paint:i.paint||0,veh:e,snaps:[],spec:Ai(i.car).spec,x:1e9,z:1e9,yaw:0,vx:0,vz:0,s:0})}function Ef(i){let e=be.peers.get(i);e&&(p0(e.veh),be.peers.delete(i))}function b0(){for(let i of[...be.peers.keys()])Ef(i)}var Ov=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t};function Bv(i){if(!be.peers.size)return;let e=Date.now()+be.offset-140;for(let t of be.peers.values()){let n=t.snaps;if(!n.length){t.veh.root.visible=!1;continue}t.veh.root.visible=!0;let s=n[0],r=n[n.length-1];for(let g=0;g<n.length-1;g++)if(n[g].t<=e&&n[g+1].t>=e){s=n[g],r=n[g+1];break}let o;if(e>=r.t){let g=Math.min(.3,(e-r.t)/1e3);o=r.s.slice(),o[0]+=o[4]*g,o[2]+=o[5]*g}else{let g=Mt((e-s.t)/Math.max(1,r.t-s.t),0,1);o=s.s.map((y,S)=>S===3?Ov(y,r.s[3],g):Xe(y,r.s[S],g))}let[a,l,c,h,u,d,p,x,v,m]=o,f=t.veh.root;f.position.set(a,l,c),f.rotation.set(0,h,0);let _=Math.hypot(u,d);for(let g of t.veh.wheels)g.spin.rotation.x+=_/t.spec.rw*i,g.front&&(g.steer.rotation.y=p);d0(t.veh,m>.5?1:0,(m>.5?1.2:.08)+v*4.5);for(let g of t.veh.pods)g.rotation.x=m>.5?-(g.userData.open||.7):0;t.x=a,t.z=c,t.yaw=h,t.vx=u,t.vz=d,t.s=o[10]}}function Fv(i){be.roomState==="in"&&(be.sendT-=i,!(be.sendT>0)&&(be.sendT=1/12,oo({type:"st",p:[P.x,P.y,P.z,P.psi,P.vx,P.vz,P.delta,Math.min(P.rpm,19999),P.brk,$e&&$e.lightsOn?1:0,P.s,P.gear]})))}function zv(){if(!be.peers.size||Pe.ghost)return;let i=Math.sin(P.psi),e=Math.cos(P.psi),t=Et.halfL,n=Et.halfW,s=[-t+n,0,t-n];for(let r of be.peers.values()){let o=r.x-P.x,a=r.z-P.z;if(o*o+a*a>400)continue;let l=r.spec,c=Math.sin(r.yaw),h=Math.cos(r.yaw),u=l.halfW,d=Math.max(2,Math.round(l.halfL*2/(l.halfW*1.8)));for(let p of s){let x=P.x+i*p,v=P.z+e*p;for(let m=0;m<d;m++){let f=-l.halfL+u+(l.halfL*2-2*u)*(m/(d-1)),_=x-(r.x+c*f),g=v-(r.z+h*f),y=Math.hypot(_,g),S=n+u;if(y>=S||y<1e-4)continue;_/=y,g/=y;let w=S-y,T=l.m/(Et.m+l.m);P.x+=_*w*T,P.z+=g*w*T;let C=(P.vx-r.vx)*_+(P.vz-r.vz)*g;if(C<0){let M=-1.25*C/(1/Et.m+1/l.m);P.vx+=M/Et.m*_,P.vz+=M/Et.m*g;let b=p-(_*i+g*e)*n,L=-(_*e-g*i)*n;P.r+=(b*M*(_*e-g*i)-L*M*(_*i+g*e))/Et.Iz*.5,Oe.onCrash(Math.abs(C))}}}}}var An={cur:null};function t0(i,e){if(!i||!Array.isArray(i.grid))return;let t=i.grid.indexOf(be.uid);if(An.cur={id:i.id,startAt:i.startAt,laps:i.laps,grid:i.grid,me:t>=0,cross:0,done:!1,results:i.results||[],placed:!1,t:0},t<0){Bt("\u30EC\u30FC\u30B9\u304C\u59CB\u307E\u3063\u305F\uFF08\u53C2\u52A0\u306F\u6B21\u304B\u3089\uFF09","#ffb347",2.5);return}if(e&&Date.now()+be.offset>i.startAt){An.cur.me=!1;return}let n=Math.floor(t/2),s=t%2,r=H.L-45-n*11;As(r,H.laneCenter(H.idxOf(r),Math.min(s,H.LN[H.idxOf(r)]-1))),An.cur.placed=!0,Zt.init=!1,qe("results").style.display="none",Oe.state==="menu"&&uc(!0),Oe.state==="pause"&&er(!1)}function kv(){let i=An.cur;return i&&i.me&&!i.done&&Date.now()+be.offset<i.startAt}function Hv(i,e){let t=An.cur;if(!t||!t.me){qe("count").style.opacity=0;return}let n=Date.now()+be.offset,s=(t.startAt-n)/1e3,r=qe("count");s>0?(r.style.opacity=1,r.textContent=s>3?"\u307E\u3082\u306A\u304F\u30B9\u30BF\u30FC\u30C8":String(Math.ceil(s))):s>-1.2?(r.style.opacity=1,r.textContent="GO!"):r.style.opacity=0,!(s>0||t.done)&&(t.t=-s,e&&(t.cross++,t.cross>t.laps?(t.done=!0,oo({type:"fin",id:t.id,time:t.t}),Bt("\u30B4\u30FC\u30EB "+Si(t.t),"#ffb347",3)):t.cross>1&&Bt("\u30E9\u30C3\u30D7 "+(t.cross-1)+" / "+t.laps,"#fff",1.5)))}function Tf(i){let e=An.cur;if(!e||e.id!==i.id)return;e.results=i.results;let t=qe("results");t.style.display="block",t.innerHTML="";let n=document.createElement("div");n.className="rh",n.textContent=`\u30EC\u30FC\u30B9\u7D50\u679C\uFF08${i.results.length}/${i.total}\u4EBA\u30B4\u30FC\u30EB\uFF09`,t.appendChild(n),i.results.forEach((s,r)=>{let o=document.createElement("div");o.className="rr"+(s.uid===be.uid?" me":"");let a=document.createElement("b");a.textContent=r+1+"\u4F4D";let l=document.createElement("span");l.textContent=lc(s.name);let c=document.createElement("span");c.className="num",c.textContent=Si(s.time),o.append(a,l,c),t.appendChild(o)}),clearTimeout(Tf.t),Tf.t=setTimeout(()=>{t.style.display="none"},12e3)}var vn={ctx:null,on:!1,init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}let i;try{i=new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ctx=i;let e=i.createGain();e.gain.value=Pe.sound?.7:0,e.connect(i.destination),this.master=e;let t=i.createConvolver(),n=i.sampleRate*2.2,s=i.createBuffer(2,n,i.sampleRate);for(let U=0;U<2;U++){let W=s.getChannelData(U);for(let Z=0;Z<n;Z++)W[Z]=(Math.random()*2-1)*Math.pow(1-Z/n,3.2)}t.buffer=s;let r=i.createGain();r.gain.value=0,t.connect(r),r.connect(e),this.wet=r;let o=i.createGain();o.connect(e),o.connect(t),this.bus=o;let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let U=0;U<l.length;U++)l[U]=Math.random()*2-1;this.nb=a;let c=()=>{let U=i.createBufferSource();return U.buffer=a,U.loop=!0,U.start(),U},h=i.createWaveShaper(),u=new Float32Array(1024);for(let U=0;U<1024;U++){let W=U/512-1;u[U]=Math.tanh(W*2.6)}h.curve=u;let d=i.createBiquadFilter();d.type="lowpass",d.Q.value=2.2;let p=i.createGain();p.gain.value=0;let x=i.createGain();x.gain.value=.35;let v=(U,W)=>{let Z=i.createOscillator();Z.type=U;let X=i.createGain();return X.gain.value=W,Z.connect(X),X.connect(x),Z.start(),Z};this.o1=v("sawtooth",.55),this.o2=v("square",.35),this.o3=v("sawtooth",.22),this.o4=v("triangle",.4),x.connect(h),h.connect(d),d.connect(p),p.connect(o),this.elp=d,this.eg=p;let m=c(),f=i.createBiquadFilter();f.type="bandpass",f.Q.value=1.2;let _=i.createGain();_.gain.value=0,m.connect(f),f.connect(_),_.connect(o),this.ibp=f,this.ig=_;let g=c(),y=i.createBiquadFilter();y.type="bandpass",y.Q.value=7,y.frequency.value=1150;let S=i.createBiquadFilter();S.type="bandpass",S.Q.value=9,S.frequency.value=1750;let w=i.createGain();w.gain.value=0,g.connect(y),g.connect(S),y.connect(w),S.connect(w),w.connect(o),this.tg=w,this.t1=y,this.t2=S;let T=c(),C=i.createBiquadFilter();C.type="lowpass",C.frequency.value=700;let M=i.createGain();M.gain.value=0,T.connect(C),C.connect(M),M.connect(o),this.wg=M;let b=c(),L=i.createBiquadFilter();L.type="lowpass",L.frequency.value=110;let G=i.createGain();G.gain.value=0,b.connect(L),L.connect(G),G.connect(o),this.rg=G,this.on=!0},burst(i,e,t,n="lowpass"){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();r.buffer=this.nb;let o=s.createBiquadFilter();o.type=n,o.frequency.value=e;let a=s.createGain(),l=s.currentTime;a.gain.setValueAtTime(t,l),a.gain.exponentialRampToValueAtTime(.001,l+i),r.connect(o),o.connect(a),a.connect(this.bus),r.start(l,Math.random()),r.stop(l+i+.05)},shift(){this.burst(.08,900,.25,"bandpass")},crash(i){this.burst(.5+Math.min(i,20)*.03,600,Math.min(1.2,.15+i*.06)),this.burst(.2,2500,Math.min(.5,i*.03),"highpass")},pop(){this.burst(.07,700+Math.random()*500,.5+Math.random()*.4)},setMute(i){this.master&&(this.master.gain.value=i?0:.7)},update(i,e){if(!this.on)return;let t=this.ctx.currentTime,n=.04,s=P.rpm,r=s/60*Et.cyl/2,o=s/Et.redline;this.o1.frequency.setTargetAtTime(r,t,.012),this.o2.frequency.setTargetAtTime(r*.5,t,.012),this.o3.frequency.setTargetAtTime(r*2.01,t,.012),this.o4.frequency.setTargetAtTime(r*1.5,t,.012);let a=P.thr;this.elp.frequency.setTargetAtTime(280+a*2600+o*2400,t,n),this.eg.gain.setTargetAtTime(.16+a*.3+o*.18-(P.limiter>0?.15:0),t,.02),this.ibp.frequency.setTargetAtTime(r*3.2,t,n),this.ig.gain.setTargetAtTime(a*o*.22,t,n);let l=Math.hypot(P.vx,P.vz);this.tg.gain.setTargetAtTime(P.skid*.32,t,.05),this.t1.frequency.setTargetAtTime(950+P.slipR*500,t,.1),this.t2.frequency.setTargetAtTime(1600+P.slipF*600,t,.1),this.wg.gain.setTargetAtTime(Math.min(.5,(l/55)**2*.35),t,.1),this.rg.gain.setTargetAtTime(Math.min(.6,l*.012),t,.1),this.wet.gain.setTargetAtTime(e*.55,t,.2),this._lastThr>.7&&P.thr<.3&&o>.68&&Et.m<5e3&&Math.random()<.6&&(this.pop(),setTimeout(()=>this.pop(),70+Math.random()*90)),this._lastThr=P.thr}},la={day:{sun:[-.38,.84,.4],sunCol:16773600,sunI:3.6,hs:14017263,hg:7037525,hI:.95,top:3042754,hor:12901359,bot:6975344,sky:16773328,size:35e-5,stars:0,glow:0,fog:12176345,fogD:21e-5,exp:.95,night:0,lamps:.04,win:0,lit:.12,bloom:.1,clouds:.75,moon:0,env:1,shadow:!0},dusk:{sun:[-.93,.075,.36],sunCol:16752990,sunI:2.6,hs:8158896,hg:3811876,hI:.75,top:1912670,hor:16750168,bot:2761256,sky:16747072,size:7e-4,stars:.12,glow:.12,fog:10517620,fogD:27e-5,exp:1.05,night:.55,lamps:.75,win:.6,lit:.55,bloom:.45,clouds:.65,moon:0,env:.9,shadow:!0},night:{sun:[.32,.72,-.5],sunCol:9347792,sunI:.22,hs:1844546,hg:789002,hI:.42,top:132364,hor:1448492,bot:460554,sky:10531032,size:12e-5,stars:1,glow:.32,fog:1053468,fogD:3e-4,exp:1.25,night:1,lamps:1,win:1,lit:1,bloom:.55,clouds:0,moon:1,env:.55,shadow:!1}},wi={night:1,tunnelF:0},nn,Ei,nc=[],Rn,sa,ic,Yl=null;function Gv(){nn=new Wr(16777215,3),nn.castShadow=!0,nn.shadow.bias=-4e-4,nn.shadow.normalBias=.04,jt.add(nn,nn.target),Ei=new Tl(12375024,6116680,1),jt.add(Ei);for(let i=0;i<8;i++){let e=new Ks(16757866,0,42,1.05,.75,1.5);e.visible=!1,e.shadow.mapSize.set(512,512),e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.05,jt.add(e,e.target),nc.push(e)}}function S0(){let i=Ps[Pe.quality];$e&&$e.headL.forEach((e,t)=>{e.castShadow=i.headShadow&&t===0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.5,e.shadow.camera.far=80,e.shadow.bias=-6e-4,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function Bf(){let i=Ps[Pe.quality];rn.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pr)),rn.shadowMap.type=i.soft?Pl:Cl,nn.shadow.mapSize.set(i.shadow,i.shadow),nn.shadow.map&&(nn.shadow.map.dispose(),nn.shadow.map=null);let e=i.shadow>=4096?115:i.shadow>=2048?95:70;Object.assign(nn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:1200}),nn.shadow.camera.updateProjectionMatrix(),nn.userData.ext=e,nc.forEach((t,n)=>{t.visible=n<i.lampLights,t.castShadow=n<i.lampShadows,t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),S0(),pt.far=i.far,pt.updateProjectionMatrix(),jt.fog&&(jt.fog.density=la[Pe.tod].fogD*(i.far<3e3?1.5:1)),Wv(),rc(),On.cars.length&&aa(),rn.shadowMap.needsUpdate=!0,jt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.needsUpdate=!0)})}var Vv={uniforms:{tDiffuse:{value:null},uAmt:{value:.35},uAb:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmt, uAb; varying vec2 vUv;
    void main(){ vec2 c = vUv-0.5; float r = dot(c,c);
      vec3 col; col.r = texture2D(tDiffuse, vUv - c*uAb*r).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*uAb*r).b;
      col *= 1.0 - uAmt*smoothstep(0.08, 0.6, r);
      gl_FragColor = vec4(col,1.0); }`};function Wv(){let i=Ps[Pe.quality];if(Rn&&(Rn.renderTarget1.dispose(),Rn.renderTarget2.dispose(),Rn=null),!i.bloom)return;let e=new yn(innerWidth,innerHeight,{type:Wn,samples:i.aa?4:0,stencilBuffer:!0});Rn=new kl(rn,e),Rn.addPass(new Hl(jt,pt)),sa=new Yr(new Ee(innerWidth/2,innerHeight/2),.5,.45,1.6),Rn.addPass(sa),ic=new qr(Vv),Rn.addPass(ic),Rn.addPass(new Gl),sa.strength=la[Pe.tod].bloom}function ra(){let i=la[Pe.tod],e=ve(...i.sun).normalize();nn.userData.dir=e,nn.color.set(i.sunCol),nn.intensity=i.sunI,nn.castShadow=i.shadow,Ei.color.set(i.hs),Ei.groundColor.set(i.hg),Ei.userData.base=i.hI,Ei.userData.col=new Ce(i.hs);let t=sn.mat.uniforms;t.uTop.value.set(i.top),t.uHor.value.set(i.hor),t.uBot.value.set(i.bot),t.uSunDir.value.copy(e),t.uSunCol.value.set(i.sky),t.uSunSize.value=i.size,t.uStars.value=i.stars,t.uGlow.value=i.glow,t.uMoon.value=i.moon,t.uClouds.value=i.clouds,jt.fog=new sl(i.fog,i.fogD*(Ps[Pe.quality].far<3e3?1.5:1)),rn.toneMappingExposure=i.exp,wi.night=i.night;let n=He.mats;n.lampHead.color.setScalar(.15+i.lamps*.85),n.pool.opacity=i.lamps*.55,n.city.emissiveIntensity=i.win*.9,n.reflector.color.setRGB(.6+i.night*1.6,.35+i.night*.8,.02),n.cableLight.color.setScalar(.3+i.lamps*2.5),n.line.emissive.setScalar(.02+i.night*.05),He.uniforms.uLit.value=i.lit,He.uniforms.uWin.value=i.win*.85,(He.signMats||[]).forEach(s=>{s.emissiveMap=s.map,s.emissiveIntensity=i.night*.32,s.needsUpdate=!0}),sn.envLights.visible=i.night>.3,sn.envLights.children.forEach(s=>{s.material.color.setRGB(3,1.8,.9).multiplyScalar(i.night)}),Yl&&Yl.dispose(),Yl=sn.pmrem.fromScene(sn.envScene,.02,.1,1e3),jt.environment=Yl.texture,jt.environmentIntensity=i.env,sa&&(sa.strength=i.bloom),$e&&($e.lightsAuto=i.night>.3),He.paGlass&&(He.paGlass.emissiveIntensity=.15+i.win*1.3),He.vend&&(He.vend.material.emissiveIntensity=.15+i.night*1.4),He.paLights&&(He.paLights.emissiveIntensity=i.night*2.2);for(let s of He.glowMats||[])s.emissiveIntensity=.08+i.win*1.3}var sc=class{constructor(e,t,n){this.max=e,this.i=0;let s=new Pt;this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.dur=new Float32Array(e).fill(1),this.size=new Float32Array(e),this.grow=new Float32Array(e),s.setAttribute("position",new kt(this.pos,3)),s.setAttribute("aLife",new kt(this.life,1)),s.setAttribute("aSize",new kt(this.size,1)),this.mat=new en({transparent:!0,depthWrite:!1,blending:n?Hs:hs,fog:!0,uniforms:{uCol:{value:new Ce(n?16752704:12567236)},uScale:{value:innerHeight/2},uLight:{value:1},...Ge.fog},vertexShader:`attribute float aLife; attribute float aSize; varying float vL; uniform float uScale;
        #include <fog_pars_vertex>
        void main(){ vL = aLife; vec4 mvPosition = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mvPosition; gl_PointSize = aLife > 0.0 ? aSize*uScale/(-mvPosition.z) : 0.0;
        #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uCol; uniform float uLight; varying float vL;
        #include <fog_pars_fragment>
        void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); if(r>0.5) discard; float a = smoothstep(0.5,0.0,r) * vL;
        gl_FragColor = vec4(uCol*uLight, a*${n?"1.0":"0.38"});
        #include <fog_fragment>
        }`}),this.pts=new zr(s,this.mat),this.pts.frustumCulled=!1,jt.add(this.pts)}emit(e,t,n,s,r,o,a,l,c=1){let h=this.i=(this.i+1)%this.max;this.pos.set([e,t,n],h*3),this.vel.set([s,r,o],h*3),this.life[h]=1,this.dur[h]=l,this.size[h]=a,this.grow[h]=c}update(e,t=0){for(let s=0;s<this.max;s++){if(this.life[s]<=0)continue;this.life[s]-=e/this.dur[s],this.vel[s*3+1]-=t*e;let r=Math.exp(-e*1.5);this.vel[s*3]*=r,this.vel[s*3+2]*=r,this.pos[s*3]+=this.vel[s*3]*e,this.pos[s*3+1]+=this.vel[s*3+1]*e,this.pos[s*3+2]+=this.vel[s*3+2]*e,this.size[s]+=this.grow[s]*e}let n=this.pts.geometry;n.attributes.position.needsUpdate=n.attributes.aLife.needsUpdate=n.attributes.aSize.needsUpdate=!0}},pn={max:2400,i:0,last:[null,null]};function Xv(){pn.mesh=new Xs(new St(.2,1).rotateX(-Math.PI/2),new Xt({color:0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),pn.max);let i=new Ht;i.scale.set(0,0,0),i.updateMatrix();for(let e=0;e<pn.max;e++)pn.mesh.setMatrixAt(e,i.matrix);pn.mesh.frustumCulled=!1,jt.add(pn.mesh),pn.o=new Ht}function qv(i,e){let t=pn.last[i];if(!(t&&e.distanceTo(t)<.45)){if(t&&e.distanceTo(t)<2.5){let n=pn.o;n.position.copy(t).lerp(e,.5),n.position.y+=.02,n.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0),n.scale.set(1,1,e.distanceTo(t)+.04),n.updateMatrix(),pn.mesh.setMatrixAt(pn.i,n.matrix),pn.i=(pn.i+1)%pn.max,pn.mesh.instanceMatrix.needsUpdate=!0}pn.last[i]=e.clone()}}var $e=null,ao,cc,Oe={state:"loading",camMode:0,shake:0,lightsManual:null,lap:{t:0,running:!1,best:null,last:null,sec:[],bestSec:[],cp:0},drift:{cur:0,mul:1,t:0,idle:0,total:0,best:0},prevS:0,msgT:0,zone:-1,wrong:0,time:0,onCrash(i){i>2&&(Oe.shake=Math.min(1,Oe.shake+i*.05),vn.crash(i)),i>4&&Oe.drift.cur>0&&(Oe.drift.cur=0,Oe.drift.mul=1,Oe.drift.t=0,Bt("\u30C9\u30EA\u30D5\u30C8\u5931\u6557","#ff6b5b"))}};function Bt(i,e="#fff",t=1.8){let n=qe("msg");n.textContent=i,n.style.color=e,n.style.opacity=1,Oe.msgT=t}var Si=i=>{if(i==null)return"--:--.---";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)},_n={};addEventListener("keydown",i=>{if(i.repeat){_n[i.code]=!0;return}if(_n[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),Oe.state==="run")(i.code==="KeyE"||i.code==="ShiftLeft")&&lo(1),(i.code==="KeyQ"||i.code==="ControlLeft")&&lo(-1),i.code==="KeyC"&&(Oe.camMode=(Oe.camMode+1)%4),i.code==="KeyH"&&oa(),i.code==="KeyR"&&Yv(),i.code==="KeyT"&&Af(),i.code==="KeyM"&&(Pe.sound=!Pe.sound,vn.setMute(!Pe.sound),di()),i.code==="KeyF"&&hc(),(i.code==="Escape"||i.code==="KeyP")&&er(!0);else if(Oe.state==="pause"&&(i.code==="Escape"||i.code==="KeyP"))er(!1);else if(Oe.state==="photo"){if(qe("shot").classList.contains("on")){i.code==="Escape"&&zf();return}(i.code==="Escape"||i.code==="KeyF")&&w0(),(i.code==="Space"||i.code==="Enter")&&Ff(),i.code==="KeyH"&&oa(),i.code==="KeyT"&&Af(),i.code==="KeyU"&&qe("photo").classList.toggle("clean")}});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});function lo(i){if(Pe.trans==="mt"){if(P.gear+i===1&&i<0&&P.u>2)return;wf(i)}}function oa(){let i=$e.lightsOn;Oe.lightsManual=!i}function Af(){let i=["day","dusk","night"];Pe.tod=i[(i.indexOf(Pe.tod)+1)%3],Oe.lightsManual=null,ra(),di(),Hf(),Bt({day:"\u663C",dusk:"\u5915\u65B9",night:"\u591C"}[Pe.tod])}function Yv(){let i=P.s;As(i+2,H.laneCenter(H.idxOf(i),0)),Bt("\u30EA\u30BB\u30C3\u30C8"),Oe.drift.cur=0}var zt={steer:0,gas:0,brk:0,hb:0,active:!1,sid:null,sx:0};function Kv(){let i=qe("steerzone"),e=qe("steerknob");i.addEventListener("pointerdown",s=>{zt.sid=s.pointerId,zt.sx=s.clientX,i.setPointerCapture(s.pointerId),e.style.left=s.clientX+"px",e.style.bottom=innerHeight-s.clientY+"px"}),i.addEventListener("pointermove",s=>{s.pointerId===zt.sid&&(zt.steer=Mt((zt.sx-s.clientX)/90,-1,1),e.style.transform=`translate(calc(-50% + ${-zt.steer*60}px),50%)`)});let t=s=>{s.pointerId===zt.sid&&(zt.sid=null,zt.steer=0,e.style.transform="translate(-50%,50%)")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);let n=(s,r,o)=>{let a=qe(s);a.addEventListener("pointerdown",c=>{c.preventDefault(),a.classList.add("dn"),r();try{a.setPointerCapture(c.pointerId)}catch{}});let l=c=>{a.classList.remove("dn"),o&&o()};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l)};n("t_gas",()=>zt.gas=1,()=>zt.gas=0),n("t_brk",()=>zt.brk=1,()=>zt.brk=0),n("t_hb",()=>zt.hb=1,()=>zt.hb=0),n("t_up",()=>lo(1)),n("t_dn",()=>lo(-1)),n("t_cam",()=>Oe.camMode=(Oe.camMode+1)%4),n("t_pause",()=>er(!0)),n("t_light",()=>oa()),n("t_photo",()=>hc())}var vt={yaw:0,pitch:.18,dist:6,prev:"run",ptr:new Map,pinch:0,url:null,blob:null};function hc(){if(Oe.state!=="run"&&Oe.state!=="pause")return;vt.prev="run",Oe.state==="pause"&&(qe("menu").style.display="none"),Oe.state="photo";let i=$e.C.look;vt.yaw=P.psi+.75,vt.pitch=.16,vt.dist=2.6+i.L*.9,qe("hud").classList.remove("on"),qe("touch").classList.remove("on"),qe("photo").classList.add("on");for(let e in _n)_n[e]=!1;zt.gas=zt.brk=zt.hb=0,zt.sid=null,zt.steer=0,vn.ctx&&!be.peers.size&&vn.ctx.suspend()}function w0(){Oe.state==="photo"&&(zf(),qe("photo").classList.remove("on"),qe("hud").classList.add("on"),a0&&qe("touch").classList.add("on"),Oe.state="run",Zt.init=!1,vn.ctx&&Pe.sound&&vn.ctx.resume())}function Zv(){let i=qe("photo");i.addEventListener("pointerdown",t=>{if(t.target===i){try{i.setPointerCapture(t.pointerId)}catch{}vt.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now()}),vt.pinch=0}}),i.addEventListener("pointermove",t=>{let n=vt.ptr.get(t.pointerId);if(n){if(vt.ptr.size===1)vt.yaw-=(t.clientX-n.x)*.008,vt.pitch=Mt(vt.pitch+(t.clientY-n.y)*.005,-.05,1.35);else if(vt.ptr.size===2){let[s,r]=[...vt.ptr.values()],o=Object.assign({},n);n.x=t.clientX,n.y=t.clientY;let a=Math.hypot(s.x-r.x,s.y-r.y);vt.pinch&&(vt.dist=Mt(vt.dist*vt.pinch/Math.max(a,1),2.2,22)),vt.pinch=a;return}n.x=t.clientX,n.y=t.clientY}});let e=t=>{let n=vt.ptr.get(t.pointerId);n&&t.type==="pointerup"&&vt.ptr.size===1&&i.classList.contains("clean")&&Math.hypot(t.clientX-n.x0,t.clientY-n.y0)<8&&performance.now()-n.t0<350&&i.classList.remove("clean"),vt.ptr.delete(t.pointerId),vt.pinch=0};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("wheel",t=>{t.preventDefault(),vt.dist=Mt(vt.dist*Math.exp(t.deltaY*.0015),2.2,22)},{passive:!1}),qe("p_back").onclick=()=>w0(),qe("p_light").onclick=()=>oa(),qe("p_tod").onclick=()=>Af(),qe("p_hud").onclick=()=>i.classList.add("clean"),qe("p_shoot").onclick=()=>Ff(),qe("s_close").onclick=()=>zf(),qe("s_save").onclick=()=>Jv(),qe("photobtn").onclick=()=>hc()}function E0(){let i=$e.root.position,e=$e.C.look,t=(e.H||1.3)*.42,n=Math.cos(vt.pitch),s=vt.dist,r=Math.sin(vt.yaw),o=Math.cos(vt.yaw),a=n*s,l=i.y+t+Math.sin(vt.pitch)*s,c={i:0,f:0,s:0,d:0,y:0},h=H.idxOf(P.s),u=d=>{if(H.LOT&&Zn(H.LOT.poly8,i.x+r*d,i.z+o*d))return!0;H.project(i.x+r*d,i.z+o*d,h,c);let p=c.i,x=c.d<0?H.W[p]/2+H.PADL[p]-.6:H.W[p]/2-.6;return Math.abs(c.d)<=x||l>c.y+5||H.TUN[p]&&!1};if(!u(a)){let d=0,p=a;for(let x=0;x<10;x++){let v=(d+p)/2;u(v)?d=v:p=v}a=d}pt.position.set(i.x+r*a,l,i.z+o*a),pt.position.y=Math.max(pt.position.y,i.y+.25),pt.lookAt(i.x,i.y+t,i.z),pt.clearViewOffset(),pt.fov=38,pt.updateProjectionMatrix()}function $v(){Rn?Rn.render():rn.render(jt,pt)}function Ff(){if(Oe.state!=="photo"||qe("shot").classList.contains("on"))return;let i=rn.getPixelRatio(),e=Math.min(2,Math.max(i,window.devicePixelRatio||1)),t=e!==i;t&&(rn.setPixelRatio(e),rc()),E0(),$v(),Pf.toBlob(s=>{if(t&&(rn.setPixelRatio(i),rc()),!s){Bt("\u64AE\u5F71\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F","#ff6b5b");return}vt.blob=s,vt.url&&URL.revokeObjectURL(vt.url),vt.url=URL.createObjectURL(s),qe("shotimg").src=vt.url,qe("shot").classList.add("on"),qe("s_save").hidden=!1,qe("s_save").textContent="\u4FDD\u5B58\u3059\u308B"},"image/jpeg",.92);let n=qe("flash");n.style.transition="none",n.style.opacity=.85,requestAnimationFrame(()=>{n.style.transition="opacity .35s",n.style.opacity=0}),vn.shutter&&vn.shutter()}function zf(){qe("shot").classList.remove("on")}function n0(){let i=new Date,e=t=>String(t).padStart(2,"0");return"shutoko_"+i.getFullYear()+e(i.getMonth()+1)+e(i.getDate())+"_"+e(i.getHours())+e(i.getMinutes())+e(i.getSeconds())+".jpg"}async function Jv(){if(!vt.blob)return;let i=qe("s_save");if(window.claude&&window.claude.use)try{let e=await window.claude.use("downloads");if(e){await e.save({filename:n0(),data:vt.blob}),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F";return}}catch(e){let t=e&&e.code;if(t==="declined")return;if(t==="rate_limited"){i.textContent="\u5C11\u3057\u5F85\u3063\u3066\u3082\u3046\u4E00\u5EA6";return}if(t==="host_unavailable"){i.hidden=!0,qe("stip").textContent="\u3053\u306E\u30A2\u30D7\u30EA\u3067\u306F\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u753B\u50CF\u3092\u9577\u62BC\u3057\u3059\u308B\u304B\u3001\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044";return}}try{let e=document.createElement("a");e.href=vt.url,e.download=n0(),document.body.appendChild(e),e.click(),e.remove(),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F"}catch{i.hidden=!0,qe("stip").textContent="\u753B\u50CF\u3092\u9577\u62BC\u3057\u3057\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044"}}var i0={prev:[]},gf=0;function jv(i){let e=_n.ArrowUp||_n.KeyW?1:0,t=_n.ArrowDown||_n.KeyS?1:0,n=_n.Space?1:0,s=_n.ArrowLeft||_n.KeyA?1:0,r=_n.ArrowRight||_n.KeyD?1:0,o=s-r;gf+=Mt(o-gf,-i*(o===0?6:4.2),i*(o===0?6:4.2));let a=gf,l=!1,c=navigator.getGamepads?navigator.getGamepads():[];for(let h of c){if(!h)continue;let u=h.axes[0]||0;Math.abs(u)>.08&&(a=-Math.sign(u)*Math.pow((Math.abs(u)-.08)/.92,1.4),l=!0);let d=v=>h.buttons[v]?h.buttons[v].value||(h.buttons[v].pressed?1:0):0;e=Math.max(e,d(7)),t=Math.max(t,d(6)),n=Math.max(n,d(1)>.5?1:0,d(2)>.5?1:0);let p=i0.prev,x=v=>d(v)>.5&&!(p[v]>.5);x(5)&&lo(1),x(4)&&lo(-1),x(3)&&(Oe.camMode=(Oe.camMode+1)%4),x(9)&&er(!0),x(0)&&Pe.trans,x(12)&&oa(),i0.prev=h.buttons.map(v=>v.value||(v.pressed?1:0));break}return(zt.sid!=null||zt.gas||zt.brk)&&(zt.sid!=null&&(a=zt.steer,l=!0),e=Math.max(e,zt.gas),t=Math.max(t,zt.brk),n=Math.max(n,zt.hb)),n=Math.max(n,zt.hb),{thr:e,brk:t,hb:n,steer:a,analog:l}}var Zt={yaw:0,pos:ve(),look:ve(),fov:62,init:!1},In=ve(),Qo=ve(),Qv={i:0,f:0,s:0,d:0,y:0};function eM(i){let e=Math.hypot(P.vx,P.vz),t=ve(Math.sin(P.psi),0,Math.cos(P.psi)),n=$e.root.position;if(Oe.state==="photo"&&!window.__CAMO){E0();return}if(window.__CAMP){let p=window.__CAMP;pt.position.set(p[0],p[1],p[2]),pt.lookAt(p[3],p[4],p[5]),pt.fov=p[6]||50,pt.updateProjectionMatrix();return}if(window.__CAMO){let p=window.__CAMO,x=Math.sin(P.psi),v=Math.cos(P.psi);pt.position.set(n.x+v*p[0]+x*p[2],n.y+p[1],n.z-x*p[0]+v*p[2]),pt.lookAt(n.x,n.y+.6,n.z),pt.fov=p[3]||40,pt.updateProjectionMatrix();return}if(Oe.state==="menu"){let p=P.psi+.7+Math.sin(performance.now()/1e3*.15)*.9,x=$e.C.look,v=2.8+x.L*.82;Zt.pos.set(n.x+Math.sin(p)*v,n.y+.6+(x.H||1.3)*.5,n.z+Math.cos(p)*v),pt.position.copy(Zt.pos),pt.lookAt(n.x,n.y+(x.H||1.3)*.4,n.z),pt.fov=42;let m=innerWidth,f=innerHeight;m>700?pt.setViewOffset(m,f,-m*.2,0,m,f):pt.clearViewOffset(),pt.updateProjectionMatrix(),Zt.init=!1;return}let r=(e>4?Math.atan2(P.vx,P.vz):P.psi)-P.psi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let o=P.psi+(P.u>-1?r*.45:0)+(P.u<-1?Math.PI:0);Zt.init||(Zt.yaw=o,Zt.init=!0);let a=o-Zt.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;Zt.yaw+=a*(1-Math.exp(-i*(Oe.camMode>=2?30:6)));let l=ve(Math.sin(Zt.yaw),0,Math.cos(Zt.yaw)),c=60,h=ve(0,1,0),u=-Math.atan(P.grade);if(Oe.camMode===0||Oe.camMode===1){let p=$e.C.look,x=p.L,v=p.H||p.gh.roof,m=(Oe.camMode===0?3.3:5.5)+x*.55,f=(Oe.camMode===0?1:1.9)+v*.56;In.copy(n).addScaledVector(l,-m),In.y=n.y+f+P.grade*m*-1;let _=H.project(In.x,In.z,P.ti,Qv),g=H.W[_.i],y=g/2+.2,S=-g/2-H.PADL[_.i]-.2;if(H.SEP1[_.i]>0){let M=-g/2,b=H.SEP0[_.i],L=H.SEP1[_.i];P.d>M-(b+L)/2?S=Math.max(S,M-b+.1):y=Math.min(y,M-L-.1)}let w=P.inLot?0:_.d>y?_.d-y:_.d<S?_.d-S:0;w&&(In.x-=H.R[_.i*3]*w,In.z-=H.R[_.i*3+2]*w);let T=P.inLot?H.LOT.y:_.y-H.surfDrop(_.i,Math.min(_.d-w,P.d));In.y=Math.max(In.y,T+1),H.TUN[_.i]&&(In.y=Math.min(In.y,_.y+5.4));let C=1-Math.exp(-i*12);Zt.pos.lerp(In,C),Zt.pos.distanceTo(In)>30&&Zt.pos.copy(In),Qo.copy(n).addScaledVector(t,2.5+x*.1),Qo.y+=.5+v*.35,Zt.look.copy(Qo),c=58+Math.min(e*3.6,220)*.075}else{let p=$e.C.look,x=p.kind==="bus",v=Oe.camMode===2?[0,x?1.2:.55,p.L/2+.1]:Uf(p),m=$e.body.getWorldQuaternion(new Gn);In.set(...v).applyQuaternion(m).add(n),Zt.pos.copy(In),Qo.set(0,v[1]-.08,30).applyQuaternion(m).add(n),Zt.look.copy(Qo),c=Oe.camMode===2?66+e*.12:70}pt.position.copy(Zt.pos);let d=Oe.shake*.25+Math.min(1,e/70)*.012;pt.position.x+=(Math.random()-.5)*d,pt.position.y+=(Math.random()-.5)*d,pt.lookAt(Zt.look),Oe.camMode===3&&pt.rotateZ(-$e.body.rotation.z*.6),Oe.shake*=Math.exp(-i*5),Zt.fov=Xe(Zt.fov,c,1-Math.exp(-i*3)),pt.fov=Zt.fov,pt.updateProjectionMatrix(),$e.body.visible=Oe.camMode!==3||!0}var ea=ve();function tM(i){let e=$e.root;e.position.set(P.x,P.y,P.z),e.rotation.set(-Math.atan(P.grade),P.psi,0,"YXZ"),$e.body.rotation.z=Xe($e.body.rotation.z,Mt(P.ay*(Et.m>5e3?.011:.0075),-.08,.08),1-Math.exp(-i*6)),$e.body.rotation.x=Xe($e.body.rotation.x,Mt(-P.ax*.0045,-.05,.05),1-Math.exp(-i*6)),$e.body.position.y=-Math.abs($e.body.rotation.z)*.3;for(let a of $e.wheels)a.spin.rotation.x+=(a.front?P.wf:P.wr)*i,a.front&&(a.steer.rotation.y=P.delta);$e.ck&&Mv($e.ck,P.rpm,Math.hypot(P.vx,P.vz)*3.6,P.delta,Oe.camMode===3&&Oe.state!=="photo");let t=wi.tunnelF>.5,n=Oe.lightsManual!=null?Oe.lightsManual:$e.lightsAuto||t,s=$e.pods.length>0;$e.lightsOn=n,$e.popAngle=Xe($e.popAngle,n?1:0,1-Math.exp(-i*7));for(let a of $e.pods)a.rotation.x=-(a.userData.open||.7)*$e.popAngle;let r=s?Yn(.75,1,$e.popAngle):n?1:0;$e.headL.forEach(a=>{a.intensity=r*150,a.visible=r>.01}),d0($e,r,(n?1.2:.08)+P.brk*4.5),$e.M.rev.emissiveIntensity=P.gear===0?2.5:0,$e.tailGlow&&($e.tailGlow.intensity=((n?1:0)+P.brk*3)*(.2+wi.night)*.6);let o=Math.hypot(P.vx,P.vz);if(P.skid>.25&&o>3){let a=Math.sin(P.psi),l=Math.cos(P.psi),c=$e.C.look,h=c.zc-c.wb/2,u=c.trR/2;for(let[d,p]of[[0,u],[1,-u]])ea.set(P.x+l*p+a*h,P.y+.02,P.z-a*p+l*h),qv(d,ea),P.slipR>.25&&Math.random()<P.skid*.9&&ao.emit(ea.x,ea.y+.3,ea.z,P.vx*.25+Ne(-1,1),Ne(.3,1.2),P.vz*.25+Ne(-1,1),.9,Ne(1.4,2.6),3.2)}else pn.last[0]=pn.last[1]=null;if(P.wallHit>2.5){for(let a=0;a<Math.min(30,P.wallHit*3);a++)cc.emit(P.x+Ne(-1,1),P.y+.5,P.z+Ne(-1,1),P.vx*.5+Ne(-4,4),Ne(1,5),P.vz*.5+Ne(-4,4),.12,Ne(.3,.7),0);Oe.onCrash(P.wallHit)}ao.mat.uniforms.uLight.value=.25+(1-wi.night)*.75+(n?.1:0)}var jr=[];function nM(i){let e=la[Pe.tod],t=H.TUN[P.ti]?1:0;wi.tunnelF=Xe(wi.tunnelF,t,1-Math.exp(-i*2.5));let n=wi.tunnelF;Ei.intensity=Ei.userData.base*(1-.8*n)+.25*n,Ei.color.copy(Ei.userData.col).lerp(new Ce(16754784),n),jt.environmentIntensity=e.env*(1-.7*n)+.1*n;let s=nn.userData.dir,r=nn.userData.ext,o=ve(P.x+Math.sin(P.psi)*r*.45,P.y,P.z+Math.cos(P.psi)*r*.45),a=s.clone(),l=ve(0,1,0).cross(a).normalize(),c=a.clone().cross(l),h=r*2/nn.shadow.mapSize.x,u=o.dot(l),d=o.dot(c);o.addScaledVector(l,Math.round(u/h)*h-u).addScaledVector(c,Math.round(d/h)*h-d),nn.target.position.copy(o),nn.position.copy(o).addScaledVector(s,500);let p=Ps[Pe.quality].lampLights;if(p>0&&e.lamps>.3){jr.length=0;let x=He.lamps;for(let m=0;m<x.length;m++){let f=x[m],_=f.s-P.s;if(_>H.L/2&&(_-=H.L),_<-H.L/2&&(_+=H.L),_<-45||_>140)continue;let g=Math.hypot(f.p.x-P.x,f.p.z-P.z);jr.push([g,f])}jr.sort((m,f)=>m[0]-f[0]);let v=jr.length>p?jr[p][0]:200;for(let m=0;m<p;m++){let f=nc[m],_=jr[m];if(!_){f.intensity=0;continue}let g=_[1];f.position.copy(g.p),f.target.position.set(g.p.x,g.p.y-10,g.p.z),f.color.copy(g.col);let y=Mt((v-_[0])/25,0,1);f.intensity=(g.tunnel?50:170)*y*e.lamps,f.distance=g.tunnel?18:42,f.angle=g.tunnel?1.2:1.05}}else nc.forEach(x=>x.intensity=0);He.blink&&He.mats.aviation.color.setRGB(1,.08,.04).multiplyScalar(performance.now()/1e3%1.6<.8?3*(.3+wi.night):.15),mt.waterN.offset.x+=i*.004,mt.waterN.offset.y+=i*.0025,sn.mat.uniforms.uTime.value+=i,sn.mesh.position.copy(pt.position),sn.mesh.scale.setScalar(pt.far*.9),ic&&(ic.uniforms.uAb.value=Math.min(1,Math.hypot(P.vx,P.vz)/60)*.025)}function kf(){let i=Oe.lap;i.t=0,i.running=!1,i.sec=[],i.cp=0,i.best=Rs.get("best_"+(Pe.traffic?"t":"n"),null),i.bestSec=Rs.get("bestsec_"+(Pe.traffic?"t":"n"),[]);let e=Oe.drift;if(e.cur=0,e.mul=1,e.t=0,e.total=0,e.best=Rs.get("driftbest",0),Pe.mode==="ta")As(H.L-140,H.laneCenter(H.idxOf(H.L-140),0));else if(H.LOT){let t=wt.find("A",-52,-12).pts,n=Xe(t[0][0],t[1][0],.25),s=Xe(t[0][1],t[1][1],.25),r=H.project(n,s,H.LOT.ring[0],{i:0,f:0,s:0,d:0,y:0});As(r.s,r.d),P.psi=Math.atan2(t[1][0]-t[0][0],t[1][1]-t[0][1]),P.inLot=!0,P.y=H.LOT.y}else{let t=H.PAS.find(n=>n.id===Pe.pa);if(t){let n=t.sA-2,s=H.idxOf(n);As(n,-H.W[s]/2-5.7)}else As(30,H.laneCenter(H.idxOf(30),0))}Oe.prevS=P.s,Oe.zone=-1,Oe.time=0,aa()}function T0(i){Oe.time+=i;let e=P.s,t=Oe.prevS;Oe.prevS=e;let n=t>H.L-80&&e<80,s=e>H.L-80&&t<80,r=Math.hypot(P.vx,P.vz),o=H.ZN[P.ti];o!==Oe.zone&&(Oe.zone=o,qe("zone").textContent=io[o].name+"\u3000"+io[o].limit+"km/h");let a=Math.sin(P.psi)*H.T[P.ti*3]+Math.cos(P.psi)*H.T[P.ti*3+2],l=P.inLot||H.LOT&&H.ZN[P.ti]===5||P.d<-H.W[P.ti]/2-.5&&H.PADL[P.ti]>1;Oe.wrong=a<-.4&&P.u>4&&!l?Oe.wrong+i:0,Oe.wrong>1.2&&Oe.msgT<=0&&Bt("\u9006\u8D70\u3057\u3066\u3044\u307E\u3059","#ff5b4b",1);let c=Oe.lap;if(Pe.mode==="ta"&&(c.running&&(c.t+=i),n&&(c.running&&c.cp>=2?(c.sec[2]=c.t-(c.sec[0]+c.sec[1]),c.last=c.t,c.best==null||c.t<c.best?(c.best=c.t,Rs.set("best_"+(Pe.traffic?"t":"n"),c.best),c.bestSec=c.sec.slice(),Rs.set("bestsec_"+(Pe.traffic?"t":"n"),c.bestSec),Bt("\u30D9\u30B9\u30C8\u30E9\u30C3\u30D7 "+Si(c.t),"#ffb347",3)):Bt("\u30E9\u30C3\u30D7 "+Si(c.t),"#fff",2.5)):c.running||Bt("\u30BF\u30A4\u30E0\u8A08\u6E2C\u958B\u59CB","#ffb347"),c.running=!0,c.t=0,c.cp=0,c.sec=[]),s&&(c.running=!1),c.running)){let p=[H.L/3,H.L*2/3];if(c.cp<2&&e>p[c.cp]&&e<p[c.cp]+200){let x=c.t-(c.cp?c.sec[0]:0);c.sec[c.cp]=x;let v=c.bestSec[c.cp],m=c.bestSec.length===3?c.bestSec.slice(0,c.cp+1).reduce((f,_)=>f+_,0):null;if(m!=null){let f=c.t-m;Bt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+(f>=0?"+":"\u2212")+Math.abs(f).toFixed(2),f<0?"#5bff9a":"#ff8a7a")}else Bt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+Si(c.t),"#fff");c.cp++}}let h=Oe.drift,u=Math.abs(P.beta)*180/Math.PI;if(u>11&&r>8&&P.u>0)h.idle=0,h.t+=i,h.cur+=i*(u-8)*Math.min(r*3.6,160)*.06*h.mul,h.mul=Math.min(5,1+Math.floor(h.t/2)*.5);else if(h.cur>0&&(h.idle+=i,h.idle>.9)){let p=Math.round(h.cur);Pe.mode==="drift"&&(h.total+=p,p>h.best&&(h.best=p,Rs.set("driftbest",p)),p>50&&Bt("+"+p.toLocaleString()+" pt","#ffb347",1.4)),h.cur=0,h.mul=1,h.t=0}}var It={pts:[],minX:0,minZ:0,sc:1};function iM(){let i=1e9,e=-1e9,t=1e9,n=-1e9;for(let r=0;r<H.n;r+=10){let o=H.P[r*3],a=H.P[r*3+2];i=Math.min(i,o),e=Math.max(e,o),t=Math.min(t,a),n=Math.max(n,a)}let s=340/Math.max(e-i,n-t);It.sc=s,It.ox=190-(i+e)/2*s,It.oz=190-(t+n)/2*s;for(let r=0;r<H.n;r+=6)It.pts.push([H.P[r*3]*s+It.ox,H.P[r*3+2]*s+It.oz,H.ZN[r]])}function sM(){let i=qe("map"),e=i.getContext("2d");e.clearRect(0,0,380,380),e.lineCap="round",e.lineJoin="round",e.lineWidth=12,e.strokeStyle="rgba(0,0,0,.6)",e.beginPath(),It.pts.forEach((o,a)=>a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.closePath(),e.stroke();let t=["#cfd5da","#9fc1e0","#7fd1ff","#cfd5da"];e.lineWidth=6;for(let o=1;o<It.pts.length;o++){let a=It.pts[o-1],l=It.pts[o];e.strokeStyle=t[l[2]],e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(l[0],l[1]),e.stroke()}let n=It.pts[0];e.fillStyle="#fff",e.fillRect(n[0]-2,n[1]-9,4,18),e.fillStyle="#1f5fbf",e.strokeStyle="#fff",e.lineWidth=1.5;for(let o of H.PAS){let a=H.at(o.c,-14);e.fillRect(a.x*It.sc+It.ox-6,a.z*It.sc+It.oz-6,12,12),e.strokeRect(a.x*It.sc+It.ox-6,a.z*It.sc+It.oz-6,12,12)}for(let o of be.peers.values())e.fillStyle="#5bc0ff",e.beginPath(),e.arc(o.x*It.sc+It.ox,o.z*It.sc+It.oz,6,0,7),e.fill(),e.strokeStyle="#000",e.stroke();if(Pe.traffic){e.fillStyle="rgba(255,255,255,.75)";for(let o of On.cars)o.active&&(e.beginPath(),e.arc(o.x*It.sc+It.ox,o.z*It.sc+It.oz,3.2,0,7),e.fill())}let s=P.x*It.sc+It.ox,r=P.z*It.sc+It.oz;e.save(),e.translate(s,r),e.rotate(-P.psi+Math.PI),e.fillStyle="#ffb347",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-12),e.lineTo(8,9),e.lineTo(0,5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore()}function rM(){let i=qe("meter"),e=i.getContext("2d"),t=520,n=260,s=270,r=230;e.clearRect(0,0,t,t),e.fillStyle="rgba(6,8,10,.82)",e.beginPath(),e.arc(n,s,r,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=3,e.stroke();let o=Et.redline,a=Math.ceil((o+900)/1e3)*1e3,l=a<=4e3?100:250,c=Math.PI*.75,h=Math.PI*2.25,u=v=>c+(h-c)*(v/a);e.strokeStyle="#d62a20",e.lineWidth=18,e.beginPath(),e.arc(n,s,r-28,u(o),u(a)),e.stroke();for(let v=0;v<=a;v+=l){let m=u(v),f=v%1e3===0,_=f?30:14;e.strokeStyle=v>=o?"#ff5b4b":"#e8e8e2",e.lineWidth=f?5:2.5,e.beginPath(),e.moveTo(n+Math.cos(m)*(r-18),s+Math.sin(m)*(r-18)),e.lineTo(n+Math.cos(m)*(r-18-_),s+Math.sin(m)*(r-18-_)),e.stroke(),f&&(e.fillStyle="#e8e8e2",e.font='700 30px "Chakra Petch",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(v/1e3,n+Math.cos(m)*(r-72),s+Math.sin(m)*(r-72)))}e.fillStyle="rgba(232,232,226,.6)",e.font='600 18px "Chakra Petch",sans-serif',e.fillText("\xD71000 r/min",n,s+62);let d=u(Mt(P.rpm,0,a));e.strokeStyle="#ffb347",e.lineWidth=7,e.shadowColor="rgba(255,150,40,.8)",e.shadowBlur=14,e.beginPath(),e.moveTo(n-Math.cos(d)*26,s-Math.sin(d)*26),e.lineTo(n+Math.cos(d)*(r-30),s+Math.sin(d)*(r-30)),e.stroke(),e.shadowBlur=0,e.fillStyle="#222",e.beginPath(),e.arc(n,s,20,0,7),e.fill();let p=Math.round(Math.hypot(P.vx,P.vz)*3.6);e.fillStyle="#fff",e.font='700 84px "Chakra Petch",sans-serif',e.textAlign="center",e.fillText(p,n,s+128),e.font='600 22px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText("km/h",n,s+176);let x=P.gear===0?"R":P.gear===1?"N":String(P.gear-1);e.fillStyle=P.rpm>o*.93?"#ff5b4b":"#ffb347",e.font='700 64px "Chakra Petch",sans-serif',e.fillText(x,n+118,s-56),e.font='600 18px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.6)",e.fillText(Pe.trans.toUpperCase(),n+118,s-12),$e.lightsOn&&(e.fillStyle="#5bc0ff",e.fillText("LIGHT",n-118,s-12)),P.hb>.5&&(e.fillStyle="#ff5b4b",e.fillText("(P)",n-118,s-40))}function oM(){let i=qe("tl"),e=Math.hypot(P.vx,P.vz)*3.6,t=Oe.drift,n=Oe.lap,s="";Pe.mode==="ta"?(s+=`<div class="lbl">\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF${Pe.traffic?"\uFF08\u4EA4\u901A\u3042\u308A\uFF09":""}</div><div class="big num">${n.running?Si(n.t):"--:--.---"}</div>`,s+=`<div class="row"><span>\u30D9\u30B9\u30C8</span><span class="num">${Si(n.best)}</span></div><div class="row"><span>\u524D\u5468</span><span class="num">${Si(n.last)}</span></div>`,s+=`<div class="row"><span>\u30BB\u30AF\u30BF\u30FC</span><span class="num">${n.cp+(n.running?1:0)}/3</span></div>`):Pe.mode==="drift"?(s+=`<div class="lbl">\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1</div><div class="big num">${t.total.toLocaleString()} pt</div>`,s+=`<div class="row"><span>\u6700\u9AD8</span><span class="num">${t.best.toLocaleString()} pt</span></div><div class="row"><span>\u89D2\u5EA6</span><span class="num">${(Math.abs(P.beta)*57.3).toFixed(0)}\xB0</span></div>`):(s+=`<div class="lbl">\u30D5\u30EA\u30FC\u8D70\u884C</div><div class="big num">${(P.dist/1e3).toFixed(2)} km</div>`,s+=`<div class="row"><span>\u8D70\u884C\u6642\u9593</span><span class="num">${Si(Oe.time).slice(0,-2)}</span></div>`,s+=`<div class="row"><span>\u6A2AG</span><span class="num">${(Math.abs(P.ay)/9.81).toFixed(2)} G</span></div>`),An.cur&&An.cur.me&&!An.cur.done&&Date.now()+be.offset>An.cur.startAt&&(s=`<div class="lbl">\u30EC\u30FC\u30B9\uFF08${An.cur.grid.length}\u53F0\uFF09</div><div class="big num">${Si(An.cur.t)}</div><div class="row"><span>\u5468\u56DE</span><span class="num">${Math.max(0,Math.min(An.cur.cross,An.cur.laps))} / ${An.cur.laps}</span></div>`+s.replace(/<div class="lbl">.*?<\/div><div class="big num">.*?<\/div>/,"")),ri&&be.chips!=null&&(s+=`<div class="row"><span>\u30C1\u30C3\u30D7</span><span class="num">${$l(be.chips)}</span></div>`),be.roomState==="in"&&(s+=`<div class="row"><span>\u90E8\u5C4B</span><span class="num">${be.peers.size+1}\u4EBA</span></div>`),i.innerHTML=s;let r=qe("drift");t.cur>5&&(Pe.mode==="drift"||Pe.mode==="free")?(r.style.opacity=1,r.children[0].textContent=Math.round(t.cur).toLocaleString(),r.children[1].textContent="x"+t.mul.toFixed(1)+"\u3000"+(Math.abs(P.beta)*57.3).toFixed(0)+"\xB0"):r.style.opacity=0}var xf=[{k:"mode",t:"\u30E2\u30FC\u30C9",o:[["free","\u30D5\u30EA\u30FC\u8D70\u884C"],["ta","\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF"],["drift","\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1"]]},{k:"course",t:"\u30B3\u30FC\u30B9",o:Object.entries(no).map(([i,e])=>[i,e.name.replace(/（.*）/,"")+" "+e.km+"km"])},{k:"pa",t:"\u30B9\u30BF\u30FC\u30C8\u5730\u70B9",o:null},{k:"tod",t:"\u6642\u9593\u5E2F",o:[["day","\u663C"],["dusk","\u5915\u65B9"],["night","\u591C"]]},{k:"traffic",t:"\u4E00\u822C\u8ECA\uFF08CPU\uFF09",o:[[!0,"\u3042\u308A"],[!1,"\u306A\u3057\uFF08\u8CB8\u3057\u5207\u308A\uFF09"]]},{k:"trans",t:"\u30DF\u30C3\u30B7\u30E7\u30F3",o:[["at","AT"],["mt","MT\uFF08E/Q\uFF09"]]},{k:"assist",t:"\u30AB\u30A6\u30F3\u30BF\u30FC\u30A2\u30B7\u30B9\u30C8",o:[[!0,"ON"],[!1,"OFF"]]},{k:"quality",t:"\u753B\u8CEA",o:[["low","\u4F4E\uFF08iPad\uFF09"],["mid","\u4E2D"],["high","\u9AD8"]]},{k:"sound",t:"\u30B5\u30A6\u30F3\u30C9",o:[[!0,"ON"],[!1,"OFF"]]}];function di(){Rs.set("settings",Pe)}function Hf(){for(let i of["opts","opts2"]){let e=qe(i);if(e){for(let t of xf)t.k==="pa"&&(t.o=[["start","\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3"],...H.PAS.map(n=>[n.id,n.name])]);e.innerHTML=xf.map(t=>`<div class="opt"><div class="t">${t.t}</div><div class="seg">${t.o.map(([n,s],r)=>`<button data-k="${t.k}" data-i="${r}" class="${Pe[t.k]===n?"sel":""}">${s}</button>`).join("")}</div></div>`).join(""),e.onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=xf.find(a=>a.k===n.dataset.k),r=s.o[+n.dataset.i][0],o=Pe[s.k];if(Pe[s.k]=r,di(),Hf(),s.k==="tod"&&(Oe.lightsManual=null,ra()),s.k==="quality"&&o!==r&&(Bf(),Bt("\u5EFA\u7269\u306E\u91CF\u306F\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u53CD\u6620\u3055\u308C\u307E\u3059","#fff",2.5)),s.k==="traffic"&&aa(),s.k==="course"&&o!==r){Bt("\u30B3\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u307E\u3059\u2026","#fff",3),setTimeout(()=>location.reload(),300);return}(s.k==="pa"||s.k==="mode")&&Oe.state==="pause"&&Bt("\u300C\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u3084\u308A\u76F4\u3059\u300D\u3067\u53CD\u6620","#fff",2),s.k==="sound"&&vn.setMute(!r),s.k==="trans"&&r==="at"&&P.gear<2&&(P.gear=2)}}}}function er(i){i&&Oe.state!=="run"||!i&&Oe.state!=="pause"||(Oe.state=i?"pause":"run",qe("menu").style.display=i?"flex":"none",qe("mtitle").textContent=i?"\u30DD\u30FC\u30BA":"\u9996\u90FD\u9AD8\u30CA\u30A4\u30C8\u30E9\u30F3",qe("start").textContent=i?"\u518D\u958B":"\u8D70\u308A\u51FA\u3059",qe("restart").hidden=!i,qe("photobtn").hidden=!i,i&&Cf(),vn.ctx&&!be.peers.size&&(i?vn.ctx.suspend():vn.ctx.resume()))}function uc(i){if(Oe.state==="pause"){er(!1);return}vn.init(),vn.setMute(!Pe.sound),qe("menu").style.display="none",qe("hud").classList.add("on"),pt.clearViewOffset(),a0&&(qe("touch").classList.add("on"),document.body.classList.add("tm")),i!==!0?kf():aa(),Oe.state="run",Zt.init=!1,Bt(Pe.mode==="ta"?"\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u3092\u901A\u904E\u3067\u8A08\u6E2C\u958B\u59CB":Pe.mode==="drift"?"\u6ED1\u3089\u305B\u3066\u30DD\u30A4\u30F3\u30C8\u3092\u7A3C\u3052":"\u9996\u90FD\u9AD8\u3078\u3088\u3046\u3053\u305D","#fff",2.5);try{Pf.focus()}catch{}}function rc(){let i=innerWidth,e=innerHeight;rn.setSize(i,e,!1),pt.aspect=i/e,pt.updateProjectionMatrix(),Rn&&(Rn.setPixelRatio(rn.getPixelRatio()),Rn.setSize(i,e)),ao&&(ao.mat.uniforms.uScale.value=cc.mat.uniforms.uScale.value=e*rn.getPixelRatio()/2)}addEventListener("resize",rc);var s0=performance.now(),Zl=60,Kl=0;function A0(i){requestAnimationFrame(A0);let e=Math.min(.05,(i-s0)/1e3);if(s0=i,Zl=Xe(Zl,1/Math.max(e,.001),.05),Oe.state==="run"){let t=jv(e);kv()&&(t={thr:t.thr,brk:0,hb:1,steer:0,analog:!0});let n=Math.ceil(e/(1/240)),s=e/n;for(let o=0;o<n;o++)g0(s,t);x0(),zv(),M0(e);let r=Oe.prevS;T0(e),Hv(e,r>H.L-80&&P.s<80),Oe.msgT>0&&(Oe.msgT-=e,Oe.msgT<=0&&(qe("msg").style.opacity=0))}else Oe.state==="pause"&&!be.peers.size&&(e=0);$e&&Kl<=0&&(qe("t_light").classList.toggle("lit",!!$e.lightsOn),qe("p_light").classList.toggle("lit",!!$e.lightsOn)),Oe.state!=="loading"&&(Oe.state!=="run"&&Oe.msgT>0&&(Oe.msgT-=e,Oe.msgT<=0&&(qe("msg").style.opacity=0)),Bv(e),Fv(e),tM(e),eM(e),nM(e),ao.update(e,-.4),cc.update(e,9.8),vn.update(e,wi.tunnelF),Kl-=e,Oe.state==="run"&&Kl<=0&&(Kl=1/30,rM(),oM(),sM(),qe("fps").textContent=Math.round(Zl)+" fps"),Rn?Rn.render():rn.render(jt,pt))}async function aM(){try{Es(.05),await $s(),F_(),G_(),Es(.15),await $s();let i=new xt;if(jt.add(i),V_(i),Es(.35),await $s(),W_(i),Es(.5),await $s(),Y_(i),K_(i),Es(.7),await $s(),He.lamps.sort((e,t)=>e.s-t.s),Z_(),Gv(),await gv(),await dM(),Es(.75),ec){let e=document.createElement("div");e.textContent="\u8ECA\u306E3D\u30E2\u30C7\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08"+ec+"\uFF09",e.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:99;background:rgba(160,20,20,.85);color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:6px;max-width:90vw",document.body.appendChild(e),setTimeout(()=>e.remove(),15e3)}Ti(Ji(Pe.car)?Pe.car:"ae",Pe.paint,!0),ao=new sc(500,null,!1),cc=new sc(300,null,!0),Xv(),As(30,H.laneCenter(H.idxOf(30),0)),Cv(Ps.high.traffic),Es(.85),await $s(),iM(),Kv(),Zv(),Bf(),ra(),qe("tlen").textContent=(H.L/1e3).toFixed(1),qe("cname").textContent=no[si].name,Cf(),be.listeners.push(()=>{ri&&be.status==="online"&&$e&&$e.id!==Pe.car&&Ji(Pe.car)&&Ti(Pe.car,Pe.paint,!0),Cf()}),Lv(),rn.compile(jt,pt),Es(1),await $s(),qe("loading").style.display="none",Oe.state="menu",qe("start").onclick=()=>uc(),qe("restart").onclick=()=>{er(!1),kf()},document.querySelectorAll(".tabs button").forEach(e=>e.onclick=()=>lM(e.dataset.tab)),ri||(qe("tabonline").textContent="\u307F\u3093\u306A\u3067\u8D70\u308B"),requestAnimationFrame(A0),window.__ready=!0}catch(i){qe("err").textContent="\u30A8\u30E9\u30FC: "+i.message+`
`+(i.stack||""),console.error(i)}}window.addEventListener("error",i=>{let e=qe("err");e&&(e.textContent+=`
`+i.message)});window.__GAME={TRAFFIC:On,enterPhoto:hc,takeShot:Ff,PHOTO:vt,car:P,GAME:Oe,S:Pe,TR:H,NET:be,switchCar:Ti,CARS:pi,joinRoom:Of,sendDrive:oo,RACE:An,camera:pt,renderer:rn,scene:jt,PCARf:()=>$e,startGame:uc,applyTOD:ra,applyQuality:Bf,KEYS:_n,placeCarAt:As,stepCar:g0,autoShift:x0,updateTraffic:M0,updateMode:T0,resetMode:kf,setTod:i=>{Pe.tod=i,ra()},fps:()=>Zl};var r0={get car(){return bf(Pe.car)},get paint(){return Pe.car==="mine"?0:Pe.paint}},Qr=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),$l=i=>i==null?"\u2014":Math.floor(i).toLocaleString("ja-JP");function Ti(i,e=0,t){Ji(i)||(i="ae");let n=Ai(i).look;if(e=Mt(e|0,0,n.paints.length-1),(!t||Ji(Pe.car))&&(Pe.car=i,Pe.paint=e,di()),$e&&$e.id===i&&i!=="mine"){Sf($e.M.paint,n,e),be.roomState==="in"&&oo({type:"meta",car:bf(i),paint:e});return}let s=Math.hypot(P.vx,P.vz);$e&&p0($e),$e=Nf(i,e),jt.add($e.root),$e.C.look.interior||($e.ck=_v($e)),Tv(i),s>1&&(P.wr=P.wf=P.u/Et.rw,P.gear=Math.min(P.gear,Et.gears.length-1)),S0(),$e.lightsAuto=la[Pe.tod].night>.3,be.roomState==="in"&&oo({type:"meta",car:bf(i),paint:i==="mine"?0:e})}function lM(i){document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i));for(let e of["run","garage","online"])qe("p_"+e).hidden=e!==i}function cM(i){let e=i.spec,t=0;for(let s=1e3;s<=e.redline;s+=100){let r=(()=>{let o=e.torque;for(let a=1;a<o.length;a++)if(s<o[a][0])return Xe(o[a-1][1],o[a][1],(s-o[a-1][0])/(o[a][0]-o[a-1][0]));return o[o.length-1][1]})();t=Math.max(t,r*s/9549)}let n=e.drive[0]>0&&e.drive[1]>0?"4WD":e.drive[0]>0?"FF":i.look.kind==="bus"?"RR":e.wd<.5?"MR":"FR";return`\u7D04${Math.round(t*1.36)}PS\u30FB${Math.round(e.m).toLocaleString("ja-JP")}kg\u30FB${n}\u30FB${e.gears.length-2}\u901F`}function Cs(){let i=qe("wallet");ri?be.status==="online"&&be.joined?i.innerHTML=`<span>\u30AB\u30B8\u30CE\u306E\u6B8B\u9AD8</span><span class="num">${$l(be.chips)}</span>`:be.status==="online"?i.innerHTML='<span class="note">\u307E\u3060\u30AB\u30B8\u30CE\u306B\u53C2\u52A0\u3057\u3066\u306A\u3044\u3088\u3002<a href="./" style="color:#ffb347">\u30AB\u30B8\u30CE\u306E\u30DA\u30FC\u30B8</a>\u3067\u53C2\u52A0\u3059\u308B\u3068\u8ECA\u3092\u8CB7\u3048\u308B\u3002</span>':i.innerHTML='<span class="note">\u8ECA\u3092\u8CB7\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u306D\uFF08\u300C\u307F\u3093\u306A\u3067\u8D70\u308B\u300D\u30BF\u30D6\uFF09\u3002</span>':i.innerHTML='<span class="note">\u3053\u306E\u7248\u306F\u5168\u90E8\u306E\u8ECA\u3092\u8A66\u4E57\u3067\u304D\u308B\u3002\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u7248\u3067\u306F\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8CFC\u5165\u3002</span>',qe("garage").innerHTML=hM()+pi.map(n=>{let s=Ji(n.id),r=Pe.car===n.id,o;r?o='<span class="price">\u904B\u8EE2\u4E2D</span>':s?o=`<button data-sel="${n.id}">${ri?"\u4E57\u308B":"\u8A66\u4E57"}</button>`:o=`<span class="price">${$l(n.price)} \u30C1\u30C3\u30D7</span><button class="buy" data-buy="${n.id}" ${be.status==="online"&&be.joined&&be.chips>=n.price?"":"disabled"}>\u8CB7\u3046</button>`;let a=r?`<div class="paints">${n.look.paints.map((l,c)=>`<button data-paint="${c}" class="${Pe.paint===c?"sel":""}" aria-label="${Qr(l.n)}" title="${Qr(l.n)}" style="background:linear-gradient(#${l.top.toString(16).padStart(6,"0")} 55%,#${l.bot.toString(16).padStart(6,"0")} 55%)"></button>`).join("")}</div>`:"";return`<div class="gcar${r?" cur":""}"><b>${Qr(n.name)}</b><div class="act">${s&&ri&&n.price>0&&!r?'<span class="note">\u6240\u6301</span>':""}${o}</div><div class="sub">${Qr(n.sub)}</div><div class="sp">${cM(n)}</div>${a}${n.credit?'<div class="sub credit">'+n.credit+"</div>":""}</div>`}).join("");let e=qe("mine_file");e&&(e.onchange=async()=>{let n=e.files&&e.files[0];n&&(await uM(n),e.value="")});let t=qe("mine_base");t&&(t.onchange=()=>Rf({base:t.value})),qe("garage").onclick=async n=>{let s=n.target.closest("button");if(s){if(s.dataset.mine){await fM(s.dataset.mine);return}if(s.dataset.sel)Ti(s.dataset.sel,0),Cs();else if(s.dataset.paint!=null)Ti(Pe.car,+s.dataset.paint),Cs();else if(s.dataset.buy){let r=Ai(s.dataset.buy);if(s.dataset.confirm!=="1"){s.dataset.confirm="1",s.textContent=$l(r.price)+" \u3067\u8CB7\u3046\uFF1F";return}s.disabled=!0,s.textContent="\u8CFC\u5165\u4E2D\u2026";try{await Dv(r.id),Ti(r.id,0),Bt(r.name+" \u3092\u8CB7\u3063\u305F\uFF01","#ffb347",2.5)}catch(o){Bt(String(o.message||o).slice(0,40),"#ff8a7a",2.5)}Cs()}}}}function hM(){let i=Pe.mine||{},e=Pe.car==="mine",n=`<select id="mine_base" aria-label="\u6027\u80FD\u306E\u30D9\u30FC\u30B9\u306B\u3059\u308B\u8ECA">${pi.filter(r=>r.look.kind==="car"&&Ji(r.id)).map(r=>`<option value="${r.id}"${(Kn?Kn.base:i.base)===r.id?" selected":""}>${Qr(r.name)}</option>`).join("")}</select>`,s=Kn?`<div class="sub">${Qr(i.name||"")}\u3000\u6027\u80FD\u306E\u30D9\u30FC\u30B9: ${n}</div>
       <div class="mrow"><button data-mine="flip">\u524D\u5F8C\u3092\u53CD\u8EE2</button><button data-mine="rot">\u5411\u304D\u309290\xB0\u56DE\u3059</button><button data-mine="del">\u524A\u9664</button></div>`:'<div class="sub">\u81EA\u5206\u306E\u7AEF\u672B\u306B\u3042\u308B 3D \u30E2\u30C7\u30EB\uFF08.glb\uFF09\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u8D70\u308C\u308B\u3002</div>';return`<div class="gcar mine${e?" cur":""}"><b>\u81EA\u5206\u306E\u30E2\u30C7\u30EB</b><div class="act">${Kn?e?'<span class="price">\u904B\u8EE2\u4E2D</span>':'<button data-mine="use">\u4E57\u308B</button>':""}<label class="filebtn">${Kn?"\u5225\u306E\u3092\u8AAD\u307F\u8FBC\u3080":".glb \u3092\u8AAD\u307F\u8FBC\u3080"}<input id="mine_file" type="file" hidden></label></div>
    ${s}<div class="sub credit">\u30D5\u30A1\u30A4\u30EB\u306F\u3053\u306E\u7AEF\u672B\u306E\u30D6\u30E9\u30A6\u30B6\u306E\u4E2D\u3060\u3051\u306B\u4FDD\u5B58\u3055\u308C\u3001\u30B5\u30FC\u30D0\u30FC\u3084\u53CB\u9054\u306B\u306F\u9001\u3089\u308C\u306A\u3044\u3002\u53CB\u9054\u306E\u753B\u9762\u3067\u306F\u30D9\u30FC\u30B9\u306E\u8ECA\u3067\u8868\u793A\u3055\u308C\u308B\u3002\u30DB\u30A4\u30FC\u30EB\u306F\u56DE\u3089\u306A\u3044\uFF08\u30E2\u30C7\u30EB\u306E\u307E\u307E\uFF09\u3002</div></div>`}async function uM(i){if(!/\.glb$/i.test(i.name)){Bt(".glb \u30D5\u30A1\u30A4\u30EB\u3092\u9078\u3093\u3067\u306D","#ff8a7a",2.5);return}i.size>6e7&&Bt("\u30D5\u30A1\u30A4\u30EB\u304C\u5927\u304D\u3044\u306E\u3067\u91CD\u304F\u306A\u308B\u304B\u3082","#ffb347",2.5),Bt("\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026","#9fd0ff",1.5);try{let e=await i.arrayBuffer(),t=pi.filter(r=>r.look.kind==="car"&&Ji(r.id)),n={name:i.name.slice(0,40),base:Pe.mine&&t.some(r=>r.id===Pe.mine.base)?Pe.mine.base:t.some(r=>r.id===Pe.car)?Pe.car:"ae",rot:0,flip:0},s=await u0(e,n);s.w>s.len*1.15&&(n.rot=1,Lf(n)),Pe.mine=n,di(),Ti("mine",0),Cs(),Bt("\u8AAD\u307F\u8FBC\u3093\u3060\uFF01\u5411\u304D\u304C\u5909\u306A\u3089\u300C\u524D\u5F8C\u3092\u53CD\u8EE2\u300D","#ffb347",3),If.put(e).catch(()=>Bt("\u3053\u306E\u7AEF\u672B\u306B\u4FDD\u5B58\u3067\u304D\u306A\u304B\u3063\u305F\uFF08\u4ECA\u56DE\u3060\u3051\u4F7F\u3048\u308B\uFF09","#ffb347",3))}catch(e){console.warn(e),Bt("\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F: "+String(e&&e.message||e).slice(0,30),"#ff8a7a",3)}}function Rf(i){if(!oc)return;let e=Object.assign({},Pe.mine||{},i);e.base&&!Ji(e.base)&&(e.base="ae"),Lf(e),Pe.mine=e,di(),Pe.car==="mine"&&($e&&($e.id="__stale"),Ti("mine",0)),Cs()}async function fM(i){if(i==="use")Ti("mine",0),Cs();else if(i==="flip")Rf({flip:Pe.mine&&Pe.mine.flip?0:1});else if(i==="rot")Rf({rot:Pe.mine&&Pe.mine.rot?0:1});else if(i==="del"){try{await If.del()}catch{}Kn=null,oc=null,delete so[Mf],delete Pe.mine,Pe.car==="mine"&&Ti("ae",0),di(),Cs()}}async function dM(){if(!(!Pe.mine||typeof indexedDB>"u"))try{let i=await If.get();i&&await u0(i,Pe.mine)}catch(i){console.warn("my model",i)}}function R0(){let i=qe("online");if(!ri){i.innerHTML='<p class="note">\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308B\u6A5F\u80FD\u306F\u3001\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u306E\u30B5\u30A4\u30C8\u306B\u7F6E\u3044\u305F\u7248\uFF08Google\u30ED\u30B0\u30A4\u30F3\u30FB\u540C\u3058\u90E8\u5C4B\u306B\u5165\u308B\uFF09\u3067\u4F7F\u3048\u308B\u3088\u3002\u3053\u306E\u7248\u306F1\u4EBA\u7528\u3002</p>';return}i.innerHTML="";let e=document.createElement("div");e.className="orow";let t=document.createElement("span");t.className="note",be.status==="loading"?t.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026":be.status==="error"?t.textContent=be.err||"\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u63A5\u7D9A\u3067\u304D\u306A\u3044":be.user?t.textContent=be.status==="online"?"\u30ED\u30B0\u30A4\u30F3\u4E2D\uFF1A"+(be.name||be.user.displayName||""):"\u63A5\u7D9A\u4E2D\u2026":t.textContent="Google\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8ECA\u3092\u8CB7\u3048\u3066\u3001\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u3067\u8D70\u308C\u308B\u3002",e.appendChild(t);let n=document.createElement("button");if(n.className="ob"+(be.user?"":" pri"),n.textContent=be.user?"\u30ED\u30B0\u30A2\u30A6\u30C8":"Google\u3067\u30ED\u30B0\u30A4\u30F3",n.onclick=async()=>{try{be.user?await be.logout():await be.login()}catch{Bt("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u306A\u304B\u3063\u305F","#ff8a7a")}},be.status!=="loading"&&be.status!=="error"&&e.appendChild(n),i.appendChild(e),!be.user||be.status!=="online")return;let s=document.createElement("div");s.className="orow";let r=document.createElement("input");r.value=Pe.room,r.maxLength=16,r.setAttribute("aria-label","\u90E8\u5C4B\u306E\u540D\u524D"),r.placeholder="\u90E8\u5C4B\u306E\u540D\u524D\uFF08\u82F1\u6570\u5B57\uFF09";let o=document.createElement("button");o.className="ob pri",o.textContent=be.room?"\u90E8\u5C4B\u3092\u51FA\u308B":"\u4E00\u7DD2\u306B\u8D70\u308B\uFF08\u52DD\u8CA0\u306A\u3057\uFF09",o.onclick=()=>{if(be.room){tc();return}let h=r.value.trim();if(!/^[A-Za-z0-9_-]{1,16}$/.test(h)){Bt("\u90E8\u5C4B\u306E\u540D\u524D\u306F\u82F1\u6570\u5B5716\u6587\u5B57\u307E\u3067","#ff8a7a");return}Pe.room=h,di(),Of(h),Pe.mode!=="free"&&(Pe.mode="free",di()),uc()},s.append(r,o),i.appendChild(s);let a=document.createElement("p");a.className="note",a.textContent=be.room?be.roomState==="in"?`\u90E8\u5C4B\u300C${be.room}\u300D\u3067\u4E00\u7DD2\u306B\u8D70\u3063\u3066\u308B\uFF08${be.peers.size+1}\u4EBA\uFF09\u3002\u52DD\u8CA0\u306F\u306A\u3057\u3001\u597D\u304D\u306B\u6D41\u3057\u3066OK\u3002`:"\u90E8\u5C4B\u306B\u63A5\u7D9A\u4E2D\u2026":"\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u3066\u300C\u4E00\u7DD2\u306B\u8D70\u308B\u300D\u3002\u52DD\u8CA0\u306A\u3057\u3067\u540C\u3058\u9996\u90FD\u9AD8\u3092\u6D41\u305B\u308B\u3002",i.appendChild(a);let l=document.createElement("div");l.className="orow";let c=document.createElement("span");c.className="note",c.textContent="\u53CB\u9054\u306E\u8ECA\u3068";for(let[h,u]of[[!1,"\u3076\u3064\u304B\u308B"],[!0,"\u3059\u308A\u629C\u3051\u308B"]]){let d=document.createElement("button");d.className="ob"+(Pe.ghost===h?" pri":""),d.textContent=u,d.onclick=()=>{Pe.ghost=h,di(),R0()},c.after,l.appendChild(d)}if(l.prepend(c),i.appendChild(l),be.roomState==="in"){let h=document.createElement("div");h.className="plist";let u=document.createElement("div"),d=document.createElement("span");d.textContent=(be.name||"\u3042\u306A\u305F")+"\uFF08\u3042\u306A\u305F\uFF09";let p=document.createElement("span");p.textContent=Ai(Pe.car).name,u.append(d,p),h.appendChild(u);for(let g of be.peers.values()){let y=document.createElement("div"),S=document.createElement("span");S.textContent=g.name;let w=document.createElement("span");w.textContent=Ai(g.car).name,y.append(S,w),h.appendChild(y)}i.appendChild(h);let x=document.createElement("p");x.className="note",x.style.marginTop="14px",x.textContent="\u30EC\u30FC\u30B9\u3082\u3057\u305F\u304F\u306A\u3063\u305F\u3089\uFF08\u3084\u3089\u306A\u304F\u3066\u3082OK\uFF09",i.appendChild(x);let v=document.createElement("div");v.className="orow";let m=document.createElement("select");m.setAttribute("aria-label","\u5468\u56DE\u6570");for(let g of[1,2,3]){let y=document.createElement("option");y.value=g,y.textContent=g+"\u5468",Pe.laps===g&&(y.selected=!0),m.appendChild(y)}m.onchange=()=>{Pe.laps=+m.value,di()};let f=document.createElement("button");f.className="ob pri",f.textContent="\u30EC\u30FC\u30B9\u3092\u59CB\u3081\u308B",f.onclick=()=>{oo({type:"race",laps:Pe.laps})},v.append(m,f),i.appendChild(v);let _=document.createElement("p");_.className="note",_.textContent="\u90E8\u5C4B\u306E\u5168\u54E1\u304C\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u624B\u524D\u306B\u4E26\u3093\u3067\u30016\u79D2\u5F8C\u306B\u30B9\u30BF\u30FC\u30C8\u3002\u4E00\u822C\u8ECA\u306E\u6D41\u308C\u306F\u4EBA\u306B\u3088\u3063\u3066\u9055\u3046\u306E\u3067\u3001\u30EC\u30FC\u30B9\u306F\u300C\u4E00\u822C\u8ECA\u306A\u3057\u300D\u304C\u304A\u3059\u3059\u3081\u3002",i.appendChild(_)}}function Cf(){Hf(),Cs(),R0()}aM();
