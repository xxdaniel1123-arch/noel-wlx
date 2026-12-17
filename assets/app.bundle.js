var N2=0,wm=1,D2=2;var ag=1,U2=2,Fs=3,xr=0,_i=1,Yn=2;var ms=0,Ja=1,vn=2,Tm=3,Am=4,O2=5,qr=100,F2=101,B2=102,Rm=103,Cm=104,k2=200,z2=201,H2=202,G2=203,Sd=204,Ed=205,V2=206,W2=207,X2=208,$2=209,q2=210,Y2=211,j2=212,Z2=213,K2=214,J2=0,Q2=1,ex=2,Ic=3,tx=4,nx=5,ix=6,sx=7,gf=0,rx=1,ax=2,vr=0,vf=1,_f=2,xf=3,ra=4,ox=5,yf=6;var og=300,to=301,no=302,wd=303,Td=304,fh=306,rl=1e3,Ai=1001,Ad=1002,hi=1003,Pm=1004;var Hu=1005;var Fi=1006,lx=1007;var al=1008;var _r=1009,cx=1010,hx=1011,Mf=1012,lg=1013,mr=1014,gr=1015,ts=1016,cg=1017,hg=1018,Zr=1020,ux=1021,es=1023,dx=1024,fx=1025,Kr=1026,io=1027,px=1028,ug=1029,mx=1030,dg=1031,fg=1033,Gu=33776,Vu=33777,Wu=33778,Xu=33779,Lm=35840,Im=35841,Nm=35842,Dm=35843,pg=36196,Um=37492,Om=37496,Fm=37808,Bm=37809,km=37810,zm=37811,Hm=37812,Gm=37813,Vm=37814,Wm=37815,Xm=37816,$m=37817,qm=37818,Ym=37819,jm=37820,Zm=37821,$u=36492,Km=36494,Jm=36495,gx=36283,Qm=36284,e0=36285,t0=36286;var Nc=2300,Dc=2301,qu=2302,n0=2400,i0=2401,s0=2402;var mg=3e3,Jr=3001,vx=3200,_x=3201,bf=0,xx=1,Bi="",qt="srgb",Gs="srgb-linear",Sf="display-p3",ph="display-p3-linear",Uc="linear",Zt="srgb",Oc="rec709",Fc="p3";var Ra=7680;var r0=519,yx=512,Mx=513,bx=514,gg=515,Sx=516,Ex=517,wx=518,Tx=519,Rd=35044,mh=35048;var a0="300 es",Cd=1035,zs=2e3,Bc=2001,yr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yu=Math.PI/180,Pd=180/Math.PI;function Hs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[t&255]+ni[t>>8&255]+ni[t>>16&255]+ni[t>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[n&63|128]+ni[n>>8&255]+"-"+ni[n>>16&255]+ni[n>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function $n(t,e,n){return Math.max(e,Math.min(n,t))}function Ax(t,e){return(t%e+e)%e}function ju(t,e,n){return(1-n)*t+n*e}function o0(t){return(t&t-1)===0&&t!==0}function Ld(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ks(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Kt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var _e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],v=s[3],m=s[6],y=s[1],x=s[4],T=s[7],I=s[2],D=s[5],L=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*v+o*x+l*D,r[6]=a*m+o*T+l*L,r[1]=c*_+h*y+u*I,r[4]=c*v+h*x+u*D,r[7]=c*m+h*T+u*L,r[2]=d*_+p*y+g*I,r[5]=d*v+p*x+g*D,r[8]=d*m+p*T+g*L,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=p*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Zu.makeScale(e,n)),this}rotate(e){return this.premultiply(Zu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Zu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new Lt;function vg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ol(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Rx(){let t=ol("canvas");return t.style.display="block",t}var l0={};function el(t){t in l0||(l0[t]=!0,console.warn(t))}var c0=new Lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),h0=new Lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ec={[Gs]:{transfer:Uc,primaries:Oc,toReference:t=>t,fromReference:t=>t},[qt]:{transfer:Zt,primaries:Oc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[ph]:{transfer:Uc,primaries:Fc,toReference:t=>t.applyMatrix3(h0),fromReference:t=>t.applyMatrix3(c0)},[Sf]:{transfer:Zt,primaries:Fc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(h0),fromReference:t=>t.applyMatrix3(c0).convertLinearToSRGB()}},Cx=new Set([Gs,ph]),Xt={enabled:!0,_workingColorSpace:Gs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Cx.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=ec[e].toReference,s=ec[n].fromReference;return s(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ec[t].primaries},getTransfer:function(t){return t===Bi?Uc:ec[t].transfer}};function Qa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ku(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ca,kc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ca===void 0&&(Ca=ol("canvas")),Ca.width=e.width,Ca.height=e.height;let i=Ca.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ca}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ol("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qa(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qa(n[i]/255)*255):n[i]=Qa(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Px=0,zc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Hs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ju(s[a].image)):r.push(Ju(s[a]))}else r=Ju(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ju(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?kc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lx=0,Ri=class t extends yr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ai,s=Ai,r=Fi,a=al,o=es,l=_r,c=t.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Hs(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Jr?qt:Bi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==og)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Ad:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Ad:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qt?Jr:mg}set encoding(e){el("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Jr?qt:Bi}};Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=og;Ri.DEFAULT_ANISOTROPY=1;var Vn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],v=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,T=(p+1)/2,I=(m+1)/2,D=(h+d)/4,L=(u+_)/4,W=(g+v)/4;return x>T&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=D/i,r=L/i):T>I?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=D/s,r=W/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=W/r),this.set(i,s,r,n),this}let y=Math.sqrt((v-g)*(v-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(v-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Id=class extends yr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Vn(0,0,e,n),this.scissorTest=!1,this.viewport=new Vn(0,0,e,n);let s={width:e,height:n,depth:1};i.encoding!==void 0&&(el("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Jr?qt:Bi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ri(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new zc(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Id{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Hc=class extends Ri{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nd=class extends Ri{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u;return}if(o===1){e[n+0]=d,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let v=1-o,m=l*d+c*p+h*g+u*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let I=Math.sqrt(x),D=Math.atan2(I,m*y);v=Math.sin(v*D)/I,o=Math.sin(o*D)/I}let T=o*y;if(l=l*v+d*T,c=c*v+p*T,h=h*v+g*T,u=u*v+_*T,v===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+h*u+l*p-c*d,e[n+1]=l*g+h*d+c*u-o*p,e[n+2]=c*g+h*p+o*d-l*u,e[n+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($n(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(u0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(u0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qu=new F,u0=new ns,Vs=class{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ki.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ki.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ki.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),nc.subVectors(this.max,Xo),Pa.subVectors(e.a,Xo),La.subVectors(e.b,Xo),Ia.subVectors(e.c,Xo),hr.subVectors(La,Pa),ur.subVectors(Ia,La),Gr.subVectors(Pa,Ia);let n=[0,-hr.z,hr.y,0,-ur.z,ur.y,0,-Gr.z,Gr.y,hr.z,0,-hr.x,ur.z,0,-ur.x,Gr.z,0,-Gr.x,-hr.y,hr.x,0,-ur.y,ur.x,0,-Gr.y,Gr.x,0];return!ed(n,Pa,La,Ia,nc)||(n=[1,0,0,0,1,0,0,0,1],!ed(n,Pa,La,Ia,nc))?!1:(ic.crossVectors(hr,ur),n=[ic.x,ic.y,ic.z],ed(n,Pa,La,Ia,nc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Is=[new F,new F,new F,new F,new F,new F,new F,new F],Ki=new F,tc=new Vs,Pa=new F,La=new F,Ia=new F,hr=new F,ur=new F,Gr=new F,Xo=new F,nc=new F,ic=new F,Vr=new F;function ed(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Vr.fromArray(t,r);let o=s.x*Math.abs(Vr.x)+s.y*Math.abs(Vr.y)+s.z*Math.abs(Vr.z),l=e.dot(Vr),c=n.dot(Vr),h=i.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ix=new Vs,$o=new F,td=new F,jn=class{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Ix.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let n=$o.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(td)),this.expandByPoint($o.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ns=new F,nd=new F,sc=new F,dr=new F,id=new F,rc=new F,sd=new F,Gc=class{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ns)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ns.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ns.copy(this.origin).addScaledVector(this.direction,n),Ns.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){nd.copy(e).add(n).multiplyScalar(.5),sc.copy(n).sub(e).normalize(),dr.copy(this.origin).sub(nd);let r=e.distanceTo(n)*.5,a=-this.direction.dot(sc),o=dr.dot(this.direction),l=-dr.dot(sc),c=dr.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nd).addScaledVector(sc,d),p}intersectSphere(e,n){Ns.subVectors(e.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Ns)!==null}intersectTriangle(e,n,i,s,r){id.subVectors(n,e),rc.subVectors(i,e),sd.crossVectors(id,rc);let a=this.direction.dot(sd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dr.subVectors(this.origin,e);let l=o*this.direction.dot(rc.crossVectors(dr,rc));if(l<0)return null;let c=o*this.direction.dot(id.cross(dr));if(c<0||l+c>a)return null;let h=-o*dr.dot(sd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class t{constructor(e,n,i,s,r,a,o,l,c,h,u,d,p,g,_,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,u,d,p,g,_,v)}set(e,n,i,s,r,a,o,l,c,h,u,d,p,g,_,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Na.setFromMatrixColumn(e,0).length(),r=1/Na.setFromMatrixColumn(e,1).length(),a=1/Na.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=p+g*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d+_*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=p*o-g,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;n[0]=l*h,n[4]=g*c-p,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=g*u+p,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*u+g,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nx,e,Dx)}lookAt(e,n,i){let s=this.elements;return wi.subVectors(e,n),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),fr.crossVectors(i,wi),fr.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),fr.crossVectors(i,wi)),fr.normalize(),ac.crossVectors(wi,fr),s[0]=fr.x,s[4]=ac.x,s[8]=wi.x,s[1]=fr.y,s[5]=ac.y,s[9]=wi.y,s[2]=fr.z,s[6]=ac.z,s[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],v=i[10],m=i[14],y=i[3],x=i[7],T=i[11],I=i[15],D=s[0],L=s[4],W=s[8],b=s[12],E=s[1],K=s[5],se=s[9],he=s[13],z=s[2],X=s[6],te=s[10],ce=s[14],le=s[3],oe=s[7],ue=s[11],me=s[15];return r[0]=a*D+o*E+l*z+c*le,r[4]=a*L+o*K+l*X+c*oe,r[8]=a*W+o*se+l*te+c*ue,r[12]=a*b+o*he+l*ce+c*me,r[1]=h*D+u*E+d*z+p*le,r[5]=h*L+u*K+d*X+p*oe,r[9]=h*W+u*se+d*te+p*ue,r[13]=h*b+u*he+d*ce+p*me,r[2]=g*D+_*E+v*z+m*le,r[6]=g*L+_*K+v*X+m*oe,r[10]=g*W+_*se+v*te+m*ue,r[14]=g*b+_*he+v*ce+m*me,r[3]=y*D+x*E+T*z+I*le,r[7]=y*L+x*K+T*X+I*oe,r[11]=y*W+x*se+T*te+I*ue,r[15]=y*b+x*he+T*ce+I*me,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],v=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+n*l*p-n*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+v*(+n*c*u-n*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-n*l*u+n*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],v=e[14],m=e[15],y=u*v*c-_*d*c+_*l*p-o*v*p-u*l*m+o*d*m,x=g*d*c-h*v*c-g*l*p+a*v*p+h*l*m-a*d*m,T=h*_*c-g*u*c+g*o*p-a*_*p-h*o*m+a*u*m,I=g*u*l-h*_*l-g*o*d+a*_*d+h*o*v-a*u*v,D=n*y+i*x+s*T+r*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return e[0]=y*L,e[1]=(_*d*r-u*v*r-_*s*p+i*v*p+u*s*m-i*d*m)*L,e[2]=(o*v*r-_*l*r+_*s*c-i*v*c-o*s*m+i*l*m)*L,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*L,e[4]=x*L,e[5]=(h*v*r-g*d*r+g*s*p-n*v*p-h*s*m+n*d*m)*L,e[6]=(g*l*r-a*v*r-g*s*c+n*v*c+a*s*m-n*l*m)*L,e[7]=(a*d*r-h*l*r+h*s*c-n*d*c-a*s*p+n*l*p)*L,e[8]=T*L,e[9]=(g*u*r-h*_*r-g*i*p+n*_*p+h*i*m-n*u*m)*L,e[10]=(a*_*r-g*o*r+g*i*c-n*_*c-a*i*m+n*o*m)*L,e[11]=(h*o*r-a*u*r-h*i*c+n*u*c+a*i*p-n*o*p)*L,e[12]=I*L,e[13]=(h*_*s-g*u*s+g*i*d-n*_*d-h*i*v+n*u*v)*L,e[14]=(g*o*s-a*_*s-g*i*l+n*_*l+a*i*v-n*o*v)*L,e[15]=(a*u*s-h*o*s+h*i*l-n*u*l-a*i*d+n*o*d)*L,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,v=a*u,m=o*u,y=l*c,x=l*h,T=l*u,I=i.x,D=i.y,L=i.z;return s[0]=(1-(_+m))*I,s[1]=(p+T)*I,s[2]=(g-x)*I,s[3]=0,s[4]=(p-T)*D,s[5]=(1-(d+m))*D,s[6]=(v+y)*D,s[7]=0,s[8]=(g+x)*L,s[9]=(v-y)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Na.set(s[0],s[1],s[2]).length(),a=Na.set(s[4],s[5],s[6]).length(),o=Na.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ji.copy(this);let c=1/r,h=1/a,u=1/o;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,n.setFromRotationMatrix(Ji),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=zs){let l=this.elements,c=2*r/(n-e),h=2*r/(i-s),u=(n+e)/(n-e),d=(i+s)/(i-s),p,g;if(o===zs)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Bc)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=zs){let l=this.elements,c=1/(n-e),h=1/(i-s),u=1/(a-r),d=(n+e)*c,p=(i+s)*h,g,_;if(o===zs)g=(a+r)*u,_=-2*u;else if(o===Bc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Na=new F,Ji=new hn,Nx=new F(0,0,0),Dx=new F(1,1,1),fr=new F,ac=new F,wi=new F,d0=new hn,f0=new ns,Vc=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin($n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return d0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return f0.setFromEuler(this),this.setFromQuaternion(f0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vc.DEFAULT_ORDER="XYZ";var Wc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ux=0,p0=new F,Da=new ns,Ds=new hn,oc=new F,qo=new F,Ox=new F,Fx=new ns,m0=new F(1,0,0),g0=new F(0,1,0),v0=new F(0,0,1),Bx={type:"added"},kx={type:"removed"},On=class t extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new F,n=new Vc,i=new ns,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hn},normalMatrix:{value:new Lt}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Da.setFromAxisAngle(e,n),this.quaternion.multiply(Da),this}rotateOnWorldAxis(e,n){return Da.setFromAxisAngle(e,n),this.quaternion.premultiply(Da),this}rotateX(e){return this.rotateOnAxis(m0,e)}rotateY(e){return this.rotateOnAxis(g0,e)}rotateZ(e){return this.rotateOnAxis(v0,e)}translateOnAxis(e,n){return p0.copy(e).applyQuaternion(this.quaternion),this.position.add(p0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(m0,e)}translateY(e){return this.translateOnAxis(g0,e)}translateZ(e){return this.translateOnAxis(v0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?oc.copy(e):oc.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(qo,oc,this.up):Ds.lookAt(oc,qo,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),Da.setFromRotationMatrix(Ds),this.quaternion.premultiply(Da.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(kx)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ds),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Ox),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};On.DEFAULT_UP=new F(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new F,Us=new F,rd=new F,Os=new F,Ua=new F,Oa=new F,_0=new F,ad=new F,od=new F,ld=new F,lc=!1,jr=class t{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Qi.subVectors(e,n),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Qi.subVectors(s,n),Us.subVectors(i,n),rd.subVectors(e,n);let a=Qi.dot(Qi),o=Qi.dot(Us),l=Qi.dot(rd),c=Us.dot(Us),h=Us.dot(rd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getUV(e,n,i,s,r,a,o,l){return lc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lc=!0),this.getInterpolation(e,n,i,s,r,a,o,l)}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(a,Os.y),l.addScaledVector(o,Os.z),l)}static isFrontFacing(e,n,i,s){return Qi.subVectors(i,n),Us.subVectors(e,n),Qi.cross(Us).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),Qi.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,s,r){return lc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lc=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Ua.subVectors(s,i),Oa.subVectors(r,i),ad.subVectors(e,i);let l=Ua.dot(ad),c=Oa.dot(ad);if(l<=0&&c<=0)return n.copy(i);od.subVectors(e,s);let h=Ua.dot(od),u=Oa.dot(od);if(h>=0&&u<=h)return n.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Ua,a);ld.subVectors(e,r);let p=Ua.dot(ld),g=Oa.dot(ld);if(g>=0&&p<=g)return n.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Oa,o);let v=h*g-p*u;if(v<=0&&u-h>=0&&p-g>=0)return _0.subVectors(r,s),o=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(_0,o);let m=1/(v+_+d);return a=_*m,o=d*m,n.copy(i).addScaledVector(Ua,a).addScaledVector(Oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},cc={h:0,s:0,l:0};function cd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ie=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Xt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Xt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Xt.workingColorSpace){if(e=Ax(e,1),n=$n(n,0,1),i=$n(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=cd(a,r,e+1/3),this.g=cd(a,r,e),this.b=cd(a,r,e-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(e,n=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qt){let i=_g[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}copyLinearToSRGB(e){return this.r=Ku(e.r),this.g=Ku(e.g),this.b=Ku(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Xt.fromWorkingColorSpace(ii.copy(this),e),Math.round($n(ii.r*255,0,255))*65536+Math.round($n(ii.g*255,0,255))*256+Math.round($n(ii.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Xt.workingColorSpace){Xt.fromWorkingColorSpace(ii.copy(this),n);let i=ii.r,s=ii.g,r=ii.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(ii.copy(this),n),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=qt){Xt.fromWorkingColorSpace(ii.copy(this),e);let n=ii.r,i=ii.g,s=ii.b;return e!==qt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+n,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pr),e.getHSL(cc);let i=ju(pr.h,cc.h,n),s=ju(pr.s,cc.s,n),r=ju(pr.l,cc.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ie;Ie.NAMES=_g;var zx=0,gs=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ja,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sd,this.blendDst=Ed,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ic,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ja&&(i.blending=this.blending),this.side!==xr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sd&&(i.blendSrc=this.blendSrc),this.blendDst!==Ed&&(i.blendDst=this.blendDst),this.blendEquation!==qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ic&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==r0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ra&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ra&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ra&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tn=new F,hc=new _e,Mt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Rd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hc.fromBufferAttribute(this,n),hc.applyMatrix3(e),this.setXY(n,hc.x,hc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyMatrix3(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyMatrix4(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyNormalMatrix(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.transformDirection(e),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ks(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ks(n,this.array)),n}setX(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ks(n,this.array)),n}setY(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ks(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ks(n,this.array)),n}setW(e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rd&&(e.usage=this.usage),e}};var Xc=class extends Mt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var $c=class extends Mt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var It=class extends Mt{constructor(e,n,i){super(new Float32Array(e),n,i)}};var Hx=0,Oi=new hn,hd=new On,Fa=new F,Ti=new Vs,Yo=new Vs,Gn=new F,Jt=class t extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vg(e)?$c:Xc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,n,i){return Oi.makeTranslation(e,n,i),this.applyMatrix4(Oi),this}scale(e,n,i){return Oi.makeScale(e,n,i),this.applyMatrix4(Oi),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new It(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(Gn.addVectors(Ti.min,Yo.min),Ti.expandByPoint(Gn),Gn.addVectors(Ti.max,Yo.max),Ti.expandByPoint(Gn)):(Ti.expandByPoint(Yo.min),Ti.expandByPoint(Yo.max))}Ti.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(Fa.fromBufferAttribute(e,c),Gn.add(Fa)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=n.position.array,r=n.normal.array,a=n.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new F,h[E]=new F;let u=new F,d=new F,p=new F,g=new _e,_=new _e,v=new _e,m=new F,y=new F;function x(E,K,se){u.fromArray(s,E*3),d.fromArray(s,K*3),p.fromArray(s,se*3),g.fromArray(a,E*2),_.fromArray(a,K*2),v.fromArray(a,se*2),d.sub(u),p.sub(u),_.sub(g),v.sub(g);let he=1/(_.x*v.y-v.x*_.y);isFinite(he)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(p,-_.y).multiplyScalar(he),y.copy(p).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(he),c[E].add(m),c[K].add(m),c[se].add(m),h[E].add(y),h[K].add(y),h[se].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let E=0,K=T.length;E<K;++E){let se=T[E],he=se.start,z=se.count;for(let X=he,te=he+z;X<te;X+=3)x(i[X+0],i[X+1],i[X+2])}let I=new F,D=new F,L=new F,W=new F;function b(E){L.fromArray(r,E*3),W.copy(L);let K=c[E];I.copy(K),I.sub(L.multiplyScalar(L.dot(K))).normalize(),D.crossVectors(W,K);let he=D.dot(h[E])<0?-1:1;l[E*4]=I.x,l[E*4+1]=I.y,l[E*4+2]=I.z,l[E*4+3]=he}for(let E=0,K=T.length;E<K;++E){let se=T[E],he=se.start,z=se.count;for(let X=he,te=he+z;X<te;X+=3)b(i[X+0]),b(i[X+1]),b(i[X+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,v),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Gn.fromBufferAttribute(e,n),Gn.normalize(),e.setXYZ(n,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},x0=new hn,Wr=new Gc,uc=new jn,y0=new F,Ba=new F,ka=new F,za=new F,ud=new F,dc=new F,fc=new _e,pc=new _e,mc=new _e,M0=new F,b0=new F,S0=new F,gc=new F,vc=new F,Yt=class extends On{constructor(e=new Jt,n=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ud.fromBufferAttribute(u,e),a?dc.addScaledVector(ud,h):dc.addScaledVector(ud.sub(n),h))}n.add(dc)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(r),Wr.copy(e.ray).recast(e.near),!(uc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(uc,y0)===null||Wr.origin.distanceToSquared(y0)>(e.far-e.near)**2))&&(x0.copy(r).invert(),Wr.copy(e.ray).applyMatrix4(x0),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let v=d[g],m=a[v.materialIndex],y=Math.max(v.start,p.start),x=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let T=y,I=x;T<I;T+=3){let D=o.getX(T),L=o.getX(T+1),W=o.getX(T+2);s=_c(this,m,e,i,c,h,u,D,L,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let v=g,m=_;v<m;v+=3){let y=o.getX(v),x=o.getX(v+1),T=o.getX(v+2);s=_c(this,a,e,i,c,h,u,y,x,T),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let v=d[g],m=a[v.materialIndex],y=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let T=y,I=x;T<I;T+=3){let D=T,L=T+1,W=T+2;s=_c(this,m,e,i,c,h,u,D,L,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=g,m=_;v<m;v+=3){let y=v,x=v+1,T=v+2;s=_c(this,a,e,i,c,h,u,y,x,T),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function Gx(t,e,n,i,s,r,a,o){let l;if(e.side===_i?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===xr,o),l===null)return null;vc.copy(o),vc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(vc);return c<n.near||c>n.far?null:{distance:c,point:vc.clone(),object:t}}function _c(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Ba),t.getVertexPosition(l,ka),t.getVertexPosition(c,za);let h=Gx(t,e,n,i,Ba,ka,za,gc);if(h){s&&(fc.fromBufferAttribute(s,o),pc.fromBufferAttribute(s,l),mc.fromBufferAttribute(s,c),h.uv=jr.getInterpolation(gc,Ba,ka,za,fc,pc,mc,new _e)),r&&(fc.fromBufferAttribute(r,o),pc.fromBufferAttribute(r,l),mc.fromBufferAttribute(r,c),h.uv1=jr.getInterpolation(gc,Ba,ka,za,fc,pc,mc,new _e),h.uv2=h.uv1),a&&(M0.fromBufferAttribute(a,o),b0.fromBufferAttribute(a,l),S0.fromBufferAttribute(a,c),h.normal=jr.getInterpolation(gc,Ba,ka,za,M0,b0,S0,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};jr.getNormal(Ba,ka,za,u.normal),h.face=u}return h}var ll=class t extends Jt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(_,v,m,y,x,T,I,D,L,W,b){let E=T/L,K=I/W,se=T/2,he=I/2,z=D/2,X=L+1,te=W+1,ce=0,le=0,oe=new F;for(let ue=0;ue<te;ue++){let me=ue*K-he;for(let we=0;we<X;we++){let Q=we*E-se;oe[_]=Q*y,oe[v]=me*x,oe[m]=z,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[v]=0,oe[m]=D>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(we/L),u.push(1-ue/W),ce+=1}}for(let ue=0;ue<W;ue++)for(let me=0;me<L;me++){let we=d+me+X*ue,Q=d+me+X*(ue+1),de=d+(me+1)+X*(ue+1),Te=d+(me+1)+X*ue;l.push(we,Q,Te),l.push(Q,de,Te),le+=6}o.addGroup(p,le,b),p+=le,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function ci(t){let e={};for(let n=0;n<t.length;n++){let i=so(t[n]);for(let s in i)e[s]=i[s]}return e}function Vx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xg(t){return t.getRenderTarget()===null?t.outputColorSpace:Xt.workingColorSpace}var Er={clone:so,merge:ci},Wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wx,this.fragmentShader=Xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=Vx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},qc=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=zs}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=class extends qc{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Pd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pd*2*Math.atan(Math.tan(Yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Yu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ha=-90,Ga=1,Dd=class extends On{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Ha,Ga,e,n);s.layers=this.layers,this.add(s);let r=new qn(Ha,Ga,e,n);r.layers=this.layers,this.add(r);let a=new qn(Ha,Ga,e,n);a.layers=this.layers,this.add(a);let o=new qn(Ha,Ga,e,n);o.layers=this.layers,this.add(o);let l=new qn(Ha,Ga,e,n);l.layers=this.layers,this.add(l);let c=new qn(Ha,Ga,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===zs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yc=class extends Ri{constructor(e,n,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:to,super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ud=class extends ui{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(el("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Jr?qt:Bi),this.texture=new Yc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Fi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ll(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:ms});r.uniforms.tEquirect.value=n;let a=new Yt(s,r),o=n.minFilter;return n.minFilter===al&&(n.minFilter=Fi),new Dd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},dd=new F,$x=new F,qx=new Lt,Bs=class{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=dd.subVectors(i,n).cross($x.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(dd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||qx.getNormalMatrix(e),s=this.coplanarPoint(dd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new jn,xc=new F,cl=class{constructor(e=new Bs,n=new Bs,i=new Bs,s=new Bs,r=new Bs,a=new Bs){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=zs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],v=s[11],m=s[12],y=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,v-p,T-m).normalize(),i[1].setComponents(l+r,d+c,v+p,T+m).normalize(),i[2].setComponents(l+a,d+h,v+g,T+y).normalize(),i[3].setComponents(l-a,d-h,v-g,T-y).normalize(),i[4].setComponents(l-o,d-u,v-_,T-x).normalize(),n===zs)i[5].setComponents(l+o,d+u,v+_,T+x).normalize();else if(n===Bc)i[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(xc.x=s.normal.x>0?e.max.x:e.min.x,xc.y=s.normal.y>0?e.max.y:e.min.y,xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yg(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Yx(t,e){let n=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=t.createBuffer();t.bindBuffer(h,g),t.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(t.bindBuffer(u,c),p.count===-1&&g.length===0&&t.bufferSubData(u,0,d),g.length!==0){for(let _=0,v=g.length;_<v;_++){let m=g[_];n?t.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):t.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var vs=class t extends Jt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=n/l,p=[],g=[],_=[],v=[];for(let m=0;m<h;m++){let y=m*d-a;for(let x=0;x<c;x++){let T=x*u-r;g.push(T,-y,0),_.push(0,0,1),v.push(x/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let x=y+c*m,T=y+c*(m+1),I=y+1+c*(m+1),D=y+1+c*m;p.push(x,T,D),p.push(T,I,D)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zx=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ty=`#ifdef USE_AOMAP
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
#endif`,ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iy=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ry=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,cy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_y=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yy=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ay=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Gy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qy=`PhysicalMaterial material;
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
#endif`,Yy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,jy=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,nM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,hM=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,uM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,dM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vM=`#ifdef USE_NORMALMAP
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
#endif`,_M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,EM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,LM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,IM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,DM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UM=`#ifdef USE_SKINNING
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
#endif`,OM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,BM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HM=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,GM=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VM=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jM=`uniform sampler2D t2D;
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
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e3=`#include <common>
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
}`,t3=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,n3=`#define DISTANCE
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
}`,i3=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,s3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a3=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l3=`#include <common>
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
}`,c3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,h3=`#define LAMBERT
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
}`,u3=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,d3=`#define MATCAP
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
}`,f3=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,p3=`#define NORMAL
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
}`,m3=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g3=`#define PHONG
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
}`,v3=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_3=`#define STANDARD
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
}`,x3=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,y3=`#define TOON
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
}`,M3=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,b3=`uniform float size;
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
}`,S3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,E3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,w3=`uniform vec3 color;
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
}`,T3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,A3=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wt={alphahash_fragment:jx,alphahash_pars_fragment:Zx,alphamap_fragment:Kx,alphamap_pars_fragment:Jx,alphatest_fragment:Qx,alphatest_pars_fragment:ey,aomap_fragment:ty,aomap_pars_fragment:ny,batching_pars_vertex:iy,batching_vertex:sy,begin_vertex:ry,beginnormal_vertex:ay,bsdfs:oy,iridescence_fragment:ly,bumpmap_pars_fragment:cy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:uy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:fy,color_fragment:py,color_pars_fragment:my,color_pars_vertex:gy,color_vertex:vy,common:_y,cube_uv_reflection_fragment:xy,defaultnormal_vertex:yy,displacementmap_pars_vertex:My,displacementmap_vertex:by,emissivemap_fragment:Sy,emissivemap_pars_fragment:Ey,colorspace_fragment:wy,colorspace_pars_fragment:Ty,envmap_fragment:Ay,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:Py,envmap_physical_pars_fragment:Gy,envmap_vertex:Ly,fog_vertex:Iy,fog_pars_vertex:Ny,fog_fragment:Dy,fog_pars_fragment:Uy,gradientmap_pars_fragment:Oy,lightmap_fragment:Fy,lightmap_pars_fragment:By,lights_lambert_fragment:ky,lights_lambert_pars_fragment:zy,lights_pars_begin:Hy,lights_toon_fragment:Vy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:$y,lights_physical_fragment:qy,lights_physical_pars_fragment:Yy,lights_fragment_begin:jy,lights_fragment_maps:Zy,lights_fragment_end:Ky,logdepthbuf_fragment:Jy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:eM,logdepthbuf_vertex:tM,map_fragment:nM,map_pars_fragment:iM,map_particle_fragment:sM,map_particle_pars_fragment:rM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:oM,morphcolor_vertex:lM,morphnormal_vertex:cM,morphtarget_pars_vertex:hM,morphtarget_vertex:uM,normal_fragment_begin:dM,normal_fragment_maps:fM,normal_pars_fragment:pM,normal_pars_vertex:mM,normal_vertex:gM,normalmap_pars_fragment:vM,clearcoat_normal_fragment_begin:_M,clearcoat_normal_fragment_maps:xM,clearcoat_pars_fragment:yM,iridescence_pars_fragment:MM,opaque_fragment:bM,packing:SM,premultiplied_alpha_fragment:EM,project_vertex:wM,dithering_fragment:TM,dithering_pars_fragment:AM,roughnessmap_fragment:RM,roughnessmap_pars_fragment:CM,shadowmap_pars_fragment:PM,shadowmap_pars_vertex:LM,shadowmap_vertex:IM,shadowmask_pars_fragment:NM,skinbase_vertex:DM,skinning_pars_vertex:UM,skinning_vertex:OM,skinnormal_vertex:FM,specularmap_fragment:BM,specularmap_pars_fragment:kM,tonemapping_fragment:zM,tonemapping_pars_fragment:HM,transmission_fragment:GM,transmission_pars_fragment:VM,uv_pars_fragment:WM,uv_pars_vertex:XM,uv_vertex:$M,worldpos_vertex:qM,background_vert:YM,background_frag:jM,backgroundCube_vert:ZM,backgroundCube_frag:KM,cube_vert:JM,cube_frag:QM,depth_vert:e3,depth_frag:t3,distanceRGBA_vert:n3,distanceRGBA_frag:i3,equirect_vert:s3,equirect_frag:r3,linedashed_vert:a3,linedashed_frag:o3,meshbasic_vert:l3,meshbasic_frag:c3,meshlambert_vert:h3,meshlambert_frag:u3,meshmatcap_vert:d3,meshmatcap_frag:f3,meshnormal_vert:p3,meshnormal_frag:m3,meshphong_vert:g3,meshphong_frag:v3,meshphysical_vert:_3,meshphysical_frag:x3,meshtoon_vert:y3,meshtoon_frag:M3,points_vert:b3,points_frag:S3,shadow_vert:E3,shadow_frag:w3,sprite_vert:T3,sprite_frag:A3},Ee={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},ps={basic:{uniforms:ci([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ci([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ci([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ci([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ci([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ci([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ci([Ee.points,Ee.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ci([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ci([Ee.common,Ee.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ci([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ci([Ee.sprite,Ee.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:ci([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:ci([Ee.lights,Ee.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ps.physical={uniforms:ci([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var yc={r:0,b:0,g:0};function R3(t,e,n,i,s,r,a){let o=new Ie(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(v,m){let y=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?n:e).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),y=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===fh)?(h===void 0&&(h=new Yt(new ll(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:so(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Xt.getTransfer(x.colorSpace)!==Zt,(u!==x||d!==x.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=t.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Yt(new vs(2,2),new Qt({name:"BackgroundMaterial",uniforms:so(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(x.colorSpace)!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function _(v,m){v.getRGB(yc,xg(t)),i.buffers.color.setClear(yc.r,yc.g,yc.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,_(o,l)},render:g}}function C3(t,e,n,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=v(null),c=l,h=!1;function u(z,X,te,ce,le){let oe=!1;if(a){let ue=_(ce,te,X);c!==ue&&(c=ue,p(c.object)),oe=m(z,ce,te,le),oe&&y(z,ce,te,le)}else{let ue=X.wireframe===!0;(c.geometry!==ce.id||c.program!==te.id||c.wireframe!==ue)&&(c.geometry=ce.id,c.program=te.id,c.wireframe=ue,oe=!0)}le!==null&&n.update(le,t.ELEMENT_ARRAY_BUFFER),(oe||h)&&(h=!1,W(z,X,te,ce),le!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(le).buffer))}function d(){return i.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function p(z){return i.isWebGL2?t.bindVertexArray(z):r.bindVertexArrayOES(z)}function g(z){return i.isWebGL2?t.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function _(z,X,te){let ce=te.wireframe===!0,le=o[z.id];le===void 0&&(le={},o[z.id]=le);let oe=le[X.id];oe===void 0&&(oe={},le[X.id]=oe);let ue=oe[ce];return ue===void 0&&(ue=v(d()),oe[ce]=ue),ue}function v(z){let X=[],te=[],ce=[];for(let le=0;le<s;le++)X[le]=0,te[le]=0,ce[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:te,attributeDivisors:ce,object:z,attributes:{},index:null}}function m(z,X,te,ce){let le=c.attributes,oe=X.attributes,ue=0,me=te.getAttributes();for(let we in me)if(me[we].location>=0){let de=le[we],Te=oe[we];if(Te===void 0&&(we==="instanceMatrix"&&z.instanceMatrix&&(Te=z.instanceMatrix),we==="instanceColor"&&z.instanceColor&&(Te=z.instanceColor)),de===void 0||de.attribute!==Te||Te&&de.data!==Te.data)return!0;ue++}return c.attributesNum!==ue||c.index!==ce}function y(z,X,te,ce){let le={},oe=X.attributes,ue=0,me=te.getAttributes();for(let we in me)if(me[we].location>=0){let de=oe[we];de===void 0&&(we==="instanceMatrix"&&z.instanceMatrix&&(de=z.instanceMatrix),we==="instanceColor"&&z.instanceColor&&(de=z.instanceColor));let Te={};Te.attribute=de,de&&de.data&&(Te.data=de.data),le[we]=Te,ue++}c.attributes=le,c.attributesNum=ue,c.index=ce}function x(){let z=c.newAttributes;for(let X=0,te=z.length;X<te;X++)z[X]=0}function T(z){I(z,0)}function I(z,X){let te=c.newAttributes,ce=c.enabledAttributes,le=c.attributeDivisors;te[z]=1,ce[z]===0&&(t.enableVertexAttribArray(z),ce[z]=1),le[z]!==X&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,X),le[z]=X)}function D(){let z=c.newAttributes,X=c.enabledAttributes;for(let te=0,ce=X.length;te<ce;te++)X[te]!==z[te]&&(t.disableVertexAttribArray(te),X[te]=0)}function L(z,X,te,ce,le,oe,ue){ue===!0?t.vertexAttribIPointer(z,X,te,le,oe):t.vertexAttribPointer(z,X,te,ce,le,oe)}function W(z,X,te,ce){if(i.isWebGL2===!1&&(z.isInstancedMesh||ce.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let le=ce.attributes,oe=te.getAttributes(),ue=X.defaultAttributeValues;for(let me in oe){let we=oe[me];if(we.location>=0){let Q=le[me];if(Q===void 0&&(me==="instanceMatrix"&&z.instanceMatrix&&(Q=z.instanceMatrix),me==="instanceColor"&&z.instanceColor&&(Q=z.instanceColor)),Q!==void 0){let de=Q.normalized,Te=Q.itemSize,De=n.get(Q);if(De===void 0)continue;let Ne=De.buffer,qe=De.type,Be=De.bytesPerElement,Ze=i.isWebGL2===!0&&(qe===t.INT||qe===t.UNSIGNED_INT||Q.gpuType===lg);if(Q.isInterleavedBufferAttribute){let gt=Q.data,j=gt.stride,mn=Q.offset;if(gt.isInstancedInterleavedBuffer){for(let Ve=0;Ve<we.locationSize;Ve++)I(we.location+Ve,gt.meshPerAttribute);z.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ve=0;Ve<we.locationSize;Ve++)T(we.location+Ve);t.bindBuffer(t.ARRAY_BUFFER,Ne);for(let Ve=0;Ve<we.locationSize;Ve++)L(we.location+Ve,Te/we.locationSize,qe,de,j*Be,(mn+Te/we.locationSize*Ve)*Be,Ze)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<we.locationSize;gt++)I(we.location+gt,Q.meshPerAttribute);z.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<we.locationSize;gt++)T(we.location+gt);t.bindBuffer(t.ARRAY_BUFFER,Ne);for(let gt=0;gt<we.locationSize;gt++)L(we.location+gt,Te/we.locationSize,qe,de,Te*Be,Te/we.locationSize*gt*Be,Ze)}}else if(ue!==void 0){let de=ue[me];if(de!==void 0)switch(de.length){case 2:t.vertexAttrib2fv(we.location,de);break;case 3:t.vertexAttrib3fv(we.location,de);break;case 4:t.vertexAttrib4fv(we.location,de);break;default:t.vertexAttrib1fv(we.location,de)}}}}D()}function b(){se();for(let z in o){let X=o[z];for(let te in X){let ce=X[te];for(let le in ce)g(ce[le].object),delete ce[le];delete X[te]}delete o[z]}}function E(z){if(o[z.id]===void 0)return;let X=o[z.id];for(let te in X){let ce=X[te];for(let le in ce)g(ce[le].object),delete ce[le];delete X[te]}delete o[z.id]}function K(z){for(let X in o){let te=o[X];if(te[z.id]===void 0)continue;let ce=te[z.id];for(let le in ce)g(ce[le].object),delete ce[le];delete te[z.id]}}function se(){he(),h=!0,c!==l&&(c=l,p(c.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:se,resetDefaultState:he,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:K,initAttributes:x,enableAttribute:T,disableUnusedAttributes:D}}function P3(t,e,n,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){t.drawArrays(r,h,u),n.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=t,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),n.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];n.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function L3(t,e,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",o=n.precision!==void 0?n.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),m=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,T=a||e.has("OES_texture_float"),I=x&&T,D=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:T,floatVertexTextures:I,maxSamples:D}}function I3(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Bs,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,v=u.clipShadows,m=t.get(u);if(!s||g===null||g.length===0||r&&!v)r?h(null):c();else{let y=r?0:i,x=y*4,T=m.clippingState||null;l.value=T,T=h(g,d,x,p);for(let I=0;I!==x;++I)T[I]=n[I];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,v=null;if(_!==0){if(v=l.value,g!==!0||v===null){let m=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,T=p;x!==_;++x,T+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(v,T),v[T+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function N3(t){let e=new WeakMap;function n(a,o){return o===wd?a.mapping=to:o===Td&&(a.mapping=no),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===wd||o===Td)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ud(l.height/2);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ro=class extends qc{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ja=4,E0=[.125,.215,.35,.446,.526,.582],Yr=20,fd=new ro,w0=new Ie,pd=null,md=0,gd=0,$r=(1+Math.sqrt(5))/2,Va=1/$r,T0=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,$r,Va),new F(0,$r,-Va),new F(Va,0,$r),new F(-Va,0,$r),new F($r,Va,0),new F(-$r,Va,0)],jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:ts,format:es,colorSpace:Gs,depthBuffer:!1},s=A0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=A0(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D3(r)),this._blurMaterial=U3(r,e,n)}return s}_compileMaterial(e){let n=new Yt(this._lodPlanes[0],e);this._renderer.compile(n,fd)}_sceneToCubeUV(e,n,i,s){let o=new qn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(w0),h.toneMapping=vr,h.autoClear=!1;let p=new Zn({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),g=new Yt(new ll,p),_=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,_=!0):(p.color.copy(w0),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let x=this._cubeSize;Mc(s,y*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===to||e.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Mc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,fd)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=T0[(s-1)%T0.length];this._blur(e,s-1,s,r,a)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yr-1),_=r/g,v=isFinite(r)?1+Math.floor(h*_):Yr;v>Yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Yr}`);let m=[],y=0;for(let L=0;L<Yr;++L){let W=L/_,b=Math.exp(-W*W/2);m.push(b),L===0?y+=b:L<v&&(y+=2*b)}for(let L=0;L<m.length;L++)m[L]=m[L]/y;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let T=this._sizeLods[s],I=3*T*(s>x-ja?s-x+ja:0),D=4*(this._cubeSize-T);Mc(n,I,D,3*T,2*T),l.setRenderTarget(n),l.render(u,fd)}};function D3(t){let e=[],n=[],i=[],s=t,r=t-ja+1+E0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-ja?l=E0[a-t+ja-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,v=2,m=1,y=new Float32Array(_*g*p),x=new Float32Array(v*g*p),T=new Float32Array(m*g*p);for(let D=0;D<p;D++){let L=D%3*2/3-1,W=D>2?0:-1,b=[L,W,0,L+2/3,W,0,L+2/3,W+1,0,L,W,0,L+2/3,W+1,0,L,W+1,0];y.set(b,_*g*D),x.set(d,v*g*D);let E=[D,D,D,D,D,D];T.set(E,m*g*D)}let I=new Jt;I.setAttribute("position",new Mt(y,_)),I.setAttribute("uv",new Mt(x,v)),I.setAttribute("faceIndex",new Mt(T,m)),e.push(I),s>ja&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function A0(t,e,n){let i=new ui(t,e,n);return i.texture.mapping=fh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mc(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function U3(t,e,n){let i=new Float32Array(Yr),s=new F(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function R0(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function C0(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function O3(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===wd||l===Td,h=l===to||l===no;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return n===null&&(n=new jc(t)),u=c?n.fromEquirectangular(o,u):n.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new jc(t));let d=c?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function F3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B3(t,e,n,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let v=0,m=_.length;v<m;v++)e.remove(_[v])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],t.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let v=0,m=_.length;v<m;v++)e.update(_[v],t.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let x=0,T=y.length;x<T;x+=3){let I=y[x+0],D=y[x+1],L=y[x+2];d.push(I,D,D,L,L,I)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,T=y.length/3-1;x<T;x+=3){let I=x+0,D=x+1,L=x+2;d.push(I,D,D,L,L,I)}}else return;let v=new(vg(d)?$c:Xc)(d,1);v.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,v)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function k3(t,e,n,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,g){t.drawElements(r,g,o,p*l),n.update(g,r,1)}function u(p,g,_){if(_===0)return;let v,m;if(s)v=t,m="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[m](r,g,o,p*l,_),n.update(g,r,_)}function d(p,g,_){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<_;m++)this.render(p[m]/l,g[m]);else{v.multiDrawElementsWEBGL(r,g,0,o,p,0,_);let m=0;for(let y=0;y<_;y++)m+=g[y];n.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function z3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function H3(t,e){return t[0]-e[0]}function G3(t,e){return Math.abs(e[1])-Math.abs(t[1])}function V3(t,e,n){let i={},s=new Float32Array(8),r=new WeakMap,a=new Vn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==g){let z=function(){se.dispose(),r.delete(h),h.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],W=0;y===!0&&(W=1),x===!0&&(W=2),T===!0&&(W=3);let b=h.attributes.position.count*W,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let K=new Float32Array(b*E*4*g),se=new Hc(K,b,E,g);se.type=gr,se.needsUpdate=!0;let he=W*4;for(let X=0;X<g;X++){let te=I[X],ce=D[X],le=L[X],oe=b*E*4*X;for(let ue=0;ue<te.count;ue++){let me=ue*he;y===!0&&(a.fromBufferAttribute(te,ue),K[oe+me+0]=a.x,K[oe+me+1]=a.y,K[oe+me+2]=a.z,K[oe+me+3]=0),x===!0&&(a.fromBufferAttribute(ce,ue),K[oe+me+4]=a.x,K[oe+me+5]=a.y,K[oe+me+6]=a.z,K[oe+me+7]=0),T===!0&&(a.fromBufferAttribute(le,ue),K[oe+me+8]=a.x,K[oe+me+9]=a.y,K[oe+me+10]=a.z,K[oe+me+11]=le.itemSize===4?a.w:1)}}_={count:g,texture:se,size:new _e(b,E)},r.set(h,_),h.addEventListener("dispose",z)}let v=0;for(let y=0;y<d.length;y++)v+=d[y];let m=h.morphTargetsRelative?1:1-v;u.getUniforms().setValue(t,"morphTargetBaseInfluence",m),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let x=0;x<p;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<p;x++){let T=g[x];T[0]=x,T[1]=d[x]}g.sort(G3);for(let x=0;x<8;x++)x<p&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(H3);let _=h.morphAttributes.position,v=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let T=o[x],I=T[0],D=T[1];I!==Number.MAX_SAFE_INTEGER&&D?(_&&h.getAttribute("morphTarget"+x)!==_[I]&&h.setAttribute("morphTarget"+x,_[I]),v&&h.getAttribute("morphNormal"+x)!==v[I]&&h.setAttribute("morphNormal"+x,v[I]),s[x]=D,m+=D):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),v&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",s)}}return{update:l}}function W3(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var Zc=class extends Ri{constructor(e,n,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Kr,h!==Kr&&h!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Kr&&(i=mr),i===void 0&&h===io&&(i=Zr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:hi,this.minFilter=l!==void 0?l:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Mg=new Ri,bg=new Zc(1,1);bg.compareFunction=gg;var Sg=new Hc,Eg=new Nd,wg=new Yc,P0=[],L0=[],I0=new Float32Array(16),N0=new Float32Array(9),D0=new Float32Array(4);function ho(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=P0[s];if(r===void 0&&(r=new Float32Array(s),P0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Fn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Bn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function gh(t,e){let n=L0[e];n===void 0&&(n=new Int32Array(e),L0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function X3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function $3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;t.uniform2fv(this.addr,e),Bn(n,e)}}function q3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Fn(n,e))return;t.uniform3fv(this.addr,e),Bn(n,e)}}function Y3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;t.uniform4fv(this.addr,e),Bn(n,e)}}function j3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Fn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Bn(n,e)}else{if(Fn(n,i))return;D0.set(i),t.uniformMatrix2fv(this.addr,!1,D0),Bn(n,i)}}function Z3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Fn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Bn(n,e)}else{if(Fn(n,i))return;N0.set(i),t.uniformMatrix3fv(this.addr,!1,N0),Bn(n,i)}}function K3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Fn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Bn(n,e)}else{if(Fn(n,i))return;I0.set(i),t.uniformMatrix4fv(this.addr,!1,I0),Bn(n,i)}}function J3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Q3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;t.uniform2iv(this.addr,e),Bn(n,e)}}function eb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;t.uniform3iv(this.addr,e),Bn(n,e)}}function tb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;t.uniform4iv(this.addr,e),Bn(n,e)}}function nb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ib(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;t.uniform2uiv(this.addr,e),Bn(n,e)}}function sb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;t.uniform3uiv(this.addr,e),Bn(n,e)}}function rb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;t.uniform4uiv(this.addr,e),Bn(n,e)}}function ab(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r=this.type===t.SAMPLER_2D_SHADOW?bg:Mg;n.setTexture2D(e||r,s)}function ob(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Eg,s)}function lb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||wg,s)}function cb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Sg,s)}function hb(t){switch(t){case 5126:return X3;case 35664:return $3;case 35665:return q3;case 35666:return Y3;case 35674:return j3;case 35675:return Z3;case 35676:return K3;case 5124:case 35670:return J3;case 35667:case 35671:return Q3;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function ub(t,e){t.uniform1fv(this.addr,e)}function db(t,e){let n=ho(e,this.size,2);t.uniform2fv(this.addr,n)}function fb(t,e){let n=ho(e,this.size,3);t.uniform3fv(this.addr,n)}function pb(t,e){let n=ho(e,this.size,4);t.uniform4fv(this.addr,n)}function mb(t,e){let n=ho(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function gb(t,e){let n=ho(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function vb(t,e){let n=ho(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function _b(t,e){t.uniform1iv(this.addr,e)}function xb(t,e){t.uniform2iv(this.addr,e)}function yb(t,e){t.uniform3iv(this.addr,e)}function Mb(t,e){t.uniform4iv(this.addr,e)}function bb(t,e){t.uniform1uiv(this.addr,e)}function Sb(t,e){t.uniform2uiv(this.addr,e)}function Eb(t,e){t.uniform3uiv(this.addr,e)}function wb(t,e){t.uniform4uiv(this.addr,e)}function Tb(t,e,n){let i=this.cache,s=e.length,r=gh(n,s);Fn(i,r)||(t.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Mg,r[a])}function Ab(t,e,n){let i=this.cache,s=e.length,r=gh(n,s);Fn(i,r)||(t.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Eg,r[a])}function Rb(t,e,n){let i=this.cache,s=e.length,r=gh(n,s);Fn(i,r)||(t.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||wg,r[a])}function Cb(t,e,n){let i=this.cache,s=e.length,r=gh(n,s);Fn(i,r)||(t.uniform1iv(this.addr,r),Bn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Sg,r[a])}function Pb(t){switch(t){case 5126:return ub;case 35664:return db;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return vb;case 5124:case 35670:return _b;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return Mb;case 5125:return bb;case 36294:return Sb;case 36295:return Eb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}var Od=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=hb(n.type)}},Fd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Pb(n.type)}},Bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},vd=/(\w+)(\])?(\[|\.)?/g;function U0(t,e){t.seq.push(e),t.map[e.id]=e}function Lb(t,e,n){let i=t.name,s=i.length;for(vd.lastIndex=0;;){let r=vd.exec(i),a=vd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){U0(n,c===void 0?new Od(o,t,e):new Fd(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new Bd(o),U0(n,u)),n=u}}}var eo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);Lb(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function O0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Ib=37297,Nb=0;function Db(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function Ub(t){let e=Xt.getPrimaries(Xt.workingColorSpace),n=Xt.getPrimaries(t),i;switch(e===n?i="":e===Fc&&n===Oc?i="LinearDisplayP3ToLinearSRGB":e===Oc&&n===Fc&&(i="LinearSRGBToLinearDisplayP3"),t){case Gs:case ph:return[i,"LinearTransferOETF"];case qt:case Sf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function F0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Db(t.getShaderSource(e),a)}else return s}function Ob(t,e){let n=Ub(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Fb(t,e){let n;switch(e){case vf:n="Linear";break;case _f:n="Reinhard";break;case xf:n="OptimizedCineon";break;case ra:n="ACESFilmic";break;case yf:n="AgX";break;case ox:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Bb(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Za).join(`
`)}function kb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Za).join(`
`)}function zb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Hb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Za(t){return t!==""}function B0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function k0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(t){return t.replace(Gb,Wb)}var Vb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Wb(t,e){let n=wt[e];if(n===void 0){let i=Vb.get(e);if(i!==void 0)n=wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kd(n)}var Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(t){return t.replace(Xb,$b)}function $b(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function H0(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qb(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ag?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===U2?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Fs&&(e="SHADOWMAP_TYPE_VSM"),e}function Yb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case fh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jb(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function Zb(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case gf:e="ENVMAP_BLENDING_MULTIPLY";break;case rx:e="ENVMAP_BLENDING_MIX";break;case ax:e="ENVMAP_BLENDING_ADD";break}return e}function Kb(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Jb(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=qb(n),c=Yb(n),h=jb(n),u=Zb(n),d=Kb(n),p=n.isWebGL2?"":Bb(n),g=kb(n),_=zb(r),v=s.createProgram(),m,y,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Za).join(`
`),m.length>0&&(m+=`
`),y=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Za).join(`
`),y.length>0&&(y+=`
`)):(m=[H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),y=[p,H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vr?"#define TONE_MAPPING":"",n.toneMapping!==vr?wt.tonemapping_pars_fragment:"",n.toneMapping!==vr?Fb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Ob("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Za).join(`
`)),a=kd(a),a=B0(a,n),a=k0(a,n),o=kd(o),o=B0(o,n),o=k0(o,n),a=z0(a),o=z0(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===a0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===a0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let T=x+m+a,I=x+y+o,D=O0(s,s.VERTEX_SHADER,T),L=O0(s,s.FRAGMENT_SHADER,I);s.attachShader(v,D),s.attachShader(v,L),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function W(se){if(t.debug.checkShaderErrors){let he=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(L).trim(),te=!0,ce=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,D,L);else{let le=F0(s,D,"vertex"),oe=F0(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+le+`
`+oe)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(z===""||X==="")&&(ce=!1);ce&&(se.diagnostics={runnable:te,programLog:he,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:y}})}s.deleteShader(D),s.deleteShader(L),b=new eo(s,v),E=Hb(s,v)}let b;this.getUniforms=function(){return b===void 0&&W(this),b};let E;this.getAttributes=function(){return E===void 0&&W(this),E};let K=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(v,Ib)),K},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=L,this}var Qb=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Hd(e),n.set(e,i)),i}},Hd=class{constructor(e){this.id=Qb++,this.code=e,this.usedTimes=0}};function eS(t,e,n,i,s,r,a){let o=new Wc,l=new zd,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function v(b,E,K,se,he){let z=se.fog,X=he.geometry,te=b.isMeshStandardMaterial?se.environment:null,ce=(b.isMeshStandardMaterial?n:e).get(b.envMap||te),le=ce&&ce.mapping===fh?ce.image.height:null,oe=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=ue!==void 0?ue.length:0,we=0;X.morphAttributes.position!==void 0&&(we=1),X.morphAttributes.normal!==void 0&&(we=2),X.morphAttributes.color!==void 0&&(we=3);let Q,de,Te,De;if(oe){let ft=ps[oe];Q=ft.vertexShader,de=ft.fragmentShader}else Q=b.vertexShader,de=b.fragmentShader,l.update(b),Te=l.getVertexShaderID(b),De=l.getFragmentShaderID(b);let Ne=t.getRenderTarget(),qe=he.isInstancedMesh===!0,Be=he.isBatchedMesh===!0,Ze=!!b.map,gt=!!b.matcap,j=!!ce,mn=!!b.aoMap,Ve=!!b.lightMap,et=!!b.bumpMap,Ue=!!b.normalMap,zt=!!b.displacementMap,ct=!!b.emissiveMap,A=!!b.metalnessMap,f=!!b.roughnessMap,N=b.anisotropy>0,w=b.clearcoat>0,C=b.iridescence>0,M=b.sheen>0,O=b.transmission>0,P=N&&!!b.anisotropyMap,$=w&&!!b.clearcoatMap,ne=w&&!!b.clearcoatNormalMap,be=w&&!!b.clearcoatRoughnessMap,ie=C&&!!b.iridescenceMap,rt=C&&!!b.iridescenceThicknessMap,ze=M&&!!b.sheenColorMap,tt=M&&!!b.sheenRoughnessMap,Le=!!b.specularMap,Re=!!b.specularColorMap,nt=!!b.specularIntensityMap,at=O&&!!b.transmissionMap,vt=O&&!!b.thicknessMap,Ke=!!b.gradientMap,pe=!!b.alphaMap,U=b.alphaTest>0,V=!!b.alphaHash,q=!!b.extensions,fe=!!X.attributes.uv1,ge=!!X.attributes.uv2,We=!!X.attributes.uv3,dt=vr;return b.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(dt=t.toneMapping),{isWebGL2:h,shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:de,defines:b.defines,customVertexShaderID:Te,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Be,instancing:qe,instancingColor:qe&&he.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ne===null?t.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Gs,map:Ze,matcap:gt,envMap:j,envMapMode:j&&ce.mapping,envMapCubeUVHeight:le,aoMap:mn,lightMap:Ve,bumpMap:et,normalMap:Ue,displacementMap:d&&zt,emissiveMap:ct,normalMapObjectSpace:Ue&&b.normalMapType===xx,normalMapTangentSpace:Ue&&b.normalMapType===bf,metalnessMap:A,roughnessMap:f,anisotropy:N,anisotropyMap:P,clearcoat:w,clearcoatMap:$,clearcoatNormalMap:ne,clearcoatRoughnessMap:be,iridescence:C,iridescenceMap:ie,iridescenceThicknessMap:rt,sheen:M,sheenColorMap:ze,sheenRoughnessMap:tt,specularMap:Le,specularColorMap:Re,specularIntensityMap:nt,transmission:O,transmissionMap:at,thicknessMap:vt,gradientMap:Ke,opaque:b.transparent===!1&&b.blending===Ja,alphaMap:pe,alphaTest:U,alphaHash:V,combine:b.combine,mapUv:Ze&&_(b.map.channel),aoMapUv:mn&&_(b.aoMap.channel),lightMapUv:Ve&&_(b.lightMap.channel),bumpMapUv:et&&_(b.bumpMap.channel),normalMapUv:Ue&&_(b.normalMap.channel),displacementMapUv:zt&&_(b.displacementMap.channel),emissiveMapUv:ct&&_(b.emissiveMap.channel),metalnessMapUv:A&&_(b.metalnessMap.channel),roughnessMapUv:f&&_(b.roughnessMap.channel),anisotropyMapUv:P&&_(b.anisotropyMap.channel),clearcoatMapUv:$&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(b.sheenRoughnessMap.channel),specularMapUv:Le&&_(b.specularMap.channel),specularColorMapUv:Re&&_(b.specularColorMap.channel),specularIntensityMapUv:nt&&_(b.specularIntensityMap.channel),transmissionMapUv:at&&_(b.transmissionMap.channel),thicknessMapUv:vt&&_(b.thicknessMap.channel),alphaMapUv:pe&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ue||N),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:fe,vertexUv2s:ge,vertexUv3s:We,pointsUvs:he.isPoints===!0&&!!X.attributes.uv&&(Ze||pe),fog:!!z,useFog:b.fog===!0,fogExp2:z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:he.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:we,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&K.length>0,shadowMapType:t.shadowMap.type,toneMapping:dt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===Zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===_i,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:q&&b.extensions.derivatives===!0,extensionFragDepth:q&&b.extensions.fragDepth===!0,extensionDrawBuffers:q&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:q&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:q&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let K in b.defines)E.push(K),E.push(b.defines[K]);return b.isRawShaderMaterial===!1&&(y(E,b),x(E,b),E.push(t.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function y(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function T(b){let E=g[b.type],K;if(E){let se=ps[E];K=Er.clone(se.uniforms)}else K=b.uniforms;return K}function I(b,E){let K;for(let se=0,he=c.length;se<he;se++){let z=c[se];if(z.cacheKey===E){K=z,++K.usedTimes;break}}return K===void 0&&(K=new Jb(t,E,b,r),c.push(K)),K}function D(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function W(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:T,acquireProgram:I,releaseProgram:D,releaseShaderCache:L,programs:c,dispose:W}}function tS(){let t=new WeakMap;function e(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function n(r){t.delete(r)}function i(r,a,o){t.get(r)[a]=o}function s(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:s}}function nS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function G0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function V0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,v){let m=t[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:v},t[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=v),e++,m}function o(u,d,p,g,_,v){let m=a(u,d,p,g,_,v);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function l(u,d,p,g,_,v){let m=a(u,d,p,g,_,v);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function c(u,d){n.length>1&&n.sort(u||nS),i.length>1&&i.sort(d||G0),s.length>1&&s.sort(d||G0)}function h(){for(let u=e,d=t.length;u<d;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function iS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new V0,t.set(i,[a])):s>=r.length?(a=new V0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function sS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new Ie};break;case"SpotLight":n={position:new F,direction:new F,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function rS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var aS=0;function oS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lS(t,e){let n=new sS,i=rS(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,a=new hn,o=new hn;function l(h,u){let d=0,p=0,g=0;for(let se=0;se<9;se++)s.probe[se].set(0,0,0);let _=0,v=0,m=0,y=0,x=0,T=0,I=0,D=0,L=0,W=0,b=0;h.sort(oS);let E=u===!0?Math.PI:1;for(let se=0,he=h.length;se<he;se++){let z=h[se],X=z.color,te=z.intensity,ce=z.distance,le=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=X.r*te*E,p+=X.g*te*E,g+=X.b*te*E;else if(z.isLightProbe){for(let oe=0;oe<9;oe++)s.probe[oe].addScaledVector(z.sh.coefficients[oe],te);b++}else if(z.isDirectionalLight){let oe=n.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity*E),z.castShadow){let ue=z.shadow,me=i.get(z);me.shadowBias=ue.bias,me.shadowNormalBias=ue.normalBias,me.shadowRadius=ue.radius,me.shadowMapSize=ue.mapSize,s.directionalShadow[_]=me,s.directionalShadowMap[_]=le,s.directionalShadowMatrix[_]=z.shadow.matrix,T++}s.directional[_]=oe,_++}else if(z.isSpotLight){let oe=n.get(z);oe.position.setFromMatrixPosition(z.matrixWorld),oe.color.copy(X).multiplyScalar(te*E),oe.distance=ce,oe.coneCos=Math.cos(z.angle),oe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),oe.decay=z.decay,s.spot[m]=oe;let ue=z.shadow;if(z.map&&(s.spotLightMap[L]=z.map,L++,ue.updateMatrices(z),z.castShadow&&W++),s.spotLightMatrix[m]=ue.matrix,z.castShadow){let me=i.get(z);me.shadowBias=ue.bias,me.shadowNormalBias=ue.normalBias,me.shadowRadius=ue.radius,me.shadowMapSize=ue.mapSize,s.spotShadow[m]=me,s.spotShadowMap[m]=le,D++}m++}else if(z.isRectAreaLight){let oe=n.get(z);oe.color.copy(X).multiplyScalar(te),oe.halfWidth.set(z.width*.5,0,0),oe.halfHeight.set(0,z.height*.5,0),s.rectArea[y]=oe,y++}else if(z.isPointLight){let oe=n.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity*E),oe.distance=z.distance,oe.decay=z.decay,z.castShadow){let ue=z.shadow,me=i.get(z);me.shadowBias=ue.bias,me.shadowNormalBias=ue.normalBias,me.shadowRadius=ue.radius,me.shadowMapSize=ue.mapSize,me.shadowCameraNear=ue.camera.near,me.shadowCameraFar=ue.camera.far,s.pointShadow[v]=me,s.pointShadowMap[v]=le,s.pointShadowMatrix[v]=z.shadow.matrix,I++}s.point[v]=oe,v++}else if(z.isHemisphereLight){let oe=n.get(z);oe.skyColor.copy(z.color).multiplyScalar(te*E),oe.groundColor.copy(z.groundColor).multiplyScalar(te*E),s.hemi[x]=oe,x++}}y>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let K=s.hash;(K.directionalLength!==_||K.pointLength!==v||K.spotLength!==m||K.rectAreaLength!==y||K.hemiLength!==x||K.numDirectionalShadows!==T||K.numPointShadows!==I||K.numSpotShadows!==D||K.numSpotMaps!==L||K.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=y,s.point.length=v,s.hemi.length=x,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=D+L-W,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=b,K.directionalLength=_,K.pointLength=v,K.spotLength=m,K.rectAreaLength=y,K.hemiLength=x,K.numDirectionalShadows=T,K.numPointShadows=I,K.numSpotShadows=D,K.numSpotMaps=L,K.numLightProbes=b,s.version=aS++)}function c(h,u){let d=0,p=0,g=0,_=0,v=0,m=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let T=h[y];if(T.isDirectionalLight){let I=s.directional[d];I.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),d++}else if(T.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),g++}else if(T.isRectAreaLight){let I=s.rectArea[_];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),o.identity(),a.copy(T.matrixWorld),a.premultiply(m),o.extractRotation(a),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let I=s.point[p];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let I=s.hemi[v];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(m),v++}}}return{setup:l,setupView:c,state:s}}function W0(t,e){let n=new lS(t,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){n.setup(i,u)}function c(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cS(t,e){let n=new WeakMap;function i(r,a=0){let o=n.get(r),l;return o===void 0?(l=new W0(t,e),n.set(r,[l])):a>=o.length?(l=new W0(t,e),o.push(l)):l=o[a],l}function s(){n=new WeakMap}return{get:i,dispose:s}}var Gd=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vd=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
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
}`;function dS(t,e,n){let i=new cl,s=new _e,r=new _e,a=new Vn,o=new Gd({depthPacking:_x}),l=new Vd,c={},h=n.maxTextureSize,u={[xr]:_i,[_i]:xr,[Yn]:Yn},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:hS,fragmentShader:uS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ag;let m=this.type;this.render=function(D,L,W){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let b=t.getRenderTarget(),E=t.getActiveCubeFace(),K=t.getActiveMipmapLevel(),se=t.state;se.setBlending(ms),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);let he=m!==Fs&&this.type===Fs,z=m===Fs&&this.type!==Fs;for(let X=0,te=D.length;X<te;X++){let ce=D[X],le=ce.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let oe=le.getFrameExtents();if(s.multiply(oe),r.copy(le.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,le.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,le.mapSize.y=r.y)),le.map===null||he===!0||z===!0){let me=this.type!==Fs?{minFilter:hi,magFilter:hi}:{};le.map!==null&&le.map.dispose(),le.map=new ui(s.x,s.y,me),le.map.texture.name=ce.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let ue=le.getViewportCount();for(let me=0;me<ue;me++){let we=le.getViewport(me);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),se.viewport(a),le.updateMatrices(ce,me),i=le.getFrustum(),T(L,W,le.camera,ce,this.type)}le.isPointLightShadow!==!0&&this.type===Fs&&y(le,W),le.needsUpdate=!1}m=this.type,v.needsUpdate=!1,t.setRenderTarget(b,E,K)};function y(D,L){let W=e.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ui(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,t.setRenderTarget(D.mapPass),t.clear(),t.renderBufferDirect(L,null,W,d,_,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,t.setRenderTarget(D.map),t.clear(),t.renderBufferDirect(L,null,W,p,_,null)}function x(D,L,W,b){let E=null,K=W.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(K!==void 0)E=K;else if(E=W.isPointLight===!0?l:o,t.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let se=E.uuid,he=L.uuid,z=c[se];z===void 0&&(z={},c[se]=z);let X=z[he];X===void 0&&(X=E.clone(),z[he]=X,L.addEventListener("dispose",I)),E=X}if(E.visible=L.visible,E.wireframe=L.wireframe,b===Fs?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:u[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,W.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let se=t.properties.get(E);se.light=W}return E}function T(D,L,W,b,E){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===Fs)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,D.matrixWorld);let he=e.update(D),z=D.material;if(Array.isArray(z)){let X=he.groups;for(let te=0,ce=X.length;te<ce;te++){let le=X[te],oe=z[le.materialIndex];if(oe&&oe.visible){let ue=x(D,oe,b,E);D.onBeforeShadow(t,D,L,W,he,ue,le),t.renderBufferDirect(W,null,he,ue,D,le),D.onAfterShadow(t,D,L,W,he,ue,le)}}}else if(z.visible){let X=x(D,z,b,E);D.onBeforeShadow(t,D,L,W,he,X,null),t.renderBufferDirect(W,null,he,X,D,null),D.onAfterShadow(t,D,L,W,he,X,null)}}let se=D.children;for(let he=0,z=se.length;he<z;he++)T(se[he],L,W,b,E)}function I(D){D.target.removeEventListener("dispose",I);for(let W in c){let b=c[W],E=D.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function fS(t,e,n){let i=n.isWebGL2;function s(){let U=!1,V=new Vn,q=null,fe=new Vn(0,0,0,0);return{setMask:function(ge){q!==ge&&!U&&(t.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){U=ge},setClear:function(ge,We,dt,bt,ft){ft===!0&&(ge*=bt,We*=bt,dt*=bt),V.set(ge,We,dt,bt),fe.equals(V)===!1&&(t.clearColor(ge,We,dt,bt),fe.copy(V))},reset:function(){U=!1,q=null,fe.set(-1,0,0,0)}}}function r(){let U=!1,V=null,q=null,fe=null;return{setTest:function(ge){ge?Be(t.DEPTH_TEST):Ze(t.DEPTH_TEST)},setMask:function(ge){V!==ge&&!U&&(t.depthMask(ge),V=ge)},setFunc:function(ge){if(q!==ge){switch(ge){case J2:t.depthFunc(t.NEVER);break;case Q2:t.depthFunc(t.ALWAYS);break;case ex:t.depthFunc(t.LESS);break;case Ic:t.depthFunc(t.LEQUAL);break;case tx:t.depthFunc(t.EQUAL);break;case nx:t.depthFunc(t.GEQUAL);break;case ix:t.depthFunc(t.GREATER);break;case sx:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}q=ge}},setLocked:function(ge){U=ge},setClear:function(ge){fe!==ge&&(t.clearDepth(ge),fe=ge)},reset:function(){U=!1,V=null,q=null,fe=null}}}function a(){let U=!1,V=null,q=null,fe=null,ge=null,We=null,dt=null,bt=null,ft=null;return{setTest:function(Tt){U||(Tt?Be(t.STENCIL_TEST):Ze(t.STENCIL_TEST))},setMask:function(Tt){V!==Tt&&!U&&(t.stencilMask(Tt),V=Tt)},setFunc:function(Tt,Ut,Vt){(q!==Tt||fe!==Ut||ge!==Vt)&&(t.stencilFunc(Tt,Ut,Vt),q=Tt,fe=Ut,ge=Vt)},setOp:function(Tt,Ut,Vt){(We!==Tt||dt!==Ut||bt!==Vt)&&(t.stencilOp(Tt,Ut,Vt),We=Tt,dt=Ut,bt=Vt)},setLocked:function(Tt){U=Tt},setClear:function(Tt){ft!==Tt&&(t.clearStencil(Tt),ft=Tt)},reset:function(){U=!1,V=null,q=null,fe=null,ge=null,We=null,dt=null,bt=null,ft=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,_=[],v=null,m=!1,y=null,x=null,T=null,I=null,D=null,L=null,W=null,b=new Ie(0,0,0),E=0,K=!1,se=null,he=null,z=null,X=null,te=null,ce=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,oe=0,ue=t.getParameter(t.VERSION);ue.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(ue)[1]),le=oe>=1):ue.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),le=oe>=2);let me=null,we={},Q=t.getParameter(t.SCISSOR_BOX),de=t.getParameter(t.VIEWPORT),Te=new Vn().fromArray(Q),De=new Vn().fromArray(de);function Ne(U,V,q,fe){let ge=new Uint8Array(4),We=t.createTexture();t.bindTexture(U,We),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let dt=0;dt<q;dt++)i&&(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)?t.texImage3D(V,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(V+dt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return We}let qe={};qe[t.TEXTURE_2D]=Ne(t.TEXTURE_2D,t.TEXTURE_2D,1),qe[t.TEXTURE_CUBE_MAP]=Ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(qe[t.TEXTURE_2D_ARRAY]=Ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),qe[t.TEXTURE_3D]=Ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Be(t.DEPTH_TEST),l.setFunc(Ic),ct(!1),A(wm),Be(t.CULL_FACE),Ue(ms);function Be(U){d[U]!==!0&&(t.enable(U),d[U]=!0)}function Ze(U){d[U]!==!1&&(t.disable(U),d[U]=!1)}function gt(U,V){return p[U]!==V?(t.bindFramebuffer(U,V),p[U]=V,i&&(U===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=V),U===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=V)),!0):!1}function j(U,V){let q=_,fe=!1;if(U)if(q=g.get(V),q===void 0&&(q=[],g.set(V,q)),U.isWebGLMultipleRenderTargets){let ge=U.texture;if(q.length!==ge.length||q[0]!==t.COLOR_ATTACHMENT0){for(let We=0,dt=ge.length;We<dt;We++)q[We]=t.COLOR_ATTACHMENT0+We;q.length=ge.length,fe=!0}}else q[0]!==t.COLOR_ATTACHMENT0&&(q[0]=t.COLOR_ATTACHMENT0,fe=!0);else q[0]!==t.BACK&&(q[0]=t.BACK,fe=!0);fe&&(n.isWebGL2?t.drawBuffers(q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(q))}function mn(U){return v!==U?(t.useProgram(U),v=U,!0):!1}let Ve={[qr]:t.FUNC_ADD,[F2]:t.FUNC_SUBTRACT,[B2]:t.FUNC_REVERSE_SUBTRACT};if(i)Ve[Rm]=t.MIN,Ve[Cm]=t.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(Ve[Rm]=U.MIN_EXT,Ve[Cm]=U.MAX_EXT)}let et={[k2]:t.ZERO,[z2]:t.ONE,[H2]:t.SRC_COLOR,[Sd]:t.SRC_ALPHA,[q2]:t.SRC_ALPHA_SATURATE,[X2]:t.DST_COLOR,[V2]:t.DST_ALPHA,[G2]:t.ONE_MINUS_SRC_COLOR,[Ed]:t.ONE_MINUS_SRC_ALPHA,[$2]:t.ONE_MINUS_DST_COLOR,[W2]:t.ONE_MINUS_DST_ALPHA,[Y2]:t.CONSTANT_COLOR,[j2]:t.ONE_MINUS_CONSTANT_COLOR,[Z2]:t.CONSTANT_ALPHA,[K2]:t.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,V,q,fe,ge,We,dt,bt,ft,Tt){if(U===ms){m===!0&&(Ze(t.BLEND),m=!1);return}if(m===!1&&(Be(t.BLEND),m=!0),U!==O2){if(U!==y||Tt!==K){if((x!==qr||D!==qr)&&(t.blendEquation(t.FUNC_ADD),x=qr,D=qr),Tt)switch(U){case Ja:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vn:t.blendFunc(t.ONE,t.ONE);break;case Tm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Am:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ja:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vn:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Tm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Am:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,I=null,L=null,W=null,b.set(0,0,0),E=0,y=U,K=Tt}return}ge=ge||V,We=We||q,dt=dt||fe,(V!==x||ge!==D)&&(t.blendEquationSeparate(Ve[V],Ve[ge]),x=V,D=ge),(q!==T||fe!==I||We!==L||dt!==W)&&(t.blendFuncSeparate(et[q],et[fe],et[We],et[dt]),T=q,I=fe,L=We,W=dt),(bt.equals(b)===!1||ft!==E)&&(t.blendColor(bt.r,bt.g,bt.b,ft),b.copy(bt),E=ft),y=U,K=!1}function zt(U,V){U.side===Yn?Ze(t.CULL_FACE):Be(t.CULL_FACE);let q=U.side===_i;V&&(q=!q),ct(q),U.blending===Ja&&U.transparent===!1?Ue(ms):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let fe=U.stencilWrite;c.setTest(fe),fe&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),N(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Be(t.SAMPLE_ALPHA_TO_COVERAGE):Ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function ct(U){se!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),se=U)}function A(U){U!==N2?(Be(t.CULL_FACE),U!==he&&(U===wm?t.cullFace(t.BACK):U===D2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ze(t.CULL_FACE),he=U}function f(U){U!==z&&(le&&t.lineWidth(U),z=U)}function N(U,V,q){U?(Be(t.POLYGON_OFFSET_FILL),(X!==V||te!==q)&&(t.polygonOffset(V,q),X=V,te=q)):Ze(t.POLYGON_OFFSET_FILL)}function w(U){U?Be(t.SCISSOR_TEST):Ze(t.SCISSOR_TEST)}function C(U){U===void 0&&(U=t.TEXTURE0+ce-1),me!==U&&(t.activeTexture(U),me=U)}function M(U,V,q){q===void 0&&(me===null?q=t.TEXTURE0+ce-1:q=me);let fe=we[q];fe===void 0&&(fe={type:void 0,texture:void 0},we[q]=fe),(fe.type!==U||fe.texture!==V)&&(me!==q&&(t.activeTexture(q),me=q),t.bindTexture(U,V||qe[U]),fe.type=U,fe.texture=V)}function O(){let U=we[me];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function P(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(U){Te.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function at(U){De.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),De.copy(U))}function vt(U,V){let q=u.get(V);q===void 0&&(q=new WeakMap,u.set(V,q));let fe=q.get(U);fe===void 0&&(fe=t.getUniformBlockIndex(V,U.name),q.set(U,fe))}function Ke(U,V){let fe=u.get(V).get(U);h.get(V)!==fe&&(t.uniformBlockBinding(V,fe,U.__bindingPointIndex),h.set(V,fe))}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},me=null,we={},p={},g=new WeakMap,_=[],v=null,m=!1,y=null,x=null,T=null,I=null,D=null,L=null,W=null,b=new Ie(0,0,0),E=0,K=!1,se=null,he=null,z=null,X=null,te=null,Te.set(0,0,t.canvas.width,t.canvas.height),De.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Be,disable:Ze,bindFramebuffer:gt,drawBuffers:j,useProgram:mn,setBlending:Ue,setMaterial:zt,setFlipSided:ct,setCullFace:A,setLineWidth:f,setPolygonOffset:N,setScissorTest:w,activeTexture:C,bindTexture:M,unbindTexture:O,compressedTexImage2D:P,compressedTexImage3D:$,texImage2D:Le,texImage3D:Re,updateUBOMapping:vt,uniformBlockBinding:Ke,texStorage2D:ze,texStorage3D:tt,texSubImage2D:ne,texSubImage3D:be,compressedTexSubImage2D:ie,compressedTexSubImage3D:rt,scissor:nt,viewport:at,reset:pe}}function pS(t,e,n,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,f){return p?new OffscreenCanvas(A,f):ol("canvas")}function _(A,f,N,w){let C=1;if((A.width>w||A.height>w)&&(C=w/Math.max(A.width,A.height)),C<1||f===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let M=f?Ld:Math.floor,O=M(C*A.width),P=M(C*A.height);u===void 0&&(u=g(O,P));let $=N?g(O,P):u;return $.width=O,$.height=P,$.getContext("2d").drawImage(A,0,0,O,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+O+"x"+P+")."),$}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function v(A){return o0(A.width)&&o0(A.height)}function m(A){return o?!1:A.wrapS!==Ai||A.wrapT!==Ai||A.minFilter!==hi&&A.minFilter!==Fi}function y(A,f){return A.generateMipmaps&&f&&A.minFilter!==hi&&A.minFilter!==Fi}function x(A){t.generateMipmap(A)}function T(A,f,N,w,C=!1){if(o===!1)return f;if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let M=f;if(f===t.RED&&(N===t.FLOAT&&(M=t.R32F),N===t.HALF_FLOAT&&(M=t.R16F),N===t.UNSIGNED_BYTE&&(M=t.R8)),f===t.RED_INTEGER&&(N===t.UNSIGNED_BYTE&&(M=t.R8UI),N===t.UNSIGNED_SHORT&&(M=t.R16UI),N===t.UNSIGNED_INT&&(M=t.R32UI),N===t.BYTE&&(M=t.R8I),N===t.SHORT&&(M=t.R16I),N===t.INT&&(M=t.R32I)),f===t.RG&&(N===t.FLOAT&&(M=t.RG32F),N===t.HALF_FLOAT&&(M=t.RG16F),N===t.UNSIGNED_BYTE&&(M=t.RG8)),f===t.RGBA){let O=C?Uc:Xt.getTransfer(w);N===t.FLOAT&&(M=t.RGBA32F),N===t.HALF_FLOAT&&(M=t.RGBA16F),N===t.UNSIGNED_BYTE&&(M=O===Zt?t.SRGB8_ALPHA8:t.RGBA8),N===t.UNSIGNED_SHORT_4_4_4_4&&(M=t.RGBA4),N===t.UNSIGNED_SHORT_5_5_5_1&&(M=t.RGB5_A1)}return(M===t.R16F||M===t.R32F||M===t.RG16F||M===t.RG32F||M===t.RGBA16F||M===t.RGBA32F)&&e.get("EXT_color_buffer_float"),M}function I(A,f,N){return y(A,N)===!0||A.isFramebufferTexture&&A.minFilter!==hi&&A.minFilter!==Fi?Math.log2(Math.max(f.width,f.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?f.mipmaps.length:1}function D(A){return A===hi||A===Pm||A===Hu?t.NEAREST:t.LINEAR}function L(A){let f=A.target;f.removeEventListener("dispose",L),b(f),f.isVideoTexture&&h.delete(f)}function W(A){let f=A.target;f.removeEventListener("dispose",W),K(f)}function b(A){let f=i.get(A);if(f.__webglInit===void 0)return;let N=A.source,w=d.get(N);if(w){let C=w[f.__cacheKey];C.usedTimes--,C.usedTimes===0&&E(A),Object.keys(w).length===0&&d.delete(N)}i.remove(A)}function E(A){let f=i.get(A);t.deleteTexture(f.__webglTexture);let N=A.source,w=d.get(N);delete w[f.__cacheKey],a.memory.textures--}function K(A){let f=A.texture,N=i.get(A),w=i.get(f);if(w.__webglTexture!==void 0&&(t.deleteTexture(w.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(N.__webglFramebuffer[C]))for(let M=0;M<N.__webglFramebuffer[C].length;M++)t.deleteFramebuffer(N.__webglFramebuffer[C][M]);else t.deleteFramebuffer(N.__webglFramebuffer[C]);N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer[C])}else{if(Array.isArray(N.__webglFramebuffer))for(let C=0;C<N.__webglFramebuffer.length;C++)t.deleteFramebuffer(N.__webglFramebuffer[C]);else t.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&t.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&t.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let C=0;C<N.__webglColorRenderbuffer.length;C++)N.__webglColorRenderbuffer[C]&&t.deleteRenderbuffer(N.__webglColorRenderbuffer[C]);N.__webglDepthRenderbuffer&&t.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let C=0,M=f.length;C<M;C++){let O=i.get(f[C]);O.__webglTexture&&(t.deleteTexture(O.__webglTexture),a.memory.textures--),i.remove(f[C])}i.remove(f),i.remove(A)}let se=0;function he(){se=0}function z(){let A=se;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),se+=1,A}function X(A){let f=[];return f.push(A.wrapS),f.push(A.wrapT),f.push(A.wrapR||0),f.push(A.magFilter),f.push(A.minFilter),f.push(A.anisotropy),f.push(A.internalFormat),f.push(A.format),f.push(A.type),f.push(A.generateMipmaps),f.push(A.premultiplyAlpha),f.push(A.flipY),f.push(A.unpackAlignment),f.push(A.colorSpace),f.join()}function te(A,f){let N=i.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){let w=A.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(N,A,f);return}}n.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+f)}function ce(A,f){let N=i.get(A);if(A.version>0&&N.__version!==A.version){Te(N,A,f);return}n.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+f)}function le(A,f){let N=i.get(A);if(A.version>0&&N.__version!==A.version){Te(N,A,f);return}n.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+f)}function oe(A,f){let N=i.get(A);if(A.version>0&&N.__version!==A.version){De(N,A,f);return}n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+f)}let ue={[rl]:t.REPEAT,[Ai]:t.CLAMP_TO_EDGE,[Ad]:t.MIRRORED_REPEAT},me={[hi]:t.NEAREST,[Pm]:t.NEAREST_MIPMAP_NEAREST,[Hu]:t.NEAREST_MIPMAP_LINEAR,[Fi]:t.LINEAR,[lx]:t.LINEAR_MIPMAP_NEAREST,[al]:t.LINEAR_MIPMAP_LINEAR},we={[yx]:t.NEVER,[Tx]:t.ALWAYS,[Mx]:t.LESS,[gg]:t.LEQUAL,[bx]:t.EQUAL,[wx]:t.GEQUAL,[Sx]:t.GREATER,[Ex]:t.NOTEQUAL};function Q(A,f,N){if(N?(t.texParameteri(A,t.TEXTURE_WRAP_S,ue[f.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ue[f.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ue[f.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,me[f.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,me[f.minFilter])):(t.texParameteri(A,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(A,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(f.wrapS!==Ai||f.wrapT!==Ai)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(A,t.TEXTURE_MAG_FILTER,D(f.magFilter)),t.texParameteri(A,t.TEXTURE_MIN_FILTER,D(f.minFilter)),f.minFilter!==hi&&f.minFilter!==Fi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),f.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,we[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");if(f.magFilter===hi||f.minFilter!==Hu&&f.minFilter!==al||f.type===gr&&e.has("OES_texture_float_linear")===!1||o===!1&&f.type===ts&&e.has("OES_texture_half_float_linear")===!1)return;(f.anisotropy>1||i.get(f).__currentAnisotropy)&&(t.texParameterf(A,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,s.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy)}}function de(A,f){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,f.addEventListener("dispose",L));let w=f.source,C=d.get(w);C===void 0&&(C={},d.set(w,C));let M=X(f);if(M!==A.__cacheKey){C[M]===void 0&&(C[M]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,N=!0),C[M].usedTimes++;let O=C[A.__cacheKey];O!==void 0&&(C[A.__cacheKey].usedTimes--,O.usedTimes===0&&E(f)),A.__cacheKey=M,A.__webglTexture=C[M].texture}return N}function Te(A,f,N){let w=t.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(w=t.TEXTURE_2D_ARRAY),f.isData3DTexture&&(w=t.TEXTURE_3D);let C=de(A,f),M=f.source;n.bindTexture(w,A.__webglTexture,t.TEXTURE0+N);let O=i.get(M);if(M.version!==O.__version||C===!0){n.activeTexture(t.TEXTURE0+N);let P=Xt.getPrimaries(Xt.workingColorSpace),$=f.colorSpace===Bi?null:Xt.getPrimaries(f.colorSpace),ne=f.colorSpace===Bi||P===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=m(f)&&v(f.image)===!1,ie=_(f.image,be,!1,s.maxTextureSize);ie=ct(f,ie);let rt=v(ie)||o,ze=r.convert(f.format,f.colorSpace),tt=r.convert(f.type),Le=T(f.internalFormat,ze,tt,f.colorSpace,f.isVideoTexture);Q(w,f,rt);let Re,nt=f.mipmaps,at=o&&f.isVideoTexture!==!0&&Le!==pg,vt=O.__version===void 0||C===!0,Ke=I(f,ie,rt);if(f.isDepthTexture)Le=t.DEPTH_COMPONENT,o?f.type===gr?Le=t.DEPTH_COMPONENT32F:f.type===mr?Le=t.DEPTH_COMPONENT24:f.type===Zr?Le=t.DEPTH24_STENCIL8:Le=t.DEPTH_COMPONENT16:f.type===gr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),f.format===Kr&&Le===t.DEPTH_COMPONENT&&f.type!==Mf&&f.type!==mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),f.type=mr,tt=r.convert(f.type)),f.format===io&&Le===t.DEPTH_COMPONENT&&(Le=t.DEPTH_STENCIL,f.type!==Zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),f.type=Zr,tt=r.convert(f.type))),vt&&(at?n.texStorage2D(t.TEXTURE_2D,1,Le,ie.width,ie.height):n.texImage2D(t.TEXTURE_2D,0,Le,ie.width,ie.height,0,ze,tt,null));else if(f.isDataTexture)if(nt.length>0&&rt){at&&vt&&n.texStorage2D(t.TEXTURE_2D,Ke,Le,nt[0].width,nt[0].height);for(let pe=0,U=nt.length;pe<U;pe++)Re=nt[pe],at?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,Re.width,Re.height,ze,tt,Re.data):n.texImage2D(t.TEXTURE_2D,pe,Le,Re.width,Re.height,0,ze,tt,Re.data);f.generateMipmaps=!1}else at?(vt&&n.texStorage2D(t.TEXTURE_2D,Ke,Le,ie.width,ie.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ie.width,ie.height,ze,tt,ie.data)):n.texImage2D(t.TEXTURE_2D,0,Le,ie.width,ie.height,0,ze,tt,ie.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){at&&vt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ke,Le,nt[0].width,nt[0].height,ie.depth);for(let pe=0,U=nt.length;pe<U;pe++)Re=nt[pe],f.format!==es?ze!==null?at?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,ie.depth,ze,Re.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pe,Le,Re.width,Re.height,ie.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?n.texSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,ie.depth,ze,tt,Re.data):n.texImage3D(t.TEXTURE_2D_ARRAY,pe,Le,Re.width,Re.height,ie.depth,0,ze,tt,Re.data)}else{at&&vt&&n.texStorage2D(t.TEXTURE_2D,Ke,Le,nt[0].width,nt[0].height);for(let pe=0,U=nt.length;pe<U;pe++)Re=nt[pe],f.format!==es?ze!==null?at?n.compressedTexSubImage2D(t.TEXTURE_2D,pe,0,0,Re.width,Re.height,ze,Re.data):n.compressedTexImage2D(t.TEXTURE_2D,pe,Le,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,Re.width,Re.height,ze,tt,Re.data):n.texImage2D(t.TEXTURE_2D,pe,Le,Re.width,Re.height,0,ze,tt,Re.data)}else if(f.isDataArrayTexture)at?(vt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ke,Le,ie.width,ie.height,ie.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ze,tt,ie.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Le,ie.width,ie.height,ie.depth,0,ze,tt,ie.data);else if(f.isData3DTexture)at?(vt&&n.texStorage3D(t.TEXTURE_3D,Ke,Le,ie.width,ie.height,ie.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ze,tt,ie.data)):n.texImage3D(t.TEXTURE_3D,0,Le,ie.width,ie.height,ie.depth,0,ze,tt,ie.data);else if(f.isFramebufferTexture){if(vt)if(at)n.texStorage2D(t.TEXTURE_2D,Ke,Le,ie.width,ie.height);else{let pe=ie.width,U=ie.height;for(let V=0;V<Ke;V++)n.texImage2D(t.TEXTURE_2D,V,Le,pe,U,0,ze,tt,null),pe>>=1,U>>=1}}else if(nt.length>0&&rt){at&&vt&&n.texStorage2D(t.TEXTURE_2D,Ke,Le,nt[0].width,nt[0].height);for(let pe=0,U=nt.length;pe<U;pe++)Re=nt[pe],at?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,ze,tt,Re):n.texImage2D(t.TEXTURE_2D,pe,Le,ze,tt,Re);f.generateMipmaps=!1}else at?(vt&&n.texStorage2D(t.TEXTURE_2D,Ke,Le,ie.width,ie.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ze,tt,ie)):n.texImage2D(t.TEXTURE_2D,0,Le,ze,tt,ie);y(f,rt)&&x(w),O.__version=M.version,f.onUpdate&&f.onUpdate(f)}A.__version=f.version}function De(A,f,N){if(f.image.length!==6)return;let w=de(A,f),C=f.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+N);let M=i.get(C);if(C.version!==M.__version||w===!0){n.activeTexture(t.TEXTURE0+N);let O=Xt.getPrimaries(Xt.workingColorSpace),P=f.colorSpace===Bi?null:Xt.getPrimaries(f.colorSpace),$=f.colorSpace===Bi||O===P?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ne=f.isCompressedTexture||f.image[0].isCompressedTexture,be=f.image[0]&&f.image[0].isDataTexture,ie=[];for(let pe=0;pe<6;pe++)!ne&&!be?ie[pe]=_(f.image[pe],!1,!0,s.maxCubemapSize):ie[pe]=be?f.image[pe].image:f.image[pe],ie[pe]=ct(f,ie[pe]);let rt=ie[0],ze=v(rt)||o,tt=r.convert(f.format,f.colorSpace),Le=r.convert(f.type),Re=T(f.internalFormat,tt,Le,f.colorSpace),nt=o&&f.isVideoTexture!==!0,at=M.__version===void 0||w===!0,vt=I(f,rt,ze);Q(t.TEXTURE_CUBE_MAP,f,ze);let Ke;if(ne){nt&&at&&n.texStorage2D(t.TEXTURE_CUBE_MAP,vt,Re,rt.width,rt.height);for(let pe=0;pe<6;pe++){Ke=ie[pe].mipmaps;for(let U=0;U<Ke.length;U++){let V=Ke[U];f.format!==es?tt!==null?nt?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U,0,0,V.width,V.height,tt,V.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U,Re,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U,0,0,V.width,V.height,tt,Le,V.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U,Re,V.width,V.height,0,tt,Le,V.data)}}}else{Ke=f.mipmaps,nt&&at&&(Ke.length>0&&vt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,vt,Re,ie[0].width,ie[0].height));for(let pe=0;pe<6;pe++)if(be){nt?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ie[pe].width,ie[pe].height,tt,Le,ie[pe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Re,ie[pe].width,ie[pe].height,0,tt,Le,ie[pe].data);for(let U=0;U<Ke.length;U++){let q=Ke[U].image[pe].image;nt?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U+1,0,0,q.width,q.height,tt,Le,q.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U+1,Re,q.width,q.height,0,tt,Le,q.data)}}else{nt?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,tt,Le,ie[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Re,tt,Le,ie[pe]);for(let U=0;U<Ke.length;U++){let V=Ke[U];nt?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U+1,0,0,tt,Le,V.image[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,U+1,Re,tt,Le,V.image[pe])}}}y(f,ze)&&x(t.TEXTURE_CUBE_MAP),M.__version=C.version,f.onUpdate&&f.onUpdate(f)}A.__version=f.version}function Ne(A,f,N,w,C,M){let O=r.convert(N.format,N.colorSpace),P=r.convert(N.type),$=T(N.internalFormat,O,P,N.colorSpace);if(!i.get(f).__hasExternalTextures){let be=Math.max(1,f.width>>M),ie=Math.max(1,f.height>>M);C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?n.texImage3D(C,M,$,be,ie,f.depth,0,O,P,null):n.texImage2D(C,M,$,be,ie,0,O,P,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,w,C,i.get(N).__webglTexture,0,et(f)):(C===t.TEXTURE_2D||C>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,w,C,i.get(N).__webglTexture,M),n.bindFramebuffer(t.FRAMEBUFFER,null)}function qe(A,f,N){if(t.bindRenderbuffer(t.RENDERBUFFER,A),f.depthBuffer&&!f.stencilBuffer){let w=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(N||Ue(f)){let C=f.depthTexture;C&&C.isDepthTexture&&(C.type===gr?w=t.DEPTH_COMPONENT32F:C.type===mr&&(w=t.DEPTH_COMPONENT24));let M=et(f);Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,M,w,f.width,f.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,M,w,f.width,f.height)}else t.renderbufferStorage(t.RENDERBUFFER,w,f.width,f.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,A)}else if(f.depthBuffer&&f.stencilBuffer){let w=et(f);N&&Ue(f)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,w,t.DEPTH24_STENCIL8,f.width,f.height):Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,w,t.DEPTH24_STENCIL8,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,f.width,f.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,A)}else{let w=f.isWebGLMultipleRenderTargets===!0?f.texture:[f.texture];for(let C=0;C<w.length;C++){let M=w[C],O=r.convert(M.format,M.colorSpace),P=r.convert(M.type),$=T(M.internalFormat,O,P,M.colorSpace),ne=et(f);N&&Ue(f)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,$,f.width,f.height):Ue(f)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,$,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,$,f.width,f.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(A,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(f.depthTexture).__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),te(f.depthTexture,0);let w=i.get(f.depthTexture).__webglTexture,C=et(f);if(f.depthTexture.format===Kr)Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,w,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,w,0);else if(f.depthTexture.format===io)Ue(f)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,w,0,C):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,w,0);else throw new Error("Unknown depthTexture format")}function Ze(A){let f=i.get(A),N=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!f.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Be(f.__webglFramebuffer,A)}else if(N){f.__webglDepthbuffer=[];for(let w=0;w<6;w++)n.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer[w]),f.__webglDepthbuffer[w]=t.createRenderbuffer(),qe(f.__webglDepthbuffer[w],A,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer=t.createRenderbuffer(),qe(f.__webglDepthbuffer,A,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function gt(A,f,N){let w=i.get(A);f!==void 0&&Ne(w.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),N!==void 0&&Ze(A)}function j(A){let f=A.texture,N=i.get(A),w=i.get(f);A.addEventListener("dispose",W),A.isWebGLMultipleRenderTargets!==!0&&(w.__webglTexture===void 0&&(w.__webglTexture=t.createTexture()),w.__version=f.version,a.memory.textures++);let C=A.isWebGLCubeRenderTarget===!0,M=A.isWebGLMultipleRenderTargets===!0,O=v(A)||o;if(C){N.__webglFramebuffer=[];for(let P=0;P<6;P++)if(o&&f.mipmaps&&f.mipmaps.length>0){N.__webglFramebuffer[P]=[];for(let $=0;$<f.mipmaps.length;$++)N.__webglFramebuffer[P][$]=t.createFramebuffer()}else N.__webglFramebuffer[P]=t.createFramebuffer()}else{if(o&&f.mipmaps&&f.mipmaps.length>0){N.__webglFramebuffer=[];for(let P=0;P<f.mipmaps.length;P++)N.__webglFramebuffer[P]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(M)if(s.drawBuffers){let P=A.texture;for(let $=0,ne=P.length;$<ne;$++){let be=i.get(P[$]);be.__webglTexture===void 0&&(be.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Ue(A)===!1){let P=M?f:[f];N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<P.length;$++){let ne=P[$];N.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[$]);let be=r.convert(ne.format,ne.colorSpace),ie=r.convert(ne.type),rt=T(ne.internalFormat,be,ie,ne.colorSpace,A.isXRRenderTarget===!0),ze=et(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,rt,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,N.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=t.createRenderbuffer(),qe(N.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(C){n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture),Q(t.TEXTURE_CUBE_MAP,f,O);for(let P=0;P<6;P++)if(o&&f.mipmaps&&f.mipmaps.length>0)for(let $=0;$<f.mipmaps.length;$++)Ne(N.__webglFramebuffer[P][$],A,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+P,$);else Ne(N.__webglFramebuffer[P],A,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);y(f,O)&&x(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(M){let P=A.texture;for(let $=0,ne=P.length;$<ne;$++){let be=P[$],ie=i.get(be);n.bindTexture(t.TEXTURE_2D,ie.__webglTexture),Q(t.TEXTURE_2D,be,O),Ne(N.__webglFramebuffer,A,be,t.COLOR_ATTACHMENT0+$,t.TEXTURE_2D,0),y(be,O)&&x(t.TEXTURE_2D)}n.unbindTexture()}else{let P=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?P=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(P,w.__webglTexture),Q(P,f,O),o&&f.mipmaps&&f.mipmaps.length>0)for(let $=0;$<f.mipmaps.length;$++)Ne(N.__webglFramebuffer[$],A,f,t.COLOR_ATTACHMENT0,P,$);else Ne(N.__webglFramebuffer,A,f,t.COLOR_ATTACHMENT0,P,0);y(f,O)&&x(P),n.unbindTexture()}A.depthBuffer&&Ze(A)}function mn(A){let f=v(A)||o,N=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let w=0,C=N.length;w<C;w++){let M=N[w];if(y(M,f)){let O=A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,P=i.get(M).__webglTexture;n.bindTexture(O,P),x(O),n.unbindTexture()}}}function Ve(A){if(o&&A.samples>0&&Ue(A)===!1){let f=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],N=A.width,w=A.height,C=t.COLOR_BUFFER_BIT,M=[],O=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,P=i.get(A),$=A.isWebGLMultipleRenderTargets===!0;if($)for(let ne=0;ne<f.length;ne++)n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let ne=0;ne<f.length;ne++){M.push(t.COLOR_ATTACHMENT0+ne),A.depthBuffer&&M.push(O);let be=P.__ignoreDepthValues!==void 0?P.__ignoreDepthValues:!1;if(be===!1&&(A.depthBuffer&&(C|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&(C|=t.STENCIL_BUFFER_BIT)),$&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,P.__webglColorRenderbuffer[ne]),be===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[O]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[O])),$){let ie=i.get(f[ne]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ie,0)}t.blitFramebuffer(0,0,N,w,0,0,N,w,C,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,M)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let ne=0;ne<f.length;ne++){n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,P.__webglColorRenderbuffer[ne]);let be=i.get(f[ne]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.TEXTURE_2D,be,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}}function et(A){return Math.min(s.maxSamples,A.samples)}function Ue(A){let f=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function zt(A){let f=a.render.frame;h.get(A)!==f&&(h.set(A,f),A.update())}function ct(A,f){let N=A.colorSpace,w=A.format,C=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Cd||N!==Gs&&N!==Bi&&(Xt.getTransfer(N)===Zt?o===!1?e.has("EXT_sRGB")===!0&&w===es?(A.format=Cd,A.minFilter=Fi,A.generateMipmaps=!1):f=kc.sRGBToLinear(f):(w!==es||C!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),f}this.allocateTextureUnit=z,this.resetTextureUnits=he,this.setTexture2D=te,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=oe,this.rebindTextures=gt,this.setupRenderTarget=j,this.updateRenderTargetMipmap=mn,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Ue}function mS(t,e,n){let i=n.isWebGL2;function s(r,a=Bi){let o,l=Xt.getTransfer(a);if(r===_r)return t.UNSIGNED_BYTE;if(r===cg)return t.UNSIGNED_SHORT_4_4_4_4;if(r===hg)return t.UNSIGNED_SHORT_5_5_5_1;if(r===cx)return t.BYTE;if(r===hx)return t.SHORT;if(r===Mf)return t.UNSIGNED_SHORT;if(r===lg)return t.INT;if(r===mr)return t.UNSIGNED_INT;if(r===gr)return t.FLOAT;if(r===ts)return i?t.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ux)return t.ALPHA;if(r===es)return t.RGBA;if(r===dx)return t.LUMINANCE;if(r===fx)return t.LUMINANCE_ALPHA;if(r===Kr)return t.DEPTH_COMPONENT;if(r===io)return t.DEPTH_STENCIL;if(r===Cd)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===px)return t.RED;if(r===ug)return t.RED_INTEGER;if(r===mx)return t.RG;if(r===dg)return t.RG_INTEGER;if(r===fg)return t.RGBA_INTEGER;if(r===Gu||r===Vu||r===Wu||r===Xu)if(l===Zt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Gu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Xu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Gu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Xu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Lm||r===Im||r===Nm||r===Dm)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Lm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Im)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Nm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pg)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Um||r===Om)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Um)return l===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Om)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fm||r===Bm||r===km||r===zm||r===Hm||r===Gm||r===Vm||r===Wm||r===Xm||r===$m||r===qm||r===Ym||r===jm||r===Zm)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Fm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Bm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===km)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$m)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ym)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zm)return l===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$u||r===Km||r===Jm)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===$u)return l===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Km)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gx||r===Qm||r===e0||r===t0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===$u)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Qm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===e0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===t0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zr?i?t.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}return{convert:s}}var Wd=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ki=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},gS={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let v=n.getJointPose(_,i),m=this._getHandJoint(c,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new ki;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Xd=class extends yr{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=n.getContextAttributes(),v=null,m=null,y=[],x=[],T=new _e,I=null,D=new qn;D.layers.enable(1),D.viewport=new Vn;let L=new qn;L.layers.enable(2),L.viewport=new Vn;let W=[D,L],b=new Wd;b.layers.enable(1),b.layers.enable(2);let E=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=y[Q];return de===void 0&&(de=new tl,y[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=y[Q];return de===void 0&&(de=new tl,y[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=y[Q];return de===void 0&&(de=new tl,y[Q]=de),de.getHandSpace()};function se(Q){let de=x.indexOf(Q.inputSource);if(de===-1)return;let Te=y[de];Te!==void 0&&(Te.update(Q.inputSource,Q.frame,c||a),Te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function he(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<y.length;Q++){let de=x[Q];de!==null&&(x[Q]=null,y[Q].disconnect(de))}E=null,K=null,e.setRenderTarget(v),p=null,d=null,u=null,s=null,m=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",he),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let de={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new ui(p.framebufferWidth,p.framebufferHeight,{format:es,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let de=null,Te=null,De=null;_.depth&&(De=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=_.stencil?io:Kr,Te=_.stencil?Zr:mr);let Ne={colorFormat:n.RGBA8,depthFormat:De,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new ui(d.textureWidth,d.textureHeight,{format:es,type:_r,depthTexture:new Zc(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let qe=e.properties.get(m);qe.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(Q){for(let de=0;de<Q.removed.length;de++){let Te=Q.removed[de],De=x.indexOf(Te);De>=0&&(x[De]=null,y[De].disconnect(Te))}for(let de=0;de<Q.added.length;de++){let Te=Q.added[de],De=x.indexOf(Te);if(De===-1){for(let qe=0;qe<y.length;qe++)if(qe>=x.length){x.push(Te),De=qe;break}else if(x[qe]===null){x[qe]=Te,De=qe;break}if(De===-1)break}let Ne=y[De];Ne&&Ne.connect(Te)}}let X=new F,te=new F;function ce(Q,de,Te){X.setFromMatrixPosition(de.matrixWorld),te.setFromMatrixPosition(Te.matrixWorld);let De=X.distanceTo(te),Ne=de.projectionMatrix.elements,qe=Te.projectionMatrix.elements,Be=Ne[14]/(Ne[10]-1),Ze=Ne[14]/(Ne[10]+1),gt=(Ne[9]+1)/Ne[5],j=(Ne[9]-1)/Ne[5],mn=(Ne[8]-1)/Ne[0],Ve=(qe[8]+1)/qe[0],et=Be*mn,Ue=Be*Ve,zt=De/(-mn+Ve),ct=zt*-mn;de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ct),Q.translateZ(zt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();let A=Be+zt,f=Ze+zt,N=et-ct,w=Ue+(De-ct),C=gt*Ze/f*A,M=j*Ze/f*A;Q.projectionMatrix.makePerspective(N,w,C,M,A,f),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function le(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;b.near=L.near=D.near=Q.near,b.far=L.far=D.far=Q.far,(E!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,K=b.far);let de=Q.parent,Te=b.cameras;le(b,de);for(let De=0;De<Te.length;De++)le(Te[De],de);Te.length===2?ce(b,D,L):b.projectionMatrix.copy(D.projectionMatrix),oe(Q,b,de)};function oe(Q,de,Te){Te===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Te.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)};let ue=null;function me(Q,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let Te=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let De=!1;Te.length!==b.cameras.length&&(b.cameras.length=0,De=!0);for(let Ne=0;Ne<Te.length;Ne++){let qe=Te[Ne],Be=null;if(p!==null)Be=p.getViewport(qe);else{let gt=u.getViewSubImage(d,qe);Be=gt.viewport,Ne===0&&(e.setRenderTargetTextures(m,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(m))}let Ze=W[Ne];Ze===void 0&&(Ze=new qn,Ze.layers.enable(Ne),Ze.viewport=new Vn,W[Ne]=Ze),Ze.matrix.fromArray(qe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(qe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Be.x,Be.y,Be.width,Be.height),Ne===0&&(b.matrix.copy(Ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),De===!0&&b.cameras.push(Ze)}}for(let Te=0;Te<y.length;Te++){let De=x[Te],Ne=y[Te];De!==null&&Ne!==void 0&&Ne.update(De,de,c||a)}ue&&ue(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let we=new yg;we.setAnimationLoop(me),this.setAnimationLoop=function(Q){ue=Q},this.dispose=function(){}}};function vS(t,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,xg(t)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,y,x,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&p(v,m,T)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,y,x):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===_i&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===_i&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(v.envMap.value=y,v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap){v.lightMap.value=m.lightMap;let x=t._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=m.lightMapIntensity*x,n(m.lightMap,v.lightMapTransform)}m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,y,x){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*y,v.scale.value=x*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),e.get(m).envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,y){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_i&&v.clearcoatNormalScale.value.negate())),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){let y=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _S(t,e,n,i){let s={},r={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let T=x.program;i.uniformBlockBinding(y,T)}function c(y,x){let T=s[y.id];T===void 0&&(g(y),T=h(y),s[y.id]=T,y.addEventListener("dispose",v));let I=x.program;i.updateUBOMapping(y,I);let D=e.render.frame;r[y.id]!==D&&(d(y),r[y.id]=D)}function h(y){let x=u();y.__bindingPointIndex=x;let T=t.createBuffer(),I=y.__size,D=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,I,D),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,T),T}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],T=y.uniforms,I=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let D=0,L=T.length;D<L;D++){let W=Array.isArray(T[D])?T[D]:[T[D]];for(let b=0,E=W.length;b<E;b++){let K=W[b];if(p(K,D,b,I)===!0){let se=K.__offset,he=Array.isArray(K.value)?K.value:[K.value],z=0;for(let X=0;X<he.length;X++){let te=he[X],ce=_(te);typeof te=="number"||typeof te=="boolean"?(K.__data[0]=te,t.bufferSubData(t.UNIFORM_BUFFER,se+z,K.__data)):te.isMatrix3?(K.__data[0]=te.elements[0],K.__data[1]=te.elements[1],K.__data[2]=te.elements[2],K.__data[3]=0,K.__data[4]=te.elements[3],K.__data[5]=te.elements[4],K.__data[6]=te.elements[5],K.__data[7]=0,K.__data[8]=te.elements[6],K.__data[9]=te.elements[7],K.__data[10]=te.elements[8],K.__data[11]=0):(te.toArray(K.__data,z),z+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,se,K.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(y,x,T,I){let D=y.value,L=x+"_"+T;if(I[L]===void 0)return typeof D=="number"||typeof D=="boolean"?I[L]=D:I[L]=D.clone(),!0;{let W=I[L];if(typeof D=="number"||typeof D=="boolean"){if(W!==D)return I[L]=D,!0}else if(W.equals(D)===!1)return W.copy(D),!0}return!1}function g(y){let x=y.uniforms,T=0,I=16;for(let L=0,W=x.length;L<W;L++){let b=Array.isArray(x[L])?x[L]:[x[L]];for(let E=0,K=b.length;E<K;E++){let se=b[E],he=Array.isArray(se.value)?se.value:[se.value];for(let z=0,X=he.length;z<X;z++){let te=he[z],ce=_(te),le=T%I;le!==0&&I-le<ce.boundary&&(T+=I-le),se.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=T,T+=ce.storage}}}let D=T%I;return D>0&&(T+=I-D),y.__size=T,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function v(y){let x=y.target;x.removeEventListener("dispose",v);let T=a.indexOf(x.__bindingPointIndex);a.splice(T,1),t.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let y in s)t.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Qr=class{constructor(e={}){let{canvas:n=Rx(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,m=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this._useLegacyLights=!1,this.toneMapping=vr,this.toneMappingExposure=1;let x=this,T=!1,I=0,D=0,L=null,W=-1,b=null,E=new Vn,K=new Vn,se=null,he=new Ie(0),z=0,X=n.width,te=n.height,ce=1,le=null,oe=null,ue=new Vn(0,0,X,te),me=new Vn(0,0,X,te),we=!1,Q=new cl,de=!1,Te=!1,De=null,Ne=new hn,qe=new _e,Be=new F,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function gt(){return L===null?ce:1}let j=i;function mn(S,G){for(let Z=0;Z<S.length;Z++){let ee=S[Z],Y=n.getContext(ee,G);if(Y!==null)return Y}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",pe,!1),n.addEventListener("webglcontextrestored",U,!1),n.addEventListener("webglcontextcreationerror",V,!1),j===null){let G=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&G.shift(),j=mn(G,S),j===null)throw mn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&j instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),j.getShaderPrecisionFormat===void 0&&(j.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ve,et,Ue,zt,ct,A,f,N,w,C,M,O,P,$,ne,be,ie,rt,ze,tt,Le,Re,nt,at;function vt(){Ve=new F3(j),et=new L3(j,Ve,e),Ve.init(et),Re=new mS(j,Ve,et),Ue=new fS(j,Ve,et),zt=new z3(j),ct=new tS,A=new pS(j,Ve,Ue,ct,et,Re,zt),f=new N3(x),N=new O3(x),w=new Yx(j,et),nt=new C3(j,Ve,w,et),C=new B3(j,w,zt,nt),M=new W3(j,C,w,zt),ze=new V3(j,et,A),be=new I3(ct),O=new eS(x,f,N,Ve,et,nt,be),P=new vS(x,ct),$=new iS,ne=new cS(Ve,et),rt=new R3(x,f,N,Ue,M,d,l),ie=new dS(x,M,et),at=new _S(j,zt,et,Ue),tt=new P3(j,Ve,zt,et),Le=new k3(j,Ve,zt,et),zt.programs=O.programs,x.capabilities=et,x.extensions=Ve,x.properties=ct,x.renderLists=$,x.shadowMap=ie,x.state=Ue,x.info=zt}vt();let Ke=new Xd(x,j);this.xr=Ke,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let S=Ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(S){S!==void 0&&(ce=S,this.setSize(X,te,!1))},this.getSize=function(S){return S.set(X,te)},this.setSize=function(S,G,Z=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,te=G,n.width=Math.floor(S*ce),n.height=Math.floor(G*ce),Z===!0&&(n.style.width=S+"px",n.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(X*ce,te*ce).floor()},this.setDrawingBufferSize=function(S,G,Z){X=S,te=G,ce=Z,n.width=Math.floor(S*Z),n.height=Math.floor(G*Z),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,G,Z,ee){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,G,Z,ee),Ue.viewport(E.copy(ue).multiplyScalar(ce).floor())},this.getScissor=function(S){return S.copy(me)},this.setScissor=function(S,G,Z,ee){S.isVector4?me.set(S.x,S.y,S.z,S.w):me.set(S,G,Z,ee),Ue.scissor(K.copy(me).multiplyScalar(ce).floor())},this.getScissorTest=function(){return we},this.setScissorTest=function(S){Ue.setScissorTest(we=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){oe=S},this.getClearColor=function(S){return S.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(S=!0,G=!0,Z=!0){let ee=0;if(S){let Y=!1;if(L!==null){let Pe=L.texture.format;Y=Pe===fg||Pe===dg||Pe===ug}if(Y){let Pe=L.texture.type,He=Pe===_r||Pe===mr||Pe===Mf||Pe===Zr||Pe===cg||Pe===hg,it=rt.getClearColor(),lt=rt.getClearAlpha(),yt=it.r,ut=it.g,pt=it.b;He?(p[0]=yt,p[1]=ut,p[2]=pt,p[3]=lt,j.clearBufferuiv(j.COLOR,0,p)):(g[0]=yt,g[1]=ut,g[2]=pt,g[3]=lt,j.clearBufferiv(j.COLOR,0,g))}else ee|=j.COLOR_BUFFER_BIT}G&&(ee|=j.DEPTH_BUFFER_BIT),Z&&(ee|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pe,!1),n.removeEventListener("webglcontextrestored",U,!1),n.removeEventListener("webglcontextcreationerror",V,!1),$.dispose(),ne.dispose(),ct.dispose(),f.dispose(),N.dispose(),M.dispose(),nt.dispose(),at.dispose(),O.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",ft),Ke.removeEventListener("sessionend",Tt),De&&(De.dispose(),De=null),Ut.stop()};function pe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=zt.autoReset,G=ie.enabled,Z=ie.autoUpdate,ee=ie.needsUpdate,Y=ie.type;vt(),zt.autoReset=S,ie.enabled=G,ie.autoUpdate=Z,ie.needsUpdate=ee,ie.type=Y}function V(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function q(S){let G=S.target;G.removeEventListener("dispose",q),fe(G)}function fe(S){ge(S),ct.remove(S)}function ge(S){let G=ct.get(S).programs;G!==void 0&&(G.forEach(function(Z){O.releaseProgram(Z)}),S.isShaderMaterial&&O.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,Z,ee,Y,Pe){G===null&&(G=Ze);let He=Y.isMesh&&Y.matrixWorld.determinant()<0,it=en(S,G,Z,ee,Y);Ue.setMaterial(ee,He);let lt=Z.index,yt=1;if(ee.wireframe===!0){if(lt=C.getWireframeAttribute(Z),lt===void 0)return;yt=2}let ut=Z.drawRange,pt=Z.attributes.position,dn=ut.start*yt,oi=(ut.start+ut.count)*yt;Pe!==null&&(dn=Math.max(dn,Pe.start*yt),oi=Math.min(oi,(Pe.start+Pe.count)*yt)),lt!==null?(dn=Math.max(dn,0),oi=Math.min(oi,lt.count)):pt!=null&&(dn=Math.max(dn,0),oi=Math.min(oi,pt.count));let En=oi-dn;if(En<0||En===1/0)return;nt.setup(Y,ee,it,Z,lt);let Zi,sn=tt;if(lt!==null&&(Zi=w.get(lt),sn=Le,sn.setIndex(Zi)),Y.isMesh)ee.wireframe===!0?(Ue.setLineWidth(ee.wireframeLinewidth*gt()),sn.setMode(j.LINES)):sn.setMode(j.TRIANGLES);else if(Y.isLine){let St=ee.linewidth;St===void 0&&(St=1),Ue.setLineWidth(St*gt()),Y.isLineSegments?sn.setMode(j.LINES):Y.isLineLoop?sn.setMode(j.LINE_LOOP):sn.setMode(j.LINE_STRIP)}else Y.isPoints?sn.setMode(j.POINTS):Y.isSprite&&sn.setMode(j.TRIANGLES);if(Y.isBatchedMesh)sn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)sn.renderInstances(dn,En,Y.count);else if(Z.isInstancedBufferGeometry){let St=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ho=Math.min(Z.instanceCount,St);sn.renderInstances(dn,En,Ho)}else sn.render(dn,En)};function We(S,G,Z){S.transparent===!0&&S.side===Yn&&S.forceSinglePass===!1?(S.side=_i,S.needsUpdate=!0,ti(S,G,Z),S.side=xr,S.needsUpdate=!0,ti(S,G,Z),S.side=Yn):ti(S,G,Z)}this.compile=function(S,G,Z=null){Z===null&&(Z=S),v=ne.get(Z),v.init(),y.push(v),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),S!==Z&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(x._useLegacyLights);let ee=new Set;return S.traverse(function(Y){let Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let it=Pe[He];We(it,Z,Y),ee.add(it)}else We(Pe,Z,Y),ee.add(Pe)}),y.pop(),v=null,ee},this.compileAsync=function(S,G,Z=null){let ee=this.compile(S,G,Z);return new Promise(Y=>{function Pe(){if(ee.forEach(function(He){ct.get(He).currentProgram.isReady()&&ee.delete(He)}),ee.size===0){Y(S);return}setTimeout(Pe,10)}Ve.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let dt=null;function bt(S){dt&&dt(S)}function ft(){Ut.stop()}function Tt(){Ut.start()}let Ut=new yg;Ut.setAnimationLoop(bt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(S){dt=S,Ke.setAnimationLoop(S),S===null?Ut.stop():Ut.start()},Ke.addEventListener("sessionstart",ft),Ke.addEventListener("sessionend",Tt),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(G),G=Ke.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,G,L),v=ne.get(S,y.length),v.init(),y.push(v),Ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Q.setFromProjectionMatrix(Ne),Te=this.localClippingEnabled,de=be.init(this.clippingPlanes,Te),_=$.get(S,m.length),_.init(),m.push(_),Vt(S,G,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(le,oe),this.info.render.frame++,de===!0&&be.beginShadows();let Z=v.state.shadowsArray;if(ie.render(Z,S,G),de===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),rt.render(_,S),v.setupLights(x._useLegacyLights),G.isArrayCamera){let ee=G.cameras;for(let Y=0,Pe=ee.length;Y<Pe;Y++){let He=ee[Y];In(_,S,He,He.viewport)}}else In(_,S,G);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(x,S,G),nt.resetDefaultState(),W=-1,b=null,y.pop(),y.length>0?v=y[y.length-1]:v=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Vt(S,G,Z,ee){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){ee&&Be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ne);let He=M.update(S),it=S.material;it.visible&&_.push(S,He,it,Z,Be.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){let He=M.update(S),it=S.material;if(ee&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Be.copy(S.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Be.copy(He.boundingSphere.center)),Be.applyMatrix4(S.matrixWorld).applyMatrix4(Ne)),Array.isArray(it)){let lt=He.groups;for(let yt=0,ut=lt.length;yt<ut;yt++){let pt=lt[yt],dn=it[pt.materialIndex];dn&&dn.visible&&_.push(S,He,dn,Z,Be.z,pt)}}else it.visible&&_.push(S,He,it,Z,Be.z,null)}}let Pe=S.children;for(let He=0,it=Pe.length;He<it;He++)Vt(Pe[He],G,Z,ee)}function In(S,G,Z,ee){let Y=S.opaque,Pe=S.transmissive,He=S.transparent;v.setupLightsView(Z),de===!0&&be.setGlobalState(x.clippingPlanes,Z),Pe.length>0&&st(Y,Pe,G,Z),ee&&Ue.viewport(E.copy(ee)),Y.length>0&&At(Y,G,Z),Pe.length>0&&At(Pe,G,Z),He.length>0&&At(He,G,Z),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function st(S,G,Z,ee){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Pe=et.isWebGL2;De===null&&(De=new ui(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")?ts:_r,minFilter:al,samples:Pe?4:0})),x.getDrawingBufferSize(qe),Pe?De.setSize(qe.x,qe.y):De.setSize(Ld(qe.x),Ld(qe.y));let He=x.getRenderTarget();x.setRenderTarget(De),x.getClearColor(he),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear();let it=x.toneMapping;x.toneMapping=vr,At(S,Z,ee),A.updateMultisampleRenderTarget(De),A.updateRenderTargetMipmap(De);let lt=!1;for(let yt=0,ut=G.length;yt<ut;yt++){let pt=G[yt],dn=pt.object,oi=pt.geometry,En=pt.material,Zi=pt.group;if(En.side===Yn&&dn.layers.test(ee.layers)){let sn=En.side;En.side=_i,En.needsUpdate=!0,or(dn,Z,ee,oi,En,Zi),En.side=sn,En.needsUpdate=!0,lt=!0}}lt===!0&&(A.updateMultisampleRenderTarget(De),A.updateRenderTargetMipmap(De)),x.setRenderTarget(He),x.setClearColor(he,z),x.toneMapping=it}function At(S,G,Z){let ee=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Pe=S.length;Y<Pe;Y++){let He=S[Y],it=He.object,lt=He.geometry,yt=ee===null?He.material:ee,ut=He.group;it.layers.test(Z.layers)&&or(it,G,Z,lt,yt,ut)}}function or(S,G,Z,ee,Y,Pe){S.onBeforeRender(x,G,Z,ee,Y,Pe),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(x,G,Z,ee,S,Pe),Y.transparent===!0&&Y.side===Yn&&Y.forceSinglePass===!1?(Y.side=_i,Y.needsUpdate=!0,x.renderBufferDirect(Z,G,ee,Y,S,Pe),Y.side=xr,Y.needsUpdate=!0,x.renderBufferDirect(Z,G,ee,Y,S,Pe),Y.side=Yn):x.renderBufferDirect(Z,G,ee,Y,S,Pe),S.onAfterRender(x,G,Z,ee,Y,Pe)}function ti(S,G,Z){G.isScene!==!0&&(G=Ze);let ee=ct.get(S),Y=v.state.lights,Pe=v.state.shadowsArray,He=Y.state.version,it=O.getParameters(S,Y.state,Pe,G,Z),lt=O.getProgramCacheKey(it),yt=ee.programs;ee.environment=S.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(S.isMeshStandardMaterial?N:f).get(S.envMap||ee.environment),yt===void 0&&(S.addEventListener("dispose",q),yt=new Map,ee.programs=yt);let ut=yt.get(lt);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===He)return Ps(S,it),ut}else it.uniforms=O.getUniforms(S),S.onBuild(Z,it,x),S.onBeforeCompile(it,x),ut=O.acquireProgram(it,lt),yt.set(lt,ut),ee.uniforms=it.uniforms;let pt=ee.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(pt.clippingPlanes=be.uniform),Ps(S,it),ee.needsLights=lr(S),ee.lightsStateVersion=He,ee.needsLights&&(pt.ambientLightColor.value=Y.state.ambient,pt.lightProbe.value=Y.state.probe,pt.directionalLights.value=Y.state.directional,pt.directionalLightShadows.value=Y.state.directionalShadow,pt.spotLights.value=Y.state.spot,pt.spotLightShadows.value=Y.state.spotShadow,pt.rectAreaLights.value=Y.state.rectArea,pt.ltc_1.value=Y.state.rectAreaLTC1,pt.ltc_2.value=Y.state.rectAreaLTC2,pt.pointLights.value=Y.state.point,pt.pointLightShadows.value=Y.state.pointShadow,pt.hemisphereLights.value=Y.state.hemi,pt.directionalShadowMap.value=Y.state.directionalShadowMap,pt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,pt.spotShadowMap.value=Y.state.spotShadowMap,pt.spotLightMatrix.value=Y.state.spotLightMatrix,pt.spotLightMap.value=Y.state.spotLightMap,pt.pointShadowMap.value=Y.state.pointShadowMap,pt.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=ut,ee.uniformsList=null,ut}function ai(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=eo.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Ps(S,G){let Z=ct.get(S);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function en(S,G,Z,ee,Y){G.isScene!==!0&&(G=Ze),A.resetTextureUnits();let Pe=G.fog,He=ee.isMeshStandardMaterial?G.environment:null,it=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gs,lt=(ee.isMeshStandardMaterial?N:f).get(ee.envMap||He),yt=ee.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ut=!!Z.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),pt=!!Z.morphAttributes.position,dn=!!Z.morphAttributes.normal,oi=!!Z.morphAttributes.color,En=vr;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(En=x.toneMapping);let Zi=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,sn=Zi!==void 0?Zi.length:0,St=ct.get(ee),Ho=v.state.lights;if(de===!0&&(Te===!0||S!==b)){let J=S===b&&ee.id===W;be.setState(ee,S,J)}let tn=!1;ee.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Ho.state.version||St.outputColorSpace!==it||Y.isBatchedMesh&&St.batching===!1||!Y.isBatchedMesh&&St.batching===!0||Y.isInstancedMesh&&St.instancing===!1||!Y.isInstancedMesh&&St.instancing===!0||Y.isSkinnedMesh&&St.skinning===!1||!Y.isSkinnedMesh&&St.skinning===!0||Y.isInstancedMesh&&St.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&St.instancingColor===!1&&Y.instanceColor!==null||St.envMap!==lt||ee.fog===!0&&St.fog!==Pe||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==be.numPlanes||St.numIntersection!==be.numIntersection)||St.vertexAlphas!==yt||St.vertexTangents!==ut||St.morphTargets!==pt||St.morphNormals!==dn||St.morphColors!==oi||St.toneMapping!==En||et.isWebGL2===!0&&St.morphTargetsCount!==sn)&&(tn=!0):(tn=!0,St.__version=ee.version);let fs=St.currentProgram;tn===!0&&(fs=ti(ee,G,Y));let Ql=!1,zr=!1,Go=!1,B=fs.getUniforms(),re=St.uniforms;if(Ue.useProgram(fs.program)&&(Ql=!0,zr=!0,Go=!0),ee.id!==W&&(W=ee.id,zr=!0),Ql||b!==S){B.setValue(j,"projectionMatrix",S.projectionMatrix),B.setValue(j,"viewMatrix",S.matrixWorldInverse);let J=B.map.cameraPosition;J!==void 0&&J.setValue(j,Be.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&B.setValue(j,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&B.setValue(j,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,zr=!0,Go=!0)}if(Y.isSkinnedMesh){B.setOptional(j,Y,"bindMatrix"),B.setOptional(j,Y,"bindMatrixInverse");let J=Y.skeleton;J&&(et.floatVertexTextures?(J.boneTexture===null&&J.computeBoneTexture(),B.setValue(j,"boneTexture",J.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(B.setOptional(j,Y,"batchingTexture"),B.setValue(j,"batchingTexture",Y._matricesTexture,A));let k=Z.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0&&et.isWebGL2===!0)&&ze.update(Y,Z,fs),(zr||St.receiveShadow!==Y.receiveShadow)&&(St.receiveShadow=Y.receiveShadow,B.setValue(j,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(re.envMap.value=lt,re.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),zr&&(B.setValue(j,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&Ye(re,Go),Pe&&ee.fog===!0&&P.refreshFogUniforms(re,Pe),P.refreshMaterialUniforms(re,ee,ce,te,De),eo.upload(j,ai(St),re,A)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(eo.upload(j,ai(St),re,A),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&B.setValue(j,"center",Y.center),B.setValue(j,"modelViewMatrix",Y.modelViewMatrix),B.setValue(j,"normalMatrix",Y.normalMatrix),B.setValue(j,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let J=ee.uniformsGroups;for(let ve=0,ke=J.length;ve<ke;ve++)if(et.isWebGL2){let xe=J[ve];at.update(xe,fs),at.bind(xe,fs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fs}function Ye(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function lr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,G,Z){ct.get(S.texture).__webglTexture=G,ct.get(S.depthTexture).__webglTexture=Z;let ee=ct.get(S);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=Z===void 0,ee.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,G){let Z=ct.get(S);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,Z=0){L=S,I=G,D=Z;let ee=!0,Y=null,Pe=!1,He=!1;if(S){let lt=ct.get(S);lt.__useDefaultFramebuffer!==void 0?(Ue.bindFramebuffer(j.FRAMEBUFFER,null),ee=!1):lt.__webglFramebuffer===void 0?A.setupRenderTarget(S):lt.__hasExternalTextures&&A.rebindTextures(S,ct.get(S.texture).__webglTexture,ct.get(S.depthTexture).__webglTexture);let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(He=!0);let ut=ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ut[G])?Y=ut[G][Z]:Y=ut[G],Pe=!0):et.isWebGL2&&S.samples>0&&A.useMultisampledRTT(S)===!1?Y=ct.get(S).__webglMultisampledFramebuffer:Array.isArray(ut)?Y=ut[Z]:Y=ut,E.copy(S.viewport),K.copy(S.scissor),se=S.scissorTest}else E.copy(ue).multiplyScalar(ce).floor(),K.copy(me).multiplyScalar(ce).floor(),se=we;if(Ue.bindFramebuffer(j.FRAMEBUFFER,Y)&&et.drawBuffers&&ee&&Ue.drawBuffers(S,Y),Ue.viewport(E),Ue.scissor(K),Ue.setScissorTest(se),Pe){let lt=ct.get(S.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+G,lt.__webglTexture,Z)}else if(He){let lt=ct.get(S.texture),yt=G||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,lt.__webglTexture,Z||0,yt)}W=-1},this.readRenderTargetPixels=function(S,G,Z,ee,Y,Pe,He){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(it=it[He]),it){Ue.bindFramebuffer(j.FRAMEBUFFER,it);try{let lt=S.texture,yt=lt.format,ut=lt.type;if(yt!==es&&Re.convert(yt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let pt=ut===ts&&(Ve.has("EXT_color_buffer_half_float")||et.isWebGL2&&Ve.has("EXT_color_buffer_float"));if(ut!==_r&&Re.convert(ut)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ut===gr&&(et.isWebGL2||Ve.has("OES_texture_float")||Ve.has("WEBGL_color_buffer_float")))&&!pt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-ee&&Z>=0&&Z<=S.height-Y&&j.readPixels(G,Z,ee,Y,Re.convert(yt),Re.convert(ut),Pe)}finally{let lt=L!==null?ct.get(L).__webglFramebuffer:null;Ue.bindFramebuffer(j.FRAMEBUFFER,lt)}}},this.copyFramebufferToTexture=function(S,G,Z=0){let ee=Math.pow(2,-Z),Y=Math.floor(G.image.width*ee),Pe=Math.floor(G.image.height*ee);A.setTexture2D(G,0),j.copyTexSubImage2D(j.TEXTURE_2D,Z,0,0,S.x,S.y,Y,Pe),Ue.unbindTexture()},this.copyTextureToTexture=function(S,G,Z,ee=0){let Y=G.image.width,Pe=G.image.height,He=Re.convert(Z.format),it=Re.convert(Z.type);A.setTexture2D(Z,0),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Z.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Z.unpackAlignment),G.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,ee,S.x,S.y,Y,Pe,He,it,G.image.data):G.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,ee,S.x,S.y,G.mipmaps[0].width,G.mipmaps[0].height,He,G.mipmaps[0].data):j.texSubImage2D(j.TEXTURE_2D,ee,S.x,S.y,He,it,G.image),ee===0&&Z.generateMipmaps&&j.generateMipmap(j.TEXTURE_2D),Ue.unbindTexture()},this.copyTextureToTexture3D=function(S,G,Z,ee,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pe=S.max.x-S.min.x+1,He=S.max.y-S.min.y+1,it=S.max.z-S.min.z+1,lt=Re.convert(ee.format),yt=Re.convert(ee.type),ut;if(ee.isData3DTexture)A.setTexture3D(ee,0),ut=j.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)A.setTexture2DArray(ee,0),ut=j.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,ee.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,ee.unpackAlignment);let pt=j.getParameter(j.UNPACK_ROW_LENGTH),dn=j.getParameter(j.UNPACK_IMAGE_HEIGHT),oi=j.getParameter(j.UNPACK_SKIP_PIXELS),En=j.getParameter(j.UNPACK_SKIP_ROWS),Zi=j.getParameter(j.UNPACK_SKIP_IMAGES),sn=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;j.pixelStorei(j.UNPACK_ROW_LENGTH,sn.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,sn.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,S.min.x),j.pixelStorei(j.UNPACK_SKIP_ROWS,S.min.y),j.pixelStorei(j.UNPACK_SKIP_IMAGES,S.min.z),Z.isDataTexture||Z.isData3DTexture?j.texSubImage3D(ut,Y,G.x,G.y,G.z,Pe,He,it,lt,yt,sn.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),j.compressedTexSubImage3D(ut,Y,G.x,G.y,G.z,Pe,He,it,lt,sn.data)):j.texSubImage3D(ut,Y,G.x,G.y,G.z,Pe,He,it,lt,yt,sn),j.pixelStorei(j.UNPACK_ROW_LENGTH,pt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,dn),j.pixelStorei(j.UNPACK_SKIP_PIXELS,oi),j.pixelStorei(j.UNPACK_SKIP_ROWS,En),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Zi),Y===0&&ee.generateMipmaps&&j.generateMipmap(ut),Ue.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ue.unbindTexture()},this.resetState=function(){I=0,D=0,L=null,Ue.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===Sf?"display-p3":"srgb",n.unpackColorSpace=Xt.workingColorSpace===ph?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qt?Jr:mg}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Jr?qt:Gs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},$d=class extends Qr{};$d.prototype.isWebGL1Renderer=!0;var ao=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},qd=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Rd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new F,Kc=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)li.fromBufferAttribute(this,n),li.applyMatrix4(e),this.setXYZ(n,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)li.fromBufferAttribute(this,n),li.applyNormalMatrix(e),this.setXYZ(n,li.x,li.y,li.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)li.fromBufferAttribute(this,n),li.transformDirection(e),this.setXYZ(n,li.x,li.y,li.z);return this}setX(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=ks(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=ks(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=ks(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=ks(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Kt(n,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Mt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mr=class extends gs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wa,jo=new F,Xa=new F,$a=new F,qa=new _e,Zo=new _e,Tg=new hn,bc=new F,Ko=new F,Sc=new F,X0=new _e,_d=new _e,$0=new _e,ea=class extends On{constructor(e=new Mr){if(super(),this.isSprite=!0,this.type="Sprite",Wa===void 0){Wa=new Jt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qd(n,5);Wa.setIndex([0,1,2,0,2,3]),Wa.setAttribute("position",new Kc(i,3,0,!1)),Wa.setAttribute("uv",new Kc(i,2,3,!1))}this.geometry=Wa,this.material=e,this.center=new _e(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xa.setFromMatrixScale(this.matrixWorld),Tg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xa.multiplyScalar(-$a.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ec(bc.set(-.5,-.5,0),$a,a,Xa,s,r),Ec(Ko.set(.5,-.5,0),$a,a,Xa,s,r),Ec(Sc.set(.5,.5,0),$a,a,Xa,s,r),X0.set(0,0),_d.set(1,0),$0.set(1,1);let o=e.ray.intersectTriangle(bc,Ko,Sc,!1,jo);if(o===null&&(Ec(Ko.set(-.5,.5,0),$a,a,Xa,s,r),_d.set(0,1),o=e.ray.intersectTriangle(bc,Sc,Ko,!1,jo),o===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||n.push({distance:l,point:jo.clone(),uv:jr.getInterpolation(jo,bc,Ko,Sc,X0,_d,$0,new _e),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ec(t,e,n,i,s,r){qa.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Zo.x=r*qa.x-s*qa.y,Zo.y=s*qa.x+r*qa.y):Zo.copy(qa),t.copy(e),t.x+=Zo.x,t.y+=Zo.y,t.applyMatrix4(Tg)}var Jc=class extends Mt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ya=new hn,q0=new hn,wc=[],Y0=new Vs,xS=new hn,Jo=new Yt,Qo=new jn,br=class extends Yt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xS)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ya),Y0.copy(e.boundingBox).applyMatrix4(Ya),this.boundingBox.union(Y0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ya),Qo.copy(e.boundingSphere).applyMatrix4(Ya),this.boundingSphere.union(Qo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ya),q0.multiplyMatrices(i,Ya),Jo.matrixWorld=q0,Jo.raycast(e,wc);for(let a=0,o=wc.length;a<o;a++){let l=wc[a];l.instanceId=r,l.object=this,n.push(l)}wc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yd=class extends gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},j0=new hn,jd=new Gc,Tc=new jn,Ac=new F,is=class extends On{constructor(e=new Jt,n=new Yd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;j0.copy(s).invert(),jd.copy(e.ray).applyMatrix4(j0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){let v=c.getX(g);Ac.fromBufferAttribute(u,v),Z0(Ac,v,l,s,e,n,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Ac.fromBufferAttribute(u,g),Z0(Ac,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Z0(t,e,n,i,s,r,a){let o=jd.distanceSqToPoint(t);if(o<n){let l=new F;jd.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Ws=class extends Ri{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new _e:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new F,s=[],r=[],a=[],o=new F,l=new hn;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($n(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos($n(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hl=class extends di{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new _e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zd=class extends hl{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Rc=new F,xd=new wf,yd=new wf,Md=new wf,ul=class extends di{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new F){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rc.subVectors(s[0],s[1]).add(s[0]),c=Rc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),v<1e-4&&(v=_),xd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,v),yd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,v),Md.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,v)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Md.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(xd.calc(l),yd.calc(l),Md.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function K0(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function yS(t,e){let n=1-t;return n*n*e}function MS(t,e){return 2*(1-t)*t*e}function bS(t,e){return t*t*e}function nl(t,e,n,i){return yS(t,e)+MS(t,n)+bS(t,i)}function SS(t,e){let n=1-t;return n*n*n*e}function ES(t,e){let n=1-t;return 3*n*n*t*e}function wS(t,e){return 3*(1-t)*t*t*e}function TS(t,e){return t*t*t*e}function il(t,e,n,i,s){return SS(t,e)+ES(t,n)+wS(t,i)+TS(t,s)}var Qc=class extends di{constructor(e=new _e,n=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new _e){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(il(e,s.x,r.x,a.x,o.x),il(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kd=class extends di{constructor(e=new F,n=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new F){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(il(e,s.x,r.x,a.x,o.x),il(e,s.y,r.y,a.y,o.y),il(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eh=class extends di{constructor(e=new _e,n=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new _e){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new _e){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jd=class extends di{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends di{constructor(e=new _e,n=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new _e){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(nl(e,s.x,r.x,a.x),nl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qd=class extends di{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(nl(e,s.x,r.x,a.x),nl(e,s.y,r.y,a.y),nl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new _e){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(K0(o,l.x,c.x,h.x,u.x),K0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new _e().fromArray(s))}return this}},J0=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:ul,CubicBezierCurve:Qc,CubicBezierCurve3:Kd,EllipseCurve:hl,LineCurve:eh,LineCurve3:Jd,QuadraticBezierCurve:th,QuadraticBezierCurve3:Qd,SplineCurve:nh}),ef=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new J0[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new J0[s.type]().fromJSON(s))}return this}},ih=class extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new eh(this.currentPoint.clone(),new _e(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new th(this.currentPoint.clone(),new _e(e,n),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Qc(this.currentPoint.clone(),new _e(e,n),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new nh(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new hl(e,n,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sh=class t extends Jt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=$n(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/n,u=new F,d=new _e,p=new F,g=new F,_=new F,v=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:v=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-v,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:v=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-v,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=n;y++){let x=i+y*h*s,T=Math.sin(x),I=Math.cos(x);for(let D=0;D<=e.length-1;D++){u.x=e[D].x*T,u.y=e[D].y,u.z=e[D].x*I,a.push(u.x,u.y,u.z),d.x=y/n,d.y=D/(e.length-1),o.push(d.x,d.y);let L=l[3*D+0]*T,W=l[3*D+1],b=l[3*D+0]*I;c.push(L,W,b)}}for(let y=0;y<n;y++)for(let x=0;x<e.length-1;x++){let T=x+y*e.length,I=T,D=T+e.length,L=T+e.length+1,W=T+1;r.push(I,D,W),r.push(L,W,D)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var Sr=class t extends Jt{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],v=i/2,m=0;y(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function y(){let T=new F,I=new F,D=0,L=(n-e)/i;for(let W=0;W<=r;W++){let b=[],E=W/r,K=E*(n-e)+e;for(let se=0;se<=s;se++){let he=se/s,z=he*l+o,X=Math.sin(z),te=Math.cos(z);I.x=K*X,I.y=-E*i+v,I.z=K*te,u.push(I.x,I.y,I.z),T.set(X,L,te).normalize(),d.push(T.x,T.y,T.z),p.push(he,1-E),b.push(g++)}_.push(b)}for(let W=0;W<s;W++)for(let b=0;b<r;b++){let E=_[b][W],K=_[b+1][W],se=_[b+1][W+1],he=_[b][W+1];h.push(E,K,he),h.push(K,se,he),D+=6}c.addGroup(m,D,0),m+=D}function x(T){let I=g,D=new _e,L=new F,W=0,b=T===!0?e:n,E=T===!0?1:-1;for(let se=1;se<=s;se++)u.push(0,v*E,0),d.push(0,E,0),p.push(.5,.5),g++;let K=g;for(let se=0;se<=s;se++){let z=se/s*l+o,X=Math.cos(z),te=Math.sin(z);L.x=b*te,L.y=v*E,L.z=b*X,u.push(L.x,L.y,L.z),d.push(0,E,0),D.x=X*.5+.5,D.y=te*.5*E+.5,p.push(D.x,D.y),g++}for(let se=0;se<s;se++){let he=I+se,z=K+se;T===!0?h.push(z,z+1,he):h.push(z+1,z,he),W+=3}c.addGroup(m,W,T===!0?1:2),m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rh=class t extends Sr{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dl=class extends ih{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new ih().fromJSON(s))}return this}},AS={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Ag(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(i&&(r=IS(t,e,r,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let g=n;g<s;g+=n)u=t[g],d=t[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return fl(r,a,n,o,l,p,0),a}};function Ag(t,e,n,i,s){let r,a;if(s===VS(t,e,n,i)>0)for(r=e;r<n;r+=i)a=Q0(r,t[r],t[r+1],a);else for(r=n-i;r>=e;r-=i)a=Q0(r,t[r],t[r+1],a);return a&&vh(a,a.next)&&(ml(a),a=a.next),a}function ta(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(vh(n,n.next)||pn(n.prev,n,n.next)===0)){if(ml(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function fl(t,e,n,i,s,r,a){if(!t)return;!a&&r&&FS(t,i,s,r);let o=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,r?CS(t,i,s,r):RS(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),ml(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=PS(ta(t),e,n),fl(t,e,n,i,s,r,2)):a===2&&LS(t,e,n,i,s,r):fl(ta(t),e,n,i,s,r,1);break}}}function RS(t){let e=t.prev,n=t,i=t.next;if(pn(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ka(s,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function CS(t,e,n,i){let s=t.prev,r=t,a=t.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,v=h>u?h>d?h:d:u>d?u:d,m=tf(p,g,e,n,i),y=tf(_,v,e,n,i),x=t.prevZ,T=t.nextZ;for(;x&&x.z>=m&&T&&T.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=v&&x!==s&&x!==a&&Ka(o,h,l,u,c,d,x.x,x.y)&&pn(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=p&&T.x<=_&&T.y>=g&&T.y<=v&&T!==s&&T!==a&&Ka(o,h,l,u,c,d,T.x,T.y)&&pn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=v&&x!==s&&x!==a&&Ka(o,h,l,u,c,d,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=y;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=v&&T!==s&&T!==a&&Ka(o,h,l,u,c,d,T.x,T.y)&&pn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function PS(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;!vh(s,r)&&Rg(s,i,i.next,r)&&pl(s,r)&&pl(r,s)&&(e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),ml(i),ml(i.next),i=t=r),i=i.next}while(i!==t);return ta(i)}function LS(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zS(a,o)){let l=Cg(a,o);a=ta(a,a.next),l=ta(l,l.next),fl(a,e,n,i,s,r,0),fl(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function IS(t,e,n,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=Ag(t,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(kS(c));for(s.sort(NS),r=0;r<s.length;r++)n=DS(s[r],n);return n}function NS(t,e){return t.x-e.x}function DS(t,e){let n=US(t,e);if(!n)return e;let i=Cg(n,t);return ta(i,i.next),ta(n,n.next)}function US(t,e){let n=e,i=-1/0,s,r=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){let d=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=r&&d>i&&(i=d,s=n.x<n.next.x?n:n.next,d===r))return s}n=n.next}while(n!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&Ka(a<c?r:i,a,l,c,a<c?i:r,a,n.x,n.y)&&(u=Math.abs(a-n.y)/(r-n.x),pl(n,t)&&(u<h||u===h&&(n.x>s.x||n.x===s.x&&OS(s,n)))&&(s=n,h=u)),n=n.next;while(n!==o);return s}function OS(t,e){return pn(t.prev,t,e.prev)<0&&pn(e.next,t,t.next)<0}function FS(t,e,n,i){let s=t;do s.z===0&&(s.z=tf(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,BS(s)}function BS(t){let e,n,i,s,r,a,o,l,c=1;do{for(n=t,t=null,r=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(a>1);return t}function tf(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function kS(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Ka(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function zS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!HS(t,e)&&(pl(t,e)&&pl(e,t)&&GS(t,e)&&(pn(t.prev,t,e.prev)||pn(t,e.prev,e))||vh(t,e)&&pn(t.prev,t,t.next)>0&&pn(e.prev,e,e.next)>0)}function pn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function vh(t,e){return t.x===e.x&&t.y===e.y}function Rg(t,e,n,i){let s=Pc(pn(t,e,n)),r=Pc(pn(t,e,i)),a=Pc(pn(n,i,t)),o=Pc(pn(n,i,e));return!!(s!==r&&a!==o||s===0&&Cc(t,n,e)||r===0&&Cc(t,i,e)||a===0&&Cc(n,t,i)||o===0&&Cc(n,e,i))}function Cc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Pc(t){return t>0?1:t<0?-1:0}function HS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Rg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function pl(t,e){return pn(t.prev,t,t.next)<0?pn(t,e,t.next)>=0&&pn(t,t.prev,e)>=0:pn(t,e,t.prev)<0||pn(t,t.next,e)<0}function GS(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Cg(t,e){let n=new nf(t.i,t.x,t.y),i=new nf(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Q0(t,e,n,i){let s=new nf(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ml(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function nf(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function VS(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var sl=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];eg(e),tg(i,e);let a=e.length;n.forEach(eg);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,tg(i,n[l]);let o=AS.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eg(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function tg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var ah=class t extends Jt{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(n-e)/s,p=new F,g=new _e;for(let _=0;_<=s;_++){for(let v=0;v<=i;v++){let m=r+v/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let v=_*(i+1);for(let m=0;m<i;m++){let y=m+v,x=y,T=y+i+1,I=y+i+2,D=y+1;o.push(x,T,D),o.push(T,I,D)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gl=class t extends Jt{constructor(e=new dl([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(a,2));function c(h){let u=s.length/3,d=h.extractPoints(n),p=d.shape,g=d.holes;sl.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,m=g.length;v<m;v++){let y=g[v];sl.isClockWise(y)===!0&&(g[v]=y.reverse())}let _=sl.triangulateShape(p,g);for(let v=0,m=g.length;v<m;v++){let y=g[v];p=p.concat(y)}for(let v=0,m=p.length;v<m;v++){let y=p[v];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let v=0,m=_.length;v<m;v++){let y=_[v],x=y[0]+u,T=y[1]+u,I=y[2]+u;i.push(x,T,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return WS(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function WS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var oh=class t extends Jt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,p=[],g=[],_=[],v=[];for(let m=0;m<=i;m++){let y=[],x=m/i,T=0;m===0&&a===0?T=.5/n:m===i&&l===Math.PI&&(T=-.5/n);for(let I=0;I<=n;I++){let D=I/n;u.x=-e*Math.cos(s+D*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+D*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),v.push(D+T,1-x),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<n;y++){let x=h[m][y+1],T=h[m][y],I=h[m+1][y],D=h[m+1][y+1];(m!==0||a>0)&&p.push(x,T,D),(m!==i-1||l<Math.PI)&&p.push(T,I,D)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lh=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},na=class extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oo=class extends gs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Lc(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function XS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var lo=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sf=class extends lo{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:n0,endingEnd:n0}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case i0:r=e,o=2*n-i;break;case s0:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case i0:a=e,l=2*i-n;break;case s0:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),_=g*g,v=_*g,m=-d*v+2*d*_-d*g,y=(1+d)*v+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-p)*v+(1.5+p)*_+.5*g,T=p*v-p*_;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+y*a[c+I]+x*a[l+I]+T*a[u+I];return r}},rf=class extends lo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},af=class extends lo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ss=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lc(n,this.TimeBufferType),this.values=Lc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Lc(e.times,Array),values:Lc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Nc:n=this.InterpolantFactoryMethodDiscrete;break;case Dc:n=this.InterpolantFactoryMethodLinear;break;case qu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nc;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&XS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let _=n[u+g];if(_!==n[d+g]||_!==n[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=Dc;var ia=class extends ss{};ia.prototype.ValueTypeName="bool";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Nc;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends ss{};of.prototype.ValueTypeName="color";var lf=class extends ss{};lf.prototype.ValueTypeName="number";var cf=class extends lo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)ns.slerpFlat(r,0,a,c-o,a,c,l);return r}},vl=class extends ss{InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.DefaultInterpolation=Dc;vl.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends ss{};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=Nc;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends ss{};hf.prototype.ValueTypeName="vector";var ng={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},uf=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},$S=new uf,_l=class{constructor(e){this.manager=e!==void 0?e:$S,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var df=class extends _l{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ng.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=ol("img");function l(){h(),ng.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ch=class extends _l{constructor(e){super(e)}load(e,n,i,s){let r=new Ri,a=new df(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}},hh=class extends On{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},uh=class extends hh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},bd=new hn,ig=new F,sg=new F,ff=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;ig.setFromMatrixPosition(e.matrixWorld),n.position.copy(ig),sg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(sg),n.updateMatrixWorld(),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pf=class extends ff{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends hh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=rg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function rg(){return(typeof performance>"u"?Date:performance).now()}var Tf="\\[\\]\\.:\\/",qS=new RegExp("["+Tf+"]","g"),Af="[^"+Tf+"]",YS="[^"+Tf.replace("\\.","")+"]",jS=/((?:WC+[\/:])*)/.source.replace("WC",Af),ZS=/(WCOD+)?/.source.replace("WCOD",YS),KS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),JS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),QS=new RegExp("^"+jS+ZS+KS+JS+"$"),eE=["material","materials","bones","map"],mf=class{constructor(e,n,i){let s=i||cn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},cn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qS,"")}static parseTrackName(e){let n=QS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);eE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=mf;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BA=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var _h={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tE=new ro(-1,1,1,-1,0,1),Rf=class extends Jt{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},nE=new Rf,wr=class{constructor(e){this._mesh=new Yt(nE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xh=class extends Ci{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xl=class extends Ci{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yh=class extends Ci{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Mh=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new _e);this._width=i.width,this._height=i.height,n=new ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ts}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xh(_h),this.copyPass.material.blending=ms,this.clock=new dh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xl!==void 0&&(a instanceof xl?i=!0:a instanceof yh&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bh=class extends Ci{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Lg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var uo=class t extends Ci{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ui(r,a,{type:ts}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ui(r,a,{type:ts});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new ui(r,a,{type:ts});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Lg;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _e(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=_h;this.copyUniforms=Er.clone(h.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ie,this.oldClearAlpha=1,this.basic=new Zn,this.fsQuad=new wr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uo.BlurDirectionX=new _e(1,0);uo.BlurDirectionY=new _e(0,1);var Ig={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sh=class extends Ci{constructor(){super();let e=Ig;this.uniforms=Er.clone(e.uniforms),this.material=new lh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new wr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xt.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yf&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fi=Math.PI*2,iE=(t,e,n)=>Math.min(n,Math.max(e,t)),rs=(t,e,n)=>t+(e-t)*n;function Cf(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function fo(t){return t=iE(t,0,1),2.28*Math.pow(1-t,.88)+.085}var sE=`
  uniform float uTime, uPixelRatio;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.68 + 0.32 * sin(uTime * (1.1 + aSeed * 2.6) + aSeed * 60.0);
    gl_PointSize = clamp(aSize * (250.0 / max(1.0, -mv.z)) * uPixelRatio * (0.9 + 0.18 * tw), 1.0, 48.0 * uPixelRatio);
    vColor = aCol;
    vAlpha = 0.68 + 0.32 * tw;
  }
`,rE=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = pow(max(0.0, 1.0 - d * 2.0), 5.0);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 1.7) * 0.42;
    float a = (core * 1.25 + halo) * vAlpha;
    gl_FragColor = vec4(vColor * a, a);
  }
`;function aE(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createRadialGradient(512/2,512/2,512*.03,512/2,512/2,512*.505);s.addColorStop(0,"rgba(203,232,247,.96)"),s.addColorStop(.22,"rgba(168,213,237,.91)"),s.addColorStop(.47,"rgba(107,164,201,.74)"),s.addColorStop(.71,"rgba(55,112,151,.46)"),s.addColorStop(.9,"rgba(20,64,93,.16)"),s.addColorStop(1,"rgba(4,24,36,0)"),i.fillStyle=s,i.beginPath(),i.arc(512/2,512/2,512*.505,0,fi),i.fill(),i.save(),i.globalCompositeOperation="screen";for(let a=0;a<46;a++){let o=t()*fi,l=Math.sqrt(t())*512*.38,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l*.92,u=18+t()*40,d=i.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(224,244,255,${.035+t()*.07})`),d.addColorStop(1,"rgba(224,244,255,0)"),i.fillStyle=d,i.fillRect(c-u,h-u,u*2,u*2)}i.restore();for(let a=0;a<1500;a++){let o=t()*fi,l=Math.pow(t(),.62)*512*.415,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=.25+t()*.62,d=.6+Math.pow(t(),2.3)*2.2;i.fillStyle=t()<.24?`rgba(255,231,180,${u})`:`rgba(225,247,255,${u})`,i.beginPath(),i.arc(c,h,d,0,fi),i.fill()}i.save(),i.globalCompositeOperation="lighter";for(let a=0;a<34;a++){let o=t()*fi,l=Math.sqrt(t())*512*.36,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=3+t()*7;i.strokeStyle=`rgba(238,248,255,${.3+t()*.45})`,i.lineWidth=.9+t(),i.beginPath(),i.moveTo(c-u,h),i.lineTo(c+u,h),i.moveTo(c,h-u),i.lineTo(c,h+u),i.stroke()}i.restore();let r=new Ws(n);return r.colorSpace=qt,r.anisotropy=4,r}function oE(){let n=document.createElement("canvas");n.width=128,n.height=256;let i=n.getContext("2d"),s=Cf(627);i.fillStyle="#2a1a12",i.fillRect(0,0,128,256);for(let a=0;a<150;a++){let o=s()*128,l=s()*256,c=16+s()*74;i.strokeStyle=s()<.5?`rgba(10,6,4,${.24+s()*.32})`:`rgba(112,73,45,${.12+s()*.2})`,i.lineWidth=1+s()*2.2,i.beginPath(),i.moveTo(o,l),i.bezierCurveTo(o+(s()-.5)*9,l+c*.3,o+(s()-.5)*10,l+c*.7,o+(s()-.5)*8,l+c),i.stroke()}let r=new Ws(n);return r.colorSpace=qt,r.wrapS=r.wrapT=rl,r.repeat.set(2,3),r}function lE(t=8675309,e=19){let n=Cf(t),i=[],s=[],r=[.055,.155,.075],a=[.085,.235,.105],o=[.27,.55,.26];function l(u,d,p){return[rs(u[0],d[0],p),rs(u[1],d[1],p),rs(u[2],d[2],p)]}function c(u,d){i.push(u[0],u[1],u[2]),s.push(d[0],d[1],d[2])}for(let u=0;u<e;u++){let d=u/e,p=d*.3,g=[(n()-.5)*.085,(n()-.5)*.085,p+(n()-.5)*.035],_=n()*fi,v=.25+(.63-.23*d)*Math.pow(n(),.72),m=Math.sin(v)*Math.cos(_),y=Math.sin(v)*Math.sin(_)*.86,x=Math.cos(v),T=(.22+.34*n())*(1-.24*d),I=[m,y,x],D=-x,L=.05+.2*n(),W=m,b=Math.hypot(D,L,W)||1;D/=b,L/=b,W/=b;let E=(.011+.012*n())*(.85+.2*n()),K=[g[0]+I[0]*T*.38+D*E,g[1]+I[1]*T*.38+L*E,g[2]+I[2]*T*.38+W*E],se=[g[0]+I[0]*T*.6-D*E,g[1]+I[1]*T*.6-L*E,g[2]+I[2]*T*.6-W*E],he=[g[0]+I[0]*T,g[1]+I[1]*T,g[2]+I[2]*T],z=l(r,a,.2+.45*n()),X=l(a,o,.35+.5*n());c(g,z),c(K,X),c(he,l(X,o,.65)),c(g,z),c(he,l(X,o,.65)),c(se,X)}let h=new Jt;return h.setAttribute("position",new It(i,3)),h.setAttribute("color",new It(s,3)),h.computeVertexNormals(),h.boundingSphere=new jn(new F(0,0,.2),.8),h}function Ng(t,e={}){let n=e.bottom??-3.3,i=e.top??3.25,s=e.starY??3.64,r=i-n,a=Cf(20261225),o=new Qr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});o.setClearColor(0,0),o.outputColorSpace=qt,o.toneMapping=ra,o.toneMappingExposure=1.12;let l=new ao,c=new qn(34,1,.1,100);c.position.set(0,.05,15.4);let h=new uh(12115442,860440,1.05);l.add(h);let u=new co(13100031,3);u.position.set(-5.5,7.5,8.5),l.add(u);let d=new co(6480056,1.9);d.position.set(6.5,3,-5),l.add(d);let p=new co(16759154,1.05);p.position.set(1.5,-4.5,6),l.add(p);let g=new ki;l.add(g);let _=aE(a),v=new Zn({map:_,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}),m=new Yt(new vs(8.2,8.2),v);m.rotation.x=-Math.PI/2,m.position.y=n-.075,m.renderOrder=2,g.add(m);let y=oE(),x=new Yt(new Sr(.075,.23,r-.08,12,1,!0),new na({map:y,color:11836034,roughness:.96,metalness:0}));x.position.y=n+.04+(r-.08)/2,g.add(x);let T=new Yt(new Sr(.075,.36,.44,12,1,!1),new na({map:y,color:10717812,roughness:.98}));T.position.y=n-.02,g.add(T);let I=[];for(let V=0;V<=22;V++){let q=V/22;I.push(new _e(Math.max(.02,fo(q)*.56),n+q*r))}let D=new Yt(new sh(I,20),new oo({color:new Ie(.018,.062,.03)}));D.scale.z=.92,D.position.y=0,g.add(D);let L=new rh(1,1,18,1,!0),W=new oo({color:new Ie(.025,.095,.045),side:Yn}),b=new br(L,W,16),E=new On;for(let V=0;V<16;V++){let q=.075+V*.057,fe=fo(q)*(.63+.03*Math.sin(V*2.1)),ge=r/16*2.1;E.position.set(0,n+q*r-ge*.15,0),E.scale.set(fe,ge,fe*.93),E.rotation.set(0,V*1.37,0),E.updateMatrix(),b.setMatrixAt(V,E.matrix)}g.add(b);let K=lE(12172026,19),se=new oo({vertexColors:!0,side:Yn}),he=[],z=new ns,X=new ns,te=new F(0,0,1),ce=25;for(let V=0;V<ce;V++){let q=rs(.055,.988,Math.pow(V/(ce-1),.96)),fe=n+q*r,ge=fo(q),We=Math.round(rs(25,7.5,Math.pow(q,.86))),dt=V*2.399963+.4*Math.sin(V*1.3);for(let bt=0;bt<We;bt++){let ft=dt+bt/We*fi+(a()-.5)*.15,Tt=ge*(.8+.22*a())*(.95+.07*Math.sin(ft*3+V)),Ut=rs(.055,.018,q),Vt=(.18+.38*Math.pow(1-q,1.05))*(.72+.55*a()),In=Math.max(4,Math.round(rs(10,4.2,q)*(.85+.32*a()))),st=(a()-.5)*.12,At=Math.cos(ft),or=Math.sin(ft);for(let ti=0;ti<In;ti++){let ai=rs(.12,1,Math.pow((ti+a()*.4)/In,.9)),Ps=rs(Ut,Tt,ai),en=fe-Vt*Math.pow(ai,1.55)+(a()-.5)*.055,Ye=ft+st*ai,lr=Math.cos(Ye),S=Math.sin(Ye),G=new F(lr*Ps,en,S*Ps),Z=Tt-Ut,ee=-Vt*1.55*Math.pow(Math.max(ai,.02),.55),Y=new F(lr*Z,ee,S*Z).normalize();Y.y+=rs(.22,-.1,q)*(ai-.4)+(a()-.5)*.14,Y.x+=(a()-.5)*.12,Y.z+=(a()-.5)*.12,Y.normalize(),z.setFromUnitVectors(te,Y),X.setFromAxisAngle(te,a()*fi),z.multiply(X);let Pe=(.82+.4*a())*(.82+.3*(1-ai)*.4);he.push({p:G,q:z.clone(),s:Pe})}}for(let bt=0;bt<Math.round(We*.55);bt++){let ft=dt+1.57+bt/Math.max(1,Math.round(We*.55))*fi+(a()-.5)*.3,Tt=ge*(.48+.25*a()),Ut=(.1+.25*(1-q))*(.7+.5*a());for(let Vt=0;Vt<2;Vt++){let In=Vt===0?.35+a()*.2:.7+a()*.25,st=Tt*In,At=fe-Ut*In-.01,or=new F(Math.cos(ft)*st,At,Math.sin(ft)*st),ti=new F(Math.cos(ft),-Ut/Math.max(.1,Tt)+.1,Math.sin(ft)).normalize();z.setFromUnitVectors(te,ti),X.setFromAxisAngle(te,a()*fi),z.multiply(X),he.push({p:or,q:z.clone(),s:.7+.26*a()})}}}let le=new br(K,se,he.length);le.frustumCulled=!1;let oe=new Ie;for(let V=0;V<he.length;V++){let q=he[V];E.position.copy(q.p),E.quaternion.copy(q.q),E.scale.set(q.s,q.s,q.s),E.updateMatrix(),le.setMatrixAt(V,E.matrix);let fe=a()<.24,ge=fe?.46+a()*.05:.34+a()*.07,We=.44+a()*.27,dt=(.31+a()*.27)*(fe?.9:1.04);oe.setHSL(ge,We,dt),oe.r*=.75+a()*.27,oe.g*=.92+a()*.2,oe.b*=.74+a()*.36,le.setColorAt(V,oe)}le.instanceMatrix.needsUpdate=!0,le.instanceColor&&(le.instanceColor.needsUpdate=!0),g.add(le);let ue=new oh(1,16,12),me=new na({color:16777215,roughness:.2,metalness:.5,emissive:new Ie(.055,.035,.02),emissiveIntensity:.5}),we=[[.95,.12,.13],[.82,.06,.1],[.9,.22,.18],[.94,.66,.2],[.95,.78,.39],[1,.88,.62],[.82,.91,.94],[.55,.79,.76]],Q=[],de=58,Te=0;for(;Q.length<de&&Te++<500;){let V=.065+a()*.865;if(V>.31&&V<.39&&a()<.45)continue;let q=a()*fi,fe=n+V*r-.05-a()*.16,ge=fo(V)*(.87+a()*.115),We=(.09+Math.pow(a(),1.8)*.085)*(1-.22*V),dt=Math.floor(a()*we.length);if(a()<.45&&Q.push({x:Math.cos(q)*ge,y:fe,z:Math.sin(q)*ge,r:We}),a()<.2){let bt=q+.14+a()*.8;Q.push({x:Math.cos(bt)*ge*.96,y:fe-.12-a()*.2,z:Math.sin(bt)*ge*.96,r:We*(.72+a()*.2)})}}let De=new br(ue,me,Q.length),Ne=[],qe=[];for(let V=0;V<Q.length;V++){let q=Q[V];E.position.set(q.x,q.y,q.z),E.quaternion.identity(),E.scale.setScalar(q.r),E.updateMatrix(),De.setMatrixAt(V,E.matrix);let fe=we[(V*7+3)%we.length],ge=new Ie(fe[0],fe[1],fe[2]);De.setColorAt(V,ge),Ne.push(ge),qe.push({x:q.x,y:q.y,z:q.z,r:q.r,col:ge})}De.instanceColor.needsUpdate=!0,De.frustumCulled=!1,g.add(De);let Be=new Sr(.22,.3,.38,8),Ze=new na({color:new Ie(.7,.5,.22),roughness:.3,metalness:.8}),gt=new br(Be,Ze,Q.length);for(let V=0;V<Q.length;V++){let q=Q[V];E.position.set(q.x,q.y+q.r*.94,q.z),E.quaternion.identity(),E.scale.setScalar(q.r),E.updateMatrix(),gt.setMatrixAt(V,E.matrix)}gt.frustumCulled=!1,g.add(gt);let j=new Zn({color:new Ie(.8,.65,.36),transparent:!0,opacity:.55,depthWrite:!1}),mn=new Sr(.012,.012,1,4),Ve=new br(mn,j,Q.length);for(let V=0;V<Q.length;V++){let q=Q[V],fe=.12+a()*.15;E.position.set(q.x,q.y+q.r+fe/2-.01,q.z),E.quaternion.identity(),E.scale.set(1,fe,1),E.updateMatrix(),Ve.setMatrixAt(V,E.matrix)}Ve.frustumCulled=!1,g.add(Ve);let et=[],Ue=[],zt=[],ct=[],A=[[1,.82,.48],[1,.72,.36],[1,.93,.76],[1,.86,.61],[1,.64,.37]];function f(V,q,fe,ge,We){et.push(V,q,fe),Ue.push(ge[0],ge[1],ge[2]),zt.push(We),ct.push(a())}function N(V,q,fe,ge,We,dt,bt,ft,Tt=1){for(let Ut=0;Ut<ge;Ut++){if(Ut%Tt!==0)continue;let Vt=Ut/(ge-1),In=rs(We,dt,Vt),st=q+fe*Vt*V*fi+.18*Math.sin(Vt*29+q),At=fo(In)*bt*(.955+.1*Math.sin(Vt*fi*7+q)),or=n+In*r-.03+.055*Math.sin(Vt*41+q),ti=A[Math.floor(a()*A.length)],ai=.88+a()*.26;f(Math.cos(st)*At,or,Math.sin(st)*At,[ti[0]*ai,ti[1]*ai,ti[2]*ai],ft*(.72+.6*a()))}}N(4.6,.45,1,150,.075,.965,1.015,.72,1),N(3.3,2.2,-1,105,.06,.955,.985,.6,1),N(2.6,4,1,80,.085,.955,.9,.48,1);for(let V=0;V<85;V++){let q=.08+a()*.86,fe=a()*fi,ge=fo(q)*(.63+.36*a()),We=A[Math.floor(a()*A.length)];f(Math.cos(fe)*ge,n+q*r-a()*.16,Math.sin(fe)*ge,We,.36+a()*.33)}for(let V of qe){let q=V.col;f(V.x,V.y+V.r*.12,V.z,[q.r*1.35+.08,q.g*1.15+.03,q.b*1.1+.02],V.r*(4.2+a()*1.3))}let w=new Jt;w.setAttribute("position",new It(et,3)),w.setAttribute("aCol",new It(Ue,3)),w.setAttribute("aSize",new It(zt,1)),w.setAttribute("aSeed",new It(ct,1));let C=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:sE,fragmentShader:rE,transparent:!0,depthWrite:!1,depthTest:!0,blending:vn,toneMapped:!1}),M=new is(w,C);M.frustumCulled=!1,M.renderOrder=5,g.add(M);let O=[],P=[],$=[],ne=[];for(let V=0;V<190;V++){let q=a()*fi,fe=Math.sqrt(a())*3.4;O.push(Math.cos(q)*fe,n-.055+a()*.025,Math.sin(q)*fe*.62+.15);let ge=a()<.2;P.push(ge?1:.72,ge?.86:.9,ge?.58:1),$.push(.22+a()*.68),ne.push(a())}let be=new Jt;be.setAttribute("position",new It(O,3)),be.setAttribute("aCol",new It(P,3)),be.setAttribute("aSize",new It($,1)),be.setAttribute("aSeed",new It(ne,1));let ie=C.clone();ie.uniforms={uTime:{value:0},uPixelRatio:{value:1}};let rt=new is(be,ie);rt.frustumCulled=!1,rt.renderOrder=3,g.add(rt);let ze=0,tt=0,Le=0,Re=0,nt=0,at=0,vt=(V,q,fe,ge,We)=>V.map((dt,bt)=>dt+(q[bt]-dt)*ge+(fe[bt]-dt)*We);function Ke(V,q,fe){o.setPixelRatio(fe),o.setSize(V,q,!1),c.aspect=V/q,c.updateProjectionMatrix(),C.uniforms.uPixelRatio.value=fe,ie.uniforms.uPixelRatio.value=fe}function pe(V,q,fe){q=Math.min(Math.max(q,1e-4),.05),Le=V;let ge=0;fe.introT!=null||fe.mode==="greeting"?ge=0:fe.theme==="pine"&&(ge=1),tt=ge;let We=ge<ze?4.2:fe.introT!=null?3:5;if(ze+=(ge-ze)*(1-Math.exp(-q*We)),ze<.0012&&(ze=0),ze>.9988&&(ze=1),t.style.opacity!==String(ze)&&(t.style.opacity=String(ze)),ze<=.002)return;let dt=fe.theme==="rose"?1:0,bt=fe.theme==="pine"?1:0;Re+=(dt-Re)*(1-Math.exp(-q*2.6)),nt+=(bt-nt)*(1-Math.exp(-q*2.6));let ft=vt([.78,.89,1],[1,.72,.85],[1,.86,.61],Re,nt),Tt=vt([.38,.88,.72],[.95,.46,.76],[.55,.95,.6],Re,nt),Ut=vt([1,.73,.45],[1,.56,.6],[1,.6,.24],Re,nt),Vt=vt([1,1,1],[1,.87,.94],[.94,.86,.7],Re,nt);u.color.setRGB(ft[0],ft[1],ft[2]),d.color.setRGB(Tt[0],Tt[1],Tt[2]),p.color.setRGB(Ut[0],Ut[1],Ut[2]),v.color.setRGB(Vt[0],Vt[1],Vt[2]),fe.introT==null&&(at+=q*fe.spin*(fe.mode==="galaxy"?.42:.145)*nt),g.rotation.y=at,g.rotation.z=Math.sin(V*.31)*.01+Math.sin(V*.19+1)*.006,g.scale.setScalar(1+.006*Math.sin(V*.86)),C.uniforms.uTime.value=V,ie.uniforms.uTime.value=V}function U(V){ze<=.002||(c.position.copy(V.position),c.quaternion.copy(V.quaternion),c.fov=V.fov,c.aspect=V.aspect,c.updateProjectionMatrix(),o.render(l,c))}return{renderer:o,scene:l,camera:c,group:g,update:pe,render:U,resize:Ke,get strength(){return ze},get instances(){return he.length},get ornaments(){return Q.length},get lights(){return et.length/3}}}var cE=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|Windows Phone|BlackBerry/i;function yl(t=window,e=navigator){let n=t.innerWidth||1280,i=t.innerHeight||720,s=n/i,r=e.userAgent||"",a=cE.test(r),o=/Macintosh/.test(r)&&(e.maxTouchPoints||0)>1,l=!1;try{l=!!(t.matchMedia&&t.matchMedia("(pointer: coarse)").matches)}catch{}let c=(e.maxTouchPoints||0)>0||l,h=l&&c&&Math.min(n,i)<=820,u=a||o||h?"phone":"desktop",d=u==="phone"&&s<1.15&&n<=1024;return{kind:u,touch:c,uaMobile:a,portraitPhone:d,width:n,height:i,aspect:s}}function Eh(t,e=34){let n=Math.max(.3,t.aspect||1),s=4.95/(2*Math.tan(e*Math.PI/360)*n*.77),r=15.4*Math.max(1,1.55/n);return{mobile:t.portraitPhone,compactZ:t.portraitPhone?Math.min(25,Math.max(21.2,s)):r,introWideZ:t.portraitPhone?Math.min(31,Math.max(17,15.2*Math.max(1,1.58/n))):15.4*Math.max(1,1.58/n),galaxyZ:t.portraitPhone?18.6/n:(15.4+.75)*Math.max(1,1.58/n),memoryZ:t.portraitPhone?11.8/n:(15.4+.32)*Math.max(1,1.58/n),greetingZ:t.portraitPhone?13.8/n:(15.4+.05)*Math.max(1,1.58/n),label:`${t.kind} \xB7 ${t.width}\xD7${t.height}`}}function wh(t=yl()){let e=document.documentElement;return e.dataset.device=t.kind,e.dataset.framing=t.portraitPhone?"portrait":"landscape",t}var Xs=Math.PI*2,Tr=-3.3,hE=3.25,Ah=hE-Tr,Ml=3.64,uE=4.55,Wn=(t,e,n)=>Math.min(n,Math.max(e,t)),si=(t,e,n)=>t+(e-t)*n,as=(t,e,n)=>{let i=Wn((n-t)/(e-t),0,1);return i*i*(3-2*i)},dE=t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2);function fE(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Pf(t){t=Wn(t,0,1);let e=2.28*Math.pow(1-t,.93)+.13,n=((t*5.15+.08)%1+1)%1,i=.86+.19*Math.pow(n,.72);return e*i}var Th=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float halo = smoothstep(0.5, 0.10, d) * 0.26;
    float a = (pow(core, 2.3) * 0.96 + halo) * vAlpha;
    vec3 col = vColor * (0.55 + 0.95 * core);
    gl_FragColor = vec4(col * a, a);
  }
`,pE=`
  uniform float uTime, uExpansion, uSpin, uAssemble, uPulse, uPixelRatio, uTreeDim;
  uniform vec3 uTint;
  attribute vec3 aGal, aCol, aRand;
  attribute float aSize, aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (uAssemble < 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float h = clamp((position.y - (${Tr.toFixed(3)})) / ${Ah.toFixed(3)}, 0.0, 1.0);

    // organic breathing of the tree
    vec3 treePos = position;
    treePos.x += sin(uTime * 0.62 + aSeed * 5.0 + h * 5.0) * 0.035;
    treePos.y += cos(uTime * 0.55 + aSeed * 7.0) * 0.025;
    treePos.z += cos(uTime * 0.58 + aSeed * 4.0) * 0.030;

    // galaxy/orbit position, rotating at a radius-dependent speed
    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aSeed * 2.0) * 0.18;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aSeed * 3.0);

    float e = uExpansion;
    vec3 pos = mix(treePos, gp, e);

    // intro: burst out of a swirling cloud and condense into the tree
    float reveal = 1.0;
    if (uAssemble < 0.9999) {
      float asm1 = clamp(uAssemble, 0.0, 1.0);
      vec3 cloud = vec3(aRand.x * 3.9, aRand.y * 2.6 + 0.25, aRand.z * 1.6);
      float sw = uTime * 0.9 + asm1 * 4.0;
      cloud.xz = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * cloud.xz;
      vec3 q = mix(cloud, pos, smoothstep(0.12, 1.0, asm1));
      q += normalize(vec3(aRand.x, aRand.y + 0.001, aRand.z)) * sin(asm1 * 3.14159) * 0.62;
      pos = q;
      reveal = smoothstep(0.0, 0.06, asm1);
    }

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.62 + 0.38 * sin(uTime * 1.8 + aSeed * 24.0);
    float ps = aSize * (300.0 / max(1.0, -mv.z)) * (0.8 + 0.32 * tw)
      * (1.0 + 0.30 * e) * (1.0 + uPulse * 1.5) * uPixelRatio;
    gl_PointSize = clamp(ps, 1.0, 46.0 * uPixelRatio);

    vColor = aCol * uTint * (1.04 + 0.30 * e);
    vAlpha = reveal * (0.58 + 0.42 * tw) * (1.0 - 0.12 * e) * uTreeDim * 0.50;
  }
`,mE=`
  uniform float uTime, uExpansion, uSpin;
  attribute vec3 aGal, aCol;
  attribute vec2 aUv;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vec3 b = position;
    b.y += sin(uTime * 1.25 + aUv.y * 22.0) * 0.028;
    b.x += sin(uTime * 0.5 + aUv.y * 9.0) * 0.020;
    b.z += cos(uTime * 0.45 + aUv.y * 7.0) * 0.018;

    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aUv.y * 12.0) * 0.16;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aUv.y * 9.0);

    vec3 pos = mix(b, gp, uExpansion);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = aUv;
    vColor = aCol;
  }
`,gE=`
  uniform float uTime, uRibbonAlpha;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float x = vUv.x;
    float edge = smoothstep(0.0, 0.34, x) * smoothstep(1.0, 0.66, x);
    float core = pow(edge, 3.0);
    float flow = 0.74 + 0.26 * sin(vUv.y * 80.0 - uTime * 3.2);
    vec3 col = vColor * uTint * (0.58 + 0.92 * core) * flow;
    float a = edge * (0.55 + 0.45 * core) * uRibbonAlpha;
    gl_FragColor = vec4(col * a, a);
  }
`,vE=`
  uniform float uProgress, uFade, uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aOffset, aSize;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (aOffset > uProgress || uFade <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    vec3 pos = position + vec3(
      sin(uTime * 2.1 + aOffset * 220.0),
      cos(uTime * 1.7 + aOffset * 160.0),
      sin(uTime * 1.3 + aOffset * 90.0)
    ) * 0.014;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float head = smoothstep(uProgress - 0.05, uProgress, aOffset);
    float tw = 0.64 + 0.36 * sin(uTime * 4.0 + aOffset * 640.0);
    gl_PointSize = clamp(aSize * (290.0 / max(1.0, -mv.z)) * (1.0 + head * 0.7) * uPixelRatio, 1.0, 30.0 * uPixelRatio);
    vColor = mix(aCol, vec3(1.0), head * 0.55) * uTint;
    // \u661F\u5C51\u5C3E\u8FF9\u53EA\u4FDD\u7559\u661F\u706B\u8EAB\u540E\u77ED\u77ED\u4E00\u6BB5\uFF1A\u8FDC\u5904\u7684\u65E7\u5F27\u7EBF\u4F1A\u81EA\u7136\u6697\u4E0B\u53BB\uFF0C
    // \u8FD9\u6837\u5F39\u8DF3\u770B\u8D77\u6765\u662F\u4E00\u9897\u4F1A\u547C\u5438\u7684\u6D41\u661F\uFF0C\u800C\u4E0D\u662F\u4E00\u5E45\u7559\u5728\u5C4F\u4E0A\u7684\u4EAE\u7EBF\u753B\u3002
    float tailVis = 1.0 - smoothstep(0.025, 0.235, max(0.0, uProgress - aOffset));
    vAlpha = uFade * (0.62 + 0.38 * tw) * (0.7 + head * 0.6) * tailVis;
  }
`,_E=`
  uniform float uTime, uPixelRatio, uSizeMul, uSpreadX;
  uniform vec3 uTint;
  attribute float aSize, aSeed, aShape;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    float fall = mod(position.y - uTime * (0.30 + aSeed * 0.48) + 6.2, 12.4) - 6.2;
    float baseX = position.x * uSpreadX;
    float x = baseX + sin(uTime * (0.18 + aSeed * 0.25) + aSeed * 40.0) * 0.85
      + sin(uTime * 0.11 + aSeed * 6.0) * 0.35;
    float z = position.z + cos(uTime * 0.21 + aSeed * 30.0) * 0.35;
    vec4 mv = modelViewMatrix * vec4(x, fall, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (170.0 / max(1.0, -mv.z)) * uPixelRatio * uSizeMul, 1.0, 16.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + aSeed * 2.0) + aSeed * 60.0);
    vColor = aCol * uTint;
    vAlpha = (0.28 + 0.5 * aSeed) * tw;
    vShape = aShape;
  }
`,xE=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    if (vShape > 0.72) {
      float m = max(abs(p.x), abs(p.y));
      if (m > 0.44) discard;
      float core = smoothstep(0.44, 0.12, m);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    } else {
      float d = length(p);
      if (d > 0.5) discard;
      float core = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    }
  }
`,yE=`
  uniform float uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (92.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 4.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 1.8) + aSeed * 55.0);
    vColor = aCol * uTint;
    vAlpha = (0.25 + 0.55 * aSeed) * tw;
  }
`,ME=`
  uniform float uPixelRatio;
  uniform vec3 uTint;
  attribute vec3 aCol;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (300.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 42.0 * uPixelRatio);
    vColor = aCol * uTint;
    vAlpha = 1.0;
  }
`;function bE(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.85)"),n.addColorStop(.4,"rgba(255,255,255,.28)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Ws(t);return i.colorSpace=qt,i}function SE(){let n=document.createElement("canvas");n.width=1024,n.height=772;let i=n.getContext("2d"),s=24;function r(l,c,h,u,d){i.beginPath(),i.moveTo(l+d,c),i.arcTo(l+h,c,l+h,c+u,d),i.arcTo(l+h,c+u,l,c+u,d),i.arcTo(l,c+u,l,c,d),i.arcTo(l,c,l+h,c,d),i.closePath()}r(4,4,1016,764,s);let a=i.createLinearGradient(0,0,1024,772);a.addColorStop(0,"#fbf2dd"),a.addColorStop(.5,"#f4e8cd"),a.addColorStop(1,"#e7d7b6"),i.fillStyle=a,i.fill(),i.lineWidth=5,i.strokeStyle="rgba(132,105,58,.42)",i.stroke(),r(17,17,990,738,s-8),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,.55)",i.stroke();let o=new Ws(n);return o.colorSpace=qt,o.anisotropy=8,o}function EE(t,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=128;let r=s.getContext("2d"),a=e?64:62,o=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;for(r.font=o,r.textAlign="center",r.textBaseline="middle";r.measureText(t).width>940&&a>30;)a-=4,r.font=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;r.fillStyle="#58482e",r.fillText(t,1024/2,128/2+4);let l=new Ws(s);return l.colorSpace=qt,l.anisotropy=8,l}function Dg(t,e={}){let n=new Qr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=ra,n.toneMappingExposure=1,n.outputColorSpace=qt;let i=1.55,s=document.getElementById("evergreenCanvas")||e.evergreenCanvas||null,r=null;if(s)try{r=Ng(s)}catch(B){console.warn("NOEL evergreen unavailable:",B)}let a=new ao,o=new qn(34,1,.1,90);o.position.set(0,.05,15.2);let l=new Mh(n);l.setPixelRatio(1);let c=new bh(a,o);l.addPass(c);let h=new uo(new _e(1280,720),.42,.34,.8);l.addPass(h),l.addPass(new Sh);let u=bE(),d=SE(),p=new ch,g=fE(20251225),_={value:new Ie(1,1,1)},v=new Ie(1,1,1),m=new Ie(1.26,.56,1.08),y=new Ie(1,1,1),x=new Ie(1.3,1.04,.7);function T(){let re=new Float32Array(12600),k=new Float32Array(4200),J=new Float32Array(4200),ve=new Float32Array(4200),ke=new Float32Array(4200*3),xe=[[.78,.9,1],[1,1,1],[.66,.88,1],[.88,.96,1],[.78,.96,.94]];for(let Et=0;Et<4200;Et++){re[Et*3]=(g()-.5)*23,re[Et*3+1]=(g()-.5)*12.4,re[Et*3+2]=-4+g()*6.2,k[Et]=.36+Math.pow(g(),2.4)*2.2,J[Et]=g(),ve[Et]=g()<.45?.76+g()*.2:0;let Ot=xe[Math.floor(g()*xe.length)];ke[Et*3]=Ot[0],ke[Et*3+1]=Ot[1],ke[Et*3+2]=Ot[2]}let ye=new Jt;ye.setAttribute("position",new Mt(re,3)),ye.setAttribute("aSize",new Mt(k,1)),ye.setAttribute("aSeed",new Mt(J,1)),ye.setAttribute("aShape",new Mt(ve,1)),ye.setAttribute("aCol",new Mt(ke,3)),ye.boundingSphere=new jn(new F(0,0,0),50);let Je=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_,uSizeMul:{value:1},uSpreadX:{value:1}},vertexShader:_E,fragmentShader:xE,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn}),Pt=new is(ye,Je);return Pt.frustumCulled=!1,Pt.renderOrder=2,a.add(Pt),{pts:Pt,mat:Je}}let I=T();function D(){let re=new Float32Array(5100),k=new Float32Array(1700),J=new Float32Array(1700),ve=new Float32Array(1700*3),ke=[[.75,.87,1],[1,1,1],[1,.9,.72],[.62,.85,1],[.72,1,.9]];for(let Pt=0;Pt<1700;Pt++){re[Pt*3]=(g()-.5)*28,re[Pt*3+1]=(g()-.5)*11.5,re[Pt*3+2]=-12+g()*9,k[Pt]=.35+Math.pow(g(),3)*1.2,J[Pt]=g();let Et=ke[Math.floor(g()*ke.length)];ve[Pt*3]=Et[0],ve[Pt*3+1]=Et[1],ve[Pt*3+2]=Et[2]}let xe=new Jt;xe.setAttribute("position",new Mt(re,3)),xe.setAttribute("aSize",new Mt(k,1)),xe.setAttribute("aSeed",new Mt(J,1)),xe.setAttribute("aCol",new Mt(ve,3)),xe.boundingSphere=new jn(new F(0,0,0),60);let ye=new Qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_},vertexShader:yE,fragmentShader:Th,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn}),Je=new is(xe,ye);return Je.frustumCulled=!1,Je.renderOrder=1,a.add(Je),{pts:Je,mat:ye}}let L=D(),W={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uAssemble:{value:1},uPulse:{value:0},uPixelRatio:{value:1},uTint:_,uTreeDim:{value:1}},b=new Qt({uniforms:W,vertexShader:pE,fragmentShader:Th,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn});function E(){let ve=new Float32Array(76500),ke=new Float32Array(25500*3),xe=new Float32Array(25500*3),ye=new Float32Array(25500*3),Je=new Float32Array(25500),Pt=new Float32Array(25500),Et=[[.78,.94,1],[.52,.8,1],[.93,.98,1],[.6,.95,.92],[.74,.86,1],[.86,.93,1]],Ot=[[1,.86,.62],[1,.78,.48],[1,.93,.78],[1,.66,.52],[1,.76,.84]],ht=0;function fn(Wt,ln,ae){let Se=.95+(1-ln)*4.55+Math.pow(g(),2)*.9,ot=ae+(g()-.5)*.32;ke[Wt*3]=Math.cos(ot)*Se,ke[Wt*3+1]=(ln-.52)*1.95+Math.sin(ot*3+ln*6)*.24+(g()-.5)*.45,ke[Wt*3+2]=Math.sin(ot)*Se*.55}function Nn(Wt){ye[Wt*3]=g()*2-1,ye[Wt*3+1]=g()*2-1,ye[Wt*3+2]=g()*2-1}for(let Wt=0;Wt<24e3;Wt++,ht++){let ln=Math.pow(g(),1.5),ae=g()*Xs,Se=Pf(ln),ot=.22+.8*Math.pow(g(),.42),Bt=Se*ot,Rt=Tr+ln*Ah+(g()-.5)*.07;ve[ht*3]=Math.cos(ae)*Bt,ve[ht*3+1]=Rt,ve[ht*3+2]=Math.sin(ae)*Bt*.92,fn(ht,ln,ae),Nn(ht);let wn=g()<.09,Un=(wn?Ot:Et)[Math.floor(g()*(wn?Ot.length:Et.length))],Di=.62+g()*.5;xe[ht*3]=Un[0]*Di,xe[ht*3+1]=Un[1]*Di,xe[ht*3+2]=Un[2]*Di,Je[ht]=.12+Math.pow(g(),2.1)*.32,Pt[ht]=g()}for(let Wt=0;Wt<1500;Wt++,ht++){let ln=.05+g()*.86,ae=g()*Xs,Se=Pf(ln)*(.95+g()*.07),ot=Tr+ln*Ah+(g()-.5)*.05;ve[ht*3]=Math.cos(ae)*Se,ve[ht*3+1]=ot,ve[ht*3+2]=Math.sin(ae)*Se*.92,fn(ht,ln,ae),Nn(ht);let Bt=Ot[Math.floor(g()*Ot.length)],Rt=.82+g()*.5;xe[ht*3]=Bt[0]*Rt,xe[ht*3+1]=Bt[1]*Rt,xe[ht*3+2]=Bt[2]*Rt,Je[ht]=.4+Math.pow(g(),1.8)*.78,Pt[ht]=g()}let nn=new Jt;nn.setAttribute("position",new Mt(ve,3)),nn.setAttribute("aGal",new Mt(ke,3)),nn.setAttribute("aCol",new Mt(xe,3)),nn.setAttribute("aRand",new Mt(ye,3)),nn.setAttribute("aSize",new Mt(Je,1)),nn.setAttribute("aSeed",new Mt(Pt,1)),nn.boundingSphere=new jn(new F(0,0,0),30);let Dn=new is(nn,b);return Dn.frustumCulled=!1,Dn.renderOrder=10,a.add(Dn),Dn}let K=E(),se={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uRibbonAlpha:{value:1},uTint:_},he=new Qt({uniforms:se,vertexShader:mE,fragmentShader:gE,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn,side:Yn}),z=[{turns:4.5,dir:1,bottom:-3.24,top:3.12,phase:.5,width:.06,a:[.78,.94,1],b:[.55,.84,1]},{turns:3.25,dir:-1,bottom:-3.28,top:3.1,phase:2.2,width:.046,a:[.72,.94,1],b:[.8,.98,.92]},{turns:5.2,dir:1,bottom:-3.2,top:3.06,phase:4.1,width:.034,a:[1,.86,.62],b:[1,.76,.5]},{turns:2.45,dir:-1,bottom:-3.25,top:3.08,phase:5.2,width:.031,a:[.78,.78,1],b:[.9,.8,1]}];function X(B){let J=new Float32Array(2646),ve=new Float32Array(882*3),ke=new Float32Array(882*3),xe=new Float32Array(882*2),ye=[];for(let Et=0;Et<=440;Et++){let Ot=Et/440,ht=si(B.bottom,B.top,Ot),fn=Wn((ht-Tr)/Ah,0,1),Nn=Math.max(Pf(fn)*1.012,.085),nn=B.phase+B.dir*Ot*B.turns*Xs+.13*Math.sin(Ot*11+B.phase*1.7),Dn=Math.cos(nn)*Nn,Wt=Math.sin(nn)*Nn*.93,ln=ht+Math.sin(Ot*26+B.phase)*.035,ae=B.width*.5,Se=Et*2,ot=Et*2+1;J[Se*3]=Dn,J[Se*3+1]=ln-ae,J[Se*3+2]=Wt,J[ot*3]=Dn,J[ot*3+1]=ln+ae,J[ot*3+2]=Wt;let Bt=.95+(1-fn)*4.55,Rt=nn*.94+.25;for(let Ls of[Se,ot])ve[Ls*3]=Math.cos(Rt)*Bt,ve[Ls*3+1]=(fn-.52)*1.95+Math.sin(Rt*3+fn*6)*.24,ve[Ls*3+2]=Math.sin(Rt)*Bt*.55;let wn=.5+.5*Math.sin(Ot*Xs*2.2+B.phase*2),Un=B.a,Di=B.b,Hr=[si(Un[0],Di[0],wn),si(Un[1],Di[1],wn),si(Un[2],Di[2],wn)];for(let Ls of[Se,ot])ke[Ls*3]=Hr[0],ke[Ls*3+1]=Hr[1],ke[Ls*3+2]=Hr[2];xe[Se*2]=0,xe[Se*2+1]=Ot,xe[ot*2]=1,xe[ot*2+1]=Ot,Et<440&&ye.push(Se,ot,Se+2,ot,ot+2,Se+2)}let Je=new Jt;Je.setAttribute("position",new Mt(J,3)),Je.setAttribute("aGal",new Mt(ve,3)),Je.setAttribute("aCol",new Mt(ke,3)),Je.setAttribute("aUv",new Mt(xe,2)),Je.setIndex(ye),Je.boundingSphere=new jn(new F(0,0,0),30);let Pt=new Yt(Je,he);return Pt.frustumCulled=!1,Pt.renderOrder=11,a.add(Pt),Pt}let te=z.map(X),ce=new ki;function le(B,re){let k=new dl;for(let J=0;J<10;J++){let ve=J%2===0?B:re,ke=Math.PI/2+J*Math.PI/5,xe=Math.cos(ke)*ve,ye=Math.sin(ke)*ve;J===0?k.moveTo(xe,ye):k.lineTo(xe,ye)}return k.closePath(),k}{let B=new gl(le(.55,.225)),re=new Zn({color:new Ie(1.25,1.05,.68),transparent:!0,opacity:.92,side:Yn,depthTest:!1,depthWrite:!1,blending:vn}),k=new Yt(B,re);k.renderOrder=14,ce.add(k);let J=new gl(le(.68,.28)),ve=new Zn({color:new Ie(.48,.42,.28),transparent:!0,opacity:.32,side:Yn,depthTest:!1,depthWrite:!1,blending:vn}),ke=new Yt(J,ve);ke.rotation.z=Math.PI/5,ke.renderOrder=14,ce.add(ke);let xe=new ea(new Mr({map:u,color:new Ie(1,.86,.6),transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1,blending:vn}));xe.scale.set(2.7,2.7,1),xe.renderOrder=13,ce.add(xe),ce.position.set(0,Ml,.12),a.add(ce)}let oe=[];function ue(B,re,k,J){let ve=new ah(B,B+re,140,1),ke=new Zn({color:new Ie(J[0],J[1],J[2]),transparent:!0,opacity:k,side:Yn,depthTest:!1,depthWrite:!1,blending:vn}),xe=new Yt(ve,ke);return xe.rotation.x=-Math.PI/2,xe.position.y=-3.72,xe.renderOrder=3,a.add(xe),xe}let me=[ue(1.65,.012,.24,[.55,.88,1]),ue(2.25,.01,.13,[.7,.85,1]),ue(2.95,.008,.08,[.8,.78,1])],we=[1.65,2.25,2.95],Q=1,de=2/3,Te=1.17,De=.882,Ne=.0475,qe=-.36,Be=[],Ze=new ki;a.add(Ze);let gt=[{caption:"Paris in gold",cn:"\u91D1\u8272\u5DF4\u9ECE",src:"assets/photos/photo-1.jpg",x:-2.3,y:.34,rot:.1,s:.86},{caption:"Tulips by the canal",cn:"\u8FD0\u6CB3\u8FB9\u7684\u90C1\u91D1\u9999",src:"assets/photos/photo-2.jpg",x:1.66,y:1.63,rot:-.1,s:.8},{caption:"Painted heavens",cn:"\u7A79\u9876\u4E0A\u7684\u753B",src:"assets/photos/photo-3.jpg",x:2.02,y:-.87,rot:.09,s:.85},{caption:"Under a Roman sky",cn:"\u7F57\u9A6C\u7684\u6674\u7A7A",src:"assets/photos/photo-4.jpg",x:-2.26,y:-1.62,rot:-.11,s:.88},{caption:"A quiet afternoon",cn:"\u5B89\u9759\u7684\u5348\u540E",src:"assets/photos/photo-5.jpg",x:-.3,y:-2.37,rot:.06,s:.83},{caption:"A bouquet of joy",cn:"\u82B1\u4E0E\u597D\u5FC3\u60C5",src:"assets/photos/photo-6.jpg",x:2.2,y:-2.24,rot:-.08,s:.85},{caption:"Autumn by the lake",cn:"\u6E56\u7554\u79CB\u8272",src:"assets/photos/photo-7.jpg",x:-1.52,y:2.13,rot:-.07,s:.76},{caption:"Lamplight & leaves",cn:"\u706F\u706B\u4E0E\u665A\u98CE",src:"assets/photos/photo-8.jpg",x:2.26,y:.42,rot:.11,s:.82}],j=[[.7,.9,1],[1,.88,.62],[.8,.9,1],[1,.86,.66]];function mn({src:B,caption:re,cn:k="",compact:J,gal:ve,isCn:ke=!1}){let xe=Be.length,ye=new ki,Je=j[xe%j.length],Pt=new Zn({map:u,color:new Ie(...Je),transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,blending:vn}),Et=new Yt(new vs(2.5,2.5),Pt);Et.position.z=-.035,ye.add(Et);let Ot=new Zn({map:d,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),ht=new Yt(new vs(Te,De),Ot);ht.position.z=0,ye.add(ht);let fn=new Zn({color:1846324,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Nn=new Yt(new vs(Q,de),fn);Nn.position.set(0,Ne,.005),ye.add(Nn);let nn=EE(re||"A memory to keep",ke),Dn=new Zn({map:nn,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Wt=new Yt(new vs(.92,.115),Dn);Wt.position.set(0,qe,.007),ye.add(Wt),ye.visible=!1,ye.scale.setScalar(J.s),Ze.add(ye);let ln=!1,ae=p.load(B,()=>{ln=!0,ae.colorSpace=qt,fn.map=ae,fn.color.set(16777215),fn.needsUpdate=!0},void 0,()=>{});ae.colorSpace=qt,ae.repeat.set(1,.8889),ae.offset.set(0,.0556),ae.wrapS=ae.wrapT=Ai,ae.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let Se=100+xe*6;Et.renderOrder=Se,ht.renderOrder=Se+1,Nn.renderOrder=Se+2,Wt.renderOrder=Se+3;let ot={index:xe,group:ye,halo:Et,bg:ht,photoMesh:Nn,capMesh:Wt,haloMat:Pt,bgMat:Ot,photoMat:fn,capMat:Dn,tex:ae,meta:{src:B,caption:re,cn:k},compact:J,gal:ve,alpha:0,targetAlpha:0,curPos:new F(J.x,J.y,.55),curScale:J.s,curRot:J.rot,order:Se,isSelected:!1,loaded:!1};return Be.push(ot),ot}function Ve(){gt.forEach((B,re)=>{let k={r:2.9+(re*7+3)%5*.4,ang:.75+re*2.399,y:(re%2===0?-1:1)*(.35+re%4*.32),phase:re*1.37};mn({src:B.src,caption:B.caption,cn:B.cn,compact:{x:B.x,y:B.y,rot:B.rot,s:B.s},gal:k})})}Ve();function et(B){let re=B-gt.length,k=re*2.399+.35,J=1.05+.44*Math.sqrt(re+1.2),ve=Wn(Math.cos(k)*J*1.58,-3.05,3.05),ke=Wn(.05+Math.sin(k)*J*1.08,-2.35,2.35);return{x:ve,y:ke,rot:(re%3-1)*.085,s:.7+re%3*.035}}function Ue({src:B,caption:re,cn:k="",isCn:J=!1}){let ve=Be.length,ke=et(ve),xe={r:2.8+ve*3%5*.42,ang:ve*2.399+.5,y:(ve*.618%1-.5)*2.2,phase:ve*1.13};return mn({src:B,caption:re,cn:k,compact:ke,gal:xe,isCn:J})}let zt=.122,ct=.62;function A(B){let re=Math.sin(B),k=Math.cos(B),J=16*re*re*re,ve=13*k-5*Math.cos(2*B)-2*Math.cos(3*B)-Math.cos(4*B);return{x:-J*zt,y:ve*zt+ct}}function f(B,re,k){let J=new Float32Array(re*3),ve=new Float32Array(re),ke=new Float32Array(re),xe=new Float32Array(re*3),ye=k.palette;for(let Ot=0;Ot<re;Ot++){let ht=g(),fn=B.getPointAt(ht),Nn=B.getPointAt(Math.min(1,ht+.004)),nn=Nn.x-fn.x,Dn=Nn.y-fn.y,Wt=Math.hypot(nn,Dn)||1,ln=-Dn/Wt,ae=nn/Wt,Se=(g()+g()+g()-1.5)/1.5,ot=(g()-.5)*.14;J[Ot*3]=fn.x+ln*Se*k.thickness+(g()-.5)*.025,J[Ot*3+1]=fn.y+ae*Se*k.thickness+(g()-.5)*.025,J[Ot*3+2]=ot,ve[Ot]=Wn(ht+(g()-.5)*.006,0,1),ke[Ot]=k.size*(.5+Math.pow(g(),2)*1.5);let Bt=ye[Math.floor(g()*ye.length)],Rt=.68+g()*.5;xe[Ot*3]=Bt[0]*Rt,xe[Ot*3+1]=Bt[1]*Rt,xe[Ot*3+2]=Bt[2]*Rt}let Je=new Jt;Je.setAttribute("position",new Mt(J,3)),Je.setAttribute("aOffset",new Mt(ve,1)),Je.setAttribute("aSize",new Mt(ke,1)),Je.setAttribute("aCol",new Mt(xe,3)),Je.boundingSphere=new jn(new F(0,0,0),30);let Pt=new Qt({uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0},uPixelRatio:{value:1},uTint:{value:new Ie(1,1,1)}},vertexShader:vE,fragmentShader:Th,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn}),Et=new is(Je,Pt);return Et.frustumCulled=!1,Et.renderOrder=15,a.add(Et),{pts:Et,mat:Pt}}class N extends di{getPoint(re,k=new F){let J=A(re*Xs);return k.set(J.x,J.y,.15)}}let w=new N,M=f(w,5600,{thickness:.095,size:.85,palette:[[.72,.92,1],[.92,.98,1],[.58,.8,1],[.8,1,.97],[.85,.82,1]]}),O=.12,P=4.22,$=-1.55,ne=[.12,.86,1.575,2.272,2.969,3.646,4.22],be=[-3.05,-1.55,-.05,1.5,3.05],ie=[0,2.7,2.95,2.65,3,0];function rt(B,re=new F){let k=Wn(B,O,P),J=0;for(;J<ne.length-2&&k>ne[J+1];)J++;let ve=ne[J],ke=ne[J+1],xe=Wn((k-ve)/(ke-ve),0,1),ye,Je;if(J===0)ye=si(-4.05,-3.05,xe),Je=si(3.25,$,xe*xe);else if(J<=4)ye=si(be[J-1],be[J],xe),Je=$+ie[J]*Math.sin(Math.PI*xe);else{let Pt=xe*xe*(3-2*xe);ye=si(3.05,0,Pt),Je=si($,2.65,xe)+1.3*Math.sin(Math.PI*xe)}return re.set(ye,Je,.12)}class ze extends di{getPoint(re,k=new F){return rt(O+Wn(re,0,1)*(P-O),k)}getPointAt(re,k=new F){return this.getPoint(re,k)}}let tt=new ze,Le=f(tt,2600,{thickness:.043,size:1.05,palette:[[1,.96,.82],[1,.82,.47],[.7,.94,1],[.84,.89,1],[1,.9,.63],[.74,1,.94]]}),Re=[];for(let B=0;B<=22;B++){let re=B/22,k=Math.PI*.22+re*Xs*2.55,J=si(2.42,.26,Math.pow(re,.8));Re.push(new F(Math.cos(k)*J,si(2.72,Tr+.1,re),Math.sin(k)*J*.62))}let nt=new ul(Re,!1,"catmullrom",.4),at=f(nt,2600,{thickness:.06,size:.94,palette:[[1,.92,.7],[.78,.95,1],[.7,.9,1],[1,.79,.46]]});at.pts.visible=!1,Le.pts.visible=!1;let vt=new ea(new Mr({map:u,color:new Ie(1.8,1.9,2),transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:vn}));vt.scale.set(1.15,1.15,1),vt.renderOrder=17,vt.visible=!1,a.add(vt);let Ke=new ea(new Mr({map:u,color:new Ie(3,3,3.2),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,blending:vn}));Ke.scale.set(.42,.42,1),Ke.renderOrder=18,Ke.visible=!1,vt.add(Ke);let pe=new ea(new Mr({map:u,color:new Ie(1,1,1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:vn}));pe.scale.set(1,1,1),pe.visible=!1,pe.renderOrder=20,a.add(pe);let U={life:0,max:1,size:5,r:1,g:1,b:1},V=9e3,q=new Float32Array(V*3),fe=new Float32Array(V*3),ge=new Float32Array(V),We=new Jt;We.setAttribute("position",new Mt(q,3).setUsage(mh)),We.setAttribute("aCol",new Mt(fe,3).setUsage(mh)),We.setAttribute("aSize",new Mt(ge,1).setUsage(mh)),We.boundingSphere=new jn(new F(0,0,0),40);let dt=new Qt({uniforms:{uPixelRatio:{value:1},uTint:_},vertexShader:ME,fragmentShader:Th,transparent:!0,depthWrite:!1,depthTest:!1,blending:vn}),bt=new is(We,dt);bt.frustumCulled=!1,bt.renderOrder=16,a.add(bt);let ft=[],Tt=["#9fe8ff","#ffffff","#ffe2a0","#c6b1ff","#8fdfff"],Ut=["#ffe1a4","#ffd07a","#fff3d4","#ffbf86"],Vt=["#ffa7d6","#ffd0e8","#ffe5c2","#c7b2ff"],In=B=>B.map(re=>new Ie(re)),st={ice:In(["#9fe8ff","#e8f8ff","#74d8ff","#b8edff"]),white:In(["#ffffff","#e8f4ff","#d6e6ff"]),gold:In(Ut),rose:In(Vt),lilac:In(["#c7b1ff","#e5d0ff","#9fb8ff","#ffffff"]),teal:In(["#8fffe3","#c9fff4","#6fdfff","#ffffff"])};function At(B){let{x:re=0,y:k=0,z:J=0,count:ve=400,speed:ke=2.2,colors:xe=st.ice,life:ye=1.8,gravity:Je=.45,drag:Pt=1.1,size:Et=.22,ring:Ot=0,spread:ht=.3}=B;for(let fn=0;fn<ve&&!(ft.length>=V);fn++){let Nn,nn,Dn;if(Math.random()<Ot){let ot=Math.random()*Xs,Bt=Math.random()*.9+.25,Rt=Math.random()*Xs,wn=Math.cos(ot),Un=Math.sin(ot)*Bt;Nn=wn*Math.cos(Rt)-Un*Math.sin(Rt),nn=wn*Math.sin(Rt)+Un*Math.cos(Rt),Dn=(Math.random()-.5)*.18}else{let ot=Math.random()*Xs,Bt=Math.acos(2*Math.random()-1),Rt=Math.sin(Bt);Nn=Rt*Math.cos(ot),nn=Math.cos(Bt)*.92,Dn=Rt*Math.sin(ot)*.62}let Wt=ke*(.28+Math.pow(Math.random(),.62)*.78),ln=xe[Math.floor(Math.random()*xe.length)],ae=.72+Math.random()*.6,Se=ye*(.62+Math.random()*.44);ft.push({x:re+(Math.random()-.5)*ht,y:k+(Math.random()-.5)*ht,z:J+(Math.random()-.5)*ht*.8,vx:Nn*Wt,vy:nn*Wt,vz:Dn*Wt,life:Se,maxLife:Se,gravity:Je,drag:Pt,r:ln.r*ae,g:ln.g*ae,b:ln.b*ae,size:Et*(.5+Math.pow(Math.random(),1.5)*1.35)})}}let or=1.2;function ti(){let B=this.theme==="rose",re=this.theme==="pine",k=this.mode==="greeting",J=k?st.gold:B?Vt:re||Math.random()<.5?Ut:["#9fe8ff","#d8f2ff","#ffe2a0"],ke=(Math.random()<.5?-1:1)*(2.8+Math.random()*2.2),xe=1.35+Math.random()*1.85;At({x:ke,y:xe,z:-.4-Math.random(),count:300+Math.floor(Math.random()*120),speed:1.35+Math.random()*.75,colors:k?J:In(J),life:1.7+Math.random()*.5,gravity:.32,drag:1.25,size:.17,ring:.18})}function ai(B){let re=ft.length;for(let k=re-1;k>=0;k--){let J=ft[k];if(J.life-=B,J.life<=0){ft[k]=ft[re-1],ft.pop(),re--;continue}let ve=Math.exp(-J.drag*B);J.vx*=ve,J.vy*=ve,J.vz*=ve,J.vy-=J.gravity*B,J.x+=J.vx*B,J.y+=J.vy*B,J.z+=J.vz*B}re=ft.length;for(let k=0;k<re;k++){let J=ft[k],ve=Wn(J.life/J.maxLife,0,1),ke=Math.pow(ve,.72),xe=.86+.14*Math.sin(J.life*40+k*1.7);q[k*3]=J.x,q[k*3+1]=J.y,q[k*3+2]=J.z,fe[k*3]=J.r*ke*xe,fe[k*3+1]=J.g*ke*xe,fe[k*3+2]=J.b*ke*xe,ge[k]=J.size*(.45+.55*ve)}We.setDrawRange(0,re),We.attributes.position.needsUpdate=!0,We.attributes.aCol.needsUpdate=!0,We.attributes.aSize.needsUpdate=!0}function Ps(){ft.length=0,We.setDrawRange(0,0)}function en(B,re,k,J,ve,ke,xe,ye=.6){pe.position.set(B,re,k),U.life=ye,U.max=ye,U.size=J,U.r=ve,U.g=ke,U.b=xe,pe.visible=!0}let Ye={mode:"intro",introT:null,introPrev:-1,expansion:0,expansionTarget:0,spin:1,spinTarget:1,selected:-1,theme:"aurora",turbo:!1,memoryZoom:1,pointerX:0,pointerY:0,hoverIndex:-1,time:0,greetDim:1,startTime:0,ambientTimer:1.2,introEventIdx:0,distanceScale:1,viewAspect:1.777,width:1280,height:720,dpr:1,phone:!1,device:"desktop",touch:!1,frame:null},lr=[{t:.86,x:-3.05,colors:st.gold.concat(st.white,st.ice)},{t:1.575,x:-1.55,colors:st.white.concat(st.teal,st.gold)},{t:2.272,x:-.05,colors:st.ice.concat(st.lilac,st.white)},{t:2.969,x:1.5,colors:st.white.concat(st.gold,st.rose)},{t:3.646,x:3.05,colors:st.gold.concat(st.white,st.teal)}],S=[{t:O,x:-4.05,y:3.25,z:.25,count:70,speed:.72,colors:st.white.concat(st.gold),life:.8,gravity:.015,drag:1.8,size:.15,ring:.05,spread:.03},...lr.map((B,re)=>({t:B.t,x:B.x,y:$,z:.25-re*.02,count:230+re*35,speed:1.55+re*.1,colors:B.colors,life:1.12,gravity:.12,drag:1.6,size:.17,ring:.74,spread:.04})),{t:P,x:0,y:2.65,z:.25,count:1150,speed:3.05,colors:st.gold.concat(st.white,st.ice,st.teal),life:1.85,gravity:.1,drag:1.32,size:.2,ring:.44,spread:.08},{t:4.38,x:0,y:2.65,z:.1,count:600,speed:2.2,colors:st.lilac.concat(st.ice,st.white),life:1.8,gravity:.11,drag:1.36,size:.18,ring:.68,spread:.05},{t:5.32,x:0,y:Tr+.16,z:.3,count:560,speed:1.65,colors:st.gold.concat(st.white,st.teal),life:1.7,gravity:.16,drag:1.3,size:.18,ring:.55,spread:.35},{t:6.58,x:0,y:Ml,z:.6,count:400,speed:1.45,colors:st.gold.concat(st.white,st.teal),life:1.45,gravity:.04,drag:1.5,size:.19,ring:.16}],G=[{t:O,x:-4.05,y:3.25,z:.2,size:1.9,r:.93,g:.97,b:1,dur:.38},...lr.map((B,re)=>({t:B.t,x:B.x,y:$,z:.15,size:2.8,r:1,g:.93-re*.015,b:.72+re*.04,dur:.25})),{t:P,x:0,y:2.65,z:.2,size:8.2,r:1,g:.91,b:.68,dur:.62},{t:4.38,x:0,y:2.65,z:.1,size:5,r:.65,g:.92,b:1,dur:.5},{t:5.32,x:0,y:Tr+.4,z:.2,size:5.8,r:1,g:.86,b:.6,dur:.7},{t:6.58,x:0,y:Ml,z:.8,size:3.8,r:1,g:.9,b:.65,dur:.65}];function Z(){Ye.introT=0,Ye.introPrev=-1,Ye.introEventIdx=0,Ye.expansion=0,Ye.expansionTarget=0,Ye.spin=1,Ye.spinTarget=1,Ye.selected=-1,Ye.mode="intro",Ye.ambientTimer=1.2,Ps(),U.life=0,pe.visible=!1,M.mat.uniforms.uProgress.value=0,M.mat.uniforms.uFade.value=0,Le.mat.uniforms.uProgress.value=0,Le.mat.uniforms.uFade.value=0,Le.pts.visible=!1,vt.visible=!1,Ke.visible=!1,at.mat.uniforms.uProgress.value=0,at.mat.uniforms.uFade.value=0,at.pts.visible=!1,W.uAssemble.value=-1,se.uRibbonAlpha.value=0,me.forEach(B=>{B.visible=!1}),Be.forEach(B=>{B.alpha=0,B.targetAlpha=0,B.group.visible=!1})}function ee(B){Ye.mode=B,B==="memory"&&Ye.selected<0&&(Ye.selected=Be.length?0:-1),B!=="memory"&&B!=="greeting"&&B!=="galaxy"&&(Ye.selected=-1)}function Y(B){if(B===Ye.selected)return;if(Ye.selected=B,B<0){Be.forEach(k=>{k.isSelected=!1});return}Be.forEach(k=>{k.isSelected=k.index===B});let re=Be[B];re&&(re.halo.renderOrder=2e3,re.bg.renderOrder=2001,re.photoMesh.renderOrder=2002,re.capMesh.renderOrder=2003)}function Pe(B){if(B===Be[Ye.selected])return;let re=B.order;B.halo.renderOrder=re,B.bg.renderOrder=re+1,B.photoMesh.renderOrder=re+2,B.capMesh.renderOrder=re+3}function He(){let B=window.innerWidth,re=window.innerHeight,k=Math.min(window.devicePixelRatio||1,i);Ye.width=B,Ye.height=re,Ye.dpr=k,Ye.viewAspect=B/re;let J=wh(yl());Ye.profile=J,Ye.device=J.kind,Ye.touch=J.touch,Ye.phone=J.portraitPhone,Ye.frame=Eh(J),Ye.distanceScale=Math.max(1,1.58/Ye.viewAspect),n.setPixelRatio(k),n.setSize(B,re,!1),l.setPixelRatio(k),l.setSize(B,re),o.aspect=B/re,o.updateProjectionMatrix(),r&&r.resize(B,re,k),[b,he].forEach(ve=>{ve.uniforms.uPixelRatio&&(ve.uniforms.uPixelRatio.value=k)}),I.mat.uniforms.uPixelRatio.value=k,L.mat.uniforms.uPixelRatio.value=k,dt.uniforms.uPixelRatio.value=k,M.mat.uniforms.uPixelRatio.value=k,Le.mat.uniforms.uPixelRatio.value=k,at.mat.uniforms.uPixelRatio.value=k,h.strength=Ye.viewAspect<1?.34:.42}window.addEventListener("resize",He),He();function it(B){Ye.theme=B,v.copy(B==="rose"?m:B==="pine"?x:y)}function lt(B,re){Ye.pointerX=B,Ye.pointerY=re}function yt(B){Ye.introT=B}function ut(){Ye.introT=null,Ye.mode="compact",M.mat.uniforms.uFade.value=0,M.pts.visible=!1,Le.pts.visible=!1,Le.mat.uniforms.uFade.value=0,vt.visible=!1,Ke.visible=!1,at.pts.visible=!1,at.mat.uniforms.uFade.value=0,W.uAssemble.value=1,se.uRibbonAlpha.value=1,Ye.expansion=0,Ye.expansionTarget=0,Ps()}function pt(B){Ye.expansionTarget=Wn(B,0,1)}function dn(B){Ye.expansion=Wn(B,0,1),Ye.expansionTarget=Ye.expansion}function oi(B){Ye.spinTarget=B}function En(){return Ye.expansion}function Zi(B=.25){Ye.pulse=Math.max(Ye.pulse||0,B)}function sn(){return Be.length}function St(B){return Be[B]?Be[B].meta:null}function Ho(){return Be.map(B=>({index:B.index,caption:B.meta.caption,cn:B.meta.cn,src:B.meta.src}))}let tn=new F,fs=new F(0,.05,15.2);function Ql(B,re){let k=Ye;k.time=B,re=Math.min(Math.max(re,1e-4),.05);let J=k.expansionTarget,ve=k.spinTarget;k.mode==="intro"?(J=0,ve=1):k.mode==="galaxy"?(J=1,ve=k.turbo?3.9:1):k.mode==="memory"?(J=1,ve=.55):k.mode==="greeting"?(J=0,ve=.35):(J=0,ve=1),k.expansionTarget=J,k.spinTarget=ve;let ke=k.mode==="greeting"?4.5:k.mode==="memory"||k.mode==="galaxy"?4.4:4.8;k.expansion+=(J-k.expansion)*(1-Math.exp(-re*ke)),Math.abs(J-k.expansion)<6e-4&&(k.expansion=J),k.spin+=(ve-k.spin)*(1-Math.exp(-re*3.2)),_.value.lerp(v,1-Math.exp(-re*3.6));let xe=k.mode==="greeting"?.28:1;k.greetDim+=(xe-k.greetDim)*(1-Math.exp(-re*3));let ye=k.introT,Je=1,Pt=1;if(ye!=null){Je=ye<4.08?-1:Wn((ye-4.08)/3,0,1),Je=Je<0?-1:as(0,1,Je),Pt=as(5.55,7.25,ye),k.introPrev<0&&(k.introPrev=-.001);for(let Se of S)k.introPrev<Se.t&&ye>=Se.t&&At(Se);for(let Se of G)k.introPrev<Se.t&&ye>=Se.t&&en(Se.x,Se.y,Se.z,Se.size,Se.r,Se.g,Se.b,Se.dur);k.introPrev=ye,M.pts.visible=!1,M.mat.uniforms.uProgress.value=0,M.mat.uniforms.uFade.value=0;let ae=Wn((ye-O)/(P-O),0,1);if(Le.mat.uniforms.uProgress.value=ae,Le.mat.uniforms.uFade.value=1-as(4.3,5.68,ye),Le.pts.visible=ye>=O&&ye<5.68,at.mat.uniforms.uProgress.value=0,at.mat.uniforms.uFade.value=0,at.pts.visible=!1,ye>=O&&ye<6.95){let Se=new F,ot;if(ye<=P){rt(ye,Se);let Rt=0;for(let wn of lr){let Un=(ye-wn.t)/.07;Rt=Math.max(Rt,Math.exp(-Un*Un))}ot=1.03+.07*Math.sin(B*12)+.46*Rt}else{let Rt=as(5.52,6.58,ye);Se.set(0,2.65+.09*Math.sin((ye-P)*2.8)+Rt*(Ml-2.65),.14),ot=(1.16+.09*Math.sin(B*9))*(1-.55*as(6.3,6.95,ye))}let Bt=1-as(6.45,6.95,ye);vt.position.copy(Se),vt.visible=!0,Ke.visible=!0,vt.scale.setScalar(Math.max(.06,ot)),vt.material.opacity=.95*Bt,Ke.material.opacity=.9*Bt}else vt.visible=!1,Ke.visible=!1}else M.pts.visible&&(M.pts.visible=!1,M.mat.uniforms.uFade.value=0),Le.pts.visible&&(Le.pts.visible=!1,Le.mat.uniforms.uFade.value=0),at.pts.visible&&(at.pts.visible=!1,at.mat.uniforms.uFade.value=0),vt.visible&&(vt.visible=!1,Ke.visible=!1);W.uAssemble.value=ye==null?1:Je<0?-1:Je,r&&r.update(B,re,k);let Et=r?r.strength:0;ye==null&&(Pt=k.mode==="greeting"?1:as(.02,.45,k.expansion));let Ot=k.theme==="pine"&&ye==null&&k.mode!=="greeting";if(se.uRibbonAlpha.value=Ot?1:Pt*(1-as(0,.6,Et)*(ye==null?1:.25)),ye==null&&k.mode!=="memory"&&(k.ambientTimer-=re,k.ambientTimer<=0)){let ae=k.mode==="galaxy"?1.9:k.mode==="greeting"?2.5:3.2;k.ambientTimer=ae+Math.random()*2.3,ft.length<3500&&ti.call(k)}k.pulse=Math.max(0,(k.pulse||0)-re*3);let ht;if(k.phone){let ae=k.frame.compactZ;if(k.mode==="intro"){let Se=k.frame.introWideZ,ot=as(4.6,6.2,k.introT==null?99:k.introT);ht=si(Se,ae,ot)}else k.mode==="galaxy"?ht=k.frame.galaxyZ:k.mode==="memory"?ht=k.frame.memoryZ:k.mode==="greeting"?ht=k.frame.greetingZ:ht=ae}else{let ae=k.distanceScale,Se=0;k.mode==="galaxy"?Se=.75:k.mode==="memory"?Se=.32:k.mode==="greeting"&&(Se=.05),ht=k.frame.compactZ+Se*ae}o.position.z+=(ht-o.position.z)*(1-Math.exp(-re*2.6));let fn=k.pointerX*.34,Nn=k.pointerY*.22;if(o.position.x+=(fn-o.position.x)*(1-Math.exp(-re*2)),o.position.y+=(.05+Nn-o.position.y)*(1-Math.exp(-re*2)),fs.set(0,.05,0),o.lookAt(fs),W.uTime.value=B,W.uExpansion.value=k.expansion,W.uSpin.value=k.spin,W.uPulse.value=k.pulse||0,W.uTreeDim.value=k.greetDim*(1-Et),se.uTime.value=B,se.uExpansion.value=k.expansion,se.uSpin.value=k.spin,I.mat.uniforms.uTime.value=B,k.phone){let ae=2*Math.tan(Math.PI/180*17)*k.viewAspect*o.position.z,Se=k.frame.compactZ;I.mat.uniforms.uSpreadX.value=Wn(ae/23*1.04,.2,.78),I.mat.uniforms.uSizeMul.value=.36*(o.position.z/Se)}else I.mat.uniforms.uSpreadX.value=1,I.mat.uniforms.uSizeMul.value=1;L.mat.uniforms.uTime.value=B,M.mat.uniforms.uTime.value=B,Le.mat.uniforms.uTime.value=B,at.mat.uniforms.uTime.value=B,M.mat.uniforms.uTint.value.copy(_.value),Le.mat.uniforms.uTint.value.copy(_.value),at.mat.uniforms.uTint.value.copy(_.value);let nn;if(ye!=null){let ae=Wn((ye-6.42)/.85,0,1);nn=ae<=0?0:dE(ae)}else nn=1+.045*Math.sin(B*1.9);ce.visible=nn>.002,ce.scale.setScalar(Math.max(1e-4,nn)),ce.rotation.z=.04*Math.sin(B*.55)+(ye!=null?(1-Wn((ye-6.42)/.85,0,1))*1.5:0),ce.position.y=Ml+.025*Math.sin(B*.9),me.forEach((ae,Se)=>{let ot=we[Se],Bt=ot*(1+1.25*k.expansion)*(.95+.04*Math.sin(B*.7+Se));ae.scale.setScalar(Bt/ot);let Rt=ye!=null?as(5.55,6.8,ye):1;ae.visible=Rt>.01,ae.material.opacity=(Se===0?.22:Se===1?.12:.07)*Rt*(1-.45*k.expansion),ae.rotation.z=B*(.05+Se*.02)});let Dn=k.mode==="greeting",Wt=ye!=null?as(6.5,7.95,ye):Dn?0:1;for(let ae of Be){let Se=ae.index,ot,Bt,Rt,wn,Un,Di=Wt,Hr=k.hoverIndex===Se&&(k.mode==="compact"||k.mode==="galaxy");if(k.mode==="memory"&&Se===k.selected)ot=0,Bt=.06,Rt=1.6,wn=uE*(k.memoryZoom||1),Un=0,Di=1;else if(k.mode==="memory"){let Ui=ae.gal.r,cr=ae.gal.ang+B*(.055+.06*Ui)*k.spin;ot=Math.cos(cr)*Ui,Bt=ae.gal.y+Math.sin(B*.7+cr*3+ae.gal.phase)*.2,Rt=Math.sin(cr)*Ui*.55,wn=.8+.07*Math.sin(B*.8+Se),Un=ae.compact.rot*.6,Di=1}else if(k.expansion>.02&&k.mode!=="greeting"){let Ui=ae.gal.r,cr=ae.gal.ang+B*(.055+.06*Ui)*k.spin,P2=Math.cos(cr)*Ui,L2=ae.gal.y+Math.sin(B*.7+cr*3+ae.gal.phase)*.2,I2=Math.sin(cr)*Ui*.55,Wo=k.expansion;ot=si(ae.compact.x,P2,Wo),Bt=si(ae.compact.y,L2,Wo),Rt=si(.55,I2,Wo),wn=si(ae.compact.s,.84+.07*Math.sin(B*.8+Se),Wo)*(Hr?1.07:1),Un=ae.compact.rot*(1-Wo)}else ot=ae.compact.x,Bt=ae.compact.y+Math.sin(B*.8+Se*1.7)*.028,Rt=.55,wn=ae.compact.s*(Hr?1.09:1)+.006*Math.sin(B*.9+Se),Un=ae.compact.rot+.012*Math.sin(B*.7+Se*1.1);let Ls=1-Math.exp(-re*(Di>ae.alpha?2.6:3.8));ae.alpha+=(Di-ae.alpha)*Ls;let Vo=k.mode==="memory"&&Se===k.selected?1-Math.exp(-re*5.2):1-Math.exp(-re*4.2);ae.curPos.x+=(ot-ae.curPos.x)*Vo,ae.curPos.y+=(Bt-ae.curPos.y)*Vo,ae.curPos.z+=(Rt-ae.curPos.z)*Vo,ae.curScale+=(wn-ae.curScale)*Vo,ae.curRot+=(Un-ae.curRot)*Vo,ae.group.position.copy(ae.curPos),ae.group.scale.setScalar(ae.curScale),ae.group.rotation.z=ae.curRot;let Em=ae.alpha>.006;if(ae.group.visible=Em,Em){ae.bgMat.opacity=ae.alpha,ae.photoMat.opacity=ae.alpha,ae.capMat.opacity=ae.alpha;let Ui=k.mode==="memory"&&Se===k.selected;ae.haloMat.opacity=ae.alpha*(Ui?.16:Hr?.62:.44)*(.85+.15*Math.sin(B*1.7+Se)),!Ui&&ae.halo.renderOrder>=2e3?(ae.halo.renderOrder=ae.order,ae.bg.renderOrder=ae.order+1,ae.photoMesh.renderOrder=ae.order+2,ae.capMesh.renderOrder=ae.order+3):Ui&&ae.halo.renderOrder<2e3&&(ae.halo.renderOrder=2e3,ae.bg.renderOrder=2001,ae.photoMesh.renderOrder=2002,ae.capMesh.renderOrder=2003),ae.bgMat.color.setRGB(1,1,1),ae.photoMat.color.setRGB(1,1,1),ae.capMat.color.setRGB(1,1,1)}}if(ye==null&&(k.mode==="compact"||k.mode==="galaxy")){let ae=-1,Se=.055*.055*(16/9)/k.viewAspect;for(let ot of Be){if(ot.alpha<.4)continue;tn.copy(ot.group.position).project(o);let Bt=tn.x-k.pointerX,Rt=tn.y-k.pointerY,wn=Bt*Bt+Rt*Rt*.56;wn<Se&&(Se=wn,ae=ot.index)}k.hoverIndex=ae}else k.hoverIndex=-1;if(U.life>0){U.life-=re;let ae=Wn(U.life/U.max,0,1);pe.visible=U.life>0;let Se=U.size*(1.15-.55*ae+.08*Math.sin((1-ae)*10));pe.scale.set(Se,Se,1),pe.material.color.setRGB(U.r,U.g,U.b),pe.material.opacity=.62*Math.pow(ae,1.2)*(.85+.15*Math.sin(B*30))}else pe.visible=!1;ai(re);let ln=k.mode==="greeting"?.5:k.mode==="galaxy"?.46:.42;h.strength+=(ln-h.strength)*(1-Math.exp(-re*2))}function zr(){r&&r.render(o),l.render()}function Go(B,re={}){if(!B||!st)return;let k=re.dir||1,J=st.gold,ve=st.white,ke=st.ice,xe=st.teal,ye=st.lilac,Je=st.rose;Ye.theme==="rose"?B==="OPEN_PALM"?(At({x:0,y:.12,z:.4,count:660,speed:3.5,colors:Je.concat(J,ve),life:2,gravity:.18,drag:1.42,size:.19,ring:.24,spread:.7}),en(0,.25,.6,6.8,1,.62,.78,.7)):B==="FIST"?(At({x:0,y:.2,z:.3,count:380,speed:1.9,colors:Je.concat(J),life:1.55,gravity:-.03,drag:1.75,size:.18,ring:.32,spread:.75}),en(0,.3,.6,3.2,1,.55,.72,.5)):B==="BACK"?At({x:0,y:.2,z:-.2,count:520,speed:2.7,colors:Je.concat(J,ve),life:1.9,gravity:.08,drag:1.02,size:.18,ring:.78,spread:1.3}):B==="V"?(At({x:-1.55,y:1.05,z:.25,count:360,speed:1.95,colors:Je.concat(J),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),At({x:1.55,y:1.05,z:.25,count:360,speed:1.95,colors:Je.concat(J),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),en(0,.55,.6,5.6,1,.6,.76,.7)):B==="PINCH"?(At({x:0,y:.1,z:1.2,count:360,speed:1.55,colors:Je.concat(J,ve),life:1.75,gravity:.18,drag:1.35,size:.18,ring:.25}),en(0,.25,1.2,4.2,1,.66,.8,.55)):B==="SWIPE"?(At({x:k*2.8,y:.5,z:-.2,count:460,speed:2.1,colors:Je.concat(J,ve),life:1.75,gravity:.08,drag:1.18,size:.19,ring:.4,spread:.9}),en(k*2.1,.95,.5,3.2,1,.66,.8,.5)):B==="THEME"&&(At({x:0,y:.2,z:.2,count:520,speed:2.7,colors:Je.concat(J),life:1.8,gravity:.1,drag:1.32,size:.18,ring:.55}),en(0,.35,.5,4.8,1,.68,.8,.6)):Ye.theme==="pine"?B==="OPEN_PALM"?(At({x:0,y:.12,z:.35,count:720,speed:3.35,colors:J.concat(ve,xe),life:2.15,gravity:.24,drag:1.35,size:.2,ring:.3,spread:.75}),en(0,.25,.6,6.8,1,.86,.58,.75)):B==="FIST"?(At({x:0,y:2.55,z:.15,count:560,speed:1.62,colors:J.concat(ve),life:2.15,gravity:.7,drag:1.3,size:.19,ring:.08,spread:2.5}),en(0,1.98,.4,2.8,1,.84,.58,.5)):B==="BACK"?(At({x:0,y:.25,z:-.2,count:680,speed:2.55,colors:J.concat(ve,xe),life:1.95,gravity:.12,drag:1.1,size:.19,ring:.8,spread:1}),en(0,.6,.5,3.6,1,.86,.55,.6)):B==="V"?(At({x:0,y:.8,z:.2,count:680,speed:2.35,colors:J.concat(ve,xe),life:2.25,gravity:-.18,drag:1.02,size:.2,ring:.12,spread:1.4}),en(0,1.25,.7,5.2,1,.85,.55,.7)):B==="PINCH"?(At({x:0,y:.1,z:1.2,count:330,speed:1.5,colors:J.concat(ve),life:1.85,gravity:.16,drag:1.32,size:.19,ring:.22}),en(0,.25,1.2,4.4,1,.86,.56,.55)):B==="SWIPE"?(At({x:k*2.7,y:.3,z:-.2,count:540,speed:2.2,colors:J.concat(ve),life:1.8,gravity:.1,drag:1.2,size:.2,ring:.36,spread:1}),en(k*2.1,.8,.55,3.4,1,.85,.55,.5)):B==="THEME"&&(At({x:0,y:.2,z:.2,count:560,speed:2.6,colors:J.concat(ve),life:1.85,gravity:.14,drag:1.3,size:.19,ring:.5}),en(0,.35,.5,4.8,1,.86,.56,.6)):B==="OPEN_PALM"?(At({x:0,y:.2,z:.25,count:820,speed:3.8,colors:xe.concat(ye,ke,ve),life:2.3,gravity:.05,drag:1.68,size:.19,ring:.66,spread:.55}),At({x:0,y:.2,z:.25,count:240,speed:2.1,colors:ve.concat(xe),life:2,gravity:.02,drag:1.55,size:.17,ring:.86,spread:.3}),en(0,.3,.5,7.4,.58,.96,1,.8)):B==="FIST"?(At({x:0,y:.2,z:.2,count:560,speed:2.85,colors:ke.concat(xe,ye),life:1.7,gravity:.08,drag:1.7,size:.18,ring:.68,spread:.45}),en(0,.3,.5,3.4,.56,.94,1,.5)):B==="BACK"?(At({x:0,y:.2,z:-.1,count:800,speed:3.15,colors:xe.concat(ye,ke,ve),life:1.95,gravity:.03,drag:1.03,size:.18,ring:.9,spread:1.1}),en(0,.35,.5,4.2,.5,.92,1,.55)):B==="V"?(At({x:-1.85,y:1.35,z:.1,count:380,speed:2.2,colors:xe.concat(ke),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),At({x:1.85,y:1.35,z:.1,count:360,speed:2.15,colors:ye.concat(J,ve),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),en(0,1.25,.5,4.6,.68,.88,1,.65)):B==="PINCH"?(At({x:0,y:.1,z:1.2,count:380,speed:1.65,colors:ke.concat(xe,ye,ve),life:1.8,gravity:.1,drag:1.42,size:.18,ring:.42}),en(0,.3,1.2,5.2,.6,.92,1,.55)):B==="SWIPE"?(At({x:k*2.5,y:.4,z:-.2,count:540,speed:2.35,colors:xe.concat(ye,ke),life:1.95,gravity:.04,drag:1.24,size:.18,ring:.72,spread:.6}),At({x:k*3.4,y:1,z:-.5,count:180,speed:1.75,colors:ke.concat(ve),life:1.5,gravity:-.06,drag:1.5,size:.16,ring:.25,spread:.4}),en(k*2.2,.8,.5,3.8,.6,.93,1,.55)):B==="THEME"&&(At({x:0,y:.2,z:.2,count:600,speed:2.9,colors:xe.concat(ye,ke,ve),life:1.95,gravity:.06,drag:1.45,size:.19,ring:.58}),en(0,.35,.5,4.8,.58,.94,1,.6))}return Z(),{scene:a,camera:o,renderer:n,composer:l,bloomPass:h,state:Ye,treeUniforms:W,ribbonUniforms:se,resetIntro:Z,setMode:ee,setSelected:Y,setIntroTime:yt,skipIntro:ut,setExpansionTarget:pt,snapExpansion:dn,setSpin:oi,getExpansion:En,setTheme:it,setPointer:lt,pulse:Zi,addPhoto:Ue,getPhotoCount:sn,getPhotoMeta:St,getPhotos:Ho,update:Ql,render:zr,resize:He,spawnBurst:At,spawnFlash:en,playThemeGesture:Go,photos:Be,evergreen:r,_clearFireworks:Ps}}var yo=typeof self<"u"?self:{};function Z1(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=yo,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function an(t,e){t=t.split(".");for(var n,i=yo;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function aa(){throw Error("Invalid UTF8")}function Ug(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Lf,wE,Rh=void 0,TE=typeof TextDecoder<"u",AE=typeof TextEncoder<"u";function K1(t){if(AE)t=(wE||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var Og=Z1(748402147,!0),RE=Z1(1904398745,!1);function Fg(){var t=yo.navigator;return t&&(t=t.userAgent)?t:""}function ou(t){return ou[" "](t),t}ou[" "]=function(){};var J1={},Cl=null;function CE(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=Cl[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Q1();for(var l=0;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function Q1(){if(!Cl){Cl={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));J1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Cl[r]===void 0&&(Cl[r]=s)}}}}var PE=typeof Uint8Array<"u",ev=!(Fg().indexOf("Trident")!=-1||Fg().indexOf("MSIE")!=-1)&&typeof btoa=="function",Bg=/[-_.]/g,LE={"-":"+",_:"/",".":"="};function IE(t){return LE[t]||""}function tv(t){if(!ev)return CE(t);t=Bg.test(t)?t.replace(Bg,IE):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function dp(t){return PE&&t!=null&&t instanceof Uint8Array}var Mo={};function fp(t){nv(Mo);var e=t.h;return(e=e==null||dp(e)?e:typeof e=="string"?tv(e):null)==null?e:t.h=e}var NE,ys=class{i(){return new Uint8Array(fp(this)||0)}constructor(t,e){if(nv(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function pa(){return NE||=new ys(null,Mo)}function nv(t){if(t!==Mo)throw Error("illegal external caller")}function iv(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var DE=void 0;function Dl(t){return iv(t=Error(t),"warning"),t}function bo(t,e){if(t!=null){var n=DE??={},i=n[t]||0;i>=e||(n[t]=i+1,iv(t=Error(),"incident"),(function(s){yo.setTimeout(()=>{throw s},0)})(t))}}function va(){return typeof BigInt=="function"}var Co=typeof Symbol=="function"&&typeof Symbol()=="symbol";function tr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Ir,UE=tr("jas",void 0,!0),kg=tr(void 0,"0di"),bl=tr(void 0,"1oa"),Ms=tr(void 0,Symbol()),OE=tr(void 0,"0ub"),FE=tr(void 0,"0ubs"),Hf=tr(void 0,"0ubsb"),BE=tr(void 0,"0actk"),sv=tr("m_m","Ka",!0),rv={Ba:{value:0,configurable:!0,writable:!0,enumerable:!1}},av=Object.defineProperties,Fe=Co?UE:"Ba",zg=[];function kl(t,e){Co||Fe in t||av(t,rv),t[Fe]|=e}function Cn(t,e){Co||Fe in t||av(t,rv),t[Fe]=e}function Po(t){return kl(t,34),t}function Ul(t){return kl(t,8192),t}function pp(t,e){return 2&e&&(t|=2),1|t}Cn(zg,7),Ir=Object.freeze(zg);var ov={};function So(t){return t!=null&&t[sv]===ov}function mi(t,e){return e===void 0?t.i!==ma&&!!(2&t.B[Fe]):!!(2&e)&&t.i!==ma}var ma={};function lu(t,e){if(t!=null){if(typeof t=="string")t=t?new ys(t,Mo):pa();else if(!(t instanceof ys))if(dp(t))t=t.length?new ys(new Uint8Array(t),Mo):pa();else{if(!e)throw Error();t=void 0}}return t}var zh=class{constructor(e,n,i){this.h=e,this.i=n,this.m=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.m,e.value)),e}[Symbol.iterator](){return this}};function lv(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var kE={};function Nr(t){return 128&t?kE:void 0}function cu(t){return t.Ja=!0,t}var zE=cu(t=>typeof t=="number"),Hg=cu(t=>typeof t=="string"),HE=cu(t=>typeof t=="boolean"),hu=typeof yo.BigInt=="function"&&typeof yo.BigInt(0)=="bigint";function _n(t){var e=t;if(Hg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(zE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return hu?BigInt(t):t=HE(t)?t?"1":"0":Hg(t)?t.trim()||"0":String(t)}var Gf=cu(t=>hu?t>=VE&&t<=XE:t[0]==="-"?Gg(t,GE):Gg(t,WE)),GE=Number.MIN_SAFE_INTEGER.toString(),VE=hu?BigInt(Number.MIN_SAFE_INTEGER):void 0,WE=Number.MAX_SAFE_INTEGER.toString(),XE=hu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Gg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var cv,$E=typeof Uint8Array.prototype.slice=="function";function _a(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?gp(s,t,e,n):e.call(n,s,t)}function mp(t){var e=cv||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function hv(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:ga(t,e)}function qE(t,e){return _n(va()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):ga(t,e))}function YE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=hv(t,e))=="number"?n?-t:t:n?"-"+t:t}function uv(t,e){return va()?_n(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):_n(uu(t,e))}function ga(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else va()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Vg(n)+Vg(t));return n}function Vg(t){return t=String(t),"0000000".slice(t.length)+t}function uu(t,e){return 2147483648&e?va()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+gp(t,e,ga):ga(t,e)}function xa(t,e,n){if(t.length<16)return _a(Number(t),e,n);if(va())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?gp(s,r,e,n):e.call(n,s,r)}function gp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function os(t){return Array.prototype.slice.call(t)}var ca=typeof BigInt=="function"?BigInt.asIntN:void 0,Vf=typeof BigInt=="function"?BigInt.asUintN:void 0,ls=Number.isSafeInteger,zl=Number.isFinite,Cr=Math.trunc,jE=_n(0);function Wf(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Li(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Hh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var ZE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Lo(t){switch(typeof t){case"bigint":return!0;case"number":return zl(t);case"string":return ZE.test(t);default:return!1}}function Js(t){if(t!=null){if(!zl(t))throw Dl("enum");t|=0}return t}function ya(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return zl(t)?0|t:void 0}function dv(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return zl(t)?t>>>0:void 0}function fv(t,e){if(e??=1024,!Lo(t))throw Dl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return Gh(t);case"bigint":return String(ca(64,t));default:return Xf(t)}case 1024:switch(n){case"string":return gv(t);case"bigint":return _n(ca(64,t));default:return _n(ls(t)?t:Xf(t))}case 0:switch(n){case"string":return Gh(t);case"bigint":return _n(ca(64,t));default:return vp(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function pv(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function mv(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function vp(t){return t=Cr(t),ls(t)?t:_a(t,YE)}function Xf(t){return t=Cr(t),ls(t)?String(t):_a(t,uu)}function Gh(t){var e=Cr(Number(t));return ls(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),mv(t)?t:xa(t,uu))}function gv(t){var e=Cr(Number(t));return ls(e)?_n(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),va()?_n(ca(64,BigInt(t))):_n(mv(t)?t:xa(t,uu)))}function Vh(t){var e=typeof t;return t==null?t:e==="bigint"?_n(ca(64,t)):Lo(t)?e==="string"?gv(t):_n(ls(t)?t:Xf(t)):void 0}function _p(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return _n(ca(64,t));if(Lo(t)){if(e==="string")return Gh(t);if(e==="number")return vp(t)}}function KE(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return _n(Vf(64,t));if(Lo(t)){if(e==="string")return e=Cr(Number(t)),ls(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=pv(t)?t:xa(t,ga)),t;if(e==="number")return(function(n){return(n=Cr(n))>=0&&ls(n)?n:_a(n,hv)})(t)}}function vv(t){if(t==null||typeof t=="string"||t instanceof ys)return t}function _v(t){if(typeof t!="string")throw Error();return t}function js(t){if(t!=null&&typeof t!="string")throw Error();return t}function Qn(t){return t==null||typeof t=="string"?t:void 0}function xp(t,e,n,i){return So(t)?t:Array.isArray(t)?((i=(n=0|t[Fe])|32&i|2&i)!==n&&Cn(t,i),new e(t)):(n?2&i?((t=e[kg])||(Po((t=new e).B),t=e[kg]=t),e=t):e=new e:e=void 0,e)}function JE(t,e,n){return e?fv(t,1024):Vh(t)??(n?jE:void 0)}function QE(t){return t}var ew={},tw=(function(){try{return ou(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Ll=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},nw=tw?(Object.setPrototypeOf(Ll.prototype,Map.prototype),Object.defineProperties(Ll.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ll):class extends Map{constructor(){super()}};function Wg(t){return t}function If(t){if(2&t.M)throw Error("Cannot mutate an immutable Map")}var iw,Qs=class extends nw{constructor(t,e,n=Wg,i=Wg){super(),this.M=0|t[Fe],this.N=e,this.Y=n,this.ga=this.N?sw:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.M),super.set(a,o)}}ba(t){return Ul(Array.from(super.entries(),t))}clear(){If(this),super.clear()}delete(t){return If(this),super.delete(this.Y(t,!0,!1))}entries(){if(this.N){var t=super.keys();t=new zh(t,rw,this)}else t=super.entries();return t}values(){if(this.N){var t=super.keys();t=new zh(t,Qs.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.N?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return If(this),(t=this.Y(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ga(e,!0,!0,this.N,!1,this.M))}Ga(t){var e=this.Y(t[0],!1,!0);t=t[1],t=this.N?t===void 0?null:t:this.ga(t,!1,!0,void 0,!1,this.M),super.set(e,t)}has(t){return super.has(this.Y(t,!1,!1))}get(t){t=this.Y(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.N;return n?((n=this.ga(e,!1,!0,n,this.ya,this.M))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function sw(t,e,n,i,s,r){return t=xp(t,i,n,r),s&&(t=Mp(t)),t}function rw(t){return[t,this.get(t)]}function Xg(){return iw||=new Qs(Po([]),void 0,void 0,void 0,ew)}function du(t){return Ms?t[Ms]:void 0}function Wh(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Qs.prototype.toJSON=void 0;var aw,ow,lw,$f=class{};function cw(t,e){e<100||bo(FE,1)}function fu(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=Ms;!s&&Co&&a&&(r=t[a])&&Wh(r,cw),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=o&&t[o-1];u!=null&&typeof u=="object"&&u.constructor===Object?r=--o:u=void 0,!c||128&e||s||(l=!0,r=(aw??QE)(r-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<o;d++){let p=t[d];if(p!=null&&(p=n(p,i))!=null)if(c&&d>=r){let g=d-h;(e??={})[g]=p}else a[d]=p}if(u)for(let p in u){if((o=u[p])==null||(o=n(o,i))==null)continue;let g;d=+p,c&&!Number.isNaN(d)&&(g=d+h)<r?a[g]=o:(e??={})[p]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=Ms)&&(t=du(t))&&t instanceof $f&&(a[n]=(function(p){var g=new $f;return Wh(p,(_,v,m)=>{g[v]=os(m)}),g.h=p.h,g})(t)),a}function hw(t){return t[0]=Ol(t[0]),t[1]=Ol(t[1]),t}function Ol(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Gf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Fe];return t.length===0&&1&e?void 0:fu(t,e,Ol)}if(So(t))return xv(t);if(t instanceof ys){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(ev){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),Q1(),n=J1[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof Qs?t=t.size!==0?t.ba(hw):void 0:void 0}return t}function xv(t){return fu(t=t.B,0|t[Fe],Ol)}function ha(t,e){return yv(t,e[0],e[1])}function yv(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Fe],Og&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Og)throw Error("carr");bo(BE,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Cn(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return Cn(t,64|s|i),t}function uw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Fe];return t.length===0&&1&n?void 0:$g(t,n,e)}if(So(t))return qg(t);if(t instanceof Qs){if(2&(e=t.M))return t;if(!t.size)return;if(n=Po(t.ba()),t.N)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:So(s)?qg(s):Array.isArray(s)?$g(s,0|s[Fe],!!(32&e)):void 0,i[1]=s}return n}return t instanceof ys?t:void 0}function $g(t,e,n){return 2&e||(!n||4096&e||16&e?t=Io(t,e,!1,n&&!(16&e)):(kl(t,34),4&e&&Object.freeze(t))),t}function yp(t,e,n){return t=new t.constructor(e),n&&(t.i=ma),t.u=ma,t}function qg(t){var e=t.B,n=0|e[Fe];return mi(t,n)?t:bp(t,e,n)?yp(t,e):Io(e,n)}function Mv(t){var e=t.B,n=0|e[Fe];return bp(t,e,n)?yp(t,e,!0):new t.constructor(Io(e,n,!1))}function Io(t,e,n,i){return i??=!!(34&e),t=fu(t,e,uw,i),i=32,n&&(i|=2),Cn(t,e=16769217&e|i),t}function Mp(t){var e=t.B,n=0|e[Fe];return mi(t,n)?bp(t,e,n)?yp(t,e,!0):new t.constructor(Io(e,n,!1)):t}function No(t){if(t.i!==ma)return!1;var e=t.B;return kl(e=Io(e,0|e[Fe]),2048),t.B=e,t.i=void 0,t.u=void 0,!0}function Ma(t){if(!No(t)&&mi(t,0|t.B[Fe]))throw Error()}function Dr(t,e){e===void 0&&(e=0|t[Fe]),32&e&&!(4096&e)&&Cn(t,4096|e)}function bp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Cn(e,2|n),t.i=ma,!0)}var bv=_n(0),Ar={};function un(t,e,n,i){if((e=bs(t.B,e,void 0,i))!==null||n&&t.u!==ma)return e}function bs(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function mt(t,e,n,i){Ma(t);var s=t.B;return Rn(s,0|s[Fe],e,n,i),t}function Rn(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Fe])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function Sv(t,e){return So(t=bs(t.B,e))||Array.isArray(t)}function Ev(t,e,n){return Sv(t,e=Rv(t,n)===e?e:-1)}function oa(t,e,n,i,s){var r=t.B,a=0|r[Fe];i=i&&i!==4?i!==1&&(t?mi(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&No(t)&&(a=0|(r=t.B)[Fe]);var o=(t=Sp(r,e))===Ir?7:0|t[Fe],l=pp(o,a),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(Cn(t,l),2&l&&Object.freeze(t)),wv(t,l,r,a,e,i,c,s)}function wv(t,e,n,i,s,r,a,o){var l=e,c=Eo(e);return c&&r===2&&(t=os(t),l=0,e=ua(e,i),i=Rn(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Cn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&Cn(t,e))),2&e||!(4096&e||16&e)||Dr(n,i),t}function Sp(t,e,n){return t=bs(t,e,n),Array.isArray(t)?t:Ir}function Eo(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Tv(t){return lu(t,!0)}function Av(t){t=os(t);for(let e=0;e<t.length;e++){let n=t[e]=os(t[e]);Array.isArray(n[1])&&(n[1]=Po(n[1]))}return Ul(t)}function go(t,e,n,i){Ma(t),Rn(t=t.B,0|t[Fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ur(t,e,n){if(2&e)throw Error();var i=Nr(e),s=Sp(t,n,i),r=s===Ir?7:0|s[Fe],a=pp(r,e);return(2&a||Eo(a)||16&a)&&(a===r||Eo(a)||Cn(s,a),s=os(s),r=0,a=ua(a,e),Rn(t,e,n,s,i)),(a&=-13)!==r&&Cn(s,a),s}function Rv(t,e){return wp(Ep(t=t.B),t,void 0,e)}function Ep(t){if(Co)return t[bl]??(t[bl]=new Map);if(bl in t)return t[bl];var e=new Map;return Object.defineProperty(t,bl,{value:e}),e}function Cv(t,e,n,i,s){var r=Ep(t),a=wp(r,t,e,n,s);return a!==i&&(a&&(e=Rn(t,e,a,void 0,s)),r.set(n,i)),e}function wp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];bs(e,o,s)!=null&&(r!==0&&(n=Rn(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function Tp(t,e,n){var i=0|t[Fe],s=Nr(i),r=bs(t,n,s);if(So(r)){if(!mi(r))return No(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Po(a));if(a){let o=0|a[Fe];2&o&&(a=Io(a,o))}return(a=ha(a,e))!==r&&Rn(t,i,n,a,s),a}function dw(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return bs(a,o,l,c)})(t,i,s,a=>{var o=xp(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!mi(i)&&Dr(t,e),i}function Gt(t,e,n,i){var s=t.B,r=0|s[Fe];if((e=dw(s,r,e,n,i))==null)return e;if(!mi(t,r=0|s[Fe])){let a=Mp(e);a!==e&&(No(t)&&(r=0|(s=t.B)[Fe]),Dr(s,r=Rn(s,r,n,e=a,i)))}return e}function Pv(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?mi(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?mi(t,n):2&n);(r===2||l)&&t&&No(t)&&(n=0|(e=t.B)[Fe]);var c=(t=Sp(e,s))===Ir?7:0|t[Fe],h=pp(c,n);if(o=!(4&h)){var u=t,d=n;let p=!!(2&h);p&&(d|=2);let g=!p,_=!0,v=0,m=0;for(;v<u.length;v++){let y=xp(u[v],i,!1,d);if(y instanceof i){if(!p){let x=mi(y);g&&=!x,_&&=x}u[m++]=y}}m<v&&(u.length=m),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(Cn(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Eo(h)&&(t=os(t),h=ua(h,n),n=Rn(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Mp(u))&&(i[c]=h);l|=8,Cn(t,h=l=i.length?4096|l:-4097&l)}return wv(t,h,e,n,s,r,o,a)}function ba(t,e,n){var i=t.B;return Pv(t,i,0|i[Fe],e,n,void 0,!1,!0)}function Lv(t){return t==null&&(t=void 0),t}function je(t,e,n,i,s){return mt(t,n,i=Lv(i),s),i&&!mi(i)&&Dr(t.B),t}function Zs(t,e,n,i){e:{var s=i=Lv(i);Ma(t);let r=t.B,a=0|r[Fe];if(s==null){let o=Ep(r);if(wp(o,r,a,n)!==e)break e;o.set(n,0)}else a=Cv(r,a,n,e);Rn(r,a,e,s)}return i&&!mi(i)&&Dr(t.B),t}function qf(t,e,n){Ma(t);var i=t.B,s=0|i[Fe];if(n==null)Rn(i,s,e);else{var r=n===Ir?7:0|n[Fe],a=r,o=Eo(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];o||(u=mi(u),c&&=!u,h&&=u)}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=os(n),a=0,r=ua(r,s)),r!==a&&Cn(n,r),s=Rn(i,s,e,n),2&r||!(4096&r||16&r)||Dr(i,s)}return t}function ua(t,e){return-273&(2&e?2|t:-3&t)}function Xh(t,e,n,i){Ma(t);var s=t.B;t=Pv(t,s,0|s[Fe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Ir?7:0|t[Fe],(i=mi(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Cn(t,n),i||Dr(s)}function Vi(t,e,n){return ya(un(t,e,n))}function pi(t,e){return un(t,e,void 0,Li)??0}function Yf(t,e,n,i){return Gt(t,e,n=Rv(t,i)===n?n:-1,void 0)}function Ss(t,e,n){if(n!=null){if(typeof n!="number"||!zl(n))throw Dl("int32");n|=0}mt(t,e,n)}function Nf(t,e,n){return mt(t,e,n==null?n:fv(n))}function Ih(t,e,n){return mt(t,e,n==null?n:(function(i){if(!Lo(i))throw Dl("uint64");switch(typeof i){case"string":var s=Cr(Number(i));return ls(s)&&s>=0?i=_n(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=va()?_n(Vf(64,BigInt(i))):_n(pv(i)?i:xa(i,ga))),i;case"bigint":return _n(Vf(64,i));default:return i>=0&&ls(i)||(i=(i=Cr(i))>=0&&ls(i)?String(i):_a(i,ga)),_n(i)}})(n))}function $e(t,e,n){mt(t,e,n==null?n:Wf(n))}function Wi(t,e,n){go(t,e,js(n),"")}function $h(t,e,n){{Ma(t);let a=t.B,o=0|a[Fe];if(n==null)Rn(a,o,e);else{var i=t=n===Ir?7:0|n[Fe],s=Eo(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=os(n),i=0,t=ua(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=_v(l);Object.is(l,c)||(r&&(n=os(n),i=0,t=ua(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=os(n),t=ua(t,o)),Cn(n,t)),Rn(a,o,e,n)}}}function pu(t,e,n){Ma(t),oa(t,e,Qn,2,!0).push(_v(n))}var po=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function mu(t,e){if(typeof t=="string")return new po(tv(t),e);if(Array.isArray(t))return new po(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new po(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new po(t,!1);if(t.constructor===ys)return e=fp(t)||new Uint8Array(0),new po(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new po(t,!1);throw Error()}function Ap(t,e){var n=0,i=0,s=0,r=t.i,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(da(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function Rp(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return da(t,n),!!(127&e)}throw Error()}function er(t){return Iv(t,!1)}function Iv(t,e){var n=t.i,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return da(t,i),r}function Es(t){return er(t)>>>0}function qh(t){return Ap(t,uv)}function jf(t){var e=t.i,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],da(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function Yh(t){var e=jf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function fw(t){return er(t)}function da(t,e){if(t.h=e,e>t.m)throw Error()}function Nv(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.m)throw Error();return t.h=e,n}function Dv(t,e){if(e==0)return pa();var n=Nv(t,e);return t.ca&&t.v?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):$E?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?pa():new ys(n,Mo)}var pw=class{constructor(t,e,n,i){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.init(t,e,n,i)}init(t,e,n,{ca:i=!1,fa:s=!1}={}){this.ca=i,this.fa=s,t&&(t=mu(t,this.fa),this.i=t.buffer,this.v=t.h,this.u=e||0,this.m=n!==void 0?this.u+n:this.i.length,this.h=this.u)}clear(){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.ca=!1}},Yg=[],wo=0;function Uv(t,e,n,i){if(jh.length){let s=jh.pop();return s.C(i),s.h.init(t,e,n,i),s}return new mw(t,e,n,i)}function Ov(t){t.h.clear(),t.m=-1,t.i=-1,jh.length<100&&jh.push(t)}function Fv(t){var e=t.h;if(e.h==e.m)return!1;t.u=t.h.h;var n=RE?Iv(t.h,!0)>>>0:Es(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.m=e,t.i=n,!0}function Nh(t){try{switch(t.i){case 0:t.i!=0?Nh(t):Rp(t.h);break;case 1:var e=t.h;da(e,e.h+8);break;case 2:if(t.i!=2)Nh(t);else{var n=Es(t.h),i=t.h;da(i,i.h+n)}break;case 5:var s=t.h;da(s,s.h+4);break;case 3:Bv();let r=t.m;try{for(;;){if(!Fv(t))throw Error();if(t.i==4){if(t.m!=r)throw Error();break}Nh(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{wo>0&&wo--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function Bv(){if(wo>=100)throw new SyntaxError;wo++}function Hl(t,e,n){var i=t.h.m,s=Es(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.m=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.m=i,e}function Cp(t){var e=Es(t.h),n=Nv(t=t.h,e);if(t=t.i,TE){var i,s=t;(i=Lf)||(i=Lf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(Rh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Rh=!0}catch{Rh=!1}}throw!Rh&&(Lf=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?aa():(o=t[r++],a<194||(192&o)!=128?(r--,aa()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?aa():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,aa()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?aa():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,aa()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):aa(),n.length>=8192&&(l=Ug(l,n),n.length=0)}r=Ug(l,n)}return r}function Pp(t){var e=Es(t.h);return Dv(t.h,e)}function Gl(t,e,n){var i=Es(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var mw=class{constructor(t,e,n,i){if(Yg.length){let s=Yg.pop();s.init(t,e,n,i),t=s}else t=new pw(t,e,n,i);this.h=t,this.u=this.h.h,this.i=this.m=-1,this.C(i)}C({ma:t=!1}={}){this.ma=t}},jh=[];function gw(t,e){return new Zh(t,e)}function vw(t,e){return new Kh(t,e)}function _w(t){return new Zh(4294967295&t,Math.floor(t/4294967296))}var xw,Zh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function yw(t){return new Kh(4294967295&t,Math.floor(t/4294967296))}var Mw,jg,Zg,Kg,Df,Jg,Sl,Ch,Kh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function kv(t,e,n){return typeof BigInt64Array<"u"?(Sl||(Sl=new BigInt64Array(1),Ch=new Uint32Array(Sl.buffer),Sl[0]=BigInt(1),Jg=Ch[0]===1),Sl[0]=t,new e(Ch[t=Jg?0:1],Ch[1-t])):(Df||(jg=BigInt(Number.MIN_SAFE_INTEGER),Zg=BigInt(Number.MAX_SAFE_INTEGER),Kg=BigInt(4294967295),Df=BigInt(32)),t>=jg&&t<=Zg?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Kg),Number(t>>Df))))}function Pr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Fl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Do(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Vl(t,e){if(e>=0)Do(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var bw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function zv(t,e){Pr(this,t,e)}function Sw(t,e){var n=e>>31;Pr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function To(t,e){e.length!==0&&(t.m.push(e),t.i+=e.length)}function vi(t,e,n){Do(t.h,8*e+n)}function Lp(t,e){return vi(t,e,2),e=t.h.end(),To(t,e),e.push(t.i),e}function Ip(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function Hv(t,e,n){if(n!=null)switch(vi(t,e,0),typeof n){case"number":_a(n,zv,t.h);break;case"bigint":e=kv(n,Kh,yw),Pr(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?xa(n,vw):null:Mw||=new Kh(0,0),Pr(t.h,e.i,e.h)}}function Wl(t,e,n){vi(t,e,2),Do(t.h,n.length),To(t,t.h.end()),To(t,n)}function Jh(t,e,n,i){n!=null&&(e=Lp(t,e),i(n,t),Ip(t,e))}var Ew=class{constructor(){this.m=[],this.i=0,this.h=new bw}};function $i(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Np=$i(),Gv=$i(),Dp=$i(),gu=$i(),Up=$i(),vu=$i(),ww=$i(),Tw=$i(),_u=$i(),Aw=$i(),xu=$i(),Op=$i();function nr(t,e,n){var i=t.B;Ms&&Ms in i&&(i=i[Ms])&&delete i[e.h],i=Nr(0|t.B[Fe]),e.i?e.u(t,e.i,e.h,n,i):e.u(t,e.h,n,i)}var Ce=class{constructor(t,e){this.B=yv(t,e,void 0,2048)}toJSON(){return xv(this)}v(){var t=xT,e=this.B,n=t.h,i=Ms;return Co&&i&&e[i]?.[n]!=null&&bo(OE,3),e=Nr(0|this.B[Fe]),t.i?t.m(this,t.i,t.h,e):t.m(this,t.h,t.defaultValue,e)}};Ce.prototype[sv]=ov,Ce.prototype.toString=function(){return this.B.toString()};var Uo=class{constructor(t,e,n){this.h=t,this.i=e,t=Np,this.m=!!t&&n===t||!1}};function yu(t,e){return new Uo(t,e,Np)}function Vv(t,e,n,i,s){Jh(t,n,qv(e,i),s)}var Wv,Xv,Rw=yu(function(t,e,n,i,s){return t.i===2&&(Hl(t,Tp(e,i,n),s),!0)},Vv),Cw=yu(function(t,e,n,i,s){return t.i===2&&(Hl(t,Tp(e,i,n),s),!0)},Vv),Mu=Symbol(),bu=Symbol(),Zf=Symbol(),Qg=Symbol(),e1=Symbol();function Sa(t,e,n,i){var s=i[t];if(s)return s;(s={}).xa=i,s.Z=(function(u){switch(typeof u){case"boolean":return ow||=[0,void 0,!0];case"number":return u>0?void 0:u===0?lw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.na=!0,Wv??=r,Xv??=i[a+1],r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Uo?u=r:(u=Rw,a--),u?.m){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?n(s,l,u,c,d):e(s,l,u,d)}}return i[t]=s}function $v(t){return Array.isArray(t)?t[0]instanceof Uo?t:[Cw,t]:[t,void 0]}function qv(t,e){return t instanceof Ce?t.B:Array.isArray(t)?ha(t,e):void 0}function Fp(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Bp(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=Sa(bu,Fp,Bp,i).Z,r||=kp(i),s)}function kp(t){var e=t[Zf];if(e!=null)return e;var n=Sa(bu,Fp,Bp,t);return e=n.na?(i,s)=>Wv(i,s,n):(i,s)=>{e:{Bv();try{for(;Fv(s)&&s.i!=4;){let d=s.m,p=n[d];if(p==null){let g=n.extensions;if(g){let _=g[d];if(_){let v=Lw(_);v!=null&&(p=n[d]=v)}}}if(p==null||!p(s,i,d)){var r=s;let g=r.u;if(Nh(r),r.ma)var a=void 0;else{let _=r.h.h-g;r.h.h=g,a=Dv(r.h,_)}r=void 0;var o=i,l=d,c=a;c&&((r=o[Ms]??(o[Ms]=new $f))[l]??(r[l]=[])).push(c)}}let u=du(i);u&&(u.h=n.xa[e1]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{wo>0&&wo--}h=void 0}return h},t[Zf]=e,t[e1]=Pw.bind(t),e}function Pw(t,e,n,i){var s=this[bu],r=this[Zf],a=ha(void 0,s.Z),o=du(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(let p of d){h=Uv(p);try{l=!0,r(a,h)}finally{Ov(h)}}else i?.(t,u,d)},e==null)Wh(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[Fe];if(2&h&&2048&h&&!n?.Ma)throw Error();let u=Nr(h),d=(p,g)=>{if(bs(t,p,u)!=null){if(n?.La===1)return;throw Error()}g!=null&&(h=Rn(t,h,p,g,u)),delete o[p]};e==null?lv(a,0|a[Fe],(p,g)=>{d(p,g)}):d(e,bs(a,e,u))}}}}function Lw(t){var e=(t=$v(t))[0].h;if(t=t[1]){let n=kp(t),i=Sa(bu,Fp,Bp,t).Z;return(s,r,a)=>e(s,r,a,i,n)}return e}function Su(t,e,n){t[e]=n.i}function Eu(t,e,n,i){var s,r,a=n.i;t[e]=(o,l,c)=>a(o,l,c,r||=Sa(Mu,Su,Eu,i).Z,s||=Yv(i))}function Yv(t){var e=t[Qg];if(!e){let n=Sa(Mu,Su,Eu,t);e=(i,s)=>jv(i,s,n),t[Qg]=e}return e}function jv(t,e,n){lv(t,0|t[Fe],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=$v(l))[0].i;if(l=l[1]){let h=Yv(l),u=Sa(Mu,Su,Eu,l).Z;l=a.na?Xv(u,h):(d,p,g)=>c(d,p,g,u,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||bo(Hf,3)}}),(t=du(t))&&Wh(t,(i,s,r)=>{for(To(e,e.h.end()),i=0;i<r.length;i++)To(e,fp(r[i])||new Uint8Array(0))})}var Iw=_n(0);function ir(t,e,n){if(Array.isArray(e)){var i=0|e[Fe];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&Cn(e,t),n&&2&t&&Object.freeze(e),e}}var Zv=(t,e)=>{var n=new Ew;jv(t.B,n,Sa(Mu,Su,Eu,e)),To(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.m).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.m=[t],t};function bn(t,e,n){return new Uo(t,e,n)}function sr(t,e,n){return new Uo(t,e,n)}function Hn(t,e,n){Rn(t,0|t[Fe],e,n,Nr(0|t[Fe]))}var Nw=yu(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=os(t=Hl(t,ha([void 0,void 0],i),s)),s=Nr(i=0|e[Fe]),2&i)throw Error();var r=bs(e,n,s);if(r instanceof Qs)2&r.M?((r=r.ba()).push(t),Rn(e,i,n,r,s)):r.Ga(t);else if(Array.isArray(r)){var a=0|r[Fe];8192&a||Cn(r,a|=8192),2&a&&Rn(e,i,n,r=Av(r),s),r.push(t)}else Rn(e,i,n,Ul([t]),s);return!0},function(t,e,n,i,s){if(e instanceof Qs)e.forEach((r,a)=>{Jh(t,n,ha([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&Jh(t,n,ha(a,i),s)}Ul(e)}});function Kv(t,e,n){(e=Li(e))!=null&&(vi(t,n,5),Fl(t.h,mp(e)))}function zp(t,e,n){(e=_p(e))!=null&&Hv(t,n,e)}function Jv(t,e,n){(e=ya(e))!=null&&e!=null&&(vi(t,n,0),Vl(t.h,e))}function Qv(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(vi(t,n,0),t.h.h.push(e?1:0))}function e_(t,e,n){(e=Qn(e))!=null&&Wl(t,n,K1(e))}function t_(t,e,n,i,s){Jh(t,n,qv(e,i),s)}function Hp(t,e,n){(e=vv(e))!=null&&Wl(t,n,mu(e,!0).buffer)}function n_(t,e,n){(e=dv(e))!=null&&e!=null&&(vi(t,n,0),Do(t.h,e))}function i_(t,e,n){(e=ya(e))!=null&&(e=parseInt(e,10),vi(t,n,0),Vl(t.h,e))}function s_(t,e,n){return(t.i===5||t.i===2)&&(e=Ur(e,0|e[Fe],n),t.i==2?Gl(t,Yh,e):e.push(Yh(t.h)),!0)}function r_(t,e,n){return t.i===0&&(Hn(e,n,qh(t.h)),!0)}function a_(t,e,n){return(t.i===0||t.i===2)&&(e=Ur(e,0|e[Fe],n),t.i==2?Gl(t,er,e):e.push(er(t.h)),!0)}function o_(t,e,n){return t.i===2&&(Hn(e,n,(t=Pp(t))===pa()?void 0:t),!0)}var t1=bn(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=jf(i);var s=jf(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,Hn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Li(e))!=null&&(vi(t,n,1),t=t.h,(n=cv||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Fl(t,e),Fl(t,n))},Aw),gn=bn(function(t,e,n){return t.i===5&&(Hn(e,n,Yh(t.h)),!0)},Kv,_u),Dw=sr(s_,function(t,e,n){if((e=ir(Li,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(vi(i,s,5),Fl(i.h,mp(r)))}},_u),Gp=sr(s_,function(t,e,n){if((e=ir(Li,e,!0))!=null&&e.length)for(vi(t,n,2),Do(t.h,4*e.length),n=0;n<e.length;n++)Fl(t.h,mp(e[n]))},_u),Uw=bn(function(t,e,n){return t.i===5&&(Hn(e,n,(t=Yh(t.h))===0?void 0:t),!0)},Kv,_u),El=bn(function(t,e,n){return r_(t,e,n)},zp,vu),rn=bn(function(t,e,n){return r_(t,e,n)},zp,vu),Ow=sr(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=Ur(e,0|e[Fe],n),t.i==2?Gl(t,qh,e):e.push(qh(t.h)),t=!0),t},function(t,e,n){if((e=ir(_p,e,!1))!=null)for(let i=0;i<e.length;i++)Hv(t,n,e[i])},vu),Dh=bn(function(t,e,n){return t.i!==0?e=!1:(Hn(e,n,(t=qh(t.h))===Iw?void 0:t),e=!0),e},zp,vu),Qh=bn(function(t,e,n){return t.i!==0?t=!1:(Hn(e,n,Ap(t.h,qE)),t=!0),t},function(t,e,n){if((e=KE(e))!=null&&e!=null)switch(vi(t,n,0),typeof e){case"number":_a(e,zv,t.h);break;case"bigint":n=kv(e,Zh,_w),Pr(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?xa(e,gw):null:xw||=new Zh(0,0),Pr(t.h,n.i,n.h)}},ww),Ct=bn(function(t,e,n){return t.i===0&&(Hn(e,n,er(t.h)),!0)},Jv,gu),n1=sr(a_,function(t,e,n){if((e=ir(ya,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(vi(i,s,0),Vl(i.h,r))}},gu),Oo=sr(a_,function(t,e,n){if((e=ir(ya,e,!0))!=null&&e.length){n=Lp(t,n);for(let i=0;i<e.length;i++)Vl(t.h,e[i]);Ip(t,n)}},gu),la=bn(function(t,e,n){return t.i===0&&(Hn(e,n,(t=er(t.h))===0?void 0:t),!0)},Jv,gu),Qe=bn(function(t,e,n){return t.i===0&&(Hn(e,n,Rp(t.h)),!0)},Qv,Gv),fa=bn(function(t,e,n){return t.i===0&&(Hn(e,n,(t=Rp(t.h))===!1?void 0:t),!0)},Qv,Gv),kn=sr(function(t,e,n){return t.i===2&&(t=Cp(t),Ur(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=ir(Qn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Wl(i,s,K1(r))}},Dp),qs=bn(function(t,e,n){return t.i===2&&(Hn(e,n,(t=Cp(t))===""?void 0:t),!0)},e_,Dp),Me=bn(function(t,e,n){return t.i===2&&(Hn(e,n,Cp(t)),!0)},e_,Dp),on=(function(t,e,n=Np){return new Uo(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=ha(void 0,i),Ur(e,0|e[Fe],n).push(i),Hl(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)t_(t,e[r],n,i,s);1&(t=0|e[Fe])||Cn(e,1|t)}}),Ft=yu(function(t,e,n,i,s,r){if(t.i!==2)return!1;var a=0|e[Fe];return Cv(e,a,r,n,Nr(a)),Hl(t,e=Tp(e,i,n),s),!0},t_),vo=bn(function(t,e,n){return t.i===2&&(Hn(e,n,Pp(t)),!0)},Hp,xu),l_=sr(function(t,e,n){return t.i===2&&(t=Pp(t),Ur(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=ir(vv,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Wl(i,s,mu(r,!0).buffer)}},xu),c_=bn(function(t,e,n){return t.i===0&&(Hn(e,n,Es(t.h)),!0)},n_,Up),Fw=sr(function(t,e,n){return(t.i===0||t.i===2)&&(e=Ur(e,0|e[Fe],n),t.i==2?Gl(t,Es,e):e.push(Es(t.h)),!0)},function(t,e,n){if((e=ir(dv,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(vi(i,s,0),Do(i.h,r))}},Up),Bw=bn(function(t,e,n){return t.i===0&&(Hn(e,n,(t=Es(t.h))===0?void 0:t),!0)},n_,Up),Oe=bn(function(t,e,n){return t.i===0&&(Hn(e,n,er(t.h)),!0)},i_,Op),Uh=bn(function(t,e,n){return t.i===0&&(Hn(e,n,(t=er(t.h))===0?void 0:t),!0)},i_,Op),kw=bn(function(t,e,n){return t.i!==0?t=!1:(Hn(e,n,(function(i){return Ap(i,(s,r)=>{var a=-(1&s);return uv(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=_p(e))!=null&&e!=null)switch(vi(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Pr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Pr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:xa(e,Sw,t.h)}},Tw),Kf=class{constructor(e,n){this.h=e,this.i=n,this.m=Gt,this.u=je,this.defaultValue=void 0}register(){ou(this)}};function ws(t,e){return new Kf(t,e)}function Or(t,e){return(n,i)=>{e:{let r={fa:!0};i&&Object.assign(r,i),n=Uv(n,void 0,void 0,r);try{let a=new t,o=a.B;kp(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Ov(n)}s=void 0}return s}}function Vp(t){return e=>Zv(e,t)}function wu(t){return function(){return Zv(this,t)}}var zw=[0,vo,l_,Qe,Me],Hw=[0,qs,[0,Uh,[0,Dh,la],Uh,-1,[0,Oe],Uh,-1],bn(o_,Hp,xu)],Uf,i1=class extends Ce{constructor(t){super(t)}},s1=[0,qs,bn(o_,function(t,e,n){if(e!=null){if(e instanceof Ce){let i=e.Na;return void(i?(e=i(e),e!=null&&Wl(t,n,mu(e,!0).buffer)):bo(Hf,3))}if(Array.isArray(e))return void bo(Hf,3)}Hp(t,e,n)},xu)],Gw=[0,1,[0,12,Ct,10,Qe],[0,7,[0,Ct,-1]]],r1=globalThis.trustedTypes,Vw=class{constructor(t){this.h=t}toString(){return this.h+""}};function a1(t){var e;return Uf===void 0&&(Uf=(function(){var n=null;if(!r1)return n;try{let i=s=>s;n=r1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Uf)?e.createScriptURL(t):t,new Vw(t)}function wl(t,...e){if(e.length===0)return a1(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return a1(n)}var h_=[0,Ct,Oe,Qe,-1,Oo,Oe,-1,Qe,-1],u_=[0,Oe,-1,Qe],d_=class extends Ce{constructor(t){super(t)}},f_=[0,Qe,Me,Qe,Oe,-1,sr(function(t,e,n){return(t.i===0||t.i===2)&&(e=Ur(e,0|e[Fe],n),t.i==2?Gl(t,fw,e):e.push(er(t.h)),!0)},function(t,e,n){if((e=ir(ya,e,!0))!=null&&e.length){n=Lp(t,n);for(let i=0;i<e.length;i++)Vl(t.h,e[i]);Ip(t,n)}},Op),Me,-1,[0,Qe,-1],Oe,Qe,-1,u_],Ww=class extends Ce{constructor(t){super(t)}},Xw=class extends Ce{constructor(t){super(t)}},p_=class extends Ce{constructor(t){super(t)}h(){return Sv(this,9)}},m_=[0,3,Qe,-1,2,[0,[2],Ct,Ft,[0,c_]],[0,Oe,Qe,Oe,Qe,Oe,4,[0,Qe,Me,-1,Qe,Ct,-1,Qe],Oe,Qe,-4,Oe,kn,Qe,kn,Qe,-1,Ct,Qe,-3,[0,Qe,Ct],[0,Me,Ct,-1],[0,Qe],[0,Qe,-1],[0,Qe,Ct,-1]],[0,[3,4],Me,-1,Ft,[0,Ct],Ft,[0,Oe,-2]],[0],Me,Qe],g_=[0,Me,-2],o1=class extends Ce{constructor(t){super(t)}},v_=[0],$w=class extends Ce{constructor(t){super(t)}},__=[0,Ct,Qe,1,Qe,-4],cs=class extends Ce{constructor(t){super(t,2)}},zn={};zn[336783863]=[0,Me,Qe,-1,Ct,[0,[1,2,3,4,5,6,7,8,9],Ft,v_,Ft,f_,Ft,g_,Ft,__,Ft,h_,Ft,[0,Me,-2],Ft,[0,Me,Oe],Ft,m_,Ft,u_],[0,Me],Qe,[0,[1,3],[2,4],Ft,[0,Oo],-1,Ft,[0,kn],-1,on,[0,Me,-1]],Me];var l1=[0,Dh,-1,fa,-3,Dh,Oo,qs,la,Dh,-1,fa,la,fa,-2,qs];function xn(t,e){pu(t,3,e)}function Ht(t,e){pu(t,4,e)}var Ii=class extends Ce{constructor(t){super(t,500)}C(t){return je(this,0,7,t)}},Il=[-1,{}],c1=[0,Me,1,Il],h1=[0,Me,kn,Il];function hs(t,e){Xh(t,1,Ii,e)}function Pn(t,e){pu(t,10,e)}function jt(t,e){pu(t,15,e)}var qi=class extends Ce{constructor(t){super(t,500)}C(t){return je(this,0,1001,t)}},x_=[-500,on,[-500,qs,-1,kn,-3,[-2,zn,Qe],on,s1,la,-1,c1,h1,on,[0,qs,fa],qs,l1,la,kn,987,kn],4,on,[-500,Me,-1,[-1,{}],998,Me],on,[-500,Me,kn,-1,[-2,{},Qe],997,kn,-1],la,on,[-500,Me,kn,Il,998,kn],kn,la,c1,h1,on,[0,qs,-1,Il],kn,-2,l1,qs,-1,fa,[0,fa,Bw],978,Il,on,s1];qi.prototype.h=wu(x_);var qw=Or(qi,x_),Yw=class extends Ce{constructor(t){super(t)}},y_=class extends Ce{constructor(t){super(t)}h(){return ba(this,Yw,1)}},M_=[0,on,[0,Ct,gn,Me,-1]],Tu=Or(y_,M_),jw=class extends Ce{constructor(t){super(t)}},Zw=class extends Ce{constructor(t){super(t)}},Of=class extends Ce{constructor(t){super(t)}m(){return Gt(this,jw,2)}h(){return ba(this,Zw,5)}},b_=Or(class extends Ce{constructor(t){super(t)}},[0,kn,Oo,Gp,[0,Oe,[0,Ct,-3],[0,gn,-3],[0,Ct,-1,[0,on,[0,Ct,-2]]],on,[0,gn,-1,Me,gn]],Me,-1,rn,on,[0,Ct,gn],kn,rn]),Kw=class extends Ce{constructor(t){super(t)}},_o=Or(class extends Ce{constructor(t){super(t)}},[0,on,[0,gn,-4]]),Jw=class extends Ce{constructor(t){super(t)}},Xl=Or(class extends Ce{constructor(t){super(t)}},[0,on,[0,gn,-4]]),Qw=class extends Ce{constructor(t){super(t)}},eT=[0,Ct,-1,Gp,Oe],S_=class extends Ce{constructor(t){super(t)}};S_.prototype.h=wu([0,gn,-4,rn]);var tT=class extends Ce{constructor(t){super(t)}},nT=Or(class extends Ce{constructor(t){super(t)}},[0,on,[0,1,Ct,Me,M_],rn]),iT=class extends Ce{constructor(t){super(t)}},sT=class extends Ce{constructor(t){super(t)}h(){var t=un(this,1,void 0,Tv);return t??pa()}},rT=class extends Ce{constructor(t){super(t)}},Oh=[1,2],aT=Or(class extends Ce{constructor(t){super(t)}},[0,on,[0,Oh,Ft,[0,Gp],Ft,[0,vo],Ct,Me],rn]),Wp=class extends Ce{constructor(t){super(t)}},E_=[0,Me,Ct,gn,kn,-1],u1=class extends Ce{constructor(t){super(t)}},oT=[0,Qe,-1],eu=class extends Ce{constructor(t){super(t)}h(){return Ev(this,2,Ks)}m(){return Yf(this,p_,6,Ks)}},Ks=[1,2,3,4,5,6],tu=class extends Ce{constructor(t){super(t)}h(){return un(this,1,void 0,Tv)!=null}m(){return Qn(un(this,2))!=null}},yn=class extends Ce{constructor(t){super(t)}},w_=[0,vo,Me,[0,Ct,rn,-1],[0,Qh,rn]],Mn=[0,w_,Qe,[0,Ks,Ft,__,Ft,f_,Ft,h_,Ft,v_,Ft,g_,Ft,m_],Oe],lT=Vp(Mn),Au=class extends Ce{constructor(t){super(t)}},Xp=[0,Mn,gn,-1,Ct],cT=ws(502141897,Au);zn[502141897]=Xp;var hT=Or(class extends Ce{constructor(t){super(t)}},[0,[0,Oe,-1,Dw,Fw],eT]),T_=class extends Ce{constructor(t){super(t)}},A_=class extends Ce{constructor(t){super(t)}},Jf=[0,Mn,gn,[0,Mn],Qe],uT=ws(508968150,A_);zn[508968150]=[0,Mn,Xp,Jf,gn,[0,[0,w_]]],zn[508968149]=Jf;var mo=class extends Ce{constructor(t){super(t)}m(){return Gt(this,Wp,2)}h(){mt(this,2)}},R_=[0,Mn,E_];zn[478825465]=R_;var dT=class extends Ce{constructor(t){super(t)}},C_=class extends Ce{constructor(t){super(t)}},$p=class extends Ce{constructor(t){super(t)}},qp=class extends Ce{constructor(t){super(t)}},P_=class extends Ce{constructor(t){super(t)}},d1=[0,Mn,[0,Mn],R_,-1],L_=[0,Mn,gn,Ct],Yp=[0,Mn,gn],I_=[0,Mn,L_,Yp,gn],fT=ws(479097054,P_);zn[479097054]=[0,Mn,I_,d1],zn[463370452]=d1,zn[464864288]=L_;var pT=ws(462713202,qp);zn[462713202]=I_,zn[474472470]=Yp;var mT=class extends Ce{constructor(t){super(t)}},N_=class extends Ce{constructor(t){super(t)}},D_=class extends Ce{constructor(t){super(t)}},U_=class extends Ce{constructor(t){super(t)}},jp=[0,Mn,gn,-1,Ct],Qf=[0,Mn,gn,Qe];U_.prototype.h=wu([0,Mn,Yp,[0,Mn],Xp,Jf,jp,Qf]);var O_=class extends Ce{constructor(t){super(t)}},gT=ws(456383383,O_);zn[456383383]=[0,Mn,E_];var F_=class extends Ce{constructor(t){super(t)}},vT=ws(476348187,F_);zn[476348187]=[0,Mn,oT];var _T=class extends Ce{constructor(t){super(t)}},f1=class extends Ce{constructor(t){super(t)}},B_=[0,Oe,-1],xT=ws(458105876,class extends Ce{constructor(t){super(t)}h(){var t=this.B,e=0|t[Fe],n=mi(this,e);return t=(function(i,s,r,a){var o=f1;!a&&No(i)&&(r=0|(s=i.B)[Fe]);var l=bs(s,2);if(i=!1,l==null){if(a)return Xg();l=[]}else if(l.constructor===Qs){if(!(2&l.M)||a)return l;l=l.ba()}else Array.isArray(l)?i=!!(2&l[Fe]):l=[];if(a){if(!l.length)return Xg();i||(i=!0,Po(l))}else i&&(i=!1,Ul(l),l=Av(l));return!i&&32&r&&kl(l,32),r=Rn(s,r,2,a=new Qs(l,o,JE,void 0)),i||Dr(s,r),a})(this,t,e,n),!n&&f1&&(t.ya=!0),t}});zn[458105876]=[0,B_,Nw,[!0,rn,[0,Me,-1,kn]],[0,Oo,Qe,Oe],Qe];var k_=class extends Ce{constructor(t){super(t)}},yT=ws(458105758,k_);zn[458105758]=[0,Mn,Me,B_];var MT=class extends Ce{constructor(t){super(t)}},bT=class extends Ce{constructor(t){super(t)}},ST=class extends Ce{constructor(t){super(t)}},ET=Vp([0,on,[0,Uh,on,[0,Uw,-1],fa]]),z_=class extends Ce{constructor(t){super(t)}},wT=ws(443442058,z_);zn[443442058]=[0,Mn,Me,Ct,gn,kn,-1,Qe,gn],zn[514774813]=jp;var H_=class extends Ce{constructor(t){super(t)}},TT=ws(516587230,H_);function ep(t,e){return e=e?Mv(e):new Wp,t.displayNamesLocale!==void 0?mt(e,1,js(t.displayNamesLocale)):t.displayNamesLocale===void 0&&mt(e,1),t.maxResults!==void 0?Ss(e,2,t.maxResults):"maxResults"in t&&mt(e,2),t.scoreThreshold!==void 0?$e(e,3,t.scoreThreshold):"scoreThreshold"in t&&mt(e,3),t.categoryAllowlist!==void 0?$h(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&mt(e,4),t.categoryDenylist!==void 0?$h(e,5,t.categoryDenylist):"categoryDenylist"in t&&mt(e,5),e}function G_(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Zp(t,e=-1,n=""){return{categories:t.map(i=>({index:Vi(i,1)??0??-1,score:pi(i,2)??0,categoryName:Qn(un(i,3))??""??"",displayName:Qn(un(i,4))??""??""})),headIndex:e,headName:n}}function AT(t){var e={classifications:ba(t,tT,1).map(n=>Zp(Gt(n,y_,4)?.h()??[],Vi(n,2)??0,Qn(un(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Gf(n)?n=Number(n):(n=ca(64,n),n=Gf(n)?Number(n):String(n)),n):Lo(n)?typeof n=="number"?vp(n):Gh(n):void 0})(un(t,2,void 0,Vh))!=null&&(e.timestampMs=G_(un(t,2,void 0,Vh)??bv)),e}function V_(t){var e=oa(t,3,Li),n=oa(t,2,ya),i=oa(t,1,Qn),s=oa(t,9,Qn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Gt(t,Of,4)?.m())&&(r.boundingBox={originX:Vi(e,1,Ar)??0,originY:Vi(e,2,Ar)??0,width:Vi(e,3,Ar)??0,height:Vi(e,4,Ar)??0,angle:0}),Gt(t,Of,4)?.h().length)for(let a of Gt(t,Of,4).h())r.keypoints.push({x:un(a,1,Ar,Li)??0,y:un(a,2,Ar,Li)??0,score:un(a,4,Ar,Li)??0,label:Qn(un(a,3,Ar))??""});return r}function $l(t){var e=[];for(let n of ba(t,Jw,1))t={x:pi(n,1)??0,y:pi(n,2)??0,z:pi(n,3)??0,visibility:pi(n,4)??0},un(n,5,void 0,Li)!=null&&(t.presence=pi(n,5)??0),e.push(t);return e}function xo(t){var e=[];for(let n of ba(t,Kw,1))t={x:pi(n,1)??0,y:pi(n,2)??0,z:pi(n,3)??0,visibility:pi(n,4)??0},un(n,5,void 0,Li)!=null&&(t.presence=pi(n,5)??0),e.push(t);return e}function p1(t){return Array.from(t,e=>e>127?e-256:e)}function m1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function Tl(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}zn[516587230]=[0,Mn,jp,Qf,gn],zn[518928384]=Qf;var Al=class{};function g1(t){return mt(new tp,1,Js(t))}Al.forVisionTasks=function(t,e=!1){return Tl("vision",t??wl``,e)},Al.forTextTasks=function(t,e=!1){return Tl("text",t??wl``,e)},Al.forRetrievalTasks=function(t,e=!1){return Tl("retrieval",t??wl``,e)},Al.forDecisionTasks=function(t,e=!1){return Tl("decision",t??wl``,e)},Al.forAudioTasks=function(t,e=!1){return Tl("audio",t??wl``,e)};var tp=class extends Ce{constructor(t){super(t)}},RT=class extends Ce{constructor(t){super(t)}},v1=[0,Oe,2,Qh,-2,rn,on,[0,Oe,rn]],CT=class extends Ce{constructor(t){super(t)}},PT=class extends Ce{constructor(t){super(t)}};function np(t,e){return mt(t,1,Js(e))}function ip(t,e){return mt(t,2,Js(e))}var sp=class extends Ce{constructor(t){super(t)}},nu=[3,4,5,6,7],LT=class extends Ce{constructor(t){super(t)}},W_=class extends Ce{constructor(t){super(t)}};W_.prototype.h=wu([0,[0,Oe,Me,-3,Oe],[0,nu,Oe,-1,Ft,[0,Oe,Me,Qh],Ft,v1,Ft,[0,1,v1],Ft,[0,Oe],Ft,[0,Oe,Me,Qh]]]);var IT=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.ea>0?setTimeout(()=>{s.abort()},t.ea):void 0;try{let a=await fetch(t.url,{method:t.Fa,headers:{...t.Ea},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ea&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},NT=class extends Ce{constructor(t){super(t,37)}},_1=[-4,{},Gw,Oe,Hw],x1=[0,Me,Oe,1,Me,-1,Oe,1,Oe,1,rn],y1=[0,Oe,Me,-2],M1=[0,Me,Oe],b1=[0,Me,Oe],S1=[0,Qe,-3],E1=[0,Oe,Me,-1,rn,Ct,-1,Me,-5,on,[0,Me,-4],-1,Qe,[0,Qe,-3],Oe],DT=class extends Ce{constructor(t){super(t,19)}},UT=Vp([-19,{},[0,Oe,1,[0,Me,-6,rn,Ct,Me,-1,rn],1,[0,Me,1,Me,-5],Me,-1,[0,Oe,Me,-8],[0,Me,-3],[0,Me,Oe,Me,-2],[0,Me,-1,Oe,Me,-1,Oe,Me,-1,[0,on,[0,Me,-1],Qe,Me,-5],[0,Oe,Qe,Ct,-2]],rn,[0,Me,-3,rn,Ct,Me,-1],[0,Oe,Me,-1],[0,Me,-9],[0,Me,-6,Oe,Me,1,Me,Qe,Oe,-1,Qe,Me,-2,Oe,Me,Oe,Me,Ct,-1],1,[0,Oe],1,[0,Me,-4],1,x1,[0,[1,2,3,4,5,6],Ft,x1,Ft,M1,Ft,b1,Ft,[0,Oe],Ft,E1,Ft,y1],M1,b1,E1,[0,[0,Oe,Me,-1,rn,Ct,-1,Me,-4,on,[0,Me,-4],-1,1,S1],[0,Oe,Me,-1,rn,Ct,-1,Me,-4,S1]],y1,[0,Me,[0,Ct,-3,Oe],Oe,-2,[0,Ct,-1],Qe],4,[0,Me,Oe,Me,-1,rn,Oe,Me,-1,Oe,Ct,-1]],Oe,on,[-37,{},El,Me,on,[0,Me,-1],vo,1,vo,[0,kn,-1,n1,Ow,-1],Me,[0,Ct,Me,-1],Qe,Ct,rn,Me,-1,kw,zw,El,vo,Oe,n1,rn,-1,[0,Oe,-1],Me,Qe,Me,Oo,Me,-1,t1,1,t1,_1,Qe,[0,Oe,[0,gn,Ct,-2],[0,gn]],[0,Oe,rn]],El,l_,Me,-1,El,Oe,-1,[0,Qe,-1,Oe,Qe],[0,rn,-1,Me],[0,El,Qe,rn],rn,1,c_,1,_1]),OT=class{constructor(t){this.i=[],this.u=new IT,this.m=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new DT;return qf(s=mt(s,2,Js(1786)),3,i)})(n),n=UT(n),this.u.send({url:"https://odml.pa.googleapis.com/v1/log",Fa:"POST",ea:1e4,body:n,Ia:2,Ea:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.m},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},iu=class{constructor(){this.X=this.T=this.V=this.R=this.U=this.S=this.P=0}};function rp(t,e){var n=new W_;n=je(n,0,1,t.A),n=je(n,0,2,e),e=mt(e=new NT,6,lu(n=n.h(),!1)),(t=t.l).error||t.i.push(e)}function w1(t,e){var n={P:e.P-t.m.P,S:e.S-t.m.S,U:e.U-t.m.U,R:e.R-t.m.R,V:e.V-t.m.V,T:e.T,X:e.X},i=ip(np(new sp,t.D),1);n=X_(t,n),rp(t,i=Zs(i,4,nu,n)),t.m=e}function X_(t,e){var n=new RT;return t=Ih(t=Nf(t=mt(n,1,Js(t.F)),7,e.R),5,e.T),t=Ih(t,6,e.X),e.U>0&&Ih(t,4,e.V/e.U),e.P!==0&&(n=Nf(n=g1(3),2,e.P),Xh(t,8,tp,n)),e.S!==0&&(e=Nf(n=g1(4),2,e.S),Xh(t,8,tp,e)),t}var FT=class{constructor(t,e,n){this.o=performance.now(),this.u=performance.now(),this.i=new Map,this.v=0,this.h=new iu,this.m=new iu,this.l=new OT(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new LT,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=mt(t,1,Js(e)),t=mt(t,2,js("")),t=mt(t,3,js("")),t=mt(t,4,js("1.4.0")),t=mt(t,5,js("")),this.A=mt(t,6,Js((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}pa(){var t=new PT;t=Ih(t=mt(t,1,Js(this.F)),3,performance.now()-this.o),rp(this,t=Zs(ip(np(new sp,this.D),0),3,nu,t)),this.u=performance.now()}qa(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.U,this.h.V+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.u+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.R++,this.i.delete(t));e={...this.h,X:performance.now()-this.u},this.h.T=0,this.u=performance.now(),w1(this,e)}}oa(){var t={...this.h,R:this.h.R+this.i.size,T:this.v,X:performance.now()-this.o};w1(this,t);var e=new CT;e=je(e,0,2,t=X_(this,t)),rp(this,e=Zs(t=ip(np(new sp,this.D),2),5,nu,e))}close(){var t=this.l;typeof t.close=="function"?t.close():t.flush()}};function $_(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function Nl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function q_(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Ff(t){var e=await fetch(t);if(!e.ok)throw Error(`Failed to fetch Wasm binary: ${t} (${e.status})`);return new Uint8Array(await e.arrayBuffer())}async function BT(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=Nl(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){Nl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(q_(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=Nl(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function kT(t,e,n){e=e.toLowerCase();var i=$_();if(!i)return Ff(t);var s=await(async function(r,a){try{var o=await r.getFileHandle({algorithm:"SHA-256",value:a})}catch(l){if((r=Nl(l))==="NotFoundError")return{status:"miss"};if(r==="TypeError"||r==="SyntaxError")throw l;return r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(l){return(r=Nl(l))==="NotFoundError"?{status:"miss"}:(r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"})}})(i,e);return s.status==="unavailable"?Ff(t):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(s=await Ff(t),await BT(i,t,e,n,s),s)}function Kp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function T1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Jp(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Xe(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function Y_(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Jp(e);return!t.m||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function A1(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function _s(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Rr(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var j_=class{constructor(t,e){this.m=!0,this.j=t,this.h=null,this.i=0,this.u=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:Kp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Xe(this,i||"input_audio",r=>{Xe(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.m=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}da(t){_s(this,"__graph_config__",e=>{t(e)}),Xe(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),Xe(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){Xe(this,e,i=>{var[s,r]=Y_(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Xe(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Xe(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Xe(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Xe(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Xe(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Xe(this,e,i=>{Xe(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Xe(this,e,i=>{A1(this,Object.keys(t),s=>{A1(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Xe(this,n,s=>{Xe(this,e,r=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){Xe(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Xe(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Xe(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Xe(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Xe(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Xe(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Xe(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Xe(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Xe(this,e,n=>{Xe(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Xe(this,n,i=>{Xe(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Xe(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Xe(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){_s(this,t,e),Xe(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Rr(this,t,e),Xe(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){_s(this,t,e),Xe(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Rr(this,t,e),Xe(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),_s(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Xe(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}},zT=async(t,e,n,i,s)=>{if(e&&await T1(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await T1(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let p=s,g=typeof p.locateFile=="function"?_=>p.locateFile(_):void 0;(r=await(async function(_){var v=_.scope===!1?void 0:_.scope;if(v!==void 0&&$_()){if(_.wasmHash){var m=(function(I,D){var L=I?.split(/[?#]/)[0],W=L?.slice(L.lastIndexOf("/")+1),b=W&&/\.m?js$/.test(W)?W.replace(/\.m?js$/,".wasm"):"module.wasm";return D?D(b):I&&L!==void 0?(I=I.slice(L.length),W&&/\.m?js$/.test(W)?`${L.replace(/\.m?js$/,".wasm")}${I}`:`${L.slice(0,L.lastIndexOf("/")+1)}${b}${I}`):b})(_.Ha,_.locateFile);_=await kT(m,_.wasmHash,v);var y,x=await WebAssembly.compile(q_(_)),T=!1;return(_=new Promise((I,D)=>{y=D})).catch(()=>{}),{instantiateWasm:(I,D)=>{var L=x;return T||!L||(async()=>{try{let W=await WebAssembly.instantiate(L,I);T||D(W,L)}catch(W){T||y?.(W)}finally{x=y=void 0}})(),{}},za:_,cancel(){T=!0,x=y=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,Ha:e?.toString(),locateFile:g}))&&(s={...p,...g?{locateFile:g}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let d=u(l??s);var c=r?await Promise.race([d,r.za]):await d}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function Z_(t){return class extends t{get ia(){return this.j}Aa(){if(typeof this.ia._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ia._mediapipeLoggerGetEncodedApiKey();return this.ia._decodeBase64(e)}}}}function K_(t){return class extends t{Da(){this.j._registerModelResourcesGraphService()}}}var HT=Z_(K_(j_)),GT=class extends HT{};async function VT(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.Aa();s.m=new FT(s.D(),r,a)})(t=await zT(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Fh(t,e,n,i){return VT(t,e,n,i)}function Bf(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),ap(t,`/${n}`)}function ap(t,e){var n=Gt(t.baseOptions,tu,1)||new tu;typeof e=="string"?(mt(n,2,js(e)),mt(n,1)):e instanceof Uint8Array&&(mt(n,1,lu(e,!1)),mt(n,2)),je(t.baseOptions,0,1,n)}function R1(t){try{let e=t.J.length;if(e===1)throw Error(t.J[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.J.map(n=>n.message).join(", "))}finally{t.J=[]}}function Ge(t,e){t.I=Math.max(t.I,e)}function Qp(t,e){t.F=new Ii,Wi(t.F,2,"PassThroughCalculator"),xn(t.F,"free_memory"),Ht(t.F,"free_memory_unused_out"),Pn(e,"free_memory"),hs(e,t.F)}function su(t,e){xn(t.F,e),Ht(t.F,e+"_unused_out")}function em(t){t.h.addBoolToStream(!0,"free_memory",t.I)}var ru=class{constructor(t){this.h=t,this.J=[],this.I=0,this.h.setAutoRenderToScreen(!1)}u(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Gt(this.baseOptions,tu,1)?.h()||Gt(this.baseOptions,tu,1)?.m()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Gt(a.baseOptions,eu,3);if(!c){var h=c=new eu,u=new o1;Zs(h,4,Ks,u)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new d_,Zs(o,2,Ks,h)):(o=c,h=new o1,Zs(o,4,Ks,h))),l&&(l=c.m(),o=c.h()||l?.h()===!0,l=new p_,o?je(l,0,9,o=new Xw):je(l,0,8,o=new Ww),Zs(c,6,Ks,l)),je(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{Bf(this,new Uint8Array(a),r),this.v(),this.L()});if(s.modelAssetBuffer instanceof Uint8Array)n?Bf(this,s.modelAssetBuffer,r):ap(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?Bf(this,a,r):ap(this,a),this.v(),this.L()})}return this.v(),this.L(),Promise.resolve()}L(){}da(){var t;if(this.h.da(e=>{t=qw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.J.push(Error(i))}),this.h.Da(),this.h.setGraph(t,e),this.m?.pa(),this.F=void 0,this.I=0,R1(this)}finishProcessing(t){this.h.finishProcessing(),R1(this),this.m&&t!==void 0&&this.m.qa(t)}close(){this.F=void 0,this.m?.oa(),this.m?.close(),this.h.closeGraph()}};function gi(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}ru.prototype.close=ru.prototype.close;var op=class{constructor(e,n,i,s){this.h=e,this.i=n,this.u=i,this.m=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.u),this.h.deleteBuffer(this.m)}};function C1(t,e,n){var i=t.h;if(n=gi(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function P1(t,e){var n=t.h,i=gi(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=gi(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=gi(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new op(n,i,s,r)}function tm(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function ql(t,e,n,i){return tm(t,e),t.i||(t.u(),t.I()),n?(t.l||(t.l=P1(t,!0)),n=t.l):(t.F||(t.F=P1(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.m(),t=i(),n.h.bindVertexArray(null),t}function Lr(t,e,n){return tm(t,e),t=gi(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Ru(t,e,n){tm(t,e),t.D||(t.D=gi(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function nm(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Ea=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}u(){var t=this.h;if(this.i=gi(t.createProgram(),"Failed to create WebGL program"),this.aa=C1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=C1(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.J=t.getAttribLocation(this.i,"aTex")}I(){}m(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.aa),t.deleteShader(this.W)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.l&&this.l.close()}},WT=class extends Ea{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.o=Lr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Lr(this,t,t.NEAREST)}u(){super.u();var t=this.h;this.H=gi(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.O=gi(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.L=gi(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.H,1),t.uniform1i(this.O,2)}close(){this.o&&this.h.deleteTexture(this.o),this.v&&this.h.deleteTexture(this.v),super.close()}},XT=class extends Ea{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Lr(this,t),t.activeTexture(t.TEXTURE2),this.o=Lr(this,t)}u(){super.u();var t=this.h;this.L=gi(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.H=gi(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=gi(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.L,1),t.uniform1i(this.H,2)}close(){this.v&&this.h.deleteTexture(this.v),this.o&&this.h.deleteTexture(this.o),super.close()}};function Ys(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function lp(t){var e=Ys(t,1);if(!e){if(e=Ys(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Ao(t);var n=im(t);if(Ru(n,i,J_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function J_(t){var e=Ys(t,2);if(!e){let n=Ao(t);e=e2(t);let i=lp(t),s=Q_(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),cp(t)}return e}function Ao(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.m||(t.m=gi(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.m}function Q_(t){if(t=Ao(t),!Ph)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Ph=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ph=t.R16F}return Ph}function im(t){return t.u||(t.u=new Ea),t.u}function e2(t){var e=Ao(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ys(t,2);return n||(n=Lr(im(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.l=!0),e.bindTexture(e.TEXTURE_2D,n),n}function cp(t){t.m.bindTexture(t.m.TEXTURE_2D,null)}var Ph,An=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.l=n,this.canvas=i,this.u=s,this.width=r,this.height=a,this.l&&--L1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!Ys(this,0)}I(){return!!Ys(this,1)}D(){return!!Ys(this,2)}A(){return(e=Ys(t=this,0))||(e=lp(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}o(){return lp(this)}i(){return J_(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Ao(this),s=im(this);i.activeTexture(i.TEXTURE1),n=Lr(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Q_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Ru(s,i,n),ql(s,i,!1,()=>{e2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),cp(this)}),nm(s),cp(this)}}t.push(n)}return new An(t,this.v,this.D(),this.canvas,this.u,this.width,this.height)}close(){this.l&&Ao(this).deleteTexture(Ys(this,2)),L1=-1}};An.prototype.close=An.prototype.close,An.prototype.clone=An.prototype.F,An.prototype.getAsWebGLTexture=An.prototype.i,An.prototype.getAsFloat32Array=An.prototype.o,An.prototype.getAsUint8Array=An.prototype.A,An.prototype.hasWebGLTexture=An.prototype.D,An.prototype.hasFloat32Array=An.prototype.I,An.prototype.hasUint8Array=An.prototype.J;var L1=250,$T={color:"white",lineWidth:4,radius:6};function kf(t){return{...$T,fillColor:(t=t||{}).color,...t}}function $s(t,e){return t instanceof Function?t(e):t}function I1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Rl(t){if(!t.m)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.m}function Bl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function N1(t,e,n){if(e.D())n(e.i());else{let i=e.I()?e.o():e.A();t.u=t.u??new Ea;let s=Bl(t);n((t=new An([i],e.v,!1,s.canvas,t.u,e.width,e.height)).i()),t.close()}}function D1(t,e,n,i){var s=(function(o){return o.h||(o.h=new WT),o.h})(t),r=Bl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;ql(s,r,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.o),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.K&&(function(p,g){if(p!==g)return!1;p=p.entries(),g=g.entries();for(let[_,v]of p){p=_;let m=v,y=g.next();if(y.done)return!1;let[x,T]=y.value;if(p!==x||m[0]!==T[0]||m[1]!==T[1]||m[2]!==T[2]||m[3]!==T[3])return!1}return!!g.next().done})(l.K,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.K=u;let p=Array(1024).fill(0);u.forEach((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);p[4*_]=g[0],p[4*_+1]=g[1],p[4*_+2]=g[2],p[4*_+3]=g[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(p))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function U1(t,e,n,i){var s=Bl(t),r=(function(l){return l.i||(l.i=new XT),l.i})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ql(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.o),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var xi=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.m=t,this.v=e):this.v=t}A(t,e){if(t){var n=Rl(this);e=kf(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=$s(e.fillColor,{index:s,from:r}),n.strokeStyle=$s(e.color,{index:s,from:r}),n.lineWidth=$s(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,$s(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}o(t,e,n){if(t&&e){var i=Rl(this);n=kf(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=$s(n.color,{index:r,from:e,to:o}),i.lineWidth=$s(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=Rl(this);e=kf(e),n.save(),n.beginPath(),n.lineWidth=$s(e.lineWidth,{}),n.strokeStyle=$s(e.color,{}),n.fillStyle=$s(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}l(t,e,n=[0,0,0,255]){this.m?(function(i,s,r,a){var o=Bl(i);N1(i,s,l=>{D1(i,l,r,a),(l=Rl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):D1(this,t.i(),n,e)}F(t,e,n){this.m?(function(i,s,r,a){var o=Bl(i);N1(i,s,l=>{U1(i,l,r,a),(l=Rl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):U1(this,t.i(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.u?.close(),this.u=void 0}};function xs(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function t2(t){var e=xs(t,0);if(!e){e=Ro(t);let n=Cu(t),i=new Uint8Array(t.width*t.height*4);Ru(n,e,Bh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),nm(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Bh(t){var e=xs(t,2);if(!e){let n=Ro(t);e=kh(t);let i=xs(t,1)||t2(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Pl(t)}return e}function Ro(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=gi(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Cu(t){return t.m||(t.m=new Ea),t.m}function kh(t){var e=Ro(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=xs(t,2);return n||(n=Lr(Cu(t),e),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Pl(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function O1(t){var e=Ro(t);return ql(Cu(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}xi.prototype.close=xi.prototype.close,xi.prototype.drawConfidenceMask=xi.prototype.F,xi.prototype.drawCategoryMask=xi.prototype.l,xi.prototype.drawBoundingBox=xi.prototype.D,xi.prototype.drawConnectors=xi.prototype.o,xi.prototype.drawLandmarks=xi.prototype.A,xi.lerp=function(t,e,n,i,s){return I1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},xi.clamp=I1;var Kn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.u=n,this.canvas=i,this.m=s,this.width=r,this.height=a,(this.v||this.u)&&--F1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!xs(this,0)}l(){return!!xs(this,1)}D(){return!!xs(this,2)}I(){return t2(this)}A(){var t=xs(this,1);return t||(Bh(this),kh(this),t=O1(this),Pl(this),this.h.push(t),this.v=!0),t}o(){return Bh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Ro(this),s=Cu(this);i.activeTexture(i.TEXTURE1),n=Lr(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Ru(s,i,n),ql(s,i,!1,()=>{kh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Pl(this)}),nm(s),Pl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Bh(this),kh(this),n=O1(this),Pl(this)}t.push(n)}return new Kn(t,this.l(),this.D(),this.canvas,this.m,this.width,this.height)}close(){this.v&&xs(this,1).close(),this.u&&Ro(this).deleteTexture(xs(this,2)),F1=-1}};Kn.prototype.close=Kn.prototype.close,Kn.prototype.clone=Kn.prototype.F,Kn.prototype.getAsWebGLTexture=Kn.prototype.o,Kn.prototype.getAsImageBitmap=Kn.prototype.A,Kn.prototype.getAsImageData=Kn.prototype.I,Kn.prototype.hasWebGLTexture=Kn.prototype.D,Kn.prototype.hasImageBitmap=Kn.prototype.l,Kn.prototype.hasImageData=Kn.prototype.J;var F1=250;function us(...t){return t.map(([e,n])=>({start:e,end:n}))}var B1,qT=K_((B1=Z_(j_),class extends B1{get ha(){return this.j}wa(t,e,n){Xe(this,e,i=>{var[s,r]=Y_(this,t,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)})}ka(t,e){_s(this,t,e),Xe(this,t,n=>{this.ha._attachImageListener(n)})}la(t,e){Rr(this,t,e),Xe(this,t,n=>{this.ha._attachImageVectorListener(n)})}})),Ts=class extends qT{};async function $t(t,e,n){return Fh(t,n.canvas??(Kp()?void 0:document.createElement("canvas")),e,n)}function n2(t,e,n,i){if(t.m&&i!==void 0){var s=Gt(t.baseOptions,eu,3);s?.h()||s?.m()?.h()?(++(s=t.m).h.S,s.i.set(i,performance.now())):(++(s=t.m).h.P,s.i.set(i,performance.now()))}if(t.ja){if(s=new S_,n?.regionOfInterest){if(!t.va)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");$e(s,1,(r.left+r.right)/2),$e(s,2,(r.top+r.bottom)/2),$e(s,4,r.right-r.left),$e(s,3,r.bottom-r.top)}else $e(s,1,.5),$e(s,2,.5),$e(s,4,1),$e(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if($e(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Jp(e);n=pi(s,4)*r/a,$e(s,4,pi(s,3)*a/r),$e(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ja,i)}t.h.wa(e,t.ua,i??performance.now()),t.finishProcessing(i)}function As(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");n2(t,e,n,t.I+1)}function Rs(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");n2(t,e,n,i)}function au(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new An([s],n,!1,t.h.j.canvas,t.aa,r,e),i?t.F():t}var Xi=class extends ru{constructor(t,e,n,i){super(t),this.h=t,this.ua=e,this.ja=n,this.va=i,this.aa=new Ea,this.K=!1}u(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.K=!!t.runningMode&&t.runningMode!=="IMAGE",mt(this.baseOptions,2,Hh(this.K))),t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.u(t,e,n,i)}close(){this.aa.close(),super.close()}};Xi.prototype.close=Xi.prototype.close;var zi=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect_in",!1),this.l={detections:[]},je(t=this.i=new Au,0,1,e=new yn),$e(this.i,2,.5),$e(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&$e(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&$e(this.i,3,t.minSuppressionThreshold??.3),this.u(t)}o(t,e){return this.l={detections:[]},As(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Rs(this,t,n,e),this.l}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect_in"),jt(t,"detections");var e=new cs;nr(e,cT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect_in"),Ht(n,"DETECTIONS:detections"),n.C(e),hs(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=b_(r),this.l.detections.push(V_(i));Ge(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};zi.prototype.detectForVideo=zi.prototype.A,zi.prototype.detect=zi.prototype.o,zi.prototype.setOptions=zi.prototype.C,zi.createFromModelPath=async function(t,e){return $t(zi,t,{baseOptions:{modelAssetPath:e}})},zi.createFromModelBuffer=function(t,e){return $t(zi,t,{baseOptions:{modelAssetBuffer:e}})},zi.createFromOptions=function(t,e){return $t(zi,t,e)};var sm=us([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),rm=us([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),am=us([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),i2=us([474,475],[475,476],[476,477],[477,474]),om=us([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),lm=us([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),s2=us([469,470],[470,471],[471,472],[472,469]),cm=us([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),r2=[...sm,...rm,...am,...om,...lm,...cm],a2=us([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function k1(t){t.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var kt=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!1),this.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,je(t=this.i=new A_,0,1,e=new yn),this.A=new T_,je(this.i,0,3,this.A),this.o=new Au,je(this.i,0,2,this.o),Ss(this.o,4,1),$e(this.o,2,.5),$e(this.A,2,.5),$e(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numFaces"in t&&Ss(this.o,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&$e(this.o,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&$e(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&$e(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.u(t)}G(t,e){return k1(this),As(this,t,e),this.l}H(t,e,n){return k1(this),Rs(this,t,n,e),this.l}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect"),jt(t,"face_landmarks");var e=new cs;nr(e,uT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),hs(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Xl(r),this.l.faceLandmarks.push($l(i));Ge(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ge(this,i)}),this.outputFaceBlendshapes&&(jt(t,"blendshapes"),Ht(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Tu(r),this.l.faceBlendshapes.push(Zp(i.h()??[]));Ge(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ge(this,i)})),this.outputFacialTransformationMatrixes&&(jt(t,"face_geometry"),Ht(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Gt(i=hT(r),Qw,2))&&this.l.facialTransformationMatrixes.push({rows:Vi(i,1)??0??0,columns:Vi(i,2)??0??0,data:oa(i,3,Li).slice()??[]});Ge(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ge(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};kt.prototype.detectForVideo=kt.prototype.H,kt.prototype.detect=kt.prototype.G,kt.prototype.setOptions=kt.prototype.C,kt.createFromModelPath=function(t,e){return $t(kt,t,{baseOptions:{modelAssetPath:e}})},kt.createFromModelBuffer=function(t,e){return $t(kt,t,{baseOptions:{modelAssetBuffer:e}})},kt.createFromOptions=function(t,e){return $t(kt,t,e)},kt.FACE_LANDMARKS_LIPS=sm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",kt.FACE_LANDMARKS_LIPS),kt.FACE_LANDMARKS_LEFT_EYE=rm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",kt.FACE_LANDMARKS_LEFT_EYE),kt.FACE_LANDMARKS_LEFT_EYEBROW=am,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",kt.FACE_LANDMARKS_LEFT_EYEBROW),kt.FACE_LANDMARKS_LEFT_IRIS=i2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",kt.FACE_LANDMARKS_LEFT_IRIS),kt.FACE_LANDMARKS_RIGHT_EYE=om,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",kt.FACE_LANDMARKS_RIGHT_EYE),kt.FACE_LANDMARKS_RIGHT_EYEBROW=lm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",kt.FACE_LANDMARKS_RIGHT_EYEBROW),kt.FACE_LANDMARKS_RIGHT_IRIS=s2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",kt.FACE_LANDMARKS_RIGHT_IRIS),kt.FACE_LANDMARKS_FACE_OVAL=cm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",kt.FACE_LANDMARKS_FACE_OVAL),kt.FACE_LANDMARKS_CONTOURS=r2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",kt.FACE_LANDMARKS_CONTOURS),kt.FACE_LANDMARKS_TESSELATION=a2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",kt.FACE_LANDMARKS_TESSELATION);var hm=us([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function z1(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function H1(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function G1(t,e=!0){var n=[];for(let s of t){var i=Tu(s);t=[];for(let r of i.h())i=e&&Vi(r,1)!=null?Vi(r,1)??0:-1,t.push({score:pi(r,2)??0,index:i,categoryName:Qn(un(r,3))??""??"",displayName:Qn(un(r,4))??""??""});n.push(t)}return n}var yi=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],je(t=this.l=new P_,0,1,e=new yn),this.o=new qp,je(this.l,0,2,this.o),this.G=new $p,je(this.o,0,3,this.G),this.A=new C_,je(this.o,0,2,this.A),this.i=new dT,je(this.l,0,3,this.i),$e(this.A,2,.5),$e(this.o,4,.5),$e(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Gt(this.l,yn,1)}set baseOptions(t){je(this.l,0,1,t)}C(t){if(Ss(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&$e(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&$e(this.o,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&$e(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new mo,n=e,i=ep(t.cannedGesturesClassifierOptions,Gt(this.i,mo,3)?.m());je(n,0,2,i),je(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Gt(this.i,mo,3)?.h();return t.customGesturesClassifierOptions?(je(n=e=new mo,0,2,i=ep(t.customGesturesClassifierOptions,Gt(this.i,mo,4)?.m())),je(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Gt(this.i,mo,4)?.h(),this.u(t)}H(t,e){return z1(this),As(this,t,e),H1(this)}O(t,e,n){return z1(this),Rs(this,t,n,e),H1(this)}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect"),jt(t,"hand_gestures"),jt(t,"hand_landmarks"),jt(t,"world_hand_landmarks"),jt(t,"handedness");var e=new cs;nr(e,fT,this.l);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"HAND_GESTURES:hand_gestures"),Ht(n,"LANDMARKS:hand_landmarks"),Ht(n,"WORLD_LANDMARKS:world_hand_landmarks"),Ht(n,"HANDEDNESS:handedness"),n.C(e),hs(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Xl(r),this.landmarks.push($l(i));Ge(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ge(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=_o(r),this.worldLandmarks.push(xo(i));Ge(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ge(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...G1(i,!1)),Ge(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ge(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...G1(i)),Ge(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function V1(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}yi.prototype.recognizeForVideo=yi.prototype.O,yi.prototype.recognize=yi.prototype.H,yi.prototype.setOptions=yi.prototype.C,yi.createFromModelPath=function(t,e){return $t(yi,t,{baseOptions:{modelAssetPath:e}})},yi.createFromModelBuffer=function(t,e){return $t(yi,t,{baseOptions:{modelAssetBuffer:e}})},yi.createFromOptions=function(t,e){return $t(yi,t,e)},yi.HAND_CONNECTIONS=hm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",yi.HAND_CONNECTIONS);var Jn=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],je(t=this.i=new qp,0,1,e=new yn),this.o=new $p,je(this.i,0,3,this.o),this.l=new C_,je(this.i,0,2,this.l),Ss(this.l,3,1),$e(this.l,2,.5),$e(this.o,2,.5),$e(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numHands"in t&&Ss(this.l,3,t.numHands??1),"minHandDetectionConfidence"in t&&$e(this.l,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&$e(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&$e(this.o,2,t.minHandPresenceConfidence??.5),this.u(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],As(this,t,e),V1(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rs(this,t,n,e),V1(this)}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect"),jt(t,"hand_landmarks"),jt(t,"world_hand_landmarks"),jt(t,"handedness");var e=new cs;nr(e,pT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"LANDMARKS:hand_landmarks"),Ht(n,"WORLD_LANDMARKS:world_hand_landmarks"),Ht(n,"HANDEDNESS:handedness"),n.C(e),hs(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Xl(r),this.landmarks.push($l(i));Ge(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ge(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=_o(r),this.worldLandmarks.push(xo(i));Ge(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ge(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=Tu(l);let c=[];for(let h of i.h())c.push({score:pi(h,2)??0,index:Vi(h,1)??0??-1,categoryName:Qn(un(h,3))??""??"",displayName:Qn(un(h,4))??""??""});o.push(c)}a.call(r,...o),Ge(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.A,Jn.prototype.setOptions=Jn.prototype.C,Jn.createFromModelPath=function(t,e){return $t(Jn,t,{baseOptions:{modelAssetPath:e}})},Jn.createFromModelBuffer=function(t,e){return $t(Jn,t,{baseOptions:{modelAssetBuffer:e}})},Jn.createFromOptions=function(t,e){return $t(Jn,t,e)},Jn.HAND_CONNECTIONS=hm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Jn.HAND_CONNECTIONS);var o2=us([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function W1(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function X1(t){try{if(!t.G)return t.i;t.G(t.i)}finally{em(t)}}function Lh(t,e){t=Xl(t),e.push($l(t))}var Nt=class extends Xi{constructor(t,e){super(new Ts(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,je(t=this.l=new U_,0,1,e=new yn),this.O=new $p,je(this.l,0,2,this.O),this.ta=new mT,je(this.l,0,3,this.ta),this.o=new Au,je(this.l,0,4,this.o),this.H=new T_,je(this.l,0,5,this.H),this.A=new N_,je(this.l,0,6,this.A),this.W=new D_,je(this.l,0,7,this.W),$e(this.o,2,.5),$e(this.o,3,.3),$e(this.H,2,.5),$e(this.A,2,.5),$e(this.A,3,.3),$e(this.W,2,.5),$e(this.O,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Gt(this.l,yn,1)}set baseOptions(t){je(this.l,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&$e(this.o,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&$e(this.o,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&$e(this.H,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&$e(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&$e(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&$e(this.W,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&$e(this.O,2,t.minHandLandmarksConfidence??.5),this.u(t)}ra(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,W1(this),As(this,t,i),X1(this)}sa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,W1(this),Rs(this,t,s,e),X1(this)}v(){var t=new qi;Pn(t,"input_frames_image"),jt(t,"pose_landmarks"),jt(t,"pose_world_landmarks"),jt(t,"face_landmarks"),jt(t,"left_hand_landmarks"),jt(t,"left_hand_world_landmarks"),jt(t,"right_hand_landmarks"),jt(t,"right_hand_world_landmarks");var e=new cs,n=new i1;Wi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))mt(s,2,fu(r,0,Ol));else{if(!(typeof r=="string"||r instanceof ys||dp(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");go(s,2,lu(r,!1),pa())}})(n,this.l.h());var i=new Ii;Wi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Xh(i,8,i1,n),xn(i,"IMAGE:input_frames_image"),Ht(i,"POSE_LANDMARKS:pose_landmarks"),Ht(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Ht(i,"FACE_LANDMARKS:face_landmarks"),Ht(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Ht(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Ht(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Ht(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),hs(t,i),Qp(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Lh(s,this.i.poseLandmarks),Ge(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ge(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=_o(s),a.push(xo(s)),Ge(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ge(this,s)}),this.outputPoseSegmentationMasks&&(Ht(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),su(this,"pose_segmentation_mask"),this.h.ka("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[au(this,s,!0,!this.G)],Ge(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ge(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Lh(s,this.i.faceLandmarks),Ge(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ge(this,s)}),this.outputFaceBlendshapes&&(jt(t,"extra_blendshapes"),Ht(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Tu(s),a.push(Zp(s.h()??[]))),Ge(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ge(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Lh(s,this.i.leftHandLandmarks),Ge(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ge(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=_o(s),a.push(xo(s)),Ge(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ge(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Lh(s,this.i.rightHandLandmarks),Ge(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ge(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=_o(s),a.push(xo(s)),Ge(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ge(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Nt.prototype.detectForVideo=Nt.prototype.sa,Nt.prototype.detect=Nt.prototype.ra,Nt.prototype.setOptions=Nt.prototype.C,Nt.createFromModelPath=function(t,e){return $t(Nt,t,{baseOptions:{modelAssetPath:e}})},Nt.createFromModelBuffer=function(t,e){return $t(Nt,t,{baseOptions:{modelAssetBuffer:e}})},Nt.createFromOptions=function(t,e){return $t(Nt,t,e)},Nt.HAND_CONNECTIONS=hm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",Nt.HAND_CONNECTIONS),Nt.POSE_CONNECTIONS=o2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",Nt.POSE_CONNECTIONS),Nt.FACE_LANDMARKS_LIPS=sm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",Nt.FACE_LANDMARKS_LIPS),Nt.FACE_LANDMARKS_LEFT_EYE=rm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",Nt.FACE_LANDMARKS_LEFT_EYE),Nt.FACE_LANDMARKS_LEFT_EYEBROW=am,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Nt.FACE_LANDMARKS_LEFT_EYEBROW),Nt.FACE_LANDMARKS_LEFT_IRIS=i2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",Nt.FACE_LANDMARKS_LEFT_IRIS),Nt.FACE_LANDMARKS_RIGHT_EYE=om,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",Nt.FACE_LANDMARKS_RIGHT_EYE),Nt.FACE_LANDMARKS_RIGHT_EYEBROW=lm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Nt.FACE_LANDMARKS_RIGHT_EYEBROW),Nt.FACE_LANDMARKS_RIGHT_IRIS=s2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Nt.FACE_LANDMARKS_RIGHT_IRIS),Nt.FACE_LANDMARKS_FACE_OVAL=cm,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",Nt.FACE_LANDMARKS_FACE_OVAL),Nt.FACE_LANDMARKS_CONTOURS=r2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",Nt.FACE_LANDMARKS_CONTOURS),Nt.FACE_LANDMARKS_TESSELATION=a2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",Nt.FACE_LANDMARKS_TESSELATION);var Hi=class extends Xi{constructor(t,e){super(new Ts(t,e),"input_image","norm_rect",!0),this.l={classifications:[]},je(t=this.i=new O_,0,1,e=new yn)}D(){return"ImageClassifier"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return je(this.i,0,2,ep(t,Gt(this.i,Wp,2))),this.u(t)}o(t,e){return this.l={classifications:[]},As(this,t,e),this.l}A(t,e,n){return this.l={classifications:[]},Rs(this,t,n,e),this.l}v(){var t=new qi;Pn(t,"input_image"),Pn(t,"norm_rect"),jt(t,"classifications");var e=new cs;nr(e,gT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),xn(n,"IMAGE:input_image"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"CLASSIFICATIONS:classifications"),n.C(e),hs(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.l=AT(nT(i)),Ge(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Hi.prototype.classifyForVideo=Hi.prototype.A,Hi.prototype.classify=Hi.prototype.o,Hi.prototype.setOptions=Hi.prototype.C,Hi.createFromModelPath=function(t,e){return $t(Hi,t,{baseOptions:{modelAssetPath:e}})},Hi.createFromModelBuffer=function(t,e){return $t(Hi,t,{baseOptions:{modelAssetBuffer:e}})},Hi.createFromOptions=function(t,e){return $t(Hi,t,e)};var Pi=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!0),this.i=new F_,this.embeddings={embeddings:[]},je(t=this.i,0,1,e=new yn)}D(){return"ImageEmbedder"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){var e=this.i,n=Gt(this.i,u1,2);return n=n?Mv(n):new u1,t.l2Normalize!==void 0?mt(n,1,Hh(t.l2Normalize)):"l2Normalize"in t&&mt(n,1),t.quantize!==void 0?mt(n,2,Hh(t.quantize)):"quantize"in t&&mt(n,2),je(e,0,2,n),this.u(t)}l(t,e){return As(this,t,e),this.embeddings}o(t,e,n){return Rs(this,t,n,e),this.embeddings}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect"),jt(t,"embeddings_out");var e=new cs;nr(e,vT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"EMBEDDINGS:embeddings_out"),n.C(e),hs(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=aT(i),this.embeddings=(function(r){return{embeddings:ba(r,rT,1).map(a=>{var o={headIndex:Vi(a,3)??0??-1,headName:Qn(un(a,4))??""??""};if(Ev(a,1,Oh))a=oa(a=Yf(a,iT,1,Oh),1,Li),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Yf(a,sT,2,Oh)?.h()?.i()??l}return o}),timestampMs:G_(un(r,2,void 0,Vh)??bv)}})(i),Ge(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Pi.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=m1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=m1(p1(t.quantizedEmbedding),p1(e.quantizedEmbedding))}return t},Pi.prototype.embedForVideo=Pi.prototype.o,Pi.prototype.embed=Pi.prototype.l,Pi.prototype.setOptions=Pi.prototype.C,Pi.createFromModelPath=function(t,e){return $t(Pi,t,{baseOptions:{modelAssetPath:e}})},Pi.createFromModelBuffer=function(t,e){return $t(Pi,t,{baseOptions:{modelAssetBuffer:e}})},Pi.createFromOptions=function(t,e){return $t(Pi,t,e)};var hp=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function YT(t){var e=(function(n){return ba(n,Ii,1)})(t.da()).filter(n=>(Qn(un(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.o=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Gt(e[0],cs,7)?.v()?.h()??new Map).forEach((n,i)=>{t.o[Number(i)]=Qn(un(n,1))??""})}function $1(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function q1(t){try{let e=new hp(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.l)return e;t.l(e)}finally{em(t)}}hp.prototype.close=hp.prototype.close;var Mi=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!1),this.o=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new k_,this.H=new _T,je(this.i,0,3,this.H),je(t=this.i,0,1,e=new yn)}D(){return"ImageSegmenter"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?mt(this.i,2,js(t.displayNamesLocale)):"displayNamesLocale"in t&&mt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.u(t)}L(){YT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.l=typeof e=="function"?e:n,$1(this),As(this,t,i),q1(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.l=typeof n=="function"?n:i,$1(this),Rs(this,t,s,e),q1(this)}A(){return this.o}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect");var e=new cs;nr(e,yT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),n.C(e),hs(t,n),Qp(this,t),this.outputConfidenceMasks&&(jt(t,"confidence_masks"),Ht(n,"CONFIDENCE_MASKS:confidence_masks"),su(this,"confidence_masks"),this.h.la("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>au(this,r,!0,!this.l)),Ge(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ge(this,i)})),this.outputCategoryMask&&(jt(t,"category_mask"),Ht(n,"CATEGORY_MASK:category_mask"),su(this,"category_mask"),this.h.ka("category_mask",(i,s)=>{this.categoryMask=au(this,i,!1,!this.l),Ge(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ge(this,i)})),jt(t,"quality_scores"),Ht(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Ge(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Mi.prototype.getLabels=Mi.prototype.A,Mi.prototype.segmentForVideo=Mi.prototype.G,Mi.prototype.segment=Mi.prototype.segment,Mi.prototype.setOptions=Mi.prototype.C,Mi.createFromModelPath=function(t,e){return $t(Mi,t,{baseOptions:{modelAssetPath:e}})},Mi.createFromModelBuffer=function(t,e){return $t(Mi,t,{baseOptions:{modelAssetBuffer:e}})},Mi.createFromOptions=function(t,e){return $t(Mi,t,e)};var jT={0:0,1:1,2:2,3:3};function zf(){return Kp()?void 0:document.createElement("canvas")}var bi=class extends ru{constructor(t,e){super(new GT(t,e)),this.o=new Ea,this.delegate="CPU",this.i=0,this.baseOptions=new yn,this.A=this.l=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.u(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.l!==0&&(this.j._free(this.l),this.l=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Jp(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ca:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ca:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.l=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:u,brushMode:d,point:p})=>{d=jT[d]??0,p=p.map(({x:_,y:v})=>{var m=new MT;return go(m,1,_==null?_:Wf(_),0),go(m,2,v==null?v:Wf(v),0),m});var g=new bT;return go(g,3,Hh(u),!1),go(g,1,Js(d),0),qf(g,2,p),g});var h=new ST;return qf(h,1,c),ET(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.m)if(this.delegate==="GPU"){var o=this.m;++o.h.S,o.i.set(a,performance.now())}else{var l=this.m;++l.h.P,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.m?.qa(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],u=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),d=new Float32Array(u);if(o=c*h,(d instanceof Uint8Array||d instanceof Float32Array)&&d.length!==o)throw Error("Unsupported channel count: "+d.length/o);return new An([d],!0,!1,this.h.j.canvas??void 0,this.o,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}v(){this.i!==0&&(this.m?.oa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0);var t=new eu;if(this.delegate==="GPU"){var e=new d_;Zs(t,2,Ks,e)}else Ss(e=new $w,1,4),Zs(t,1,Ks,e);if(je(this.baseOptions,0,3,t),t=lT(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.m?.pa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0),this.o.close(),super.close()}};bi.prototype.close=bi.prototype.close,bi.prototype.segment=bi.prototype.segment,bi.prototype.setImage=bi.prototype.G,bi.prototype.setOptions=bi.prototype.C,bi.createFromModelPath=function(t,e){return Fh(bi,zf(),t,{baseOptions:{modelAssetPath:e}})},bi.createFromModelBuffer=function(t,e){return Fh(bi,zf(),t,{baseOptions:{modelAssetBuffer:e}})},bi.createFromOptions=function(t,e){var n=e.canvas??zf();return Fh(bi,n,t,e)};var Gi=class extends Xi{constructor(t,e){super(new Ts(t,e),"input_frame_gpu","norm_rect",!1),this.l={detections:[]},je(t=this.i=new z_,0,1,e=new yn)}D(){return"ObjectDetector"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?mt(this.i,2,js(t.displayNamesLocale)):"displayNamesLocale"in t&&mt(this.i,2),t.maxResults!==void 0?Ss(this.i,3,t.maxResults):"maxResults"in t&&mt(this.i,3),t.scoreThreshold!==void 0?$e(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&mt(this.i,4),t.categoryAllowlist!==void 0?$h(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&mt(this.i,5),t.categoryDenylist!==void 0?$h(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&mt(this.i,6),this.u(t)}o(t,e){return this.l={detections:[]},As(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Rs(this,t,n,e),this.l}v(){var t=new qi;Pn(t,"input_frame_gpu"),Pn(t,"norm_rect"),jt(t,"detections");var e=new cs;nr(e,wT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),xn(n,"IMAGE:input_frame_gpu"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"DETECTIONS:detections"),n.C(e),hs(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=b_(r),this.l.detections.push(V_(i));Ge(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ge(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Gi.prototype.detectForVideo=Gi.prototype.A,Gi.prototype.detect=Gi.prototype.o,Gi.prototype.setOptions=Gi.prototype.C,Gi.createFromModelPath=async function(t,e){return $t(Gi,t,{baseOptions:{modelAssetPath:e}})},Gi.createFromModelBuffer=function(t,e){return $t(Gi,t,{baseOptions:{modelAssetBuffer:e}})},Gi.createFromOptions=function(t,e){return $t(Gi,t,e)};var up=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function Y1(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function j1(t){try{let e=new up(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.o)return e;t.o(e)}finally{em(t)}}up.prototype.close=up.prototype.close;var Si=class extends Xi{constructor(t,e){super(new Ts(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,je(t=this.i=new H_,0,1,e=new yn),this.A=new D_,je(this.i,0,3,this.A),this.l=new N_,je(this.i,0,2,this.l),Ss(this.l,4,1),$e(this.l,2,.5),$e(this.A,2,.5),$e(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Gt(this.i,yn,1)}set baseOptions(t){je(this.i,0,1,t)}C(t){return"numPoses"in t&&Ss(this.l,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&$e(this.l,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&$e(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&$e(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.u(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.o=typeof e=="function"?e:n,Y1(this),As(this,t,i),j1(this)}H(t,e,n,i){var s=typeof n!="function"?n:{};return this.o=typeof n=="function"?n:i,Y1(this),Rs(this,t,s,e),j1(this)}v(){var t=new qi;Pn(t,"image_in"),Pn(t,"norm_rect"),jt(t,"normalized_landmarks"),jt(t,"world_landmarks"),jt(t,"segmentation_masks");var e=new cs;nr(e,TT,this.i);var n=new Ii;Wi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),xn(n,"IMAGE:image_in"),xn(n,"NORM_RECT:norm_rect"),Ht(n,"NORM_LANDMARKS:normalized_landmarks"),Ht(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),hs(t,n),Qp(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Xl(r),this.landmarks.push($l(i));Ge(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ge(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=_o(r),this.worldLandmarks.push(xo(i));Ge(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ge(this,i)}),this.outputSegmentationMasks&&(Ht(n,"SEGMENTATION_MASK:segmentation_masks"),su(this,"segmentation_masks"),this.h.la("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>au(this,r,!0,!this.o)),Ge(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ge(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Si.prototype.detectForVideo=Si.prototype.H,Si.prototype.detect=Si.prototype.G,Si.prototype.setOptions=Si.prototype.C,Si.createFromModelPath=function(t,e){return $t(Si,t,{baseOptions:{modelAssetPath:e}})},Si.createFromModelBuffer=function(t,e){return $t(Si,t,{baseOptions:{modelAssetBuffer:e}})},Si.createFromOptions=function(t,e){return $t(Si,t,e)},Si.POSE_CONNECTIONS=o2,an("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",Si.POSE_CONNECTIONS);var ZT="ptmaker-vision-models@1.1.0/hand_landmarker.task",KT="@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm",h2=["https://jsd.onmicrosoft.cn/npm/","https://gcore.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/"],JT=[...h2.map(t=>t+ZT),new URL("../vendor/hand_landmarker.task",import.meta.url).href],QT=[...h2.map(t=>t+KT),new URL("../vendor/mediapipe/wasm/vision_wasm_internal.wasm",import.meta.url).href],eA=new URL("../vendor/mediapipe/wasm/vision_wasm_internal.js",import.meta.url).href,Lu={model:7819105,wasm:14754812},l2={model:"fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1",wasm:"f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3"},Pu=Lu.model+Lu.wasm;async function tA(t,e){if(!e)return;let n=globalThis.crypto&&globalThis.crypto.subtle;if(!n)return;let i=new Uint8Array(await n.digest("SHA-256",t)),s="";for(let r=0;r<i.length;r++)s+=i[r].toString(16).padStart(2,"0");if(s!==e)throw new Error("sha256-mismatch")}async function c2(t,e,n,i){let s;for(let r of t){let a=new AbortController,o=0,l=(c,h)=>{clearTimeout(o),o=setTimeout(()=>{try{a.abort(new Error(h))}catch{}},c)};try{l(6e3,"connect-timeout"),i(0,r);let c=await fetch(r,{signal:a.signal,priority:"high"});if(!c.ok)throw new Error("HTTP "+c.status);let h=0,u=[];if(c.body&&c.body.getReader){let g=c.body.getReader();for(;;){l(9e3,"transfer-timeout");let{done:_,value:v}=await g.read();if(_)break;v&&v.length&&(u.push(v),h+=v.length,i(h,r))}}else{let g=await c.arrayBuffer();u.push(new Uint8Array(g)),h=g.byteLength,i(h,r)}if(clearTimeout(o),e&&h!==e)throw new Error("bad-size "+h+"/"+e);let d=new Uint8Array(h),p=0;for(let g of u)d.set(g,p),p+=g.length;return await tA(d,n),{data:d,url:r}}catch(c){clearTimeout(o),s=c,console.warn("[gesture] asset source failed, trying fallback:",r,c&&c.message)}}throw s||new Error("no gesture asset source available")}var Iu={OPEN_PALM:"Open palm",FIST:"Fist",BACK:"Back of hand",V:"V SIGN DETECTED",PINCH:"Pinch",SWIPE:"Swipe",NONE:"No gesture",NO_HAND:"No hand"},nA=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Fo=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,(t.z||0)-(e.z||0));function um(t,e,n={}){let i=t[0],s=Math.max(.02,Fo(t[0],t[9])),a=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(([y,x,T,I])=>{let D=Fo(t[I],i)>Fo(t[x],i)*1.08,L=Fo(t[I],i)>Fo(t[T],i)*1.035;return D&&L}),o=a.filter(Boolean).length,l=t[5].x-t[0].x,c=t[5].y-t[0].y,h=t[17].x-t[0].x,u=t[17].y-t[0].y,d=l*u-c*h,p=e==="Left"?"Right":"Left",g=p==="Right"?d>0:d<0,_=Fo(t[4],t[8]),v=_<s*.42,m="NONE";return o===0?m="FIST":v&&o>=1?m="PINCH":a[0]&&a[1]&&!a[2]&&!a[3]?m=Math.abs(t[8].x-t[12].x)+Math.abs(t[8].y-t[12].y)>s*.16||o===2?"V":"NONE":o>=3||o===2&&!a[0]&&a[1]?m=g?"OPEN_PALM":"BACK":(o<=1,m="NONE"),{gesture:m,ext:a,extCount:o,pinch:v,palmFacing:g,anatomical:p,pinchDist:_,handScale:s}}var Nu=class{constructor({video:e,overlay:n,onLabel:i,onGesture:s,onStatus:r,onHand:a,onError:o,onPreload:l}={}){this.video=e,this.overlay=n,this.ctx=n?n.getContext("2d"):null,this.onLabel=i||(()=>{}),this.onGesture=s||(()=>{}),this.onStatus=r||(()=>{}),this.onHand=a||(()=>{}),this.onError=o||(()=>{}),this.onPreload=l||(()=>{}),this.stream=null,this.detector=null,this._detectorPromise=null,this.preloadState="idle",this.running=!1,this.loading=!1,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.stable="NO_HAND",this.displayed="NO_HAND",this.candidate="NONE",this.candidateFrames=0,this.lastSeen=0,this.handPresent=!1,this.track=[],this.lastSwipeAt=0,this.swipeLabelUntil=0,this.swipeDir=1,this.stats={frames:0,detections:0,gestures:0},this.lastResult=null,this._errCount=0,this._loop=this._loop.bind(this)}setLabel(e,n={}){this.displayed===e&&!n.force||(this.displayed=e,this.onLabel(e,n))}async _ensureDetector(){if(this.detector)return this.detector;if(this._detectorPromise)return this._detectorPromise;this._detectorPromise=(async()=>{let e={model:0,wasm:0},n=-1,i=c=>(h,u)=>{e[c]=h;let d=Math.floor(Math.min(1,(e.model+e.wasm)/Pu)*100),p=Math.max(n,d);p!==n&&(n=p,this._assetInfo={phase:"assets",percent:p,loaded:e.model+e.wasm,total:Pu,source:u},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo))},[s,r]=await Promise.all([c2(JT,Lu.model,l2.model,i("model")),c2(QT,Lu.wasm,l2.wasm,i("wasm"))]);this.assetSource={model:s.url,wasm:r.url},this._assetInfo={phase:"compile",percent:100,loaded:Pu,total:Pu},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo);let a=URL.createObjectURL(new Blob([r.data],{type:"application/wasm"})),o={wasmLoaderPath:eA,wasmBinaryPath:a},l=c=>({baseOptions:{modelAssetBuffer:s.data.slice(),delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{try{this.detector=await Jn.createFromOptions(o,l("GPU")),this.delegateUsed="GPU"}catch{this.detector=await Jn.createFromOptions(o,l("CPU")),this.delegateUsed="CPU"}}finally{try{URL.revokeObjectURL(a)}catch{}}return this.detector})();try{return await this._detectorPromise}catch(e){throw this._detectorPromise=null,e}}preload(){return this.detector?(this.preloadState!=="ready"&&(this.preloadState="ready",this.onPreload("ready")),Promise.resolve(this.detector)):this.preloadState==="loading"?this._detectorPromise||Promise.resolve(null):(this.preloadState="loading",this.onPreload("loading"),this._ensureDetector().then(()=>(this.preloadState="ready",this.onPreload("ready"),this.detector)).catch(e=>(this.preloadState="idle",this.onPreload("idle"),console.warn("[gesture] background model warm-up failed (will retry on click)",e),null)))}async start(){if(!(this.running||this.loading)){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){let e=new Error("insecure-context");this.onError(e);return}this.loading=!0,this.onStatus("loading","\u8BF7\u6C42\u6444\u50CF\u5934\u2026"),this.setLabel("NO_HAND",{force:!0});try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play().catch(()=>{}),this.detector)this.onStatus("loading","\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026");else{this.onStatus("loading",this.preloadState==="loading"?"\u672C\u673A\u624B\u52BF\u6A21\u578B\u5373\u5C06\u5C31\u7EEA\uFF0C\u9A6C\u4E0A\u5F00\u542F\u2026":"\u6B63\u5728\u52A0\u8F7D\u672C\u673A\u624B\u52BF\u6A21\u578B\u2026"),this.preloadState!=="loading"&&(this.preloadState="loading",this.onPreload("loading"));try{await this._ensureDetector()}finally{this.detector?(this.preloadState="ready",this.onPreload("ready")):this.preloadState==="loading"&&(this.preloadState="idle",this.onPreload("idle"))}}this.running=!0,this.loading=!1,this.lastSeen=0,this.stable="NO_HAND",this.track=[],this.onStatus("live",""),this.raf=requestAnimationFrame(this._loop)}catch(e){this.loading=!1,this.running=!1,this._releaseStream(),this.onStatus("error",""),this.onError(e)}}}stop(){this.running=!1,this.loading=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this._releaseStream(),this.handPresent=!1,this.stable="NO_HAND",this.track=[],this._clearOverlay(),this.setLabel("NO_HAND",{force:!0}),this.onHand(!1),this.onStatus("off","")}_releaseStream(){this.stream&&(this.stream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this.stream=null);try{this.video.pause()}catch{}this.video.srcObject&&(this.video.srcObject=null)}dispose(){if(this.stop(),this.detector){try{this.detector.close()}catch{}this.detector=null}}_loop(e){if(this.running&&(this.raf=requestAnimationFrame(this._loop),!(!this.video||!this.video.videoWidth)&&(this.video.currentTime===this.lastVideoTime&&e-this.lastDetect<120,!(e-this.lastDetect<30)))){this.lastDetect=e,this.stats.frames++;try{let n=this.detector.detectForVideo(this.video,e);this.lastResult=n,this.stats.detections++,this._handle(n,e)}catch(n){this._errCount++,this._errCount<3&&console.warn("[gesture] detect error",n)}}}_handle(e,n){let i=e&&e.landmarks&&e.landmarks[0];if(!i){this.handPresent&&(this.handPresent=!1,this.onHand(!1)),n-this.lastSeen>260&&(this.track=[],this.candidate="NONE",this.candidateFrames=0,this.stable!=="NO_HAND"&&(this.stable="NO_HAND",this.onLabel),n>this.swipeLabelUntil&&this.setLabel("NO_HAND")),this._clearOverlay();return}this.handPresent||(this.handPresent=!0,this.onHand(!0),this.lastSwipeAt=0,this.track=[]),this.lastSeen=n;let s=e.handedness&&e.handedness[0]&&e.handedness[0][0]&&e.handedness[0][0].categoryName||"Right",r=um(i,s),a=i[9];for(this.track.push({t:n,x:a.x,y:a.y});this.track.length&&n-this.track[0].t>420;)this.track.shift();let o=!1;if(this.track.length>3&&n-this.lastSwipeAt>850){let c=this.track[0],h=this.track[this.track.length-1],u=h.x-c.x,d=h.y-c.y,p=(h.t-c.t)/1e3;Math.abs(u)>.18&&Math.abs(u)>Math.abs(d)*1.35&&p<.44&&(this.lastSwipeAt=n,this.swipeLabelUntil=n+700,this.swipeDir=u>0?1:-1,this.track=[],o=!0,this.onGesture("SWIPE",{dir:this.swipeDir}))}let l=r.gesture==="V"||r.gesture==="PINCH"?2:3;if(r.gesture===this.candidate?this.candidateFrames++:(this.candidate=r.gesture,this.candidateFrames=1),this.candidateFrames>=l){let c=this.candidate;if(c!==this.stable){let h=this.stable;this.stable=c,c!=="NONE"&&(this.stats.gestures++,this.onGesture(c,{prev:h,anatomical:r.anatomical,palmFacing:r.palmFacing}))}}if(n<this.swipeLabelUntil)this.displayed!=="SWIPE"?this.setLabel("SWIPE",{dir:this.swipeDir,force:!0}):this.onLabel("SWIPE",{dir:this.swipeDir,silent:!0});else{let c=this.stable;(c==="NONE"||c==="NO_HAND")&&(c=this.handPresent?"NONE":"NO_HAND"),this.displayed!==c&&this.setLabel(c,{force:!0})}this._drawOverlay(i,r.gesture,n)}_clearOverlay(){!this.ctx||!this.overlay||this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}_drawOverlay(e,n,i){let s=this.overlay,r=this.ctx;if(!r)return;let a=this.video.videoWidth||640,o=this.video.videoHeight||480;(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),r.clearRect(0,0,a,o);let l=e.map(p=>({x:p.x*a,y:p.y*o})),c=n==="V"?"rgba(255,225,155,1)":n==="PINCH"?"rgba(255,214,170,1)":"rgba(150,235,255,1)";r.save(),r.lineCap="round",r.lineJoin="round",r.shadowColor="rgba(90,220,255,.75)",r.shadowBlur=10,r.strokeStyle="rgba(200,245,255,.86)",r.lineWidth=Math.max(2,a*.0042),r.beginPath();for(let[p,g]of nA)r.moveTo(l[p].x,l[p].y),r.lineTo(l[g].x,l[g].y);r.stroke(),r.shadowBlur=0;for(let p=0;p<l.length;p++){let g=[4,8,12,16,20].includes(p);r.beginPath(),r.fillStyle=g?c:"rgba(230,250,255,.9)",r.arc(l[p].x,l[p].y,g?a*.0075:a*.0048,0,Math.PI*2),r.fill()}if(n==="PINCH"){let p=(l[4].x+l[8].x)/2,g=(l[4].y+l[8].y)/2;r.beginPath(),r.strokeStyle="rgba(255,224,168,.95)",r.lineWidth=a*.008,r.arc(p,g,a*.035,0,Math.PI*2),r.stroke()}r.fillStyle="rgba(4,16,22,.55)";let h=Math.min(a*.44,178),u=Math.max(26,o*.085);r.beginPath(),r.roundRect(a-h-14,14,h,u,10),r.fill(),r.font=`${Math.max(13,Math.round(o*.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=c;let d=Iu[this.displayed]||Iu.NONE;d.length>18&&(d="V SIGN DETECTED"),r.fillText(d,a-h/2-14,14+u/2+1),r.restore()}};var u2=[[146.83,220,329.63,369.99,440],[123.47,185,246.94,293.66,369.99],[98,146.83,196,246.94,369.99],[110,164.81,220,293.66,329.63]],d2=[587.33,659.25,739.99,880,987.77,1174.66,1479.98],Du=10.5,Uu=class{constructor(){this.ctx=null,this.master=null,this.convolver=null,this.wet=null,this.enabled=!1,this.timer=null,this.nextChord=0,this.nextBell=0,this.chordIndex=0,this.volume=.55}async enable(){if(this.enabled&&this.ctx)return await this.ctx.resume(),!0;try{this.ctx||this._build(),await this.ctx.resume(),this.enabled=!0;let e=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(this.volume,e+2.4),this.nextChord=e+.15,this.nextBell=e+1.8,this.chordIndex=0,this.timer&&clearInterval(this.timer),this.timer=setInterval(()=>this._schedule(),130),this._schedule(),!0}catch(e){return console.warn("[sound] could not enable",e),!1}}disable(){if(this.enabled=!1,this.timer&&(clearInterval(this.timer),this.timer=null),this.ctx&&this.master){let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(1e-4,e+.45)}}async toggle(){return this.enabled?(this.disable(),!1):await this.enable()}_build(){let e=window.AudioContext||window.webkitAudioContext,n=new e;this.ctx=n;let i=n.createGain();i.gain.value=1e-4,i.connect(n.destination),this.master=i;let s=Math.floor(n.sampleRate*3.4),r=n.createBuffer(2,s,n.sampleRate);for(let _=0;_<2;_++){let v=r.getChannelData(_);for(let m=0;m<s;m++){let y=m/s;v[m]=(Math.random()*2-1)*Math.pow(1-y,2.8)*(1-Math.exp(-m/140))}}let a=n.createConvolver();a.buffer=r;let o=n.createGain();o.gain.value=.42,a.connect(o),o.connect(i),this.convolver=a,this.wet=o;let l=n.sampleRate*4,c=n.createBuffer(1,l,n.sampleRate),h=c.getChannelData(0),u=0;for(let _=0;_<l;_++){let v=Math.random()*2-1;u=(u+.02*v)/1.02,h[_]=u*3.2}let d=n.createBufferSource();d.buffer=c,d.loop=!0;let p=n.createBiquadFilter();p.type="lowpass",p.frequency.value=640,p.Q.value=.3;let g=n.createGain();g.gain.value=.08,d.connect(p),p.connect(g),g.connect(i),g.connect(a),d.start(),this.noiseGain=g}_tone(e,n,{type:i="sine",gain:s=.08,dur:r=3,attack:a=.012,detune:o=0,wet:l=!0,pan:c=0}={}){let h=this.ctx,u=h.createOscillator();u.type=i,u.frequency.value=e,u.detune.value=o;let d=h.createGain(),p=h.createStereoPanner?h.createStereoPanner():null;d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(s,n+a),d.gain.exponentialRampToValueAtTime(1e-4,n+r),p?(p.pan.value=c,u.connect(d),d.connect(p),p.connect(this.master),l&&p.connect(this.convolver)):(u.connect(d),d.connect(this.master),l&&d.connect(this.convolver)),u.start(n),u.stop(n+r+.1)}_bell(e,n,i=.12,s=3.4,r=0){this._tone(e,n,{type:"sine",gain:i,dur:s,attack:.008,wet:!0,pan:r}),this._tone(e*2.001,n,{type:"sine",gain:i*.26,dur:s*.62,attack:.004,wet:!0,pan:r}),this._tone(e*3.012,n,{type:"sine",gain:i*.07,dur:s*.36,attack:.002,wet:!0,pan:r})}_padChord(e,n){let i=this.ctx,s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=540,s.Q.value=.35;let r=i.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+3),r.gain.setValueAtTime(.14,e+Du-3),r.gain.linearRampToValueAtTime(1e-4,e+Du+.2),s.connect(r),r.connect(this.master),r.connect(this.convolver),n.forEach((a,o)=>{for(let l=0;l<2;l++){let c=i.createOscillator();c.type=l===0?"triangle":"sine",c.frequency.value=a,c.detune.value=(l===0?-4:4)+o*1.2;let h=i.createGain();h.gain.value=l===0?.35:.24,c.connect(h),h.connect(s),c.start(e),c.stop(e+Du+.4)}})}_schedule(){if(!this.enabled||!this.ctx)return;let e=this.ctx,n=e.currentTime;for(;this.nextChord<n+1.2;)this._padChord(this.nextChord,u2[this.chordIndex%u2.length]),this.chordIndex++,this.nextChord+=Du-1.4;for(;this.nextBell<n+.8;){let i=this.nextBell;if(Math.random()<.86){let r=Math.floor(Math.random()*d2.length),a=d2[r],o=.045+Math.random()*.05;this._bell(a,i,o,3+Math.random()*1.8,(Math.random()*2-1)*.55),Math.random()<.24&&this._bell(a*1.5,i+.16,o*.55,2.6,(Math.random()*2-1)*.4)}let s=[.55,.7,.85,1,1.2,1.5,1.9,2.4];this.nextBell+=s[Math.floor(Math.random()*s.length)]}}chime(e="pinch"){if(!this.enabled||!this.ctx)return;let n=this.ctx.currentTime+.03;e==="open"?[587.33,739.99,880,1174.66,1479.98].forEach((i,s)=>this._bell(i,n+s*.075,.095-s*.006,3.6,-.25+s*.12)):e==="fist"?[440,369.99,293.66,220].forEach((i,s)=>this._bell(i,n+s*.07,.065,2.2,.2-s*.1)):e==="back"?[440,587.33,739.99,880].forEach((i,s)=>this._bell(i*1.5,n+s*.055,.05,1.8,s%2?.4:-.4)):e==="v"?([880,1108.73,1318.51,1760].forEach((i,s)=>this._bell(i,n+s*.06,.08,3.8,-.2+s*.13)),this._tone(293.66,n,{type:"sine",gain:.06,dur:2.8,attack:.2,wet:!0})):e==="pinch"?(this._bell(1174.66,n,.11,3.4,.15),this._bell(1760,n+.08,.055,2.6,-.15)):e==="swipe"?(this._bell(987.77,n,.085,1.7,-.3),this._bell(1318.51,n+.075,.075,1.8,.3)):e==="memory"?[739.99,1108.73,1479.98].forEach((i,s)=>this._bell(i,n+s*.08,.075,3.8,0)):e==="star"?[1174.66,1479.98,1760,2349.32].forEach((i,s)=>this._bell(i,n+s*.045,.045,2.3,-.25+s*.16)):e==="night"&&(this._bell(587.33,n,.05,4.6,0),this._bell(739.99,n+.25,.045,4.4,.3),this._bell(880,n+.52,.04,4,-.3))}};var _t=Math.PI*2,R=(t,e)=>t+Math.random()*(e-t),Dt=t=>t[Math.random()*t.length|0],rr=(t,e,n)=>Math.max(e,Math.min(n,t)),Fr=["#ff8bcf","#ffb7df","#ffe0ef","#ff6fae","#e2a1ff","#ffd2c2"],ds=["#76ffe6","#6edcff","#b4a7ff","#e6ffff","#8fffe9","#ffdca3"],Cs=["#ffe3a1","#ffd079","#fff0c7","#ffbd68","#ffeaba"],f2=new Map;function iA(t){let e=f2.get(t);if(!e){let n=t.replace("#","");e=[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)],f2.set(t,e)}return e}function Sn(t,e){let n=iA(t);return`rgba(${n[0]},${n[1]},${n[2]},${e.toFixed(3)})`}function p2(t){if(!t)return null;let e=t.getContext("2d");if(!e)return null;let n=1,i=1,s=1,r=1,a=0,o=0,l="aurora",c="compact",h=0,u=0,d=1,p=620,g=[],_=[],v=[],m=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function y(){s=Math.min(window.devicePixelRatio||1,2),n=window.innerWidth,i=window.innerHeight,r=Math.min(n,i),a=n*.5,o=i*.44,t.width=Math.round(n*s),t.height=Math.round(i*s),e.setTransform(s,0,0,s,0,0)}y(),window.addEventListener("resize",y);let x=()=>rr(r/780,.56,1.22),T=f=>{g.length<p&&g.push(f)},I=f=>_.push({age:0,ellipse:.76,width:2.4,alpha:.8,...f}),D=f=>f*x();function L(f){T({kind:"petal",age:0,mode:"free",g:68,drag:1.25,rot:R(0,_t),vr:R(-3.4,3.4),glow:11,alpha:.9,...f})}function W(f){T({kind:"spark",age:0,mode:"free",g:16,drag:1.1,glow:12,alpha:.95,...f})}function b(f){T({kind:"flake",age:0,mode:"free",g:28,drag:.6,rot:R(0,_t),vr:R(-1.4,1.4),glow:12,alpha:.9,...f})}function E(f){T({kind:"streak",age:0,mode:"free",g:22,drag:.9,trail:3.2,glow:14,alpha:.92,...f})}function K(f){T({kind:"heart",age:0,mode:"free",g:-8,drag:.9,rot:R(-.4,.4),vr:R(-.6,.6),glow:18,alpha:.92,...f})}function se(f){T({kind:"bokeh",age:0,mode:"sway",g:-3,drag:.1,sway:R(8,24),freq:R(1,2.2),phase:R(0,_t),glow:0,alpha:.86,...f})}function he(f){T({kind:"star",age:0,mode:"free",g:24,drag:1,rot:R(0,_t),vr:R(-4,4),glow:16,alpha:.95,...f})}function z(){let f=x();if(l==="rose"){let N=R(5,12)*f;L({x:R(-30,n+30),y:R(-40,-12),vx:R(-18,18),vy:R(26,54),g:8,drag:.05,vr:R(-1.6,1.6),sway:R(12,34),freq:R(.7,1.5),phase:R(0,_t),size:N,life:15,col:Dt(Fr),alpha:R(.45,.82),glow:8}),Math.random()<.25&&K({x:R(n*.14,n*.86),y:R(i*.12,i*.8),vx:R(-6,6),vy:R(-15,-4),g:0,drag:.3,size:R(3,6.5)*f,life:R(2,4),col:"#ffacd9",alpha:.45,glow:8})}else if(l==="pine"){let N=R(2.3,5.2)*f;Math.random()<.7?b({x:R(-24,n+24),y:R(-32,-10),vx:R(-15,15),vy:R(20,46),g:5,drag:.02,vr:R(-1,1),sway:R(12,28),freq:R(.7,1.4),phase:R(0,_t),size:N,life:16,col:Dt(Cs),alpha:R(.5,.9)}):W({x:R(n*.1,n*.9),y:R(i*.18,i*.72),vx:R(-8,8),vy:R(-22,-8),g:-2,drag:.05,size:R(1.2,2.4)*f,life:R(2.4,4.6),col:Dt(Cs),alpha:.72})}else W({x:R(n*.05,n*.95),y:R(i*.12,i*.78),vx:R(-10,10),vy:R(-10,10),g:0,drag:.2,size:R(1,2.3)*f,life:R(1.2,2.8),col:Dt(ds),alpha:R(.35,.85),glow:9}),Math.random()<.14&&E({x:R(n*.15,n*.85),y:R(i*.12,i*.42),vx:R(90,190)*(Math.random()<.5?-1:1),vy:R(45,110),g:8,drag:.5,trail:4.8,size:R(1.2,2.2)*f,life:R(.7,1.3),col:Dt(ds),alpha:.55})}function X(f,N){let w=x();if(f==="OPEN_PALM"){for(let C=0;C<82;C++){let M=R(0,_t),O=R(70,340)*w;L({x:a+R(-10,10),y:o+R(-8,8),vx:Math.cos(M)*O,vy:Math.sin(M)*O-46*w,size:R(6.5,15)*w,life:R(1.25,2.3),col:Dt(Fr),alpha:.92})}for(let C=0;C<22;C++){let M=R(0,_t),O=R(55,240)*w;K({x:a,y:o,vx:Math.cos(M)*O,vy:Math.sin(M)*O-30,size:R(4,9.5)*w,life:R(1.2,2.1),col:Dt(["#ff99d1","#ffc4e4","#ffe5c2"])})}I({x:a,y:o,r0:r*.045,r1:r*.43,life:1.25,col:"#ff8ed2",width:3.2*w,alpha:.82}),I({x:a,y:o,r0:r*.07,r1:r*.3,life:.95,col:"#ffe0aa",width:1.6*w,alpha:.62})}else if(f==="FIST"){for(let C=0;C<74;C++){let M=r*R(.27,.54),O=R(0,_t),P=C%2?1:-1;L({mode:"whirl",cx:a,cy:o,r:M,a:O,va:R(2.7,5.2)*P,vr:-M/R(.8,1.12),ellipse:.76,size:R(5,13)*w,life:R(.84,1.12),col:Dt(Fr),shrink:!0,alpha:.94})}for(let C=0;C<16;C++){let M=r*R(.22,.42),O=R(0,_t);K({mode:"whirl",cx:a,cy:o,r:M,a:O,va:R(1.8,3.3),vr:-M/1,ellipse:.76,size:R(4,8)*w,life:1,col:"#ffc0e1",shrink:!0})}I({x:a,y:o,r0:r*.46,r1:r*.035,life:1.02,col:"#ff8ed2",width:2.6*w,alpha:.8})}else if(f==="BACK"){for(let C=0;C<90;C++){let M=r*R(.17,.47),O=R(0,_t);L({mode:"whirl",cx:a,cy:o,r:M,a:O,va:R(2.5,4.8),vr:R(.02,.085)*r,ellipse:.7,vx:0,vy:0,life:R(1.9,2.7),size:R(5,13)*w,col:Dt(Fr),alpha:.93})}for(let C=0;C<26;C++){let M=r*R(.14,.4),O=R(0,_t);W({mode:"whirl",cx:a,cy:o,r:M,a:O,va:R(3.2,5.6),vr:R(.02,.1)*r,ellipse:.7,size:R(1.5,3.4)*w,life:R(1.6,2.5),col:Dt(["#ffd6ec","#ffe5b8","#ffb3db"]),alpha:.9})}I({x:a,y:o,r0:r*.2,r1:r*.5,life:1.9,col:"#ff9bd8",width:1.8*w,alpha:.36})}else if(f==="V"){let C=r*.018,M=o-r*.018;K({x:a,y:M,vx:0,vy:-16,g:-3,drag:.2,size:r*.082,life:1.9,col:"#ff7fbe",alpha:.72,glow:36});for(let O=0;O<118;O++){let P=R(0,_t),$=16*Math.pow(Math.sin(P),3),ne=13*Math.cos(P)-5*Math.cos(2*P)-2*Math.cos(3*P)-Math.cos(4*P);L({x:a+$*C+R(-4,4),y:M-ne*C*1.02+R(-4,4),vx:R(-18,18),vy:R(-58,-18),g:-8,drag:.9,size:R(4.6,9.5)*w,life:R(1.5,2.6),col:Dt(Fr),alpha:.92})}for(let O=0;O<18;O++){let P=R(0,_t),$=16*Math.pow(Math.sin(P),3),ne=13*Math.cos(P)-5*Math.cos(2*P)-2*Math.cos(3*P)-Math.cos(4*P);K({x:a+$*C,y:M-ne*C*1.02,vx:R(-50,50),vy:R(-90,-20),size:R(4,9)*w,life:R(1.2,2.1),col:"#ffd4e8"})}I({x:a,y:M,r0:r*.05,r1:r*.39,life:1.2,col:"#ff98d3",width:2.2*w,alpha:.55})}else if(f==="PINCH"){for(let C=0;C<58;C++){let M=R(0,_t),O=r*R(.19,.32),P=r*R(.15,.25),$=a+Math.cos(M)*O,ne=o+Math.sin(M)*P;L({x:$,y:ne,vx:Math.cos(M)*R(35,160)*w,vy:Math.sin(M)*R(35,150)*w-24,size:R(4.6,10.5)*w,life:R(1.05,1.9),col:Dt(Fr),alpha:.9})}for(let C=0;C<12;C++){let M=R(0,_t);K({x:a+Math.cos(M)*r*.2,y:o+Math.sin(M)*r*.15,vx:Math.cos(M)*75*w,vy:Math.sin(M)*70*w-26,size:R(4,8)*w,life:R(1,1.7),col:"#ffc1e2"})}I({x:a,y:o,r0:r*.11,r1:r*.36,life:1.05,col:"#ffb6de",width:2.2*w,alpha:.6,ellipse:.69})}else if(f==="SWIPE"){let C=N.dir<0?-1:1;for(let M=0;M<68;M++){let O=C>0?R(-n*.26,n*.05):R(n*.95,n*1.26),P=R(i*.07,i*.9);L({x:O,y:P,vx:C*R(n*.34,n*.82),vy:R(-34,25),g:38,drag:.5,size:R(5,13)*w,life:R(1.05,2.1),col:Dt(Fr),alpha:.93})}for(let M=0;M<24;M++){let O=C>0?R(-n*.22,0):R(n,n*1.22),P=R(i*.15,i*.8);E({x:O,y:P,vx:C*R(n*.5,n*.95),vy:R(-28,20),g:10,drag:.4,trail:2.6,size:R(1.5,3.1)*w,life:R(.75,1.3),col:Dt(["#ffc8e5","#ffe9c9","#ff9bd4"]),alpha:.66})}}else if(f==="THEME"){for(let C=0;C<36;C++){let M=R(0,_t),O=R(35,160)*w;L({x:a,y:o,vx:Math.cos(M)*O,vy:Math.sin(M)*O-20,size:R(5,10)*w,life:R(1,1.8),col:Dt(Fr)})}I({x:a,y:o,r0:r*.05,r1:r*.31,life:1,col:"#ff9bd6",width:2.2*w,alpha:.65})}}function te(f,N,w,C,M){for(let O=0;O<C;O++){let P=R(0,_t),$=R(60,310)*M*Math.min(1.25,n/600);E({x:f,y:N,vx:Math.cos(P)*$,vy:Math.sin(P)*$-18,g:70,drag:1.18,trail:3.4,size:R(1,2.6)*M,life:R(.85,1.65),col:Dt(w),alpha:.95}),O%4===0&&W({x:f,y:N,vx:Math.cos(P)*$*.55,vy:Math.sin(P)*$*.55,g:30,drag:1,size:R(1.1,2.1)*M,life:R(.7,1.3),col:Dt(w)})}I({x:f,y:N,r0:r*.015,r1:r*.17,life:1,col:w[0],width:1.4*M,alpha:.52,ellipse:.88})}function ce(f,N){let w=x(),C=Math.min(1.3,Math.max(.8,n/700));if(f==="OPEN_PALM"){I({x:a,y:o,r0:r*.045,r1:r*.48,life:1.15,col:"#7dffe6",width:3.6*w,alpha:.86}),I({x:a,y:o,r0:r*.035,r1:r*.62,life:1.32,col:"#8dc8ff",width:2.4*w,alpha:.7,ellipse:.7}),I({x:a,y:o,r0:r*.08,r1:r*.76,life:1.55,col:"#c5a6ff",width:1.4*w,alpha:.5,ellipse:.64});for(let M=0;M<90;M++){let O=R(0,_t),P=R(70,370)*w*C;E({x:a,y:o,vx:Math.cos(O)*P,vy:Math.sin(O)*P,g:14,drag:1.2,trail:3.4,size:R(1,2.8)*w,life:R(.8,1.55),col:Dt(ds),alpha:.92})}for(let M=0;M<26;M++)W({x:a,y:o,vx:R(-60,60)*w,vy:R(-60,60)*w,g:0,drag:1.3,size:R(1,2.4)*w,life:R(.7,1.3),col:Dt(ds)})}else if(f==="FIST"){for(let M=0;M<78;M++){let O=r*R(.31,.6),P=R(0,_t),$=M%2?1:-1,ne={mode:"whirl",cx:a,cy:o,r:O,a:P,va:R(3,6.2)*$,vr:-O/R(.78,1.1),ellipse:.77,life:R(.8,1.1),col:Dt(ds),alpha:.9};M%3===0?W({...ne,size:R(1.4,2.8)*w}):E({...ne,prevX:a+Math.cos(P)*O,prevY:o+Math.sin(P)*O*.77,size:R(1.3,2.8)*w,trail:1.5,glow:12})}I({x:a,y:o,r0:r*.52,r1:r*.03,life:1.04,col:"#9af6ff",width:2.6*w,alpha:.8,ellipse:.78})}else if(f==="BACK"){for(let M=0;M<96;M++){let O=r*R(.19,.5),P=R(0,_t),$=R(2.8,4.9),ne={mode:"whirl",cx:a,cy:o,r:O,a:P,va:$,vr:R(.02,.08)*r,ellipse:.74,life:R(1.8,2.7),col:Dt(ds),alpha:.93,prevX:a+Math.cos(P)*O,prevY:o+Math.sin(P)*O*.74};M%5===0?W({...ne,va:$*1.4,size:R(1.4,3)*w,glow:14}):E({...ne,size:R(1.2,3)*w,trail:2.1,glow:14})}I({x:a,y:o,r0:r*.22,r1:r*.51,life:2.2,col:"#8deaff",width:1.5*w,alpha:.38,ellipse:.73})}else if(f==="V"){te(a-r*.22,o-r*.06,["#7dffe5","#8ce9ff","#c9fff8","#ffffff"],44,w),te(a+r*.22,o-r*.1,["#b7a5ff","#e2d5ff","#8fb8ff","#ffd8a8"],44,w),te(a,o-r*.25,["#e9ffff","#98e9ff","#ffe1a8"],34,w);for(let M=0;M<28;M++)E({x:a+R(-.24,.24)*r,y:o+r*.22,vx:R(-18,18),vy:R(-145,-65)*w,g:18,drag:.4,trail:3.8,size:R(1.1,2.4)*w,life:R(.9,1.7),col:Dt(ds),alpha:.68})}else if(f==="PINCH"){I({x:a,y:o,r0:r*.07,r1:r*.36,life:1.05,col:"#7dffe6",width:2.8*w,alpha:.8,ellipse:.64}),I({x:a,y:o,r0:r*.05,r1:r*.47,life:1.25,col:"#b4a7ff",width:1.8*w,alpha:.6,ellipse:.6});for(let M=0;M<44;M++){let O=M%3!==0,P=O?(Math.random()<.5?0:Math.PI)+R(-.14,.14):R(0,_t),$=R(90,370)*w*C;E({x:a,y:o,vx:Math.cos(P)*$,vy:Math.sin(P)*$,g:5,drag:1.5,trail:3.8,size:R(1.1,2.6)*w,life:R(.7,1.3),col:Dt(ds),alpha:.9})}for(let M=0;M<22;M++)W({x:a+R(-r*.17,r*.17),y:o+R(-r*.13,r*.13),vx:R(-50,50),vy:R(-50,50),g:0,drag:1.1,size:R(1,2.3)*w,life:R(.7,1.3),col:Dt(ds)})}else if(f==="SWIPE"){let M=N.dir<0?-1:1;v.push({kind:"aurora",age:0,life:.78,dir:M,phase:R(0,_t)}),v.push({kind:"aurora",age:-.08,life:.72,dir:M,phase:R(0,_t),alt:!0});for(let O=0;O<38;O++){let P=M>0?R(-n*.13,n*.08):R(n*.92,n*1.13),$=R(i*.2,i*.68);E({x:P,y:$,vx:M*R(n*.38,n*.78),vy:R(-34,34),g:4,drag:.4,trail:3.2,size:R(1.1,2.7)*w,life:R(.7,1.35),col:Dt(ds),alpha:.86})}}else if(f==="THEME"){I({x:a,y:o,r0:r*.05,r1:r*.38,life:1.15,col:"#7dffe6",width:2.4*w,alpha:.72});for(let M=0;M<24;M++){let O=R(0,_t),P=R(40,170)*w;W({x:a,y:o,vx:Math.cos(O)*P,vy:Math.sin(O)*P,g:0,drag:1.2,size:R(1,2.4)*w,life:R(.6,1.2),col:Dt(ds)})}}}function le(f,N){let w=x();if(f==="OPEN_PALM"){for(let C=0;C<62;C++){let M=R(0,_t),O=R(45,260)*w;W({x:a,y:o+r*.05,vx:Math.cos(M)*O,vy:Math.sin(M)*O-24,g:14,drag:1.25,size:R(1.5,3.6)*w,life:R(1.15,2.2),col:Dt(Cs),alpha:.93})}for(let C=0;C<30;C++){let M=R(0,_t),O=R(35,185)*w;b({x:a,y:o+r*.04,vx:Math.cos(M)*O,vy:Math.sin(M)*O-22,g:24,drag:1,size:R(3.5,8.5)*w,life:R(1.25,2.1),col:Dt(Cs),alpha:.9})}for(let C=0;C<9;C++)se({x:a+R(-.1,.1)*r,y:o+R(0,.15)*r,vx:R(-12,12),vy:R(-55,-24)*w,size:R(7,16)*w,life:R(1.4,2.4),col:"#ffd58a",alpha:.48,sway:R(7,18),freq:R(.8,1.4),phase:R(0,_t)});I({x:a,y:o,r0:r*.05,r1:r*.4,life:1.2,col:"#ffd27c",width:2.6*w,alpha:.68})}else if(f==="FIST"){for(let C=0;C<70;C++){let M=C%3!==0,O={mode:"sway",x:a+R(-.32,.32)*r,y:o-R(.03,.47)*r,vx:R(-12,12),vy:R(34,116)*w,g:58,sway:R(10,28),freq:R(1.4,2.8),phase:R(0,_t),life:R(1.35,2.65),col:Dt(Cs),alpha:.86};M?b({...O,size:R(3,7.2)*w}):W({...O,size:R(1.2,2.8)*w})}I({x:a,y:o,r0:r*.38,r1:r*.04,life:1.35,col:"#ffd27c",width:1.8*w,alpha:.5})}else if(f==="BACK"){for(let C=0;C<92;C++){let M=r*R(.18,.47),O=R(0,_t),P={mode:"whirl",cx:a,cy:o,r:M,a:O,va:R(2.4,4.5),vr:R(.02,.085)*r,ellipse:.66,life:R(1.9,2.7),col:Dt(Cs),alpha:.92};C%3===0?b({...P,size:R(3,7.5)*w}):C%3===1?he({...P,size:R(4,8.5)*w}):W({...P,size:R(1.4,3)*w})}I({x:a,y:o,r0:r*.22,r1:r*.5,life:2.1,col:"#ffdb8d",width:1.7*w,alpha:.4,ellipse:.67})}else if(f==="V"){for(let C=0;C<34;C++)se({x:a+R(-.26,.26)*r,y:o+R(.02,.29)*r,vx:R(-12,12),vy:-R(24,66)*w,g:-4,size:R(10,32)*w,life:R(2.6,3.9),col:Dt(["#ffd58a","#ffe2a1","#ffbf70","#fff0c7"]),alpha:R(.54,.84),sway:R(10,28),freq:R(.7,1.5),phase:R(0,_t)});for(let C=0;C<42;C++)he({x:a+R(-.27,.27)*r,y:o+R(-.02,.28)*r,vx:R(-16,16),vy:-R(24,78)*w,g:-4,drag:.2,size:R(2.4,5.8)*w,life:R(1.8,3.1),col:Dt(Cs),alpha:.88});I({x:a,y:o+r*.06,r0:r*.05,r1:r*.37,life:1.5,col:"#ffd27c",width:1.5*w,alpha:.45,ellipse:.64})}else if(f==="PINCH"){for(let C=0;C<70;C++){let M=R(0,_t),O=r*R(.05,.3),P=r*R(.04,.24),$=a+Math.cos(M)*O,ne=o+Math.sin(M)*P,be={x:$,y:ne,vx:Math.cos(M)*R(45,220)*w,vy:Math.sin(M)*R(45,220)*w-22,g:28,drag:1.1,size:R(3.2,7.2)*w,life:R(.95,1.8),col:Dt(Cs),alpha:.92};C%2===0?he({...be,size:R(4.2,8.4)*w}):W({...be,size:R(1.4,2.9)*w})}for(let C=0;C<10;C++)b({x:a+R(-.25,.25)*r,y:o+R(-.18,.18)*r,vx:R(-55,55)*w,vy:R(-70,20)*w,g:35,size:R(3,6)*w,life:R(1.2,2),col:"#ffe9b0"});I({x:a,y:o,r0:r*.11,r1:r*.34,life:1.05,col:"#ffd88c",width:2*w,alpha:.54,ellipse:.66})}else if(f==="SWIPE"){let C=N.dir<0?-1:1;v.push({kind:"pine",age:0,life:.95,dir:C,phase:R(0,_t)});for(let M=0;M<66;M++){let O=C>0?R(-n*.22,n*.04):R(n*.96,n*1.22),P=R(i*.08,i*.86),$={x:O,y:P,vx:C*R(n*.32,n*.76),vy:R(-38,18),g:18,drag:.48,size:R(2.2,5.2)*w,life:R(1.05,2),col:Dt(Cs),alpha:.9};M%3===0?he({...$,size:R(4,8)*w}):M%3===1?b({...$,size:R(3,6.5)*w}):W({...$,size:R(1.2,2.7)*w})}}else if(f==="THEME"){I({x:a,y:o,r0:r*.05,r1:r*.36,life:1.15,col:"#ffd27c",width:2.2*w,alpha:.65});for(let C=0;C<32;C++){let M=R(0,_t),O=R(35,160)*w;W({x:a,y:o,vx:Math.cos(M)*O,vy:Math.sin(M)*O,g:-4,drag:1.1,size:R(1.2,2.8)*w,life:R(1,1.9),col:Dt(Cs)})}}}function oe(f,N={}){m||(l==="rose"?X(f,N):l==="pine"?le(f,N):ce(f,N))}function ue(f,N,w){w&&(c=w),f=Math.min(Math.max(f,1e-4),.05),d=1/60/f,u+=f,m||(h-=f,h<=0&&c!=="intro"&&g.length<p-30&&(z(),c==="memory"?h=l==="aurora"?R(.25,.45):R(.16,.3):h=l==="rose"?R(.085,.14):l==="pine"?R(.09,.17):R(.11,.23)));for(let C=g.length-1;C>=0;C--){let M=g[C];M.prevX=M.x,M.prevY=M.y,M.age+=f;let O=Math.exp(-(M.drag||0)*f);M.mode==="whirl"?(M.r+=M.vr*f,M.a+=M.va*f,M.x=M.cx+Math.cos(M.a)*M.r,M.y=M.cy+Math.sin(M.a)*M.r*M.ellipse):(M.vy+=(M.g||0)*f,M.vx*=O,M.vy*=O,M.mode==="sway"?M.x+=(M.vx+Math.cos(M.age*M.freq+M.phase)*M.sway)*f:M.x+=M.vx*f,M.y+=M.vy*f),M.vr&&(M.rot=(M.rot||0)+M.vr*f),(M.age>=M.life||M.y>i+70||M.y<-110||M.x<-n*.35||M.x>n*1.35||M.mode==="whirl"&&M.r<=.3&&M.vr<0)&&g.splice(C,1)}for(let C=_.length-1;C>=0;C--){let M=_[C];M.age+=f,M.age>=M.life&&_.splice(C,1)}for(let C=v.length-1;C>=0;C--){let M=v[C];M.age+=f,M.age>=M.life&&v.splice(C,1)}}function me(f,N,w,C,M,O,P){e.save(),e.translate(f,N),e.rotate(C||0),e.scale(w/10,w/10),e.fillStyle=M,e.globalAlpha=O,e.shadowColor=M,e.shadowBlur=P||12,e.beginPath(),e.moveTo(0,4.5),e.bezierCurveTo(-10,-3,-6.5,-9.5,0,-4.5),e.bezierCurveTo(6.5,-9.5,10,-3,0,4.5),e.closePath(),e.fill(),e.restore()}function we(f,N,w){e.save(),e.translate(f.x,f.y),e.rotate(f.rot||0),e.scale(1,.72+.22*Math.sin((f.rot||0)*1.4)),e.fillStyle=f.col,e.globalAlpha=w,e.shadowColor=f.col,e.shadowBlur=f.glow||10,e.beginPath(),e.moveTo(0,-N),e.bezierCurveTo(N*.95,-N*.55,N*.78,N*.55,0,N),e.bezierCurveTo(-N*.78,N*.55,-N*.95,-N*.55,0,-N),e.fill(),e.globalAlpha=w*.55,e.fillStyle="#ffffff",e.beginPath(),e.ellipse(-N*.14,-N*.08,N*.2,N*.55,.24,0,_t),e.fill(),e.restore()}function Q(f,N,w,C,M,O,P){e.save(),e.translate(f,N),e.rotate(C||0),e.globalAlpha=O,e.strokeStyle=M,e.fillStyle=M,e.lineWidth=Math.max(.8,w*.22),e.lineCap="round",e.shadowColor=M,e.shadowBlur=P||12;for(let $=0;$<3;$++)e.rotate(Math.PI/3),e.beginPath(),e.moveTo(0,-w),e.lineTo(0,w),e.stroke(),e.beginPath(),e.moveTo(0,-w*.58),e.lineTo(-w*.3,-w*.86),e.moveTo(0,-w*.58),e.lineTo(w*.3,-w*.86),e.stroke();e.beginPath(),e.arc(0,0,w*.19,0,_t),e.fill(),e.restore()}function de(f,N,w,C,M,O,P){e.save(),e.translate(f,N),e.rotate(C||0),e.globalAlpha=O,e.fillStyle=M,e.shadowColor=M,e.shadowBlur=P||14,e.beginPath();for(let $=0;$<8;$++){let ne=$%2?w*.27:w,be=$*Math.PI/4;e.lineTo(Math.cos(be)*ne,Math.sin(be)*ne)}e.closePath(),e.fill(),e.restore()}function Te(){if(e.clearRect(0,0,n,i),!m){e.globalCompositeOperation="lighter";for(let f of _){let N=rr(f.age/f.life,0,1),w=1-Math.pow(1-N,2.1),C=f.r0+(f.r1-f.r0)*w,M=Math.sin(Math.min(1,N*2.8)*Math.PI/2)*Math.pow(1-N,1.25)*f.alpha;M<=.002||C<=0||(e.save(),e.strokeStyle=Sn(f.col,Math.max(0,M)),e.lineWidth=f.width*(.7+.5*(1-N)),e.shadowColor=f.col,e.shadowBlur=14,e.beginPath(),e.ellipse(f.x,f.y,C,C*f.ellipse,0,0,_t),e.stroke(),e.restore())}for(let f of v){let N=rr(f.age/f.life,0,1),w=Math.sin(Math.PI*N),C=f.dir,M=C>0?-n*.12+N*n*1.28:n*1.12-N*n*1.28,O=M-C*n*.48;if(!(w<=.01)){if(e.save(),e.globalAlpha=w,f.kind==="aurora"){let P=f.alt?["#b4a7ff","#e7d4ff"]:["#6dffe5","#78dcff","#c4b5ff"];for(let $=0;$<P.length;$++){let ne=i*(.42+(f.alt?.07:0)+$*(f.alt?-.018:.017));e.strokeStyle=P[$],e.lineCap="round",e.lineWidth=(f.alt?2.2:3.2)*(1-$*.22)*x(),e.shadowColor=P[$],e.shadowBlur=f.alt?14:26,e.globalAlpha=w*(f.alt?.55:.74)*(1-$*.21),e.beginPath();for(let be=0;be<=28;be++){let ie=O+(M-O)*be/28,rt=ne+Math.sin(ie/n*8.4+f.phase+$*1.5+N*5)*(f.alt?16:24)*Math.sin(be/28*Math.PI);be===0?e.moveTo(ie,rt):e.lineTo(ie,rt)}e.stroke()}}else if(f.kind==="pine")for(let P=0;P<3;P++){let $=i*(.44+(P-1)*.055);e.strokeStyle=["#ffe3a1","#ffc970","#fff1cd"][P],e.lineCap="round",e.lineWidth=(P===1?5:2.4)*x(),e.shadowColor="#ffd481",e.shadowBlur=P===1?22:12,e.globalAlpha=w*(P===1?.26:.48),e.beginPath();for(let ne=0;ne<=30;ne++){let be=O+(M-O)*ne/30,ie=$+Math.sin(be/n*10+f.phase+P*2.1+N*4)*22*Math.sin(ne/30*Math.PI);ne===0?e.moveTo(be,ie):e.lineTo(be,ie)}e.stroke()}e.restore()}}for(let f of g){let N=f.life-f.age,w=(f.alpha==null?1:f.alpha)*Math.min(1,f.age/.08)*Math.min(1,N/.35);if(w<=.002)continue;let C=f.size||4;if(f.shrink&&(C*=Math.max(.08,1-f.age/f.life*.86)),f.kind==="petal")e.globalCompositeOperation="source-over",drawPetal(f,C*(f.shrink?1:.88+.1*Math.sin(u*2+(f.rot||0))),w);else if(f.kind==="heart")e.globalCompositeOperation="source-over",drawHeart(f.x,f.y,C,f.rot||0,f.col,w,f.glow);else if(f.kind==="spark")e.globalCompositeOperation="lighter",e.save(),e.fillStyle=f.col,e.globalAlpha=w,e.shadowColor=f.col,e.shadowBlur=f.glow||12,e.beginPath(),e.arc(f.x,f.y,C,0,_t),e.fill(),e.restore();else if(f.kind==="flake")e.globalCompositeOperation="lighter",drawFlake(f.x,f.y,C,f.rot||0,f.col,w,f.glow);else if(f.kind==="star")e.globalCompositeOperation="lighter",drawStar(f.x,f.y,C,f.rot||0,f.col,w,f.glow);else if(f.kind==="streak"){e.globalCompositeOperation="lighter";let M=f.x-(f.prevX==null?f.x-(f.vx||0)*.016:f.prevX),O=f.y-(f.prevY==null?f.y-(f.vy||0)*.016:f.prevY),P=f.x-M*(f.trail||3),$=f.y-O*(f.trail||3),ne=e.createLinearGradient(P,$,f.x,f.y);ne.addColorStop(0,Sn(f.col,0)),ne.addColorStop(1,Sn(f.col,Math.min(1,w))),e.save(),e.globalAlpha=w,e.strokeStyle=ne,e.lineWidth=C,e.lineCap="round",e.shadowColor=f.col,e.shadowBlur=f.glow||14,e.beginPath(),e.moveTo(P,$),e.lineTo(f.x,f.y),e.stroke(),e.restore()}else if(f.kind==="bokeh"){e.globalCompositeOperation="lighter";let M=.78+.22*Math.sin(u*7+(f.phase||0)),O=e.createRadialGradient(f.x,f.y,0,f.x,f.y,C);O.addColorStop(0,Sn(f.col,Math.min(1,w*.95))),O.addColorStop(.26,Sn(f.col,w*.62)),O.addColorStop(.62,Sn(f.col,w*.24)),O.addColorStop(1,Sn(f.col,0)),e.save(),e.globalAlpha=M,e.fillStyle=O,e.beginPath(),e.arc(f.x,f.y,C,0,_t),e.fill(),e.restore()}}e.globalAlpha=1,e.shadowBlur=0,e.globalCompositeOperation="source-over"}}let De=new Map,Ne=(f,N)=>{let w=De.get(f);return w||(w=N(),De.set(f,w)),w};function qe(f,N){let w=document.createElement("canvas");return w.width=Math.ceil(f),w.height=Math.ceil(N),[w,w.getContext("2d")]}function Be(f){return Ne("glow|"+f,()=>{let[N,w]=qe(96,96),C=w.createRadialGradient(48,48,0,48,48,48);return C.addColorStop(0,Sn(f,1)),C.addColorStop(.12,Sn(f,1)),C.addColorStop(.25,Sn(f,.58)),C.addColorStop(.52,Sn(f,.19)),C.addColorStop(1,Sn(f,0)),w.fillStyle=C,w.fillRect(0,0,96,96),{cv:N}})}function Ze(f,N){let w=rr(Math.round((N??10)/2)*2,6,20);return Ne("petal|"+f+"|"+w,()=>{let M=28+w*2.2+5,[O,P]=qe(M*2+1,M*2+1),$=O.width/2;return P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=w,P.beginPath(),P.moveTo(0,-28),P.bezierCurveTo(28*.95,-28*.55,28*.78,28*.55,0,28),P.bezierCurveTo(-28*.78,28*.55,-28*.95,-28*.55,0,-28),P.fill(),P.shadowColor="transparent",P.shadowBlur=0,P.globalAlpha=.55,P.fillStyle="#ffffff",P.beginPath(),P.ellipse(-28*.14,-28*.08,28*.2,28*.55,.24,0,_t),P.fill(),P.restore(),{cv:O,half:$}})}function gt(f,N){let w=rr(Math.round((N??18)/2)*2,6,44);return Ne("heart|"+f+"|"+w,()=>{let M=24+w*2.15+6,[O,P]=qe(M*2+1,M*2+1),$=O.width/2,ne=24/10;return P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=w,P.beginPath(),P.moveTo(0,4.5*ne),P.bezierCurveTo(-10*ne,-3*ne,-6.5*ne,-9.5*ne,0,-4.5*ne),P.bezierCurveTo(6.5*ne,-9.5*ne,10*ne,-3*ne,0,4.5*ne),P.closePath(),P.fill(),P.restore(),{cv:O,half:$}})}function j(f,N){let w=rr(Math.round((N??12)/2)*2,6,22);return Ne("flake|"+f+"|"+w,()=>{let M=24+w*2.2+8,[O,P]=qe(M*2+1,M*2+1),$=O.width/2;P.save(),P.translate($,$),P.strokeStyle=f,P.fillStyle=f,P.lineWidth=Math.max(.8,24*.22),P.lineCap="round",P.shadowColor=f,P.shadowBlur=w;for(let ne=0;ne<3;ne++)P.rotate(Math.PI/3),P.beginPath(),P.moveTo(0,-24),P.lineTo(0,24),P.stroke(),P.beginPath(),P.moveTo(0,-24*.58),P.lineTo(-24*.3,-24*.86),P.moveTo(0,-24*.58),P.lineTo(24*.3,-24*.86),P.stroke();return P.beginPath(),P.arc(0,0,24*.19,0,_t),P.fill(),P.restore(),{cv:O,half:$}})}function mn(f,N){let w=rr(Math.round((N??16)/2)*2,6,22);return Ne("star|"+f+"|"+w,()=>{let M=20+w*2.2+6,[O,P]=qe(M*2+1,M*2+1),$=O.width/2;P.save(),P.translate($,$),P.fillStyle=f,P.shadowColor=f,P.shadowBlur=w,P.beginPath();for(let ne=0;ne<8;ne++){let be=ne%2?5.4:20,ie=ne*Math.PI/4;P.lineTo(Math.cos(ie)*be,Math.sin(ie)*be)}return P.closePath(),P.fill(),P.restore(),{cv:O,half:$}})}function Ve(f){return Ne("bokeh|"+f,()=>{let[N,w]=qe(128,128),C=w.createRadialGradient(64,64,0,64,64,64);return C.addColorStop(0,Sn(f,.95)),C.addColorStop(.26,Sn(f,.62)),C.addColorStop(.62,Sn(f,.24)),C.addColorStop(1,Sn(f,0)),w.fillStyle=C,w.fillRect(0,0,128,128),{cv:N}})}function et(f,N){let w=Math.max(8,Math.round((N??14)/2)*2);return Ne("streak|"+f+"|"+w,()=>{let O=Math.ceil(w*2.4+1.8+7),P=Math.ceil(1.8+w*4.8+12),[$,ne]=qe(48+O*2,P),be=P/2,ie=ne.createLinearGradient(O,be,O+48,be);return ie.addColorStop(0,Sn(f,0)),ie.addColorStop(1,Sn(f,1)),ne.strokeStyle=ie,ne.lineWidth=1.8,ne.lineCap="round",ne.shadowColor=f,ne.shadowBlur=w,ne.beginPath(),ne.moveTo(O,be),ne.lineTo(O+48,be),ne.stroke(),{cv:$,head:O+48,cy:be,w:$.width,h:$.height,len:48}})}function Ue(){if(e.globalAlpha=1,e.shadowBlur=0,e.globalCompositeOperation="source-over",e.clearRect(0,0,n,i),!m){e.globalCompositeOperation="lighter";for(let f of _){let N=rr(f.age/f.life,0,1),w=1-Math.pow(1-N,2.1),C=f.r0+(f.r1-f.r0)*w,M=Math.sin(Math.min(1,N*2.8)*Math.PI/2)*Math.pow(1-N,1.25)*f.alpha;if(M<=.002||C<=0)continue;let O=f.width*(.7+.5*(1-N));e.save(),e.beginPath(),e.ellipse(f.x,f.y,C,C*f.ellipse,0,0,_t),e.lineWidth=O*5.2,e.strokeStyle=Sn(f.col,Math.max(0,M*.16)),e.stroke(),e.lineWidth=O*2.4,e.strokeStyle=Sn(f.col,Math.max(0,M*.32)),e.stroke(),e.lineWidth=O,e.strokeStyle=Sn(f.col,Math.max(0,M)),e.stroke(),e.restore()}for(let f of v){let N=rr(f.age/f.life,0,1),w=Math.sin(Math.PI*N),C=f.dir,M=C>0?-n*.12+N*n*1.28:n*1.12-N*n*1.28,O=M-C*n*.48;if(!(w<=.01)){if(e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round",f.kind==="aurora"){let P=f.alt?["#b4a7ff","#ecd7ff"]:["#6dffe5","#78dcff","#c4b5ff"];for(let $=0;$<P.length;$++){let ne=i*(.42+(f.alt?.07:0)+$*(f.alt?-.018:.017)),be=(f.alt?2.2:3.2)*(1-$*.22)*x(),ie=w*(f.alt?.55:.74)*(1-$*.21);e.strokeStyle=P[$],e.beginPath();for(let rt=0;rt<=28;rt++){let ze=O+(M-O)*rt/28,tt=ne+Math.sin(ze/n*8.4+f.phase+$*1.5+N*5)*(f.alt?16:24)*Math.sin(rt/28*Math.PI);rt===0?e.moveTo(ze,tt):e.lineTo(ze,tt)}e.globalAlpha=ie*.14,e.lineWidth=be*7,e.stroke(),e.globalAlpha=ie*.3,e.lineWidth=be*3,e.stroke(),e.globalAlpha=ie,e.lineWidth=be,e.stroke()}}else if(f.kind==="pine")for(let P=0;P<3;P++){let $=i*(.44+(P-1)*.055),ne=(P===1?5:2.4)*x(),be=w*(P===1?.26:.48);e.strokeStyle=["#ffe3a1","#ffc970","#fff1cd"][P],e.beginPath();for(let ie=0;ie<=30;ie++){let rt=O+(M-O)*ie/30,ze=$+Math.sin(rt/n*10+f.phase+P*2.1+N*4)*22*Math.sin(ie/30*Math.PI);ie===0?e.moveTo(rt,ze):e.lineTo(rt,ze)}e.globalAlpha=be*.16,e.lineWidth=ne*6,e.stroke(),e.globalAlpha=be*.32,e.lineWidth=ne*2.6,e.stroke(),e.globalAlpha=be,e.lineWidth=ne,e.stroke()}e.restore()}}for(let f of g){let N=f.life-f.age,w=(f.alpha==null?1:f.alpha)*Math.min(1,f.age/.08)*Math.min(1,N/.35);if(w<=.002)continue;let C=f.size||4;f.shrink&&(C*=Math.max(.08,1-f.age/f.life*.86));let M=f.rot||0;if(f.kind==="petal"){let O=Ze(f.col,f.glow),P=C*(f.shrink?1:.88+.1*Math.sin(u*2+M));e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=w,e.translate(f.x,f.y),e.rotate(M),e.scale(P/28,P/28*(.72+.22*Math.sin(M*1.4))),e.drawImage(O.cv,-O.half,-O.half),e.restore()}else if(f.kind==="heart"){let O=gt(f.col,f.glow);e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=w,e.translate(f.x,f.y),e.rotate(M),e.scale(C/24,C/24),e.drawImage(O.cv,-O.half,-O.half),e.restore()}else if(f.kind==="spark"){let O=Be(f.col),P=C+(f.glow==null?12:f.glow)*2.15;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=w,e.drawImage(O.cv,f.x-P,f.y-P,P*2,P*2),e.restore()}else if(f.kind==="flake"){let O=j(f.col,f.glow);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=w,e.translate(f.x,f.y),e.rotate(M),e.scale(C/24,C/24),e.drawImage(O.cv,-O.half,-O.half),e.restore()}else if(f.kind==="star"){let O=mn(f.col,f.glow);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=w,e.translate(f.x,f.y),e.rotate(M),e.scale(C/20,C/20),e.drawImage(O.cv,-O.half,-O.half),e.restore()}else if(f.kind==="streak"){let O=f.x-(f.prevX==null?f.x-(f.vx||0)*.016:f.prevX),P=f.y-(f.prevY==null?f.y-(f.vy||0)*.016:f.prevY),$=Math.hypot(O,P)*(f.trail||3)*d;if($<.05||f.col==null)continue;let ne=et(f.col,f.glow),be=$/ne.len,ie=Math.max(.65,C/1.8);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=w,e.translate(f.x,f.y),e.rotate(Math.atan2(P,O)),e.drawImage(ne.cv,-ne.head*be,-ne.cy*ie,ne.w*be,ne.h*ie),e.restore()}else if(f.kind==="bokeh"){let O=Ve(f.col),P=.78+.22*Math.sin(u*7+(f.phase||0));e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=w*P,e.drawImage(O.cv,f.x-C,f.y-C,C*2,C*2),e.restore()}}e.globalAlpha=1,e.globalCompositeOperation="source-over"}}function zt(f){l=f==="rose"||f==="pine"?f:"aurora"}function ct(){g.length=0,_.length=0,v.length=0,y()}window.addEventListener("resize",ct);function A(){g.length=0,_.length=0,v.length=0}return{setTheme:zt,gesture:oe,update:ue,render:Ue,clear:A,get theme(){return l},get counts(){return{particles:g.length,rings:_.length,sweeps:v.length}}}}var xt=t=>document.getElementById(t),Kl=(t,e,n)=>Math.max(e,Math.min(n,t)),sA=8.8,rA="noel-xingyuan-christmas-wlx",kr="photos",Ou=[{en:`Dear wlx, may your Christmas
be filled with joy, happiness,
and warm holiday cheer.`,subEn:"A season of peace, love, and beautiful memories.",zh:`\u4EB2\u7231\u7684 wlx\uFF0C
\u613F\u4F60\u7684\u5723\u8BDE\uFF0C\u76C8\u6EE1\u559C\u60A6\u3001\u5E78\u798F
\u4E0E\u6E29\u6696\u7684\u8282\u65E5\u795D\u798F\u3002`,subZh:"\u613F\u5E73\u5B89\u3001\u7231\u4E0E\u7F8E\u597D\u7684\u56DE\u5FC6\uFF0C\u966A\u4F60\u5EA6\u8FC7\u6574\u4E2A\u51AC\u5929\u3002"},{en:`Wishing you a home full of laughter,
a heart full of light,
and a night full of magic.`,subEn:"Merry Christmas, and a thousand little reasons to smile.",zh:`\u613F\u4F60\u5C4B\u4E2D\u6709\u6B22\u7B11\uFF0C\u5FC3\u4E2D\u6709\u5149\u8292\uFF0C
\u4ECA\u591C\u6709\u9B54\u6CD5\u3002`,subZh:"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u613F\u4F60\u62E5\u6709\u4E00\u5343\u4E2A\u5FAE\u7B11\u7684\u7406\u7531\u3002"},{en:`May the warmth of this season
stay with you long after
the lights have faded.`,subEn:"Peace in your heart, love in your home, and light on every road ahead.",zh:`\u613F\u8FD9\u4E2A\u5B63\u8282\u7684\u6E29\u6696\uFF0C
\u5728\u706F\u706B\u6563\u53BB\u4E4B\u540E\uFF0C
\u4F9D\u7136\u4E0E\u4F60\u76F8\u968F\u3002`,subZh:"\u5FC3\u6709\u5B89\u5B81\uFF0C\u5BB6\u6709\u6E29\u6696\uFF0C\u524D\u8DEF\u6709\u5149\u3002"},{en:`Here\u2019s to snowy evenings,
golden lights, and the people
who make winter feel like home.`,subEn:"Thank you for being one of them.",zh:`\u656C\u96EA\u591C\u3001\u6696\u706F\uFF0C
\u548C\u5728\u5BD2\u51AC\u91CC\u8BA9\u4F60
\u89C9\u5F97\u50CF\u5BB6\u7684\u4EBA\u3002`,subZh:"\u8C22\u8C22\u4F60\uFF0C\u4E5F\u662F\u5176\u4E2D\u4E4B\u4E00\u3002"},{en:`May this Christmas be gentle
with your heart, and generous
with your dreams.`,subEn:"A little magic, a lot of memories.",zh:`\u613F\u8FD9\u4E2A\u5723\u8BDE\u6E29\u67D4\u4EE5\u5F85\u4F60\u7684\u5FC3\uFF0C
\u6177\u6168\u6210\u5168\u4F60\u7684\u68A6\u3002`,subZh:"\u4E00\u70B9\u9B54\u6CD5\uFF0C\u8BB8\u591A\u56DE\u5FC6\u3002"},{en:`Wishing you the quiet joy
of a candlelit room and the bright
laughter of the ones you love.`,subEn:"May your days be merry, and your nights be bright.",zh:`\u613F\u4F60\u4EAB\u6709\u70DB\u5149\u822C\u7684\u5B81\u9759\u559C\u60A6\uFF0C
\u4E5F\u62E5\u6709\u6240\u7231\u4E4B\u4EBA\u7684\u660E\u4EAE\u7B11\u58F0\u3002`,subZh:"\u613F\u4F60\u767D\u65E5\u6B22\u559C\uFF0C\u591C\u665A\u660E\u6717\u3002"},{en:`Stars above, snow below,
and peace within.
Merry Christmas to you
and all you hold dear.`,subEn:"From our little corner of the winter sky.",zh:`\u4E0A\u6709\u661F\u8FB0\uFF0C\u4E0B\u6709\u98DE\u96EA\uFF0C
\u5FC3\u4E2D\u5B89\u7136\u3002
\u613F\u4F60\u4E0E\u6240\u7231\uFF0C\u5723\u8BDE\u5FEB\u4E50\u3002`,subZh:"\u6765\u81EA\u51AC\u65E5\u5929\u7A7A\u7684\u4E00\u89D2\u3002"},{en:`May the new year find you rested, loved,
and a little closer to everything
you hope for.`,subEn:"Warm wishes from NOEL \xB7 \u661F\u613F\u5723\u8BDE.",zh:`\u613F\u65B0\u5E74\u5230\u6765\u65F6\uFF0C\u4F60\u5DF2\u4F11\u606F\u59A5\u5F53\uFF0C
\u88AB\u7231\u5305\u56F4\uFF0C
\u79BB\u6240\u671F\u76FC\u7684\u66F4\u8FD1\u4E00\u6B65\u3002`,subZh:"\u6765\u81EA NOEL \xB7 \u661F\u613F\u5723\u8BDE \u7684\u6E29\u6696\u795D\u613F\u3002"}],aA=[{title:"Warm Wishes",cls:"dark",style:{left:"4.2%",top:"17%","--r":"-8deg","--d":"0.05s"}},{title:"Cozy Moments",cls:"light",style:{right:"3.6%",top:"14%","--r":"6deg","--d":"0.18s"}},{title:"Peace & Love",cls:"dark",style:{left:"1.4%",top:"39%","--r":"-6deg","--d":"0.32s"}},{title:"Holiday Cheer",cls:"dark",style:{right:"2%",top:"37.5%","--r":"7deg","--d":"0.46s"}},{title:"Home for Christmas",cls:"dark",style:{right:"7.5%",top:"60%","--r":"-8deg","--d":"0.6s"}},{title:"Winter Stars",cls:"dark",style:{left:"16%",bottom:"11%","--r":"-7deg","--d":"0.74s"}},{title:"Season of Peace",cls:"light",style:{right:"18.5%",bottom:"8%","--r":"8deg","--d":"0.88s"}},{title:"For wlx",cls:"light",style:{left:"6.2%",bottom:"29.5%","--r":"-4deg","--d":"1.02s"}}],H={mode:"intro",introT:0,introStart:0,startedAt:performance.now(),turbo:!1,selected:-1,memoryIndex:0,memoryZoom:1,wishIndex:0,lang:"en",theme:"aurora",camState:"off",modalOpen:!1,welcomed:!1,wishTimer:0,toastTimer:0};function oA(){let t=xt("forest"),e="http://www.w3.org/2000/svg",n=(()=>{let a=20261225;return()=>(a=a*1664525+1013904223>>>0,a/4294967296)})();t.innerHTML="";let i=document.createElementNS(e,"defs");i.innerHTML=`
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`,t.appendChild(i);function s(a,o,l,c,h,u,d){let p="";for(let _=0;_<h;_++){let v=(_+.3+n()*.5)/h*1980-30,m=o+n()*(l-o),y=m*c*(.8+n()*.4),x=a+n()*12;p+=`M${(v-y*.11).toFixed(1)},${x.toFixed(1)} `,p+=`L${(v-y*.3).toFixed(1)},${(x-m*.26).toFixed(1)} L${(v-y*.17).toFixed(1)},${(x-m*.28).toFixed(1)} `,p+=`L${(v-y*.44).toFixed(1)},${(x-m*.54).toFixed(1)} L${(v-y*.25).toFixed(1)},${(x-m*.56).toFixed(1)} `,p+=`L${(v-y*.58).toFixed(1)},${(x-m*.84).toFixed(1)} L${(v-y*.22).toFixed(1)},${(x-m*.79).toFixed(1)} `,p+=`L${v.toFixed(1)},${(x-m).toFixed(1)} `,p+=`L${(v+y*.22).toFixed(1)},${(x-m*.79).toFixed(1)} L${(v+y*.58).toFixed(1)},${(x-m*.84).toFixed(1)} `,p+=`L${(v+y*.25).toFixed(1)},${(x-m*.56).toFixed(1)} L${(v+y*.44).toFixed(1)},${(x-m*.54).toFixed(1)} `,p+=`L${(v+y*.17).toFixed(1)},${(x-m*.28).toFixed(1)} L${(v+y*.3).toFixed(1)},${(x-m*.26).toFixed(1)} `,p+=`L${(v+y*.11).toFixed(1)},${x.toFixed(1)} Z `}let g=document.createElementNS(e,"path");g.setAttribute("d",p),g.setAttribute("fill",u),g.setAttribute("opacity",String(d)),t.appendChild(g)}s(312,60,135,.52,52,"url(#pineFar)",.78);let r=document.createElementNS(e,"rect");r.setAttribute("x","-10"),r.setAttribute("y","270"),r.setAttribute("width","1940"),r.setAttribute("height","95"),r.setAttribute("fill","url(#forestMist)"),t.appendChild(r),s(365,110,250,.56,26,"url(#pineNear)",.95)}function gm(){return new Promise((t,e)=>{if(!("indexedDB"in window)){e(new Error("no-idb"));return}let n=indexedDB.open(rA,1);n.onupgradeneeded=()=>{let i=n.result;i.objectStoreNames.contains(kr)||i.createObjectStore(kr,{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}async function lA(){let t=await gm();return await new Promise((e,n)=>{let i=t.transaction(kr,"readonly"),s=i.objectStore(kr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>n(s.error),i.oncomplete=()=>t.close()})}async function cA(t){let e=await gm();return await new Promise((n,i)=>{let s=e.transaction(kr,"readwrite");s.objectStore(kr).put(t),s.oncomplete=()=>{e.close(),n()},s.onerror=()=>{e.close(),i(s.error)}})}async function hA(){let t=await gm();return await new Promise((e,n)=>{let i=t.transaction(kr,"readwrite");i.objectStore(kr).clear(),i.oncomplete=()=>{t.close(),e()},i.onerror=()=>{t.close(),n(i.error)}})}var uA=xt("scene"),dA=xt("camVideo"),fA=xt("camOverlay"),Yi=xt("cameraCard"),ri=xt("camEnable"),Ta=xt("camStatus"),ji=xt("handStatus"),kC=xt("camProgress"),pA=xt("camProgressFill"),ar=xt("gestureChip"),vm=xt("scriptTitle"),_m=xt("scriptTitleSpan"),dm=xt("introWhisper"),mA=xt("wishOverlay"),gA=xt("wishCards"),ko=xt("wishText"),vA=xt("wishMain"),_A=xt("wishSub"),xA=xt("modeName"),yA=xt("modeSub"),MA=xt("expVal"),bA=xt("expFill"),SA=xt("memCount"),Yl=xt("dock"),fm=xt("toast"),zo=xt("helpModal"),Fu=xt("fileInput"),Bo=xt("btnSound"),xm=xt("themeSwitch");oA();for(let t of aA){let e=document.createElement("div");e.className=`wc ${t.cls}`,e.textContent=t.title;for(let[n,i]of Object.entries(t.style))e.style.setProperty(n,i);gA.appendChild(e)}var Ae=null;try{Ae=Dg(uA)}catch(t){throw console.error("[NOEL] WebGL init failed",t),Xn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6CA1\u80FD\u5F00\u542F WebGL\uFF0C\u8BF7\u6362\u7528\u6700\u65B0\u7248 Chrome / Edge \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002",8e3),t}var Ni=p2(xt("fxCanvas"));window.__NOEL__={tree:Ae,App:H,classifyLandmarks:um,themeFX:Ni};function g2(){if(!window.__NOEL__)return;let t=wh(yl()),e=Eh(t);window.__NOEL__.device=t,window.__NOEL__.framing=e}g2();window.addEventListener("resize",g2);var Ln=new Uu,ei=null;try{ei=new Nu({video:dA,overlay:fA,onLabel:RA,onGesture:(t,e)=>Br(t,e),onStatus:x2,onHand:PA,onError:LA,onPreload:CA})}catch(t){console.warn("[NOEL] gesture controller unavailable",t)}ei&&(window.__NOEL__.gesture=ei);function Xn(t,e=2600){fm.textContent=t,fm.classList.add("show"),clearTimeout(H.toastTimer),H.toastTimer=setTimeout(()=>fm.classList.remove("show"),e)}var ym=(()=>{let t=new Set;return(e,n,i)=>{t.has(e)||(t.add(e),Xn(n,i))}})(),wa={name:"",sub:"",pct:-1};function v2(){let t="COMPACT MODE",e="";if(H.mode==="galaxy")if(H.turbo)t="TURBO SPIN",e="";else{t="GALAXY MODE";let i=Ae.getExpansion();i<.3?e="Energy Charge":i<.985?e="Magic Explosion":e=""}else H.mode==="memory"?t="MEMORY MODE":H.mode==="greeting"&&(t="GREETING MODE",e=H.lang==="zh"?"\u661F\u613F\u795D\u798F":"Warm Wishes");t!==wa.name&&(xA.textContent=t,wa.name=t),e!==wa.sub&&(yA.textContent=e,wa.sub=e);let n=Math.round(Kl(Ae.getExpansion(),0,1)*100);n!==wa.pct&&(wa.pct=n,MA.textContent=`${n}%`,bA.style.width=`${n}%`)}function Ei(){if(H.mode==="galaxy")Yl.innerHTML=`
      <button type="button" data-dock="gather" class="primary" title="\u63E1\u62F3\u6536\u62E2\u6210\u6811 (2)"><span class="ico">\u270A</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6 (5)"><span class="ico">\u25A7</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="\u624B\u80CC\u7FFB\u8F6C\uFF0C\u8BA9\u6781\u5149\u65CB\u96EA (3)"><span class="ico">\u{1F91A}</span> Stir the snow</button>`;else if(H.mode==="memory"){let t=Ae.getPhotoCount(),e=Kl(H.selected+1,1,Math.max(1,t));Yl.innerHTML=`
      <button type="button" data-dock="prev" class="circle-btn" aria-label="\u4E0A\u4E00\u5F20\u8BB0\u5FC6">\u2039</button>
      <span class="counter"><span class="num">${e} / ${t}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="\u4E0B\u4E00\u5F20\u8BB0\u5FC6">\u203A</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="\u7F29\u5C0F\u7167\u7247" title="\u7F29\u5C0F (\u6EDA\u8F6E)">\u2212</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="\u653E\u5927\u7167\u7247" title="\u653E\u5927 (\u6EDA\u8F6E)">\uFF0B</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="\u5173\u95ED\u8BB0\u5FC6" title="\u5173\u95ED\u8BB0\u5FC6 (Esc)">\xD7</button>`}else if(H.mode==="greeting"){let t=H.lang==="en"?"\u4E2D\u6587":"EN";Yl.innerHTML=`
      <span class="hint"><b>V</b> / \u6325\u624B \xB7 \u6362\u4E00\u53E5\u795D\u798F</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="\u4E0A\u4E00\u53E5\u795D\u798F">\u2039</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="\u4E0B\u4E00\u53E5\u795D\u798F">\u203A</button>
      <button type="button" data-dock="lang" class="lang" title="\u5207\u6362\u663E\u793A\u8BED\u8A00">${t}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="\u63E1\u62F3\u6216\u5F20\u5F00\u624B\u638C\u9000\u51FA (Esc)">\u2715 Exit greeting</button>`}else Yl.innerHTML=""}Yl.addEventListener("click",t=>{let e=t.target.closest("button[data-dock]");if(!e)return;let n=e.dataset.dock;n==="gather"?bm():n==="open-memory"?Sm():n==="prev"?Zl(-1):n==="next"?Zl(1):n==="zoom-in"?pm(.12):n==="zoom-out"?pm(-.12):n==="close-memory"?Bu("galaxy"):n==="wish-prev"?Aa(-1):n==="wish-next"?Aa(1):n==="lang"?wA():n==="exit-greeting"?jl():n==="back"&&_2()});function Mm(t=!1){let e=Ou[H.wishIndex%Ou.length];mA.classList.toggle("zh",H.lang==="zh"),vA.textContent=H.lang==="zh"?e.zh:e.en,_A.textContent=H.lang==="zh"?e.subZh:e.subEn,ko.classList.remove("in"),ko.offsetWidth,clearTimeout(H.wishTimer),H.wishTimer=setTimeout(()=>ko.classList.add("in"),t?550:120)}function EA(){H.mode==="intro"||H.mode==="greeting"||(H.turbo=!1,Ae&&(Ae.state.turbo=!1),H.selected=-1,H.mode="greeting",Ae.setSelected(-1),Ae.setMode("greeting"),document.body.dataset.mode="greeting",Mm(!0),Ei(),Ae.pulse(.3),Ln.chime("v"),ym("greeting","\u{1F48C} \u795D\u798F\u6A21\u5F0F \xB7 \u518D\u6BD4\u4E00\u6B21 V\u3001\u6325\u6325\u624B\uFF0C\u6216\u70B9 \u2039 \u203A \u6362\u4E00\u53E5\u795D\u798F",3200))}function jl(){H.mode==="greeting"&&(H.mode="compact",document.body.dataset.mode="compact",ko.classList.remove("in"),clearTimeout(H.wishTimer),Ae.setMode("compact"),Ei(),Ln.chime("fist"))}function Aa(t=1){H.mode==="greeting"&&(H.wishIndex=(H.wishIndex+t+Ou.length)%Ou.length,Mm(!1),Ln.chime("swipe"))}function wA(){H.lang=H.lang==="en"?"zh":"en",Mm(!1),Ei(),Ln.chime("pinch")}function TA(){H.mode==="compact"&&(H.turbo=!1,Ae.state.turbo=!1,H.mode="galaxy",document.body.dataset.mode="galaxy",Ae.setMode("galaxy"),Ae.pulse(.25),Ei(),Ln.chime("open"),ym("galaxy","\u2728 \u661F\u6CB3\u76DB\u653E \xB7 \u63E1\u62F3\u6536\u62E2\u6210\u6811\uFF0C\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",3e3))}function bm(){if(H.mode==="greeting"){jl();return}if(H.mode==="compact"){Ae.pulse(.2);return}H.mode==="memory"&&(Ae.setSelected(-1),H.selected=-1,H.memoryZoom=1,Ae.state.memoryZoom=1),H.turbo=!1,Ae.state.turbo=!1,H.mode="compact",document.body.dataset.mode="compact",Ae.setMode("compact"),Ei(),Ae.pulse(.3),Ln.chime("fist")}function _2(){H.mode==="intro"||H.mode==="greeting"||H.mode==="memory"||(H.mode==="compact"&&(H.mode="galaxy",document.body.dataset.mode="galaxy",Ae.setMode("galaxy")),H.turbo=!0,Ae.state.turbo=!0,Ei(),Ae.pulse(.45),Ln.chime("back"),ym("turbo","\u2744 \u624B\u80CC\u7FFB\u8F6C \xB7 \u6781\u5149\u65CB\u96EA Turbo Spin\uFF0C\u518D\u5F20\u5F00\u624B\u638C\u5C31\u80FD\u505C\u4E0B",3e3))}function Sm(t){if(H.mode==="intro")return;let e=Ae.getPhotoCount();if(!e){Xn("\u8FD8\u6CA1\u6709\u8BB0\u5FC6\u7167\u7247 \u2014 \u70B9\u53F3\u4E0B\u89D2 Upload photos \u6302\u4E0A\u4F60\u7684\u7B2C\u4E00\u5F20\u7167\u7247\u5427");return}H.mode==="greeting"&&(H.mode="compact",document.body.dataset.mode="compact",ko.classList.remove("in"),clearTimeout(H.wishTimer),Ae.setMode("compact"));let n=typeof t=="number"?t:H.memoryIndex%e;n=(n%e+e)%e,H.selected=n,H.mode="memory",H.turbo=!1,Ae.state.turbo=!1,H.memoryZoom=1,Ae.state.memoryZoom=1,document.body.dataset.mode="memory",Ae.setMode("memory"),Ae.setSelected(n),H.memoryIndex=(n+1)%e,Ae.pulse(.28),Ei(),Ln.chime("memory")}function Bu(t="galaxy"){H.mode==="memory"&&(Ae.setSelected(-1),H.selected=-1,H.memoryZoom=1,Ae.state.memoryZoom=1,H.mode=t,document.body.dataset.mode=t,Ae.setMode(t),Ei(),Ln.chime("swipe"))}function Zl(t=1){if(H.mode!=="memory")return;let e=Ae.getPhotoCount();if(!e)return;let n=((H.selected+t)%e+e)%e;H.selected=n,H.memoryZoom=1,Ae.state.memoryZoom=1,Ae.setSelected(n),H.memoryIndex=(n+1)%e,Ae.pulse(.22),Ei(),Ln.chime("swipe")}function pm(t){H.mode==="memory"&&(H.memoryZoom=Kl((H.memoryZoom||1)+t,.72,1.45),Ae.state.memoryZoom=H.memoryZoom)}function AA(t=1){H.mode==="intro"||H.modalOpen||(H.mode==="greeting"?Aa(t):H.mode==="memory"?Zl(t):(H.mode==="compact"||H.mode==="galaxy")&&Sm())}var mm={};function Br(t,e={}){if(H.mode==="intro"||H.modalOpen)return;let n=performance.now(),i={OPEN_PALM:520,FIST:520,BACK:620,V:620,PINCH:520,SWIPE:420}[t]??450;n-(mm[t]||0)<i||(mm[t]=n,t==="OPEN_PALM"?H.mode==="compact"?TA():H.mode==="memory"?Bu("galaxy"):H.mode==="greeting"?jl():H.mode==="galaxy"&&(H.turbo?(H.turbo=!1,Ae.state.turbo=!1,Ae.pulse(.2),Ei()):Ae.pulse(.18)):t==="FIST"?H.mode==="greeting"?jl():H.mode==="memory"?(Ae.setSelected(-1),H.selected=-1,H.memoryZoom=1,Ae.state.memoryZoom=1,H.mode="compact",document.body.dataset.mode="compact",Ae.setMode("compact"),Ei(),Ae.pulse(.3),Ln.chime("fist")):bm():t==="BACK"?_2():t==="V"?H.mode==="greeting"?Aa(1):EA():t==="PINCH"?H.mode==="greeting"?Aa(1):H.mode==="memory"?Bu("galaxy"):Sm():t==="SWIPE"&&AA(e.dir||1),Ni&&Ni.gesture(t,{dir:e.dir||1}),Ae&&Ae.playThemeGesture&&Ae.playThemeGesture(t,{dir:e.dir||1}))}function RA(t,e={}){if(!ar)return;let n=Iu[t]||"No gesture";t==="SWIPE"&&e.dir&&(n=e.dir>0?"Swipe \u2192":"\u2190 Swipe"),ar.textContent!==n&&(ar.textContent=n);let i=!["NO_HAND","NONE"].includes(t);ar.classList.toggle("hot",i),ar.classList.toggle("vdetect",t==="V")}function x2(t,e=""){if(H.camState=t,t==="loading")Yi.classList.add("is-live"),Yi.classList.add("is-loading"),H.preloadInfo||Yi.classList.remove("is-warming"),Ta.textContent=e||"\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",ji.textContent=e.includes("\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F")?"\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026":e.includes("\u6A21\u578B")?"\u6A21\u578B\u52A0\u8F7D\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026":"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u6444\u50CF\u5934",ri.disabled=!0,ri.textContent="\u6B63\u5728\u5F00\u542F\u2026",ri.classList.remove("is-ready");else if(t==="live")Yi.classList.add("is-live"),Yi.classList.remove("is-loading"),Yi.classList.remove("is-warming"),H.preloadInfo=null,Ta.textContent="Camera on",ji.textContent="\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B",ri.disabled=!1,ri.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",ri.classList.remove("is-ready");else if(t==="off"){Yi.classList.remove("is-live","is-loading"),H.preloadInfo||Yi.classList.remove("is-warming"),Ta.textContent="Camera off";let n=!!(ei&&ei.preloadState==="ready");ji.textContent=n?"\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1":"\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",ri.disabled=!1,ri.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",ri.classList.toggle("is-ready",n),ar.classList.remove("hot","vdetect"),ar.textContent="No gesture"}else t==="error"&&(Yi.classList.remove("is-live","is-loading"),Yi.classList.remove("is-warming"),H.preloadInfo=null,Ta.textContent="Camera unavailable",ri.disabled=!1,ri.textContent="\u91CD\u65B0\u5C1D\u8BD5")}function CA(t,e){if(t==="loading"){let n=e&&typeof e.percent=="number"?e.percent:0,i=e&&e.phase==="compile";H.preloadInfo=e||{},Yi.classList.add("is-warming"),pA.style.width=Math.max(4,Math.min(100,n))+"%",H.camState==="off"?(ji.textContent=i?"\u6A21\u578B\u5DF2\u4E0B\u5B8C \xB7 \u5F15\u64CE\u521D\u59CB\u5316\u4E2D\u2026":`\u672C\u673A\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,ri.classList.remove("is-ready")):H.camState==="loading"&&(i?(Ta.textContent="\u6A21\u578B\u5DF2\u4E0B\u5B8C",ji.textContent="\u6B63\u5728\u7F16\u8BD1\u672C\u673A\u63A8\u7406\u5F15\u64CE\u2026"):n>0&&(Ta.textContent=`\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,ji.textContent="\u6B63\u5728\u5E76\u884C\u4E0B\u8F7D\u672C\u673A\u6A21\u578B\u2026"));return}if(H.preloadInfo=null,Yi.classList.remove("is-warming"),H.camState==="loading"&&t==="ready"){Ta.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA",ji.textContent="\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026";return}H.camState==="off"&&(t==="ready"?(ji.textContent="\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1",ri.classList.add("is-ready")):t==="idle"?(ji.textContent="\u624B\u52BF\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",ri.classList.remove("is-ready")):(ji.textContent="\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",ri.classList.remove("is-ready")))}function PA(t){H.camState==="live"&&(ji.textContent=t?"Hand detected":"\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B")}function LA(t){console.warn("[NOEL] camera error",t);let e="\u6444\u50CF\u5934\u6216\u624B\u52BF\u6A21\u578B\u542F\u52A8\u5931\u8D25\uFF0C\u70B9\u6309\u94AE\u91CD\u8BD5",n=t&&(t.name||t.message||"");n==="insecure-context"||n==="NotSupportedError"?e="\u8BF7\u4F7F\u7528 http://localhost \u6216 https \u6253\u5F00\u672C\u9875":n==="NotAllowedError"||n==="PermissionDeniedError"||n==="SecurityError"?e="\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u53EF\u5728\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\u540E\u91CD\u8BD5":n==="NotFoundError"||n==="DevicesNotFoundError"||n==="OverconstrainedError"?e="\u6CA1\u6709\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934":(n==="NotReadableError"||n==="TrackStartError"||n==="AbortError")&&(e="\u6444\u50CF\u5934\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\uFF0C\u5173\u6389\u5B83\u518D\u91CD\u8BD5"),x2("error"),ji.textContent=e,ar.classList.remove("hot","vdetect"),ar.textContent="Off",Xn(`\u{1F4F7} ${e}`,4200)}async function y2(){if(!ei){Xn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u52A0\u8F7D\u624B\u52BF\u6A21\u5757",3e3);return}H.camState==="live"||H.camState==="loading"?ei.stop():await ei.start()}function IA(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("image-decode")),i.src=t})}function NA(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(i.error),i.readAsDataURL(t)})}async function DA(t,e=1200){let n=await IA(t),i=Math.min(1,e/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height)),s=Math.max(1,Math.round((n.naturalWidth||n.width)*i)),r=Math.max(1,Math.round((n.naturalHeight||n.height)*i)),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d");return o.fillStyle="#0b1a22",o.fillRect(0,0,s,r),o.drawImage(n,0,0,s,r),a.toDataURL("image/jpeg",.86)}function M2(){let t=Ae.getPhotoCount();SA.textContent=String(t),H.mode==="memory"&&(H.selected>=t&&(H.selected=t-1),H.selected>=0&&Ae.setSelected(H.selected),Ei())}async function b2(t){let e=Array.from(t||[]).filter(i=>i.type&&i.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|bmp)$/i.test(i.name||""));if(!e.length){Xn("\u8BF7\u9009\u62E9 JPG / PNG / WebP \u56FE\u7247\u6587\u4EF6");return}let n=0;Xn(`\u6B63\u5728\u628A ${e.length} \u5F20\u7167\u7247\u6302\u4E0A\u5723\u8BDE\u6811\u2026`,2200);for(let i of e)try{if(i.size>25*1024*1024){Xn(`\u300C${i.name}\u300D\u5927\u4E8E 25MB\uFF0C\u5DF2\u8DF3\u8FC7`);continue}let s=await NA(i),r=await DA(s),a=(i.name||"My memory").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,28)||"My memory",o=/[\u3400-\u9fff]/.test(a);Ae.addPhoto({src:r,caption:a,cn:a,isCn:o}),n++;let l={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,src:r,caption:a,isCn:o,createdAt:Date.now()};try{await cA(l)}catch(c){console.warn("[NOEL] could not persist photo",c)}M2()}catch(s){console.warn("[NOEL] upload failed for",i&&i.name,s),Xn(`\u300C${i&&i.name?i.name:"\u56FE\u7247"}\u300D\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7`,3e3)}Fu.value="",n>0&&(Ae.pulse(.4),Xn(`\u2728 \u5DF2\u6302\u4E0A ${n} \u5F20\u65B0\u8BB0\u5FC6\uFF0C\u73B0\u5728\u5171\u6709 ${Ae.getPhotoCount()} \u5F20 \u2728\uFF08\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF09`,3600),Ln.chime("star"))}async function UA(){try{let t=await lA();if(!t||!t.length)return;t.sort((e,n)=>(e.createdAt||0)-(n.createdAt||0));for(let e of t)try{Ae.addPhoto({src:e.src,caption:e.caption||"My memory",cn:e.caption||"",isCn:!!e.isCn})}catch(n){console.warn("[NOEL] restore failed",n)}M2(),t.length&&setTimeout(()=>Xn(`\u5DF2\u4ECE\u672C\u673A\u6062\u590D\u4F60\u4E0A\u4F20\u7684 ${t.length} \u5F20\u7167\u7247 \u2728`,2800),600)}catch(t){console.warn("[NOEL] idb load skipped",t)}}function OA(t){let e=(1-Kl(t,0,1))*100;_m.style.clipPath=`inset(-30% ${e.toFixed(2)}% -30% 0)`,vm.classList.toggle("visible",!0)}function FA(t){let e=Kl((t-5.65)/1.85,0,1),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;OA(n);let i=t<1.55?"\u2726 \u661F\u5149\u8E2E\u811A\uFF0C\u5728\u51AC\u591C\u8F7B\u8F7B\u4E00\u8DC3":t<3.95?"\u6BCF\u4E00\u6B21\u843D\u4E0B\uFF0C\u90FD\u6E85\u8D77\u4E00\u5708\u661F\u8F89":"\u4E07\u70B9\u661F\u5C51\u5FAA\u5149\u800C\u6765\uFF0C\u51DD\u6210\u5723\u8BDE\u6811";dm.textContent!==i&&(dm.textContent=i),dm.classList.toggle("show",t>.45&&t<6.15)}function S2(){H.mode="intro",H.introT=0,H.introStart=performance.now(),H.turbo=!1,Ae.state.turbo=!1,H.selected=-1,H.memoryIndex=0,H.memoryZoom=1,Ae.state.memoryZoom=1,H.wishIndex=0,H.lang="en",clearTimeout(H.wishTimer),document.body.dataset.mode="intro",document.body.classList.remove("intro-done"),Ae.setTheme(H.theme),Ae.resetIntro(),Ni&&Ni.clear(),Ae.state.memoryZoom=1,ko.classList.remove("in"),_m.style.clipPath="inset(-30% 100% -30% 0)",vm.classList.remove("visible"),wa={name:"",sub:"",pct:-1},Ei()}function ku(t=!1){H.mode==="intro"&&(H.mode="compact",H.introT=0,document.body.dataset.mode="compact",document.body.classList.add("intro-done"),Ae.setIntroTime(null),Ae.skipIntro(),Ae.setMode("compact"),vm.classList.add("visible"),_m.style.clipPath="inset(-30% 0% -30% 0)",Ei(),v2(),H.welcomed||(H.welcomed=!0,setTimeout(()=>{H.mode==="compact"&&Xn("\u2728 \u6B22\u8FCE\u6765\u5230 wlx \u7684\u661F\u613F\u5723\u8BDE\u591C \xB7 \u70B9\u5DE6\u4E0B\u89D2\u5F00\u542F\u624B\u52BF\uFF0C\u6216\u76F4\u63A5\u70B9\u5E95\u90E8\u7684\u6307\u5357",4200)},1300)),Ln.chime("star"))}function E2(t){H.theme=t==="rose"||t==="pine"?t:"aurora",document.documentElement.dataset.theme=H.theme,Ae.setTheme(H.theme),Ni&&Ni.setTheme(H.theme),xm.querySelectorAll("button").forEach(n=>n.classList.toggle("active",n.dataset.theme===H.theme));let e={rose:{open:"\u73AB\u7470\u76DB\u653E",fist:"\u82B1\u82DE\u6536\u62E2",back:"\u82B1\u74E3\u65CB\u821E",v:"\u5FC3\u613F\u6210\u5FC3",pinch:"\u82B1\u74E3\u8D3A\u5361",swipe:"\u82B1\u74E3\u968F\u98CE"},aurora:{open:"\u661F\u6CB3\u76DB\u653E",fist:"\u6536\u62E2\u6210\u6811",back:"\u6781\u5149\u65CB\u96EA",v:"\u6253\u5F00 / \u5207\u6362\u795D\u798F",pinch:"\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",swipe:"\u5207\u6362\u4E00\u5F20\u7167\u7247"},pine:{open:"\u677E\u679D\u91D1\u7EFD",fist:"\u843D\u96EA\u5F52\u6839",back:"\u91D1\u94C3\u65CB\u821E",v:"\u70DB\u613F\u5347\u7A7A",pinch:"\u661F\u5C51\u793C\u7269",swipe:"\u6D41\u91D1\u96EA\u66B4"}};document.querySelectorAll(".guide-item").forEach(n=>{let i=n.querySelector(".g-text small"),s=e[H.theme][n.dataset.act];i&&s&&i.textContent!==s&&(i.textContent=s)});try{localStorage.setItem("noel-theme-wlx",H.theme)}catch{}}xm.addEventListener("click",t=>{let e=t.target.closest("button[data-theme]");if(!e||e.dataset.theme===H.theme)return;E2(e.dataset.theme),Xn({rose:"\u{1F339} \u73AB\u7470\u661F\u6CB3 \xB7 \u82B1\u74E3\u4E0E\u7C89\u6A31\u661F\u6CB3\u5DF2\u6362\u4E0A",pine:"\u{1F31F} \u677E\u96EA\u938F\u91D1 \xB7 \u5B9E\u4F53\u677E\u6811\u62AB\u4E0A\u6696\u91D1\u706F\u706B\u4E0E\u661F\u96EA",aurora:"\u2744 \u6781\u5149\u70DF\u82B1 \xB7 \u5DF2\u6362\u56DE\u51B0\u84DD\u6781\u5149\u4E0E\u7130\u706B"}[H.theme],2200),Ni&&Ni.gesture("THEME",{dir:1}),Ae&&Ae.playThemeGesture&&Ae.playThemeGesture("THEME",{dir:1}),Ln.chime("swipe")});Bo.setAttribute("aria-pressed","false");Bo.addEventListener("click",async()=>{let t=await Ln.toggle();Bo.setAttribute("aria-pressed",t?"true":"false"),t?(Bo.textContent="\u266A \u97F3\u6548\u5F00",Ln.chime("night"),Xn("\u{1F3B5} \u97F3\u6548\u5DF2\u5F00\u542F \xB7 \u96EA\u591C\u94A2\u7434\u3001\u98CE\u94C3\u548C\u624B\u52BF\u63D0\u793A\u97F3",2400)):(Bo.textContent="\u266A \u97F3\u6548",Xn("\u97F3\u6548\u5DF2\u5173\u95ED"))});xt("btnReplay").addEventListener("click",()=>{T2()});xt("btnHelp").addEventListener("click",w2);xt("helpClose").addEventListener("click",zu);zo.addEventListener("click",t=>{t.target===zo&&zu()});var Jl=document.createElement("button");Jl.type="button";Jl.textContent="\u6E05\u9664\u6211\u4E0A\u4F20\u7684\u7167\u7247";Jl.style.cssText="margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;";Jl.addEventListener("click",async()=>{try{await hA(),Xn("\u5DF2\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u4E0A\u4F20\u7167\u7247\uFF0C\u6B63\u5728\u6062\u590D\u9ED8\u8BA4\u7684 8 \u5F20\u793A\u4F8B\u8BB0\u5FC6\u2026"),setTimeout(()=>location.reload(),1100)}catch{Xn("\u6E05\u9664\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u672C\u5730\u5B58\u50A8")}});document.querySelector(".modal-foot").appendChild(Jl);function w2(){H.modalOpen=!0,zo.classList.add("open"),zo.setAttribute("aria-hidden","false"),setTimeout(()=>{try{xt("helpClose").focus()}catch{}},60)}function zu(){H.modalOpen=!1,zo.classList.remove("open"),zo.setAttribute("aria-hidden","true");try{xt("btnHelp").focus({preventScroll:!0})}catch{}}function T2(){H.modalOpen&&zu(),S2(),H.camState==="live"||H.camState,Ln.chime("night"),H.welcomed=!0}async function A2(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Xn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6682\u65F6\u4E0D\u652F\u6301\u5168\u5C4F")}}xt("btnFull").addEventListener("click",A2);document.addEventListener("fullscreenchange",()=>{let t=xt("btnFull");t.textContent=document.fullscreenElement?"\u2922":"\u26F6"});document.querySelectorAll(".guide-item").forEach(t=>{t.addEventListener("click",()=>{let e=t.dataset.act,n={open:"OPEN_PALM",fist:"FIST",back:"BACK",v:"V",pinch:"PINCH",swipe:"SWIPE"};t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash");let i=performance.now(),s=n[e];if(H.mode==="intro"){ku(!0);return}H.modalOpen||(mm[s]=0,Br(s,{dir:1,manual:!0}))})});(()=>{let t=xt("guide"),e=xt("guideDots");if(!t||!e)return;let n=Array.from(t.querySelectorAll(".guide-item")),i=n.map(()=>{let a=document.createElement("span");return e.appendChild(a),a}),s=0,r=()=>{if(s=0,!t.clientWidth||t.scrollWidth<=t.clientWidth+1){i.forEach((c,h)=>c.classList.toggle("on",h===0));return}let a=t.scrollLeft+t.clientWidth/2,o=0,l=1/0;n.forEach((c,h)=>{let u=c.offsetLeft+c.offsetWidth/2,d=Math.abs(u-a);d<l&&(o=h,l=d)}),i.forEach((c,h)=>c.classList.toggle("on",h===o))};t.addEventListener("scroll",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),window.addEventListener("resize",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),r()})();xt("uploadBtn").addEventListener("click",()=>Fu.click());Fu.addEventListener("change",()=>b2(Fu.files));window.addEventListener("dragover",t=>{t.preventDefault()});window.addEventListener("drop",t=>{t.preventDefault(),t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files.length&&b2(t.dataTransfer.files)});window.addEventListener("pointermove",t=>{if(!Ae)return;let e=t.clientX/window.innerWidth*2-1,n=-(t.clientY/window.innerHeight*2-1);Ae.setPointer(e,n)},{passive:!0});window.addEventListener("pointerleave",()=>{Ae&&Ae.setPointer(0,0)});window.addEventListener("wheel",t=>{H.mode!=="memory"||H.modalOpen||(t.preventDefault(),pm(t.deltaY<0?.07:-.07))},{passive:!1});window.addEventListener("keydown",t=>{let e=(t.target&&t.target.tagName||"").toLowerCase();if(e==="input"||e==="textarea")return;let n=t.key;if(n==="Escape"){if(H.modalOpen){zu();return}if(H.mode==="intro"){ku(!0);return}if(H.mode==="greeting"){jl();return}if(H.mode==="memory"){Bu("galaxy");return}if(H.mode==="galaxy"){bm();return}return}if(H.modalOpen)return;if(H.mode==="intro"){(n===" "||n==="Enter")&&(t.preventDefault(),ku(!0));return}let i=n.toLowerCase();if(i==="m")t.preventDefault(),y2();else if(i==="r")T2();else if(i==="s")Bo.click();else if(i==="h"||n==="?")w2();else if(i==="f")A2();else if(i==="t"){let s=["rose","aurora","pine"],r=s[(s.indexOf(H.theme)+1)%s.length],a=xm.querySelector(`button[data-theme="${r}"]`);a&&a.click()}else n==="1"?Br("OPEN_PALM",{manual:!0}):n==="2"?Br("FIST",{manual:!0}):n==="3"?Br("BACK",{manual:!0}):n==="4"?Br("V",{manual:!0}):n==="5"?Br("PINCH",{manual:!0}):n==="6"?Br("SWIPE",{dir:1,manual:!0}):n==="ArrowLeft"&&H.mode==="memory"?Zl(-1):n==="ArrowRight"&&H.mode==="memory"?Zl(1):n==="ArrowLeft"&&H.mode==="greeting"?Aa(-1):n==="ArrowRight"&&H.mode==="greeting"&&Aa(1)});ri.addEventListener("click",y2);xt("camStop").addEventListener("click",()=>{ei&&(H.camState==="live"||H.camState==="loading")&&ei.stop()});document.addEventListener("visibilitychange",()=>{document.hidden&&(H.camState==="live"||H.camState==="loading")&&ei&&ei.stop()});window.addEventListener("beforeunload",()=>{try{ei&&ei.dispose()}catch{}});window.addEventListener("pointerdown",()=>{Ln.ctx&&Ln.ctx.state==="suspended"&&Ln.ctx.resume().catch(()=>{})},{passive:!0});var R2="aurora";try{R2=localStorage.getItem("noel-theme-wlx")||"aurora"}catch{}E2(R2);var m2=performance.now();function C2(t){requestAnimationFrame(C2);let e=Math.min(.05,(t-m2)/1e3);m2=t;let n=t/1e3;H.mode==="intro"&&(H.introT=(t-H.introStart)/1e3,Ae.setIntroTime(H.introT),FA(H.introT),H.introT>=sA&&ku(!1)),Ae.update(n,e),v2(),Ni&&Ni.update(e,n,H.mode),Ae.render(),Ni&&Ni.render()}UA();S2();requestAnimationFrame(C2);setTimeout(()=>{ei&&ei.preloadState==="idle"&&H.camState==="off"&&ei.preload()},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
