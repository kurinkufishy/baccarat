var lu="170";var x0=0,Nf=1,y0=2;var bl=1,wl=2,Pi=3,gi=0,bn=1,Zt=2,mi=0,is=1,Os=2,Uf=3,Of=4,_0=5,Ns=100,v0=101,M0=102,S0=103,b0=104,w0=200,E0=201,T0=202,A0=203,Vc=204,Wc=205,R0=206,C0=207,P0=208,I0=209,L0=210,D0=211,N0=212,U0=213,O0=214,Xc=0,qc=1,Yc=2,Sr=3,Kc=4,Zc=5,$c=6,Jc=7,sp=0,B0=1,F0=2,ss=0,cu=1,hu=2,uu=3,zo=4,z0=5,fu=6,du=7,Bf="attached",H0="detached",rp=300,br=301,wr=302,jc=303,Qc=304,El=306,Ui=1e3,Li=1001,wo=1002,wn=1003,pu=1004;var gr=1005;var Dn=1006,yo=1007;var Jn=1008;var Oi=1009,op=1010,ap=1011,Eo=1012,mu=1013,Bs=1014,ci=1015,Vn=1016,gu=1017,xu=1018,Er=1020,lp=35902,cp=1021,hp=1022,jn=1023,up=1024,fp=1025,_r=1026,Tr=1027,yu=1028,_u=1029,dp=1030,vu=1031;var Mu=1033,Na=33776,Ua=33777,Oa=33778,Ba=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37808,lh=37809,ch=37810,hh=37811,uh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,yh=37819,_h=37820,vh=37821,Fa=36492,Mh=36494,Sh=36495,pp=36283,bh=36284,wh=36285,Eh=36286;var Ar=2300,Rr=2301,ac=2302,Ff=2400,zf=2401,Hf=2402,k0=2500;var mp=0,Tl=1,Ho=2,G0=3200,V0=3201;var gp=0,W0=1,es="",tn="srgb",En="srgb-linear",Al="linear",Nt="srgb";var Hn=7680,Rl=7681;var Su=517;var za=519,X0=512,q0=513,Y0=514,xp=515,K0=516,Z0=517,$0=518,J0=519,Th=35044;var kf="300 es",Di=2e3,Ha=2001,os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,_o=Math.PI/180,Cr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function j0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Q0(i,e,t){return i!==e?(t-i)/(e-i):0}function vo(i,e,t){return(1-t)*i+t*e}function em(i,e,t,n){return vo(i,e,1-Math.exp(-t*n))}function tm(i,e=1){return e-Math.abs(bu(i,e*2)-e)}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rm(i,e){return i+Math.random()*(e-i)}function om(i){return i*(.5-Math.random())}function am(i){i!==void 0&&(Gf=i);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lm(i){return i*_o}function cm(i){return i*Cr}function hm(i){return(i&i-1)===0&&i!==0}function um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cl={DEG2RAD:_o,RAD2DEG:Cr,generateUUID:Qn,clamp:an,euclideanModulo:bu,mapLinear:j0,inverseLerp:Q0,lerp:vo,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:lm,radToDeg:cm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:fm,setQuaternionFromProperEuler:dm,normalize:Bt,denormalize:li},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],v=s[1],x=s[4],_=s[7],T=s[2],w=s[5],R=s[8];return r[0]=o*y+a*v+l*T,r[3]=o*m+a*x+l*w,r[6]=o*p+a*_+l*R,r[1]=c*y+h*v+u*T,r[4]=c*m+h*x+u*w,r[7]=c*p+h*_+u*R,r[2]=d*y+f*v+g*T,r[5]=d*m+f*x+g*w,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lc.makeScale(e,t)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ut;function yp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pm(){let i=To("canvas");return i.style.display="block",i}var Vf={};function go(i){i in Vf||(Vf[i]=!0,console.warn(i))}function mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function gm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xt={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Al:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wf=[.64,.33,.3,.6,.15,.06],Xf=[.2126,.7152,.0722],qf=[.3127,.329],Yf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[En]:{primaries:Wf,whitePoint:qf,transfer:Al,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:Xf,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:Wf,whitePoint:qf,transfer:Nt,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:Xf,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var js,Ah=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=To("canvas")),js.width=e.width,js.height=e.height;let n=js.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=To("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _m=0,dn=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Dn,o=Jn,a=jn,l=Oi,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Qn(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=rp;dn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,T=(p+1)/2,w=(h+d)/4,R=(u+y)/4,P=(g+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=R/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rh=class extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ch=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let _=a*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+y*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new k,Zf=new kn,Nn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),na.subVectors(this.max,so),Qs.subVectors(e.a,so),er.subVectors(e.b,so),tr.subVectors(e.c,so),Ki.subVectors(er,Qs),Zi.subVectors(tr,er),As.subVectors(Qs,tr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-As.z,As.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,As.z,0,-As.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-As.y,As.x,0];return!uc(t,Qs,er,tr,na)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Qs,er,tr,na))?!1:(ia.crossVectors(Ki,Zi),t=[ia.x,ia.y,ia.z],uc(t,Qs,er,tr,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,ta=new Nn,Qs=new k,er=new k,tr=new k,Ki=new k,Zi=new k,As=new k,so=new k,na=new k,ia=new k,Rs=new k;function uc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vm=new Nn,ro=new k,fc=new k,Gn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(fc)),this.expandByPoint(ro.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new k,dc=new k,sa=new k,$i=new k,pc=new k,ra=new k,mc=new k,Pr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=$i.dot(this.direction),l=-$i.dot(sa),c=$i.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dc).addScaledVector(sa,d),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){pc.subVectors(t,e),ra.subVectors(n,e),mc.crossVectors(pc,ra);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let l=a*this.direction.dot(ra.crossVectors($i,ra));if(l<0)return null;let c=a*this.direction.dot(pc.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(mc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,Sm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ji.crossVectors(n,Fn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ji.crossVectors(n,Fn)),Ji.normalize(),oa.crossVectors(Fn,Ji),s[0]=Ji.x,s[4]=oa.x,s[8]=Fn.x,s[1]=Ji.y,s[5]=oa.y,s[9]=Fn.y,s[2]=Ji.z,s[6]=oa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],x=n[7],_=n[11],T=n[15],w=s[0],R=s[4],P=s[8],M=s[12],S=s[1],N=s[5],G=s[9],B=s[13],V=s[2],U=s[6],O=s[10],Y=s[14],C=s[3],W=s[7],H=s[11],Z=s[15];return r[0]=o*w+a*S+l*V+c*C,r[4]=o*R+a*N+l*U+c*W,r[8]=o*P+a*G+l*O+c*H,r[12]=o*M+a*B+l*Y+c*Z,r[1]=h*w+u*S+d*V+f*C,r[5]=h*R+u*N+d*U+f*W,r[9]=h*P+u*G+d*O+f*H,r[13]=h*M+u*B+d*Y+f*Z,r[2]=g*w+y*S+m*V+p*C,r[6]=g*R+y*N+m*U+p*W,r[10]=g*P+y*G+m*O+p*H,r[14]=g*M+y*B+m*Y+p*Z,r[3]=v*w+x*S+_*V+T*C,r[7]=v*R+x*N+_*U+T*W,r[11]=v*P+x*G+_*O+T*H,r[15]=v*M+x*B+_*Y+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=u*m*c-y*d*c+y*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*y*c-g*u*c+g*a*f-o*y*f-h*a*p+o*u*p,T=g*u*l-h*y*l-g*a*d+o*y*d+h*a*m-o*u*m,w=t*v+n*x+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(y*d*r-u*m*r-y*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*R,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*R,e[4]=x*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=_*R,e[9]=(g*u*r-h*y*r-g*n*f+t*y*f+h*n*p-t*u*p)*R,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=T*R,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,m=o*u,p=a*u,v=l*c,x=l*h,_=l*u,T=n.x,w=n.y,R=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+x)*R,s[9]=(m-v)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/o,u=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Di){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ha)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Di){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h,g,y;if(a===Di)g=(o+r)*u,y=-2*u;else if(a===Ha)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new k,oi=new ot,Mm=new k(0,0,0),Sm=new k(1,1,1),Ji=new k,oa=new k,Fn=new k,$f=new ot,Jf=new kn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $f.makeRotationFromQuaternion(e),this.setFromRotationMatrix($f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bm=0,jf=new k,ir=new kn,Ti=new ot,aa=new k,oo=new k,wm=new k,Em=new kn,Qf=new k(1,0,0),ed=new k(0,1,0),td=new k(0,0,1),nd={type:"added"},Tm={type:"removed"},sr={type:"childadded",child:null},gc={type:"childremoved",child:null},zt=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new xi,n=new kn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ut}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(oo,aa,this.up):Ti.lookAt(aa,oo,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ti),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new k(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new k,Ai=new k,xc=new k,Ri=new k,rr=new k,or=new k,id=new k,yc=new k,_c=new k,vc=new k,Mc=new At,Sc=new At,bc=new At,ts=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ai.subVectors(n,t),xc.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ai),l=ai.dot(xc),c=Ai.dot(Ai),h=Ai.dot(xc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ai.subVectors(e,t),ai.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ai.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),yc.subVectors(e,n);let l=rr.dot(yc),c=or.dot(yc);if(l<=0&&c<=0)return t.copy(n);_c.subVectors(e,s);let h=rr.dot(_c),u=or.dot(_c);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(rr,o);vc.subVectors(e,r);let f=rr.dot(vc),g=or.dot(vc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(or,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return id.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(id,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},la={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=bu(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wc(o,r,e+1/3),this.g=wc(o,r,e),this.b=wc(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=_p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return xt.fromWorkingColorSpace(Sn.copy(this),e),Math.round(an(Sn.r*255,0,255))*65536+Math.round(an(Sn.g*255,0,255))*256+Math.round(an(Sn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=tn){xt.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(la);let n=vo(ji.h,la.h,t),s=vo(ji.s,la.s,t),r=vo(ji.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Re;Re.NAMES=_p;var Am=0,Un=class extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Qn(),this.name="",this.blending=is,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Wc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Wc&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qt=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new k,ca=new Ee,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}};var Wa=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xa=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rm=0,$n=new ot,Ec=new zt,ar=new k,zn=new Nn,ao=new Nn,fn=new k,Pt=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?Xa:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(zn.min,ao.min),zn.expandByPoint(fn),fn.addVectors(zn.max,ao.max),zn.expandByPoint(fn)):(zn.expandByPoint(ao.min),zn.expandByPoint(ao.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),fn.add(ar)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let c=new k,h=new k,u=new k,d=new Ee,f=new Ee,g=new Ee,y=new k,m=new k;function p(P,M,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(N),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(N),a[P].add(y),a[M].add(y),a[S].add(y),l[P].add(m),l[M].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,M=v.length;P<M;++P){let S=v[P],N=S.start,G=S.count;for(let B=N,V=N+G;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new k,_=new k,T=new k,w=new k;function R(P){T.fromBufferAttribute(s,P),w.copy(T);let M=a[P];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(w,M);let N=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,N)}for(let P=0,M=v.length;P<M;++P){let S=v[P],N=S.start,G=S.count;for(let B=N,V=N+G;B<V;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new ot,Cs=new Pr,ha=new Gn,rd=new k,ua=new k,fa=new k,da=new k,Tc=new k,pa=new k,od=new k,ma=new k,We=class extends zt{constructor(e=new Pt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tc.fromBufferAttribute(u,e),o?pa.addScaledVector(Tc,h):pa.addScaledVector(Tc.sub(t),h))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(ha.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ha,rd)===null||Cs.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(sd),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=x;_<T;_+=3){let w=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=ga(this,p,e,n,c,h,u,w,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=ga(this,o,e,n,c,h,u,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=x;_<T;_+=3){let w=_,R=_+1,P=_+2;s=ga(this,p,e,n,c,h,u,w,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=m,x=m+1,_=m+2;s=ga(this,o,e,n,c,h,u,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cm(i,e,t,n,s,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===gi,a),l===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ua),i.getVertexPosition(l,fa),i.getVertexPosition(c,da);let h=Cm(i,e,t,n,ua,fa,da,od);if(h){let u=new k;ts.getBarycoord(od,ua,fa,da,u),s&&(h.uv=ts.getInterpolatedAttribute(s,a,l,c,u,new Ee)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,u,new Ee)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};ts.getNormal(ua,fa,da,d.normal),h.face=d,h.barycoord=u}return h}var Ie=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(y,m,p,v,x,_,T,w,R,P,M){let S=_/R,N=T/P,G=_/2,B=T/2,V=w/2,U=R+1,O=P+1,Y=0,C=0,W=new k;for(let H=0;H<O;H++){let Z=H*N-B;for(let me=0;me<U;me++){let fe=me*S-G;W[y]=fe*v,W[m]=Z*x,W[p]=V,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(me/R),u.push(1-H/P),Y+=1}}for(let H=0;H<P;H++)for(let Z=0;Z<R;Z++){let me=d+Z+U*H,fe=d+Z+U*(H+1),Q=d+(Z+1)+U*(H+1),ge=d+(Z+1)+U*H;l.push(me,fe,ge),l.push(fe,Q,ge),C+=6}a.addGroup(f,C,M),f+=C,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var ms={clone:Ir,merge:Cn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new k,ad=new Ee,ld=new Ee,ln=class extends qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,ad,ld),t.subVectors(ld,ad)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,cr=1,Ph=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new ln(lr,cr,e,t);r.layers=this.layers,this.add(r);let o=new ln(lr,cr,e,t);o.layers=this.layers,this.add(o);let a=new ln(lr,cr,e,t);a.layers=this.layers,this.add(a);let l=new ln(lr,cr,e,t);l.layers=this.layers,this.add(l);let c=new ln(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends dn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:br,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ih=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:mi});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Dn),new Ph(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ac=new k,Dm=new k,Nm=new ut,Ii=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Gn,xa=new k,Ao=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],v=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+v).normalize(),n[3].setComponents(l-o,d-h,m-g,_-v).normalize(),n[4].setComponents(l-a,d-u,m-y,_-x).normalize(),t===Di)n[5].setComponents(l+a,d+u,m+y,_+x).normalize();else if(t===Ha)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Um(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<c;x++){let _=x*u-r;g.push(_,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let x=v+c*p,_=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;f.push(x,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:Fm,alphamap_pars_fragment:zm,alphatest_fragment:Hm,alphatest_pars_fragment:km,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:eg,color_fragment:tg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:rg,cube_uv_reflection_fragment:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:fg,colorspace_pars_fragment:dg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Ag,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Ug,lights_fragment_maps:Og,lights_fragment_end:Bg,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:kg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Kg,morphcolor_vertex:Zg,morphnormal_vertex:$g,morphtarget_pars_vertex:Jg,morphtarget_vertex:jg,normal_fragment_begin:Qg,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:y1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:b1,skinnormal_vertex:w1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:O1,backgroundCube_vert:B1,backgroundCube_frag:F1,cube_vert:z1,cube_frag:H1,depth_vert:k1,depth_frag:G1,distanceRGBA_vert:V1,distanceRGBA_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:K1,meshbasic_vert:Z1,meshbasic_frag:$1,meshlambert_vert:J1,meshlambert_frag:j1,meshmatcap_vert:Q1,meshmatcap_frag:ex,meshnormal_vert:tx,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ox,meshtoon_vert:ax,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:ux,shadow_frag:fx,sprite_vert:dx,sprite_frag:px},Ge={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},pi={basic:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Re(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Cn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Cn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Re(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Cn([Ge.points,Ge.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Cn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Cn([Ge.common,Ge.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Cn([Ge.sprite,Ge.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Cn([Ge.common,Ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Cn([Ge.lights,Ge.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};pi.physical={uniforms:Cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var ya={r:0,b:0,g:0},Is=new xi,mx=new ot;function gx(i,e,t,n,s,r,o){let a=new Re(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function y(v){let x=!1,_=g(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===El)?(h===void 0&&(h=new We(new Ie(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ir(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(x.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(Is)),h.material.toneMapped=xt.getTransfer(_.colorSpace)!==Nt,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new We(new Rt(2,2),new jt({name:"BackgroundMaterial",uniforms:Ir(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Nt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(ya,vp(i)),n.buffers.color.setClear(ya.r,ya.g,ya.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:y,addToRenderList:m}}function xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,N,G,B,V){let U=!1,O=u(B,G,N);r!==O&&(r=O,c(r.object)),U=f(S,B,G,V),U&&g(S,B,G,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(S,N,G,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,G){let B=G.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let U=V[N.id];U===void 0&&(U={},V[N.id]=U);let O=U[B];return O===void 0&&(O=d(l()),U[B]=O),O}function d(S){let N=[],G=[],B=[];for(let V=0;V<t;V++)N[V]=0,G[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,N,G,B){let V=r.attributes,U=N.attributes,O=0,Y=G.getAttributes();for(let C in Y)if(Y[C].location>=0){let H=V[C],Z=U[C];if(Z===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(S,N,G,B){let V={},U=N.attributes,O=0,Y=G.getAttributes();for(let C in Y)if(Y[C].location>=0){let H=U[C];H===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));let Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),V[C]=Z,O++}r.attributes=V,r.attributesNum=O,r.index=B}function y(){let S=r.newAttributes;for(let N=0,G=S.length;N<G;N++)S[N]=0}function m(S){p(S,0)}function p(S,N){let G=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;G[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),V[S]!==N&&(i.vertexAttribDivisor(S,N),V[S]=N)}function v(){let S=r.newAttributes,N=r.enabledAttributes;for(let G=0,B=N.length;G<B;G++)N[G]!==S[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function x(S,N,G,B,V,U,O){O===!0?i.vertexAttribIPointer(S,N,G,V,U):i.vertexAttribPointer(S,N,G,B,V,U)}function _(S,N,G,B){y();let V=B.attributes,U=G.getAttributes(),O=N.defaultAttributeValues;for(let Y in U){let C=U[Y];if(C.location>=0){let W=V[Y];if(W===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let H=W.normalized,Z=W.itemSize,me=e.get(W);if(me===void 0)continue;let fe=me.buffer,Q=me.type,ge=me.bytesPerElement,we=Q===i.INT||Q===i.UNSIGNED_INT||W.gpuType===mu;if(W.isInterleavedBufferAttribute){let F=W.data,ie=F.stride,ce=W.offset;if(F.isInstancedInterleavedBuffer){for(let de=0;de<C.locationSize;de++)p(C.location+de,F.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let de=0;de<C.locationSize;de++)m(C.location+de);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let de=0;de<C.locationSize;de++)x(C.location+de,Z/C.locationSize,Q,H,ie*ge,(ce+Z/C.locationSize*de)*ge,we)}else{if(W.isInstancedBufferAttribute){for(let F=0;F<C.locationSize;F++)p(C.location+F,W.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let F=0;F<C.locationSize;F++)m(C.location+F);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let F=0;F<C.locationSize;F++)x(C.location+F,Z/C.locationSize,Q,H,Z*ge,Z/C.locationSize*F*ge,we)}}else if(O!==void 0){let H=O[Y];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(C.location,H);break;case 3:i.vertexAttrib3fv(C.location,H);break;case 4:i.vertexAttrib4fv(C.location,H);break;default:i.vertexAttrib1fv(C.location,H)}}}}v()}function T(){P();for(let S in n){let N=n[S];for(let G in N){let B=N[G];for(let V in B)h(B[V].object),delete B[V];delete N[G]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let G in N){let B=N[G];for(let V in B)h(B[V].object),delete B[V];delete N[G]}delete n[S.id]}function R(S){for(let N in n){let G=n[N];if(G[S.id]===void 0)continue;let B=G[S.id];for(let V in B)h(B[V].object),delete B[V];delete G[S.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function yx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Oi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function vx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ii,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,_=p.clippingState||null;l.value=_,_=h(g,d,x,f);for(let T=0;T!==x;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==y;++x,_+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Mx(i){let e=new WeakMap;function t(o,a){return a===jc?o.mapping=br:a===Qc&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jc||a===Qc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ih(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var as=class extends qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xr=4,cd=[.125,.215,.35,.446,.526,.582],Us=20,Rc=new as,hd=new Re,Cc=null,Pc=0,Ic=0,Lc=!1,Ds=(1+Math.sqrt(5))/2,hr=1/Ds,ud=[new k(-Ds,hr,0),new k(Ds,hr,0),new k(-hr,0,Ds),new k(hr,0,Ds),new k(0,Ds,-hr),new k(0,Ds,hr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Pc,Ic),this._renderer.xr.enabled=Lc,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Vn,format:jn,colorSpace:En,depthBuffer:!1},s=fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=bx(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Rc)}_sceneToCubeUV(e,t,n,s){let a=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hd),h.toneMapping=ss,h.autoClear=!1;let f=new qt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new We(new Ie,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(hd),y=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;_a(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===br||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ud[(s-r-1)%ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Us-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],v=0;for(let R=0;R<Us;++R){let P=R/y,M=Math.exp(-P*P/2);p.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let _=this._sizeLods[s],T=3*_*(s>x-xr?s-x+xr:0),w=4*(this._cubeSize-_);_a(t,T,w,3*_,2*_),l.setRenderTarget(t),l.render(u,Rc)}};function Sx(i){let e=[],t=[],n=[],s=i,r=i-xr+1+cd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-xr?l=cd[o-i+xr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,P=w>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(M,y*g*w),x.set(d,m*g*w);let S=[w,w,w,w,w,w];_.set(S,p*g*w)}let T=new Pt;T.setAttribute("position",new kt(v,y)),T.setAttribute("uv",new kt(x,m)),T.setAttribute("faceIndex",new kt(_,p)),e.push(T),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fd(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bx(i,e,t){let n=new Float32Array(Us),s=new k(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function dd(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function pd(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function wx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jc||l===Qc,h=l===br||l===wr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Lr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Lr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&go("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let x=0,_=v.length;x<_;x+=3){let T=v[x+0],w=v[x+1],R=v[x+2];d.push(T,w,w,R,R,T)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let T=x+0,w=x+1,R=x+2;d.push(T,w,w,R,R,T)}}else return;let m=new(yp(d)?Xa:Wa)(d,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ax(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*y[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*u),R=new Ga(w,_,T,u);R.type=ci,R.needsUpdate=!0;let P=x*4;for(let S=0;S<u;S++){let N=m[S],G=p[S],B=v[S],V=_*T*4*S;for(let U=0;U<N.count;U++){let O=U*P;f===!0&&(s.fromBufferAttribute(N,U),w[V+O+0]=s.x,w[V+O+1]=s.y,w[V+O+2]=s.z,w[V+O+3]=0),g===!0&&(s.fromBufferAttribute(G,U),w[V+O+4]=s.x,w[V+O+5]=s.y,w[V+O+6]=s.z,w[V+O+7]=0),y===!0&&(s.fromBufferAttribute(B,U),w[V+O+8]=s.x,w[V+O+9]=s.y,w[V+O+10]=s.z,w[V+O+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Ee(_,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Px(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ka=class extends dn{constructor(e,t,n,s,r,o,a,l,c,h=_r){if(h!==_r&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_r&&(n=Bs),n===void 0&&h===Tr&&(n=Er),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sp=new dn,md=new Ka(1,1),bp=new Ga,wp=new Ch,Ep=new Ya,gd=[],xd=[],yd=new Float32Array(16),_d=new Float32Array(9),vd=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),hn(t,n)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),hn(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),hn(t,n)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(md.compareFunction=xp,r=md):r=Sp,t.setTexture2D(e||r,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ep,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bp,s)}function $x(i){switch(i){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return Fx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Jx(i,e){i.uniform1fv(this.addr,e)}function jx(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function ey(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function ty(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ny(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iy(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sy(i,e){i.uniform1iv(this.addr,e)}function ry(i,e){i.uniform2iv(this.addr,e)}function oy(i,e){i.uniform3iv(this.addr,e)}function ay(i,e){i.uniform4iv(this.addr,e)}function ly(i,e){i.uniform1uiv(this.addr,e)}function cy(i,e){i.uniform2uiv(this.addr,e)}function hy(i,e){i.uniform3uiv(this.addr,e)}function uy(i,e){i.uniform4uiv(this.addr,e)}function fy(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sp,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wp,r[o])}function py(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ep,r[o])}function my(i,e,t){let n=this.cache,s=e.length,r=Pl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bp,r[o])}function gy(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function xy(i,e,t){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),o=Dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Md(t,c===void 0?new Lh(a,i,e):new Dh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nh(a),Md(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,_y=0;function vy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bd=new ut;function My(i){xt._getMatrix(bd,xt.workingColorSpace,i);let e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Al:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vy(i.getShaderSource(e),o)}else return s}function Sy(i,e){let t=My(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function by(i,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case zo:t="ACESFilmic";break;case fu:t="AgX";break;case du:t="Neutral";break;case z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new k;function wy(){xt.getLuminanceCoefficients(va);let i=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Ty(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xo(i){return i!==""}function Ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Ry,Py)}var Cy=new Map;function Py(i,e){let t=mt[e];if(t===void 0){let n=Cy.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(Iy,Ly)}function Ly(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ny(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case wr:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function Oy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sp:e="ENVMAP_BLENDING_MULTIPLY";break;case B0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function By(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Dy(t),c=Ny(t),h=Uy(t),u=Oy(t),d=By(t),f=Ey(t),g=Ty(r),y=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?mt.tonemapping_pars_fragment:"",t.toneMapping!==ss?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Uh(o),o=Ed(o,t),o=Td(o,t),a=Uh(a),a=Ed(a,t),a=Td(a,t),o=Ad(o),a=Ad(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,_=v+p+a,T=Sd(s,s.VERTEX_SHADER,x),w=Sd(s,s.FRAGMENT_SHADER,_);s.attachShader(y,T),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),B=s.getShaderInfoLog(T).trim(),V=s.getShaderInfoLog(w).trim(),U=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,w);else{let Y=wd(s,T,"vertex"),C=wd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+Y+`
`+C)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||V==="")&&(O=!1);O&&(N.diagnostics={runnable:U,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(T),s.deleteShader(w),P=new Mr(s,y),M=Ay(s,y)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,yy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var zy=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bh(e),t.set(e,n)),n}},Bh=class{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}};function Hy(i,e,t,n,s,r,o){let a=new Va,l=new Oh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,N,G,B){let V=G.fog,U=B.geometry,O=M.isMeshStandardMaterial?G.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),C=Y&&Y.mapping===El?Y.image.height:null,W=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=H!==void 0?H.length:0,me=0;U.morphAttributes.position!==void 0&&(me=1),U.morphAttributes.normal!==void 0&&(me=2),U.morphAttributes.color!==void 0&&(me=3);let fe,Q,ge,we;if(W){let ft=pi[W];fe=ft.vertexShader,Q=ft.fragmentShader}else fe=M.vertexShader,Q=M.fragmentShader,l.update(M),ge=l.getVertexShaderID(M),we=l.getFragmentShaderID(M);let F=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),ce=B.isInstancedMesh===!0,de=B.isBatchedMesh===!0,_e=!!M.map,J=!!M.matcap,ae=!!Y,D=!!M.aoMap,X=!!M.lightMap,K=!!M.bumpMap,le=!!M.normalMap,I=!!M.displacementMap,$=!!M.emissiveMap,te=!!M.metalnessMap,E=!!M.roughnessMap,b=M.anisotropy>0,z=M.clearcoat>0,ne=M.dispersion>0,ee=M.iridescence>0,oe=M.sheen>0,Te=M.transmission>0,xe=b&&!!M.anisotropyMap,ye=z&&!!M.clearcoatMap,Fe=z&&!!M.clearcoatNormalMap,Me=z&&!!M.clearcoatRoughnessMap,Ce=ee&&!!M.iridescenceMap,Ke=ee&&!!M.iridescenceThicknessMap,Ve=oe&&!!M.sheenColorMap,Pe=oe&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,$e=!!M.specularColorMap,rt=!!M.specularIntensityMap,j=Te&&!!M.transmissionMap,ze=Te&&!!M.thicknessMap,pe=!!M.gradientMap,be=!!M.alphaMap,He=M.alphaTest>0,Ne=!!M.alphaHash,tt=!!M.extensions,gt=ss;M.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Tt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:fe,fragmentShader:Q,defines:M.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:de,batchingColor:de&&B._colorsTexture!==null,instancing:ce,instancingColor:ce&&B.instanceColor!==null,instancingMorph:ce&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:En,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:J,envMap:ae,envMapMode:ae&&Y.mapping,envMapCubeUVHeight:C,aoMap:D,lightMap:X,bumpMap:K,normalMap:le,displacementMap:d&&I,emissiveMap:$,normalMapObjectSpace:le&&M.normalMapType===W0,normalMapTangentSpace:le&&M.normalMapType===gp,metalnessMap:te,roughnessMap:E,anisotropy:b,anisotropyMap:xe,clearcoat:z,clearcoatMap:ye,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Me,dispersion:ne,iridescence:ee,iridescenceMap:Ce,iridescenceThicknessMap:Ke,sheen:oe,sheenColorMap:Ve,sheenRoughnessMap:Pe,specularMap:Ze,specularColorMap:$e,specularIntensityMap:rt,transmission:Te,transmissionMap:j,thicknessMap:ze,gradientMap:pe,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:He,alphaHash:Ne,combine:M.combine,mapUv:_e&&y(M.map.channel),aoMapUv:D&&y(M.aoMap.channel),lightMapUv:X&&y(M.lightMap.channel),bumpMapUv:K&&y(M.bumpMap.channel),normalMapUv:le&&y(M.normalMap.channel),displacementMapUv:I&&y(M.displacementMap.channel),emissiveMapUv:$&&y(M.emissiveMap.channel),metalnessMapUv:te&&y(M.metalnessMap.channel),roughnessMapUv:E&&y(M.roughnessMap.channel),anisotropyMapUv:xe&&y(M.anisotropyMap.channel),clearcoatMapUv:ye&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&y(M.sheenRoughnessMap.channel),specularMapUv:Ze&&y(M.specularMap.channel),specularColorMapUv:$e&&y(M.specularColorMap.channel),specularIntensityMapUv:rt&&y(M.specularIntensityMap.channel),transmissionMapUv:j&&y(M.transmissionMap.channel),thicknessMapUv:ze&&y(M.thicknessMap.channel),alphaMapUv:be&&y(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(le||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(_e||be),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&xt.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:$&&M.emissiveMap.isVideoTexture===!0&&xt.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:tt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&M.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)S.push(N),S.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=g[M.type],N;if(S){let G=pi[S];N=ms.clone(G.uniforms)}else N=M.uniforms;return N}function T(M,S){let N;for(let G=0,B=h.length;G<B;G++){let V=h[G];if(V.cacheKey===S){N=V,++N.usedTimes;break}}return N===void 0&&(N=new Fy(i,S,M,r),h.push(N)),N}function w(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function ky(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,y,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Gy),n.length>1&&n.sort(d||Cd),s.length>1&&s.sort(d||Cd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pd,i.set(n,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Re};break;case"SpotLight":t={position:new k,direction:new k,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qy=0;function Yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ky(i){let e=new Wy,t=Xy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ot,o=new ot;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,v=0,x=0,_=0,T=0,w=0,R=0;c.sort(Yy);for(let M=0,S=c.length;M<S;M++){let N=c[M],G=N.color,B=N.intensity,V=N.distance,U=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=G.r*B,u+=G.g*B,d+=G.b*B;else if(N.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(N.sh.coefficients[O],B);R++}else if(N.isDirectionalLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,C=t.get(N);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,n.directionalShadow[f]=C,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=N.shadow.matrix,v++}n.directional[f]=O,f++}else if(N.isSpotLight){let O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(G).multiplyScalar(B),O.distance=V,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,n.spot[y]=O;let Y=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,Y.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[y]=Y.matrix,N.castShadow){let C=t.get(N);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,n.spotShadow[y]=C,n.spotShadowMap[y]=U,_++}y++}else if(N.isRectAreaLight){let O=e.get(N);O.color.copy(G).multiplyScalar(B),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=O,m++}else if(N.isPointLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let Y=N.shadow,C=t.get(N);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,C.shadowCameraNear=Y.camera.near,C.shadowCameraFar=Y.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=N.shadow.matrix,x++}n.point[g]=O,g++}else if(N.isHemisphereLight){let O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(B),O.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=R,n.version=qy++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Id(i){let e=new Ky(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Zy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Id(i),e.set(s,[a])):r>=o.length?(a=new Id(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fh=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zh=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`;function jy(i,e,t){let n=new Ao,s=new Ee,r=new Ee,o=new At,a=new Fh({depthPacking:V0}),l=new zh,c={},h=t.maxTextureSize,u={[gi]:bn,[bn]:gi,[Zt]:Zt},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:$y,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let p=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(mi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=p!==Pi&&this.type===Pi,V=p===Pi&&this.type!==Pi;for(let U=0,O=w.length;U<O;U++){let Y=w[U],C=Y.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let W=C.getFrameExtents();if(s.multiply(W),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,C.mapSize.y=r.y)),C.map===null||B===!0||V===!0){let Z=this.type!==Pi?{minFilter:wn,magFilter:wn}:{};C.map!==null&&C.map.dispose(),C.map=new yn(s.x,s.y,Z),C.map.texture.name=Y.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();let H=C.getViewportCount();for(let Z=0;Z<H;Z++){let me=C.getViewport(Z);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),G.viewport(o),C.updateMatrices(Y,Z),n=C.getFrustum(),_(R,P,C.camera,Y,this.type)}C.isPointLightShadow!==!0&&this.type===Pi&&v(C,P),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,N)};function v(w,R){let P=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,f,y,null)}function x(w,R,P,M){let S=null,N=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)S=N;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=S.uuid,B=R.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let U=V[B];U===void 0&&(U=S.clone(),V[B]=U,R.addEventListener("dispose",T)),S=U}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Pi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=P}return S}function _(w,R,P,M,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Pi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let B=e.update(w),V=w.material;if(Array.isArray(V)){let U=B.groups;for(let O=0,Y=U.length;O<Y;O++){let C=U[O],W=V[C.materialIndex];if(W&&W.visible){let H=x(w,W,M,S);w.onBeforeShadow(i,w,R,P,B,H,C),i.renderBufferDirect(P,null,B,H,w,C),w.onAfterShadow(i,w,R,P,B,H,C)}}}else if(V.visible){let U=x(w,V,M,S);w.onBeforeShadow(i,w,R,P,B,U,null),i.renderBufferDirect(P,null,B,U,w,null),w.onAfterShadow(i,w,R,P,B,U,null)}}let G=w.children;for(let B=0,V=G.length;B<V;B++)_(G[B],R,P,M,S)}function T(w){w.target.removeEventListener("dispose",T);for(let P in c){let M=c[P],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Qy={[Xc]:qc,[Yc]:$c,[Kc]:Jc,[Sr]:Zc,[qc]:Xc,[$c]:Yc,[Jc]:Kc,[Zc]:Sr};function e2(i,e){function t(){let j=!1,ze=new At,pe=null,be=new At(0,0,0,0);return{setMask:function(He){pe!==He&&!j&&(i.colorMask(He,He,He,He),pe=He)},setLocked:function(He){j=He},setClear:function(He,Ne,tt,gt,Tt){Tt===!0&&(He*=gt,Ne*=gt,tt*=gt),ze.set(He,Ne,tt,gt),be.equals(ze)===!1&&(i.clearColor(He,Ne,tt,gt),be.copy(ze))},reset:function(){j=!1,pe=null,be.set(-1,0,0,0)}}}function n(){let j=!1,ze=!1,pe=null,be=null,He=null;return{setReversed:function(Ne){if(ze!==Ne){let tt=e.get("EXT_clip_control");ze?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let gt=He;He=null,this.setClear(gt)}ze=Ne},getReversed:function(){return ze},setTest:function(Ne){Ne?F(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!j&&(i.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(ze&&(Ne=Qy[Ne]),be!==Ne){switch(Ne){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case Zc:i.depthFunc(i.GEQUAL);break;case $c:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ne}},setLocked:function(Ne){j=Ne},setClear:function(Ne){He!==Ne&&(ze&&(Ne=1-Ne),i.clearDepth(Ne),He=Ne)},reset:function(){j=!1,pe=null,be=null,He=null,ze=!1}}}function s(){let j=!1,ze=null,pe=null,be=null,He=null,Ne=null,tt=null,gt=null,Tt=null;return{setTest:function(ft){j||(ft?F(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(ft){ze!==ft&&!j&&(i.stencilMask(ft),ze=ft)},setFunc:function(ft,mn,On){(pe!==ft||be!==mn||He!==On)&&(i.stencilFunc(ft,mn,On),pe=ft,be=mn,He=On)},setOp:function(ft,mn,On){(Ne!==ft||tt!==mn||gt!==On)&&(i.stencilOp(ft,mn,On),Ne=ft,tt=mn,gt=On)},setLocked:function(ft){j=ft},setClear:function(ft){Tt!==ft&&(i.clearStencil(ft),Tt=ft)},reset:function(){j=!1,ze=null,pe=null,be=null,He=null,Ne=null,tt=null,gt=null,Tt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,x=null,_=null,T=null,w=null,R=new Re(0,0,0),P=0,M=!1,S=null,N=null,G=null,B=null,V=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(C)[1]),O=Y>=1):C.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),O=Y>=2);let W=null,H={},Z=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),fe=new At().fromArray(Z),Q=new At().fromArray(me);function ge(j,ze,pe,be){let He=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(j,Ne),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<pe;tt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(ze+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ne}let we={};we[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Sr),K(!1),le(Nf),F(i.CULL_FACE),D(mi);function F(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function ie(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function ce(j,ze){return u[j]!==ze?(i.bindFramebuffer(j,ze),u[j]=ze,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function de(j,ze){let pe=f,be=!1;if(j){pe=d.get(ze),pe===void 0&&(pe=[],d.set(ze,pe));let He=j.textures;if(pe.length!==He.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,tt=He.length;Ne<tt;Ne++)pe[Ne]=i.COLOR_ATTACHMENT0+Ne;pe.length=He.length,be=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,be=!0);be&&i.drawBuffers(pe)}function _e(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let J={[Ns]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[M0]:i.FUNC_REVERSE_SUBTRACT};J[S0]=i.MIN,J[b0]=i.MAX;let ae={[w0]:i.ZERO,[E0]:i.ONE,[T0]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[L0]:i.SRC_ALPHA_SATURATE,[P0]:i.DST_COLOR,[R0]:i.DST_ALPHA,[A0]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[I0]:i.ONE_MINUS_DST_COLOR,[C0]:i.ONE_MINUS_DST_ALPHA,[D0]:i.CONSTANT_COLOR,[N0]:i.ONE_MINUS_CONSTANT_COLOR,[U0]:i.CONSTANT_ALPHA,[O0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(j,ze,pe,be,He,Ne,tt,gt,Tt,ft){if(j===mi){y===!0&&(ie(i.BLEND),y=!1);return}if(y===!1&&(F(i.BLEND),y=!0),j!==_0){if(j!==m||ft!==M){if((p!==Ns||_!==Ns)&&(i.blendEquation(i.FUNC_ADD),p=Ns,_=Ns),ft)switch(j){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Of:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}v=null,x=null,T=null,w=null,R.set(0,0,0),P=0,m=j,M=ft}return}He=He||ze,Ne=Ne||pe,tt=tt||be,(ze!==p||He!==_)&&(i.blendEquationSeparate(J[ze],J[He]),p=ze,_=He),(pe!==v||be!==x||Ne!==T||tt!==w)&&(i.blendFuncSeparate(ae[pe],ae[be],ae[Ne],ae[tt]),v=pe,x=be,T=Ne,w=tt),(gt.equals(R)===!1||Tt!==P)&&(i.blendColor(gt.r,gt.g,gt.b,Tt),R.copy(gt),P=Tt),m=j,M=!1}function X(j,ze){j.side===Zt?ie(i.CULL_FACE):F(i.CULL_FACE);let pe=j.side===bn;ze&&(pe=!pe),K(pe),j.blending===is&&j.transparent===!1?D(mi):D(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let be=j.stencilWrite;a.setTest(be),be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),$(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(j){S!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),S=j)}function le(j){j!==x0?(F(i.CULL_FACE),j!==N&&(j===Nf?i.cullFace(i.BACK):j===y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),N=j}function I(j){j!==G&&(O&&i.lineWidth(j),G=j)}function $(j,ze,pe){j?(F(i.POLYGON_OFFSET_FILL),(B!==ze||V!==pe)&&(i.polygonOffset(ze,pe),B=ze,V=pe)):ie(i.POLYGON_OFFSET_FILL)}function te(j){j?F(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function E(j){j===void 0&&(j=i.TEXTURE0+U-1),W!==j&&(i.activeTexture(j),W=j)}function b(j,ze,pe){pe===void 0&&(W===null?pe=i.TEXTURE0+U-1:pe=W);let be=H[pe];be===void 0&&(be={type:void 0,texture:void 0},H[pe]=be),(be.type!==j||be.texture!==ze)&&(W!==pe&&(i.activeTexture(pe),W=pe),i.bindTexture(j,ze||we[j]),be.type=j,be.texture=ze)}function z(){let j=H[W];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(j){fe.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),fe.copy(j))}function Pe(j){Q.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),Q.copy(j))}function Ze(j,ze){let pe=c.get(ze);pe===void 0&&(pe=new WeakMap,c.set(ze,pe));let be=pe.get(j);be===void 0&&(be=i.getUniformBlockIndex(ze,j.name),pe.set(j,be))}function $e(j,ze){let be=c.get(ze).get(j);l.get(ze)!==be&&(i.uniformBlockBinding(ze,be,j.__bindingPointIndex),l.set(ze,be))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,H={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,x=null,_=null,T=null,w=null,R=new Re(0,0,0),P=0,M=!1,S=null,N=null,G=null,B=null,V=null,fe.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:ie,bindFramebuffer:ce,drawBuffers:de,useProgram:_e,setBlending:D,setMaterial:X,setFlipSided:K,setCullFace:le,setLineWidth:I,setPolygonOffset:$,setScissorTest:te,activeTexture:E,bindTexture:b,unbindTexture:z,compressedTexImage2D:ne,compressedTexImage3D:ee,texImage2D:Ce,texImage3D:Ke,updateUBOMapping:Ze,uniformBlockBinding:$e,texStorage2D:Fe,texStorage3D:Me,texSubImage2D:oe,texSubImage3D:Te,compressedTexSubImage2D:xe,compressedTexSubImage3D:ye,scissor:Ve,viewport:Pe,reset:rt}}function Ld(i,e,t,n){let s=t2(n);switch(t){case cp:return i*e;case up:return i*e;case fp:return i*e*2;case yu:return i*e/s.components*s.byteLength;case _u:return i*e/s.components*s.byteLength;case dp:return i*e*2/s.components*s.byteLength;case vu:return i*e*2/s.components*s.byteLength;case hp:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Mu:return i*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(i,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(i,8)*Math.max(e,8)/2;case sh:case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pp:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wh:case Eh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t2(i){switch(i){case Oi:case op:return{byteLength:1,components:1};case Eo:case ap:case Vn:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case Bs:case mu:case ci:return{byteLength:4,components:1};case lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function n2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):To("canvas")}function y(E,b,z){let ne=1,ee=te(E);if((ee.width>z||ee.height>z)&&(ne=z/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let oe=Math.floor(ne*ee.width),Te=Math.floor(ne*ee.height);u===void 0&&(u=g(oe,Te));let xe=b?g(oe,Te):u;return xe.width=oe,xe.height=Te,xe.getContext("2d").drawImage(E,0,0,oe,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+Te+")."),xe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,b,z,ne,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe=b;if(b===i.RED&&(z===i.FLOAT&&(oe=i.R32F),z===i.HALF_FLOAT&&(oe=i.R16F),z===i.UNSIGNED_BYTE&&(oe=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(oe=i.R8UI),z===i.UNSIGNED_SHORT&&(oe=i.R16UI),z===i.UNSIGNED_INT&&(oe=i.R32UI),z===i.BYTE&&(oe=i.R8I),z===i.SHORT&&(oe=i.R16I),z===i.INT&&(oe=i.R32I)),b===i.RG&&(z===i.FLOAT&&(oe=i.RG32F),z===i.HALF_FLOAT&&(oe=i.RG16F),z===i.UNSIGNED_BYTE&&(oe=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),z===i.UNSIGNED_INT&&(oe=i.RG32UI),z===i.BYTE&&(oe=i.RG8I),z===i.SHORT&&(oe=i.RG16I),z===i.INT&&(oe=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),z===i.UNSIGNED_INT&&(oe=i.RGB32UI),z===i.BYTE&&(oe=i.RGB8I),z===i.SHORT&&(oe=i.RGB16I),z===i.INT&&(oe=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),z===i.BYTE&&(oe=i.RGBA8I),z===i.SHORT&&(oe=i.RGBA16I),z===i.INT&&(oe=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),b===i.RGBA){let Te=ee?Al:xt.getTransfer(ne);z===i.FLOAT&&(oe=i.RGBA32F),z===i.HALF_FLOAT&&(oe=i.RGBA16F),z===i.UNSIGNED_BYTE&&(oe=Te===Nt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(E,b){let z;return E?b===null||b===Bs||b===Er?z=i.DEPTH24_STENCIL8:b===ci?z=i.DEPTH32F_STENCIL8:b===Eo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bs||b===Er?z=i.DEPTH_COMPONENT24:b===ci?z=i.DEPTH_COMPONENT32F:b===Eo&&(z=i.DEPTH_COMPONENT16),z}function T(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function w(E){let b=E.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&h.delete(b)}function R(E){let b=E.target;b.removeEventListener("dispose",R),S(b)}function P(E){let b=n.get(E);if(b.__webglInit===void 0)return;let z=E.source,ne=d.get(z);if(ne){let ee=ne[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(E),Object.keys(ne).length===0&&d.delete(z)}n.remove(E)}function M(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let z=E.source,ne=d.get(z);delete ne[b.__cacheKey],o.memory.textures--}function S(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ee=0;ee<b.__webglFramebuffer[ne].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=E.textures;for(let ne=0,ee=z.length;ne<ee;ne++){let oe=n.get(z[ne]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(z[ne])}n.remove(E)}let N=0;function G(){N=0}function B(){let E=N;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),N+=1,E}function V(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function U(E,b){let z=n.get(E);if(E.isVideoTexture&&I(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,E,b);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function O(E,b){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Q(z,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Y(E,b){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Q(z,E,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function C(E,b){let z=n.get(E);if(E.version>0&&z.__version!==E.version){ge(z,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let W={[Ui]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},H={[wn]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Z={[X0]:i.NEVER,[J0]:i.ALWAYS,[q0]:i.LESS,[xp]:i.LEQUAL,[Y0]:i.EQUAL,[$0]:i.GEQUAL,[K0]:i.GREATER,[Z0]:i.NOTEQUAL};function me(E,b){if(b.type===ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Dn||b.magFilter===yo||b.magFilter===gr||b.magFilter===Jn||b.minFilter===Dn||b.minFilter===yo||b.minFilter===gr||b.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,W[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,H[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,H[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==gr&&b.minFilter!==Jn||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function fe(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));let ne=b.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let oe=V(b);if(oe!==E.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ee[oe].usedTimes++;let Te=ee[E.__cacheKey];Te!==void 0&&(ee[E.__cacheKey].usedTimes--,Te.usedTimes===0&&M(b)),E.__cacheKey=oe,E.__webglTexture=ee[oe].texture}return z}function Q(E,b,z){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=fe(E,b),oe=b.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+z);let Te=n.get(oe);if(oe.version!==Te.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let xe=xt.getPrimaries(xt.workingColorSpace),ye=b.colorSpace===es?null:xt.getPrimaries(b.colorSpace),Fe=b.colorSpace===es||xe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Me=y(b.image,!1,s.maxTextureSize);Me=$(b,Me);let Ce=r.convert(b.format,b.colorSpace),Ke=r.convert(b.type),Ve=x(b.internalFormat,Ce,Ke,b.colorSpace,b.isVideoTexture);me(ne,b);let Pe,Ze=b.mipmaps,$e=b.isVideoTexture!==!0,rt=Te.__version===void 0||ee===!0,j=oe.dataReady,ze=T(b,Me);if(b.isDepthTexture)Ve=_(b.format===Tr,b.type),rt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Ve,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,Ve,Me.width,Me.height,0,Ce,Ke,null));else if(b.isDataTexture)if(Ze.length>0){$e&&rt&&t.texStorage2D(i.TEXTURE_2D,ze,Ve,Ze[0].width,Ze[0].height);for(let pe=0,be=Ze.length;pe<be;pe++)Pe=Ze[pe],$e?j&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Pe.width,Pe.height,Ce,Ke,Pe.data):t.texImage2D(i.TEXTURE_2D,pe,Ve,Pe.width,Pe.height,0,Ce,Ke,Pe.data);b.generateMipmaps=!1}else $e?(rt&&t.texStorage2D(i.TEXTURE_2D,ze,Ve,Me.width,Me.height),j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Ce,Ke,Me.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,Me.width,Me.height,0,Ce,Ke,Me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$e&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ve,Ze[0].width,Ze[0].height,Me.depth);for(let pe=0,be=Ze.length;pe<be;pe++)if(Pe=Ze[pe],b.format!==jn)if(Ce!==null)if($e){if(j)if(b.layerUpdates.size>0){let He=Ld(Pe.width,Pe.height,b.format,b.type);for(let Ne of b.layerUpdates){let tt=Pe.data.subarray(Ne*He/Pe.data.BYTES_PER_ELEMENT,(Ne+1)*He/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ne,Pe.width,Pe.height,1,Ce,tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Pe.width,Pe.height,Me.depth,Ce,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Ve,Pe.width,Pe.height,Me.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Pe.width,Pe.height,Me.depth,Ce,Ke,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Ve,Pe.width,Pe.height,Me.depth,0,Ce,Ke,Pe.data)}else{$e&&rt&&t.texStorage2D(i.TEXTURE_2D,ze,Ve,Ze[0].width,Ze[0].height);for(let pe=0,be=Ze.length;pe<be;pe++)Pe=Ze[pe],b.format!==jn?Ce!==null?$e?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Pe.width,Pe.height,Ce,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Ve,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?j&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Pe.width,Pe.height,Ce,Ke,Pe.data):t.texImage2D(i.TEXTURE_2D,pe,Ve,Pe.width,Pe.height,0,Ce,Ke,Pe.data)}else if(b.isDataArrayTexture)if($e){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ve,Me.width,Me.height,Me.depth),j)if(b.layerUpdates.size>0){let pe=Ld(Me.width,Me.height,b.format,b.type);for(let be of b.layerUpdates){let He=Me.data.subarray(be*pe/Me.data.BYTES_PER_ELEMENT,(be+1)*pe/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Me.width,Me.height,1,Ce,Ke,He)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Ke,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,Me.width,Me.height,Me.depth,0,Ce,Ke,Me.data);else if(b.isData3DTexture)$e?(rt&&t.texStorage3D(i.TEXTURE_3D,ze,Ve,Me.width,Me.height,Me.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Ke,Me.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,Me.width,Me.height,Me.depth,0,Ce,Ke,Me.data);else if(b.isFramebufferTexture){if(rt)if($e)t.texStorage2D(i.TEXTURE_2D,ze,Ve,Me.width,Me.height);else{let pe=Me.width,be=Me.height;for(let He=0;He<ze;He++)t.texImage2D(i.TEXTURE_2D,He,Ve,pe,be,0,Ce,Ke,null),pe>>=1,be>>=1}}else if(Ze.length>0){if($e&&rt){let pe=te(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ze,Ve,pe.width,pe.height)}for(let pe=0,be=Ze.length;pe<be;pe++)Pe=Ze[pe],$e?j&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ce,Ke,Pe):t.texImage2D(i.TEXTURE_2D,pe,Ve,Ce,Ke,Pe);b.generateMipmaps=!1}else if($e){if(rt){let pe=te(Me);t.texStorage2D(i.TEXTURE_2D,ze,Ve,pe.width,pe.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ke,Me)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ce,Ke,Me);m(b)&&p(ne),Te.__version=oe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ge(E,b,z){if(b.image.length!==6)return;let ne=fe(E,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let oe=n.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);let Te=xt.getPrimaries(xt.workingColorSpace),xe=b.colorSpace===es?null:xt.getPrimaries(b.colorSpace),ye=b.colorSpace===es||Te===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Me=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let be=0;be<6;be++)!Fe&&!Me?Ce[be]=y(b.image[be],!0,s.maxCubemapSize):Ce[be]=Me?b.image[be].image:b.image[be],Ce[be]=$(b,Ce[be]);let Ke=Ce[0],Ve=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),Ze=x(b.internalFormat,Ve,Pe,b.colorSpace),$e=b.isVideoTexture!==!0,rt=oe.__version===void 0||ne===!0,j=ee.dataReady,ze=T(b,Ke);me(i.TEXTURE_CUBE_MAP,b);let pe;if(Fe){$e&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ze,Ke.width,Ke.height);for(let be=0;be<6;be++){pe=Ce[be].mipmaps;for(let He=0;He<pe.length;He++){let Ne=pe[He];b.format!==jn?Ve!==null?$e?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,Ne.width,Ne.height,Ve,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,Ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,Ne.width,Ne.height,Ve,Pe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,Ze,Ne.width,Ne.height,0,Ve,Pe,Ne.data)}}}else{if(pe=b.mipmaps,$e&&rt){pe.length>0&&ze++;let be=te(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ze,be.width,be.height)}for(let be=0;be<6;be++)if(Me){$e?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ce[be].width,Ce[be].height,Ve,Pe,Ce[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ze,Ce[be].width,Ce[be].height,0,Ve,Pe,Ce[be].data);for(let He=0;He<pe.length;He++){let tt=pe[He].image[be].image;$e?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,tt.width,tt.height,Ve,Pe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,Ze,tt.width,tt.height,0,Ve,Pe,tt.data)}}else{$e?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ve,Pe,Ce[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ze,Ve,Pe,Ce[be]);for(let He=0;He<pe.length;He++){let Ne=pe[He];$e?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,Ve,Pe,Ne.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,Ze,Ve,Pe,Ne.image[be])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),oe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function we(E,b,z,ne,ee,oe){let Te=r.convert(z.format,z.colorSpace),xe=r.convert(z.type),ye=x(z.internalFormat,Te,xe,z.colorSpace),Fe=n.get(b),Me=n.get(z);if(Me.__renderTarget=b,!Fe.__hasExternalTextures){let Ce=Math.max(1,b.width>>oe),Ke=Math.max(1,b.height>>oe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,ye,Ce,Ke,b.depth,0,Te,xe,null):t.texImage2D(ee,oe,ye,Ce,Ke,0,Te,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Me.__webglTexture,0,K(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Me.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(E,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ne=b.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=_(b.stencilBuffer,ee),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=K(b);le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,oe,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,E)}else{let ne=b.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],Te=r.convert(oe.format,oe.colorSpace),xe=r.convert(oe.type),ye=x(oe.internalFormat,Te,xe,oe.colorSpace),Fe=K(b);z&&le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ye,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(b.depthTexture);ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let ee=ne.__webglTexture,oe=K(b);if(b.depthTexture.format===_r)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(b.depthTexture.format===Tr)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ce(E){let b=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ne}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ie(b.__webglFramebuffer,E)}else if(z){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=i.createRenderbuffer(),F(b.__webglDepthbuffer[ne],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),F(b.__webglDepthbuffer,E,!1);else{let ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(E,b,z){let ne=n.get(E);b!==void 0&&we(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ce(E)}function _e(E){let b=E.texture,z=n.get(E),ne=n.get(b);E.addEventListener("dispose",R);let ee=E.textures,oe=E.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,o.memory.textures++),oe){z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[xe]=[];for(let ye=0;ye<b.mipmaps.length;ye++)z.__webglFramebuffer[xe][ye]=i.createFramebuffer()}else z.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)z.__webglFramebuffer[xe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let xe=0,ye=ee.length;xe<ye;xe++){let Fe=n.get(ee[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&le(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let xe=0;xe<ee.length;xe++){let ye=ee[xe];z.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let Fe=r.convert(ye.format,ye.colorSpace),Me=r.convert(ye.type),Ce=x(ye.internalFormat,Fe,Me,ye.colorSpace,E.isXRRenderTarget===!0),Ke=K(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,z.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),F(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)we(z.__webglFramebuffer[xe][ye],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ye);else we(z.__webglFramebuffer[xe],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let xe=0,ye=ee.length;xe<ye;xe++){let Fe=ee[xe],Me=n.get(Fe);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),me(i.TEXTURE_2D,Fe),we(z.__webglFramebuffer,E,Fe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Fe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ne.__webglTexture),me(xe,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)we(z.__webglFramebuffer[ye],E,b,i.COLOR_ATTACHMENT0,xe,ye);else we(z.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,xe,0);m(b)&&p(xe),t.unbindTexture()}E.depthBuffer&&ce(E)}function J(E){let b=E.textures;for(let z=0,ne=b.length;z<ne;z++){let ee=b[z];if(m(ee)){let oe=v(E),Te=n.get(ee).__webglTexture;t.bindTexture(oe,Te),p(oe),t.unbindTexture()}}}let ae=[],D=[];function X(E){if(E.samples>0){if(le(E)===!1){let b=E.textures,z=E.width,ne=E.height,ee=i.COLOR_BUFFER_BIT,oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(E),xe=b.length>1;if(xe)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let Fe=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,z,ne,0,0,z,ne,ee,i.NEAREST),l===!0&&(ae.length=0,D.length=0,ae.push(i.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ae.push(oe),D.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let Fe=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function K(E){return Math.min(s.maxSamples,E.samples)}function le(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function $(E,b){let z=E.colorSpace,ne=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==En&&z!==es&&(xt.getTransfer(z)===Nt?(ne!==jn||ee!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=C,this.rebindTextures=de,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=we,this.useMultisampledRTT=le}function i2(i,e){function t(n,s=es){let r,o=xt.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===op)return i.BYTE;if(n===ap)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===cp)return i.ALPHA;if(n===hp)return i.RGB;if(n===jn)return i.RGBA;if(n===up)return i.LUMINANCE;if(n===fp)return i.LUMINANCE_ALPHA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===dp)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Oa||n===Ba)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eh||n===th||n===nh||n===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sh||n===rh||n===oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sh||n===rh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ch)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_h)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Mh||n===Sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pp||n===bh||n===wh||n===Eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hh=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s2={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:r2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new kh,m=t.getContextAttributes(),p=null,v=null,x=[],_=[],T=new Ee,w=null,R=new ln;R.viewport=new At;let P=new ln;P.viewport=new At;let M=[R,P],S=new Hh,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=x[Q];return ge===void 0&&(ge=new Mo,x[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=x[Q];return ge===void 0&&(ge=new Mo,x[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=x[Q];return ge===void 0&&(ge=new Mo,x[Q]=ge),ge.getHandSpace()};function B(Q){let ge=_.indexOf(Q.inputSource);if(ge===-1)return;let we=x[ge];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||o),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let Q=0;Q<x.length;Q++){let ge=_[Q];ge!==null&&(_[Q]=null,x[Q].disconnect(ge))}N=null,G=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new yn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ge=null,we=null,F=null;m.depth&&(F=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Tr:_r,we=m.stencil?Er:Bs);let ie={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new yn(d.textureWidth,d.textureHeight,{format:jn,type:Oi,depthTexture:new Ka(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(Q){for(let ge=0;ge<Q.removed.length;ge++){let we=Q.removed[ge],F=_.indexOf(we);F>=0&&(_[F]=null,x[F].disconnect(we))}for(let ge=0;ge<Q.added.length;ge++){let we=Q.added[ge],F=_.indexOf(we);if(F===-1){for(let ce=0;ce<x.length;ce++)if(ce>=_.length){_.push(we),F=ce;break}else if(_[ce]===null){_[ce]=we,F=ce;break}if(F===-1)break}let ie=x[F];ie&&ie.connect(we)}}let O=new k,Y=new k;function C(Q,ge,we){O.setFromMatrixPosition(ge.matrixWorld),Y.setFromMatrixPosition(we.matrixWorld);let F=O.distanceTo(Y),ie=ge.projectionMatrix.elements,ce=we.projectionMatrix.elements,de=ie[14]/(ie[10]-1),_e=ie[14]/(ie[10]+1),J=(ie[9]+1)/ie[5],ae=(ie[9]-1)/ie[5],D=(ie[8]-1)/ie[0],X=(ce[8]+1)/ce[0],K=de*D,le=de*X,I=F/(-D+X),$=I*-D;if(ge.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX($),Q.translateZ(I),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ie[10]===-1)Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let te=de+I,E=_e+I,b=K-$,z=le+(F-$),ne=J*_e/E*te,ee=ae*_e/E*te;Q.projectionMatrix.makePerspective(b,z,ne,ee,te,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function W(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,we=Q.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(we=y.depthFar)),S.near=P.near=R.near=ge,S.far=P.far=R.far=we,(N!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,G=S.far),R.layers.mask=Q.layers.mask|2,P.layers.mask=Q.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let F=Q.parent,ie=S.cameras;W(S,F);for(let ce=0;ce<ie.length;ce++)W(ie[ce],F);ie.length===2?C(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),H(Q,S,F)};function H(Q,ge,we){we===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let Z=null;function me(Q,ge){if(h=ge.getViewerPose(c||o),g=ge,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let F=!1;we.length!==S.cameras.length&&(S.cameras.length=0,F=!0);for(let ce=0;ce<we.length;ce++){let de=we[ce],_e=null;if(f!==null)_e=f.getViewport(de);else{let ae=u.getViewSubImage(d,de);_e=ae.viewport,ce===0&&(e.setRenderTargetTextures(v,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(v))}let J=M[ce];J===void 0&&(J=new ln,J.layers.enable(ce),J.viewport=new At,M[ce]=J),J.matrix.fromArray(de.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(de.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(_e.x,_e.y,_e.width,_e.height),ce===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),F===!0&&S.cameras.push(J)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){let ce=u.getDepthInformation(we[0]);ce&&ce.isValid&&ce.texture&&y.init(e,ce,s.renderState)}}for(let we=0;we<x.length;we++){let F=_[we],ie=x[we];F!==null&&ie!==void 0&&ie.update(F,ge,c||o)}Z&&Z(Q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let fe=new Mp;fe.setAnimationLoop(me),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}},Ls=new xi,a2=new ot;function l2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,Ls.copy(_),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(Ls)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function c(v,x){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let x=u();v.__bindingPointIndex=x;let _=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=_.length;w<R;w++){let P=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=P.length;M<S;M++){let N=P[M];if(f(N,w,M,T)===!0){let G=N.__offset,B=Array.isArray(N.value)?N.value:[N.value],V=0;for(let U=0;U<B.length;U++){let O=B[U],Y=y(O);typeof O=="number"||typeof O=="boolean"?(N.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,G+V,N.__data)):O.isMatrix3?(N.__data[0]=O.elements[0],N.__data[1]=O.elements[1],N.__data[2]=O.elements[2],N.__data[3]=0,N.__data[4]=O.elements[3],N.__data[5]=O.elements[4],N.__data[6]=O.elements[5],N.__data[7]=0,N.__data[8]=O.elements[6],N.__data[9]=O.elements[7],N.__data[10]=O.elements[8],N.__data[11]=0):(O.toArray(N.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,_,T){let w=v.value,R=x+"_"+_;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let P=T[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return T[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){let x=v.uniforms,_=0,T=16;for(let R=0,P=x.length;R<P;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,N=M.length;S<N;S++){let G=M[S],B=Array.isArray(G.value)?G.value:[G.value];for(let V=0,U=B.length;V<U;V++){let O=B[V],Y=y(O),C=_%T,W=C%Y.boundary,H=C+W;_+=W,H!==0&&T-H<Y.storage&&(_+=T-H),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=Y.storage}}}let w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Za=class{constructor(e={}){let{canvas:t=pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=ss,this.toneMappingExposure=1;let _=this,T=!1,w=0,R=0,P=null,M=-1,S=null,N=new At,G=new At,B=null,V=new Re(0),U=0,O=t.width,Y=t.height,C=1,W=null,H=null,Z=new At(0,0,O,Y),me=new At(0,0,O,Y),fe=!1,Q=new Ao,ge=!1,we=!1,F=new ot,ie=new ot,ce=new k,de=new At,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ae(){return P===null?C:1}let D=n;function X(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lu}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),D===null){let se="webgl2";if(D=X(se,L),D===null)throw X(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let K,le,I,$,te,E,b,z,ne,ee,oe,Te,xe,ye,Fe,Me,Ce,Ke,Ve,Pe,Ze,$e,rt,j;function ze(){K=new Ex(D),K.init(),$e=new i2(D,K),le=new _x(D,K,e,$e),I=new e2(D,K),le.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),$=new Rx(D),te=new ky,E=new n2(D,K,I,te,le,$e,$),b=new Mx(_),z=new wx(_),ne=new Um(D),rt=new xx(D,ne),ee=new Tx(D,ne,$,rt),oe=new Px(D,ee,ne,$),Ve=new Cx(D,le,E),Me=new vx(te),Te=new Hy(_,b,z,K,le,rt,Me),xe=new l2(_,te),ye=new Vy,Fe=new Zy(K),Ke=new gx(_,b,z,I,oe,f,l),Ce=new jy(_,oe,le),j=new c2(D,$,le,I),Pe=new yx(D,K,$),Ze=new Ax(D,K,$),$.programs=Te.programs,_.capabilities=le,_.extensions=K,_.properties=te,_.renderLists=ye,_.shadowMap=Ce,_.state=I,_.info=$}ze();let pe=new Gh(_,D);this.xr=pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=K.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=K.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(L){L!==void 0&&(C=L,this.setSize(O,Y,!1))},this.getSize=function(L){return L.set(O,Y)},this.setSize=function(L,se,he=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=L,Y=se,t.width=Math.floor(L*C),t.height=Math.floor(se*C),he===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(O*C,Y*C).floor()},this.setDrawingBufferSize=function(L,se,he){O=L,Y=se,C=he,t.width=Math.floor(L*he),t.height=Math.floor(se*he),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,se,he,ue){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,se,he,ue),I.viewport(N.copy(Z).multiplyScalar(C).round())},this.getScissor=function(L){return L.copy(me)},this.setScissor=function(L,se,he,ue){L.isVector4?me.set(L.x,L.y,L.z,L.w):me.set(L,se,he,ue),I.scissor(G.copy(me).multiplyScalar(C).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){I.setScissorTest(fe=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){H=L},this.getClearColor=function(L){return L.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(L=!0,se=!0,he=!0){let ue=0;if(L){let re=!1;if(P!==null){let Oe=P.texture.format;re=Oe===Mu||Oe===vu||Oe===_u}if(re){let Oe=P.texture.type,qe=Oe===Oi||Oe===Bs||Oe===Eo||Oe===Er||Oe===gu||Oe===xu,Je=Ke.getClearColor(),je=Ke.getClearAlpha(),ct=Je.r,dt=Je.g,Qe=Je.b;qe?(g[0]=ct,g[1]=dt,g[2]=Qe,g[3]=je,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=ct,y[1]=dt,y[2]=Qe,y[3]=je,D.clearBufferiv(D.COLOR,0,y))}else ue|=D.COLOR_BUFFER_BIT}se&&(ue|=D.DEPTH_BUFFER_BIT),he&&(ue|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ye.dispose(),Fe.dispose(),te.dispose(),b.dispose(),z.dispose(),oe.dispose(),rt.dispose(),j.dispose(),Te.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",to),pe.removeEventListener("sessionend",Xi),Si.stop()};function be(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=$.autoReset,se=Ce.enabled,he=Ce.autoUpdate,ue=Ce.needsUpdate,re=Ce.type;ze(),$.autoReset=L,Ce.enabled=se,Ce.autoUpdate=he,Ce.needsUpdate=ue,Ce.type=re}function Ne(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){let se=L.target;se.removeEventListener("dispose",tt),gt(se)}function gt(L){Tt(L),te.remove(L)}function Tt(L){let se=te.get(L).programs;se!==void 0&&(se.forEach(function(he){Te.releaseProgram(he)}),L.isShaderMaterial&&Te.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,he,ue,re,Oe){se===null&&(se=_e);let qe=re.isMesh&&re.matrixWorld.determinant()<0,Je=Ts(L,se,he,ue,re);I.setMaterial(ue,qe);let je=he.index,ct=1;if(ue.wireframe===!0){if(je=ee.getWireframeAttribute(he),je===void 0)return;ct=2}let dt=he.drawRange,Qe=he.attributes.position,Ct=dt.start*ct,Gt=(dt.start+dt.count)*ct;Oe!==null&&(Ct=Math.max(Ct,Oe.start*ct),Gt=Math.min(Gt,(Oe.start+Oe.count)*ct)),je!==null?(Ct=Math.max(Ct,0),Gt=Math.min(Gt,je.count)):Qe!=null&&(Ct=Math.max(Ct,0),Gt=Math.min(Gt,Qe.count));let Wt=Gt-Ct;if(Wt<0||Wt===1/0)return;rt.setup(re,ue,Je,he,je);let Ln,Lt=Pe;if(je!==null&&(Ln=ne.get(je),Lt=Ze,Lt.setIndex(Ln)),re.isMesh)ue.wireframe===!0?(I.setLineWidth(ue.wireframeLinewidth*ae()),Lt.setMode(D.LINES)):Lt.setMode(D.TRIANGLES);else if(re.isLine){let et=ue.linewidth;et===void 0&&(et=1),I.setLineWidth(et*ae()),re.isLineSegments?Lt.setMode(D.LINES):re.isLineLoop?Lt.setMode(D.LINE_LOOP):Lt.setMode(D.LINE_STRIP)}else re.isPoints?Lt.setMode(D.POINTS):re.isSprite&&Lt.setMode(D.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Lt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Lt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let et=re._multiDrawStarts,bi=re._multiDrawCounts,Dt=re._multiDrawCount,si=je?ne.get(je).bytesPerElement:1,Js=te.get(ue).currentProgram.getUniforms();for(let Bn=0;Bn<Dt;Bn++)Js.setValue(D,"_gl_DrawID",Bn),Lt.render(et[Bn]/si,bi[Bn])}else if(re.isInstancedMesh)Lt.renderInstances(Ct,Wt,re.count);else if(he.isInstancedBufferGeometry){let et=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,bi=Math.min(he.instanceCount,et);Lt.renderInstances(Ct,Wt,bi)}else Lt.render(Ct,Wt)};function ft(L,se,he){L.transparent===!0&&L.side===Zt&&L.forceSinglePass===!1?(L.side=bn,L.needsUpdate=!0,gn(L,se,he),L.side=gi,L.needsUpdate=!0,gn(L,se,he),L.side=Zt):gn(L,se,he)}this.compile=function(L,se,he=null){he===null&&(he=L),p=Fe.get(he),p.init(se),x.push(p),he.traverseVisible(function(re){re.isLight&&re.layers.test(se.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),L!==he&&L.traverseVisible(function(re){re.isLight&&re.layers.test(se.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights();let ue=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Oe=re.material;if(Oe)if(Array.isArray(Oe))for(let qe=0;qe<Oe.length;qe++){let Je=Oe[qe];ft(Je,he,re),ue.add(Je)}else ft(Oe,he,re),ue.add(Oe)}),x.pop(),p=null,ue},this.compileAsync=function(L,se,he=null){let ue=this.compile(L,se,he);return new Promise(re=>{function Oe(){if(ue.forEach(function(qe){te.get(qe).currentProgram.isReady()&&ue.delete(qe)}),ue.size===0){re(L);return}setTimeout(Oe,10)}K.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let mn=null;function On(L){mn&&mn(L)}function to(){Si.stop()}function Xi(){Si.start()}let Si=new Mp;Si.setAnimationLoop(On),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(L){mn=L,pe.setAnimationLoop(L),L===null?Si.stop():Si.start()},pe.addEventListener("sessionstart",to),pe.addEventListener("sessionend",Xi),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(se),se=pe.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,se,P),p=Fe.get(L,x.length),p.init(se),x.push(p),ie.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Q.setFromProjectionMatrix(ie),we=this.localClippingEnabled,ge=Me.init(this.clippingPlanes,we),m=ye.get(L,v.length),m.init(),v.push(m),pe.enabled===!0&&pe.isPresenting===!0){let Oe=_.xr.getDepthSensingMesh();Oe!==null&&ui(Oe,se,-1/0,_.sortObjects)}ui(L,se,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,H),J=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,J&&Ke.addToRenderList(m,L),this.info.render.frame++,ge===!0&&Me.beginShadows();let he=p.state.shadowsArray;Ce.render(he,L,se),ge===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,re=m.transmissive;if(p.setupLights(),se.isArrayCamera){let Oe=se.cameras;if(re.length>0)for(let qe=0,Je=Oe.length;qe<Je;qe++){let je=Oe[qe];nt(ue,re,L,je)}J&&Ke.render(L);for(let qe=0,Je=Oe.length;qe<Je;qe++){let je=Oe[qe];Ae(m,L,je,je.viewport)}}else re.length>0&&nt(ue,re,L,se),J&&Ke.render(L),Ae(m,L,se);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(_,L,se),rt.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],ge===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ui(L,se,he,ue){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)he=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Q.intersectsSprite(L)){ue&&de.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ie);let qe=oe.update(L),Je=L.material;Je.visible&&m.push(L,qe,Je,he,de.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Q.intersectsObject(L))){let qe=oe.update(L),Je=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),de.copy(L.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),de.copy(qe.boundingSphere.center)),de.applyMatrix4(L.matrixWorld).applyMatrix4(ie)),Array.isArray(Je)){let je=qe.groups;for(let ct=0,dt=je.length;ct<dt;ct++){let Qe=je[ct],Ct=Je[Qe.materialIndex];Ct&&Ct.visible&&m.push(L,qe,Ct,he,de.z,Qe)}}else Je.visible&&m.push(L,qe,Je,he,de.z,null)}}let Oe=L.children;for(let qe=0,Je=Oe.length;qe<Je;qe++)ui(Oe[qe],se,he,ue)}function Ae(L,se,he,ue){let re=L.opaque,Oe=L.transmissive,qe=L.transparent;p.setupLightsView(he),ge===!0&&Me.setGlobalState(_.clippingPlanes,he),ue&&I.viewport(N.copy(ue)),re.length>0&&lt(re,se,he),Oe.length>0&&lt(Oe,se,he),qe.length>0&&lt(qe,se,he),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function nt(L,se,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new yn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Vn:Oi,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Oe=p.state.transmissionRenderTarget[ue.id],qe=ue.viewport||N;Oe.setSize(qe.z,qe.w);let Je=_.getRenderTarget();_.setRenderTarget(Oe),_.getClearColor(V),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),J&&Ke.render(he);let je=_.toneMapping;_.toneMapping=ss;let ct=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),ge===!0&&Me.setGlobalState(_.clippingPlanes,ue),lt(L,he,ue),E.updateMultisampleRenderTarget(Oe),E.updateRenderTargetMipmap(Oe),K.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Qe=0,Ct=se.length;Qe<Ct;Qe++){let Gt=se[Qe],Wt=Gt.object,Ln=Gt.geometry,Lt=Gt.material,et=Gt.group;if(Lt.side===Zt&&Wt.layers.test(ue.layers)){let bi=Lt.side;Lt.side=bn,Lt.needsUpdate=!0,Ht(Wt,he,ue,Ln,Lt,et),Lt.side=bi,Lt.needsUpdate=!0,dt=!0}}dt===!0&&(E.updateMultisampleRenderTarget(Oe),E.updateRenderTargetMipmap(Oe))}_.setRenderTarget(Je),_.setClearColor(V,U),ct!==void 0&&(ue.viewport=ct),_.toneMapping=je}function lt(L,se,he){let ue=se.isScene===!0?se.overrideMaterial:null;for(let re=0,Oe=L.length;re<Oe;re++){let qe=L[re],Je=qe.object,je=qe.geometry,ct=ue===null?qe.material:ue,dt=qe.group;Je.layers.test(he.layers)&&Ht(Je,se,he,je,ct,dt)}}function Ht(L,se,he,ue,re,Oe){L.onBeforeRender(_,se,he,ue,re,Oe),L.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(_,se,he,ue,L,Oe),re.transparent===!0&&re.side===Zt&&re.forceSinglePass===!1?(re.side=bn,re.needsUpdate=!0,_.renderBufferDirect(he,se,ue,re,L,Oe),re.side=gi,re.needsUpdate=!0,_.renderBufferDirect(he,se,ue,re,L,Oe),re.side=Zt):_.renderBufferDirect(he,se,ue,re,L,Oe),L.onAfterRender(_,se,he,ue,re,Oe)}function gn(L,se,he){se.isScene!==!0&&(se=_e);let ue=te.get(L),re=p.state.lights,Oe=p.state.shadowsArray,qe=re.state.version,Je=Te.getParameters(L,re.state,Oe,se,he),je=Te.getProgramCacheKey(Je),ct=ue.programs;ue.environment=L.isMeshStandardMaterial?se.environment:null,ue.fog=se.fog,ue.envMap=(L.isMeshStandardMaterial?z:b).get(L.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,ct===void 0&&(L.addEventListener("dispose",tt),ct=new Map,ue.programs=ct);let dt=ct.get(je);if(dt!==void 0){if(ue.currentProgram===dt&&ue.lightsStateVersion===qe)return xn(L,Je),dt}else Je.uniforms=Te.getUniforms(L),L.onBeforeCompile(Je,_),dt=Te.acquireProgram(Je,je),ct.set(je,dt),ue.uniforms=Je.uniforms;let Qe=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Qe.clippingPlanes=Me.uniform),xn(L,Je),ue.needsLights=g0(L),ue.lightsStateVersion=qe,ue.needsLights&&(Qe.ambientLightColor.value=re.state.ambient,Qe.lightProbe.value=re.state.probe,Qe.directionalLights.value=re.state.directional,Qe.directionalLightShadows.value=re.state.directionalShadow,Qe.spotLights.value=re.state.spot,Qe.spotLightShadows.value=re.state.spotShadow,Qe.rectAreaLights.value=re.state.rectArea,Qe.ltc_1.value=re.state.rectAreaLTC1,Qe.ltc_2.value=re.state.rectAreaLTC2,Qe.pointLights.value=re.state.point,Qe.pointLightShadows.value=re.state.pointShadow,Qe.hemisphereLights.value=re.state.hemi,Qe.directionalShadowMap.value=re.state.directionalShadowMap,Qe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Qe.spotShadowMap.value=re.state.spotShadowMap,Qe.spotLightMatrix.value=re.state.spotLightMatrix,Qe.spotLightMap.value=re.state.spotLightMap,Qe.pointShadowMap.value=re.state.pointShadowMap,Qe.pointShadowMatrix.value=re.state.pointShadowMatrix),ue.currentProgram=dt,ue.uniformsList=null,dt}function fi(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=Mr.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function xn(L,se){let he=te.get(L);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.batchingColor=se.batchingColor,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.instancingMorph=se.instancingMorph,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}function Ts(L,se,he,ue,re){se.isScene!==!0&&(se=_e),E.resetTextureUnits();let Oe=se.fog,qe=ue.isMeshStandardMaterial?se.environment:null,Je=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:En,je=(ue.isMeshStandardMaterial?z:b).get(ue.envMap||qe),ct=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,dt=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Qe=!!he.morphAttributes.position,Ct=!!he.morphAttributes.normal,Gt=!!he.morphAttributes.color,Wt=ss;ue.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Wt=_.toneMapping);let Ln=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Lt=Ln!==void 0?Ln.length:0,et=te.get(ue),bi=p.state.lights;if(ge===!0&&(we===!0||L!==S)){let Zn=L===S&&ue.id===M;Me.setState(ue,L,Zn)}let Dt=!1;ue.version===et.__version?(et.needsLights&&et.lightsStateVersion!==bi.state.version||et.outputColorSpace!==Je||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==je||ue.fog===!0&&et.fog!==Oe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Me.numPlanes||et.numIntersection!==Me.numIntersection)||et.vertexAlphas!==ct||et.vertexTangents!==dt||et.morphTargets!==Qe||et.morphNormals!==Ct||et.morphColors!==Gt||et.toneMapping!==Wt||et.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,et.__version=ue.version);let si=et.currentProgram;Dt===!0&&(si=gn(ue,se,re));let Js=!1,Bn=!1,no=!1,Xt=si.getUniforms(),di=et.uniforms;if(I.useProgram(si.program)&&(Js=!0,Bn=!0,no=!0),ue.id!==M&&(M=ue.id,Bn=!0),Js||S!==L){I.buffers.depth.getReversed()?(F.copy(L.projectionMatrix),gm(F),xm(F),Xt.setValue(D,"projectionMatrix",F)):Xt.setValue(D,"projectionMatrix",L.projectionMatrix),Xt.setValue(D,"viewMatrix",L.matrixWorldInverse);let qi=Xt.map.cameraPosition;qi!==void 0&&qi.setValue(D,ce.setFromMatrixPosition(L.matrixWorld)),le.logarithmicDepthBuffer&&Xt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Xt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Bn=!0,no=!0)}if(re.isSkinnedMesh){Xt.setOptional(D,re,"bindMatrix"),Xt.setOptional(D,re,"bindMatrixInverse");let Zn=re.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Xt.setValue(D,"boneTexture",Zn.boneTexture,E))}re.isBatchedMesh&&(Xt.setOptional(D,re,"batchingTexture"),Xt.setValue(D,"batchingTexture",re._matricesTexture,E),Xt.setOptional(D,re,"batchingIdTexture"),Xt.setValue(D,"batchingIdTexture",re._indirectTexture,E),Xt.setOptional(D,re,"batchingColorTexture"),re._colorsTexture!==null&&Xt.setValue(D,"batchingColorTexture",re._colorsTexture,E));let io=he.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0)&&Ve.update(re,he,si),(Bn||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,Xt.setValue(D,"receiveShadow",re.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(di.envMap.value=je,di.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&se.environment!==null&&(di.envMapIntensity.value=se.environmentIntensity),Bn&&(Xt.setValue(D,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&m0(di,no),Oe&&ue.fog===!0&&xe.refreshFogUniforms(di,Oe),xe.refreshMaterialUniforms(di,ue,C,Y,p.state.transmissionRenderTarget[L.id]),Mr.upload(D,fi(et),di,E)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Mr.upload(D,fi(et),di,E),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Xt.setValue(D,"center",re.center),Xt.setValue(D,"modelViewMatrix",re.modelViewMatrix),Xt.setValue(D,"normalMatrix",re.normalMatrix),Xt.setValue(D,"modelMatrix",re.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Zn=ue.uniformsGroups;for(let qi=0,Yi=Zn.length;qi<Yi;qi++){let Df=Zn[qi];j.update(Df,si),j.bind(Df,si)}}return si}function m0(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function g0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,se,he){te.get(L.texture).__webglTexture=se,te.get(L.depthTexture).__webglTexture=he;let ue=te.get(L);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=he===void 0,ue.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,se){let he=te.get(L);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,he=0){P=L,w=se,R=he;let ue=!0,re=null,Oe=!1,qe=!1;if(L){let je=te.get(L);if(je.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(D.FRAMEBUFFER,null),ue=!1;else if(je.__webglFramebuffer===void 0)E.setupRenderTarget(L);else if(je.__hasExternalTextures)E.rebindTextures(L,te.get(L.texture).__webglTexture,te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Qe=L.depthTexture;if(je.__boundDepthTexture!==Qe){if(Qe!==null&&te.has(Qe)&&(L.width!==Qe.image.width||L.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(L)}}let ct=L.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(qe=!0);let dt=te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dt[se])?re=dt[se][he]:re=dt[se],Oe=!0):L.samples>0&&E.useMultisampledRTT(L)===!1?re=te.get(L).__webglMultisampledFramebuffer:Array.isArray(dt)?re=dt[he]:re=dt,N.copy(L.viewport),G.copy(L.scissor),B=L.scissorTest}else N.copy(Z).multiplyScalar(C).floor(),G.copy(me).multiplyScalar(C).floor(),B=fe;if(I.bindFramebuffer(D.FRAMEBUFFER,re)&&ue&&I.drawBuffers(L,re),I.viewport(N),I.scissor(G),I.setScissorTest(B),Oe){let je=te.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+se,je.__webglTexture,he)}else if(qe){let je=te.get(L.texture),ct=se||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,he||0,ct)}M=-1},this.readRenderTargetPixels=function(L,se,he,ue,re,Oe,qe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){I.bindFramebuffer(D.FRAMEBUFFER,Je);try{let je=L.texture,ct=je.format,dt=je.type;if(!le.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-ue&&he>=0&&he<=L.height-re&&D.readPixels(se,he,ue,re,$e.convert(ct),$e.convert(dt),Oe)}finally{let je=P!==null?te.get(P).__webglFramebuffer:null;I.bindFramebuffer(D.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(L,se,he,ue,re,Oe,qe){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){let je=L.texture,ct=je.format,dt=je.type;if(!le.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-ue&&he>=0&&he<=L.height-re){I.bindFramebuffer(D.FRAMEBUFFER,Je);let Qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.bufferData(D.PIXEL_PACK_BUFFER,Oe.byteLength,D.STREAM_READ),D.readPixels(se,he,ue,re,$e.convert(ct),$e.convert(dt),0);let Ct=P!==null?te.get(P).__webglFramebuffer:null;I.bindFramebuffer(D.FRAMEBUFFER,Ct);let Gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mm(D,Gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Oe),D.deleteBuffer(Qe),D.deleteSync(Gt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,he=0){L.isTexture!==!0&&(go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1]);let ue=Math.pow(2,-he),re=Math.floor(L.image.width*ue),Oe=Math.floor(L.image.height*ue),qe=se!==null?se.x:0,Je=se!==null?se.y:0;E.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,he,0,0,qe,Je,re,Oe),I.unbindTexture()},this.copyTextureToTexture=function(L,se,he=null,ue=null,re=0){L.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,L=arguments[1],se=arguments[2],re=arguments[3]||0,he=null);let Oe,qe,Je,je,ct,dt,Qe,Ct,Gt,Wt=L.isCompressedTexture?L.mipmaps[re]:L.image;he!==null?(Oe=he.max.x-he.min.x,qe=he.max.y-he.min.y,Je=he.isBox3?he.max.z-he.min.z:1,je=he.min.x,ct=he.min.y,dt=he.isBox3?he.min.z:0):(Oe=Wt.width,qe=Wt.height,Je=Wt.depth||1,je=0,ct=0,dt=0),ue!==null?(Qe=ue.x,Ct=ue.y,Gt=ue.z):(Qe=0,Ct=0,Gt=0);let Ln=$e.convert(se.format),Lt=$e.convert(se.type),et;se.isData3DTexture?(E.setTexture3D(se,0),et=D.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(E.setTexture2DArray(se,0),et=D.TEXTURE_2D_ARRAY):(E.setTexture2D(se,0),et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,se.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,se.unpackAlignment);let bi=D.getParameter(D.UNPACK_ROW_LENGTH),Dt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),si=D.getParameter(D.UNPACK_SKIP_PIXELS),Js=D.getParameter(D.UNPACK_SKIP_ROWS),Bn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Wt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,je),D.pixelStorei(D.UNPACK_SKIP_ROWS,ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,dt);let no=L.isDataArrayTexture||L.isData3DTexture,Xt=se.isDataArrayTexture||se.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let di=te.get(L),io=te.get(se),Zn=te.get(di.__renderTarget),qi=te.get(io.__renderTarget);I.bindFramebuffer(D.READ_FRAMEBUFFER,Zn.__webglFramebuffer),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Je;Yi++)no&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.get(L).__webglTexture,re,dt+Yi),L.isDepthTexture?(Xt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.get(se).__webglTexture,re,Gt+Yi),D.blitFramebuffer(je,ct,Oe,qe,Qe,Ct,Oe,qe,D.DEPTH_BUFFER_BIT,D.NEAREST)):Xt?D.copyTexSubImage3D(et,re,Qe,Ct,Gt+Yi,je,ct,Oe,qe):D.copyTexSubImage2D(et,re,Qe,Ct,Gt+Yi,je,ct,Oe,qe);I.bindFramebuffer(D.READ_FRAMEBUFFER,null),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xt?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(et,re,Qe,Ct,Gt,Oe,qe,Je,Ln,Lt,Wt.data):se.isCompressedArrayTexture?D.compressedTexSubImage3D(et,re,Qe,Ct,Gt,Oe,qe,Je,Ln,Wt.data):D.texSubImage3D(et,re,Qe,Ct,Gt,Oe,qe,Je,Ln,Lt,Wt):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,Qe,Ct,Oe,qe,Ln,Lt,Wt.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,Qe,Ct,Wt.width,Wt.height,Ln,Wt.data):D.texSubImage2D(D.TEXTURE_2D,re,Qe,Ct,Oe,qe,Ln,Lt,Wt);D.pixelStorei(D.UNPACK_ROW_LENGTH,bi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,si),D.pixelStorei(D.UNPACK_SKIP_ROWS,Js),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bn),re===0&&se.generateMipmaps&&D.generateMipmap(et),I.unbindTexture()},this.copyTextureToTexture3D=function(L,se,he=null,ue=null,re=0){return L.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,ue=arguments[1]||null,L=arguments[2],se=arguments[3],re=arguments[4]||0),go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,he,ue,re)},this.initRenderTarget=function(L){te.get(L).__webglFramebuffer===void 0&&E.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?E.setTextureCube(L,0):L.isData3DTexture?E.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?E.setTexture2DArray(L,0):E.setTexture2D(L,0),I.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},$a=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new k,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Co=class extends Un{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,lo=new k,fr=new k,dr=new k,pr=new Ee,co=new Ee,Tp=new ot,Ma=new k,ho=new k,Sa=new k,Dd=new Ee,Nc=new Ee,Nd=new Ee,Ja=class extends zt{constructor(e=new Co){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Fs(n,3,0,!1)),ur.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ba(Ma.set(-.5,-.5,0),dr,o,fr,s,r),ba(ho.set(.5,-.5,0),dr,o,fr,s,r),ba(Sa.set(.5,.5,0),dr,o,fr,s,r),Dd.set(0,0),Nc.set(1,0),Nd.set(1,1);let a=e.ray.intersectTriangle(Ma,ho,Sa,!1,lo);if(a===null&&(ba(ho.set(-.5,.5,0),dr,o,fr,s,r),Nc.set(0,1),a=e.ray.intersectTriangle(Ma,Sa,ho,!1,lo),a===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:ts.getInterpolation(lo,Ma,ho,Sa,Dd,Nc,Nd,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ba(i,e,t,n,s,r){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(co.x=r*pr.x-s*pr.y,co.y=s*pr.x+r*pr.y):co.copy(pr),i.copy(e),i.x+=co.x,i.y+=co.y,i.applyMatrix4(Tp)}var Ud=new k,Od=new At,Bd=new At,h2=new k,Fd=new ot,wa=new k,Uc=new Gn,zd=new ot,Oc=new Pr,ja=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(s),e.ray.intersectsSphere(Uc)!==!1&&(zd.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(zd),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===H0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Od.fromBufferAttribute(s.attributes.skinIndex,e),Bd.fromBufferAttribute(s.attributes.skinWeight,e),Ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bd.getComponent(r);if(o!==0){let a=Od.getComponent(r);Fd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(h2.copy(Ud).applyMatrix4(Fd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Po=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qa=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new ot,u2=new ot,el=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:u2;Hd.multiplyMatrices(a,t[r]),Hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qa(t,e,e,jn,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Po),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},zs=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new ot,kd=new ot,Ea=[],Gd=new Nn,f2=new ot,uo=new We,fo=new Gn,Hs=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Gd.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),fo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),kd.multiplyMatrices(n,mr),uo.matrixWorld=kd,uo.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=r,l.object=this,t.push(l)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,yu,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ls=class extends Un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new k,nl=new k,Vd=new ot,po=new Pr,Ta=new Gn,Bc=new k,Wd=new k,Nr=class extends zt{constructor(e=new Pt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;Vd.copy(s).invert(),po.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),v=h.getX(y+1),x=Aa(this,e,po,l,p,v);x&&t.push(x)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=Aa(this,e,po,l,y,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=Aa(this,e,po,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=Aa(this,e,po,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(tl.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,r),t.distanceSqToSegment(tl,nl,Bc,Wd)>n)return;Bc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bc);if(!(l<e.near||l>e.far))return{distance:l,point:Wd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Xd=new k,qd=new k,ks=class extends Nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xd.fromBufferAttribute(t,s),qd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(qd);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},il=class extends Nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends Un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yd=new ot,Vh=new Pr,Ra=new Gn,Ca=new k,Ur=class extends zt{constructor(e=new Pt,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Yd.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);Ca.fromBufferAttribute(u,m),Kd(Ca,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Ca.fromBufferAttribute(u,g),Kd(Ca,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kd(i,e,t,n,s,r,o){let a=Vh.distanceSqToPoint(i);if(a<t){let l=new k;Vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var sl=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],o=[],a=new k,l=new ot;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(an(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wh=class extends Lo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pa=new k,Fc=new Eu,zc=new Eu,Hc=new Eu,Or=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Fc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),zc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Fc.calc(l),zc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function d2(i,e){let t=1-i;return t*t*e}function p2(i,e){return 2*(1-i)*i*e}function m2(i,e){return i*i*e}function So(i,e,t,n){return d2(i,e)+p2(i,t)+m2(i,n)}function g2(i,e){let t=1-i;return t*t*t*e}function x2(i,e){let t=1-i;return 3*t*t*i*e}function y2(i,e){return 3*(1-i)*i*i*e}function _2(i,e){return i*i*i*e}function bo(i,e,t,n,s){return g2(i,e)+x2(i,t)+y2(i,n)+_2(i,s)}var rl=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xh=class extends ei{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends ei{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qh=class extends ei{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends ei{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zd(a,l.x,c.x,h.x,u.x),Zd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Or,CubicBezierCurve:rl,CubicBezierCurve3:Xh,EllipseCurve:Lo,LineCurve:ol,LineCurve3:qh,QuadraticBezierCurve:al,QuadraticBezierCurve3:ll,SplineCurve:cl}),Yh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this}},cs=class extends Yh{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ol(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new al(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new rl(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Lo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ul=class i extends Pt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new k,d=new Ee,f=new k,g=new k,y=new k,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=t;v++){let x=n+v*h*s,_=Math.sin(x),T=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=l[3*w+0]*_,P=l[3*w+1],M=l[3*w+0]*T;c.push(R,P,M)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let _=x+v*e.length,T=_,w=_+e.length,R=_+e.length+1,P=_+1;r.push(T,w,P),r.push(R,P,w)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var fl=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nn=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function v(){let _=new k,T=new k,w=0,R=(t-e)/n;for(let P=0;P<=r;P++){let M=[],S=P/r,N=S*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,V=B*l+a,U=Math.sin(V),O=Math.cos(V);T.x=N*U,T.y=-S*n+m,T.z=N*O,u.push(T.x,T.y,T.z),_.set(U,R,O).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-S),M.push(g++)}y.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let S=y[M][P],N=y[M+1][P],G=y[M+1][P+1],B=y[M][P+1];(e>0||M!==0)&&(h.push(S,N,B),w+=3),(t>0||M!==r-1)&&(h.push(N,G,B),w+=3)}c.addGroup(p,w,0),p+=w}function x(_){let T=g,w=new Ee,R=new k,P=0,M=_===!0?e:t,S=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let N=g;for(let G=0;G<=s;G++){let V=G/s*l+a,U=Math.cos(V),O=Math.sin(V);R.x=M*O,R.y=m*S,R.z=M*U,u.push(R.x,R.y,R.z),d.push(0,S,0),w.x=U*.5+.5,w.y=O*.5*S+.5,f.push(w.x,w.y),g++}for(let G=0;G<s;G++){let B=T+G,V=N+G;_===!0?h.push(V,V+1,B):h.push(V+1,V,B),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kh=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new k,_=new k,T=new k;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],_),f(t[w+2],T),l(x,_,T,v)}function l(v,x,_,T){let w=T+1,R=[];for(let P=0;P<=w;P++){R[P]=[];let M=v.clone().lerp(_,P/w),S=x.clone().lerp(_,P/w),N=w-P;for(let G=0;G<=N;G++)G===0&&P===w?R[P][G]=M:R[P][G]=M.clone().lerp(S,G/N)}for(let P=0;P<w;P++)for(let M=0;M<2*(w-P)-1;M++){let S=Math.floor(M/2);M%2===0?(d(R[P][S+1]),d(R[P+1][S]),d(R[P][S])):(d(R[P][S+1]),d(R[P+1][S+1]),d(R[P+1][S]))}}function c(v){let x=new k;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let v=new k;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],_=o[v+2],T=o[v+4],w=Math.max(x,_,T),R=Math.min(x,_,T);w>.9&&R<.1&&(x<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let _=v*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){let v=new k,x=new k,_=new k,T=new k,w=new Ee,R=new Ee,P=new Ee;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),T.copy(v).add(x).add(_).divideScalar(3);let N=m(T);y(w,S+0,v,N),y(R,S+2,x,N),y(P,S+4,_,N)}}function y(v,x,_,T){T<0&&v.x===1&&(o[x]=v.x-1),_.x===0&&_.z===0&&(o[x]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Bi=class extends cs{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new cs().fromJSON(s))}return this}},v2={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=E2(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Do(r,o,t,a,l,f,0),o}};function Ap(i,e,t,n,s){let r,o;if(s===O2(i,e,t,n)>0)for(r=e;r<t;r+=n)o=$d(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=$d(r,i[r],i[r+1],o);return o&&Il(o,o.next)&&(Uo(o),o=o.next),o}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Il(t,t.next)||$t(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(i,e,t,n,s,r,o){if(!i)return;!o&&r&&P2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?S2(i,n,s,r):M2(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=b2(Gs(i),e,t),Do(i,e,t,n,s,r,2)):o===2&&w2(i,e,t,n,s,r):Do(Gs(i),e,t,n,s,r,1);break}}}function M2(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&yr(s,a,r,l,o,c,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S2(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Zh(f,g,e,t,n),v=Zh(y,m,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=v;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&yr(a,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,l,u,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&yr(a,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,l,u,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function b2(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Il(s,r)&&Rp(s,n,n.next,r)&&No(s,r)&&No(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Uo(n),Uo(n.next),n=i=r),n=n.next}while(n!==i);return Gs(n)}function w2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D2(o,a)){let l=Cp(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Do(o,e,t,n,s,r,0),Do(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E2(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ap(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(L2(c));for(s.sort(T2),r=0;r<s.length;r++)t=A2(s[r],t);return t}function T2(i,e){return i.x-e.x}function A2(i,e){let t=R2(i,e);if(!t)return e;let n=Cp(t,i);return Gs(n,n.next),Gs(t,t.next)}function R2(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&yr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),No(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&C2(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function C2(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function P2(i,e,t,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,I2(s)}function I2(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Zh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function D2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!N2(i,e)&&(No(i,e)&&No(e,i)&&U2(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Il(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Il(i,e){return i.x===e.x&&i.y===e.y}function Rp(i,e,t,n){let s=La($t(i,e,t)),r=La($t(i,e,n)),o=La($t(t,n,i)),a=La($t(t,n,e));return!!(s!==r&&o!==a||s===0&&Ia(i,t,e)||r===0&&Ia(i,n,e)||o===0&&Ia(t,i,n)||a===0&&Ia(t,e,n))}function Ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function N2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function No(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function U2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cp(i,e){let t=new $h(i.i,i.x,i.y),n=new $h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $d(i,e,t,n){let s=new $h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function O2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jd(e),jd(n,e);let o=e.length;t.forEach(Jd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jd(n,t[l]);let a=v2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Br=class i extends Pt{constructor(e=new Bi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:B2,x,_=!1,T,w,R,P;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),w=new k,R=new k,P=new k),d||(m=0,f=0,g=0,y=0);let M=a.extractPoints(c),S=M.shape,N=M.holes;if(!rs.isClockWise(S)){S=S.reverse();for(let J=0,ae=N.length;J<ae;J++){let D=N[J];rs.isClockWise(D)&&(N[J]=D.reverse())}}let B=rs.triangulateShape(S,N),V=S;for(let J=0,ae=N.length;J<ae;J++){let D=N[J];S=S.concat(D)}function U(J,ae,D){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ae,D)}let O=S.length,Y=B.length;function C(J,ae,D){let X,K,le,I=J.x-ae.x,$=J.y-ae.y,te=D.x-J.x,E=D.y-J.y,b=I*I+$*$,z=I*E-$*te;if(Math.abs(z)>Number.EPSILON){let ne=Math.sqrt(b),ee=Math.sqrt(te*te+E*E),oe=ae.x-$/ne,Te=ae.y+I/ne,xe=D.x-E/ee,ye=D.y+te/ee,Fe=((xe-oe)*E-(ye-Te)*te)/(I*E-$*te);X=oe+I*Fe-J.x,K=Te+$*Fe-J.y;let Me=X*X+K*K;if(Me<=2)return new Ee(X,K);le=Math.sqrt(Me/2)}else{let ne=!1;I>Number.EPSILON?te>Number.EPSILON&&(ne=!0):I<-Number.EPSILON?te<-Number.EPSILON&&(ne=!0):Math.sign($)===Math.sign(E)&&(ne=!0),ne?(X=-$,K=I,le=Math.sqrt(b)):(X=I,K=$,le=Math.sqrt(b/2))}return new Ee(X/le,K/le)}let W=[];for(let J=0,ae=V.length,D=ae-1,X=J+1;J<ae;J++,D++,X++)D===ae&&(D=0),X===ae&&(X=0),W[J]=C(V[J],V[D],V[X]);let H=[],Z,me=W.concat();for(let J=0,ae=N.length;J<ae;J++){let D=N[J];Z=[];for(let X=0,K=D.length,le=K-1,I=X+1;X<K;X++,le++,I++)le===K&&(le=0),I===K&&(I=0),Z[X]=C(D[X],D[le],D[I]);H.push(Z),me=me.concat(Z)}for(let J=0;J<m;J++){let ae=J/m,D=f*Math.cos(ae*Math.PI/2),X=g*Math.sin(ae*Math.PI/2)+y;for(let K=0,le=V.length;K<le;K++){let I=U(V[K],W[K],X);F(I.x,I.y,-D)}for(let K=0,le=N.length;K<le;K++){let I=N[K];Z=H[K];for(let $=0,te=I.length;$<te;$++){let E=U(I[$],Z[$],X);F(E.x,E.y,-D)}}}let fe=g+y;for(let J=0;J<O;J++){let ae=d?U(S[J],me[J],fe):S[J];_?(R.copy(T.normals[0]).multiplyScalar(ae.x),w.copy(T.binormals[0]).multiplyScalar(ae.y),P.copy(x[0]).add(R).add(w),F(P.x,P.y,P.z)):F(ae.x,ae.y,0)}for(let J=1;J<=h;J++)for(let ae=0;ae<O;ae++){let D=d?U(S[ae],me[ae],fe):S[ae];_?(R.copy(T.normals[J]).multiplyScalar(D.x),w.copy(T.binormals[J]).multiplyScalar(D.y),P.copy(x[J]).add(R).add(w),F(P.x,P.y,P.z)):F(D.x,D.y,u/h*J)}for(let J=m-1;J>=0;J--){let ae=J/m,D=f*Math.cos(ae*Math.PI/2),X=g*Math.sin(ae*Math.PI/2)+y;for(let K=0,le=V.length;K<le;K++){let I=U(V[K],W[K],X);F(I.x,I.y,u+D)}for(let K=0,le=N.length;K<le;K++){let I=N[K];Z=H[K];for(let $=0,te=I.length;$<te;$++){let E=U(I[$],Z[$],X);_?F(E.x,E.y+x[h-1].y,x[h-1].x+D):F(E.x,E.y,u+D)}}}Q(),ge();function Q(){let J=s.length/3;if(d){let ae=0,D=O*ae;for(let X=0;X<Y;X++){let K=B[X];ie(K[2]+D,K[1]+D,K[0]+D)}ae=h+m*2,D=O*ae;for(let X=0;X<Y;X++){let K=B[X];ie(K[0]+D,K[1]+D,K[2]+D)}}else{for(let ae=0;ae<Y;ae++){let D=B[ae];ie(D[2],D[1],D[0])}for(let ae=0;ae<Y;ae++){let D=B[ae];ie(D[0]+O*h,D[1]+O*h,D[2]+O*h)}}n.addGroup(J,s.length/3-J,0)}function ge(){let J=s.length/3,ae=0;we(V,ae),ae+=V.length;for(let D=0,X=N.length;D<X;D++){let K=N[D];we(K,ae),ae+=K.length}n.addGroup(J,s.length/3-J,1)}function we(J,ae){let D=J.length;for(;--D>=0;){let X=D,K=D-1;K<0&&(K=J.length-1);for(let le=0,I=h+m*2;le<I;le++){let $=O*le,te=O*(le+1),E=ae+X+$,b=ae+K+$,z=ae+K+te,ne=ae+X+te;ce(E,b,z,ne)}}}function F(J,ae,D){l.push(J),l.push(ae),l.push(D)}function ie(J,ae,D){de(J),de(ae),de(D);let X=s.length/3,K=v.generateTopUV(n,s,X-3,X-2,X-1);_e(K[0]),_e(K[1]),_e(K[2])}function ce(J,ae,D,X){de(J),de(ae),de(X),de(ae),de(D),de(X);let K=s.length/3,le=v.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);_e(le[0]),_e(le[1]),_e(le[3]),_e(le[1]),_e(le[2]),_e(le[3])}function de(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function _e(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return F2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,e.options)}},B2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(d,1-g),new Ee(y,1-p)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(f,1-g),new Ee(m,1-p)]}};function F2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oo=class i extends Kh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var dl=class i extends Pt{constructor(e=new Bi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;rs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];rs.isClockWise(v)===!0&&(g[m]=v.reverse())}let y=rs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){let v=y[m],x=v[0]+u,_=v[1]+u,T=v[2]+u;n.push(x,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z2(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function z2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var hs=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,d=new k,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(w+_,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=h[p][v+1],_=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&f.push(x,_,w),(p!==n-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pl=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ml=class i extends Pt{constructor(e=new ll(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ee,h=new k,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){h=e.getPointAt(x/t,h);let _=o.normals[x],T=o.binormals[x];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,P=Math.sin(R),M=-Math.cos(R);l.x=M*_.x+P*T.x,l.y=M*_.y+P*T.y,l.z=M*_.z+P*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){let T=(s+1)*(x-1)+(_-1),w=(s+1)*x+(_-1),R=(s+1)*x+_,P=(s+1)*(x-1)+_;g.push(T,w,P),g.push(w,R,P)}}function v(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gl=class extends jt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Le=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gp,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Le{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Da(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function H2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function k2(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Pp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jh=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=e,a=2*t-n;break;case Hf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,l=2*n-t;break;case Hf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[c+T]+x*o[l+T]+_*o[u+T];return r}},jh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Qh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&H2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Rr;var fs=class extends ti{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ar;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ti{};xl.prototype.ValueTypeName="color";var Fi=class extends ti{};Fi.prototype.ValueTypeName="number";var eu=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},zi=class extends ti{InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ti{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ar;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends ti{};Hi.prototype.ValueTypeName="vector";var yl=class{constructor(e="",t=-1,n=[],s=k0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(V2(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=k2(l);l=Qd(l,1,h),c=Qd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,y){if(f.length!==0){let m=[],p=[];Pp(f,m,p,g),m.length!==0&&y.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let x=d[g];m.push(x.time),p.push(x.morphTarget===y?1:0)}s.push(new Fi(".morphTargetInfluence["+y+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Hi,f+".position",d,"pos",s),n(zi,f+".quaternion",d,"rot",s),n(Hi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function G2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return xl;case"quaternion":return zi;case"bool":case"boolean":return fs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function V2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=G2(i.type);if(i.times===void 0){let t=[],n=[];Pp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ns={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},W2=new tu,ki=class{constructor(e){this.manager=e!==void 0?e:W2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},Bo=class extends ki{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ns.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:_})=>{if(x)p.close();else{y+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let w=0,R=h.length;w<R;w++){let P=h[w];P.onProgress&&P.onProgress(T)}p.enqueue(_),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new nu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ns.add(e,c);let h=Ci[e];delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var iu=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=To("img");function l(){h(),ns.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _l=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new iu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vl=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kc=new ot,ep=new k,tp=new k,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=class extends Fo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vs=class extends Fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},np=new ot,mo=new k,Gc=new k,ru=class extends Fo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),Gc.copy(n.position),Gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gc),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np)}},zr=class extends Fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ou=class extends Fo{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ml=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ns.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ns.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ns.add(e,l),r.manager.itemStart(e)}};var Sl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ip(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ip();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ip(){return performance.now()}var Tu="\\[\\]\\.:\\/",X2=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",q2="[^"+Tu.replace("\\.","")+"]",Y2=/((?:WC+[\/:])*)/.source.replace("WC",Au),K2=/(WCOD+)?/.source.replace("WCOD",q2),Z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),$2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),J2=new RegExp("^"+Y2+K2+Z2+$2+"$"),j2=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X2,"")}static parseTrackName(e){let t=J2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=au;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lu);var Ll={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},e_=new as(-1,1,1,-1,0,1),Ru=class extends Pt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},t_=new Ru,gs=class{constructor(e){this._mesh=new We(t_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gr=class extends Wn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ms.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new gs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ko=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Dl=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Ll),this.copyPass.material.blending=mi,this.clock=new Sl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ko!==void 0&&(o instanceof ko?n=!0:o instanceof Dl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ul=class extends Wn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Re}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ip={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vr=class i extends Wn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Re(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:Vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new yn(r,o,{type:Vn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new yn(r,o,{type:Vn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Ip;this.highPassUniforms=ms.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ll;this.copyUniforms=ms.clone(h.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Os,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Re,this.oldClearAlpha=1,this.basic=new qt,this.fsQuad=new gs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Vr.BlurDirectionX=new Ee(1,0);Vr.BlurDirectionY=new Ee(0,1);var Lp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ol=class extends Wn{constructor(){super();let e=Lp;this.uniforms=ms.clone(e.uniforms),this.material=new gl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===du&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Bl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=Dp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new kt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let y=h.getComponent(d,g);a.setComponent(d+u,g,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Cu(i,e){if(e===mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ho||e===Tl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ho)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Fl=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ps.extractUrlBase(e);o=ps.resolveURL(c,this.path)}else o=ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Bo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fp){try{o[_t.KHR_BINARY_GLTF]=new Ju(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new Nu;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new ju(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new Qu;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new ef;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function n_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Du=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zr(h),c.distance=u;break;case"spot":c=new Vs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nu=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,tn))}return Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],En)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,tn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],En),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],En),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,tn)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ku=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zu=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},$u=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let y=new ot,m=new k,p=new kn,v=new k(1,1,1),x=new Hs(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,y.compose(m,p,v));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];x.instanceColor=new zs(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);zt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Fp="glTF",Go=12,Np={JSON:1313821514,BIN:5130562},Ju=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Go),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Go,r=new DataView(e,Go),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Np.JSON){let c=new Uint8Array(e,Go+o,a);this.content=n.decode(c)}else if(l===Np.BIN){let c=Go+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=nf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=nf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Wr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(f)},a,c,En,d)})})}},Qu=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ef=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},zl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,y=g-c,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+u;for(let _=0;_!==a;_++){let T=o[y+_+a],w=o[y+_+l]*h,R=o[g+_+a],P=o[g+_]*h;r[_]=v*T+x*w+m*R+p*P}return r}},i_=new kn,tf=class extends zl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Up={9728:wn,9729:Dn,9984:pu,9985:yo,9986:gr,9987:Jn},Op={33071:Li,33648:wo,10497:Ui},Pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s_={CUBICSPLINE:void 0,LINEAR:Rr,STEP:Ar},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function a_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l_(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lu(t.attributes):e=i.indices+":"+Lu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lu(i.targets[n]);return e}function Lu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h_=new ot,rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new _l(this.options.manager):this.textureLoader=new Ml(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ws(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ps.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Pu[s.type],a=Wr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Pu[s.type],c=Wr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(y=new c(a,p*f,s.count*f/h),x=new Dr(y,f/h),t.cache.add(v,x)),m=new Fs(x,l,d%f/h,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),m=new kt(y,l,g);if(s.sparse!==void 0){let p=Pu.SCALAR,v=Wr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new v(o[1],x,s.sparse.count*p),w=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=T.length;R<P;R++){let M=T[R];if(m.setX(M,w[R*l]),l>=2&&m.setY(M,w[R*l+1]),l>=3&&m.setZ(M,w[R*l+2]),l>=4&&m.setW(M,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Up[d.magFilter]||Dn,h.minFilter=Up[d.minFilter]||Jn,h.wrapS=Op[d.wrapS]||Ui,h.wrapT=Op[d.wrapT]||Ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let m=new dn(y);m.needsUpdate=!0,d(m)}),t.load(ps.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Gi(u,o),u.userData.mimeType=o.mimeType||c_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Io,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ls,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Le}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],En),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,tn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);let h=r.alphaMode||Iu.OPAQUE;if(h===Iu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Iu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],En)}return r.emissiveTexture!==void 0&&o!==qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,tn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ws(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=l_(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Bp(new Pt,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?r_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],m=o[f],p,v=c[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ja(y,v):new We(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?p.geometry=Cu(p.geometry,Tl):m.mode===ni.TRIANGLE_FAN&&(p.geometry=Cu(p.geometry,Ho));else if(m.mode===ni.LINES)p=new ks(y,v);else if(m.mode===ni.LINE_STRIP)p=new Nr(y,v);else if(m.mode===ni.LINE_LOOP)p=new il(y,v);else if(m.mode===ni.POINTS)p=new Ur(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&a_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),m.extensions&&Ws(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];let d=new bt;r.extensions&&Ws(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Cl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new as(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ot;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new el(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let _=d[v],T=f[v],w=g[v],R=y[v],P=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,T,w,R,P);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new yl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,h_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Po:c.length>1?h=new bt:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let u=new ot;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bt;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Ws(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Un||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];xs[r.path]===xs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(xs[r.path]){case xs.weights:c=Fi;break;case xs.rotation:c=zi;break;case xs.position:case xs.scale:c=Hi;break;default:switch(n.itemSize){case 1:c=Fi;break;case 2:case 3:default:c=Hi;break}break}let h=s.interpolation!==void 0?s_[s.interpolation]:Rr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+xs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zi?tf:zl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u_(i,e,t){let n=e.attributes,s=new Nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let h=sf(Wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,l=new k;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=sf(Wr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=nf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return xt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Gi(i,e),u_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o_(i,e.targets,t):i})}var f_="./shutoko/",Et=(i,e,t)=>i<e?e:i>t?t:i,Xe=(i,e,t)=>i+(e-i)*t,Zp=i=>i*i*(3-2*i),qn=(i,e,t)=>Zp(Et((t-i)/(e-i),0,1)),of=1234567,st=()=>(of=of*16807%2147483647,(of-1)/2147483646),De=(i,e)=>i+(e-i)*st(),ve=(i=0,e=0,t=0)=>new k(i,e,t),Ye=i=>document.getElementById(i),ws={get(i,e){try{let t=localStorage.getItem("shutoko_"+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("shutoko_"+i,JSON.stringify(e))}catch{}}},ys=i=>{let e=Ye("lbar");e&&(e.style.width=(i*100).toFixed(0)+"%")},Xs=()=>new Promise(i=>requestAnimationFrame(()=>i())),$p="ontouchstart"in window||navigator.maxTouchPoints>1,d_=/iPad|iPhone|Android|Mobile/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Be=Object.assign({mode:"free",tod:"night",traffic:!0,trans:"at",quality:d_?"low":"high",assist:!0,sound:!0,car:"ae",paint:0,pa:"start",course:"full",room:"main",laps:1,ghost:!1},ws.get("settings",{})),Es={low:{pr:1,shadow:1024,soft:!1,bloom:!1,traffic:14,lampLights:0,lampShadows:0,headShadow:!1,density:.45,far:2600,aa:!1},mid:{pr:1.25,shadow:2048,soft:!0,bloom:!0,traffic:26,lampLights:4,lampShadows:0,headShadow:!1,density:.75,far:4200,aa:!0},high:{pr:2,shadow:4096,soft:!0,bloom:!0,traffic:40,lampLights:8,lampShadows:2,headShadow:!0,density:1,far:7e3,aa:!0}},p_=Es[Be.quality],bf=Ye("gl"),rn=new Za({canvas:bf,antialias:!0,powerPreference:"high-performance",stencil:!0});rn.outputColorSpace=tn;rn.toneMapping=zo;rn.shadowMap.enabled=!0;rn.shadowMap.type=wl;var Jt=new Ro,vt=new ln(62,innerWidth/innerHeight,.1,7e3);Jt.add(vt);var Jp=rn.capabilities.getMaxAnisotropy(),m_=`#1,2,0,1,4,40|-136,-1067 -53,-1270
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
#11,2,0,1,2,40|-178,-977 -136,-1067`,Xn={x0:-3800,z0:-7400,cell:50,nx:160,nz:352,rle:"141.1.18,140.2.18,140.1.19,160,160,160,138.1.21,137.2.21,137.1.22,137.1.22,136.2.22,136.1.23,160,160,134.2.24,134.1.25,133.2.25,132.2.26,132.2.26,131.2.27,131.1.28,160,160,160,128.1.31,160,160,160,160,127.2.31,127.2.31,127.2.31,127.2.31,160,54.1.105,54.3.103,55.1.13.2.59.1.29,69.2.58.3.28,130.3.27,64.1.65.4.26,63.2.66.3.26,132.2.26,160,64.1.69.2.24,49.2.12.2.70.1.24,49.2.13.1.70.2.23,135.2.23,134.3.23,134.3.23,134.3.23,76.1.1.1.55.3.23,133.4.23,134.1.25,49.1.84.1.25,49.2.80.2.27,50.2.78.3.27,50.3.77.3.27,51.3.76.2.28,52.3.74.2.29,53.2.74.1.30,54.2.104,55.2.103,55.3.3.2.2.1.94,56.2.3.2.97,126.2.32,126.2.32,74.1.85,73.2.85,125.1.34,124.3.33,124.3.33,124.3.33,122.5.33,122.6.32,121.7.32,121.6.33,121.2.2.2.33,116.1.43,116.3.41,115.4.41,115.3.42,115.2.43,114.3.43,114.3.43,114.3.43,115.1.44,160,160,112.2.15.3.28,112.3.12.6.27,110.4.12.8.26,109.4.13.8.26,109.3.14.9.25,107.5.14.10.24,105.6.15.11.23,103.7.16.12.22,103.6.17.13.21,103.5.18.9.2.2.21,103.4.15.2.4.5.27,99.5.18.2.5.3.28,98.6.17.3.5.3.10.1.17,97.6.26.2.29,97.4.59,97.3.18.1.41,89.3.26.1.41,88.4.68,87.5.2.1.19.2.44,85.6.2.3.17.2.14.1.30,84.6.3.2.34.1.30,83.6.40.1.30,82.8.19.1.19.1.30,85.7.17.1.18.4.18.2.8,84.9.14.1.19.5.28,84.10.12.2.18.6.28,84.5.3.2.31.7.28,83.6.35.8.22.1.5,83.6.33.10.22.2.2.2,83.6.32.12.22.5,82.7.10.2.20.13.22.4,83.6.9.3.20.13.22.4,82.8.7.3.17.1.4.11.24.3,79.2.1.8.5.4.17.3.6.6.26.2.1,78.12.4.4.17.5.5.5.27.2.1,77.13.3.5.16.8.3.3.30.2,77.20.17.9.2.2.33,77.17.16.2.1.11.23.1.12,77.16.16.4.1.10.14.2.6.3.11,76.17.15.4.5.6.16.2.4.3.12,76.6.2.10.12.7.4.5.17.3.3.1.14,77.18.10.10.2.4.18.5.16,77.19.8.15.20.5.16,76.20.7.14.22.5.16,75.22.4.15.22.5.17,75.23.2.16.21.7.16,74.41.20.9.16,74.39.21.11.15,74.38.23.2.1.7.15,76.35.27.6.16,77.6.1.26.20.1.8.5.16,77.6.1.25.19.3.9.3.17,77.31.19.6.27,77.6.5.18.20.6.28,77.8.3.17.24.1.30,77.28.55,63.1.13.29.54,77.30.13.3.37,77.30.10.2.3.1.37,77.31.8.7.37,77.32.5.7.39,77.33.3.8.39,77.18.2.14.3.6.40,77.19.1.15.4.3.41,69.1.7.34.49,67.4.7.32.50,67.4.7.3.1.28.50,68.2.2.7.6.18.6.1.46.4,55.1.9.16.6.11.54.8,64.22.1.10.4.1.49.9,63.27.3.3.3.3.7.1.41.9,62.27.5.2.1.6.6.3.39.9,63.27.4.4.1.5.5.3.39.9,63.24.2.2.1.3.5.5.46.9,62.6.6.12.3.5.6.6.45.9,62.5.8.12.1.6.5.7.45.9,62.5.8.19.2.11.5.2.37.9,62.4.9.32.43.10,63.2.10.18.1.13.8.1.34.10,63.1.11.7.1.23.9.1.33.11,63.1.11.7.1.22.44.11,63.2.10.28.47.10,63.1.11.27.48.10,63.1.11.26.17.2.30.10,62.3.10.25.19.1.30.10,62.3.10.23.21.2.14.1.15.9,62.3.10.13.1.7.23.3.12.2.15.9,62.3.10.20.25.1.9.7.14.9,62.3.10.19.36.8.14.8,62.3.10.17.32.1.6.7.14.8,61.4.10.16.31.3.7.7.13.8,60.5.10.15.30.4.9.7.12.8,59.5.12.14.30.3.10.7.11.9,60.4.12.14.28.5.11.7.10.9,60.4.12.14.27.6.12.7.8.10,61.2.12.15.26.7.12.7.7.11,53.1.8.1.12.15.26.8.12.7.6.11,52.1.9.2.11.15.26.9.12.7.4.12,62.2.11.15.26.9.12.7.4.12,62.1.12.15.26.10.12.7.2.13,52.1.22.14.28.10.12.21,75.14.29.9.12.21,62.2.12.12.30.10.12.20,62.2.12.11.32.10.12.19,53.2.7.2.12.10.4.3.27.9.12.19,53.2.21.9.5.4.26.10.12.18,54.1.20.9.6.4.27.10.11.18,66.17.7.4.28.9.12.17,65.17.9.3.2.3.23.10.12.16,66.15.4.9.3.3.23.10.11.16,69.2.2.7.3.12.2.3.24.9.11.16,74.5.3.20.22.10.9.17,75.3.3.21.23.9.9.17,80.13.1.9.23.9.7.18,79.10.2.2.1.10.22.10.5.19,79.10.2.14.22.10.4.19,61.2.16.26.23.9.3.20,61.2.17.26.22.10.2.20,80.27.22.31,80.28.22.30,81.27.22.9.2.19,81.28.22.8.2.19,81.17.2.10.22.8.2.18,81.29.22.8.2.18,82.29.22.8.2.17,82.29.23.8.2.15.1,82.30.22.8.2.13.3,60.2.21.30.22.8.1.12.4,60.2.21.19.2.9.22.9.1.9.6,83.31.20.19.7,83.32.18.18.9,83.22.1.9.18.17.10,84.32.16.15.13,85.32.15.14.14,85.17.2.13.16.12.15,86.16.2.14.15.11.16,86.16.3.14.11.2.1.11.16,59.2.26.32.10.4.1.9.17,59.2.27.32.8.6.1.8.17,58.2.28.33.7.6.2.6.18,58.2.29.33.5.8.1.5.19,57.2.31.32.5.14.19,56.3.31.33.3.15.19,46.2.8.2.33.32.3.11.1.2.20,46.1.9.1.34.47.22,45.1.46.46.22,92.46.22,44.1.48.45.22,43.2.49.43.18.2.3,43.2.49.42.17.5.2,43.1.10.2.39.40.17.6.2,42.2.10.2.40.39.15.9.1,42.2.10.2.40.38.14.10.2,42.2.10.2.41.37.13.7.4.1.1,53.3.41.36.14.5.6.2,53.2.43.34.15.4.6.3,53.2.44.33.11.1.14.2,99.33.9.4.15,100.31.8.6.15,100.31.7.7.15,100.32.4.7.17,101.32.2.7.18,101.39.20,102.37.21,103.35.22,53.2.48.34.23,53.3.48.33.23,53.5.46.32.24,53.5.47.30.2.4.19,53.5.48.36.18,53.5.48.37.17,48.2.3.5.48.24.3.11.16,45.4.5.3.48.24.3.13.15,42.4.8.3.47.24.3.15.14,42.1.11.3.46.45.12,36.2.17.3.44.47.11,35.4.16.3.43.49.10,35.3.17.3.42.53.7,35.3.17.3.42.23.2.30.5,35.3.18.2.43.21.2.32.4,35.3.64.6.3.10.2.34.3,35.3.20.1.44.2.8.7.2.36.2,36.3.18.3.54.5.2.39,36.3.19.2.55.3.2.40,36.3.19.2.59.41,37.1.21.1.58.42,60.1.23.2.32.42,60.2.57.41,59.3.58.40,60.3.23.1.35.38,60.3.22.2.4.3.29.37,60.3.22.9.30.36,61.3.21.9.31.35,61.3.22.7.32.35,62.2.22.6.33.35,62.3.20.6.32.26.1.10,62.3.57.38,61.5.18.2.36.38,61.5.16.5.35.38,61.5.15.7.33.39,61.4.3.2.4.86,61.3.3.3.4.86,57.2.7.4.5.85,45.4.8.1.7.5.5.85,44.8.13.6.4.10.4.71,45.7.13.7.3.8.17.60,45.6.15.6.28.60,44.6.16.5.28.60.1,44.6.17.4.28.60.1,45.4.18.3.28.62,45.4.18.3.27.63,46.4.17.3.27.63,47.3.17.4.25.64,47.3.18.3.25.64,48.3.17.3.24.65,49.2.18.3.22.22.7.37,51.2.12.1.3.3.21.14.17.36,52.2.11.2.2.3.21.8.23.36,53.1.14.5.19.4.28.36,65.9.17.4.30.35,64.11.16.3.31.35,59.1.3.13.14.4.32.34,59.19.11.4.33.34,59.21.9.3.35.33,59.22.8.3.36.32,60.23.6.2.37.32,60.24.45.31,62.26.42.30,62.27.41.30,64.8.3.13.43.29,65.5.7.10.44.29,66.3.9.9.45.28,66.2.11.7.47.27,80.5.48.27,80.5.49.26,63.2.16.3.50.26,62.3.70.25,62.3.71.24,62.2.72.24,137.23,62.1.74.23,61.3.74.22,61.3.75.21,61.2.76.21,139.21,140.20,141.19,141.19,142.18,142.18,143.17,144.16,144.16,145.15,145.15,146.14,146.14,147.13,147.13,148.12,149.11,149.11,150.10,150.10"},g_=[{id:"heiwajima",name:"\u5E73\u548C\u5CF6PA",lat:35.58426,lon:139.74379},{id:"oi",name:"\u5927\u4E95PA",lat:35.59264,lon:139.755},{id:"shibaura",name:"\u829D\u6D66PA",lat:35.64394,lon:139.75757,lower:!0}].map(i=>Object.assign(i,{x:(i.lon-139.76)*111320*Math.cos(35.64*Math.PI/180),z:-(i.lat-35.64)*111320})),x_=`R,4,3,B,,\u9996\u90FD\u9AD8\u901F\u6E7E\u5CB8\u7DDA|-861,1307 -283,238 -199,96 -153,27 -110,-31 -79,-69 -20,-135 79,-228 115,-259 202,-325 277,-374 368,-427 705,-612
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
IS,0,,,,\u5927\u9ED2\u3075\u982D|1377,1324 1206,1530 1219,1542 1834,809 2439,560 2432,553 2420,565 1991,733 1612,88 1646,67 1611,7 737,523 414,343 399,317 1324,-228 1287,-832 1099,-1149 -193,-645 -881,-311 -879,-305 -698,-392 -572,-57 -651,121 -854,-24 -914,-158 -920,-155 -858,-18 -245,415 1102,1168`,Mt=(()=>{let i=x_.trim().split(`
`).map(n=>{let[s,r]=n.split("|"),[o,a,l,c,h,u]=s.split(",");return{kind:o,layer:+a||0,lanes:+l||0,ref:c,height:+h||0,name:u,pts:r.trim().split(" ").map(d=>d.split(",").map(Number))}}),e=n=>i.filter(s=>s.kind===n);return{items:i,of:e,find:(n,s,r)=>i.find(o=>o.kind===n&&o.pts[0][0]===s&&o.pts[0][1]===r),lot:e("PK")[0].pts,rest:e("RA")[0].pts,island:e("IS")[0].pts}})();function Kn(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var df=[.3,8,16,25,34,43];function y_(i,e){return!(Kn(Mt.island,i,e)||i<-2600&&e>1500||e<-1700)}function __(){let i=[],e=df,t=(p,v,x,_,T)=>{let w=i[i.length-1];w&&Math.hypot(w[0]-p,w[1]-v)<5||i.push([p,v,x,T,_,""])},n=(p,v,x)=>Mt.find(p,v,x).pts,s=(p,v,x)=>{let _=R=>{let P={d:1e9};for(let M=0;M<p.length-1;M++){let S=p[M],N=p[M+1],G=N[0]-S[0],B=N[1]-S[1],V=G*G+B*B||1,U=Et(((R[0]-S[0])*G+(R[1]-S[1])*B)/V,0,1),O=[S[0]+G*U,S[1]+B*U],Y=Math.hypot(R[0]-O[0],R[1]-O[1]);Y<P.d&&(P={d:Y,i:M,q:O})}return P},T=v?_(v):{i:0,q:p[0]},w=x?_(x):{i:p.length-2,q:p[p.length-1]};return[T.q,...p.slice(T.i+1,w.i+1),w.q]},r=(p,v,x,_,T)=>{let w=0,R=[];for(let M=0;M<p.length-1;M++){let S=Math.hypot(p[M+1][0]-p[M][0],p[M+1][1]-p[M][1]);R.push(S),w+=S}let P=0;for(let M=0;M<p.length-1;M++){let S=Math.max(1,Math.round(R[M]/12));for(let N=0;N<S;N++){let G=N/S;t(Xe(p[M][0],p[M+1][0],G),Xe(p[M][1],p[M+1][1],G),Xe(v,x,(P+R[M]*G)/(w||1)),_,T)}P+=R[M]}};r(n("S",104,-35),e[0],e[0],5,2),r(s(n("R",92,-38),null,[203,-190]),e[0],e[2],4,1),r(s(n("R",209,-206),[200,-228],null),e[2],e[2],4,1),r(s(n("R",-774,-3178),[-56,56],null),e[2],e[2],4,2),r(n("R",-19,79),e[2],e[3],4,2),r(n("R",24,98),e[3],e[3],4,2),r(n("R",94,104),e[3],e[3],4,1),r(n("R",231,-294),e[3],e[5],4,1),r(n("R",321,-419),e[5],e[4],4,2);let o=s(n("R",705,-612),null,[790,-660]);r(o,e[4],e[4],2,3);let a=n("R",1142,-833),l=o[o.length-1],c=o[o.length-2],h=[l[0]-c[0],l[1]-c[1]];{let p=Math.hypot(h[0],h[1]);h=[h[0]/p,h[1]/p]}let u=s(a,[l[0],l[1]],null)[0],d=-h[1],f=h[0];(u[0]-l[0])*d+(u[1]-l[1])*f<0&&(d=-d,f=-f);let g=70,y=[(l[0]+u[0])/2,(l[1]+u[1])/2],m=[y[0]+h[0]*(g+60),y[1]+h[1]*(g+60)];t(l[0]+h[0]*40-d*10,l[1]+h[1]*40-f*10,e[4],2,2);for(let p=0;p<=14;p++){let v=-Math.PI/2+Math.PI*p/14;t(m[0]+g*(Math.cos(v)*h[0]+Math.sin(v)*d),m[1]+g*(Math.cos(v)*h[1]+Math.sin(v)*f),e[4],2,2)}return t(u[0]+h[0]*40+d*10,u[1]+h[1]*40+f*10,e[4],2,2),r(s(a,u,null),e[4],e[4],2,3),r(n("R",562,-518),e[4],e[4],4,1),r(n("R",297,-341),e[4],e[5],4,1),r(n("R",175,76),e[5],e[5],4,1),r(n("R",94,108),e[5],e[5],4,2),r(n("R",23,100),e[5],e[4],4,2),r(s(n("R",-21,82),null,[-58,59]),e[4],e[3],4,1),r(n("R",-58,59),e[3],e[3],4,1),r(n("R",159,-308),e[3],e[0],4,1),i}var Zo={c1:{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA\uFF08\u5185\u56DE\u308A\uFF09",ways:[2,54],km:13.8},wangan:{name:"\u6E7E\u5CB8\u30FB\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",ways:[55,91],km:24.5},full:{name:"\u30D5\u30EB\u30B3\u30FC\u30B9\uFF08C1\uFF0B\u7FBD\u7530\uFF0B\u6E7E\u5CB8\uFF0B\u53F0\u5834\uFF09",ways:[0,91],km:38.1},daikoku:{name:"\u5927\u9ED2PA\uFF08\u5358\u4F53\u30DE\u30C3\u30D7\uFF09",custom:!0,km:5.6}},v_={C1:0,11:1,B:2,1:3},M_=m_.trim().split(`
`).map(i=>{let[e,t]=i.split("|"),[n,s,r,o,a,l]=e.slice(1).split(",");return{ref:n,layer:+s,tunnel:r==="1",bridge:o==="1",lanes:+a||(n==="B"?3:2),maxspeed:+l||0,pts:t.trim().split(" ").map(c=>c.split(",").map(Number))}}),Xo=(()=>{let i=new Uint8Array(Xn.nx*Xn.nz);return Xn.rle.split(",").forEach((e,t)=>{let n=0,s=0;for(let r of e.split(".")){for(let o=0;o<+r;o++)i[t*Xn.nx+n++]=s;s^=1}}),i})();function Kl(i,e){if(Be.course==="daikoku")return y_(i,e);let t=Math.floor((i-Xn.x0)/Xn.cell),n=Math.floor((e-Xn.z0)/Xn.cell);return t<0||n<0||t>=Xn.nx||n>=Xn.nz?i>3e3&&e>-2e3:Xo[n*Xn.nx+t]===1}var yi=(i,e)=>!Kl(i,e),hi=Zo[Be.course]?Be.course:"full";function S_(i){return i.tunnel?i.ref==="B"?-18:-9:i.layer>=4&&i.ref==="11"?46:i.layer>=1?7+i.layer*5:i.layer<0?-7:i.ref==="C1"?-6.5:1.5}var Hl=Zo[hi].custom?__():(()=>{let[i,e]=Zo[hi].ways,t=M_.slice(i,e+1),n=[],s=(o,a,l,c)=>{let h=n[n.length-1];h&&Math.hypot(h[0]-o,h[1]-a)<4||n.push([o,a,S_(l),l.lanes,v_[l.ref]??0,c])},r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return t.forEach((o,a)=>{let l=o.tunnel?"t":o.ref==="11"&&o.layer>=4&&Kl(o.pts[0][0],o.pts[0][1])&&Kl(o.pts[o.pts.length-1][0],o.pts[o.pts.length-1][1])?"b":"";for(let _=0;_<o.pts.length-1;_++){let T=o.pts[_],w=o.pts[_+1],R=Math.hypot(w[0]-T[0],w[1]-T[1]),P=Math.max(1,Math.round(R/60));for(let M=0;M<P;M++)s(Xe(T[0],w[0],M/P),Xe(T[1],w[1],M/P),o,l)}let c=t[(a+1)%t.length],h=o.pts[o.pts.length-1],u=c.pts[0],d=Math.hypot(u[0]-h[0],u[1]-h[1]);if(d<2)return;let f=r(o.pts[o.pts.length-2],h),g=r(u,c.pts[1]);if(f[0]*g[0]+f[1]*g[1]<-.5&&d<420){let _=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref}),T=Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}),w=u[0]-h[0],R=u[1]-h[1],P=-f[1],M=f[0];P*w+M*R<0&&(P=-P,M=-M);let S=62,N=Math.max(0,w*f[0]+R*f[1]),G=[(h[0]+u[0])/2,(h[1]+u[1])/2],B=G[0]+f[0]*(N/2+S+70),V=G[1]+f[1]*(N/2+S+70),U=[[h[0]+f[0]*45-P*6,h[1]+f[1]*45-M*6]];for(let O=0;O<=12;O++){let Y=-Math.PI/2+Math.PI*O/12*1;U.push([B+S*(Math.cos(Y)*f[0]+Math.sin(Y)*P),V+S*(Math.cos(Y)*f[1]+Math.sin(Y)*M)])}U.push([u[0]-g[0]*45+P*6,u[1]-g[1]*45+M*6]),U.forEach((O,Y)=>s(O[0],O[1],Y<U.length/2?T:_,""));return}let y=Et(d*.55,60,260),m=[h[0]+f[0]*y,h[1]+f[1]*y],p=[u[0]-g[0]*y,u[1]-g[1]*y],v=Math.max(4,Math.round((d+y)/20)),x=Object.assign({},c,{tunnel:!1,layer:Math.max(1,o.layer,c.layer),ref:c.ref});for(let _=0;_<=v;_++){let T=_/v,w=1-T,R=w*w*w*h[0]+3*w*w*T*m[0]+3*w*T*T*p[0]+T*T*T*u[0],P=w*w*w*h[1]+3*w*w*T*m[1]+3*w*T*T*p[1]+T*T*T*u[1];s(R,P,T<.5?Object.assign({},o,{tunnel:!1,layer:Math.max(1,o.layer)}):x,"")}}),n})(),$r=[{name:"C1 \u90FD\u5FC3\u74B0\u72B6\u7DDA",short:"C1",limit:50,laneW:3.25,shL:.8,shR:.6,lamp:0},{name:"11 \u53F0\u5834\u7DDA",short:"11",limit:60,laneW:3.5,shL:1.2,shR:.8,lamp:1},{name:"B \u6E7E\u5CB8\u7DDA",short:"B",limit:80,laneW:3.6,shL:2.6,shR:1,lamp:1},{name:"1 \u7FBD\u7530\u7DDA",short:"1",limit:60,laneW:3.4,shL:1,shR:.7,lamp:0},{name:"K5 \u5927\u9ED2\u7DDA",short:"K5",limit:60,laneW:3.5,shL:1,shR:.8,lamp:0},{name:"\u5927\u9ED2PA",short:"PA",limit:20,laneW:3.5,shL:.8,shR:.8,lamp:1}],b_=g_.map(i=>({id:i.id,name:i.name,x:i.x,z:i.z,len:300,w:26,lower:!!i.lower})),q=(()=>{let i=Hl.length,e=new Or(Hl.map(F=>ve(F[0],F[2],F[1])),!0,"centripetal"),t=[],n=30;for(let F=0;F<i;F++){let ie=Hl[F],ce=Hl[(F+1)%i];for(let de=0;de<n;de++){let _e=de/n,J=e.getPoint((F+_e)/i),ae=Zp(_e),D=$r[ie[4]],X=$r[ce[4]],K=ie[3],le=ce[3],I=Xe(D.laneW,X.laneW,ae),$=Xe(D.shL,X.shL,ae),te=Xe(D.shR,X.shR,ae),E=Xe(K,le,ae);t.push({p:J,laneW:I,shL:$,shR:te,lanesF:E,lanes:_e<.5?K:le,zone:_e<.5?ie[4]:ce[4],tunnel:ie[5]==="t"&&ce[5]==="t",bridge:ie[5]==="b"&&ce[5]==="b",cp:F+_e})}}let s=0;t[0].s=0;for(let F=1;F<=t.length;F++){let ie=t[F-1],ce=t[F%t.length];s+=Math.hypot(ce.p.x-ie.p.x,ce.p.y-ie.p.y,ce.p.z-ie.p.z),F<t.length&&(ce.s=s)}let r=s,a=Math.floor(r/2),l=r/a,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=new Float32Array(a),f=new Float32Array(a),g=new Float32Array(a),y=new Float32Array(a),m=new Uint8Array(a),p=new Uint8Array(a),v=new Uint8Array(a),x=new Uint8Array(a),_=0;for(let F=0;F<a;F++){let ie=F*l;for(;_<t.length-1&&t[_+1].s<ie;)_++;let ce=t[_],de=t[(_+1)%t.length],_e=_+1<t.length?de.s:r,J=(ie-ce.s)/Math.max(1e-6,_e-ce.s);c[F*3]=Xe(ce.p.x,de.p.x,J),c[F*3+1]=Xe(ce.p.y,de.p.y,J),c[F*3+2]=Xe(ce.p.z,de.p.z,J),f[F]=ce.laneW,g[F]=ce.shL,y[F]=ce.shR,d[F]=ce.laneW*ce.lanesF+ce.shL+ce.shR,m[F]=ce.lanes,p[F]=ce.zone,v[F]=ce.tunnel?1:0,x[F]=ce.bridge?1:0}for(let F=0;F<a;F++)x[F]=p[F]===1&&c[F*3+1]>40&&Kl(c[F*3],c[F*3+2])?1:0;let T=new Float32Array(a*2);for(let F=0;F<a;F++){let ie=(F-1+a)%a,ce=(F+1)%a,de=c[ce*3]-c[ie*3],_e=c[ce*3+2]-c[ie*3+2],J=Math.hypot(de,_e)||1;T[F*2]=de/J,T[F*2+1]=_e/J}for(let F=0;F<3;F++){let ce=new Map,de=new Float32Array(a),_e=new Float32Array(a),J=new Float32Array(a);for(let I=0;I<a;I++){let $=Math.floor(c[I*3]/40)+","+Math.floor(c[I*3+2]/40);ce.has($)||ce.set($,[]),ce.get($).push(I)}let ae=0;for(let I=0;I<a;I++){let $=Math.floor(c[I*3]/40),te=Math.floor(c[I*3+2]/40),E=-1,b=1e9;for(let oe=-1;oe<=1;oe++)for(let Te=-1;Te<=1;Te++)for(let xe of ce.get($+oe+","+(te+Te))||[]){let ye=Math.abs(xe-I)*l;if(ye=Math.min(ye,r-ye),ye<300)continue;let Fe=Math.hypot(c[I*3]-c[xe*3],c[I*3+2]-c[xe*3+2]);Fe<b&&(b=Fe,E=xe)}if(E<0)continue;let z=(d[I]+d[E])/2+1.8;if(hi==="daikoku"&&c[I*3+1]<9&&c[E*3+1]<9||b>=z||b<3||Math.abs(c[I*3+1]-c[E*3+1])>7||Math.abs(T[I*2]*T[E*2]+T[I*2+1]*T[E*2+1])<.9)continue;let ee=(z-b)/2+.05;de[I]+=(c[I*3]-c[E*3])/b*ee,_e[I]+=(c[I*3+2]-c[E*3+2])/b*ee,J[I]=1,ae++}if(!ae)break;let D=40,X=new Float32Array(a),K=new Float32Array(a);for(let I=0;I<a;I++){let $=0,te=0,E=0;for(let b=-D;b<=D;b++){let z=1-Math.abs(b)/(D+1),ne=(I+b+a)%a;$+=de[ne]*z,te+=_e[ne]*z,E+=z}X[I]=$/E,K[I]=te/E}let le=new Float32Array(a);for(let I=0;I<a;I++)le[I]=Math.hypot(de[I],_e[I]);for(let I=0;I<a;I++){let $=Math.hypot(X[I],K[I]);if($<1e-5)continue;let te=0;for(let E=-D;E<=D;E++)te=Math.max(te,le[(I+E+a)%a]*(1-Math.abs(E)/(D+1)));c[I*3]+=X[I]/$*te,c[I*3+2]+=K[I]/$*te}}{let F=new Float32Array(a),ie=new Float32Array(a),ce=70,de=[];for(let X=-ce;X<=ce;X++)de.push(Math.exp(-(X*X)/(2*(ce/2.2)**2)));for(let X=0;X<a;X++)F[X]=c[X*3+1];for(let X=0;X<a;X++){let K=0,le=0;for(let I=-ce;I<=ce;I++){let $=de[I+ce];K+=F[(X+I+a)%a]*$,le+=$}ie[X]=K/le}for(let X=0;X<a;X++)p[X]===5&&(ie[X]=F[X]);for(let X=0;X<a;X++)v[X]&&(ie[X]=Math.min(ie[X],F[X]+3)),x[X]&&(ie[X]=Math.max(ie[X],F[X]-2));let _e=.06*l;for(let X=0;X<3;X++){for(let K=1;K<a*1.2;K++){let le=(K-1)%a,I=K%a;(p[I]!==5||hi!=="daikoku")&&(ie[I]=Et(ie[I],ie[le]-_e,ie[le]+_e))}for(let K=a*1.2;K>0;K--){let le=Math.ceil(K)%a,I=(Math.ceil(K)-1+a)%a;(p[I]!==5||hi!=="daikoku")&&(ie[I]=Et(ie[I],ie[le]-_e,ie[le]+_e))}}let J=8.5,ae=40,D=new Map;for(let X=0;X<a;X+=2){let K=Math.floor(c[X*3]/ae)+","+Math.floor(c[X*3+2]/ae);D.has(K)||D.set(K,[]),D.get(K).push(X)}for(let X=0;X<1;X++){let K=new Float32Array(a).fill(-1e9),le=0;for(let I=0;I<a;I+=2){let $=Math.floor(c[I*3]/ae),te=Math.floor(c[I*3+2]/ae);for(let E=-1;E<=1;E++)for(let b=-1;b<=1;b++)for(let z of D.get($+E+","+(te+b))||[]){if(z<=I)continue;let ne=(z-I)*l;if(ne=Math.min(ne,r-ne),ne<300)continue;let ee=Math.hypot(c[I*3]-c[z*3],c[I*3+2]-c[z*3+2]);if(ee>(d[I]+d[z])/2+4||Math.abs(ie[I]-ie[z])>=J-.5||hi==="daikoku"&&ie[I]<9&&ie[z]<9||Math.abs(T[I*2]*T[z*2]+T[I*2+1]*T[z*2+1])>.9&&ee>(d[I]+d[z])/2+1)continue;let Te=v[z]&&!v[I]||!v[I]&&ie[I]>ie[z]+.5?I:z,xe=Te===I?z:I;ie[Te]<ie[xe]+J&&(K[Te]=Math.max(K[Te],ie[xe]+J),le++)}}if(!le)break;for(let I=1;I<a;I+=2)K[I]=Math.max(K[I],Math.min(K[I-1],K[(I+1)%a]));for(let I=0;I<2;I++){for(let $=1;$<a*1.2;$++){let te=($-1)%a,E=$%a;K[E]=Math.max(K[E],K[te]-_e)}for(let $=a*1.2;$>0;$--){let te=Math.ceil($)%a,E=(Math.ceil($)-1+a)%a;K[E]=Math.max(K[E],K[te]-_e)}}for(let I=0;I<a;I++)K[I]>ie[I]&&(ie[I]=K[I],v[I]=0)}for(let X=0;X<a;X++)c[X*3+1]=ie[X]}for(let F=0;F<a;F++)v[F]&&c[F*3+1]>-8.2&&(v[F]=0);for(let F=0;F<a;){if(!v[F]){F++;continue}let ie=F;for(;ie<a&&v[ie];)ie++;if(ie-F<25)for(let ce=F;ce<ie;ce++)v[ce]=0;F=ie}for(let F=0;F<a;F++){let ie=(F-1+a)%a,ce=(F+1)%a,de=c[ce*3]-c[ie*3],_e=c[ce*3+1]-c[ie*3+1],J=c[ce*3+2]-c[ie*3+2],ae=Math.hypot(de,_e,J);de/=ae,_e/=ae,J/=ae,h[F*3]=de,h[F*3+1]=_e,h[F*3+2]=J;let D=Math.hypot(de,J);u[F*3]=-J/D,u[F*3+1]=0,u[F*3+2]=de/D}let w=new Float32Array(a);for(let F=0;F<a;F++){let ie=(F-3+a)%a,ce=(F+3)%a,de=Math.atan2(h[ie*3],h[ie*3+2]),J=Math.atan2(h[ce*3],h[ce*3+2])-de;for(;J>Math.PI;)J-=2*Math.PI;for(;J<-Math.PI;)J+=2*Math.PI;w[F]=J/(6*l)}let R=40,P=new Map;for(let F=0;F<a;F++){let ie=Math.floor(c[F*3]/R)+","+Math.floor(c[F*3+2]/R),ce=P.get(ie);ce||P.set(ie,ce=[]),ce.push(F)}function M(F,ie,ce=1){let de=Math.floor(F/R),_e=Math.floor(ie/R),J=-1,ae=1e18;for(let D=-ce;D<=ce;D++)for(let X=-ce;X<=ce;X++){let K=P.get(de+D+","+(_e+X));if(K)for(let le of K){let I=c[le*3]-F,$=c[le*3+2]-ie,te=I*I+$*$;te<ae&&(ae=te,J=le)}}return[J,Math.sqrt(ae)]}function S(F,ie,ce=2){let de=Math.floor(F/R),_e=Math.floor(ie/R),J=1e9;for(let ae=-ce;ae<=ce;ae++)for(let D=-ce;D<=ce;D++){let X=P.get(de+ae+","+(_e+D));if(X)for(let K of X){let le=c[K*3]-F,I=c[K*3+2]-ie,$=Math.sqrt(le*le+I*I)-d[K]*.5-U[K];$<J&&(J=$)}}return J}let N={i:0,f:0,s:0,d:0,y:0};function G(F,ie,ce,de=N){let _e=ce,J=1e18;for(let oe=-12;oe<=12;oe++){let Te=(ce+oe+a)%a,xe=c[Te*3]-F,ye=c[Te*3+2]-ie,Fe=xe*xe+ye*ye;Fe<J&&(J=Fe,_e=Te)}if(J>400){let oe=!1;if(fe&&Kn(fe.poly8,F,ie)){for(let Te of fe.ring){let xe=c[Te*3]-F,ye=c[Te*3+2]-ie,Fe=xe*xe+ye*ye;Fe<J&&(J=Fe,_e=Te)}oe=!0}if(!oe){let Te=M(F,ie,2);Te[0]>=0&&(_e=Te[0])}}let ae=h[_e*3],D=h[_e*3+2],X=Math.hypot(ae,D),K=F-c[_e*3],le=ie-c[_e*3+2],I=(K*ae+le*D)/X,$=_e;I<0&&($=(_e-1+a)%a,I+=l);let te=($+1)%a,E=Et(I/l,0,1),b=Xe(u[$*3],u[te*3],E),z=Xe(u[$*3+2],u[te*3+2],E),ne=Xe(c[$*3],c[te*3],E),ee=Xe(c[$*3+2],c[te*3+2],E);return de.i=$,de.f=E,de.s=($+E)*l,de.d=(F-ne)*b+(ie-ee)*z,de.y=Xe(c[$*3+1],c[te*3+1],E),de}function B(F,ie,ce=ve()){F=(F%r+r)%r;let de=F/l,_e=Math.floor(de)%a,J=(_e+1)%a,ae=de-Math.floor(de);return ce.set(Xe(c[_e*3],c[J*3],ae)+Xe(u[_e*3],u[J*3],ae)*ie,Xe(c[_e*3+1],c[J*3+1],ae),Xe(c[_e*3+2],c[J*3+2],ae)+Xe(u[_e*3+2],u[J*3+2],ae)*ie),ce}let V=F=>Math.floor((F%r+r)%r/l)%a,U=new Float32Array(a),O=new Float32Array(a),Y=new Float32Array(a),C=new Float32Array(a),W=new Float32Array(a),H=F=>Math.floor((F%r+r)%r/l)%a,Z=F=>(F<-r/2&&(F+=r),F>r/2&&(F-=r),F),me=b_.map(F=>{let[ie,ce]=M(F.x,F.z,4);if(ie<0||ce>120)return null;let de=ie*l-40;if(!F.lower){let E=F.len/2,b=Object.assign({},F,{c:de,s0:de-E,s1:de+E,taper:55});b.sA=b.s0+b.taper,b.sB=b.s1-b.taper;for(let z=0;z<a;z++){let ne=Z(z*l-de),ee=qn(-E,-E+b.taper,ne)*(1-qn(E-b.taper,E,ne));ee>0&&(U[z]=Math.max(U[z],ee*F.w)),ne>-E+b.taper*.75+6&&ne<E-b.taper*.75-6&&(C[z]=.6,W[z]=2.2)}return b}let _e=de-100,J=c[H(_e)*3+1],ae=Math.max(0,J-.3),D=.085,X=Math.max(60,ae/D),K=100,le=55,I=9.2,$=le+X+30+K,te=Object.assign({},F,{c:_e,s0:_e-$,s1:_e+$,taper:le,lower:!0});te.sA=_e-K,te.sB=_e+K;for(let E=0;E<a;E++){let b=Z(E*l-_e);if(Math.abs(b)>$)continue;let z=Math.abs(b),ne=z>$-le?I*(1-qn($-le,$,z)):z>K?I+(F.w-I)*(1-qn(K,K+30,z)):F.w;U[E]=Math.max(U[E],ne);let ee=c[E*3+1];Y[E]=Et(Math.min(($-le-z)*D,ee-.3),0,1e9),Y[E]>.05&&(C[E]=.05,W[E]=.6)}return te}).filter(Boolean),fe=null,Q=new Uint8Array(a);if(hi==="daikoku"){let F=Mt.lot.reduce((de,_e)=>[de[0]+_e[0]/Mt.lot.length,de[1]+_e[1]/Mt.lot.length],[0,0]),ie=(de,_e)=>de.map(([J,ae])=>{let D=J-F[0],X=ae-F[1],K=Math.hypot(D,X)||1;return[J+D/K*_e,ae+X/K*_e]}),ce=[];for(let de=0;de<a;de++)p[de]===5&&(ce.push(de),Q[de]=3);fe={poly:Mt.lot,poly2:ie(Mt.lot,2.5),poly8:ie(Mt.lot,10),y:c[ce[0]*3+1],ring:ce,c:F}}for(let F=0;F<a;F++)O[F]=U[F];for(let F of me)for(let ie=0;ie<a;ie++){let ce=Z(ie*l-F.sA),de=qn(2,6,ce)*(1-qn(114,120,ce));de>0&&(O[ie]=Xe(U[ie],Math.min(U[ie],14.4),de))}return{n:a,L:r,step:l,P:c,T:h,R:u,W:d,LW:f,SHL:g,SHR:y,LN:m,ZN:p,TUN:v,BRG:x,K:w,PADL:U,PADC:O,LOT:fe,OPEN:Q,DROP:Y,SEP0:C,SEP1:W,surfDrop:(F,ie)=>Y[F]>0&&ie<-d[F]/2-.3?Y[F]:0,PAS:me,nearestIdx:M,roadClear:S,project:G,at:B,idxOf:V,laneCenter:(F,ie)=>-d[F]/2+g[F]+f[F]*(ie+.5),curve:e}})();function Ut(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Ot(i,e=!0,t=!0){let n=new sl(i);return e&&(n.wrapS=n.wrapT=Ui),n.anisotropy=Jp,t&&(n.colorSpace=tn),n.generateMipmaps=!0,n.minFilter=Jn,n}function qs(i,e,t,n,s,r=9e3,o=1.6){i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++){let l=Math.floor(De(-s,s));i.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`;let c=De(.6,o);i.fillRect(De(0,e),De(0,t),c,c)}}var pt={};function w_(){{let[i,e]=Ut(512,1024);qs(e,512,1024,"#3b3c3e",20,9e4,1.6);for(let a=0;a<6;a++)e.fillStyle=`rgba(${st()<.5?"20,20,22":"70,70,72"},${De(.06,.14)})`,e.fillRect(De(0,480),De(0,1e3),De(30,120),De(40,200));for(let a=0;a<30;a++){e.strokeStyle="rgba(15,15,15,.35)",e.lineWidth=De(.6,1.4),e.beginPath();let l=De(0,512),c=De(0,1024);e.moveTo(l,c);for(let h=0;h<8;h++)l+=De(-14,14),c+=De(-20,20),e.lineTo(l,c);e.stroke()}let t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"rgba(0,0,0,.25)"),t.addColorStop(.06,"rgba(0,0,0,0)"),t.addColorStop(.94,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,.25)"),e.fillStyle=t,e.fillRect(0,0,512,1024),pt.asphalt=Ot(i);let[n,s]=Ut(256,512);qs(s,256,512,"#808080",90,3e4,2),pt.asphaltBump=Ot(n,!0,!1);let[r,o]=Ut(256,512);qs(o,256,512,"#d0d0d0",70,12e3,6),pt.asphaltRough=Ot(r,!0,!1)}{let[i,e]=Ut(512,512);qs(e,512,512,"#9a9893",26,4e4,2);for(let s=0;s<70;s++){let r=De(0,512),o=De(2,14),a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,`rgba(40,38,34,${De(.1,.3)})`),a.addColorStop(De(.3,1),"rgba(40,38,34,0)"),e.fillStyle=a,e.fillRect(r,0,o,512)}e.fillStyle="rgba(0,0,0,.35)";for(let s=0;s<512;s+=128)e.fillRect(s,0,2,512);pt.concrete=Ot(i);let[t,n]=Ut(256,256);qs(n,256,256,"#808080",60,14e3,2.5),pt.concreteBump=Ot(t,!0,!1)}{let[i,e]=Ut(256,256);e.fillStyle="#8d949a",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=16)e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,t,256,3),e.fillStyle="rgba(0,0,0,.18)",e.fillRect(0,t+12,256,4);e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,6,256),pt.panel=Ot(i)}{let[i,e]=Ut(128,128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(.7,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),pt.pool=Ot(i,!1);let[n,s]=Ut(128,128),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.6,"rgba(0,0,0,.45)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),pt.blob=Ot(n,!1)}{let[t,n]=Ut(1024,1024);qs(n,1024,1024,"#57585a",22,5e4,3);for(let c=0;c<40;c++)n.fillStyle=["#6c6d6e","#4d5048","#5f625d","#3f4a3a"][Math.floor(st()*4)],n.globalAlpha=.6,n.fillRect(32*6.4+De(0,110*6.4),32*6.4+De(0,110*6.4),De(10,40)*6.4,De(10,40)*6.4);n.globalAlpha=1,n.fillStyle="#2c2d2f",n.fillRect(0,0,1024,32*6.4),n.fillRect(0,0,32*6.4,1024),n.fillStyle="#8a8a86",n.fillRect(0,32*6.4-4*6.4,1024,4*6.4),n.fillRect(32*6.4-4*6.4,0,4*6.4,1024),n.fillRect(0,0,1024,4*6.4),n.fillRect(0,0,4*6.4,1024),n.strokeStyle="#c9c6b8",n.lineWidth=.18*6.4,n.setLineDash([3*6.4,4*6.4]);for(let c of[11,21])n.beginPath(),n.moveTo(0,c*6.4),n.lineTo(1024,c*6.4),n.stroke(),n.beginPath(),n.moveTo(c*6.4,0),n.lineTo(c*6.4,1024),n.stroke();n.setLineDash([]),n.strokeStyle="#d6b540",n.lineWidth=.25*6.4,n.beginPath(),n.moveTo(0,16*6.4),n.lineTo(1024,16*6.4),n.stroke(),n.beginPath(),n.moveTo(16*6.4,0),n.lineTo(16*6.4,1024),n.stroke(),n.fillStyle="#d8d8d2";for(let c=5;c<28;c+=2)n.fillRect(33*6.4,c*6.4,5*6.4,1*6.4),n.fillRect(c*6.4,33*6.4,1*6.4,5*6.4);pt.city=Ot(t);let[s,r]=Ut(512,512),o=512/160;r.fillStyle="#000",r.fillRect(0,0,512,512);for(let c=0;c<160;c+=12)for(let h of[3,29]){let u=r.createRadialGradient(c*o,h*o,0,c*o,h*o,9*o);u.addColorStop(0,"rgba(255,170,90,.9)"),u.addColorStop(1,"rgba(255,170,90,0)"),r.fillStyle=u,r.fillRect((c-9)*o,(h-9)*o,18*o,18*o);let d=r.createRadialGradient(h*o,c*o,0,h*o,c*o,9*o);d.addColorStop(0,"rgba(255,190,120,.9)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect((h-9)*o,(c-9)*o,18*o,18*o)}for(let c=0;c<26;c++)r.fillStyle=`hsla(${De(20,220)},80%,70%,${De(.4,.9)})`,r.fillRect(De(34,156)*o,(st()<.5?34:33)*o,De(3,9)*o,1.2*o);pt.cityE=Ot(s);let[a,l]=Ut(512,512);qs(l,512,512,"#77797a",22,3e4,3),l.strokeStyle="rgba(230,200,60,.7)",l.lineWidth=3;for(let c=0;c<512;c+=64)l.beginPath(),l.moveTo(c,0),l.lineTo(c,512),l.stroke();l.fillStyle="rgba(30,30,30,.4)";for(let c=0;c<18;c++)l.fillRect(De(0,512),De(0,512),De(10,90),De(10,60));pt.port=Ot(a)}{let[e,t]=Ut(256,256),n=t.createImageData(256,256),s=new Float32Array(256*256),r=[];for(let o=0;o<14;o++)r.push([Math.floor(De(1,9))*(st()<.5?-1:1),Math.floor(De(1,9)),De(0,6.28),De(.3,1)/(o*.4+1)]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let c of r)l+=Math.sin((c[0]*a+c[1]*o)/256*6.2832+c[2])*c[3];s[o*256+a]=l}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=s[o*256+(a+1)%256]-s[o*256+(a-1+256)%256],c=s[(o+1)%256*256+a]-s[(o-1+256)%256*256+a],h=-l*2,u=-c*2,d=1,f=Math.hypot(h,u,d),g=(o*256+a)*4;n.data[g]=(h/f*.5+.5)*255,n.data[g+1]=(u/f*.5+.5)*255,n.data[g+2]=(d/f*.5+.5)*255,n.data[g+3]=255}t.putImageData(n,0,0),pt.waterN=Ot(e,!0,!1)}{let[i,e]=Ut(256,64);e.fillStyle="#151516",e.fillRect(0,0,256,64),e.fillStyle="#0b0b0c";for(let t=0;t<256;t+=8)e.fillRect(t,0,4,64);e.fillStyle="#1e1e20",e.fillRect(0,28,256,8),pt.tread=Ot(i)}}function E_(i,e={}){let t=e.w||1024,n=e.h||384,[s,r]=Ut(t,n);r.fillStyle=e.bg||"#0f6b3c",r.fillRect(0,0,t,n),r.strokeStyle="#fff",r.lineWidth=10,r.strokeRect(14,14,t-28,n-28);let o='"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';i.forEach(l=>{if(l.shield){r.fillStyle=l.color||"#1f5fbf",r.beginPath();let c=l.x,h=l.y,u=l.r||60;r.moveTo(c-u,h-u),r.lineTo(c+u,h-u),r.lineTo(c+u,h+u*.5),r.quadraticCurveTo(c,h+u*1.25,c-u,h+u*.5),r.closePath(),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke(),r.fillStyle="#fff",r.font=`900 ${u*1}px ${o}`,r.textAlign="center",r.textBaseline="middle",r.fillText(l.shield,c,h);return}if(l.arrow){r.fillStyle="#fff";let c=l.x,h=l.y,u=l.s||70;r.beginPath(),r.moveTo(c,h-u),r.lineTo(c+u*.7,h),r.lineTo(c+u*.25,h),r.lineTo(c+u*.25,h+u),r.lineTo(c-u*.25,h+u),r.lineTo(c-u*.25,h),r.lineTo(c-u*.7,h),r.closePath(),r.fill();return}r.fillStyle=l.c||"#fff",r.font=`${l.wt||800} ${l.size||80}px ${o}`,r.textAlign=l.align||"left",r.textBaseline="middle",r.fillText(l.t,l.x,l.y)});let a=Ot(s,!1);return a.anisotropy=Jp,a}function T_(i){let[e,t]=Ut(256,256);return t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,124,0,7),t.fill(),t.strokeStyle="#d0141c",t.lineWidth=26,t.beginPath(),t.arc(128,128,108,0,7),t.stroke(),t.fillStyle="#1b3a9a",t.font='700 120px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(i),128,136),Ot(e,!1)}function A_(){let[i,e]=Ut(256,128);return e.fillStyle="#f4f4ef",e.fillRect(0,0,256,128),e.strokeStyle="#2c6b3a",e.lineWidth=5,e.strokeRect(4,4,248,120),e.fillStyle="#1e5c30",e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.fillText("\u54C1\u5DDD 59",128,42),e.font='700 64px "Chakra Petch",sans-serif',e.fillText("86-86",140,106),e.font='700 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.fillText("\u306A",36,96),Ot(i,!1)}var ke={lamps:[],tunnelLights:[],mats:{},uniforms:{uLit:{value:1},uWin:{value:1}},chunks:[],blink:null},wt=class{constructor(){this.p=[],this.uv=[],this.ix=[],this.vc=0}quad(e,t,n,s){this.ix.push(e,t,n,e,n,s)}build(){if(!this.vc)return null;let e=new Pt;return e.setAttribute("position",new at(this.p,3)),e.setAttribute("uv",new at(this.uv,2)),e.setIndex(this.ix),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function Qt(i,e,t,n,s=.5,r=1/8,o=!1){let{P:a,R:l,n:c,step:h}=q,u=-1,d=i.vc;for(let g=e;g<=t;g++){let y=g%c,m=n(y);u=m.length;let p=0;for(let v=0;v<m.length;v++){let[x,_]=m[v];v>0&&(p+=Math.hypot(x-m[v-1][0],_-m[v-1][1])),i.p.push(a[y*3]+l[y*3]*x,a[y*3+1]+_,a[y*3+2]+l[y*3+2]*x),o?i.uv.push(g*h*r,p*s):i.uv.push(p*s,g*h*r)}i.vc+=m.length}let f=t-e+1;for(let g=0;g<f-1;g++)for(let y=0;y<u-1;y++){let m=d+g*u+y;i.quad(m,m+1,m+u+1,m+u)}}function Vi(i,e,t){let n=[],s=-1;for(let r=i;r<=e;r++){let o=t(r%q.n);o&&s<0&&(s=r),(!o||r===e)&&s>=0&&(n.push([s,o?r:Math.min(r,e)]),s=-1)}return n.filter(r=>r[1]>r[0])}function af(i,e,t,n,s,r,o=.014){let{P:a,R:l,n:c,step:h}=q;for(let u=e;u<t;u++){let d=u%c,f=(u+1)%c,g=(u+.5)*h,y=n(d),m=n(f);if(y==null||m==null||r&&!r(g))continue;let p=i.vc;for(let[v,x]of[[d,y],[f,m]])for(let _ of[-s/2,s/2])i.p.push(a[v*3]+l[v*3]*(x+_),a[v*3+1]+o,a[v*3+2]+l[v*3+2]*(x+_)),i.uv.push(0,0);i.vc+=4,i.ix.push(p,p+1,p+3,p,p+3,p+2)}}function R_(){let i=ke.mats;pt.asphalt.repeat.set(1,1),i.road=new Le({map:pt.asphalt,bumpMap:pt.asphaltBump,bumpScale:.6,roughnessMap:pt.asphaltRough,roughness:1,metalness:0,side:Zt,envMapIntensity:.35}),i.line=new Le({color:15263970,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2236962}),i.lineY=new Le({color:14723356,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:2233600}),i.concrete=new Le({map:pt.concrete,bumpMap:pt.concreteBump,bumpScale:.5,roughness:.92,side:Zt,color:14210768}),i.deck=new Le({map:pt.concrete,roughness:.95,color:9079172,side:Zt}),i.tunnel=new Le({map:pt.panel,roughness:.55,color:14999764,side:Zt,envMapIntensity:.4}),i.tunnelTop=new Le({color:4872764,roughness:1,side:Zt}),i.panel=new Le({map:pt.panel,roughness:.6,metalness:.3,side:Zt}),i.glass=new Le({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.22,side:Zt,depthWrite:!1}),i.steel=new Le({color:10199462,roughness:.45,metalness:.65}),i.darkSteel=new Le({color:4869972,roughness:.5,metalness:.6}),i.white=new Le({color:15330284,roughness:.5,metalness:.2}),i.lampHead=new qt({color:16777215}),i.pool=new qt({map:pt.pool,transparent:!0,blending:Os,depthWrite:!1,opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),i.blob=new qt({map:pt.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i.reflector=new qt({color:16756768}),i.cableLight=new qt({color:16777215}),i.aviation=new qt({color:16719888})}function C_(i){let{n:e,P:t,W:n,SHL:s,SHR:r,LW:o,LN:a,TUN:l,ZN:c}=q,h=ke.mats,u=q.PADL,d=q.DROP,f=260,g=x=>d[x]>.05,y=x=>t[x*3+1],m=x=>-Xe(1.9,y(x)+.4,qn(9.5,5.5,y(x))),p=x=>(c[x]===0||c[x]===3)&&!l[x]&&u[x]<.3&&Math.sin(x*q.step/230+1.3)+Math.sin(x*q.step/97)*.5>.2,v=x=>!l[x]&&!p(x);for(let x=0;x*f<e;x++){let _=x*f,T=Math.min(e,_+f),w=new wt,R=new wt,P=new wt,M=new wt,S=new wt,N=new wt,G=new wt,B=new wt,V=new wt,U=new wt;Qt(w,_,T,C=>[[-n[C]/2-.25,0],[n[C]/2+.25,0]],1/16,1/16);for(let[C,W]of Vi(_,T,H=>u[H]>.01))Qt(w,C,W,H=>[[-n[H]/2-u[H]-.25,-d[H]],[-n[H]/2-.2,-d[H]]],1/16,1/16);for(let C=0;C<w.uv.length;C+=2)w.uv[C]=C/2%2===0?0:1;let O=q.OPEN;for(let[C,W]of Vi(_,T,H=>!l[H]&&!(O[H]&1)))Qt(R,C,W,H=>{let Z=-n[H]/2-u[H],me=-d[H];return[[Z+.02,me],[Z-.1,me+.12],[Z-.16,me+.3],[Z-.24,me+1.05]]},.5,1/8,!0),Qt(R,C,W,H=>{let Z=-n[H]/2-u[H],me=-d[H];return[[Z-.24,me+1.05],[Z-.58,me+1.05]]},.5,1/8,!0),Qt(R,C,W,H=>[[-n[H]/2-u[H]-.58,1.05-d[H]],[-n[H]/2-u[H]-.58,g(H)?-y(H)-.4:m(H)]],.5,1/8,!0);for(let[C,W]of Vi(_,T,H=>!l[H]&&!(O[H]&2)))Qt(R,C,W,H=>{let Z=n[H]/2;return[[Z-.02,0],[Z+.1,.12],[Z+.16,.3],[Z+.24,1.05]]},.5,1/8,!0),Qt(R,C,W,H=>{let Z=n[H]/2;return[[Z+.24,1.05],[Z+.58,1.05]]},.5,1/8,!0),Qt(R,C,W,H=>[[n[H]/2+.58,1.05],[n[H]/2+.58,m(H)]],.5,1/8,!0);for(let[C,W]of Vi(_,T,H=>O[H]&1))Qt(R,C,W,H=>{let Z=-n[H]/2;return[[Z+.02,0],[Z-.05,.15],[Z-.4,.15]]},.5,1/8,!0);for(let[C,W]of Vi(_,T,g))Qt(R,C,W,H=>{let Z=-n[H]/2;return[[Z+.02,0],[Z-.1,.12],[Z-.16,.3],[Z-.24,1.05]]},.5,1/8,!0),Qt(R,C,W,H=>{let Z=-n[H]/2;return[[Z-.24,1.05],[Z-.58,1.05]]},.5,1/8,!0),Qt(R,C,W,H=>{let Z=-n[H]/2;return[[Z-.58,1.05],[Z-.58,-y(H)-.4]]},.5,1/8,!0);for(let[C,W]of Vi(_,T,H=>y(H)>5))Qt(P,C,W,H=>{let Z=g(H)?-n[H]/2:-n[H]/2-u[H];return[[Z-.58,-1.9],[Z+.6,-2.4],[n[H]/2-.6,-2.4],[n[H]/2+.58,-1.9]]},.25,1/10);for(let[C,W]of Vi(_,T,H=>l[H]))Qt(M,C,W,H=>{let Z=-n[H]/2;return[[Z+.02,0],[Z-.25,.9],[Z-.6,1.2],[Z-.6,5.4],[Z+.2,6.5]]},.5,1/4),Qt(M,C,W,H=>{let Z=n[H]/2;return[[Z-.02,0],[Z+.25,.9],[Z+.6,1.2],[Z+.6,5.4],[Z-.2,6.5]]},.5,1/4),Qt(M,C,W,H=>[[-n[H]/2+.2,6.5],[n[H]/2-.2,6.5]],.5,1/4),Qt(S,C,W,H=>[[-n[H]/2-1.6,7.6],[n[H]/2+1.6,7.6]]),Qt(R,C,W,H=>[[-n[H]/2-1.6,7.6],[-n[H]/2-1.6,-y(H)-.4]],.5,1/8,!0),Qt(R,C,W,H=>[[n[H]/2+1.6,7.6],[n[H]/2+1.6,-y(H)-.4]],.5,1/8,!0);for(let[C,W]of Vi(_,T,p))for(let H of[-1,1])Qt(N,C,W,Z=>[[H*(n[Z]/2+.45),1.05],[H*(n[Z]/2+.45),2.7]],.6,1/4),Qt(G,C,W,Z=>[[H*(n[Z]/2+.45),2.7],[H*(n[Z]/2+.45+.4),4.2]]);for(let C of[-1,1])for(let[W,H]of Vi(_,T,Z=>v(Z)&&!(O[Z]&(C<0?1:2))))for(let Z of[1.35,1.7])Qt(U,W,H,me=>{let fe=n[me]/2+(C<0?u[me]:0),Q=Z-(C<0?d[me]:0);return[[C*(fe+.3),Q],[C*(fe+.3),Q+.09],[C*(fe+.36),Q+.09]]});af(B,_,T,C=>-n[C]/2+s[C]-.1,.18),af(B,_,T,C=>n[C]/2-r[C]+.1,.18);for(let C=1;C<3;C++)af(B,_,T,W=>a[W]>C?-n[W]/2+s[W]+o[W]*C:null,.15,W=>W%20<8);let Y=(C,W,H=!0,Z=!0)=>{let me=C.build();if(!me)return;let fe=new We(me,W);fe.castShadow=H,fe.receiveShadow=Z,i.add(fe)};Y(w,h.road,!1),Y(R,h.concrete),Y(P,h.deck),Y(M,h.tunnel),Y(S,h.tunnelTop),Y(N,h.panel),Y(G,h.glass,!1,!1),Y(B,h.line,!1),Y(U,h.steel),Y(V,h.lineY,!1)}for(let x=0;x<e;x++){let _=l[x],T=l[(x+1)%e];if(_!==T){let w=_?x:(x+1)%e,R=n[w],P=new Bi;P.moveTo(-R/2-2.2,-.3),P.lineTo(R/2+2.2,-.3),P.lineTo(R/2+2.2,8.6),P.lineTo(-R/2-2.2,8.6),P.closePath();let M=new cs;M.moveTo(-R/2-.6,0),M.lineTo(-R/2-.6,5.4),M.lineTo(-R/2+.2,6.5),M.lineTo(R/2-.2,6.5),M.lineTo(R/2+.6,5.4),M.lineTo(R/2+.6,0),M.closePath(),P.holes.push(M);let S=new Br(P,{depth:.8,bevelEnabled:!1}),N=new We(S,h.concrete);N.castShadow=N.receiveShadow=!0;let G=ve(t[w*3],t[w*3+1],t[w*3+2]),B=Math.atan2(q.T[w*3],q.T[w*3+2]);N.position.copy(G),N.rotation.y=B,N.scale.x=-1,_||N.position.addScaledVector(ve(q.T[w*3],0,q.T[w*3+2]),-.8),i.add(N)}}}function ht(i,e,t,n=!0,s=!0){if(!t.length)return null;let r=new Hs(i,e,t.length),o=new zt;return t.forEach((a,l)=>{o.position.copy(a.p),o.rotation.set(a.rx||0,a.ry||0,a.rz||0),o.scale.copy(a.s||ve(1,1,1)),o.updateMatrix(),r.setMatrixAt(l,o.matrix),a.c&&r.setColorAt(l,a.c)}),r.castShadow=n,r.receiveShadow=s,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r}var pf=[new Re(4.2,2.3,.9),new Re(3.4,3.6,4)];function P_(i){let{n:e,P:t,W:n,T:s,TUN:r,ZN:o,step:a}=q,l=ke.mats,c=q.PADL,h=B=>Math.atan2(s[B*3],s[B*3+2]),u=(B,V,U=0)=>ve(t[B*3]+q.R[B*3]*V,t[B*3+1]+U,t[B*3+2]+q.R[B*3+2]*V),d={0:null,1:null};for(let B of[0,1]){let V=B?11:8.5,U=new nn(.08,.13,V,8);U.translate(0,V/2,0);let O=new nn(.06,.06,2.2,6);O.rotateZ(Math.PI/2),O.translate(1,V,0),d[B]=Bl([U,O])}let f={0:[],1:[]},g=[],y=[],m=[],p=38,v=1;for(let B=10;B<q.L-5;B+=p){let V=q.idxOf(B);if(r[V])continue;let U=$r[o[V]].lamp;v=-v;for(let O of U?[v,-v]:[v]){let Y=U?q.idxOf(B+(O===v?0:p/2)):V;if(r[Y]||q.OPEN[Y]&(O<0?1:2))continue;let C=U?11:8.5,W=n[Y]+(O<0?2*c[Y]:0),H=O<0?q.DROP[Y]:0,Z=u(Y,O*(W/2+.4),1.05-H),me=h(Y);f[U].push({p:Z,ry:me+(O>0?Math.PI/2:-Math.PI/2)});let fe=u(Y,O*(W/2+.4-2),1.05+C-.1-H);g.push({p:fe,ry:me,c:pf[U]});let Q=u(Y,O*(W/2-2.8),.03-H);y.push({p:Q,rx:-Math.PI/2,s:ve(16,16,1),c:new Re().copy(pf[U]).multiplyScalar(.12)}),ke.lamps.push({s:Y*a,p:fe,col:U?new Re(14673919):new Re(16757866),z:U})}}let x=[];for(let B=0;B<q.L;B+=6){let V=q.idxOf(B);if(r[V])for(let U of[-1,1]){let O=u(V,U*(n[V]/2+.1),6.2);x.push({p:O,ry:h(V),rz:U*.6,c:new Re(5,2.6,.8)}),Math.round(B/6)%2===0&&(y.push({p:u(V,U*(n[V]/2-2),.03),rx:-Math.PI/2,s:ve(9,9,1),c:new Re(.5,.26,.08)}),ke.lamps.push({s:V*a,p:O,col:new Re(16752704),z:2,tunnel:!0}))}}for(let B of[0,1]){let V=ht(d[B],l.steel,f[B]);V&&i.add(V)}let _=new Ie(.45,.14,.9),T=ht(_,l.lampHead,g,!1,!1);i.add(T);let w=ht(new Ie(.18,.12,1.6),l.lampHead,x,!1,!1);w&&i.add(w),ke.poolMesh=ht(new Rt(1,1),l.pool,y,!1,!1),i.add(ke.poolMesh),ke.poolMesh.renderOrder=2;let R=[];for(let B=0;B<q.L;B+=10){let V=q.idxOf(B);if(!r[V])for(let U of[-1,1])q.OPEN[V]&(U<0?1:2)||R.push({p:u(V,U*(n[V]/2+(U<0?c[V]:0)+.3),1.12-(U<0?q.DROP[V]:0)),ry:h(V)})}i.add(ht(new Ie(.06,.06,.03),l.reflector,R,!1,!1));let P=[],M=[];for(let B=0;B<q.L;B+=30){let V=q.idxOf(B),U=t[V*3+1];if(U<7.5||q.BRG[V])continue;let O=h(V),Y=U-2.4+1,C=q.DROP[V]>.05?0:c[V],W=n[V]+C,H=-C/2,Z=W>11;for(let me of Z?[H-W*.3,H+W*.3]:[H])P.push({p:u(V,me,-U-1),ry:O,s:ve(Z?1.8:2.4,Y,Z?1.8:2.4)});M.push({p:u(V,H,-3.1),ry:O,s:ve(W+.8,1.3,2.2)})}let S=new Ie(1,1,1),N=S.clone().translate(0,.5,0);i.add(ht(N,l.concrete,P)),i.add(ht(S,l.concrete,M));let G=[];for(let B=0;B<q.L;B+=4){let V=q.idxOf(B);if(r[V])continue;let U=(o[V]===0||o[V]===3)&&c[V]<.3&&Math.sin(V*a/230+1.3)+Math.sin(V*a/97)*.5>.2;if(!(!U&&Math.round(B/4)%2))for(let O of[-1,1])q.OPEN[V]&(O<0?1:2)||G.push({p:u(V,O*(n[V]/2+(O<0?c[V]:0)+(U?.5:.33)),1.05-(O<0?q.DROP[V]:0)),ry:h(V),s:ve(.12,U?3.2:.75,.12)})}i.add(ht(N,l.darkSteel,G)),I_(i),L_(i),G_(i),Y_(i)}function I_(i){let{n:e,P:t,W:n,BRG:s,step:r}=q,o=ke.mats,a=-1,l=-1;for(let P=0;P<e;P++)s[P]&&(a<0&&(a=P),l=P);if(a<0)return;let c=a*r,h=l*r,u=h-c,d=c+u*.22,f=c+u*.78,g=n[a]/2+3.2,y=P=>q.at(P,0).y,m=72,p=[],v=[];for(let P of[d,f]){let M=q.idxOf(P),S=Math.atan2(q.T[M*3],q.T[M*3+2]),N=t[M*3+1];for(let G of[-1,1]){let B=q.at(P,G*g);B.y=-1,p.push({p:B,ry:S,s:ve(3.2,N+m+1,3.6)})}for(let G of[-6,30,62,m-2]){let B=q.at(P,0);B.y=N+G,v.push({p:B,ry:S,s:ve(g*2,G<0?4:3,2.6)})}}let x=new Ie(1,1,1).translate(0,.5,0),_=new Ie(1,1,1);i.add(ht(x,o.white,p)),i.add(ht(_,o.white,v));let T=P=>{if(P<d){let S=(P-(c-30))/(d-(c-30));return Xe(2,m,S*S)}if(P>f){let S=(h+30-P)/(h+30-f);return Xe(2,m,S*S)}let M=(P-d)/(f-d);return m-62*4*M*(1-M)},w=[],R=[];for(let P of[-1,1]){let M=[];for(let G=c-30;G<=h+30;G+=6){let B=q.at(G,P*g);B.y=y(G)+T(G),M.push(B),w.push({p:B.clone().add(ve(0,.7,0))})}let S=new ml(new Or(M),300,.55,8),N=new We(S,o.white);N.castShadow=!0,i.add(N);for(let G=c+6;G<h-6;G+=12){let B=q.at(G,P*g),V=y(G),U=T(G);B.y=V,R.push({p:B,s:ve(.12,U,.12)})}}i.add(ht(x,o.steel,R)),ke.cableLights=ht(new hs(.35,6,4),o.cableLight,w,!1,!1),i.add(ke.cableLights),ke.extraAviation=[];for(let P of[d,f])for(let M of[-1,1]){let S=q.at(P,M*g);S.y=y(P)+m+1.5,ke.extraAviation.push({p:S})}}function L_(i){let{P:e,W:t,T:n,n:s,step:r}=q,o=ke.mats,a=(g,y,m=220)=>{let[p,v]=q.nearestIdx(g,y,4);return p<0||v>80?null:p*r-m},l=(g,y="#1f5fbf")=>({shield:g,x:110,y:150,color:y}),c=[{s:a(8,-1674),lines:[l("C1"),{t:"\u9280\u5EA7",x:220,y:120,size:96},{t:"GINZA",x:222,y:210,size:46,wt:600},{t:"\u4EAC\u6A4B",x:560,y:120,size:96},{t:"KYOBASHI",x:562,y:210,size:46,wt:600},{arrow:1,x:930,y:170},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA \u5185\u56DE\u308A",x:220,y:300,size:54,wt:700}]},{s:a(1379,-4307),lines:[l("6"),{t:"\u5411\u5CF6",x:220,y:120,size:96},{t:"\u7BB1\u5D0E",x:500,y:120,size:96},{t:"MUKOJIMA / HAKOZAKI",x:222,y:210,size:40,wt:600},{t:"\u6C5F\u6238\u6A4BJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(103,-5675),lines:[l("5"),{t:"\u6C60\u888B",x:220,y:120,size:96},{t:"IKEBUKURO",x:222,y:210,size:46,wt:600},{t:"\u7AF9\u6A4BJCT",x:560,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1412,-4584),lines:[l("4"),{t:"\u65B0\u5BBF",x:220,y:120,size:96},{t:"SHINJUKU",x:222,y:210,size:46,wt:600},{t:"\u4E09\u5B85\u5742JCT",x:520,y:120,size:90},{t:"\u90FD\u5FC3\u74B0\u72B6\u7DDA",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1951,-2607),lines:[l("3"),{t:"\u6E0B\u8C37",x:220,y:120,size:96},{t:"SHIBUYA",x:222,y:210,size:46,wt:600},{t:"\u971E\u304C\u95A2",x:520,y:120,size:90},{t:"\u8C37\u753AJCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-233,-801),lines:[l("1"),{t:"\u7FBD\u7530",x:220,y:120,size:100},{t:"HANEDA",x:222,y:210,size:46,wt:600},{t:"\u6A2A\u6D5C",x:560,y:120,size:96},{t:"1\u53F7\u7FBD\u7530\u7DDA \u4E0B\u308A",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-1062,4140),lines:[l("B"),{t:"\u6E7E\u5CB8\u7DDA",x:220,y:120,size:96},{t:"\u6709\u660E",x:600,y:120,size:96},{t:"WANGAN / ARIAKE",x:222,y:210,size:44,wt:600},{t:"\u662D\u548C\u5CF6JCT",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(-430,3796),lines:[l("B"),{t:"\u6709\u660E",x:220,y:120,size:96},{t:"\u845B\u897F",x:520,y:120,size:96},{t:"ARIAKE / KASAI",x:222,y:210,size:44,wt:600},{t:"\u6771\u4EAC\u6E2F\u30C8\u30F3\u30CD\u30EB",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]},{s:a(1966,1122),lines:[l("11"),{t:"\u829D\u6D66",x:220,y:120,size:96},{t:"\u90FD\u5FC3",x:520,y:120,size:96},{t:"SHIBAURA / TOSHIN",x:222,y:210,size:40,wt:600},{t:"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8",x:220,y:300,size:54,wt:700},{arrow:1,x:930,y:170}]}].filter(g=>g.s!=null);for(let g=0;g<q.n;g++){if(!q.TUN[g]||q.TUN[(g-1+q.n)%q.n])continue;let y=0;for(;y<2e3&&q.TUN[(g+y)%q.n];)y++;y*r>300&&c.push({s:g*r-160,lines:[{t:"\u3053\u306E\u5148 \u30C8\u30F3\u30CD\u30EB",x:512,y:130,size:92,align:"center"},{t:"\u70B9\u706F\u305B\u3088",x:512,y:260,size:80,align:"center",c:"#ffe14a"}],bg:"#121212"})}let h=new Ie(.35,1,.35).translate(0,.5,0),u=new Ie(1,.5,.5);for(let g of c){let y=q.idxOf(g.s),m=t[y],p=Math.atan2(n[y*3],n[y*3+2]),v=new bt;v.position.set(e[y*3],e[y*3+1],e[y*3+2]),v.rotation.y=p;for(let P of[-1,1]){let M=new We(h,o.steel);M.scale.y=8.4,M.position.set(-P*(m/2+.9),1.05,0),M.castShadow=!0,v.add(M)}let x=new We(u,o.steel);x.scale.x=m+2.2,x.position.set(0,8.9,0),x.castShadow=!0,v.add(x);let _=Math.min(m-1,9.5),T=_*.375,w=new We(new Rt(_,T),new Le({map:E_(g.lines,{bg:g.bg}),roughness:.5,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));w.material.userData.sign=!0,ke.signMats=ke.signMats||[],ke.signMats.push(w.material),w.position.set(0,8.9-T/2+.6,-.3),w.rotation.y=Math.PI,w.castShadow=!0;let R=new We(new Rt(_,T),o.darkSteel);R.position.copy(w.position),R.position.z+=.05,v.add(w,R),i.add(v)}let d={};for(let g=260;g<q.L;g+=700){let y=q.idxOf(g);if(q.TUN[y])continue;let m=$r[q.ZN[y]].limit;d[m]||(d[m]=new Le({map:T_(m),transparent:!0,alphaTest:.5,roughness:.5}));let p=Math.atan2(n[y*3],n[y*3+2]),v=new bt;v.position.set(e[y*3]+q.R[y*3]*(-f(y)-.4),e[y*3+1]+1.05,e[y*3+2]+q.R[y*3+2]*(-f(y)-.4)),v.rotation.y=p;let x=new We(h,o.steel);x.scale.set(.3,3.2,.3),v.add(x);let _=new We(new fl(.6,24),d[m]);_.position.set(0,3.6,-.06),_.rotation.y=Math.PI,v.add(_),i.add(v)}function f(g){return t[g]/2+q.PADL[g]}}var Zl=(i,e)=>e>1200||i>600&&e>-1800?"port":"city";function D_(i){if(hi==="daikoku")return X_(i);let e=ke.mats,t=Xn;e.city=new Le({map:pt.city,roughness:.95,emissiveMap:pt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new Le({map:pt.port,roughness:.95,color:12303291});let n={city:new wt,port:new wt},s=new wt,r=(f,g,y,m,p)=>{let v=n[f],x=v.vc,_=f==="city"?160:64;for(let[T,w]of[[g,y],[m,y],[m,p],[g,p]])v.p.push(T,0,w),v.uv.push(T/_,-w/_);v.vc+=4,v.ix.push(x,x+2,x+1,x,x+3,x+2)},o=(f,g,y,m)=>{let p=s.vc;for(let[v,x,_]of[[f,0,g],[y,0,m],[y,-3,m],[f,-3,g]])s.p.push(v,x,_),s.uv.push(0,0);s.vc+=4,s.ix.push(p,p+1,p+2,p,p+2,p+3)},a=t.cell,l=t.x0+t.nx*a,c=t.z0+t.nz*a;for(let f=0;f<t.nz;f++){let g=0;for(;g<t.nx;){let y=Xo[f*t.nx+g],m=g;for(;m<t.nx&&Xo[f*t.nx+m]===y;)m++;if(!y){let p=g;for(let v=g;v<=m;v++){let x=v<m?Zl(t.x0+(v+.5)*a,t.z0+(f+.5)*a):null,_=Zl(t.x0+(p+.5)*a,t.z0+(f+.5)*a);(v===m||x!==_)&&(r(_,t.x0+p*a,t.z0+f*a,t.x0+v*a,t.z0+(f+1)*a),p=v)}for(let v=g;v<m;v++){let x=t.x0+v*a,_=t.z0+f*a;f>0&&Xo[(f-1)*t.nx+v]&&o(x,_,x+a,_),f<t.nz-1&&Xo[(f+1)*t.nx+v]&&o(x+a,_+a,x,_+a)}g>0&&o(t.x0+g*a,t.z0+(f+1)*a,t.x0+g*a,t.z0+f*a),m<t.nx&&o(t.x0+m*a,t.z0+f*a,t.x0+m*a,t.z0+(f+1)*a)}g=m}}r("city",t.x0-2e4,t.z0-2e4,t.x0,c+2e4),r("city",t.x0,t.z0-2e4,l+2e4,t.z0),r("city",l,t.z0,l+2e4,-2e3);for(let f of[e.city,e.port])Object.assign(f,{stencilWrite:!0,stencilRef:1,stencilFunc:Su,stencilFail:Hn,stencilZFail:Hn,stencilZPass:Hn});{let f=q.n,g=q.P,y=q.R,m=q.W,p=new Uint8Array(f);for(let R=0;R<f;R++)if(g[R*3+1]<.8&&!q.TUN[R])for(let P=-3;P<=3;P++)p[(R+P+f)%f]=1;let v=new wt,x=new wt,_=(R,P)=>{let M=P<0?m[R]/2+q.PADL[R]+1.3:m[R]/2+1.3;return[g[R*3]+y[R*3]*M*P,g[R*3+2]+y[R*3+2]*M*P]};for(let R=0;R<f;R++){let P=(R+1)%f;if(!p[R]||!p[P])continue;let[M,S]=_(R,-1),[N,G]=_(R,1),[B,V]=_(P,-1),[U,O]=_(P,1),Y=v.vc;v.p.push(M,.04,S,N,.04,G,U,.04,O,B,.04,V);for(let me=0;me<4;me++)v.uv.push(0,0);v.vc+=4,v.ix.push(Y,Y+1,Y+2,Y,Y+2,Y+3);let C=Math.min(g[R*3+1],0)-.6,W=Math.min(g[P*3+1],0)-.6,H=R*q.step/6,Z=P*q.step/6;for(let[me,fe,Q,ge]of[[M,S,B,V],[N,G,U,O]])C>-.2&&W>-.2||(Y=x.vc,x.p.push(me,0,fe,Q,0,ge,Q,W,ge,me,C,fe),x.uv.push(H,0,Z,0,Z,-W/6,H,-C/6),x.vc+=4,x.ix.push(Y,Y+1,Y+2,Y,Y+2,Y+3))}let T=v.build();if(T){let R=new We(T,new qt({colorWrite:!1,depthWrite:!1,depthTest:!1,side:Zt,stencilWrite:!0,stencilRef:1,stencilFunc:za,stencilZPass:Rl,stencilFail:Rl,stencilZFail:Rl}));R.renderOrder=-100,R.frustumCulled=!1,i.add(R)}let w=x.build();if(w){w.computeVertexNormals();let R=new We(w,e.deck);R.receiveShadow=!0,i.add(R)}}for(let f of["city","port"]){let g=n[f].build();if(g){let y=new We(g,f==="city"?e.city:e.port);y.receiveShadow=!0,i.add(y)}}let h=s.build();h&&i.add(new We(h,e.deck)),pt.waterN.repeat.set(260,260),e.water=new Le({color:529952,roughness:.14,metalness:0,normalMap:pt.waterN,normalScale:new Ee(.18,.18),envMapIntensity:1}),Object.assign(e.water,{stencilWrite:!0,stencilRef:1,stencilFunc:Su,stencilFail:Hn,stencilZFail:Hn,stencilZPass:Hn});let u=new Rt(4e4,4e4);u.rotateX(-Math.PI/2);let d=new We(u,e.water);d.position.y=-.6,d.receiveShadow=!0,i.add(d),ke.water=d}function mf(i){let e=ke.uniforms,t=new Le(Object.assign({roughness:.75,metalness:.05,color:16777215},i));return t.onBeforeCompile=n=>{n.uniforms.uLit=e.uLit,n.uniforms.uWin=e.uWin,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += wc * litA * uWin * (0.55 + hh*0.9);`)},t}function N_(i){if(hi==="daikoku")return q_(i);let e=p_.density,t=new Set;for(let m=0;m<q.n;m+=8){let p=Math.floor(q.P[m*3]/100),v=Math.floor(q.P[m*3+2]/100);for(let x=-6;x<=6;x++)for(let _=-6;_<=6;_++)x*x+_*_<=36&&t.add(p+x+","+(v+_))}let n=600,s=new Map,r=(m,p,v,x,_,T,w,R=0)=>{let P=m+Math.floor(p/n)+","+Math.floor(v/n),M=s.get(P);M||s.set(P,M={kind:m,list:[]}),M.list.push({p:ve(p,0,v),s:ve(x,_,T),c:w,ry:R})},o=[],a=[9210502,10130570,7304828,5595243,11051930,8094601,4871520,11841702,3950160,9345700],l=Xn,c=hi==="full"?.62:.85;for(let m=l.x0-600;m<l.x0+l.nx*l.cell;m+=32)for(let p=l.z0-600;p<l.z0+l.nz*l.cell;p+=32){let v=Math.floor(m/32),x=Math.floor(p/32),_=m+16+De(-2,2),T=p+16+De(-2,2),w=Zl(_,T),R=t.has(Math.floor(m/100)+","+Math.floor(p/100));if(w==="city"){if((v%5+5)%5===0||(x%5+5)%5===0||st()>e*c*(R?.92:.05)||!yi(_,T)||!yi(_+12,T+12)||!yi(_-12,T-12))continue;let P=De(17,29),M=De(17,29);if(q.roadClear(_,T)<Math.max(P,M)*.72+5)continue;let S=Math.min(Math.hypot(_-500,T+3900)/1400,Math.hypot(_-200,T+2300)/900,Math.hypot(_+900,T-300)/1100),N=26+190*Math.exp(-S),G=De(.25,1)*N;st()<.06&&(G*=1.6),G=Math.max(8,G),r("city",_,T,P,G,M,new Re(a[Math.floor(st()*a.length)]).multiplyScalar(De(.75,1.1))),G>24&&st()<.6&&r("city",_+De(-4,4),T+De(-4,4),De(4,9),De(2.5,4.5),De(4,9),new Re(7039851),0),G>26&&st()<.35&&r("city",_,T,P*.66,G+De(6,26),M*.66,new Re(a[Math.floor(st()*a.length)])),G>95&&o.push(ve(_+P/2-1,G+.6,T+M/2-1),ve(_-P/2+1,G+.6,T-M/2+1))}else{if(v&1||x&1||st()>.7*Math.max(.55,e)*c*(R?1:.25))continue;let P=De(30,56),M=De(24,44),S=De(8,24);if(!yi(_,T)||!yi(_+P/2,T+M/2)||!yi(_-P/2,T-M/2)||q.roadClear(_,T)<Math.max(P,M)*.72+6)continue;r("port",_,T,P,S,M,new Re([12172479,10465469,13222836,8885923,13817044][Math.floor(st()*5)]))}}let h=mf({roughness:.7}),u=mf({roughness:.85});ke.mats.city_b=h;let d=new Ie(1,1,1).translate(0,.5,0);for(let m of s.values()){let p=ht(d,m.kind==="city"?h:u,m.list);i.add(p)}let f=[];for(let m=0;m<400&&f.length<50*Math.max(.5,e);m++){let p=De(-1500,3e3),v=De(1500,9e3),x=De(9,18);Zl(p,v)!=="port"||!yi(p,v)||!yi(p+x,v+x)||!yi(p-x,v-x)||q.roadClear(p,v)<30||f.push({p:ve(p,0,v),s:ve(x,De(10,20),x),c:new Re(14211282)})}i.add(ht(new nn(1,1,1,24).translate(0,.5,0),new Le({color:16777215,roughness:.6,metalness:.3}),f));let g=[];for(let m=2600;m<7e3;m+=240)!yi(450,m)||q.roadClear(450,m)<60||g.push({p:ve(450,0,m),s:ve(4,48,4)},{p:ve(450,0,m+30),s:ve(4,48,4)},{p:ve(480,46,m+15),s:ve(90,4,36)});i.add(ht(new Ie(1,1,1).translate(0,.5,0),new Le({color:12595242,roughness:.6}),g));let y=o.map(m=>({p:m})).concat(ke.extraAviation||[]);ke.blink=ht(new hs(.6,6,4),ke.mats.aviation,y,!1,!1),ke.blink&&i.add(ke.blink)}var sn={};function U_(){let i=new jt({side:bn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Re},uHor:{value:new Re},uBot:{value:new Re},uSunDir:{value:ve(0,1,0)},uSunCol:{value:new Re},uSunSize:{value:4e-4},uStars:{value:0},uGlow:{value:0},uGlowCol:{value:new Re(1,.55,.25)},uMoon:{value:0},uClouds:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop,uHor,uBot,uSunDir,uSunCol,uGlowCol; uniform float uSunSize,uStars,uGlow,uMoon,uClouds,uTime; varying vec3 vDir;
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
      }`});sn.mat=i,sn.mesh=new We(new hs(1,48,24),i),sn.mesh.frustumCulled=!1,sn.mesh.renderOrder=-10,Jt.add(sn.mesh),sn.envScene=new Ro;let e=new We(new hs(100,32,16),i);sn.envScene.add(e),sn.envLights=new bt,sn.envScene.add(sn.envLights);let t=new qt({color:new Re(3,1.8,.9)});for(let s=0;s<40;s++){let r=st()*Math.PI*2,o=new We(new Ie(De(3,10),De(1,6),1),t);o.position.set(Math.cos(r)*60,De(-1,6),Math.sin(r)*60),o.lookAt(0,o.position.y,0),sn.envLights.add(o)}let n=new qt({color:new Re(6,4,2.4)});for(let s=0;s<6;s++){let r=new We(new Ie(2,.5,6),n);r.position.set(De(-20,20),30,De(-30,30)),sn.envLights.add(r)}sn.pmrem=new Lr(rn)}var O_={isl0:.6,isl1:2.2,aisle1:9.2,stall1:14.7,walk1:18,bld0:18.3,bld1:25.6};function zp(i){let[e,t]=Ut(512,256);return t.fillStyle="#0f6b3c",t.fillRect(0,0,512,256),t.strokeStyle="#fff",t.lineWidth=8,t.strokeRect(8,8,496,240),t.fillStyle="#1f5fbf",t.fillRect(28,40,150,150),t.fillStyle="#fff",t.font='900 130px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",103,120),t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="left",t.fillText(i.replace("PA",""),200,100),t.font='800 54px "Chakra Petch",sans-serif',t.fillText("PA",200,180),Ot(e,!1)}function jp(i){let[e,t]=Ut(256,768);t.fillStyle="#0f6b3c",t.fillRect(0,0,256,768),t.fillStyle="#1f5fbf",t.fillRect(28,28,200,200),t.fillStyle="#fff",t.font='900 170px "Chakra Petch",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",128,136),t.font='900 92px "Hiragino Sans","Noto Sans JP",sans-serif';let n=i.replace("PA","");return[...n].forEach((s,r)=>t.fillText(s,128,320+r*104)),t.font='800 70px "Chakra Petch",sans-serif',t.fillText("PA",128,330+n.length*104),Ot(e,!1)}function B_(){let[i,e]=Ut(2048,256);e.fillStyle="#d9d5cb",e.fillRect(0,0,2048,256);let t=(r,o,a)=>{if(a==="glass"){let l=e.createLinearGradient(0,40,0,250);l.addColorStop(0,"#5d7484"),l.addColorStop(1,"#2b3a44"),e.fillStyle=l,e.fillRect(r,40,o,210),e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(r+o*.1,40),e.lineTo(r+o*.35,40),e.lineTo(r+o*.05,250),e.lineTo(r,250),e.fill(),e.fillStyle="#8c8f91";for(let c=0;c<=4;c++)e.fillRect(r+c*o/4-3,40,6,210);e.fillRect(r,140,o,5)}a==="door"&&(e.fillStyle="#20282e",e.fillRect(r,60,o,190),e.fillStyle="#8c8f91",e.fillRect(r+o/2-3,60,6,190),e.fillRect(r,56,o,6),e.fillStyle="#c9d6dd",e.fillRect(r+o/2-22,150,8,26),e.fillRect(r+o/2+14,150,8,26)),a==="wc"&&(e.fillStyle="#b9b3a6",e.fillRect(r,40,o,210),e.fillStyle="#2d343a",e.fillRect(r+o*.3,90,o*.4,160))},n=30;for(let[r,o]of[[260,"glass"],[120,"door"],[300,"glass"],[260,"glass"],[120,"door"],[220,"glass"],[150,"wc"],[150,"wc"],[210,"glass"],[120,"door"],[220,"glass"]])t(n,r,o),n+=r+8;let s=(r,o)=>{e.fillStyle=o,e.fillRect(r-28,6,56,30),e.fillStyle="#fff",e.beginPath(),e.arc(r,13,4,0,7),e.fill(),e.fillRect(r-4,18,8,15)};return s(1310+7*8+75,"#1f5fbf"),s(1460+8*8+75,"#c9302c"),Ot(i,!1)}function F_(i){let[e,t]=Ut(2048,128);return t.fillStyle="#f4f2ec",t.fillRect(0,0,2048,128),t.fillStyle="#0f6b3c",t.fillRect(0,0,2048,14),t.fillRect(0,114,2048,14),t.fillStyle="#173a2a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillText("\u58F2\u5E97",330,66),t.fillText("\u30B9\u30CA\u30C3\u30AF\u30B3\u30FC\u30CA\u30FC",900,66),t.fillText("\u30C8\u30A4\u30EC",1430,66),t.fillText(i,1820,66),Ot(e,!1)}function z_(){let[i,e]=Ut(512,256);return e.fillStyle="#0b0d10",e.fillRect(0,0,512,256),e.fillStyle="#1b5e9e",e.fillRect(0,0,512,46),e.fillStyle="#fff",e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',e.textBaseline="middle",e.fillText("\u30CF\u30A4\u30A6\u30A7\u30A4\u60C5\u5831",16,24),e.font='800 30px "Hiragino Sans","Noto Sans JP",sans-serif',[["C1 \u5185\u56DE\u308A","\u9806\u8ABF","#5fe07a"],["1\u53F7\u7FBD\u7530\u7DDA","\u9806\u8ABF","#5fe07a"],["B \u6E7E\u5CB8\u7DDA","\u6DF7\u96D1 3km","#ffb347"],["11\u53F7\u53F0\u5834\u7DDA","\u9806\u8ABF","#5fe07a"]].forEach((n,s)=>{e.fillStyle="#ffd27a",e.fillText(n[0],18,82+s*46),e.fillStyle=n[2],e.fillText(n[1],300,82+s*46)}),Ot(i,!1)}function qo(i){let e=i.length,[t,n]=Ut(256,256*e);return n.clearRect(0,0,256,256*e),n.fillStyle="#fff",n.font='900 220px "Hiragino Sans","Noto Sans JP",sans-serif',n.textAlign="center",n.textBaseline="middle",[...i].forEach((s,r)=>n.fillText(s,128,256*(e-r)-128)),Ot(t,!1)}function H_(){let[i,e]=Ut(128,512);return e.clearRect(0,0,128,512),e.fillStyle="#fff",e.beginPath(),e.moveTo(64,0),e.lineTo(124,150),e.lineTo(84,150),e.lineTo(84,512),e.lineTo(44,512),e.lineTo(44,150),e.lineTo(4,150),e.closePath(),e.fill(),Ot(i,!1)}function Qp(){let[i,e]=Ut(256,256);e.fillStyle="#b7b2a8",e.fillRect(0,0,256,256);for(let t=0;t<8;t++)for(let n=0;n<4;n++){let s=170+Math.floor(st()*30);e.fillStyle=`rgb(${s},${s-4},${s-10})`,e.fillRect(n*64+(t&1)*32+1,t*32+1,62,30)}return Ot(i)}function k_(){let[i,e]=Ut(256,256);e.fillStyle="#2f4a25",e.fillRect(0,0,256,256);for(let t=0;t<2600;t++){let n=.23+st()*.09,s=.1+st()*.17;e.fillStyle=`hsl(${n*360},38%,${s*100}%)`,e.beginPath(),e.arc(st()*256,st()*256,1+st()*3,0,7),e.fill()}return Ot(i)}function G_(i){let e=ke.mats,{W:t,PADL:n}=q,s=O_,r=X=>{let K=q.idxOf(X);return Math.atan2(q.T[K*3],q.T[K*3+2])},o=X=>-t[q.idxOf(X)]/2,a=(X,K,le=0)=>{let I=q.at(X,K),$=q.idxOf(X);return I.y+=le-(K<o(X)-.3?q.DROP[$]:0),I},l=(X,K)=>o(X)-K,c=(X,K)=>Math.atan2(K.x-X.x,K.z-X.z),h=new wt,u=new wt,d=new wt,f=new wt,g=new wt,y=new wt,m=new wt,p=new wt,v=new wt,x={},_=[],T=[],w=[],R=[],P=[],M=[],S=[],N=[],G=[],B=[],V=[],U=["sedan","kei","van","taxi","sedan","kei","sedan"],O=(X,K,le,I,$,te,E=.018)=>{let b=a(K,le,E),z=a(I,$,E),ne=z.x-b.x,ee=z.z-b.z,oe=Math.hypot(ne,ee)||1;ne/=oe,ee/=oe;let Te=-ee*te/2,xe=ne*te/2,ye=X.vc;X.p.push(b.x+Te,b.y,b.z+xe,z.x+Te,z.y,z.z+xe,z.x-Te,z.y,z.z-xe,b.x-Te,b.y,b.z-xe),X.uv.push(0,0,oe,0,oe,1,0,1),X.vc+=4,X.ix.push(ye,ye+1,ye+2,ye,ye+2,ye+3)},Y=(X,K,le,I,$,te,E,b=1)=>{for(let z=le;z<I-.01;z+=2){let ne=Math.min(z+2,I),ee=a(z,l(z,$),E),oe=a(z,l(z,te),E),Te=a(ne,l(ne,$),E),xe=a(ne,l(ne,te),E),ye=X.vc;X.p.push(ee.x,ee.y,ee.z,Te.x,Te.y,Te.z,xe.x,xe.y,xe.z,oe.x,oe.y,oe.z),X.uv.push(z/b,$/b,ne/b,$/b,ne/b,te/b,z/b,te/b),X.vc+=4,X.ix.push(ye,ye+1,ye+2,ye,ye+2,ye+3);for(let[Fe,Me]of[[ee,Te],[xe,oe]])ye=K.vc,K.p.push(Fe.x,Fe.y,Fe.z,Me.x,Me.y,Me.z,Me.x,Me.y-E-.05,Me.z,Fe.x,Fe.y-E-.05,Fe.z),K.uv.push(0,0,1,0,1,.1,0,.1),K.vc+=4,K.ix.push(ye,ye+1,ye+2,ye,ye+2,ye+3)}},C=[],W=(X,K,le,I,$,te=0)=>C.push({texture:X,s:K,off:le,w:I,l:$,rot:te}),H=new Le({color:16777215,map:B_(),roughness:.25,metalness:.2,emissive:16767400,emissiveIntensity:0});H.emissiveMap=H.map,ke.paGlass=H;let Z=new Le({color:14209992,roughness:.85,map:pt.concrete}),me=new Le({color:5922659,roughness:.6,metalness:.4}),fe=new Le({color:2896181,roughness:.5,metalness:.5}),Q=new Le({color:16053488,emissive:16773592,emissiveIntensity:0,roughness:.6});ke.paLights=Q;let ge=new Le({color:1010492,roughness:.6}),we=H_(),F=qo("\u5F90\u884C"),ie=qo("\u51FA\u53E3"),ce=qo("\u5927\u578B"),de=qo("\u5C0F\u578B");for(let X of q.PAS){let K=X.sA,le=X.sB,I=!!X.lower,$=K+6,te=K+112,E=K+122,b=le-4,z=50,ne=K+59,ee=ne-z/2,oe=ne+z/2,Te=X.s0+X.taper*.75,xe=X.s1-X.taper*.75;if(I||Y(f,m,Te+6,xe-6,s.isl0,s.isl1,.22,1),I||Y(p,g,Te+9,xe-9,s.isl0+.35,s.isl1-.35,.85,2),!I)for(let Ae=Te;Ae<xe;Ae+=3)M.push({p:a(Ae,l(Ae,s.isl0+.25),.18),c:new Re(st()<.5?15921904:16742938)});for(let[Ae,nt]of I?[[X.s0+X.taper*.35,X.s0+X.taper+4],[X.s1-X.taper-4,X.s1-X.taper*.35]]:[[X.s0+X.taper*.35,Te+6],[xe-6,X.s1-X.taper*.35]]){O(h,Ae,l(Ae,.1),nt,l(nt,s.isl0),.15),O(h,Ae,l(Ae,.1),nt,l(nt,s.isl1),.15);for(let lt=Ae+3;lt<nt-1;lt+=3){let Ht=(lt-Ae)/(nt-Ae);O(v,lt,l(lt,.15),lt+1.6,l(lt,.15+Ht*(s.isl1-.2)),.45)}}O(h,K-(I?0:10),l(K,s.aisle1),le+(I?0:6),l(le,s.aisle1),.12);for(let Ae of[K+2,K+70,E+8])W(we,Ae,(s.isl1+s.aisle1)/2,1.1,4.4);W(F,I?X.s0+X.taper+20:K-4,(s.isl1+s.aisle1)/2,2.2,5.2),W(de,$+16,(s.isl1+s.aisle1)/2,2.2,5.2),W(ce,E+6,(s.isl1+s.aisle1)/2,2.2,5.2),W(ie,I?le+30:le+10,(s.isl1+s.aisle1)/2,2.2,5.2);let ye=0;for(let Ae=$;Ae<=te&&(O(h,Ae,l(Ae,s.aisle1),Ae,l(Ae,s.stall1),.12),!(Ae+2.5>te));Ae+=2.5,ye++){let nt=Ae+1.25,lt=Math.abs(nt-ne)<3.2;if(lt&&O(d,nt,l(nt,s.aisle1+.3),nt,l(nt,s.stall1-.3),2.1,.014),P.push({p:a(nt,l(nt,s.stall1-.75),.07),ry:r(nt)+Math.PI/2}),st()<(lt?.2:.55)){let Ht=U[Math.floor(st()*U.length)],gn=Ms[Ht],fi=st()<.8,xn=a(nt,l(nt,s.stall1-.95-gn.L/2),0),Ts=c(a(nt,l(nt,9)),a(nt,l(nt,11)))+(fi?0:Math.PI)+De(-.03,.03);(x[Ht]=x[Ht]||[]).push({p:xn,ry:Ts,c:new Re(Jr[Math.floor(st()*Jr.length)])}),Yo(xn,Ts,gn.L,gn.Wd,!0)}}for(let Ae=s.isl1+.4;Ae<s.aisle1-.3;Ae+=.9)O(h,te+4,l(te+4,Ae),te+8,l(te+8,Ae),.45);let Fe=.72,Me=t[q.idxOf(E)]/2+n[q.idxOf(X.c)]-t[q.idxOf(E)]/2-s.aisle1-.8,Ce=Me/Math.tan(Fe),Ke=4/Math.sin(Fe);for(let Ae=E;Ae+Ce<=b;Ae+=Ke){if(O(h,Ae,l(Ae,s.aisle1),Ae+Ce,l(Ae+Ce,s.aisle1+Me),.15),Ae+Ke+Ce>b){O(h,Ae+Ke,l(Ae+Ke,s.aisle1),Ae+Ke+Math.min(Ce,b-Ae-Ke),l(Ae+Ke,s.aisle1+Me*Math.min(1,(b-Ae-Ke)/Ce)),.15);break}if(st()<.6){let nt=Ms.truck,lt=Ae+Ke/2+Ce*.5,Ht=s.aisle1+Me*.5,gn=a(lt-Ce*.1,l(lt,Ht-Me*.1)),fi=a(lt+Ce*.1,l(lt,Ht+Me*.1)),xn=a(lt,l(lt,Ht),0),Ts=c(gn,fi);(x.truck=x.truck||[]).push({p:xn,ry:Ts,c:new Re([15921904,2965340,10133155,3885626][Math.floor(st()*4)])}),Yo(xn,Ts,nt.L,nt.Wd,!0)}}Y(y,m,$+2,te+2,s.stall1,s.walk1+7.8,.15,1),O(u,$+3,l($+3,s.stall1+.8),te+1,l(te+1,s.stall1+.8),.3,.17);for(let Ae=$+4;Ae<te;Ae+=5)V.push({p:a(Ae,l(Ae,s.stall1+.35),.15)});for(let Ae of[ee-6,ee-12,oe+14,oe+20])G.push({p:a(Ae,l(Ae,s.walk1-1.2),.15),ry:r(Ae)});for(let Ae of[ee-3,oe+3,oe+24])B.push({p:a(Ae,l(Ae,s.walk1-.6),.15)});for(let[Ae,nt]of[[$+5,21],[$+12,23],[ee-18,22.5],[oe+30,21.5],[oe+36,23.5],[te-2,22]]){let lt=a(Ae,l(Ae,nt),.15),Ht=De(4.5,6.5);Ks(lt.x,lt.z,.3,!1,lt.y),S.push({p:lt,s:ve(1,Ht/5,1)}),N.push({p:lt.clone().add(ve(0,Ht*.92,0)),s:ve(1,.85,1).multiplyScalar(De(1.5,2.1)),c:new Re().setHSL(.28+st()*.05,.38,.14+st()*.06)})}let Ve=r(ne),Pe=s.bld1-s.bld0,Ze=4.4,$e=new bt;$e.position.copy(a(ne,l(ne,(s.bld0+s.bld1)/2),.15)),$e.rotation.y=Ve;let rt=(Ae,nt,lt,Ht,gn,fi=!0)=>{let xn=new We(Ae,nt);return xn.position.set(lt,Ht,gn),xn.castShadow=fi,xn.receiveShadow=!0,$e.add(xn),xn};rt(new Ie(Pe,Ze,z),Z,0,Ze/2,0);let j=rt(new Rt(z-1,3.1),H,-Pe/2-.02,1.6,0,!1);j.rotation.y=-Math.PI/2,rt(new Ie(Pe+.4,.5,z+.4),me,0,Ze+.25,0);let ze=rt(new Rt(z-2,.75),new Le({map:F_(X.name),roughness:.6,emissive:16777215,emissiveIntensity:0}),-Pe/2-3.25,3.65,0,!1);ze.rotation.y=-Math.PI/2,ze.material.emissiveMap=ze.material.map,ke.signMats.push(ze.material),rt(new Ie(3.3,.28,z+1),me,-Pe/2-1.65,3.25,0),rt(new Ie(.12,.8,z+1),me,-Pe/2-3.25,3.65,0);for(let Ae=-z/2+3;Ae<=z/2-3;Ae+=4){let nt=rt(new Ie(.5,.04,.5),Q,-Pe/2-1.6,3.09,Ae,!1);nt.receiveShadow=!1}for(let Ae=-z/2+1;Ae<=z/2-1;Ae+=8)rt(new nn(.09,.09,3.2,8),fe,-Pe/2-3.1,1.6,Ae);for(let Ae=-z/2+6;Ae<z/2-4;Ae+=7)rt(new Ie(1.6,1,2.2),e.steel,De(-1,1.5),Ze+1,Ae);let pe=rt(new Rt(9,1.6),new Le({map:zp(X.name),roughness:.5,emissive:16777215,emissiveIntensity:0}),-Pe/2+.6,Ze+1.4,-z/2+8,!1);pe.rotation.y=-Math.PI/2,pe.material.emissiveMap=pe.material.map,ke.signMats.push(pe.material);for(let Ae of[-z/2+4.5,-z/2+11.5])rt(new Ie(.15,1.6,.15),fe,-Pe/2+.7,Ze+.8,Ae);i.add($e);let be=oe+6,He=new bt;He.position.copy(a(be,l(be,s.bld0+1.6),.15)),He.rotation.y=r(be),i.add(He);{let Ae=new We(new Ie(3.6,.2,8.5),me);Ae.position.set(-.4,2.8,0),Ae.castShadow=!0,He.add(Ae);let nt=new We(new Ie(.3,2.8,8.5),Z);nt.position.set(1.3,1.4,0),nt.castShadow=!0,He.add(nt);for(let lt=0;lt<6;lt++)R.push({p:a(be-3.2+lt*1.25,l(be-3.2+lt*1.25,s.bld0+2),1.05),ry:r(be)-Math.PI/2,c:new Re().setHSL([0,.58,.33,.12,.6,0][lt],.7,[.5,.45,.5,.55,.5,.92][lt])})}let Ne=ee-9,tt=new bt;tt.position.copy(a(Ne,l(Ne,s.bld0+2.5),.15)),tt.rotation.y=r(Ne),i.add(tt);{let Ae=new Le({color:10466495,roughness:.1,metalness:.2,transparent:!0,opacity:.35,depthWrite:!1});for(let[lt,Ht,gn,fi]of[[-1.6,0,.06,5],[1.6,0,.06,5],[0,2.5,3.2,.06]]){let xn=new We(new Ie(gn,2.3,fi),Ae);xn.position.set(lt,1.15,Ht),tt.add(xn)}let nt=new We(new Ie(3.6,.15,5.4),me);nt.position.y=2.4,nt.castShadow=!0,tt.add(nt)}let gt=new bt;gt.position.copy(a($+10,l($+10,s.walk1-.8),.15)),gt.rotation.y=r($+10),i.add(gt);{let Ae=new We(new Rt(2.4,1.2),new Le({map:z_(),emissive:16777215,emissiveIntensity:.6,roughness:.4}));Ae.material.emissiveMap=Ae.material.map,Ae.position.set(-.08,1.9,0),Ae.rotation.y=-Math.PI/2,gt.add(Ae);let nt=new We(new Ie(.14,1.5,2.6),fe);nt.position.set(0,1.9,0),gt.add(nt);for(let lt of[-.9,.9]){let Ht=new We(new Ie(.1,1.2,.1),fe);Ht.position.set(0,.6,lt),gt.add(Ht)}}let Tt=K+2,ft=new bt;ft.position.copy(a(Tt,l(Tt,s.walk1+2.5),.15)),ft.rotation.y=r(Tt),i.add(ft);{let Ae=new We(new Ie(.5,7.5,1.6),ge);Ae.position.y=3.75,Ae.castShadow=!0,ft.add(Ae);let nt=new We(new Rt(1.5,4.5),new Le({map:jp(X.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));nt.material.emissiveMap=nt.material.map,ke.signMats.push(nt.material),nt.position.set(-.26,4.6,0),nt.rotation.y=-Math.PI/2,ft.add(nt)}let mn=(Ae,nt,lt)=>{let Ht=a(Ae,l(Ae,nt),0);_.push({p:Ht,s:ve(1,1,1)}),Ks(Ht.x,Ht.z,.22,!1,Ht.y);let gn=a(Ae,l(Ae,nt+lt),10.8);T.push({p:gn,ry:r(Ae),c:new Re(3.4,3.6,4)}),w.push({p:a(Ae,l(Ae,nt+lt),.035),rx:-Math.PI/2,s:ve(24,24,1),c:new Re(.38,.4,.44)}),ke.lamps.push({s:Ae,p:gn,col:new Re(15133951),z:1})};if(!I)for(let Ae=Te+10;Ae<xe-10;Ae+=32)mn(Ae,(s.isl0+s.isl1)/2,2.5);for(let Ae=$+14;Ae<te;Ae+=30)mn(Ae,s.stall1+1.4,-1.5);for(let Ae=E+12;Ae<b;Ae+=28)mn(Ae,s.aisle1+Me+.2,-3);let On=X.s0-220,to=q.idxOf(On),Xi=new bt;Xi.position.copy(a(On,-t[to]/2-n[to]-.7,1.05)),Xi.rotation.y=r(On);let Si=new We(new Ie(.2,4.2,.2).translate(0,2.1,0),e.steel);Xi.add(Si);let ui=new We(new Rt(3.4,1.7),new Le({map:zp(X.name),roughness:.5,emissive:16777215,emissiveIntensity:0}));ui.material.emissiveMap=ui.material.map,ke.signMats.push(ui.material),ui.position.set(-1.2,4.2,-.12),ui.rotation.y=Math.PI,Xi.add(ui),i.add(Xi)}let _e=(X,K)=>{let le=X.build();if(le){let I=new We(le,K);I.receiveShadow=!0,i.add(I)}};_e(h,e.line),_e(v,e.line),_e(u,new Le({color:14923308,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),_e(d,new Le({color:3110088,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),_e(y,new Le({map:Qp(),roughness:.9}));let J=new Le({map:k_(),roughness:1,color:10135696,side:Zt});_e(p,J),_e(g,J),_e(f,new Le({color:12236462,roughness:.85,map:pt.concrete})),_e(m,new Le({color:11841962,roughness:.85,side:Zt}));for(let X of C){let K=new Le({map:X.texture,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:!1}),le=new Rt(X.w,X.l);le.rotateX(-Math.PI/2),le.rotateY(Math.PI);let I=new We(le,K);I.position.copy(a(X.s,l(X.s,X.off),.02)),I.rotation.y=r(X.s)+X.rot,I.receiveShadow=!0,I.renderOrder=1,i.add(I)}ke.parked=[];for(let X in x){let K=ht(Ms[X].geo,new Le({vertexColors:!0,roughness:.4,metalness:.25}),x[X]);K&&(K.visible=Be.traffic,ke.parked.push(K),i.add(K))}let ae=X=>X&&i.add(X);ae(ht(new nn(.1,.16,10.8,8).translate(0,5.4,0),e.steel,_)),ae(ht(new Ie(.9,.18,.9),e.lampHead,T,!1,!1));let D=ht(new Rt(1,1),e.pool,w,!1,!1);D&&(D.renderOrder=2,i.add(D)),ke.vend=ht(new Ie(.95,1.9,.75),new Le({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),R,!0,!0),ae(ke.vend),ae(ht(new Ie(1.7,.13,.22),new Le({color:13223355,roughness:.9}),P,!1,!0)),ae(ht(new nn(.05,.05,.8,6).translate(0,.4,0),new Le({vertexColors:!1,color:16777215,roughness:.5}),M,!1,!1)),ae(ht(new nn(.09,.09,.85,8).translate(0,.42,0),new Le({color:3817284,roughness:.5,metalness:.4}),V,!0,!1)),ae(ht(new nn(.14,.2,5,6).translate(0,2.5,0),new Le({color:4864556,roughness:.95}),S)),ae(ht(new Oo(1.5,1),new Le({roughness:.95,flatShading:!0}),N)),ae(ht(new Ie(.5,.45,1.8).translate(0,.22,0),new Le({color:8018490,roughness:.8}),G)),ae(ht(new Ie(.5,.9,1.2).translate(0,.45,0),new Le({color:4156042,roughness:.6}),B))}function lf(i,e=1024,t=256,n="#0f6b3c",s="#fff",r=120){let[o,a]=Ut(e,t);return a.fillStyle=n,a.fillRect(0,0,e,t),a.fillStyle=s,a.textAlign="center",a.textBaseline="middle",i.forEach((l,c)=>{a.font=`900 ${c?r*.45:r}px "Hiragino Sans","Noto Sans JP",sans-serif`,a.fillText(l,e/2,t*(i.length>1?c?.8:.4:.5))}),Ot(o,!1)}function V_(i){let[e,t]=Ut(2048,512);t.fillStyle="#cfcac0",t.fillRect(0,0,2048,512);let n=(r,o,a,l)=>{let c=t.createLinearGradient(0,o,0,o+l);c.addColorStop(0,"#6d8596"),c.addColorStop(1,"#2a3944"),t.fillStyle=c,t.fillRect(r,o,a,l),t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.moveTo(r+a*.15,o),t.lineTo(r+a*.4,o),t.lineTo(r+a*.1,o+l),t.lineTo(r,o+l),t.fill(),t.fillStyle="#7f8487";for(let h=0;h<=6;h++)t.fillRect(r+h*a/6-3,o,6,l);t.fillRect(r,o+l*.42,a,5)},s=(r,o,a,l)=>{t.fillStyle=l,t.fillRect(r-150,o,300,34),t.fillStyle="#fff",t.font='900 26px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a,r,o+17)};if(i==="main"){n(0,40,2048,220),t.fillStyle="#b8b2a6",t.fillRect(0,262,2048,24),n(0,290,2048,222);for(let r of[300,980,1640])t.fillStyle="#1c2328",t.fillRect(r,330,150,182),t.fillStyle="#8c9296",t.fillRect(r+72,330,6,182);s(180,294,"\u30D5\u30FC\u30C9\u30B3\u30FC\u30C8","#b8452b"),s(640,294,"\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30B3\u30FC\u30CA\u30FC","#1f5fbf"),s(1300,294,"\u30A4\u30F3\u30D5\u30A9\u30E1\u30FC\u30B7\u30E7\u30F3","#0f6b3c"),s(1840,294,"\u30C8\u30A4\u30EC","#33414d")}else i==="store"?(n(0,120,1500,392),t.fillStyle="#ece9e2",t.fillRect(1500,0,548,512),t.fillStyle="#1c2328",t.fillRect(620,250,260,262)):(t.fillStyle="#b9b3a6",t.fillRect(0,0,2048,512),t.fillStyle="#1c2328",t.fillRect(560,200,200,312),t.fillRect(1260,200,200,312),t.fillStyle="#1f5fbf",t.fillRect(560,120,200,60),t.fillStyle="#c9302c",t.fillRect(1260,120,200,60));return Ot(e,!1)}function W_(){let[i,e]=Ut(1024,128);return e.fillStyle="#f7f7f4",e.fillRect(0,0,1024,128),e.fillStyle="#2b7a3d",e.fillRect(0,0,1024,16),e.fillRect(0,112,1024,16),e.fillStyle="#20402a",e.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("\u30B3\u30F3\u30D3\u30CB\u300024\u6642\u9593\u55B6\u696D",512,66),Ot(i,!1)}function $l(i,e,t,n=8){let s=new Bi(i.map(([c,h])=>new Ee(c,-h))),r=new dl(s);r.rotateX(-Math.PI/2),r.translate(0,e,0);let o=r.attributes.position,a=new Float32Array(o.count*2);for(let c=0;c<o.count;c++)a[c*2]=o.getX(c)/n,a[c*2+1]=-o.getZ(c)/n;r.setAttribute("uv",new kt(a,2)),r.computeVertexNormals();let l=new We(r,t);return l.receiveShadow=!0,l}function X_(i){let e=ke.mats;e.city=new Le({map:pt.city,roughness:.95,emissiveMap:pt.cityE,emissive:16777215,emissiveIntensity:0}),e.port=new Le({map:pt.port,roughness:.95,color:11842736}),i.add($l(Mt.island,0,e.port,64));let t=(l,c,h,u,d,f)=>i.add($l([[l,c],[h,c],[h,u],[l,u]],0,d,f));t(-14e3,1500,-2600,14e3,e.city,160),t(-14e3,-14e3,14e3,-1700,e.city,160);let n=new wt,s=Mt.island;for(let l=0;l<s.length;l++){let[c,h]=s[l],[u,d]=s[(l+1)%s.length],f=n.vc;for(let[g,y,m]of[[c,0,h],[u,0,d],[u,-3,d],[c,-3,h]])n.p.push(g,y,m),n.uv.push(0,0);n.vc+=4,n.ix.push(f,f+1,f+2,f,f+2,f+3)}let r=n.build();r&&i.add(new We(r,e.deck)),pt.waterN.repeat.set(260,260),e.water=new Le({color:529952,roughness:.14,metalness:0,normalMap:pt.waterN,normalScale:new Ee(.18,.18),envMapIntensity:1});let o=new Rt(4e4,4e4);o.rotateX(-Math.PI/2);let a=new We(o,e.water);a.position.y=-.6,a.receiveShadow=!0,i.add(a),ke.water=a}function q_(i){let e=ke.mats;ke.glowMats=ke.glowMats||[];let t=new Ie(1,1,1).translate(0,.5,0),n=mf({roughness:.8});ke.mats.city_b=n;let s=[],r=Mt.items.filter(U=>U.kind==="R"||U.kind==="T"),o=(U,O,Y)=>{let[C,W]=q.nearestIdx(U,O,1);return C>=0&&W<4.5&&Math.abs(q.P[C*3+1]-Y)<6},a=[];for(let U of Mt.items)if(U.kind==="R"||U.kind==="T"||U.kind==="S")for(let O of[U.pts[0],U.pts[U.pts.length-1]])a.push({p:O,y:df[Math.min(5,U.layer)],it:U});let l=(U,O)=>{let[Y,C]=q.nearestIdx(U,O,1);return Y>=0&&C<9?q.P[Y*3+1]:null},c=(U,O,Y,C)=>U.ref==="B"&&O<-150?Xe(C,56,qn(0,260,Math.hypot(O+150,Y-30))):U.ref==="357"&&O<-60?Xe(C,46,qn(0,320,Math.hypot(O+60,Y+90))):U.ref==="B"&&O>700?Xe(C,42,qn(0,400,O-700)):C,h=U=>{let O=df[Math.min(5,U.layer)],Y=U.pts.length,C=fe=>{let Q=l(fe[0],fe[1]);if(Q!=null)return Q;let ge=null;for(let we of a)we.it!==U&&Math.hypot(we.p[0]-fe[0],we.p[1]-fe[1])<10&&(ge==null||Math.abs(we.y-O)>Math.abs(ge-O))&&(ge=we.y);return ge??O},W=C(U.pts[0]),H=C(U.pts[Y-1]),Z=0,me=[0];for(let fe=1;fe<Y;fe++)Z+=Math.hypot(U.pts[fe][0]-U.pts[fe-1][0],U.pts[fe][1]-U.pts[fe-1][1]),me.push(Z);return U.pts.map((fe,Q)=>{let ge=me[Q]/(Z||1),we=ge<.35?Xe(W,O,qn(0,.35,ge)):ge>.65?Xe(O,H,qn(.65,1,ge)):O;return c(U,fe[0],fe[1],we)})},u=(U,O)=>{let Y=[];for(let W=0;W<U.length-1;W++){let H=Math.hypot(U[W+1][0]-U[W][0],U[W+1][1]-U[W][1]),Z=Math.max(1,Math.round(H/8));for(let me=0;me<Z;me++){let fe=me/Z;Y.push([Xe(U[W][0],U[W+1][0],fe),Xe(U[W][1],U[W+1][1],fe),Xe(O[W],O[W+1],fe)])}}let C=U.length-1;return Y.push([U[C][0],U[C][1],O[C]]),Y},d=new wt,f=new wt,g=new wt,y=new wt,m=[],p=[],v=new wt,x=(U,O,Y,C,W)=>{let H=U.vc;for(let Z of[O,Y,C,W])U.p.push(Z[0],Z[1],Z[2]),U.uv.push(0,0);U.vc+=4,U.ix.push(H,H+1,H+2,H,H+2,H+3)};for(let U of r){let O=h(U),Y=u(U.pts,O),C=U.kind==="T"?(Math.max(2,U.lanes)*3.2+1)/2:(Math.max(1,U.lanes||1)*3.5+2.2)/2,W=-1e9,H=0,Z=-1e9;for(let me=0;me<Y.length-1;me++){let[fe,Q,ge]=Y[me],[we,F,ie]=Y[me+1],ce=we-fe,de=F-Q,_e=Math.hypot(ce,de)||1;if(ce/=_e,de/=_e,o(fe,Q,ge)||o(we,F,ie))continue;let J=-de,ae=ce,D=(le,I,$,te,E)=>[le+J*te,$+E,I+ae*te],X=Math.max(ge,.06),K=Math.max(ie,.06);if(U.kind==="T"&&!U.layer){x(v,D(fe,Q,X,C,0),D(we,F,K,C,0),D(we,F,K,-C,0),D(fe,Q,X,-C,0));continue}x(d,D(fe,Q,X,C,0),D(we,F,K,C,0),D(we,F,K,-C,0),D(fe,Q,X,-C,0));for(let le of[-1,1])x(f,D(fe,Q,X,le*C,0),D(we,F,K,le*C,0),D(we,F,K,le*C,1.05),D(fe,Q,X,le*C,1.05)),x(f,D(fe,Q,X,le*(C+.5),1.05),D(we,F,K,le*(C+.5),1.05),D(we,F,K,le*(C+.5),-1.9),D(fe,Q,X,le*(C+.5),-1.9)),x(f,D(fe,Q,X,le*C,1.05),D(we,F,K,le*C,1.05),D(we,F,K,le*(C+.5),1.05),D(fe,Q,X,le*(C+.5),1.05));(ge>3||ie>3)&&x(g,D(fe,Q,X,-C-.5,-1.9),D(we,F,K,-C-.5,-1.9),D(we,F,K,C+.5,-1.9),D(fe,Q,X,C+.5,-1.9));for(let le of[-1,1]){let I=le*(C-.6);x(y,D(fe,Q,X,I+.08,.03),D(we,F,K,I+.08,.03),D(we,F,K,I-.08,.03),D(fe,Q,X,I-.08,.03))}H+=_e,ge>4&&H-W>34&&(W=H,m.push({p:ve(fe,-1,Q),s:ve(2.2,ge-1.9+1,2.2),ry:Math.atan2(ce,de)})),ge>2&&H-Z>60&&(Z=H,p.push({p:ve(fe+J*(C-.3),ge+9,Q+ae*(C-.3)),c:pf[0].clone()}))}}let _=(U,O,Y=!0)=>{let C=U.build();if(C){C.computeVertexNormals();let W=new We(C,O);W.castShadow=Y,W.receiveShadow=!0,i.add(W)}};_(d,e.road,!1),_(v,e.road,!1),_(f,e.concrete),_(g,e.deck),_(y,e.line,!1),i.add(ht(t,e.concrete,m));let T=ht(new Ie(.9,.2,.6),e.lampHead,p,!1,!1);T&&i.add(T);let w=[];for(let U of Mt.of("B")){if(Kn(Mt.rest,U.pts[0][0],U.pts[0][1]))continue;let O=U.pts,Y=0,C=0;for(let ce=0;ce<O.length;ce++){let de=O[ce],_e=O[(ce+1)%O.length],J=Math.hypot(_e[0]-de[0],_e[1]-de[1]);J>Y&&(Y=J,C=Math.atan2(_e[0]-de[0],_e[1]-de[1]))}let W=Math.cos(C),H=Math.sin(C),Z=1e9,me=-1e9,fe=1e9,Q=-1e9;for(let[ce,de]of O){let _e=ce*H+de*W,J=ce*W-de*H;Z=Math.min(Z,_e),me=Math.max(me,_e),fe=Math.min(fe,J),Q=Math.max(Q,J)}let ge=(Z+me)/2,we=(fe+Q)/2,F=ge*H+we*W,ie=ge*W-we*H;w.push({p:ve(F,0,ie),s:ve(Q-fe,U.height||De(10,16),me-Z),ry:C,c:new Re([14276303,12174284,13157042,10135216,15000284][Math.floor(st()*5)])})}let R=[];for(let U of Mt.items)if(U.kind==="R"||U.kind==="T"||U.kind==="S")for(let O=0;O<U.pts.length-1;O++)R.push([U.pts[O],U.pts[O+1]]);let P=(U,O,Y)=>{for(let[C,W]of R){let H=W[0]-C[0],Z=W[1]-C[1],me=H*H+Z*Z||1,fe=Et(((U-C[0])*H+(O-C[1])*Z)/me,0,1);if(Math.hypot(U-C[0]-H*fe,O-C[1]-Z*fe)<Y)return!0}return!1},M=(U,O,Y)=>Kn(Mt.island,U,O)&&!P(U,O,Y+10)&&!Kn(Mt.rest,U,O)&&Math.hypot(U-40,O+100)>330&&!w.some(C=>Math.hypot(C.p.x-U,C.p.z-O)<Y+Math.max(C.s.x,C.s.z)*.6);for(let U=0;U<900&&w.length<110;U++){let O=De(-850,1300),Y=De(-1100,1300),C=De(40,110),W=De(30,70);M(O,Y,Math.max(C,W)*.6)&&w.push({p:ve(O,0,Y),s:ve(C,st()<.25?De(18,32):De(9,16),W),ry:st()<.5?.78:-.78,c:new Re([14276303,12174284,13157042,10135216,15000284][Math.floor(st()*5)])})}i.add(ht(t,n,w));let S=[],N=[11745838,2907535,4029002,13673018,9080724,15066592,7027578,12999722];for(let U=0;U<400&&S.length<2600;U++){let O=De(-800,1250),Y=De(-1050,1250);if(!M(O,Y,45))continue;let C=st()<.5?.78:-.78,W=Math.cos(C),H=Math.sin(C);for(let Z=0;Z<8;Z++)for(let me=0;me<5;me++){let fe=1+Math.floor(st()*4),Q=Z*6.6-23,ge=me*3-6;for(let we=0;we<fe;we++)S.push({p:ve(O+Q*W+ge*H,we*2.6,Y-Q*H+ge*W),ry:C,s:ve(6.06,2.55,2.44),c:new Re(N[Math.floor(st()*N.length)]).multiplyScalar(De(.75,1.05))})}}i.add(ht(t,new Le({roughness:.7,metalness:.2}),S));let G=(U,O,Y)=>{let C=U.pts,W=[(C[0][0]+C[1][0])/2,(C[0][1]+C[1][1])/2],H=[(C[2][0]+C[3][0])/2,(C[2][1]+C[3][1])/2],Z=Math.hypot(H[0]-W[0],H[1]-W[1]),me=Math.hypot(C[1][0]-C[0][0],C[1][1]-C[0][1]),fe=new bt;fe.position.set(W[0],0,W[1]),fe.rotation.y=Math.atan2(H[0]-W[0],H[1]-W[1]),i.add(fe),fe.updateMatrixWorld(!0);let Q=new Le({color:15330537,roughness:.55,metalness:.2}),ge=new Le({color:16777215,emissive:14674175,emissiveIntensity:0,roughness:.4});ke.glowMats.push(ge);let we=(J,ae,D,X,K)=>{let le=new We(J,ae);return le.position.set(D,X,K),le.castShadow=!0,fe.add(le),le},F=Y?183:172,ie=Z/2,ce=Y?[ie]:[ie-230,ie+230],de=[];if(!Y)for(let J of[-1,1])we(new Ie(3,15,Z),Q,J*(me/2-1.5),O-7.5,ie);we(new Ie(me+.4,.5,Z),ge,0,O-(Y?2:15.2),ie);for(let J of ce){if(Y)we(new Ie(5,F,9).translate(0,F/2,0),Q,0,0,J);else{for(let ae of[-me/2+1,me/2-1])we(new Ie(6,F+3,8).translate(0,(F+3)/2,0),Q,ae,-3,J);for(let ae of[O-16,110,F-8])we(new Ie(me,6,7),Q,0,ae,J);we(new Ie(me+1,1.2,8.5),ge,0,F-4.6,J)}for(let ae=1;ae<=12;ae++)for(let D of[-1,1])for(let X of Y?[0]:[-me/2+1,me/2-1]){let K=F-12-ae*(Y?6:4.5);de.push(X,K,J,X*.95,O+1,J+D*(20+ae*(Y?36:17)))}s.push(fe.localToWorld(ve(0,F+1,J)))}let _e=new Pt;_e.setAttribute("position",new at(de,3)),fe.add(new ks(_e,new ls({color:14673646,transparent:!0,opacity:.85})));for(let J=30;J<Z;J+=70)if(Math.abs(J-ie)>(Y?160:300)){let ae=O-(Y?2:15);we(new Ie(12,ae,9).translate(0,-ae/2,0),e.concrete,0,ae,J)}};for(let U of Mt.of("BR"))G(U,U.name.includes("\u30D9\u30A4")?56:42,!U.name.includes("\u30D9\u30A4"));let B=[];for(let U=0;U<70;U++){let O=De(-6800,-3600),Y=De(2300,4600),C=De(30,60);B.push({p:ve(O,0,Y),s:ve(C,De(30,140)*(st()<.15?1.6:1),C*De(.7,1.2)),c:new Re(11975876).multiplyScalar(De(.7,1.1))})}let V=ve(-4600,0,3300);B.push({p:V.clone(),s:ve(64,296,64),c:new Re(13225168)}),s.push(ve(V.x,297,V.z));for(let[U,O,Y]of[[-4380,3150,180],[-4300,3060,152],[-4200,2980,140]])B.push({p:ve(U,0,O),s:ve(48,Y,48),c:new Re(11450048)}),s.push(ve(U,Y+1,O));i.add(ht(t,n,B));{let U=new bt;U.position.set(-4150,60,3500),U.rotation.y=.7,i.add(U);let O=new We(new pl(52,1.4,8,96),new Le({color:16777215,emissive:10473727,emissiveIntensity:0,roughness:.5}));ke.glowMats.push(O.material),U.add(O);let Y=[];for(let W=0;W<30;W++){let H=W/30*Math.PI*2;Y.push(0,0,0,Math.cos(H)*52,Math.sin(H)*52,0)}let C=new Pt;C.setAttribute("position",new at(Y,3)),U.add(new ks(C,new ls({color:13621472}))),U.add(new We(new Ie(3,64,3).translate(0,-30,0),e.steel))}ke.blink=ht(new hs(.8,6,4),ke.mats.aviation,s.map(U=>({p:U})),!1,!1),ke.blink&&i.add(ke.blink)}function Y_(i){let e=q.LOT;if(!e)return;let t=ke.mats,n=e.y;ke.glowMats=ke.glowMats||[],ke.parked=ke.parked||[],ke.signMats=ke.signMats||[];let s=Mt.lot[0],r=Mt.lot[1],o=Math.hypot(r[0]-s[0],r[1]-s[1]),a=[(r[0]-s[0])/o,(r[1]-s[1])/o],l=[-a[1],a[0]];(e.c[0]-s[0])*l[0]+(e.c[1]-s[1])*l[1]<0&&(l=[a[1],-a[0]]);let c=(I,$)=>[s[0]+a[0]*I+l[0]*$,s[1]+a[1]*I+l[1]*$],h=(I,$)=>[(I-s[0])*a[0]+($-s[1])*a[1],(I-s[0])*l[0]+($-s[1])*l[1]],u=(I,$,te=0)=>{let[E,b]=c(I,$);return ve(E,n+te,b)},d=Math.atan2(a[0],a[1]),f=Math.atan2(l[0],l[1]);i.add($l(Mt.rest,n-.02,new Le({map:Qp(),roughness:.9}),4)),i.add($l(Mt.lot,n+.004,new Le({map:pt.asphalt,roughness:.92,color:10132122,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),6));let g=new wt,y=new wt,m=(I,$,te,E,b,z,ne=.025)=>{let ee=u($,te,ne),oe=u(E,b,ne),Te=oe.x-ee.x,xe=oe.z-ee.z,ye=Math.hypot(Te,xe)||1;Te/=ye,xe/=ye;let Fe=-xe*z/2,Me=Te*z/2,Ce=I.vc;I.p.push(ee.x+Fe,ee.y,ee.z+Me,oe.x+Fe,oe.y,oe.z+Me,oe.x-Fe,oe.y,oe.z-Me,ee.x-Fe,ee.y,ee.z-Me),I.uv.push(0,0,1,0,1,1,0,1),I.vc+=4,I.ix.push(Ce,Ce+1,Ce+2,Ce,Ce+2,Ce+3)},p={},v=[],x=[],_=[],T=[],w=[],R=[],P=[],M=[],S=[],N=["sedan","kei","van","taxi","sedan","sedan","kei"],G=(I,$,te)=>{(p[I]=p[I]||[]).push({p:$,ry:te,c:new Re(Jr[Math.floor(st()*Jr.length)])});let E=Ms[I];Yo($,te,E.L,E.Wd,!0)},B=Mt.of("A").map(I=>{let[$]=h(...I.pts[0]),[te]=h(...I.pts[I.pts.length-1]);return{u:($+te)/2}}).sort((I,$)=>I.u-$.u),V=Mt.find("S",16,-79),U=(h(...V.pts[0])[0]+h(...V.pts[1])[0])/2,O=10,Y=88,C=2.5,W=5,H=0,Z=0,me=(I,$,te)=>{let E=Math.sign($-I),b=Math.abs($-I);H++;for(let z=O;z<=Y+.01;z+=C)m(g,I,z,$,z,.12);m(g,I,O,I,Y,.12);for(let z=O;z+C<=Y+.01;z+=C){let ne=z+C/2,ee=te&&ne<O+5*C;if(Z++,ee&&m(y,I+E*.3,ne,$-E*.3,ne,2.1,.018),v.push({p:u(I+E*.8,ne,.07),ry:f}),st()<(ee?.2:.6)){let oe=N[Math.floor(st()*N.length)],Te=Ms[oe],xe=I+E*(Math.min(b,Te.L+.6)/2+.3);G(oe,u(xe,ne),(E>0?d+Math.PI:d)+(st()<.85?0:Math.PI)+De(-.03,.03))}}},fe=4,Q=[];B.forEach((I,$)=>{let te=I.u-3.25-fe;if(te>=9.5){let E=Math.min(W,te/2);me(I.u-3.25-E*2,I.u-3.25-E,!1),me(I.u-3.25-E,I.u-3.25,$===B.length-1),Q.push(I.u-3.25-E)}else te>=4.5&&me(fe,I.u-3.25,!1);fe=I.u+3.25}),U-3.5-fe>=4.5&&me(fe+Math.min(W,U-3.5-fe),fe,!1);let ge=0;{let I=Math.PI/3,$=15,te=4/Math.sin(I),E=h(...Mt.lot[2])[0];for(let z of[-1,1]){let ne=U+z*3.5,ee=z<0?ne-fe-.5:E-ne-2,oe=Math.min($*Math.sin(I),ee),Te=oe/Math.tan(I);if(!(oe<8)){for(let xe=O;xe+Te+te<Y;xe+=te)if(m(g,ne,xe,ne+z*oe,xe+Te,.15),ge++,st()<.55){let ye=Ms.truck,Fe=ne+z*oe/2,Me=xe+te/2+Te/2,Ce=u(Fe,Me),Ke=u(Fe+z*oe*.2,Me+Te*.2),Ve=Math.atan2(Ke.x-Ce.x,Ke.z-Ce.z);(p.truck=p.truck||[]).push({p:Ce,ry:Ve,c:new Re([15921904,2965340,10133155,3885626,8006178][Math.floor(st()*5)])}),Yo(Ce,Ve,ye.L,ye.Wd,!0)}}}let b=new We(new Rt(3,7).rotateX(-Math.PI/2).rotateY(Math.PI),new Le({map:qo("\u5927\u578B"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));b.position.copy(u(U,O+4,.03)),b.rotation.y=f,b.renderOrder=1,i.add(b)}console.log("\u5927\u9ED2PA layout:",H,"rows,",Z,"stalls,",ge,"\u5927\u578B bays");let we=new Le({color:14078406,roughness:.85,map:pt.concrete}),F=new Le({color:5791331,roughness:.6,metalness:.4}),ie=I=>{let $=new Le({map:V_(I),roughness:.25,metalness:.15,emissive:16769725,emissiveIntensity:0});return $.emissiveMap=$.map,ke.glowMats.push($),$},ce=(I,$,te)=>{let E=new Le({map:I,roughness:.5,emissive:16777215,emissiveIntensity:0,side:Zt});return E.emissiveMap=I,ke.signMats.push(E),new We(new Rt($,te),E)},de=e.c,_e=Mt.find("B",7,-108),J=(I,$,te,E)=>{let b=new Bi(I.pts.map(([xe,ye])=>new Ee(xe,-ye))),z=new Br(b,{depth:$,bevelEnabled:!1});z.rotateX(-Math.PI/2),z.translate(0,n-.02,0);let ne=new We(z,[F,we]);ne.castShadow=ne.receiveShadow=!0,i.add(ne);let ee=null,oe=I.pts.length,Te=I.pts.reduce((xe,ye)=>[xe[0]+ye[0]/oe,xe[1]+ye[1]/oe],[0,0]);for(let xe=0;xe<oe;xe++){let ye=I.pts[xe],Fe=I.pts[(xe+1)%oe],Me=Math.hypot(Fe[0]-ye[0],Fe[1]-ye[1]);if(Me<4)continue;let Ce=(ye[0]+Fe[0])/2,Ke=(ye[1]+Fe[1])/2,Ve=-(Fe[1]-ye[1])/Me,Pe=(Fe[0]-ye[0])/Me;if((Ce-Te[0])*Ve+(Ke-Te[1])*Pe<0&&(Ve=-Ve,Pe=-Pe),(de[0]-Ce)*Ve+(de[1]-Ke)*Pe<0)continue;let Ze=new We(new Rt(Me-.6,$-1.2),ie(te));Ze.position.set(Ce+Ve*.06,n+($-1.2)/2+.1,Ke+Pe*.06),Ze.rotation.y=Math.atan2(Ve,Pe),i.add(Ze),(!ee||Me>ee.l)&&(ee={l:Me,mx:Ce,mz:Ke,nx:Ve,nz:Pe})}if(ee&&E){let xe=Math.min(ee.l*.8,18),ye=ce(E,xe,xe*.3);ye.position.set(ee.mx+ee.nx*.3,n+$+xe*.15+.6,ee.mz+ee.nz*.3),ye.rotation.y=Math.atan2(ee.nx,ee.nz),i.add(ye)}if(ee&&te==="main"){let xe=Math.atan2(ee.nx,ee.nz),ye=new We(new Ie(ee.l,.4,5),F);ye.position.set(ee.mx+ee.nx*2.6,n+4.4,ee.mz+ee.nz*2.6),ye.rotation.y=xe,ye.castShadow=!0,i.add(ye);for(let Fe=0;Fe<8;Fe++){let Me=(Fe+.5)/8-.5,Ce=new We(new Ie(.6,.05,.6),ke.paLights);Ce.position.set(ee.mx+ee.nz*ee.l*Me+ee.nx*2.6,n+4.17,ee.mz-ee.nx*ee.l*Me+ee.nz*2.6),i.add(Ce)}for(let Fe=0;Fe<5;Fe++){let Me=(Fe/4-.5)*.95,Ce=new We(new nn(.2,.2,4.3,8),F);Ce.position.set(ee.mx+ee.nz*ee.l*Me+ee.nx*4.8,n+2.2,ee.mz-ee.nx*ee.l*Me+ee.nz*4.8),i.add(Ce),Ks(Ce.position.x,Ce.position.z,.3,!1,n)}}};J(_e,9.6,"main",lf(["\u5927\u9ED2PA","DAIKOKU PARKING AREA"],1024,320)),J(Mt.find("B",-36,-77),4.6,"store",W_()),J(Mt.find("B",-94,-6),4.2,"wc",lf(["\u30C8\u30A4\u30EC"],512,160,"#33414d")),J(Mt.find("B",-82,-23),4.2,"wc",lf(["\u4F11\u61A9\u6240"],512,160,"#0f6b3c"));{let I=_e.pts.reduce((te,E)=>[te[0]+E[0]/_e.pts.length,te[1]+E[1]/_e.pts.length],[0,0]),[$]=h(...I);for(let te=0;te<6;te++){let E=u($-34+te*2.6,-2.2,-.02),b=new bt;b.position.copy(E),b.rotation.y=f,i.add(b);let z=new We(new Ie(.8,1.7,.5).translate(0,.85,0),new Le({color:15790832,roughness:.4}));z.castShadow=!0,b.add(z);let ne=new We(new Rt(.5,.35),new Le({color:1927994,emissive:3133546,emissiveIntensity:.9}));ne.position.set(0,1.3,.26),b.add(ne),Ks(E.x,E.z,.55,!1,n)}for(let te=0;te<6;te++)S.push({p:u($-14+te*1.2,-4.5,1.08),ry:f,c:new Re().setHSL([0,.58,.33,.12,.6,0][te],.7,[.5,.45,.5,.55,.5,.9][te])})}{let I=Mt.find("S",104,-35).pts[0],$=new bt;$.position.set(I[0]-10,n,I[1]+2),$.rotation.y=d,i.add($);let te=new We(new Ie(.6,9,2.2).translate(0,4.5,0),new Le({color:1010492,roughness:.6}));te.castShadow=!0,$.add(te);let E=ce(jp("\u5927\u9ED2PA"),2,6);E.position.set(-.31,5.4,0),E.rotation.y=-Math.PI/2,$.add(E)}let ae=Mt.rest;for(let I=0;I<ae.length;I++){let $=ae[I],te=ae[(I+1)%ae.length],E=Math.hypot(te[0]-$[0],te[1]-$[1]);for(let b=4;b<E-4;b+=9){let z=Xe($[0],te[0],b/E)+(de[0]-$[0])*.03,ne=Xe($[1],te[1],b/E)+(de[1]-$[1])*.03;if(Kn(e.poly2,z,ne)||Mt.of("B").some(Te=>Kn(Te.pts,z,ne))||q.roadClear(z,ne,1)<1.5)continue;let ee=ve(z,n-.02,ne),oe=De(4.5,7);w.push({p:ee,s:ve(1,oe/5,1)}),R.push({p:ee.clone().add(ve(0,oe*.92,0)),s:ve(1,.85,1).multiplyScalar(De(1.5,2.2)),c:new Re().setHSL(.28+st()*.05,.36,.13+st()*.06)}),Ks(z,ne,.3,!1,n)}}for(let I=0;I<10;I++){let $=u(20+I*12,-5);Kn(Mt.rest,$.x,$.z)&&!Mt.of("B").some(te=>Kn(te.pts,$.x,$.z))&&P.push({p:ve($.x,n-.02,$.z),ry:d})}for(let I of Q)for(let $=O+13.75;$<Y;$+=30){let te=u(I,$,0);x.push({p:te}),Ks(te.x,te.z,.35,!1,n);for(let[E,b]of[[-.8,0],[.8,0],[0,-.8],[0,.8]])_.push({p:u(I+E,$+b,19.8),ry:d,c:new Re(3.6,3.4,3)});T.push({p:u(I,$,.04),rx:-Math.PI/2,s:ve(30,30,1),c:new Re(.2,.19,.17)}),ke.lamps.push({s:0,p:u(I,$,19.8),col:new Re(16773340),z:1})}{let I=["gtr","sil","chs","mr","gtr","sil"],$=B[B.length-1];I.forEach((te,E)=>{try{let b=Ef(te,Math.floor(st()*4),{noLights:!0});b.root.position.copy(u($.u+3.25+2.6,O+20+E*5)),b.root.rotation.y=d+Math.PI,b.root.visible=Be.traffic,i.add(b.root),ke.parked.push(b.root),Yo(b.root.position,b.root.rotation.y,b.C.look.L,b.C.look.W,!0)}catch(b){console.warn("show car",b)}})}let D=(I,$)=>{let te=I.build();if(te){let E=new We(te,$);E.receiveShadow=!0,i.add(E)}};D(g,t.line),D(y,new Le({color:3110088,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));for(let I in p){let $=ht(Ms[I].geo,new Le({vertexColors:!0,roughness:.4,metalness:.25}),p[I]);$&&($.visible=Be.traffic,ke.parked.push($),i.add($))}let X=I=>I&&i.add(I);X(ht(new Ie(.22,.13,1.7),new Le({color:13223355,roughness:.9}),v,!1,!0)),X(ht(new nn(.16,.3,20,10).translate(0,10,0),t.steel,x)),X(ht(new Ie(.9,.25,.9),t.lampHead,_,!1,!1));let K=ht(new Rt(1,1),t.pool,T,!1,!1);K&&(K.renderOrder=2,i.add(K)),X(ht(new nn(.14,.2,5,6).translate(0,2.5,0),new Le({color:4864556,roughness:.95}),w)),X(ht(new Oo(1.5,1),new Le({roughness:.95,flatShading:!0}),R)),X(ht(new Ie(.5,.45,1.8).translate(0,.22,0),new Le({color:8018490,roughness:.8}),P)),X(ht(new nn(.09,.09,.85,8).translate(0,.42,0),new Le({color:3817284,roughness:.5,metalness:.4}),M,!0,!1));let le=ht(new Ie(.95,1.9,.75),new Le({color:16777215,emissive:16777215,emissiveIntensity:.2,roughness:.4}),S,!0,!0);le&&(i.add(le),ke.vend=le)}var Zs=[{id:"ae",name:"80s FR \u30CF\u30C3\u30C1",sub:"1.6L NA \u30C4\u30A4\u30F3\u30AB\u30E0\u30FBFR\u3000\u8EFD\u3055\u3067\u632F\u308A\u56DE\u3059",price:0,look:{kind:"car",L:4.2,W:1.63,wb:2.4,zc:0,wr:.295,ww:.185,trF:1.355,trR:1.345,sill:.3,arch:.37,top:[[-1,.62],[-.985,.86],[-.93,.95],[-.62,.925],[.38,.87],[.62,.82],[.9,.72],[.975,.68],[1,.56]],hw:[[-1,.86],[-.94,.965],[-.7,1],[.6,1],[.88,.97],[.97,.9],[1,.84]],gh:{z0:.385,z1:0,z2:-.42,z3:-.93,roof:1.335,inset:.07,tumble:.78},lamps:"popup",tail:"band",wing:"hatch",bump:"black",grille:"slot",model:"ae86.txt",paints:[{n:"\u767D\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:15856108,bot:1184532,split:.64},{n:"\u8D64\uFF0F\u9ED2\u30C4\u30FC\u30C8\u30F3",top:11736092,bot:1184532,split:.64},{n:"\u30B7\u30EB\u30D0\u30FC",top:12567495,bot:2763566,split:.64,met:1},{n:"\u30D6\u30E9\u30C3\u30AF",top:855568,bot:855568}]},spec:{m:1e3,h:.5,wd:.53,drive:[0,1],cyl:4,gears:[-3.484,0,3.587,2.022,1.384,1,.861],fd:4.3,idle:850,redline:7600,torque:[[0,70],[1e3,108],[2e3,121],[3e3,131],[4e3,140],[4800,147],[5800,149],[6600,140],[7200,128],[7800,110],[8500,80]],mu:1.02,CdA:.68,brake:3900,Ie:.16}},{id:"kei",name:"\u8EFD\u30C8\u30FC\u30EB\u30EF\u30B4\u30F3",sub:"660cc\u30FBFF\u3000\u8857\u4E57\u308A\u4EE3\u8868\u3001\u9996\u90FD\u9AD8\u3067\u306F\u306E\u3093\u3073\u308A",price:3e3,look:{kind:"car",L:3.395,W:1.475,wb:2.46,zc:.03,wr:.28,ww:.155,trF:1.3,trR:1.29,sill:.3,arch:.35,top:[[-1,.6],[-.99,.98],[-.96,1.02],[.5,1],[.62,.96],[.86,.86],[.97,.78],[1,.62]],hw:[[-1,.92],[-.96,.99],[.6,1],[.9,.97],[1,.9]],gh:{z0:.6,z1:.36,z2:-.9,z3:-.975,roof:1.75,inset:.05,tumble:.88},lamps:"slim",tail:"vertical",wing:"none",bump:"body",grille:"smile",paints:[{n:"\u30D1\u30FC\u30EB\u30DB\u30EF\u30A4\u30C8",top:16053230,bot:16053230},{n:"\u30DF\u30F3\u30C8",top:10475204,bot:10475204},{n:"\u30CD\u30A4\u30D3\u30FC",top:1911364,bot:1911364}]},spec:{m:900,h:.62,wd:.6,drive:[1,0],cyl:3,gears:[-3,0,3.2,1.9,1.3,.95],fd:4.6,idle:800,redline:7200,torque:[[0,40],[1500,55],[3500,64],[5e3,62],[6500,55],[7500,45]],mu:.95,CdA:.85,brake:3200,Ie:.08}},{id:"sil",name:"90s FR \u30BF\u30FC\u30DC\u30AF\u30FC\u30DA",sub:"2.0L \u30BF\u30FC\u30DC\u30FBFR\u3000\u30C9\u30EA\u30D5\u30C8\u306E\u5B9A\u756A",price:5e4,look:{kind:"car",L:4.52,W:1.73,wb:2.525,zc:.02,wr:.315,ww:.215,trF:1.48,trR:1.47,sill:.3,arch:.39,top:[[-1,.62],[-.985,.82],[-.93,.92],[-.56,.935],[.33,.84],[.62,.78],[.9,.68],[.98,.62],[1,.52]],hw:[[-1,.88],[-.93,.98],[-.6,1],[.6,1],[.9,.97],[1,.86]],gh:{z0:.33,z1:.02,z2:-.33,z3:-.6,roof:1.29,inset:.08,tumble:.76},lamps:"slim",tail:"band",wing:"duck",bump:"body",grille:"slot",paints:[{n:"\u30E9\u30A4\u30E0\u30B0\u30EA\u30FC\u30F3",top:10469178,bot:10469178,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15658730,bot:15658730},{n:"\u30C0\u30FC\u30AF\u30D1\u30FC\u30D7\u30EB",top:3811922,bot:3811922,met:1},{n:"\u30EC\u30C3\u30C9",top:11538968,bot:11538968}]},spec:{m:1280,h:.5,wd:.55,drive:[0,1],cyl:4,gears:[-3.38,0,3.321,1.902,1.308,1,.759],fd:4.08,idle:850,redline:7200,torque:[[0,90],[1500,160],[2500,230],[3500,268],[4800,275],[5800,268],[6400,262],[7200,220],[7800,170]],mu:1.04,CdA:.7,brake:4800,Ie:.2}},{id:"chs",name:"FR \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30BB\u30C0\u30F3",sub:"2.5L \u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FBFR\u30004\u30C9\u30A2\u3067\u6A2A\u5411\u304D",price:15e4,look:{kind:"car",L:4.76,W:1.75,wb:2.73,zc:0,wr:.32,ww:.225,trF:1.49,trR:1.48,sill:.3,arch:.4,top:[[-1,.64],[-.985,.86],[-.93,.95],[-.6,.955],[.3,.9],[.6,.84],[.9,.74],[.98,.68],[1,.58]],hw:[[-1,.9],[-.92,.985],[-.6,1],[.6,1],[.92,.98],[1,.9]],gh:{z0:.31,z1:.1,z2:-.37,z3:-.6,roof:1.39,inset:.07,tumble:.8},lamps:"slim",tail:"band",wing:"lip",bump:"body",grille:"wide",paints:[{n:"\u30B9\u30FC\u30D1\u30FC\u30DB\u30EF\u30A4\u30C8",top:15921902,bot:15921902},{n:"\u30D6\u30E9\u30C3\u30AF",top:723982,bot:723982,met:1},{n:"\u30AC\u30F3\u30E1\u30BF",top:4540750,bot:4540750,met:1}]},spec:{m:1530,h:.52,wd:.53,drive:[0,1],cyl:6,gears:[-3.28,0,3.251,1.955,1.31,1,.753],fd:3.92,idle:750,redline:7e3,torque:[[0,120],[1500,230],[2500,330],[3500,370],[4e3,378],[5500,365],[6200,340],[7e3,290],[7600,220]],mu:1.05,CdA:.66,brake:5600,Ie:.22}},{id:"gtr",name:"\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC 4WD GT\u30AF\u30FC\u30DA",sub:"2.6L \u76F46\u30C4\u30A4\u30F3\u30BF\u30FC\u30DC\u30FB4WD\u3000\u6E7E\u5CB8\u6700\u901F",price:1e6,look:{kind:"car",L:4.6,W:1.785,wb:2.665,zc:.02,wr:.335,ww:.245,trF:1.48,trR:1.49,sill:.3,arch:.42,top:[[-1,.66],[-.985,.88],[-.92,.98],[-.6,.98],[.3,.9],[.62,.84],[.9,.74],[.975,.68],[1,.58]],hw:[[-1,.9],[-.92,.99],[-.6,1],[.55,1],[.9,.98],[1,.9]],gh:{z0:.31,z1:.07,z2:-.34,z3:-.6,roof:1.36,inset:.085,tumble:.77},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30D9\u30A4\u30B5\u30A4\u30C9\u30D6\u30EB\u30FC",top:2052008,bot:2052008,met:1},{n:"\u30DF\u30C3\u30C9\u30CA\u30A4\u30C8\u30D1\u30FC\u30D7\u30EB",top:2826820,bot:2826820,met:1},{n:"\u30B7\u30EB\u30D0\u30FC",top:12830410,bot:12830410,met:1},{n:"\u30DB\u30EF\u30A4\u30C8",top:15856109,bot:15856109}]},spec:{m:1600,h:.5,wd:.56,drive:[.35,.65],cyl:6,gears:[-3.38,0,3.214,1.925,1.302,1,.752],fd:3.55,idle:900,redline:8e3,torque:[[0,140],[1500,250],[2500,360],[3500,420],[4400,440],[5500,430],[6800,395],[7600,350],[8200,290]],mu:1.08,CdA:.66,brake:6400,Ie:.24}},{id:"mr",name:"V12 \u30DF\u30C3\u30C9\u30B7\u30C3\u30D7",sub:"6.5L V12\u30FBMR\u3000\u901F\u3059\u304E\u6CE8\u610F",price:3e7,look:{kind:"car",L:4.7,W:2,wb:2.7,zc:-.05,wr:.345,ww:.3,trF:1.69,trR:1.68,sill:.25,arch:.42,top:[[-1,.62],[-.985,.88],[-.9,.98],[-.5,.99],[.1,.88],[.5,.74],[.85,.6],[.97,.52],[1,.42]],hw:[[-1,.88],[-.9,.99],[-.55,1],[.3,.96],[.8,.92],[1,.8]],gh:{z0:.2,z1:-.04,z2:-.3,z3:-.78,roof:1.13,inset:.15,tumble:.72},lamps:"slim",tail:"band",wing:"gt",bump:"body",grille:"wide",vents:1,paints:[{n:"\u30B8\u30A2\u30C3\u30ED",top:15906565,bot:15906565,met:1},{n:"\u30F4\u30A7\u30EB\u30C7",top:6274858,bot:6274858,met:1},{n:"\u30CD\u30ED",top:723724,bot:723724,met:1},{n:"\u30A2\u30E9\u30F3\u30C1\u30E7",top:15229706,bot:15229706,met:1}]},spec:{m:1600,h:.45,wd:.43,drive:[0,1],cyl:12,gears:[-3,0,3.91,2.44,1.81,1.46,1.2,1,.84],fd:3.55,idle:900,redline:8500,torque:[[0,200],[1500,420],[3e3,560],[4500,640],[5500,690],[6500,680],[7500,640],[8300,590],[9e3,480]],mu:1.15,CdA:.62,brake:7800,Ie:.25}},{id:"busA",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u9996\u90FD\u9AD8\u3092\u8DEF\u7DDA\u30D0\u30B9\u3067",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30B0\u30EA\u30FC\u30F3",top:15854290,bot:3107654,split:.95,stripes:[[1.08,1.2,3107654],[2.55,2.62,3107654]]},{n:"\u30AF\u30EA\u30FC\u30E0\xD7\u30EC\u30C3\u30C9",top:15854290,bot:10297896,split:.95,stripes:[[1.08,1.2,10297896]]}],dest:"\u56DE\u9001"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}},{id:"busB",name:"\u8DEF\u7DDA\u30D0\u30B9\uFF08\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC\uFF09",sub:"\u30C7\u30A3\u30FC\u30BC\u30EB 240PS\u30FBRR\u30FB10t\u3000\u884C\u5148\u306F\u300C\u9996\u90FD\u9AD8\u300D",price:3e5,look:{kind:"bus",L:10.5,W:2.49,H:3.05,wb:5.3,zc:.55,wr:.5,ww:.28,trF:2.06,trR:1.82,sill:.42,arch:.6,paints:[{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30D6\u30EB\u30FC",top:15987954,bot:2181786,split:.75,stripes:[[.95,1.12,14715422],[1.12,1.22,2181786]]},{n:"\u30DB\u30EF\u30A4\u30C8\xD7\u30AA\u30EC\u30F3\u30B8",top:15987954,bot:14181916,split:.75,stripes:[[.95,1.15,14181916]]}],dest:"\u9996\u90FD\u9AD8 \u7D4C\u7531"},spec:{m:10500,h:1.15,wd:.36,drive:[0,1],cyl:6,gears:[-6,0,6.1,3.5,2.2,1.4,1,.75],fd:4.1,idle:600,redline:2700,torque:[[0,400],[800,620],[1200,780],[1600,785],[2e3,720],[2400,620],[2800,450]],mu:.85,CdA:5.6,brake:5e4,Ie:2.2,rw:.5}}],Wi=i=>Zs.find(e=>e.id===i)||Zs[0];for(let i of Zs){let e=i.spec,t=i.look;e.rw=e.rw||t.wr,e.a=t.wb*(1-e.wd),e.b=t.wb*e.wd,e.Iz=e.m*(t.L*t.L+t.W*t.W)/12*.95,e.Iwr=t.kind==="bus"?60:1.8,e.Iwf=t.kind==="bus"?40:1.2,e.eta=.86,e.roll=t.kind==="bus"?.009:.013,e.brakeBias=t.kind==="bus"?.55:.66,e.hbTorque=t.kind==="bus"?2e4:2600*e.m/1e3,e.halfL=t.L/2,e.halfW=t.W/2}function K_(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return Xe(i[t-1][1],i[t][1],n)}return i[i.length-1][1]}var _s=(i,e)=>{let t=0;for(let n of[-.03,-.015,0,.015,.03])t+=K_(i,e+n);return t/5};function Yr(i,e,t=!0){let n=[],s=[],r=0;for(let l of i){let c=e(l),h=c.slice();for(let u=c.length-2;u>=1;u--)h.push([-c[u][0],c[u][1]]);r=h.length;for(let[u,d]of h)n.push(u,d,l)}let o=i.length;for(let l=0;l<o-1;l++)for(let c=0;c<r;c++){let h=l*r+c,u=l*r+(c+1)%r,d=(l+1)*r+(c+1)%r,f=(l+1)*r+c;s.push(h,d,f,h,u,d)}if(t)for(let[l,c]of[[0,!0],[o-1,!1]]){let h=0,u=0;for(let g=0;g<r;g++)h+=n[(l*r+g)*3],u+=n[(l*r+g)*3+1];let d=n.length/3;n.push(h/r,u/r,i[l]);let f=n.length/3;for(let g=0;g<r;g++)n.push(n[(l*r+g)*3],n[(l*r+g)*3+1],n[(l*r+g)*3+2]);for(let g=0;g<r;g++){let y=f+g,m=f+(g+1)%r;c?s.push(d,m,y):s.push(d,y,m)}}let a=new Pt;return a.setAttribute("position",new at(n,3)),a.setIndex(s),a.computeVertexNormals(),a}var Kr=(i,e,t,n,s,r)=>{let o=[];for(let a=0;a<=r;a++){let l=Xe(n,s,a/r);o.push([i+Math.cos(l)*t,e+Math.sin(l)*t])}return o};function wf(i,e=90){let t=[];for(let n=0;n<=e;n++){let s=n/e;t.push(-Math.cos(s*Math.PI)*i/2)}return t}function Hp(){let i=new un({color:16777215,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});return i.userData.u={uTop:{value:new Re},uBot:{value:new Re},uSplit:{value:0},uS1:{value:new k(-9,-9,0)},uS2:{value:new k(-9,-9,0)},uC1:{value:new Re},uC2:{value:new Re},uBump:{value:new At(9,-9,0,0)}},i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP; uniform vec3 uTop, uBot, uC1, uC2; uniform float uSplit; uniform vec3 uS1, uS2; uniform vec4 uBump;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pc = mix(uBot, uTop, smoothstep(uSplit-0.003, uSplit+0.003, vLP.y));
        pc = mix(pc, uC1, step(uS1.x, vLP.y)*step(vLP.y, uS1.y));
        pc = mix(pc, uC2, step(uS2.x, vLP.y)*step(vLP.y, uS2.y));
        float bmp = uBump.w * step(vLP.y, uBump.z) * max(step(uBump.x, vLP.z), step(vLP.z, uBump.y));
        pc = mix(pc, vec3(0.035), bmp);
        diffuseColor.rgb = pc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.65, bmp);`)},i}function gf(i,e,t){let n=e.paints[(t%e.paints.length+e.paints.length)%e.paints.length],s=i.userData.u;s.uTop.value.set(i.userData.bottom?n.bot:n.top),s.uBot.value.set(n.bot),s.uSplit.value=e.model?i.userData.bottom?99:-9:n.split||0;let r=n.stripes||[];s.uS1.value.set(r[0]?r[0][0]:-9,r[0]?r[0][1]:-9,0),r[0]&&s.uC1.value.set(r[0][2]),s.uS2.value.set(r[1]?r[1][0]:-9,r[1]?r[1][1]:-9,0),r[1]&&s.uC2.value.set(r[1][2]),i.metalness=n.met?.7:.08,i.roughness=n.met?.32:.28}var kl=null;function Z_(){return kl||(kl={glass:new un({color:659220,roughness:.03,metalness:.3,envMapIntensity:1.7,clearcoat:1}),glassT:new un({color:725528,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,opacity:.62,depthWrite:!1}),black:new Le({color:789517,roughness:.6,metalness:.1}),trim:new Le({color:1315862,roughness:.35,metalness:.4}),chrome:new Le({color:14540253,roughness:.1,metalness:1}),rubber:new Le({color:1381654,roughness:.92,map:pt.tread}),disc:new Le({color:5592922,roughness:.4,metalness:.9}),interior:new Le({color:1776413,roughness:.9}),plate:new Le({map:A_(),roughness:.5}),rimS:new Le({color:12567495,roughness:.25,metalness:.95}),rimD:new Le({color:2895409,roughness:.3,metalness:.9}),rimG:new Le({color:11045436,roughness:.3,metalness:.95}),roofUnit:new Le({color:14277339,roughness:.6})},kl)}function $_(){return{tail:new Le({color:5899525,roughness:.15,metalness:.1,emissive:16716296,emissiveIntensity:.4}),amber:new Le({color:8012544,roughness:.2,emissive:16747008,emissiveIntensity:0}),rev:new Le({color:12369084,roughness:.15,emissive:16777215,emissiveIntensity:0}),lens:new Le({color:14212578,roughness:.05,metalness:.4,emissive:16773848,emissiveIntensity:0}),headLens:new un({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.35,clearcoat:1,emissive:16773848,emissiveIntensity:0,depthWrite:!1}),tailLens:new un({color:16722464,roughness:.05,metalness:0,transparent:!0,opacity:.55,clearcoat:1,emissive:16716296,emissiveIntensity:0,depthWrite:!1}),heads:[],tails:[]}}function J_(i,e,t,n,s,r){let o=i.wr,a=i.ww,l=o*(i.kind==="bus"?.6:.64),c=[[l,-a/2],[o-.035,-a/2-.004],[o-.008,-a/2+.02],[o,-a/2+.05],[o,a/2-.05],[o-.008,a/2-.02],[o-.035,a/2+.004],[l,a/2]].map(T=>new Ee(T[0],T[1])),h=new ul(c,36);h.rotateZ(Math.PI/2);let u=i.kind==="bus"?10:e>1e5?6:8,d=new Bi;d.absarc(0,0,l+.004,0,Math.PI*2,!1);for(let T=0;T<u;T++){let w=T/u*Math.PI*2,R=new cs;R.absellipse(Math.cos(w)*l*.62,Math.sin(w)*l*.62,l*.15,l*.27,0,Math.PI*2,!1,w),d.holes.push(R)}let f=new cs;f.absarc(0,0,l*.22,0,Math.PI*2,!0),d.holes.push(f);let g=new Br(d,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2,curveSegments:28});g.rotateY(Math.PI/2);let y=new nn(l,l,a*.85,24,1,!0);y.rotateZ(Math.PI/2);let m=new nn(l*.8,l*.8,.025,24);m.rotateZ(Math.PI/2);let p=new nn(l*.24,l*.26,.05,16);p.rotateZ(Math.PI/2);let v=[],x=i.zc+i.wb/2,_=i.zc-i.wb/2;for(let[T,w,R]of[[i.trF/2,x,1],[-i.trF/2,x,1],[i.trR/2,_,0],[-i.trR/2,_,0]]){let P=new bt;P.position.set(T,o,w),t.add(P);let M=new bt;P.add(M);let S=Math.sign(T),N=i.kind==="bus"&&!R?[0,-a*1.05]:[0];for(let G of N)if(r(h,n.rubber,ve(S*G,0,0),M),G===0){let B=r(g,s,ve(S*(a/2-.03),0,0),M);S<0&&(B.rotation.y=Math.PI),r(p,n.chrome,ve(S*(a/2+.005),0,0),M,!1)}r(y,s,null,M,!1),r(m,n.disc,ve(-S*.03,0,0),P,!1),r(new Ie(.05,l*.5,l*.6),n.trim,ve(-S*.02,l*.3,R?-l*.4:l*.4),P,!1),v.push({steer:P,spin:M,front:R})}return v}function j_(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=[i.zc+i.wb/2,i.zc-i.wb/2],h=C=>C/l,u=C=>_s(i.top,h(C)),d=C=>_s(i.hw,h(C))*a/2,f=C=>{let W=i.sill+(Math.abs(h(C))>.9?(Math.abs(h(C))-.9)*1.2:0);for(let H of c){let Z=C-H;Math.abs(Z)<i.arch&&(W=Math.max(W,i.wr+Math.sqrt(i.arch*i.arch-Z*Z)*.98))}return W},g=C=>{let W=f(C),H=u(C),Z=d(C),me=.05,fe=Math.min(.11,Math.max(.02,(H-W)*.3)),Q=[[0,W],[Z*.5,W],[Z-me,W]];Q.push(...Kr(Z-me,W+me,me,-Math.PI/2,0,3).slice(1));let ge=H-fe,we=5;for(let ie=1;ie<=we;ie++){let ce=ie/we,de=Xe(W+me,ge,ce);Q.push([Z*(1-.022*Math.pow(1-ce,2)-.03*Math.pow(ce,3)),de])}let F=Z*.97-fe*.3;return Q.push(...Kr(F-fe,ge,fe,0,Math.PI/2,4).slice(1)),Q.push([(F-fe)*.55,H+.012],[0,H+.016]),Q};r(Yr(wf(o,110),g),s,null,e),i.bump==="black"&&s.userData.u.uBump.value.set(l-.17,-l+.17,.6,1);let y=i.gh,m=y.z0*l,p=y.z1*l,v=y.z2*l,x=y.z3*l,_=C=>{if(C>=p){let H=Et((m-C)/(m-p),0,1);return Xe(u(m),y.roof,Math.sin(H*Math.PI/2)*.35+H*.65)}if(C>=v)return y.roof+.012*Math.sin((C-v)/(p-v)*Math.PI);let W=Et((v-C)/(v-x),0,1);return Xe(y.roof,u(x),Math.pow(W,1.15))},T=(C,W=0)=>{let H=u(C)-.03,Z=_(C)+W,me=d(C)-y.inset+W,fe=me*y.tumble,Q=Math.min(.08,Math.max(.005,(Z-H)*.35)),ge=[[0,H],[me,H]];for(let we=1;we<=3;we++)ge.push([Xe(me,fe+Q*.4,we/3),Xe(H,Z-Q,we/3)]);return ge.push(...Kr(fe-Q*.6,Z-Q,Q,0,Math.PI/2,3).slice(1)),ge.push([0,Z+.004]),ge},w=[];for(let C=0;C<=60;C++)w.push(Xe(x,m,C/60));r(Yr(w,C=>T(C)),t.glass,null,e,!1);let R=[];for(let C=0;C<=30;C++)R.push(Xe(v-.02,p+.04,C/30));r(Yr(R,C=>{let W=T(C,.008);return W.slice(W.length-5)},!1),s,null,e);for(let C of[-1,1]){let W=(F,ie,ce)=>{let de=[];for(let _e=0;_e<=ce;_e++){let J=Xe(F,ie,_e/ce),ae=T(J,.006),D=ae[ae.length-4];de.push(ve(C*D[0],D[1],J))}return de},H=Xe(p,v,.42),Z=T(H,.004),me=_(H)-u(H),fe=new We(new Ie(.03,me,.09),t.trim);fe.position.set(C*(Z[1][0]+Z[Z.length-4][0])/2,(_(H)+u(H))/2,H),fe.rotation.z=-C*Math.atan2(Z[1][0]-Z[Z.length-4][0],me),e.add(fe);let Q=m-.12,ge=d(Q),we=r(new Ie(.13,.085,.16),s,ve(C*(ge+.06),u(Q)+.08,Q));we.rotation.y=C*.15,r(new Ie(.06,.03,.05),t.black,ve(C*(ge+.01),u(Q)+.05,Q+.02))}let P=(p+v)/2;r(new Ie(a*.75,.25,.4),t.interior,ve(0,u(m)-.05,m-.25),e,!1);for(let C of[-1,1])r(new Ie(.45,.55,.12),t.interior,ve(C*a*.2,u(P)+.1,P-.2),e,!1);let M=l,S=-l,N=d(M-.04),G=d(S+.04),B=u(M-.06),V=u(S+.06),U=[];if(i.lamps==="popup"){for(let C of[-1,1]){let W=l*.8,H=u(l*.88),Z=new bt;Z.position.set(C*N*.62,H,W),e.add(Z),r(new Ie(.42,.035,.32),s,ve(0,0,.16),Z),r(new Ie(.4,.15,.28),t.black,ve(0,-.08,.17),Z);let me=r(new Rt(.34,.11),n.lens,ve(0,-.075,.315),Z,!1);me.rotation.x=.7,U.push(Z)}r(new Ie(N*1.1,.04,.02),t.black,ve(0,.6,M-.03));for(let C of[-1,1])r(new Ie(.2,.06,.02),n.amber,ve(C*N*.72,.46,M-.03))}else{let C=B-(i.lamps==="slim"?.07:.1);for(let H of[-1,1])r(new Ie(N*.42,.09,.08),n.lens,ve(H*N*.6,C,M-.06),e,!1),r(new Ie(N*.12,.05,.06),n.amber,ve(H*N*.82,C-.09,M-.06),e,!1);let W=i.grille==="wide"?N*.7:i.grille==="smile"?N*.5:N*.45;r(new Ie(W,i.grille==="wide"?.12:.06,.05),t.black,ve(0,C-(i.grille==="wide"?.03:0),M-.04)),r(new Ie(N*1.3,.1,.05),t.black,ve(0,i.sill+.14,M-.07))}r(new Rt(.33,.165),t.plate,ve(0,i.sill+.2,M+.012),e,!1);let O=Math.min(V-.12,.8);if(i.tail==="vertical")for(let C of[-1,1])r(new Ie(.12,.38,.06),n.tail,ve(C*G*.88,V-.35,S+.02),e,!1);else{r(new Ie(G*1.9,.16,.05),t.trim,ve(0,O,S+.02),e,!1);for(let C of[-1,1])r(new Ie(G*.5,.13,.05),n.tail,ve(C*G*.68,O,S+.005),e,!1),r(new Ie(G*.14,.13,.05),n.amber,ve(C*G*.36,O,S+.005),e,!1),r(new Ie(G*.12,.13,.05),n.rev,ve(C*G*.22,O,S+.005),e,!1)}let Y=r(new Rt(.33,.165),t.plate,ve(0,i.sill+.22,S-.012),e,!1);Y.rotation.y=Math.PI;for(let C of i.wing==="gt"?[-1,1]:[1]){let W=r(new nn(.045,.045,.2,12),t.chrome,ve(C*G*.55,i.sill+.03,S+.04),e,!1);W.rotation.x=Math.PI/2}if(i.wing==="gt"){let C=V+.24,W=S+.22;r(new Ie(a*.86,.025,.26),s,ve(0,C,W));for(let H of[-1,1])r(new Ie(.03,.24,.1),t.black,ve(H*a*.3,C-.12,W)),r(new Ie(.02,.1,.3),s,ve(H*a*.43,C+.02,W))}else i.wing==="duck"?r(new Ie(a*.82,.04,.12),s,ve(0,V+.02,S+.1)):i.wing==="hatch"?r(new Ie(a*.7,.03,.22),t.black,ve(0,i.gh.roof+0,v-.12)):i.wing==="lip"&&r(new Ie(a*.78,.025,.08),s,ve(0,V+.015,S+.08));if(i.vents)for(let C of[-1,1])r(new Ie(.03,.06,.28),t.black,ve(C*(d(c[0]-.55)+.003),.66,c[0]-.55),e,!1);return{pods:U,headPos:[ve(-N*.62,B-.05,M+.1),ve(N*.62,B-.05,M+.1)],tailZ:S}}function Q_(i){let[e,t]=Ut(512,96);return t.fillStyle="#060606",t.fillRect(0,0,512,96),t.fillStyle="#ffa21a",t.font='900 64px "Hiragino Sans","Noto Sans JP",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,50),Ot(e,!1)}function ev(i,e,t,n,s,r){let o=i.L,a=i.W,l=o/2,c=i.H,h=[i.zc+i.wb/2,i.zc-i.wb/2],u=v=>{let x=i.sill;for(let _ of h){let T=v-_;Math.abs(T)<i.arch&&(x=Math.max(x,i.wr+Math.sqrt(i.arch**2-T*T)*.98))}return x},d=v=>{let x=Math.abs(v/l),_=u(v),T=c-(x>.985?(x-.985)*6:0),w=a/2-(x>.97?(x-.97)*3:0),R=.16,P=.06,M=[[0,_],[w-P,_]];M.push(...Kr(w-P,_+P,P,-Math.PI/2,0,2).slice(1));for(let S=1;S<=4;S++)M.push([w-.03*(S/4)**2,Xe(_+P,T-R,S/4)]);return M.push(...Kr(w-.03-R,T-R,R,0,Math.PI/2,4).slice(1)),M.push([0,T+.02]),M};r(Yr(wf(o,120),d),s,null,e);let f=1.32,g=2.42;for(let v of[-1,1]){r(new Ie(.03,g-f,o*.78),t.glass,ve(v*(a/2-.005),(f+g)/2,-.25),e,!1);for(let x=0;x<7;x++)r(new Ie(.035,g-f,.07),t.black,ve(v*(a/2),(f+g)/2,-.25-o*.39+x*o*.78/6),e,!1);r(new Ie(.12,.35,.18),t.black,ve(v*(a/2+.35),2,l+.25)),r(new Ie(.4,.03,.03),t.black,ve(v*(a/2+.17),2.25,l+.1))}r(new Ie(.03,2.2,1),t.glass,ve(a/2,1.45,l-1.1),e,!1),r(new Ie(.03,2.2,1),t.glass,ve(a/2,1.45,i.zc-.3),e,!1),r(new Ie(a*.94,1.75,.04),t.glass,ve(0,1.72,l+.005),e,!1),r(new Ie(a*.8,.7,.04),t.glass,ve(0,2,-l-.005),e,!1);let y=new qt({map:Q_(i.dest||"\u56DE\u9001")});r(new Rt(a*.75,.3),y,ve(0,c-.32,l+.03),e,!1);let m=r(new Rt(1.4,.26),y,ve(a/2+.02,2.62,l-2),e,!1);m.rotation.y=Math.PI/2;for(let v of[-1,1]){for(let x of[0,.22]){let _=r(new nn(.09,.09,.04,16),n.lens,ve(v*(a/2-.3-x),.68,l+.02),e,!1);_.rotation.x=Math.PI/2}r(new Ie(.15,.1,.03),n.amber,ve(v*(a/2-.12),.9,l+.02),e,!1),r(new Ie(.18,.5,.03),n.tail,ve(v*(a/2-.16),.95,-l-.02),e,!1),r(new Ie(.16,.14,.03),n.amber,ve(v*(a/2-.16),1.3,-l-.02),e,!1)}r(new Ie(a,.28,.06),t.black,ve(0,.5,l)),r(new Ie(a,.28,.06),t.black,ve(0,.5,-l)),r(new Rt(.33,.165),t.plate,ve(0,.75,l+.04),e,!1);let p=r(new Rt(.33,.165),t.plate,ve(0,.75,-l-.04),e,!1);p.rotation.y=Math.PI,r(new Ie(a*.7,.22,2.6),t.roofUnit,ve(0,c+.12,-.5));for(let v=0;v<7;v++)for(let x of[-1,1])r(new Ie(.8,.7,.1),t.interior,ve(x*.6,1.2,l-2.6-v*1.05),e,!1);return{pods:[],headPos:[ve(-a/2+.4,.7,l+.15),ve(a/2-.4,.7,l+.15)],tailZ:-l}}var xf={},Jl="";async function tv(i){let e=await fetch(i);if(!e.ok)throw new Error("HTTP "+e.status);let t=(await e.text()).trim(),n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);if(typeof DecompressionStream>"u")throw new Error("DecompressionStream unsupported");let r=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(r).arrayBuffer()}function nv(i){let e=new Fl,t=globalThis.createImageBitmap;return new Promise((n,s)=>{try{globalThis.createImageBitmap=void 0,e.parse(i,"",r=>n(r),r=>s(r))}catch(r){s(r)}finally{globalThis.createImageBitmap=t}})}async function iv(){let i=[...new Set(Zs.map(e=>e.look.model).filter(Boolean))];i.length&&await Promise.all(i.map(async e=>{try{let t=await Promise.race([nv(await tv(f_+e)),new Promise((n,s)=>setTimeout(()=>s(new Error("timeout")),45e3))]);xf[e]=t.scene}catch(t){Jl=e+": "+(t&&t.message||t),console.warn("model load failed",Jl)}}))}function sv(i,e,t,n,s,r,o,a,l){let c=i.clone(!0);c.scale.setScalar(100),c.position.z=-.075,c.updateMatrixWorld(!0);let h=r.tail,u=r.lens,d=[],f=[],g=[];c.traverse(x=>{if(!x.isMesh)return;x.castShadow=!0,x.receiveShadow=!0;let _=x.name,T=x.material&&x.material.name||"";if(T==="PAINT_TOP")x.material=o;else if(T==="PAINT_BOT")x.material=a;else if(T==="GLASS")x.material=s.glassT,x.castShadow=!1,x.renderOrder=3;else if(T==="PLASTIC")x.material=s.black;else if(T==="MIRROR")x.material=s.chrome;else if(T==="LENS")x.material=/Light_B|Bumper_B/.test(_)?r.tailLens:r.headLens,x.castShadow=!1;else if(T==="LAMP"){let w=x.material.clone();w.userData.rear=/Light_B|Bumper_B/.test(_),w.emissiveIntensity=0,(w.userData.rear?r.tails:r.heads).push(w),x.material=w}else T==="ENGINE"?x.visible=!1:T==="DASH"&&(x.material=x.material.clone(),x.material.emissiveIntensity=.12);/Ani_Wheel_(FR|BR|BL)\d|Ani_Disc_Scale_FL/.test(_)&&f.push(x),/SK_Light_F/.test(_)&&g.push(x)}),t.add(c),c.updateMatrixWorld(!0);let y=[];if(g.length){t.updateMatrixWorld(!0);let x=new ot().copy(t.matrixWorld).invert(),_=new Nn,T=new k,w=new k,R=new ut;for(let S of g)if(S.geometry.computeBoundingBox(),_.union(S.geometry.boundingBox.clone().applyMatrix4(new ot().multiplyMatrices(x,S.matrixWorld))),S.material&&(r.heads.includes(S.material)||S.material===r.headLens)){let N=S.geometry.attributes.normal;if(!N)continue;R.getNormalMatrix(new ot().multiplyMatrices(x,S.matrixWorld));for(let G=0;G<N.count;G+=3)w.fromBufferAttribute(N,G).applyMatrix3(R).normalize(),w.z>0&&T.add(w)}let P=T.lengthSq()>0?Math.atan2(-T.y,T.z):.7;P=Cl.clamp(P,.3,1.4);let M=new bt;M.position.set(0,_.max.y,_.min.z),t.add(M),M.updateMatrixWorld(!0);for(let S of g)M.attach(S);M.userData.open=P,y.push(M)}for(let x of f){let _=/FR|FL/.test(x.name),T=new k;x.getWorldPosition(T),t.worldToLocal(T);let w=new bt;w.position.copy(T),n.add(w);let R=new bt;w.add(R);let P=new k;x.getWorldScale(P),x.removeFromParent(),x.position.set(0,0,0),x.scale.copy(P),R.add(x),d.push({steer:w,spin:R,front:_})}let m=.62,p=e.L/2-.1,v=e.W/2*.62;return{pods:y,wheels:d,headPos:[ve(-v,m,p),ve(v,m,p)],tailZ:-e.L/2}}function Ef(i,e=0,t={}){let n=Wi(i),s=n.look,r=new bt,o=new bt;r.add(o);let a=Z_(),l=$_(),c=Hp();gf(c,s,e);let h=(p,v,x,_=o,T=!0)=>{let w=new We(p,v);return x&&w.position.copy(x),w.castShadow=T&&!t.noShadow,w.receiveShadow=!0,_.add(w),w},u,d,f=null;if(s.model&&xf[s.model]){f=Hp(),gf(f,s,e),f.userData.bottom=!0;let p=s.paints[(e%s.paints.length+s.paints.length)%s.paints.length];c.userData.u.uSplit.value=-9,f.userData.u.uSplit.value=99,f.userData.u.uBot.value.set(p.bot),u=sv(xf[s.model],s,o,r,a,l,c,f,h),d=u.wheels,t.noShadow&&r.traverse(v=>{v.isMesh&&(v.castShadow=!1)})}else{u=s.kind==="bus"?ev(s,o,a,l,c,h):j_(s,o,a,l,c,h);let p=s.kind==="bus"?a.rimS:n.price>=1e6?a.rimD:n.id==="sil"?a.rimG:a.rimS;d=J_(s,n.price,r,a,p,h)}let g=[];if(!t.noLights)for(let p of u.headPos){let v=new Vs(16773596,0,140,.42,.55,1.2);v.position.copy(p),v.target.position.set(p.x*1.5,-.6,p.z+32),r.add(v,v.target),g.push(v)}let y=null;t.noLights||(y=new zr(16718344,0,8,2),y.position.set(0,.45,u.tailZ-.9),r.add(y));let m=new We(new Rt(s.W+.7,s.L+.6),ke.mats.blob);return m.rotation.x=-Math.PI/2,m.position.y=.02,r.add(m),{id:n.id,C:n,root:r,body:o,M:Object.assign({paint:c,paint2:f},l),wheels:d,pods:u.pods,headL:g,tailGlow:y,blob:m,popAngle:0,lightsOn:!1,lightsAuto:!0}}function e0(i,e,t){i.M.lens.emissiveIntensity=e*2.5,i.M.headLens.emissiveIntensity=e*2.2,i.M.tail.emissiveIntensity=t,i.M.tailLens.emissiveIntensity=t*.9;for(let n of i.M.heads)n.emissiveIntensity=e*2.4;for(let n of i.M.tails)n.emissiveIntensity=t*1.3}function t0(i){i.root.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of["paint","paint2","tail","amber","rev","lens","headLens","tailLens"])i.M[e]&&i.M[e].dispose();for(let e of[...i.M.heads||[],...i.M.tails||[]])e.dispose();i.root.removeFromParent()}function Tf(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new kt(n,3)),i}function Ys(i,e,t,n,s,r,o){let a=new Ie(i,e,t);return a.translate(n,s,r),a.deleteAttribute("uv"),Tf(a,o)}function rv(i,e,t,n,s){let r=new nn(i,i,e,14);return r.rotateZ(Math.PI/2),r.translate(t,n,s),r.deleteAttribute("uv"),Tf(r,[.04,.04,.04])}function ov(i){let e=i.L,t=i.W,n=e/2,s=i.gh,r=y=>{let m=.3;for(let p of i.axles){let v=y-p,x=i.wr+.06;Math.abs(v)<x&&(m=Math.max(m,i.wr+Math.sqrt(x*x-v*v)))}return m},o=y=>{let m=r(y),p=_s(i.top,y/n),v=_s(i.hw,y/n)*t/2,x=.09;return[[0,m],[v-.05,m],[v,m+.06],[v,p-x],...Kr(v-x,p-x,x,0,Math.PI/2,3).slice(1),[0,p+.015]]},a=Tf(Yr(wf(e,48),o),[1,1,1]),l=y=>{let m=y/n;return m>s[1]?Xe(s[4],_s(i.top,s[0]),(m-s[1])/(s[0]-s[1])):m>s[2]?s[4]:Xe(s[4],_s(i.top,s[3]),(s[2]-m)/(s[2]-s[3]))},c=y=>{let m=_s(i.top,y/n)-.02,p=Math.max(m+.01,l(y)),v=_s(i.hw,y/n)*t/2-.06,x=v*.8;return[[0,m],[v,m],[x,p-.05],[x-.06,p],[0,p+.01]]},h=[];for(let y=0;y<=24;y++)h.push(Xe(s[3]*n,s[0]*n,y/24));let u=Yr(h,c),d=u.attributes.position,f=d.count,g=new Float32Array(f*3);for(let y=0;y<f;y++){let m=Math.abs(d.getX(y))<t*.33&&d.getY(y)>s[4]-.03;g.set(m?[1,1,1]:[.04,.05,.06],y*3)}return u.setAttribute("color",new kt(g,3)),[a,u]}var Ms=(()=>{let i=[.05,.05,.05],e=[.04,.05,.06],t={sedan:{L:4.7,Wd:1.76,mass:1450,r:.32,lights:{y:.86,w:.4},look:{L:4.7,W:1.76,wr:.32,axles:[1.38,-1.42],top:[[-1,.66],[-.95,.95],[-.6,.97],[.3,.92],[.9,.78],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.08,-.4,-.62,1.45]}},kei:{L:3.4,Wd:1.48,mass:900,r:.28,lights:{y:.95,w:.25},look:{L:3.4,W:1.48,wr:.28,axles:[1.2,-1.2],top:[[-1,.7],[-.97,1],[.55,1],[.9,.85],[1,.68]],hw:[[-1,.95],[-.95,1],[1,.92]],gh:[.6,.38,-.9,-.97,1.72]}},van:{L:4.8,Wd:1.82,mass:1800,r:.33,lights:{y:1,w:.35},look:{L:4.8,W:1.82,wr:.33,axles:[1.45,-1.45],top:[[-1,.75],[-.97,1.05],[.5,1.05],[.85,.92],[1,.72]],hw:[[-1,.95],[-.95,1],[1,.93]],gh:[.55,.3,-.92,-.97,1.88]}},taxi:{L:4.6,Wd:1.7,mass:1400,r:.31,lights:{y:.84,w:.36},look:{L:4.6,W:1.7,wr:.31,axles:[1.35,-1.35],top:[[-1,.66],[-.95,.92],[-.6,.94],[.3,.9],[.9,.76],[1,.62]],hw:[[-1,.9],[-.9,1],[.9,1],[1,.9]],gh:[.3,.1,-.38,-.6,1.42]}},truck:{L:8.6,Wd:2.45,mass:9e3,r:.5,lights:{y:.9,w:.3}}};for(let n in t){let s=t[n],r;n==="truck"?r=[Ys(s.Wd,1.6,2.1,0,1.55,s.L/2-1.05,[1,1,1]),Ys(s.Wd*.98,.7,.1,0,1.95,s.L/2-.02,e),Ys(s.Wd+.05,2.6,6.2,0,2.3,-1.1,[.92,.92,.9]),Ys(s.Wd*.95,.35,s.L,0,.8,0,i)]:(r=ov(s.look),r.push(Ys(s.Wd*.98,.14,.1,0,.45,s.L/2-.04,i),Ys(s.Wd*.98,.14,.1,0,.45,-s.L/2+.04,i)),n==="taxi"&&r.push(Ys(.5,.18,.18,0,1.53,-.15,[1,.85,.5])));let o=s.look?s.look.axles:[3.1,-1.6,-2.9];for(let l of o)for(let c of[-1,1])r.push(rv(s.r,.24,c*(s.Wd/2-.16),s.r,l));s.geo=Bl(r.map(l=>l.index?l.toNonIndexed():l)),s.geo.computeBoundingSphere();let a=[];for(let l of[-1,1]){let c=new Ie(s.lights.w,.14,.04);c.translate(l*(s.Wd/2-s.lights.w/2-.08),s.lights.y,-s.L/2-.01),a.push(c)}s.tailGeo=Bl(a)}return t})(),St=Zs[0].spec;function cf(i){let e=St.torque;if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let n=(i-e[t-1][0])/(e[t][0]-e[t-1][0]);return Xe(e[t-1][1],e[t][1],n)}return e[e.length-1][1]}var kp=i=>Math.sin(1.5*Math.atan(13*i-.25*(13*i-Math.atan(13*i)))),av=19.5;function lv(){return{x:0,z:0,y:0,psi:0,vx:0,vz:0,r:0,wr:0,wf:0,gear:2,rpm:800,delta:0,thr:0,brk:0,hb:0,shiftT:0,ax:0,ay:0,u:0,v:0,ti:0,s:0,d:0,grade:0,slipR:0,slipF:0,beta:0,wallHit:0,limiter:0,clutchSlip:0,lastShift:0,revT:0,skid:0,dist:0,t:0}}var A=lv();function cv(i){St=Wi(i).spec,A.rpm=St.idle,A.gear>=St.gears.length&&(A.gear=St.gears.length-1)}function Ss(i,e=0,t={}){let n=q.at(i,e),s=q.idxOf(i);A.x=n.x,A.z=n.z,A.y=n.y-q.surfDrop(s,e),A.psi=Math.atan2(q.T[s*3],q.T[s*3+2]),A.vx=A.vz=A.r=A.wr=A.wf=0,A.gear=2,A.rpm=St.idle,A.ti=s,A.s=i,A.d=e,A.delta=0,t.speed&&(A.vx=Math.sin(A.psi)*t.speed,A.vz=Math.cos(A.psi)*t.speed,A.wr=A.wf=t.speed/St.rw)}function yf(i){let e=St.gears.length-1,t=A.gear+i;t===1&&(t+=i),!(t<0||t>e)&&(t===0&&A.u>2||(A.gear=t,A.shiftT=St.m>5e3?.35:.14,A.lastShift=A.t,vn.shift&&vn.shift()))}function hv(i,e,t,n=0){let s=Xe(q.W[i],q.W[e],t),r=Xe(q.PADC[i],q.PADC[e],t),o=-s/2-r,a=s/2,l=t<.5?i:e,c=q.SEP0[l],h=q.SEP1[l];if(h>0){let u=-s/2;n>u-(c+h)/2?o=Math.max(o,u-c):a=Math.min(a,u-h)}return[o,a]}function n0(i,e){let t=St;A.t+=i;let n=Math.sin(A.psi),s=Math.cos(A.psi),r=n,o=s,a=s,l=-n,c=A.vx*r+A.vz*o,h=A.vx*a+A.vz*l,u=Math.hypot(c,h),d=e.thr,f=e.brk;if(Be.trans==="at")if(A.gear===0){let Ve=f;f=d,d=Ve,e.thr>.1&&c>-.5&&(A.gear=2,A.shiftT=.1)}else f>.2&&Math.abs(c)<.8&&e.thr<.05?(A.revT+=i,A.revT>.35&&(A.gear=0,A.revT=0)):A.revT=0;A.thr=Xe(A.thr,d,1-Math.exp(-i*18)),A.brk=Xe(A.brk,f,1-Math.exp(-i*22)),A.hb=e.hb;let g=t.m>5e3,y=(g?.6:.62)/(1+c*c/(g?300:520)),m=e.steer*y;A.beta=u>2?Math.atan2(h,Math.abs(c)):0,Be.assist&&u>6&&c>0&&(m+=Et(A.beta*.9,-.5,.5)*(1-Math.abs(e.steer)*.35)),m=Et(m,-.62,.62);let p=(e.analog?9:3.2+(Math.sign(m)!==Math.sign(A.delta)?3:0))*(g?.6:1);A.delta+=Et(m-A.delta,-p*i,p*i);let v=A.delta,x=9.81,_=t.a+t.b,T=Et(t.m*A.ax*t.h/_,-.3*t.m*x,.3*t.m*x),w=Math.max(.12*t.m*x,t.m*x*t.b/_-T),R=Math.max(.12*t.m*x,t.m*x*t.a/_+T);A.shiftT>0&&(A.shiftT-=i);let P=t.gears[A.gear]*t.fd,M=t.drive[0],S=t.drive[1],N=M*A.wf+S*A.wr,G=Math.abs(N*P)*60/(2*Math.PI),B=cf(t.idle),V=0,U=!1;if(A.clutchSlip=0,A.gear===1||A.shiftT>0){let Ve=A.thr>.05?t.idle+A.thr*(t.redline-t.idle)*.9:t.idle;A.rpm=Xe(A.rpm,Math.min(Ve,t.redline+100),1-Math.exp(-i*(A.thr>.05?7:4)))}else{let Ve=t.idle*1.7+A.thr*t.redline*.3;if(G<Ve&&(Math.abs(A.gear-2)<=1||A.gear===0)&&A.thr>.05){let Ze=Math.max(G,t.idle*1.8+A.thr*t.redline*.42);A.rpm=Xe(A.rpm,Ze,1-Math.exp(-i*10)),V=cf(A.rpm)*A.thr*P*t.eta*.95,A.clutchSlip=1}else if(G<t.idle)A.rpm=Xe(A.rpm,t.idle+A.thr*400,1-Math.exp(-i*8)),V=(A.brk>.1?0:(.12+A.thr*.3)*B)*P*t.eta;else{A.rpm=G,U=!0;let Ze=A.thr*cf(A.rpm)-(1-A.thr)*B*(.1+A.rpm/t.redline*.35);A.rpm>t.redline&&(Ze=-B*.25,A.limiter=.08),A.limiter>0&&(A.limiter-=i,Ze=Math.min(Ze,-B*.1)),V=Ze*P*t.eta}}let O=U?t.Ie*P*P:0,Y=(Ve,Pe,Ze,$e,rt,j,ze)=>{let pe=Math.max(Math.abs(j),3.5),be=-ze/pe,He=t.mu*rt*av,Ne=(Ve+i/Pe*(Ze+He*t.rw*j/pe))/(1+i/Pe*He*t.rw*t.rw/pe),tt=i/Pe*$e;Math.abs(Ne)<=tt?Ne=0:Ne-=Math.sign(Ne)*tt;let gt=(Ne*t.rw-j)/pe,Tt=Math.hypot(gt,be),ft=t.mu*rt*kp(Tt);if(He*Math.abs(gt)>ft*1.04&&$e<1){let mn=Tt>1e-5?ft*gt/Tt:0;Ne=Ve+i/Pe*(Ze-mn*t.rw),Math.abs(Ne)<=tt?Ne=0:Ne-=Math.sign(Ne)*tt,gt=(Ne*t.rw-j)/pe,Tt=Math.hypot(gt,be),ft=t.mu*rt*kp(Tt)}return[Ne,Tt>1e-5?ft*gt/Tt:0,Tt>1e-5?ft*be/Tt:0,Tt]},C=A.brk*t.brake*(1-t.brakeBias)*t.rw+A.hb*t.hbTorque,W=Y(A.wr,t.Iwr+O*S,V*S,C,R,c,h-t.b*A.r);A.wr=W[0];let H=W[1],Z=W[2],me=Math.cos(v),fe=Math.sin(v),Q=h+t.a*A.r,ge=c*me+Q*fe,we=-c*fe+Q*me,F=A.brk*t.brake*t.brakeBias*t.rw,ie=Y(A.wf,t.Iwf+O*M,V*M,F,w,ge,we);A.wf=ie[0];let ce=ie[1]*me-ie[2]*fe,de=ie[1]*fe+ie[2]*me,_e=.5*1.2*t.CdA*u,J=H+ce-_e*c-t.roll*t.m*x*Math.sign(c)*Math.min(1,Math.abs(c)),ae=Z+de-_e*h;J-=t.m*x*A.grade;let D=t.a*de-t.b*Z,X=J/t.m,K=ae/t.m;A.vx+=(r*X+a*K)*i,A.vz+=(o*X+l*K)*i,A.r+=D/t.Iz*i,u<.6&&A.thr<.05&&(A.brk>.1||A.hb>.5)&&(A.vx*=.8,A.vz*=.8,A.r*=.8),A.psi+=A.r*i,A.x+=A.vx*i,A.z+=A.vz*i,A.ax=Xe(A.ax,X,1-Math.exp(-i*8)),A.ay=Xe(A.ay,K,1-Math.exp(-i*8)),A.u=c,A.v=h,A.slipR=W[3],A.slipF=ie[3],A.skid=Math.max(Et((W[3]-.14)*3,0,1),Et((ie[3]-.16)*3,0,1))*Et(u/6,0,1),A.dist+=u*i;let le=q.project(A.x,A.z,A.ti);A.ti=le.i,A.s=le.s,A.d=le.d,A.y=le.y-Xe(q.surfDrop(le.i,le.d),q.surfDrop((le.i+1)%q.n,le.d),le.f),A.inLot=!!(q.LOT&&Kn(q.LOT.poly2,A.x,A.z)),A.inLot&&(A.y=q.LOT.y);let I=le.i,$=(I+1)%q.n,[te,E]=hv(I,$,le.f,A.d),b=q.R[I*3],z=q.R[I*3+2],ne=q.T[I*3+1],ee=Math.hypot(q.T[I*3],q.T[I*3+2]);A.grade=ne/ee*(r*q.T[I*3]+o*q.T[I*3+2])/ee;let oe=Math.sin(A.psi),Te=Math.cos(A.psi),xe=t.halfL,ye=t.halfW,Fe=-1e9,Me=1e9,Ce=null,Ke=null;for(let[Ve,Pe]of[[xe,ye],[xe,-ye],[-xe,ye],[-xe,-ye],[0,ye],[0,-ye]]){let Ze=oe*Ve+Te*Pe,$e=Te*Ve-oe*Pe;if(q.LOT&&Kn(q.LOT.poly2,A.x+Ze,A.z+$e))continue;let rt=A.d+Ze*b+$e*z;rt>Fe&&(Fe=rt,Ce=[Ve,Pe]),rt<Me&&(Me=rt,Ke=[Ve,Pe])}if(A.wallHit=0,A.inLot){uv(t,b,z,te,E),Gp(t);return}for(let[Ve,Pe,Ze]of[[Fe-(E-.05),1,Ce],[te+.05-Me,-1,Ke]]){if(Ve<=0)continue;A.x-=b*Ve*Pe,A.z-=z*Ve*Pe;let $e=(A.vx*b+A.vz*z)*Pe;if($e>0){let j=1.22*$e*t.m;A.vx-=b*Pe*$e*(1+.22),A.vz-=z*Pe*$e*(1+.22);let ze=-z,pe=b,be=A.vx*ze+A.vz*pe,He=Math.min(Math.abs(be),$e*.5)*Math.sign(be);A.vx-=ze*He,A.vz-=pe*He;let Ne=-b*Pe*j,tt=-z*Pe*j,gt=Ne*r+tt*o,Tt=Ne*a+tt*l;A.r+=(Ze[0]*Tt-Ze[1]*gt)/t.Iz*.6,A.wallHit=$e}}Gp(t)}function uv(i,e,t,n,s){let r=q.LOT.poly2,o=Math.sin(A.psi),a=Math.cos(A.psi);for(let[l,c]of[[i.halfL,i.halfW],[i.halfL,-i.halfW],[-i.halfL,i.halfW],[-i.halfL,-i.halfW]]){let h=o*l+a*c,u=a*l-o*c,d=A.x+h,f=A.z+u;if(Kn(r,d,f))continue;let g=A.d+h*e+u*t;if(g>n&&g<s)continue;let y=1e9,m=0,p=0;for(let T=0,w=r.length-1;T<r.length;w=T++){let[R,P]=r[w],[M,S]=r[T],N=M-R,G=S-P,B=N*N+G*G||1,V=Et(((d-R)*N+(f-P)*G)/B,0,1),U=R+N*V,O=P+G*V,Y=Math.hypot(d-U,f-O);Y<y&&(y=Y,m=U,p=O)}if(y>3)continue;let v=(m-d)/(y||1),x=(p-f)/(y||1);A.x+=v*(y+.02),A.z+=x*(y+.02);let _=-(A.vx*v+A.vz*x);_>0&&(A.vx+=v*_*1.25,A.vz+=x*_*1.25,A.wallHit=Math.max(A.wallHit,_))}}var vs={C:16,grid:new Map};function Ks(i,e,t,n=!1,s=null){let r=Math.floor(i/vs.C)+","+Math.floor(e/vs.C);vs.grid.has(r)||vs.grid.set(r,[]),vs.grid.get(r).push({x:i,z:e,r:t,park:n,y:s})}function Yo(i,e,t,n,s=!1){let r=n/2,o=Math.max(1,Math.round((t-n)/r)+1),a=Math.sin(e),l=Math.cos(e);for(let c=0;c<o;c++){let h=o===1?0:-(t/2-r)+(t-n)*c/(o-1);Ks(i.x+a*h,i.z+l*h,r,s,i.y)}}function Gp(i){let e=Math.floor(A.x/vs.C),t=Math.floor(A.z/vs.C),n=Math.sin(A.psi),s=Math.cos(A.psi),r=Math.cos(A.psi),o=-Math.sin(A.psi),a=i.halfL,l=i.halfW;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=vs.grid.get(e+c+","+(t+h));if(u)for(let d of u){if(d.park&&!Be.traffic||d.y!=null&&Math.abs(d.y-A.y)>3)continue;let f=d.x-A.x,g=d.z-A.z;if(f*f+g*g>64)continue;let y=f*n+g*s,m=f*r+g*o,p=Et(y,-a,a),v=Et(m,-l,l),x=p-y,_=v-m,T=Math.hypot(x,_),w;if(T<1e-4){let G=a-Math.abs(y),B=l-Math.abs(m);G<B?(x=Math.sign(y)*-1,_=0,w=G+d.r):(x=0,_=Math.sign(m)*-1,w=B+d.r),T=1}else w=d.r-T;if(w<=0)continue;let R=x/T,P=_/T,M=R*n+P*r,S=R*s+P*o;A.x+=M*w,A.z+=S*w;let N=-(A.vx*M+A.vz*S);if(N>0){A.vx+=M*N*(1+.25),A.vz+=S*N*(1+.25);let B=-S,V=M,U=A.vx*B+A.vz*V,O=Math.min(Math.abs(U),N*.4)*Math.sign(U);A.vx-=B*O,A.vz-=V*O;let Y=(1+.25)*N*i.m,C=R*Y,W=P*Y;A.r+=(p*W-v*C)/i.Iz*.6,A.wallHit=Math.max(A.wallHit,N)}}}}function i0(){if(Be.trans!=="at"||A.shiftT>0||A.gear<2||A.t-A.lastShift<.45)return;let i=St.redline,e=St.gears.length-1,t=A.thr>.85?i*.955:Xe(i*.38,i*.9,A.thr);if(A.rpm>t&&A.gear<e&&A.slipR<.3)yf(1);else if(A.gear>2&&A.rpm<(A.brk>.2?i*.42:i*.29)){let n=St.gears[A.gear-1]*St.fd,s=St.drive,r=s[0]*A.wf+s[1]*A.wr;Math.abs(r*n)*60/(2*Math.PI)<i*.88&&yf(-1)}}var Yn={cars:[],group:new bt,tailMat:null},Jr=[15921904,15921904,1710620,10133155,2965340,7019291,14210248,3885626,12896203];function fv(i){Jt.add(Yn.group),Yn.tailMat=new Le({color:4195332,emissive:16717064,emissiveIntensity:1.5});let e=["sedan","sedan","sedan","kei","kei","van","truck","truck","taxi","taxi"];for(let t=0;t<i;t++){let n=e[t%e.length],s=Ms[n],r=Jr[Math.floor(st()*Jr.length)];n==="taxi"&&(r=[1118481,14926107,3107644,15921904][t%4]),n==="truck"&&(r=[15921904,3104680,4033098][t%3]);let o=new Le({color:r,vertexColors:!0,roughness:.38,metalness:.25,envMapIntensity:1}),a=new We(s.geo,o);a.castShadow=!0,a.receiveShadow=!0;let l=new We(s.tailGeo,Yn.tailMat);a.add(l);let c=new We(new Rt(s.Wd+.6,s.L+.8),ke.mats.blob);c.rotation.x=-Math.PI/2,c.position.y=.03,a.add(c),Yn.group.add(a),Yn.cars.push({mesh:a,T:s,kind:n,s:0,lane:0,d:0,v:20,v0:22,cool:De(4,12),pushV:0,pushD:0,yawOff:0,active:!0})}Qo()}function s0(i){return q.LN[q.idxOf(i)]}function r0(i,e){let t=q.ZN[q.idxOf(i)],n=t===2?26:t===0?17.5:20.5,s=e.kind==="truck"?.85:1;return n*s*(.85+e.seed*.35)+(e.lane===0?-2:e.lane*1.5)}function o0(i,e){i.s=(e%q.L+q.L)%q.L;let t=s0(i.s);i.lane=Math.floor(st()*t),i.kind==="truck"&&(i.lane=0),i.d=q.laneCenter(q.idxOf(i.s),i.lane),i.seed=st(),i.v=r0(i.s,i)*.95,i.pushV=0,i.pushD=0,i.yawOff=0}function Qo(){let i=Be.traffic,e=Math.min(Yn.cars.length,Es[Be.quality].traffic);Yn.group.visible=i;for(let t of ke.parked||[])t.visible=i;Yn.cars.forEach((t,n)=>{t.active=i&&n<e,t.mesh.visible=t.active;let s=60+n/e*1600-260+De(-15,15);Math.abs(s)<45&&(s+=110),o0(t,A.s+s),t.x=t.z=1e9})}var Xr=i=>(i=i%q.L,i>q.L/2&&(i-=q.L),i<-q.L/2&&(i+=q.L),i),dv=ve();function a0(i){if(!Be.traffic)return;let e=Yn.cars.filter(t=>t.active);for(let t of e){let n=Xr(t.s-A.s);if(n<-420||n>1500){let s=0,r;do r=A.s+(st()<.8?De(500,1400):De(-400,-260)),s++;while(s<6&&e.some(o=>o!==t&&Math.abs(Xr(o.s-r))<25));o0(t,r)}}for(let t of e){let n=s0(t.s);t.lane>=n&&(t.lane=n-1);let s=1e9,r=0;for(let p of e){if(p===t)continue;let v=Xr(p.s-t.s);v>0&&v<s&&Math.abs(p.d-t.d)<2.6&&(s=v,r=p.v)}let o=Xr(A.s-t.s),a=Math.hypot(A.vx,A.vz);o>0&&o<s&&Math.abs(A.d-t.d)<2.4&&(s=o,r=a),s-=t.T.L/2+2.5;let l=r0(t.s,t),c=4+t.v*1.3+t.v*(t.v-r)/6,h=1.4*(1-Math.pow(t.v/l,4)-Math.pow(Math.max(0,c)/Math.max(1,s),2));if(h=Et(h,-7,1.8),t.v=Math.max(0,t.v+h*i+t.pushV*i),t.pushV*=Math.exp(-i*3),t.braking=h<-1.2,t.cool-=i,t.cool<0&&t.kind!=="truck"){t.cool=De(6,16);let p=t.lane+(s<40?st()<.5?1:-1:st()<.3?-1:0);if(p!==t.lane&&p>=0&&p<n){let v=q.laneCenter(q.idxOf(t.s),p);!e.some(_=>_!==t&&Math.abs(_.d-v)<2.4&&Math.abs(Xr(_.s-t.s))<22)&&!(Math.abs(A.d-v)<2.4&&Math.abs(Xr(A.s-t.s))<25)&&(t.lane=p)}}t.s=(t.s+t.v*i)%q.L;let u=q.idxOf(t.s),d=q.laneCenter(u,t.lane),f=t.d;t.d+=Et(d-t.d,-1.6*i,1.6*i)+t.pushD*i,t.pushD*=Math.exp(-i*4);let g=q.W[u];t.d=Et(t.d,-g/2+t.T.Wd/2+.3,g/2-t.T.Wd/2-.3),t.yawOff=Xe(t.yawOff,-Math.atan2((t.d-f)/Math.max(i,.001),Math.max(t.v,3)),.2);let y=q.at(t.s,t.d,dv),m=Math.atan2(q.T[u*3],q.T[u*3+2]);t.mesh.position.copy(y),t.mesh.rotation.set(-Math.atan(q.T[u*3+1]/Math.hypot(q.T[u*3],q.T[u*3+2])),m+t.yawOff,0,"YXZ"),t.x=y.x,t.z=y.z,t.yaw=m}Yn.tailMat.emissiveIntensity=vi.night*2.2+.4,pv()}function pv(){let i=Math.sin(A.psi),e=Math.cos(A.psi),t=St.halfW,n=Math.max(3,Math.round(St.halfL*2/(t*1.6))),s=[];for(let r=0;r<n;r++)s.push([-St.halfL+t+(St.halfL*2-2*t)*r/(n-1),t]);for(let r of Yn.cars){if(!r.active)continue;let o=r.x-A.x,a=r.z-A.z;if(o*o+a*a>225)continue;let l=r.yaw,c=Math.sin(l),h=Math.cos(l),u=r.T.Wd/2,d=Math.max(2,Math.round(r.T.L/(r.T.Wd*.9)));for(let[f,g]of s){let y=A.x+i*f,m=A.z+e*f;for(let p=0;p<d;p++){let v=-r.T.L/2+u+(r.T.L-2*u)*(p/(d-1)),x=r.x+c*v,_=r.z+h*v,T=y-x,w=m-_,R=Math.hypot(T,w),P=g+u;if(R>=P||R<1e-4)continue;T/=R,w/=R;let M=P-R,S=St.m,N=r.T.mass,G=N/(S+N);A.x+=T*M*G,A.z+=w*M*G,r.pushD+=-(T*q.R[q.idxOf(r.s)*3]+w*q.R[q.idxOf(r.s)*3+2])*M*(1-G)*30;let B=c*r.v,V=h*r.v,U=(A.vx-B)*T+(A.vz-V)*w;if(U<0){let Y=-1.25*U/(1/S+1/N);A.vx+=Y/S*T,A.vz+=Y/S*w,r.v=Math.max(0,r.v-Y/N*(T*c+w*h)),r.pushD+=-Y/N*(T*q.R[q.idxOf(r.s)*3]+w*q.R[q.idxOf(r.s)*3+2])*2;let C=-T*g,W=-w*g,H=f+(C*i+W*e),Z=C*e-W*i,me=Y*(T*i+w*e),fe=Y*(T*e-w*i);A.r+=(H*fe-Z*me)/St.Iz*.5,Ue.onCrash(Math.abs(U))}}}}}var ii=!0,Se={on:ii,status:ii?"loading":"off",user:null,uid:null,name:"",chips:null,cars:["ae"],joined:!1,casino:null,drive:null,room:null,peers:new Map,offset:0,sendT:0,listeners:[],err:""},In=()=>{for(let i of Se.listeners)try{i()}catch(e){console.error(e)}},$o=i=>!ii||Wi(i).price===0||Se.cars.includes(i);async function mv(){if(ii)try{let i="https://www.gstatic.com/firebasejs/12.19.0/",e=l=>new URL("./"+l+new URL(import.meta.url).search,import.meta.url).href,[{initializeApp:t},n,s,r,o]=await Promise.all([import(i+"firebase-app.js"),import(i+"firebase-auth.js"),import(e("firebase-config.js")),import(e("net.js")),import(e("server-config.js"))]);Se.DRIVE_URL=o.SERVER_URL.replace(/\/ws$/,"/drive");let a=n.getAuth(t(s.firebaseConfig));Se.login=async()=>{let l=new n.GoogleAuthProvider;l.setCustomParameters({prompt:"select_account"});try{await n.signInWithPopup(a,l)}catch(c){if(c&&(c.code==="auth/popup-blocked"||c.code==="auth/operation-not-supported-in-this-environment"))await n.signInWithRedirect(a,l);else throw c}},Se.logout=()=>(jl(),n.signOut(a)),n.onAuthStateChanged(a,l=>{if(Se.user=l,Se.casino&&(Se.casino.close(),Se.casino=null),!l){Se.status="signedout",Se.uid=null,Se.chips=null,Se.cars=["ae"],jl(),In();return}Se.status="connecting",In(),Se.getToken=()=>l.getIdToken(),Se.casino=r.connect({getToken:Se.getToken,onReady:(c,h)=>{Se.uid=h,Vp(c.players&&c.players[h]),Se.status="online",In()},onBatch:c=>{let h=!1;for(let u of c)u.type==="player"&&u.uid===Se.uid&&(Vp(u.p),h=!0);h&&In()},onStatus:(c,h)=>{!c&&Se.status==="online"&&(Se.status="connecting",In()),h&&(Se.err=h,In())}})})}catch(i){console.error(i),Se.status="error",Se.err="\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3081\u306A\u304B\u3063\u305F",In()}}function Vp(i){Se.joined=!!i,i&&(Se.chips=i.chips,Se.name=i.name||"",Se.cars=["ae",...Array.isArray(i.cars)?i.cars:[]])}async function gv(i){let e=await Se.casino.call("carBuy",{car:i});Se.cars=["ae",...e.cars],Se.chips=e.chips,In()}function Af(i){if(!ii||!Se.getToken)return;jl(),Se.room=i,Se.leaving=!1;let e;try{e=new WebSocket(Se.DRIVE_URL+"?room="+encodeURIComponent(i))}catch{Se.err="\u90E8\u5C4B\u306B\u3064\u306A\u304C\u3089\u306A\u304B\u3063\u305F",In();return}Se.drive=e,Se.roomState="connecting",In(),e.onopen=async()=>{try{let t=await Se.getToken();e.send(JSON.stringify({type:"auth",token:t,name:Se.name||"\u30C9\u30E9\u30A4\u30D0\u30FC",car:Kp.car,paint:Kp.paint}))}catch{e.close()}},e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.now&&(Se.offset=Xe(Se.offset||n.now-Date.now(),n.now-Date.now(),.1)),xv(n)},e.onclose=()=>{Se.drive===e&&(Se.drive=null,Se.roomState="off",l0(),In(),Se.room===i&&!Se.leaving&&setTimeout(()=>{Se.room===i&&!Se.drive&&Af(i)},2500))}}function jl(){Se.leaving=!0;let i=Se.drive;if(Se.drive=null,Se.room=null,Se.roomState="off",i)try{i.close()}catch{}l0(),In()}function jr(i){Se.drive&&Se.drive.readyState===1&&Se.roomState==="in"&&Se.drive.send(JSON.stringify(i))}function xv(i){if(i.type==="welcome"){Se.roomState="in",Se.uid=i.you;for(let e of i.peers)hf(e);i.race&&Wp(i.race,!0),In()}else if(i.type==="join")hf(i.peer),Kt(ic(i.peer.name)+" \u304C\u6765\u305F","#9fe0ff",1.6),In();else if(i.type==="leave")_f(i.uid),In();else if(i.type==="st"){let e=Se.peers.get(i.u);e&&(e.snaps.push({t:i.now,s:i.p}),e.snaps.length>30&&e.snaps.shift())}else if(i.type==="meta"){let e=Se.peers.get(i.u);e&&(e.car!==i.car||e.paint!==i.paint)&&(_f(i.u),hf({uid:i.u,name:i.name,car:i.car,paint:i.paint}))}else i.type==="race"?Wp(i.race,!1):i.type==="result"?vf(i):i.type==="error"&&Kt(String(i.error||"\u30A8\u30E9\u30FC").slice(0,40),"#ff8a7a",2)}var ic=i=>String(i||"\u30C9\u30E9\u30A4\u30D0\u30FC").slice(0,12);function yv(i){let[e,t]=Ut(256,64);t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.roundRect?t.roundRect(2,8,252,48,14):t.rect(2,8,252,48),t.fill(),t.fillStyle="#fff",t.font='700 32px "Zen Kaku Gothic New","Hiragino Sans",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(ic(i),128,33);let n=new Ja(new Co({map:Ot(e,!1),depthTest:!1,transparent:!0,fog:!1}));return n.scale.set(2.4,.6,1),n.renderOrder=10,n}function hf(i){if(!i||i.uid===Se.uid||Se.peers.has(i.uid))return;let e=Ef(i.car,i.paint||0,{noLights:!0});Jt.add(e.root);let t=yv(i.name);t.position.y=Wi(i.car).look.kind==="bus"?4:2.2,e.root.add(t),Se.peers.set(i.uid,{uid:i.uid,name:ic(i.name),car:i.car,paint:i.paint||0,veh:e,snaps:[],spec:Wi(i.car).spec,x:1e9,z:1e9,yaw:0,vx:0,vz:0,s:0})}function _f(i){let e=Se.peers.get(i);e&&(t0(e.veh),Se.peers.delete(i))}function l0(){for(let i of[...Se.peers.keys()])_f(i)}var _v=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t};function vv(i){if(!Se.peers.size)return;let e=Date.now()+Se.offset-140;for(let t of Se.peers.values()){let n=t.snaps;if(!n.length){t.veh.root.visible=!1;continue}t.veh.root.visible=!0;let s=n[0],r=n[n.length-1];for(let x=0;x<n.length-1;x++)if(n[x].t<=e&&n[x+1].t>=e){s=n[x],r=n[x+1];break}let o;if(e>=r.t){let x=Math.min(.3,(e-r.t)/1e3);o=r.s.slice(),o[0]+=o[4]*x,o[2]+=o[5]*x}else{let x=Et((e-s.t)/Math.max(1,r.t-s.t),0,1);o=s.s.map((_,T)=>T===3?_v(_,r.s[3],x):Xe(_,r.s[T],x))}let[a,l,c,h,u,d,f,g,y,m]=o,p=t.veh.root;p.position.set(a,l,c),p.rotation.set(0,h,0);let v=Math.hypot(u,d);for(let x of t.veh.wheels)x.spin.rotation.x+=v/t.spec.rw*i,x.front&&(x.steer.rotation.y=f);e0(t.veh,m>.5?1:0,(m>.5?1.2:.08)+y*4.5);for(let x of t.veh.pods)x.rotation.x=m>.5?-(x.userData.open||.7):0;t.x=a,t.z=c,t.yaw=h,t.vx=u,t.vz=d,t.s=o[10]}}function Mv(i){Se.roomState==="in"&&(Se.sendT-=i,!(Se.sendT>0)&&(Se.sendT=1/12,jr({type:"st",p:[A.x,A.y,A.z,A.psi,A.vx,A.vz,A.delta,Math.min(A.rpm,19999),A.brk,it&&it.lightsOn?1:0,A.s,A.gear]})))}function Sv(){if(!Se.peers.size||Be.ghost)return;let i=Math.sin(A.psi),e=Math.cos(A.psi),t=St.halfL,n=St.halfW,s=[-t+n,0,t-n];for(let r of Se.peers.values()){let o=r.x-A.x,a=r.z-A.z;if(o*o+a*a>400)continue;let l=r.spec,c=Math.sin(r.yaw),h=Math.cos(r.yaw),u=l.halfW,d=Math.max(2,Math.round(l.halfL*2/(l.halfW*1.8)));for(let f of s){let g=A.x+i*f,y=A.z+e*f;for(let m=0;m<d;m++){let p=-l.halfL+u+(l.halfL*2-2*u)*(m/(d-1)),v=g-(r.x+c*p),x=y-(r.z+h*p),_=Math.hypot(v,x),T=n+u;if(_>=T||_<1e-4)continue;v/=_,x/=_;let w=T-_,R=l.m/(St.m+l.m);A.x+=v*w*R,A.z+=x*w*R;let P=(A.vx-r.vx)*v+(A.vz-r.vz)*x;if(P<0){let M=-1.25*P/(1/St.m+1/l.m);A.vx+=M/St.m*v,A.vz+=M/St.m*x;let S=f-(v*i+x*e)*n,N=-(v*e-x*i)*n;A.r+=(S*M*(v*e-x*i)-N*M*(v*i+x*e))/St.Iz*.5,Ue.onCrash(Math.abs(P))}}}}}var Tn={cur:null};function Wp(i,e){if(!i||!Array.isArray(i.grid))return;let t=i.grid.indexOf(Se.uid);if(Tn.cur={id:i.id,startAt:i.startAt,laps:i.laps,grid:i.grid,me:t>=0,cross:0,done:!1,results:i.results||[],placed:!1,t:0},t<0){Kt("\u30EC\u30FC\u30B9\u304C\u59CB\u307E\u3063\u305F\uFF08\u53C2\u52A0\u306F\u6B21\u304B\u3089\uFF09","#ffb347",2.5);return}if(e&&Date.now()+Se.offset>i.startAt){Tn.cur.me=!1;return}let n=Math.floor(t/2),s=t%2,r=q.L-45-n*11;Ss(r,q.laneCenter(q.idxOf(r),Math.min(s,q.LN[q.idxOf(r)]-1))),Tn.cur.placed=!0,Yt.init=!1,Ye("results").style.display="none",Ue.state==="menu"&&oc(!0),Ue.state==="pause"&&$s(!1)}function bv(){let i=Tn.cur;return i&&i.me&&!i.done&&Date.now()+Se.offset<i.startAt}function wv(i,e){let t=Tn.cur;if(!t||!t.me){Ye("count").style.opacity=0;return}let n=Date.now()+Se.offset,s=(t.startAt-n)/1e3,r=Ye("count");s>0?(r.style.opacity=1,r.textContent=s>3?"\u307E\u3082\u306A\u304F\u30B9\u30BF\u30FC\u30C8":String(Math.ceil(s))):s>-1.2?(r.style.opacity=1,r.textContent="GO!"):r.style.opacity=0,!(s>0||t.done)&&(t.t=-s,e&&(t.cross++,t.cross>t.laps?(t.done=!0,jr({type:"fin",id:t.id,time:t.t}),Kt("\u30B4\u30FC\u30EB "+_i(t.t),"#ffb347",3)):t.cross>1&&Kt("\u30E9\u30C3\u30D7 "+(t.cross-1)+" / "+t.laps,"#fff",1.5)))}function vf(i){let e=Tn.cur;if(!e||e.id!==i.id)return;e.results=i.results;let t=Ye("results");t.style.display="block",t.innerHTML="";let n=document.createElement("div");n.className="rh",n.textContent=`\u30EC\u30FC\u30B9\u7D50\u679C\uFF08${i.results.length}/${i.total}\u4EBA\u30B4\u30FC\u30EB\uFF09`,t.appendChild(n),i.results.forEach((s,r)=>{let o=document.createElement("div");o.className="rr"+(s.uid===Se.uid?" me":"");let a=document.createElement("b");a.textContent=r+1+"\u4F4D";let l=document.createElement("span");l.textContent=ic(s.name);let c=document.createElement("span");c.className="num",c.textContent=_i(s.time),o.append(a,l,c),t.appendChild(o)}),clearTimeout(vf.t),vf.t=setTimeout(()=>{t.style.display="none"},12e3)}var vn={ctx:null,on:!1,init(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}let i;try{i=new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ctx=i;let e=i.createGain();e.gain.value=Be.sound?.7:0,e.connect(i.destination),this.master=e;let t=i.createConvolver(),n=i.sampleRate*2.2,s=i.createBuffer(2,n,i.sampleRate);for(let B=0;B<2;B++){let V=s.getChannelData(B);for(let U=0;U<n;U++)V[U]=(Math.random()*2-1)*Math.pow(1-U/n,3.2)}t.buffer=s;let r=i.createGain();r.gain.value=0,t.connect(r),r.connect(e),this.wet=r;let o=i.createGain();o.connect(e),o.connect(t),this.bus=o;let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let B=0;B<l.length;B++)l[B]=Math.random()*2-1;this.nb=a;let c=()=>{let B=i.createBufferSource();return B.buffer=a,B.loop=!0,B.start(),B},h=i.createWaveShaper(),u=new Float32Array(1024);for(let B=0;B<1024;B++){let V=B/512-1;u[B]=Math.tanh(V*2.6)}h.curve=u;let d=i.createBiquadFilter();d.type="lowpass",d.Q.value=2.2;let f=i.createGain();f.gain.value=0;let g=i.createGain();g.gain.value=.35;let y=(B,V)=>{let U=i.createOscillator();U.type=B;let O=i.createGain();return O.gain.value=V,U.connect(O),O.connect(g),U.start(),U};this.o1=y("sawtooth",.55),this.o2=y("square",.35),this.o3=y("sawtooth",.22),this.o4=y("triangle",.4),g.connect(h),h.connect(d),d.connect(f),f.connect(o),this.elp=d,this.eg=f;let m=c(),p=i.createBiquadFilter();p.type="bandpass",p.Q.value=1.2;let v=i.createGain();v.gain.value=0,m.connect(p),p.connect(v),v.connect(o),this.ibp=p,this.ig=v;let x=c(),_=i.createBiquadFilter();_.type="bandpass",_.Q.value=7,_.frequency.value=1150;let T=i.createBiquadFilter();T.type="bandpass",T.Q.value=9,T.frequency.value=1750;let w=i.createGain();w.gain.value=0,x.connect(_),x.connect(T),_.connect(w),T.connect(w),w.connect(o),this.tg=w,this.t1=_,this.t2=T;let R=c(),P=i.createBiquadFilter();P.type="lowpass",P.frequency.value=700;let M=i.createGain();M.gain.value=0,R.connect(P),P.connect(M),M.connect(o),this.wg=M;let S=c(),N=i.createBiquadFilter();N.type="lowpass",N.frequency.value=110;let G=i.createGain();G.gain.value=0,S.connect(N),N.connect(G),G.connect(o),this.rg=G,this.on=!0},burst(i,e,t,n="lowpass"){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();r.buffer=this.nb;let o=s.createBiquadFilter();o.type=n,o.frequency.value=e;let a=s.createGain(),l=s.currentTime;a.gain.setValueAtTime(t,l),a.gain.exponentialRampToValueAtTime(.001,l+i),r.connect(o),o.connect(a),a.connect(this.bus),r.start(l,Math.random()),r.stop(l+i+.05)},shift(){this.burst(.08,900,.25,"bandpass")},crash(i){this.burst(.5+Math.min(i,20)*.03,600,Math.min(1.2,.15+i*.06)),this.burst(.2,2500,Math.min(.5,i*.03),"highpass")},pop(){this.burst(.07,700+Math.random()*500,.5+Math.random()*.4)},setMute(i){this.master&&(this.master.gain.value=i?0:.7)},update(i,e){if(!this.on)return;let t=this.ctx.currentTime,n=.04,s=A.rpm,r=s/60*St.cyl/2,o=s/St.redline;this.o1.frequency.setTargetAtTime(r,t,.012),this.o2.frequency.setTargetAtTime(r*.5,t,.012),this.o3.frequency.setTargetAtTime(r*2.01,t,.012),this.o4.frequency.setTargetAtTime(r*1.5,t,.012);let a=A.thr;this.elp.frequency.setTargetAtTime(280+a*2600+o*2400,t,n),this.eg.gain.setTargetAtTime(.16+a*.3+o*.18-(A.limiter>0?.15:0),t,.02),this.ibp.frequency.setTargetAtTime(r*3.2,t,n),this.ig.gain.setTargetAtTime(a*o*.22,t,n);let l=Math.hypot(A.vx,A.vz);this.tg.gain.setTargetAtTime(A.skid*.32,t,.05),this.t1.frequency.setTargetAtTime(950+A.slipR*500,t,.1),this.t2.frequency.setTargetAtTime(1600+A.slipF*600,t,.1),this.wg.gain.setTargetAtTime(Math.min(.5,(l/55)**2*.35),t,.1),this.rg.gain.setTargetAtTime(Math.min(.6,l*.012),t,.1),this.wet.gain.setTargetAtTime(e*.55,t,.2),this._lastThr>.7&&A.thr<.3&&o>.68&&St.m<5e3&&Math.random()<.6&&(this.pop(),setTimeout(()=>this.pop(),70+Math.random()*90)),this._lastThr=A.thr}},ea={day:{sun:[-.38,.84,.4],sunCol:16773600,sunI:3.6,hs:14017263,hg:7037525,hI:.95,top:3042754,hor:12901359,bot:6975344,sky:16773328,size:35e-5,stars:0,glow:0,fog:12176345,fogD:21e-5,exp:.95,night:0,lamps:.04,win:0,lit:.12,bloom:.1,clouds:.75,moon:0,env:1,shadow:!0},dusk:{sun:[-.93,.075,.36],sunCol:16752990,sunI:2.6,hs:8158896,hg:3811876,hI:.75,top:1912670,hor:16750168,bot:2761256,sky:16747072,size:7e-4,stars:.12,glow:.12,fog:10517620,fogD:27e-5,exp:1.05,night:.55,lamps:.75,win:.6,lit:.55,bloom:.45,clouds:.65,moon:0,env:.9,shadow:!0},night:{sun:[.32,.72,-.5],sunCol:9347792,sunI:.22,hs:1844546,hg:789002,hI:.42,top:132364,hor:1448492,bot:460554,sky:10531032,size:12e-5,stars:1,glow:.32,fog:1053468,fogD:3e-4,exp:1.25,night:1,lamps:1,win:1,lit:1,bloom:.55,clouds:0,moon:1,env:.55,shadow:!1}},vi={night:1,tunnelF:0},en,Mi,Ql=[],An,Ko,ec,Gl=null;function Ev(){en=new Hr(16777215,3),en.castShadow=!0,en.shadow.bias=-4e-4,en.shadow.normalBias=.04,Jt.add(en,en.target),Mi=new vl(12375024,6116680,1),Jt.add(Mi);for(let i=0;i<8;i++){let e=new Vs(16757866,0,42,1.05,.75,1.5);e.visible=!1,e.shadow.mapSize.set(512,512),e.shadow.camera.near=1,e.shadow.camera.far=40,e.shadow.bias=-8e-4,e.shadow.normalBias=.05,Jt.add(e,e.target),Ql.push(e)}}function c0(){let i=Es[Be.quality];it&&it.headL.forEach((e,t)=>{e.castShadow=i.headShadow&&t===0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.5,e.shadow.camera.far=80,e.shadow.bias=-6e-4,e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function Rf(){let i=Es[Be.quality];rn.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pr)),rn.shadowMap.type=i.soft?wl:bl,en.shadow.mapSize.set(i.shadow,i.shadow),en.shadow.map&&(en.shadow.map.dispose(),en.shadow.map=null);let e=i.shadow>=4096?115:i.shadow>=2048?95:70;Object.assign(en.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:1200}),en.shadow.camera.updateProjectionMatrix(),en.userData.ext=e,Ql.forEach((t,n)=>{t.visible=n<i.lampLights,t.castShadow=n<i.lampShadows,t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),c0(),vt.far=i.far,vt.updateProjectionMatrix(),Jt.fog&&(Jt.fog.density=ea[Be.tod].fogD*(i.far<3e3?1.5:1)),Av(),nc(),Yn.cars.length&&Qo(),rn.shadowMap.needsUpdate=!0,Jt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.needsUpdate=!0)})}var Tv={uniforms:{tDiffuse:{value:null},uAmt:{value:.35},uAb:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmt, uAb; varying vec2 vUv;
    void main(){ vec2 c = vUv-0.5; float r = dot(c,c);
      vec3 col; col.r = texture2D(tDiffuse, vUv - c*uAb*r).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*uAb*r).b;
      col *= 1.0 - uAmt*smoothstep(0.08, 0.6, r);
      gl_FragColor = vec4(col,1.0); }`};function Av(){let i=Es[Be.quality];if(An&&(An.renderTarget1.dispose(),An.renderTarget2.dispose(),An=null),!i.bloom)return;let e=new yn(innerWidth,innerHeight,{type:Vn,samples:i.aa?4:0,stencilBuffer:!0});An=new Nl(rn,e),An.addPass(new Ul(Jt,vt)),Ko=new Vr(new Ee(innerWidth/2,innerHeight/2),.5,.45,1.6),An.addPass(Ko),ec=new Gr(Tv),An.addPass(ec),An.addPass(new Ol),Ko.strength=ea[Be.tod].bloom}function Jo(){let i=ea[Be.tod],e=ve(...i.sun).normalize();en.userData.dir=e,en.color.set(i.sunCol),en.intensity=i.sunI,en.castShadow=i.shadow,Mi.color.set(i.hs),Mi.groundColor.set(i.hg),Mi.userData.base=i.hI,Mi.userData.col=new Re(i.hs);let t=sn.mat.uniforms;t.uTop.value.set(i.top),t.uHor.value.set(i.hor),t.uBot.value.set(i.bot),t.uSunDir.value.copy(e),t.uSunCol.value.set(i.sky),t.uSunSize.value=i.size,t.uStars.value=i.stars,t.uGlow.value=i.glow,t.uMoon.value=i.moon,t.uClouds.value=i.clouds,Jt.fog=new $a(i.fog,i.fogD*(Es[Be.quality].far<3e3?1.5:1)),rn.toneMappingExposure=i.exp,vi.night=i.night;let n=ke.mats;n.lampHead.color.setScalar(.15+i.lamps*.85),n.pool.opacity=i.lamps*.55,n.city.emissiveIntensity=i.win*.9,n.reflector.color.setRGB(.6+i.night*1.6,.35+i.night*.8,.02),n.cableLight.color.setScalar(.3+i.lamps*2.5),n.line.emissive.setScalar(.02+i.night*.05),ke.uniforms.uLit.value=i.lit,ke.uniforms.uWin.value=i.win*.85,(ke.signMats||[]).forEach(s=>{s.emissiveMap=s.map,s.emissiveIntensity=i.night*.32,s.needsUpdate=!0}),sn.envLights.visible=i.night>.3,sn.envLights.children.forEach(s=>{s.material.color.setRGB(3,1.8,.9).multiplyScalar(i.night)}),Gl&&Gl.dispose(),Gl=sn.pmrem.fromScene(sn.envScene,.02,.1,1e3),Jt.environment=Gl.texture,Jt.environmentIntensity=i.env,Ko&&(Ko.strength=i.bloom),it&&(it.lightsAuto=i.night>.3),ke.paGlass&&(ke.paGlass.emissiveIntensity=.15+i.win*1.3),ke.vend&&(ke.vend.material.emissiveIntensity=.15+i.night*1.4),ke.paLights&&(ke.paLights.emissiveIntensity=i.night*2.2);for(let s of ke.glowMats||[])s.emissiveIntensity=.08+i.win*1.3}var tc=class{constructor(e,t,n){this.max=e,this.i=0;let s=new Pt;this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.dur=new Float32Array(e).fill(1),this.size=new Float32Array(e),this.grow=new Float32Array(e),s.setAttribute("position",new kt(this.pos,3)),s.setAttribute("aLife",new kt(this.life,1)),s.setAttribute("aSize",new kt(this.size,1)),this.mat=new jt({transparent:!0,depthWrite:!1,blending:n?Os:is,fog:!0,uniforms:{uCol:{value:new Re(n?16752704:12567236)},uScale:{value:innerHeight/2},uLight:{value:1},...Ge.fog},vertexShader:`attribute float aLife; attribute float aSize; varying float vL; uniform float uScale;
        #include <fog_pars_vertex>
        void main(){ vL = aLife; vec4 mvPosition = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mvPosition; gl_PointSize = aLife > 0.0 ? aSize*uScale/(-mvPosition.z) : 0.0;
        #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uCol; uniform float uLight; varying float vL;
        #include <fog_pars_fragment>
        void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); if(r>0.5) discard; float a = smoothstep(0.5,0.0,r) * vL;
        gl_FragColor = vec4(uCol*uLight, a*${n?"1.0":"0.38"});
        #include <fog_fragment>
        }`}),this.pts=new Ur(s,this.mat),this.pts.frustumCulled=!1,Jt.add(this.pts)}emit(e,t,n,s,r,o,a,l,c=1){let h=this.i=(this.i+1)%this.max;this.pos.set([e,t,n],h*3),this.vel.set([s,r,o],h*3),this.life[h]=1,this.dur[h]=l,this.size[h]=a,this.grow[h]=c}update(e,t=0){for(let s=0;s<this.max;s++){if(this.life[s]<=0)continue;this.life[s]-=e/this.dur[s],this.vel[s*3+1]-=t*e;let r=Math.exp(-e*1.5);this.vel[s*3]*=r,this.vel[s*3+2]*=r,this.pos[s*3]+=this.vel[s*3]*e,this.pos[s*3+1]+=this.vel[s*3+1]*e,this.pos[s*3+2]+=this.vel[s*3+2]*e,this.size[s]+=this.grow[s]*e}let n=this.pts.geometry;n.attributes.position.needsUpdate=n.attributes.aLife.needsUpdate=n.attributes.aSize.needsUpdate=!0}},pn={max:2400,i:0,last:[null,null]};function Rv(){pn.mesh=new Hs(new Rt(.2,1).rotateX(-Math.PI/2),new qt({color:0,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),pn.max);let i=new zt;i.scale.set(0,0,0),i.updateMatrix();for(let e=0;e<pn.max;e++)pn.mesh.setMatrixAt(e,i.matrix);pn.mesh.frustumCulled=!1,Jt.add(pn.mesh),pn.o=new zt}function Cv(i,e){let t=pn.last[i];if(!(t&&e.distanceTo(t)<.45)){if(t&&e.distanceTo(t)<2.5){let n=pn.o;n.position.copy(t).lerp(e,.5),n.position.y+=.02,n.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0),n.scale.set(1,1,e.distanceTo(t)+.04),n.updateMatrix(),pn.mesh.setMatrixAt(pn.i,n.matrix),pn.i=(pn.i+1)%pn.max,pn.mesh.instanceMatrix.needsUpdate=!0}pn.last[i]=e.clone()}}var it=null,Qr,sc,Ue={state:"loading",camMode:0,shake:0,lightsManual:null,lap:{t:0,running:!1,best:null,last:null,sec:[],bestSec:[],cp:0},drift:{cur:0,mul:1,t:0,idle:0,total:0,best:0},prevS:0,msgT:0,zone:-1,wrong:0,time:0,onCrash(i){i>2&&(Ue.shake=Math.min(1,Ue.shake+i*.05),vn.crash(i)),i>4&&Ue.drift.cur>0&&(Ue.drift.cur=0,Ue.drift.mul=1,Ue.drift.t=0,Kt("\u30C9\u30EA\u30D5\u30C8\u5931\u6557","#ff6b5b"))}};function Kt(i,e="#fff",t=1.8){let n=Ye("msg");n.textContent=i,n.style.color=e,n.style.opacity=1,Ue.msgT=t}var _i=i=>{if(i==null)return"--:--.---";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)},_n={};addEventListener("keydown",i=>{if(i.repeat){_n[i.code]=!0;return}if(_n[i.code]=!0,["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),Ue.state==="run")(i.code==="KeyE"||i.code==="ShiftLeft")&&eo(1),(i.code==="KeyQ"||i.code==="ControlLeft")&&eo(-1),i.code==="KeyC"&&(Ue.camMode=(Ue.camMode+1)%4),i.code==="KeyH"&&jo(),i.code==="KeyR"&&Pv(),i.code==="KeyT"&&Mf(),i.code==="KeyM"&&(Be.sound=!Be.sound,vn.setMute(!Be.sound),bs()),i.code==="KeyF"&&rc(),(i.code==="Escape"||i.code==="KeyP")&&$s(!0);else if(Ue.state==="pause"&&(i.code==="Escape"||i.code==="KeyP"))$s(!1);else if(Ue.state==="photo"){if(Ye("shot").classList.contains("on")){i.code==="Escape"&&Pf();return}(i.code==="Escape"||i.code==="KeyF")&&h0(),(i.code==="Space"||i.code==="Enter")&&Cf(),i.code==="KeyH"&&jo(),i.code==="KeyT"&&Mf(),i.code==="KeyU"&&Ye("photo").classList.toggle("clean")}});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});function eo(i){if(Be.trans==="mt"){if(A.gear+i===1&&i<0&&A.u>2)return;yf(i)}}function jo(){let i=it.lightsOn;Ue.lightsManual=!i}function Mf(){let i=["day","dusk","night"];Be.tod=i[(i.indexOf(Be.tod)+1)%3],Ue.lightsManual=null,Jo(),bs(),Lf(),Kt({day:"\u663C",dusk:"\u5915\u65B9",night:"\u591C"}[Be.tod])}function Pv(){let i=A.s;Ss(i+2,q.laneCenter(q.idxOf(i),0)),Kt("\u30EA\u30BB\u30C3\u30C8"),Ue.drift.cur=0}var Ft={steer:0,gas:0,brk:0,hb:0,active:!1,sid:null,sx:0};function Iv(){let i=Ye("steerzone"),e=Ye("steerknob");i.addEventListener("pointerdown",s=>{Ft.sid=s.pointerId,Ft.sx=s.clientX,i.setPointerCapture(s.pointerId),e.style.left=s.clientX+"px",e.style.bottom=innerHeight-s.clientY+"px"}),i.addEventListener("pointermove",s=>{s.pointerId===Ft.sid&&(Ft.steer=Et((Ft.sx-s.clientX)/90,-1,1),e.style.transform=`translate(calc(-50% + ${-Ft.steer*60}px),50%)`)});let t=s=>{s.pointerId===Ft.sid&&(Ft.sid=null,Ft.steer=0,e.style.transform="translate(-50%,50%)")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);let n=(s,r,o)=>{let a=Ye(s);a.addEventListener("pointerdown",c=>{c.preventDefault(),a.classList.add("dn"),r();try{a.setPointerCapture(c.pointerId)}catch{}});let l=c=>{a.classList.remove("dn"),o&&o()};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l)};n("t_gas",()=>Ft.gas=1,()=>Ft.gas=0),n("t_brk",()=>Ft.brk=1,()=>Ft.brk=0),n("t_hb",()=>Ft.hb=1,()=>Ft.hb=0),n("t_up",()=>eo(1)),n("t_dn",()=>eo(-1)),n("t_cam",()=>Ue.camMode=(Ue.camMode+1)%4),n("t_pause",()=>$s(!0)),n("t_light",()=>jo()),n("t_photo",()=>rc())}var yt={yaw:0,pitch:.18,dist:6,prev:"run",ptr:new Map,pinch:0,url:null,blob:null};function rc(){if(Ue.state!=="run"&&Ue.state!=="pause")return;yt.prev="run",Ue.state==="pause"&&(Ye("menu").style.display="none"),Ue.state="photo";let i=it.C.look;yt.yaw=A.psi+.75,yt.pitch=.16,yt.dist=2.6+i.L*.9,Ye("hud").classList.remove("on"),Ye("touch").classList.remove("on"),Ye("photo").classList.add("on");for(let e in _n)_n[e]=!1;Ft.gas=Ft.brk=Ft.hb=0,Ft.sid=null,Ft.steer=0,vn.ctx&&!Se.peers.size&&vn.ctx.suspend()}function h0(){Ue.state==="photo"&&(Pf(),Ye("photo").classList.remove("on"),Ye("hud").classList.add("on"),$p&&Ye("touch").classList.add("on"),Ue.state="run",Yt.init=!1,vn.ctx&&Be.sound&&vn.ctx.resume())}function Lv(){let i=Ye("photo");i.addEventListener("pointerdown",t=>{if(t.target===i){try{i.setPointerCapture(t.pointerId)}catch{}yt.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now()}),yt.pinch=0}}),i.addEventListener("pointermove",t=>{let n=yt.ptr.get(t.pointerId);if(n){if(yt.ptr.size===1)yt.yaw-=(t.clientX-n.x)*.008,yt.pitch=Et(yt.pitch+(t.clientY-n.y)*.005,-.05,1.35);else if(yt.ptr.size===2){let[s,r]=[...yt.ptr.values()],o=Object.assign({},n);n.x=t.clientX,n.y=t.clientY;let a=Math.hypot(s.x-r.x,s.y-r.y);yt.pinch&&(yt.dist=Et(yt.dist*yt.pinch/Math.max(a,1),2.2,22)),yt.pinch=a;return}n.x=t.clientX,n.y=t.clientY}});let e=t=>{let n=yt.ptr.get(t.pointerId);n&&t.type==="pointerup"&&yt.ptr.size===1&&i.classList.contains("clean")&&Math.hypot(t.clientX-n.x0,t.clientY-n.y0)<8&&performance.now()-n.t0<350&&i.classList.remove("clean"),yt.ptr.delete(t.pointerId),yt.pinch=0};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("wheel",t=>{t.preventDefault(),yt.dist=Et(yt.dist*Math.exp(t.deltaY*.0015),2.2,22)},{passive:!1}),Ye("p_back").onclick=()=>h0(),Ye("p_light").onclick=()=>jo(),Ye("p_tod").onclick=()=>Mf(),Ye("p_hud").onclick=()=>i.classList.add("clean"),Ye("p_shoot").onclick=()=>Cf(),Ye("s_close").onclick=()=>Pf(),Ye("s_save").onclick=()=>Nv(),Ye("photobtn").onclick=()=>rc()}function u0(){let i=it.root.position,e=it.C.look,t=(e.H||1.3)*.42,n=Math.cos(yt.pitch),s=yt.dist,r=Math.sin(yt.yaw),o=Math.cos(yt.yaw),a=n*s,l=i.y+t+Math.sin(yt.pitch)*s,c={i:0,f:0,s:0,d:0,y:0},h=q.idxOf(A.s),u=d=>{if(q.LOT&&Kn(q.LOT.poly8,i.x+r*d,i.z+o*d))return!0;q.project(i.x+r*d,i.z+o*d,h,c);let f=c.i,g=c.d<0?q.W[f]/2+q.PADL[f]-.6:q.W[f]/2-.6;return Math.abs(c.d)<=g||l>c.y+5||q.TUN[f]&&!1};if(!u(a)){let d=0,f=a;for(let g=0;g<10;g++){let y=(d+f)/2;u(y)?d=y:f=y}a=d}vt.position.set(i.x+r*a,l,i.z+o*a),vt.position.y=Math.max(vt.position.y,i.y+.25),vt.lookAt(i.x,i.y+t,i.z),vt.clearViewOffset(),vt.fov=38,vt.updateProjectionMatrix()}function Dv(){An?An.render():rn.render(Jt,vt)}function Cf(){if(Ue.state!=="photo"||Ye("shot").classList.contains("on"))return;let i=rn.getPixelRatio(),e=Math.min(2,Math.max(i,window.devicePixelRatio||1)),t=e!==i;t&&(rn.setPixelRatio(e),nc()),u0(),Dv(),bf.toBlob(s=>{if(t&&(rn.setPixelRatio(i),nc()),!s){Kt("\u64AE\u5F71\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F","#ff6b5b");return}yt.blob=s,yt.url&&URL.revokeObjectURL(yt.url),yt.url=URL.createObjectURL(s),Ye("shotimg").src=yt.url,Ye("shot").classList.add("on"),Ye("s_save").hidden=!1,Ye("s_save").textContent="\u4FDD\u5B58\u3059\u308B"},"image/jpeg",.92);let n=Ye("flash");n.style.transition="none",n.style.opacity=.85,requestAnimationFrame(()=>{n.style.transition="opacity .35s",n.style.opacity=0}),vn.shutter&&vn.shutter()}function Pf(){Ye("shot").classList.remove("on")}function Xp(){let i=new Date,e=t=>String(t).padStart(2,"0");return"shutoko_"+i.getFullYear()+e(i.getMonth()+1)+e(i.getDate())+"_"+e(i.getHours())+e(i.getMinutes())+e(i.getSeconds())+".jpg"}async function Nv(){if(!yt.blob)return;let i=Ye("s_save");if(window.claude&&window.claude.use)try{let e=await window.claude.use("downloads");if(e){await e.save({filename:Xp(),data:yt.blob}),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F";return}}catch(e){let t=e&&e.code;if(t==="declined")return;if(t==="rate_limited"){i.textContent="\u5C11\u3057\u5F85\u3063\u3066\u3082\u3046\u4E00\u5EA6";return}if(t==="host_unavailable"){i.hidden=!0,Ye("stip").textContent="\u3053\u306E\u30A2\u30D7\u30EA\u3067\u306F\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u753B\u50CF\u3092\u9577\u62BC\u3057\u3059\u308B\u304B\u3001\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044";return}}try{let e=document.createElement("a");e.href=yt.url,e.download=Xp(),document.body.appendChild(e),e.click(),e.remove(),i.textContent="\u4FDD\u5B58\u3057\u307E\u3057\u305F"}catch{i.hidden=!0,Ye("stip").textContent="\u753B\u50CF\u3092\u9577\u62BC\u3057\u3057\u3066\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044"}}var qp={prev:[]},uf=0;function Uv(i){let e=_n.ArrowUp||_n.KeyW?1:0,t=_n.ArrowDown||_n.KeyS?1:0,n=_n.Space?1:0,s=_n.ArrowLeft||_n.KeyA?1:0,r=_n.ArrowRight||_n.KeyD?1:0,o=s-r;uf+=Et(o-uf,-i*(o===0?6:4.2),i*(o===0?6:4.2));let a=uf,l=!1,c=navigator.getGamepads?navigator.getGamepads():[];for(let h of c){if(!h)continue;let u=h.axes[0]||0;Math.abs(u)>.08&&(a=-Math.sign(u)*Math.pow((Math.abs(u)-.08)/.92,1.4),l=!0);let d=y=>h.buttons[y]?h.buttons[y].value||(h.buttons[y].pressed?1:0):0;e=Math.max(e,d(7)),t=Math.max(t,d(6)),n=Math.max(n,d(1)>.5?1:0,d(2)>.5?1:0);let f=qp.prev,g=y=>d(y)>.5&&!(f[y]>.5);g(5)&&eo(1),g(4)&&eo(-1),g(3)&&(Ue.camMode=(Ue.camMode+1)%4),g(9)&&$s(!0),g(0)&&Be.trans,g(12)&&jo(),qp.prev=h.buttons.map(y=>y.value||(y.pressed?1:0));break}return(Ft.sid!=null||Ft.gas||Ft.brk)&&(Ft.sid!=null&&(a=Ft.steer,l=!0),e=Math.max(e,Ft.gas),t=Math.max(t,Ft.brk),n=Math.max(n,Ft.hb)),n=Math.max(n,Ft.hb),{thr:e,brk:t,hb:n,steer:a,analog:l}}var Yt={yaw:0,pos:ve(),look:ve(),fov:62,init:!1},Pn=ve(),Vo=ve(),Ov={i:0,f:0,s:0,d:0,y:0};function Bv(i){let e=Math.hypot(A.vx,A.vz),t=ve(Math.sin(A.psi),0,Math.cos(A.psi)),n=it.root.position;if(Ue.state==="photo"&&!window.__CAMO){u0();return}if(window.__CAMO){let f=window.__CAMO,g=Math.sin(A.psi),y=Math.cos(A.psi);vt.position.set(n.x+y*f[0]+g*f[2],n.y+f[1],n.z-g*f[0]+y*f[2]),vt.lookAt(n.x,n.y+.6,n.z),vt.fov=f[3]||40,vt.updateProjectionMatrix();return}if(Ue.state==="menu"){let f=A.psi+.7+Math.sin(performance.now()/1e3*.15)*.9,g=it.C.look,y=2.8+g.L*.82;Yt.pos.set(n.x+Math.sin(f)*y,n.y+.6+(g.H||1.3)*.5,n.z+Math.cos(f)*y),vt.position.copy(Yt.pos),vt.lookAt(n.x,n.y+(g.H||1.3)*.4,n.z),vt.fov=42;let m=innerWidth,p=innerHeight;m>700?vt.setViewOffset(m,p,-m*.2,0,m,p):vt.clearViewOffset(),vt.updateProjectionMatrix(),Yt.init=!1;return}let r=(e>4?Math.atan2(A.vx,A.vz):A.psi)-A.psi;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let o=A.psi+(A.u>-1?r*.45:0)+(A.u<-1?Math.PI:0);Yt.init||(Yt.yaw=o,Yt.init=!0);let a=o-Yt.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;Yt.yaw+=a*(1-Math.exp(-i*(Ue.camMode>=2?30:6)));let l=ve(Math.sin(Yt.yaw),0,Math.cos(Yt.yaw)),c=60,h=ve(0,1,0),u=-Math.atan(A.grade);if(Ue.camMode===0||Ue.camMode===1){let f=it.C.look,g=f.L,y=f.H||f.gh.roof,m=(Ue.camMode===0?3.3:5.5)+g*.55,p=(Ue.camMode===0?1:1.9)+y*.56;Pn.copy(n).addScaledVector(l,-m),Pn.y=n.y+p+A.grade*m*-1;let v=q.project(Pn.x,Pn.z,A.ti,Ov),x=q.W[v.i],_=x/2+.2,T=-x/2-q.PADL[v.i]-.2;if(q.SEP1[v.i]>0){let M=-x/2,S=q.SEP0[v.i],N=q.SEP1[v.i];A.d>M-(S+N)/2?T=Math.max(T,M-S+.1):_=Math.min(_,M-N-.1)}let w=A.inLot?0:v.d>_?v.d-_:v.d<T?v.d-T:0;w&&(Pn.x-=q.R[v.i*3]*w,Pn.z-=q.R[v.i*3+2]*w);let R=A.inLot?q.LOT.y:v.y-q.surfDrop(v.i,Math.min(v.d-w,A.d));Pn.y=Math.max(Pn.y,R+1),q.TUN[v.i]&&(Pn.y=Math.min(Pn.y,v.y+5.4));let P=1-Math.exp(-i*12);Yt.pos.lerp(Pn,P),Yt.pos.distanceTo(Pn)>30&&Yt.pos.copy(Pn),Vo.copy(n).addScaledVector(t,2.5+g*.1),Vo.y+=.5+y*.35,Yt.look.copy(Vo),c=58+Math.min(e*3.6,220)*.075}else{let f=it.C.look,g=f.kind==="bus",y=Ue.camMode===2?[0,g?1.2:.55,f.L/2+.1]:g?[-.75,2.25,f.L/2-.9]:[-.33,f.gh.roof-.2,f.gh.z1*f.L/2-.15],m=it.body.getWorldQuaternion(new kn);Pn.set(...y).applyQuaternion(m).add(n),Yt.pos.copy(Pn),Vo.set(0,y[1]-.08,30).applyQuaternion(m).add(n),Yt.look.copy(Vo),c=Ue.camMode===2?66+e*.12:70}vt.position.copy(Yt.pos);let d=Ue.shake*.25+Math.min(1,e/70)*.012;vt.position.x+=(Math.random()-.5)*d,vt.position.y+=(Math.random()-.5)*d,vt.lookAt(Yt.look),Ue.camMode===3&&vt.rotateZ(-it.body.rotation.z*.6),Ue.shake*=Math.exp(-i*5),Yt.fov=Xe(Yt.fov,c,1-Math.exp(-i*3)),vt.fov=Yt.fov,vt.updateProjectionMatrix(),it.body.visible=Ue.camMode!==3||!0}var Wo=ve();function Fv(i){let e=it.root;e.position.set(A.x,A.y,A.z),e.rotation.set(-Math.atan(A.grade),A.psi,0,"YXZ"),it.body.rotation.z=Xe(it.body.rotation.z,Et(A.ay*(St.m>5e3?.011:.0075),-.08,.08),1-Math.exp(-i*6)),it.body.rotation.x=Xe(it.body.rotation.x,Et(-A.ax*.0045,-.05,.05),1-Math.exp(-i*6)),it.body.position.y=-Math.abs(it.body.rotation.z)*.3;for(let a of it.wheels)a.spin.rotation.x+=(a.front?A.wf:A.wr)*i,a.front&&(a.steer.rotation.y=A.delta);let t=vi.tunnelF>.5,n=Ue.lightsManual!=null?Ue.lightsManual:it.lightsAuto||t,s=it.pods.length>0;it.lightsOn=n,it.popAngle=Xe(it.popAngle,n?1:0,1-Math.exp(-i*7));for(let a of it.pods)a.rotation.x=-(a.userData.open||.7)*it.popAngle;let r=s?qn(.75,1,it.popAngle):n?1:0;it.headL.forEach(a=>{a.intensity=r*150,a.visible=r>.01}),e0(it,r,(n?1.2:.08)+A.brk*4.5),it.M.rev.emissiveIntensity=A.gear===0?2.5:0,it.tailGlow&&(it.tailGlow.intensity=((n?1:0)+A.brk*3)*(.2+vi.night)*.6);let o=Math.hypot(A.vx,A.vz);if(A.skid>.25&&o>3){let a=Math.sin(A.psi),l=Math.cos(A.psi),c=it.C.look,h=c.zc-c.wb/2,u=c.trR/2;for(let[d,f]of[[0,u],[1,-u]])Wo.set(A.x+l*f+a*h,A.y+.02,A.z-a*f+l*h),Cv(d,Wo),A.slipR>.25&&Math.random()<A.skid*.9&&Qr.emit(Wo.x,Wo.y+.3,Wo.z,A.vx*.25+De(-1,1),De(.3,1.2),A.vz*.25+De(-1,1),.9,De(1.4,2.6),3.2)}else pn.last[0]=pn.last[1]=null;if(A.wallHit>2.5){for(let a=0;a<Math.min(30,A.wallHit*3);a++)sc.emit(A.x+De(-1,1),A.y+.5,A.z+De(-1,1),A.vx*.5+De(-4,4),De(1,5),A.vz*.5+De(-4,4),.12,De(.3,.7),0);Ue.onCrash(A.wallHit)}Qr.mat.uniforms.uLight.value=.25+(1-vi.night)*.75+(n?.1:0)}var qr=[];function zv(i){let e=ea[Be.tod],t=q.TUN[A.ti]?1:0;vi.tunnelF=Xe(vi.tunnelF,t,1-Math.exp(-i*2.5));let n=vi.tunnelF;Mi.intensity=Mi.userData.base*(1-.8*n)+.25*n,Mi.color.copy(Mi.userData.col).lerp(new Re(16754784),n),Jt.environmentIntensity=e.env*(1-.7*n)+.1*n;let s=en.userData.dir,r=en.userData.ext,o=ve(A.x+Math.sin(A.psi)*r*.45,A.y,A.z+Math.cos(A.psi)*r*.45),a=s.clone(),l=ve(0,1,0).cross(a).normalize(),c=a.clone().cross(l),h=r*2/en.shadow.mapSize.x,u=o.dot(l),d=o.dot(c);o.addScaledVector(l,Math.round(u/h)*h-u).addScaledVector(c,Math.round(d/h)*h-d),en.target.position.copy(o),en.position.copy(o).addScaledVector(s,500);let f=Es[Be.quality].lampLights;if(f>0&&e.lamps>.3){qr.length=0;let g=ke.lamps;for(let m=0;m<g.length;m++){let p=g[m],v=p.s-A.s;if(v>q.L/2&&(v-=q.L),v<-q.L/2&&(v+=q.L),v<-45||v>140)continue;let x=Math.hypot(p.p.x-A.x,p.p.z-A.z);qr.push([x,p])}qr.sort((m,p)=>m[0]-p[0]);let y=qr.length>f?qr[f][0]:200;for(let m=0;m<f;m++){let p=Ql[m],v=qr[m];if(!v){p.intensity=0;continue}let x=v[1];p.position.copy(x.p),p.target.position.set(x.p.x,x.p.y-10,x.p.z),p.color.copy(x.col);let _=Et((y-v[0])/25,0,1);p.intensity=(x.tunnel?50:170)*_*e.lamps,p.distance=x.tunnel?18:42,p.angle=x.tunnel?1.2:1.05}}else Ql.forEach(g=>g.intensity=0);ke.blink&&ke.mats.aviation.color.setRGB(1,.08,.04).multiplyScalar(performance.now()/1e3%1.6<.8?3*(.3+vi.night):.15),pt.waterN.offset.x+=i*.004,pt.waterN.offset.y+=i*.0025,sn.mat.uniforms.uTime.value+=i,sn.mesh.position.copy(vt.position),sn.mesh.scale.setScalar(vt.far*.9),ec&&(ec.uniforms.uAb.value=Math.min(1,Math.hypot(A.vx,A.vz)/60)*.025)}function If(){let i=Ue.lap;i.t=0,i.running=!1,i.sec=[],i.cp=0,i.best=ws.get("best_"+(Be.traffic?"t":"n"),null),i.bestSec=ws.get("bestsec_"+(Be.traffic?"t":"n"),[]);let e=Ue.drift;if(e.cur=0,e.mul=1,e.t=0,e.total=0,e.best=ws.get("driftbest",0),Be.mode==="ta")Ss(q.L-140,q.laneCenter(q.idxOf(q.L-140),0));else if(q.LOT){let t=Mt.find("A",-52,-12).pts,n=Xe(t[0][0],t[1][0],.25),s=Xe(t[0][1],t[1][1],.25),r=q.project(n,s,q.LOT.ring[0],{i:0,f:0,s:0,d:0,y:0});Ss(r.s,r.d),A.psi=Math.atan2(t[1][0]-t[0][0],t[1][1]-t[0][1]),A.inLot=!0,A.y=q.LOT.y}else{let t=q.PAS.find(n=>n.id===Be.pa);if(t){let n=t.sA-2,s=q.idxOf(n);Ss(n,-q.W[s]/2-5.7)}else Ss(30,q.laneCenter(q.idxOf(30),0))}Ue.prevS=A.s,Ue.zone=-1,Ue.time=0,Qo()}function f0(i){Ue.time+=i;let e=A.s,t=Ue.prevS;Ue.prevS=e;let n=t>q.L-80&&e<80,s=e>q.L-80&&t<80,r=Math.hypot(A.vx,A.vz),o=q.ZN[A.ti];o!==Ue.zone&&(Ue.zone=o,Ye("zone").textContent=$r[o].name+"\u3000"+$r[o].limit+"km/h");let a=Math.sin(A.psi)*q.T[A.ti*3]+Math.cos(A.psi)*q.T[A.ti*3+2],l=A.inLot||q.LOT&&q.ZN[A.ti]===5||A.d<-q.W[A.ti]/2-.5&&q.PADL[A.ti]>1;Ue.wrong=a<-.4&&A.u>4&&!l?Ue.wrong+i:0,Ue.wrong>1.2&&Ue.msgT<=0&&Kt("\u9006\u8D70\u3057\u3066\u3044\u307E\u3059","#ff5b4b",1);let c=Ue.lap;if(Be.mode==="ta"&&(c.running&&(c.t+=i),n&&(c.running&&c.cp>=2?(c.sec[2]=c.t-(c.sec[0]+c.sec[1]),c.last=c.t,c.best==null||c.t<c.best?(c.best=c.t,ws.set("best_"+(Be.traffic?"t":"n"),c.best),c.bestSec=c.sec.slice(),ws.set("bestsec_"+(Be.traffic?"t":"n"),c.bestSec),Kt("\u30D9\u30B9\u30C8\u30E9\u30C3\u30D7 "+_i(c.t),"#ffb347",3)):Kt("\u30E9\u30C3\u30D7 "+_i(c.t),"#fff",2.5)):c.running||Kt("\u30BF\u30A4\u30E0\u8A08\u6E2C\u958B\u59CB","#ffb347"),c.running=!0,c.t=0,c.cp=0,c.sec=[]),s&&(c.running=!1),c.running)){let f=[q.L/3,q.L*2/3];if(c.cp<2&&e>f[c.cp]&&e<f[c.cp]+200){let g=c.t-(c.cp?c.sec[0]:0);c.sec[c.cp]=g;let y=c.bestSec[c.cp],m=c.bestSec.length===3?c.bestSec.slice(0,c.cp+1).reduce((p,v)=>p+v,0):null;if(m!=null){let p=c.t-m;Kt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+(p>=0?"+":"\u2212")+Math.abs(p).toFixed(2),p<0?"#5bff9a":"#ff8a7a")}else Kt("\u30BB\u30AF\u30BF\u30FC"+(c.cp+1)+"\u3000"+_i(c.t),"#fff");c.cp++}}let h=Ue.drift,u=Math.abs(A.beta)*180/Math.PI;if(u>11&&r>8&&A.u>0)h.idle=0,h.t+=i,h.cur+=i*(u-8)*Math.min(r*3.6,160)*.06*h.mul,h.mul=Math.min(5,1+Math.floor(h.t/2)*.5);else if(h.cur>0&&(h.idle+=i,h.idle>.9)){let f=Math.round(h.cur);Be.mode==="drift"&&(h.total+=f,f>h.best&&(h.best=f,ws.set("driftbest",f)),f>50&&Kt("+"+f.toLocaleString()+" pt","#ffb347",1.4)),h.cur=0,h.mul=1,h.t=0}}var It={pts:[],minX:0,minZ:0,sc:1};function Hv(){let i=1e9,e=-1e9,t=1e9,n=-1e9;for(let r=0;r<q.n;r+=10){let o=q.P[r*3],a=q.P[r*3+2];i=Math.min(i,o),e=Math.max(e,o),t=Math.min(t,a),n=Math.max(n,a)}let s=340/Math.max(e-i,n-t);It.sc=s,It.ox=190-(i+e)/2*s,It.oz=190-(t+n)/2*s;for(let r=0;r<q.n;r+=6)It.pts.push([q.P[r*3]*s+It.ox,q.P[r*3+2]*s+It.oz,q.ZN[r]])}function kv(){let i=Ye("map"),e=i.getContext("2d");e.clearRect(0,0,380,380),e.lineCap="round",e.lineJoin="round",e.lineWidth=12,e.strokeStyle="rgba(0,0,0,.6)",e.beginPath(),It.pts.forEach((o,a)=>a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.closePath(),e.stroke();let t=["#cfd5da","#9fc1e0","#7fd1ff","#cfd5da"];e.lineWidth=6;for(let o=1;o<It.pts.length;o++){let a=It.pts[o-1],l=It.pts[o];e.strokeStyle=t[l[2]],e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(l[0],l[1]),e.stroke()}let n=It.pts[0];e.fillStyle="#fff",e.fillRect(n[0]-2,n[1]-9,4,18),e.fillStyle="#1f5fbf",e.strokeStyle="#fff",e.lineWidth=1.5;for(let o of q.PAS){let a=q.at(o.c,-14);e.fillRect(a.x*It.sc+It.ox-6,a.z*It.sc+It.oz-6,12,12),e.strokeRect(a.x*It.sc+It.ox-6,a.z*It.sc+It.oz-6,12,12)}for(let o of Se.peers.values())e.fillStyle="#5bc0ff",e.beginPath(),e.arc(o.x*It.sc+It.ox,o.z*It.sc+It.oz,6,0,7),e.fill(),e.strokeStyle="#000",e.stroke();if(Be.traffic){e.fillStyle="rgba(255,255,255,.75)";for(let o of Yn.cars)o.active&&(e.beginPath(),e.arc(o.x*It.sc+It.ox,o.z*It.sc+It.oz,3.2,0,7),e.fill())}let s=A.x*It.sc+It.ox,r=A.z*It.sc+It.oz;e.save(),e.translate(s,r),e.rotate(-A.psi+Math.PI),e.fillStyle="#ffb347",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-12),e.lineTo(8,9),e.lineTo(0,5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore()}function Gv(){let i=Ye("meter"),e=i.getContext("2d"),t=520,n=260,s=270,r=230;e.clearRect(0,0,t,t),e.fillStyle="rgba(6,8,10,.82)",e.beginPath(),e.arc(n,s,r,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=3,e.stroke();let o=St.redline,a=Math.ceil((o+900)/1e3)*1e3,l=a<=4e3?100:250,c=Math.PI*.75,h=Math.PI*2.25,u=y=>c+(h-c)*(y/a);e.strokeStyle="#d62a20",e.lineWidth=18,e.beginPath(),e.arc(n,s,r-28,u(o),u(a)),e.stroke();for(let y=0;y<=a;y+=l){let m=u(y),p=y%1e3===0,v=p?30:14;e.strokeStyle=y>=o?"#ff5b4b":"#e8e8e2",e.lineWidth=p?5:2.5,e.beginPath(),e.moveTo(n+Math.cos(m)*(r-18),s+Math.sin(m)*(r-18)),e.lineTo(n+Math.cos(m)*(r-18-v),s+Math.sin(m)*(r-18-v)),e.stroke(),p&&(e.fillStyle="#e8e8e2",e.font='700 30px "Chakra Petch",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(y/1e3,n+Math.cos(m)*(r-72),s+Math.sin(m)*(r-72)))}e.fillStyle="rgba(232,232,226,.6)",e.font='600 18px "Chakra Petch",sans-serif',e.fillText("\xD71000 r/min",n,s+62);let d=u(Et(A.rpm,0,a));e.strokeStyle="#ffb347",e.lineWidth=7,e.shadowColor="rgba(255,150,40,.8)",e.shadowBlur=14,e.beginPath(),e.moveTo(n-Math.cos(d)*26,s-Math.sin(d)*26),e.lineTo(n+Math.cos(d)*(r-30),s+Math.sin(d)*(r-30)),e.stroke(),e.shadowBlur=0,e.fillStyle="#222",e.beginPath(),e.arc(n,s,20,0,7),e.fill();let f=Math.round(Math.hypot(A.vx,A.vz)*3.6);e.fillStyle="#fff",e.font='700 84px "Chakra Petch",sans-serif',e.textAlign="center",e.fillText(f,n,s+128),e.font='600 22px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText("km/h",n,s+176);let g=A.gear===0?"R":A.gear===1?"N":String(A.gear-1);e.fillStyle=A.rpm>o*.93?"#ff5b4b":"#ffb347",e.font='700 64px "Chakra Petch",sans-serif',e.fillText(g,n+118,s-56),e.font='600 18px "Chakra Petch",sans-serif',e.fillStyle="rgba(255,255,255,.6)",e.fillText(Be.trans.toUpperCase(),n+118,s-12),it.lightsOn&&(e.fillStyle="#5bc0ff",e.fillText("LIGHT",n-118,s-12)),A.hb>.5&&(e.fillStyle="#ff5b4b",e.fillText("(P)",n-118,s-40))}function Vv(){let i=Ye("tl"),e=Math.hypot(A.vx,A.vz)*3.6,t=Ue.drift,n=Ue.lap,s="";Be.mode==="ta"?(s+=`<div class="lbl">\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF${Be.traffic?"\uFF08\u4EA4\u901A\u3042\u308A\uFF09":""}</div><div class="big num">${n.running?_i(n.t):"--:--.---"}</div>`,s+=`<div class="row"><span>\u30D9\u30B9\u30C8</span><span class="num">${_i(n.best)}</span></div><div class="row"><span>\u524D\u5468</span><span class="num">${_i(n.last)}</span></div>`,s+=`<div class="row"><span>\u30BB\u30AF\u30BF\u30FC</span><span class="num">${n.cp+(n.running?1:0)}/3</span></div>`):Be.mode==="drift"?(s+=`<div class="lbl">\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1</div><div class="big num">${t.total.toLocaleString()} pt</div>`,s+=`<div class="row"><span>\u6700\u9AD8</span><span class="num">${t.best.toLocaleString()} pt</span></div><div class="row"><span>\u89D2\u5EA6</span><span class="num">${(Math.abs(A.beta)*57.3).toFixed(0)}\xB0</span></div>`):(s+=`<div class="lbl">\u30D5\u30EA\u30FC\u8D70\u884C</div><div class="big num">${(A.dist/1e3).toFixed(2)} km</div>`,s+=`<div class="row"><span>\u8D70\u884C\u6642\u9593</span><span class="num">${_i(Ue.time).slice(0,-2)}</span></div>`,s+=`<div class="row"><span>\u6A2AG</span><span class="num">${(Math.abs(A.ay)/9.81).toFixed(2)} G</span></div>`),Tn.cur&&Tn.cur.me&&!Tn.cur.done&&Date.now()+Se.offset>Tn.cur.startAt&&(s=`<div class="lbl">\u30EC\u30FC\u30B9\uFF08${Tn.cur.grid.length}\u53F0\uFF09</div><div class="big num">${_i(Tn.cur.t)}</div><div class="row"><span>\u5468\u56DE</span><span class="num">${Math.max(0,Math.min(Tn.cur.cross,Tn.cur.laps))} / ${Tn.cur.laps}</span></div>`+s.replace(/<div class="lbl">.*?<\/div><div class="big num">.*?<\/div>/,"")),ii&&Se.chips!=null&&(s+=`<div class="row"><span>\u30C1\u30C3\u30D7</span><span class="num">${ql(Se.chips)}</span></div>`),Se.roomState==="in"&&(s+=`<div class="row"><span>\u90E8\u5C4B</span><span class="num">${Se.peers.size+1}\u4EBA</span></div>`),i.innerHTML=s;let r=Ye("drift");t.cur>5&&(Be.mode==="drift"||Be.mode==="free")?(r.style.opacity=1,r.children[0].textContent=Math.round(t.cur).toLocaleString(),r.children[1].textContent="x"+t.mul.toFixed(1)+"\u3000"+(Math.abs(A.beta)*57.3).toFixed(0)+"\xB0"):r.style.opacity=0}var ff=[{k:"mode",t:"\u30E2\u30FC\u30C9",o:[["free","\u30D5\u30EA\u30FC\u8D70\u884C"],["ta","\u30BF\u30A4\u30E0\u30A2\u30BF\u30C3\u30AF"],["drift","\u30C9\u30EA\u30D5\u30C8\u8A55\u4FA1"]]},{k:"course",t:"\u30B3\u30FC\u30B9",o:Object.entries(Zo).map(([i,e])=>[i,e.name.replace(/（.*）/,"")+" "+e.km+"km"])},{k:"pa",t:"\u30B9\u30BF\u30FC\u30C8\u5730\u70B9",o:null},{k:"tod",t:"\u6642\u9593\u5E2F",o:[["day","\u663C"],["dusk","\u5915\u65B9"],["night","\u591C"]]},{k:"traffic",t:"\u4E00\u822C\u8ECA\uFF08CPU\uFF09",o:[[!0,"\u3042\u308A"],[!1,"\u306A\u3057\uFF08\u8CB8\u3057\u5207\u308A\uFF09"]]},{k:"trans",t:"\u30DF\u30C3\u30B7\u30E7\u30F3",o:[["at","AT"],["mt","MT\uFF08E/Q\uFF09"]]},{k:"assist",t:"\u30AB\u30A6\u30F3\u30BF\u30FC\u30A2\u30B7\u30B9\u30C8",o:[[!0,"ON"],[!1,"OFF"]]},{k:"quality",t:"\u753B\u8CEA",o:[["low","\u4F4E\uFF08iPad\uFF09"],["mid","\u4E2D"],["high","\u9AD8"]]},{k:"sound",t:"\u30B5\u30A6\u30F3\u30C9",o:[[!0,"ON"],[!1,"OFF"]]}];function bs(){ws.set("settings",Be)}function Lf(){for(let i of["opts","opts2"]){let e=Ye(i);if(e){for(let t of ff)t.k==="pa"&&(t.o=[["start","\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3"],...q.PAS.map(n=>[n.id,n.name])]);e.innerHTML=ff.map(t=>`<div class="opt"><div class="t">${t.t}</div><div class="seg">${t.o.map(([n,s],r)=>`<button data-k="${t.k}" data-i="${r}" class="${Be[t.k]===n?"sel":""}">${s}</button>`).join("")}</div></div>`).join(""),e.onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=ff.find(a=>a.k===n.dataset.k),r=s.o[+n.dataset.i][0],o=Be[s.k];if(Be[s.k]=r,bs(),Lf(),s.k==="tod"&&(Ue.lightsManual=null,Jo()),s.k==="quality"&&o!==r&&(Rf(),Kt("\u5EFA\u7269\u306E\u91CF\u306F\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u53CD\u6620\u3055\u308C\u307E\u3059","#fff",2.5)),s.k==="traffic"&&Qo(),s.k==="course"&&o!==r){Kt("\u30B3\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u307E\u3059\u2026","#fff",3),setTimeout(()=>location.reload(),300);return}(s.k==="pa"||s.k==="mode")&&Ue.state==="pause"&&Kt("\u300C\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u3084\u308A\u76F4\u3059\u300D\u3067\u53CD\u6620","#fff",2),s.k==="sound"&&vn.setMute(!r),s.k==="trans"&&r==="at"&&A.gear<2&&(A.gear=2)}}}}function $s(i){i&&Ue.state!=="run"||!i&&Ue.state!=="pause"||(Ue.state=i?"pause":"run",Ye("menu").style.display=i?"flex":"none",Ye("mtitle").textContent=i?"\u30DD\u30FC\u30BA":"\u9996\u90FD\u9AD8\u30CA\u30A4\u30C8\u30E9\u30F3",Ye("start").textContent=i?"\u518D\u958B":"\u8D70\u308A\u51FA\u3059",Ye("restart").hidden=!i,Ye("photobtn").hidden=!i,i&&Sf(),vn.ctx&&!Se.peers.size&&(i?vn.ctx.suspend():vn.ctx.resume()))}function oc(i){if(Ue.state==="pause"){$s(!1);return}vn.init(),vn.setMute(!Be.sound),Ye("menu").style.display="none",Ye("hud").classList.add("on"),vt.clearViewOffset(),$p&&(Ye("touch").classList.add("on"),document.body.classList.add("tm")),i!==!0?If():Qo(),Ue.state="run",Yt.init=!1,Kt(Be.mode==="ta"?"\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u3092\u901A\u904E\u3067\u8A08\u6E2C\u958B\u59CB":Be.mode==="drift"?"\u6ED1\u3089\u305B\u3066\u30DD\u30A4\u30F3\u30C8\u3092\u7A3C\u3052":"\u9996\u90FD\u9AD8\u3078\u3088\u3046\u3053\u305D","#fff",2.5);try{bf.focus()}catch{}}function nc(){let i=innerWidth,e=innerHeight;rn.setSize(i,e,!1),vt.aspect=i/e,vt.updateProjectionMatrix(),An&&(An.setPixelRatio(rn.getPixelRatio()),An.setSize(i,e)),Qr&&(Qr.mat.uniforms.uScale.value=sc.mat.uniforms.uScale.value=e*rn.getPixelRatio()/2)}addEventListener("resize",nc);var Yp=performance.now(),Xl=60,Vl=0;function d0(i){requestAnimationFrame(d0);let e=Math.min(.05,(i-Yp)/1e3);if(Yp=i,Xl=Xe(Xl,1/Math.max(e,.001),.05),Ue.state==="run"){let t=Uv(e);bv()&&(t={thr:t.thr,brk:0,hb:1,steer:0,analog:!0});let n=Math.ceil(e/(1/240)),s=e/n;for(let o=0;o<n;o++)n0(s,t);i0(),Sv(),a0(e);let r=Ue.prevS;f0(e),wv(e,r>q.L-80&&A.s<80),Ue.msgT>0&&(Ue.msgT-=e,Ue.msgT<=0&&(Ye("msg").style.opacity=0))}else Ue.state==="pause"&&!Se.peers.size&&(e=0);it&&Vl<=0&&(Ye("t_light").classList.toggle("lit",!!it.lightsOn),Ye("p_light").classList.toggle("lit",!!it.lightsOn)),Ue.state!=="loading"&&(Ue.state!=="run"&&Ue.msgT>0&&(Ue.msgT-=e,Ue.msgT<=0&&(Ye("msg").style.opacity=0)),vv(e),Mv(e),Fv(e),Bv(e),zv(e),Qr.update(e,-.4),sc.update(e,9.8),vn.update(e,vi.tunnelF),Vl-=e,Ue.state==="run"&&Vl<=0&&(Vl=1/30,Gv(),Vv(),kv(),Ye("fps").textContent=Math.round(Xl)+" fps"),An?An.render():rn.render(Jt,vt))}async function Wv(){try{ys(.05),await Xs(),w_(),R_(),ys(.15),await Xs();let i=new bt;if(Jt.add(i),C_(i),ys(.35),await Xs(),P_(i),ys(.5),await Xs(),D_(i),N_(i),ys(.7),await Xs(),ke.lamps.sort((e,t)=>e.s-t.s),U_(),Ev(),await iv(),ys(.75),Jl){let e=document.createElement("div");e.textContent="\u8ECA\u306E3D\u30E2\u30C7\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08"+Jl+"\uFF09",e.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:99;background:rgba(160,20,20,.85);color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:6px;max-width:90vw",document.body.appendChild(e),setTimeout(()=>e.remove(),15e3)}Zr($o(Be.car)?Be.car:"ae",Be.paint,!0),Qr=new tc(500,null,!1),sc=new tc(300,null,!0),Rv(),Ss(30,q.laneCenter(q.idxOf(30),0)),fv(Es.high.traffic),ys(.85),await Xs(),Hv(),Iv(),Lv(),Rf(),Jo(),Ye("tlen").textContent=(q.L/1e3).toFixed(1),Ye("cname").textContent=Zo[hi].name,Sf(),Se.listeners.push(()=>{ii&&Se.status==="online"&&it&&it.id!==Be.car&&$o(Be.car)&&Zr(Be.car,Be.paint,!0),Sf()}),mv(),rn.compile(Jt,vt),ys(1),await Xs(),Ye("loading").style.display="none",Ue.state="menu",Ye("start").onclick=()=>oc(),Ye("restart").onclick=()=>{$s(!1),If()},document.querySelectorAll(".tabs button").forEach(e=>e.onclick=()=>Xv(e.dataset.tab)),ii||(Ye("tabonline").textContent="\u307F\u3093\u306A\u3067\u8D70\u308B"),requestAnimationFrame(d0),window.__ready=!0}catch(i){Ye("err").textContent="\u30A8\u30E9\u30FC: "+i.message+`
`+(i.stack||""),console.error(i)}}window.addEventListener("error",i=>{let e=Ye("err");e&&(e.textContent+=`
`+i.message)});window.__GAME={enterPhoto:rc,takeShot:Cf,PHOTO:yt,car:A,GAME:Ue,S:Be,TR:q,NET:Se,switchCar:Zr,CARS:Zs,joinRoom:Af,sendDrive:jr,RACE:Tn,camera:vt,renderer:rn,scene:Jt,PCARf:()=>it,startGame:oc,applyTOD:Jo,applyQuality:Rf,KEYS:_n,placeCarAt:Ss,stepCar:n0,autoShift:i0,updateTraffic:a0,updateMode:f0,resetMode:If,setTod:i=>{Be.tod=i,Jo()},fps:()=>Xl};var Kp={get car(){return Be.car},get paint(){return Be.paint}},Wl=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ql=i=>i==null?"\u2014":Math.floor(i).toLocaleString("ja-JP");function Zr(i,e=0,t){$o(i)||(i="ae");let n=Wi(i).look;if(e=Et(e|0,0,n.paints.length-1),(!t||$o(Be.car))&&(Be.car=i,Be.paint=e,bs()),it&&it.id===i){gf(it.M.paint,n,e),Se.roomState==="in"&&jr({type:"meta",car:i,paint:e});return}let s=Math.hypot(A.vx,A.vz);it&&t0(it),it=Ef(i,e),Jt.add(it.root),cv(i),s>1&&(A.wr=A.wf=A.u/St.rw,A.gear=Math.min(A.gear,St.gears.length-1)),c0(),it.lightsAuto=ea[Be.tod].night>.3,Se.roomState==="in"&&jr({type:"meta",car:i,paint:e})}function Xv(i){document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e.dataset.tab===i));for(let e of["run","garage","online"])Ye("p_"+e).hidden=e!==i}function qv(i){let e=i.spec,t=0;for(let s=1e3;s<=e.redline;s+=100){let r=(()=>{let o=e.torque;for(let a=1;a<o.length;a++)if(s<o[a][0])return Xe(o[a-1][1],o[a][1],(s-o[a-1][0])/(o[a][0]-o[a-1][0]));return o[o.length-1][1]})();t=Math.max(t,r*s/9549)}let n=e.drive[0]>0&&e.drive[1]>0?"4WD":e.drive[0]>0?"FF":i.look.kind==="bus"?"RR":e.wd<.5?"MR":"FR";return`\u7D04${Math.round(t*1.36)}PS\u30FB${Math.round(e.m).toLocaleString("ja-JP")}kg\u30FB${n}\u30FB${e.gears.length-2}\u901F`}function Yl(){let i=Ye("wallet");ii?Se.status==="online"&&Se.joined?i.innerHTML=`<span>\u30AB\u30B8\u30CE\u306E\u6B8B\u9AD8</span><span class="num">${ql(Se.chips)}</span>`:Se.status==="online"?i.innerHTML='<span class="note">\u307E\u3060\u30AB\u30B8\u30CE\u306B\u53C2\u52A0\u3057\u3066\u306A\u3044\u3088\u3002<a href="./" style="color:#ffb347">\u30AB\u30B8\u30CE\u306E\u30DA\u30FC\u30B8</a>\u3067\u53C2\u52A0\u3059\u308B\u3068\u8ECA\u3092\u8CB7\u3048\u308B\u3002</span>':i.innerHTML='<span class="note">\u8ECA\u3092\u8CB7\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u306D\uFF08\u300C\u307F\u3093\u306A\u3067\u8D70\u308B\u300D\u30BF\u30D6\uFF09\u3002</span>':i.innerHTML='<span class="note">\u3053\u306E\u7248\u306F\u5168\u90E8\u306E\u8ECA\u3092\u8A66\u4E57\u3067\u304D\u308B\u3002\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u7248\u3067\u306F\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8CFC\u5165\u3002</span>',Ye("garage").innerHTML=Zs.map(e=>{let t=$o(e.id),n=Be.car===e.id,s;n?s='<span class="price">\u904B\u8EE2\u4E2D</span>':t?s=`<button data-sel="${e.id}">${ii?"\u4E57\u308B":"\u8A66\u4E57"}</button>`:s=`<span class="price">${ql(e.price)} \u30C1\u30C3\u30D7</span><button class="buy" data-buy="${e.id}" ${Se.status==="online"&&Se.joined&&Se.chips>=e.price?"":"disabled"}>\u8CB7\u3046</button>`;let r=n?`<div class="paints">${e.look.paints.map((o,a)=>`<button data-paint="${a}" class="${Be.paint===a?"sel":""}" aria-label="${Wl(o.n)}" title="${Wl(o.n)}" style="background:linear-gradient(#${o.top.toString(16).padStart(6,"0")} 55%,#${o.bot.toString(16).padStart(6,"0")} 55%)"></button>`).join("")}</div>`:"";return`<div class="gcar${n?" cur":""}"><b>${Wl(e.name)}</b><div class="act">${t&&ii&&e.price>0&&!n?'<span class="note">\u6240\u6301</span>':""}${s}</div><div class="sub">${Wl(e.sub)}</div><div class="sp">${qv(e)}</div>${r}</div>`}).join(""),Ye("garage").onclick=async e=>{let t=e.target.closest("button");if(t){if(t.dataset.sel)Zr(t.dataset.sel,0),Yl();else if(t.dataset.paint!=null)Zr(Be.car,+t.dataset.paint),Yl();else if(t.dataset.buy){let n=Wi(t.dataset.buy);if(t.dataset.confirm!=="1"){t.dataset.confirm="1",t.textContent=ql(n.price)+" \u3067\u8CB7\u3046\uFF1F";return}t.disabled=!0,t.textContent="\u8CFC\u5165\u4E2D\u2026";try{await gv(n.id),Zr(n.id,0),Kt(n.name+" \u3092\u8CB7\u3063\u305F\uFF01","#ffb347",2.5)}catch(s){Kt(String(s.message||s).slice(0,40),"#ff8a7a",2.5)}Yl()}}}}function p0(){let i=Ye("online");if(!ii){i.innerHTML='<p class="note">\u53CB\u9054\u3068\u4E00\u7DD2\u306B\u8D70\u308B\u6A5F\u80FD\u306F\u3001\u4EF2\u9593\u5185\u30AB\u30B8\u30CE\u306E\u30B5\u30A4\u30C8\u306B\u7F6E\u3044\u305F\u7248\uFF08Google\u30ED\u30B0\u30A4\u30F3\u30FB\u540C\u3058\u90E8\u5C4B\u306B\u5165\u308B\uFF09\u3067\u4F7F\u3048\u308B\u3088\u3002\u3053\u306E\u7248\u306F1\u4EBA\u7528\u3002</p>';return}i.innerHTML="";let e=document.createElement("div");e.className="orow";let t=document.createElement("span");t.className="note",Se.status==="loading"?t.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026":Se.status==="error"?t.textContent=Se.err||"\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u63A5\u7D9A\u3067\u304D\u306A\u3044":Se.user?t.textContent=Se.status==="online"?"\u30ED\u30B0\u30A4\u30F3\u4E2D\uFF1A"+(Se.name||Se.user.displayName||""):"\u63A5\u7D9A\u4E2D\u2026":t.textContent="Google\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u30AB\u30B8\u30CE\u306E\u30C1\u30C3\u30D7\u3067\u8ECA\u3092\u8CB7\u3048\u3066\u3001\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u3067\u8D70\u308C\u308B\u3002",e.appendChild(t);let n=document.createElement("button");if(n.className="ob"+(Se.user?"":" pri"),n.textContent=Se.user?"\u30ED\u30B0\u30A2\u30A6\u30C8":"Google\u3067\u30ED\u30B0\u30A4\u30F3",n.onclick=async()=>{try{Se.user?await Se.logout():await Se.login()}catch{Kt("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u306A\u304B\u3063\u305F","#ff8a7a")}},Se.status!=="loading"&&Se.status!=="error"&&e.appendChild(n),i.appendChild(e),!Se.user||Se.status!=="online")return;let s=document.createElement("div");s.className="orow";let r=document.createElement("input");r.value=Be.room,r.maxLength=16,r.setAttribute("aria-label","\u90E8\u5C4B\u306E\u540D\u524D"),r.placeholder="\u90E8\u5C4B\u306E\u540D\u524D\uFF08\u82F1\u6570\u5B57\uFF09";let o=document.createElement("button");o.className="ob pri",o.textContent=Se.room?"\u90E8\u5C4B\u3092\u51FA\u308B":"\u4E00\u7DD2\u306B\u8D70\u308B\uFF08\u52DD\u8CA0\u306A\u3057\uFF09",o.onclick=()=>{if(Se.room){jl();return}let h=r.value.trim();if(!/^[A-Za-z0-9_-]{1,16}$/.test(h)){Kt("\u90E8\u5C4B\u306E\u540D\u524D\u306F\u82F1\u6570\u5B5716\u6587\u5B57\u307E\u3067","#ff8a7a");return}Be.room=h,bs(),Af(h),Be.mode!=="free"&&(Be.mode="free",bs()),oc()},s.append(r,o),i.appendChild(s);let a=document.createElement("p");a.className="note",a.textContent=Se.room?Se.roomState==="in"?`\u90E8\u5C4B\u300C${Se.room}\u300D\u3067\u4E00\u7DD2\u306B\u8D70\u3063\u3066\u308B\uFF08${Se.peers.size+1}\u4EBA\uFF09\u3002\u52DD\u8CA0\u306F\u306A\u3057\u3001\u597D\u304D\u306B\u6D41\u3057\u3066OK\u3002`:"\u90E8\u5C4B\u306B\u63A5\u7D9A\u4E2D\u2026":"\u53CB\u9054\u3068\u540C\u3058\u90E8\u5C4B\u306E\u540D\u524D\u3092\u5165\u308C\u3066\u300C\u4E00\u7DD2\u306B\u8D70\u308B\u300D\u3002\u52DD\u8CA0\u306A\u3057\u3067\u540C\u3058\u9996\u90FD\u9AD8\u3092\u6D41\u305B\u308B\u3002",i.appendChild(a);let l=document.createElement("div");l.className="orow";let c=document.createElement("span");c.className="note",c.textContent="\u53CB\u9054\u306E\u8ECA\u3068";for(let[h,u]of[[!1,"\u3076\u3064\u304B\u308B"],[!0,"\u3059\u308A\u629C\u3051\u308B"]]){let d=document.createElement("button");d.className="ob"+(Be.ghost===h?" pri":""),d.textContent=u,d.onclick=()=>{Be.ghost=h,bs(),p0()},c.after,l.appendChild(d)}if(l.prepend(c),i.appendChild(l),Se.roomState==="in"){let h=document.createElement("div");h.className="plist";let u=document.createElement("div"),d=document.createElement("span");d.textContent=(Se.name||"\u3042\u306A\u305F")+"\uFF08\u3042\u306A\u305F\uFF09";let f=document.createElement("span");f.textContent=Wi(Be.car).name,u.append(d,f),h.appendChild(u);for(let x of Se.peers.values()){let _=document.createElement("div"),T=document.createElement("span");T.textContent=x.name;let w=document.createElement("span");w.textContent=Wi(x.car).name,_.append(T,w),h.appendChild(_)}i.appendChild(h);let g=document.createElement("p");g.className="note",g.style.marginTop="14px",g.textContent="\u30EC\u30FC\u30B9\u3082\u3057\u305F\u304F\u306A\u3063\u305F\u3089\uFF08\u3084\u3089\u306A\u304F\u3066\u3082OK\uFF09",i.appendChild(g);let y=document.createElement("div");y.className="orow";let m=document.createElement("select");m.setAttribute("aria-label","\u5468\u56DE\u6570");for(let x of[1,2,3]){let _=document.createElement("option");_.value=x,_.textContent=x+"\u5468",Be.laps===x&&(_.selected=!0),m.appendChild(_)}m.onchange=()=>{Be.laps=+m.value,bs()};let p=document.createElement("button");p.className="ob pri",p.textContent="\u30EC\u30FC\u30B9\u3092\u59CB\u3081\u308B",p.onclick=()=>{jr({type:"race",laps:Be.laps})},y.append(m,p),i.appendChild(y);let v=document.createElement("p");v.className="note",v.textContent="\u90E8\u5C4B\u306E\u5168\u54E1\u304C\u30B9\u30BF\u30FC\u30C8\u30E9\u30A4\u30F3\u624B\u524D\u306B\u4E26\u3093\u3067\u30016\u79D2\u5F8C\u306B\u30B9\u30BF\u30FC\u30C8\u3002\u4E00\u822C\u8ECA\u306E\u6D41\u308C\u306F\u4EBA\u306B\u3088\u3063\u3066\u9055\u3046\u306E\u3067\u3001\u30EC\u30FC\u30B9\u306F\u300C\u4E00\u822C\u8ECA\u306A\u3057\u300D\u304C\u304A\u3059\u3059\u3081\u3002",i.appendChild(v)}}function Sf(){Lf(),Yl(),p0()}Wv();
