var gx=0,nm=1,_x=2;var O0=1,vx=2,gs=3,js=0,ei=1,Pn=2;var Ki=0,Ca=1,an=2,im=3,sm=4,xx=5,br=100,yx=101,Mx=102,rm=103,am=104,bx=200,Sx=201,Ex=202,wx=203,ed=204,td=205,Tx=206,Ax=207,Rx=208,Cx=209,Px=210,Lx=211,Ix=212,Dx=213,Nx=214,Ux=0,Fx=1,Ox=2,oc=3,Bx=4,kx=5,zx=6,Hx=7,$d=0,Vx=1,Gx=2,qs=0,qd=1,Yd=2,jd=3,Nr=4,Wx=5,Zd=6;var B0=300,Ia=301,Da=302,nd=303,id=304,Vc=306,Uo=1e3,di=1001,sd=1002,qn=1003,om=1004;var vu=1005;var yi=1006,Xx=1007;var Fo=1008;var Ys=1009,$x=1010,qx=1011,Kd=1012,k0=1013,Xs=1014,$s=1015,Hi=1016,z0=1017,H0=1018,wr=1020,Yx=1021,zi=1023,jx=1024,Zx=1025,Tr=1026,Na=1027,Kx=1028,V0=1029,Jx=1030,G0=1031,W0=1033,xu=33776,yu=33777,Mu=33778,bu=33779,lm=35840,cm=35841,hm=35842,um=35843,X0=36196,dm=37492,fm=37496,pm=37808,mm=37809,gm=37810,_m=37811,vm=37812,xm=37813,ym=37814,Mm=37815,bm=37816,Sm=37817,Em=37818,wm=37819,Tm=37820,Am=37821,Su=36492,Rm=36494,Cm=36495,Qx=36283,Pm=36284,Lm=36285,Im=36286;var lc=2300,cc=2301,Eu=2302,Dm=2400,Nm=2401,Um=2402;var $0=3e3,Ar=3001,ey=3200,ty=3201,Jd=0,ny=1,Mi="",zt="srgb",Ms="srgb-linear",Qd="display-p3",Gc="display-p3-linear",hc="linear",Wt="srgb",uc="rec709",dc="p3";var ra=7680;var Fm=519,iy=512,sy=513,ry=514,q0=515,ay=516,oy=517,ly=518,cy=519,rd=35044,Wc=35048;var Om="300 es",ad=1035,xs=2e3,fc=2001,Zs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wu=Math.PI/180,od=180/Math.PI;function ys(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[t&255]+Bn[t>>8&255]+Bn[t>>16&255]+Bn[t>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[n&63|128]+Bn[n>>8&255]+"-"+Bn[n>>16&255]+Bn[n>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Rn(t,e,n){return Math.max(e,Math.min(n,t))}function hy(t,e){return(t%e+e)%e}function Tu(t,e,n){return(1-n)*t+n*e}function Bm(t){return(t&t-1)===0&&t!==0}function ld(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function vs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Xt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var de=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],v=s[4],w=s[7],C=s[2],A=s[5],T=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*g+o*v+l*A,r[6]=a*p+o*w+l*T,r[1]=c*_+h*y+u*C,r[4]=c*g+h*v+u*A,r[7]=c*p+h*w+u*T,r[2]=d*_+f*y+m*C,r[5]=d*g+f*v+m*A,r[8]=d*p+f*w+m*T,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=n*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=f*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Au.makeScale(e,n)),this}rotate(e){return this.premultiply(Au.makeRotation(-e)),this}translate(e,n){return this.premultiply(Au.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Au=new St;function Y0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Oo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function uy(){let t=Oo("canvas");return t.style.display="block",t}var km={};function Po(t){t in km||(km[t]=!0,console.warn(t))}var zm=new St().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hm=new St().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cl={[Ms]:{transfer:hc,primaries:uc,toReference:t=>t,fromReference:t=>t},[zt]:{transfer:Wt,primaries:uc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Gc]:{transfer:hc,primaries:dc,toReference:t=>t.applyMatrix3(Hm),fromReference:t=>t.applyMatrix3(zm)},[Qd]:{transfer:Wt,primaries:dc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Hm),fromReference:t=>t.applyMatrix3(zm).convertLinearToSRGB()}},dy=new Set([Ms,Gc]),Ft={enabled:!0,_workingColorSpace:Ms,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!dy.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=Cl[e].toReference,s=Cl[n].fromReference;return s(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Cl[t].primaries},getTransfer:function(t){return t===Mi?hc:Cl[t].transfer}};function Pa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ru(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var aa,pc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=Oo("canvas")),aa.width=e.width,aa.height=e.height;let i=aa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=aa}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Oo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pa(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Pa(n[i]/255)*255):n[i]=Pa(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fy=0,mc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=ys(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cu(s[a].image)):r.push(Cu(s[a]))}else r=Cu(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Cu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?pc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var py=0,fi=class t extends Zs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=di,s=di,r=yi,a=Fo,o=zi,l=Ys,c=t.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=ys(),this.name="",this.source=new mc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ar?zt:Mi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uo:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uo:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===zt?Ar:$0}set encoding(e){Po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ar?zt:Mi}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=B0;fi.DEFAULT_ANISOTROPY=1;var Tn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,w=(f+1)/2,C=(p+1)/2,A=(h+d)/4,T=(u+_)/4,q=(m+g)/4;return v>w&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=T/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=A/s,r=q/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=T/r,s=q/r),this.set(i,s,r,n),this}let y=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cd=class extends Zs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Tn(0,0,e,n),this.scissorTest=!1,this.viewport=new Tn(0,0,e,n);let s={width:e,height:n,depth:1};i.encoding!==void 0&&(Po("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ar?zt:Mi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new fi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new mc(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends cd{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},gc=class extends fi{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hd=class extends fi{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u;return}if(o===1){e[n+0]=d,e[n+1]=f,e[n+2]=m,e[n+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,p*y);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C}let w=o*y;if(l=l*g+d*w,c=c*g+f*w,h=h*g+m*w,u=u*g+_*w,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[n]=o*m+h*u+l*f-c*d,e[n+1]=l*m+h*d+c*u-o*f,e[n+2]=c*m+h*f+o*d-l*u,e[n+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Vm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new R,Vm=new Vi,bs=class{constructor(e=new R(1/0,1/0,1/0),n=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ll.subVectors(this.max,Mo),oa.subVectors(e.a,Mo),la.subVectors(e.b,Mo),ca.subVectors(e.c,Mo),zs.subVectors(la,oa),Hs.subVectors(ca,la),_r.subVectors(oa,ca);let n=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-_r.z,_r.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,_r.z,0,-_r.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-_r.y,_r.x,0];return!Lu(n,oa,la,ca,Ll)||(n=[1,0,0,0,1,0,0,0,1],!Lu(n,oa,la,ca,Ll))?!1:(Il.crossVectors(zs,Hs),n=[Il.x,Il.y,Il.z],Lu(n,oa,la,ca,Ll))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},us=[new R,new R,new R,new R,new R,new R,new R,new R],Oi=new R,Pl=new bs,oa=new R,la=new R,ca=new R,zs=new R,Hs=new R,_r=new R,Mo=new R,Ll=new R,Il=new R,vr=new R;function Lu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){vr.fromArray(t,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=e.dot(vr),c=n.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var my=new bs,bo=new R,Iu=new R,Ln=class{constructor(e=new R,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):my.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let n=bo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(Iu)),this.expandByPoint(bo.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ds=new R,Du=new R,Dl=new R,Vs=new R,Nu=new R,Nl=new R,Uu=new R,_c=class{constructor(e=new R,n=new R(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ds.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,n),ds.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Du.copy(e).add(n).multiplyScalar(.5),Dl.copy(n).sub(e).normalize(),Vs.copy(this.origin).sub(Du);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Dl),o=Vs.dot(this.direction),l=-Vs.dot(Dl),c=Vs.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Du).addScaledVector(Dl,d),f}intersectSphere(e,n){ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,n,i,s,r){Nu.subVectors(n,e),Nl.subVectors(i,e),Uu.crossVectors(Nu,Nl);let a=this.direction.dot(Uu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vs.subVectors(this.origin,e);let l=o*this.direction.dot(Nl.crossVectors(Vs,Nl));if(l<0)return null;let c=o*this.direction.dot(Nu.cross(Vs));if(c<0||l+c>a)return null;let h=-o*Vs.dot(Uu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class t{constructor(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g)}set(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+m*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=m+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d+_*o,n[4]=m*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-m,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=m+f*o,n[1]=f+m*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;n[0]=l*h,n[4]=m*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=m*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+m,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gy,e,_y)}lookAt(e,n,i){let s=this.elements;return hi.subVectors(e,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Gs.crossVectors(i,hi),Gs.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Gs.crossVectors(i,hi)),Gs.normalize(),Ul.crossVectors(hi,Gs),s[0]=Gs.x,s[4]=Ul.x,s[8]=hi.x,s[1]=Gs.y,s[5]=Ul.y,s[9]=hi.y,s[2]=Gs.z,s[6]=Ul.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],v=i[7],w=i[11],C=i[15],A=s[0],T=s[4],q=s[8],M=s[12],S=s[1],V=s[5],K=s[9],oe=s[13],I=s[2],O=s[6],Y=s[10],ne=s[14],J=s[3],Z=s[7],re=s[11],ce=s[15];return r[0]=a*A+o*S+l*I+c*J,r[4]=a*T+o*V+l*O+c*Z,r[8]=a*q+o*K+l*Y+c*re,r[12]=a*M+o*oe+l*ne+c*ce,r[1]=h*A+u*S+d*I+f*J,r[5]=h*T+u*V+d*O+f*Z,r[9]=h*q+u*K+d*Y+f*re,r[13]=h*M+u*oe+d*ne+f*ce,r[2]=m*A+_*S+g*I+p*J,r[6]=m*T+_*V+g*O+p*Z,r[10]=m*q+_*K+g*Y+p*re,r[14]=m*M+_*oe+g*ne+p*ce,r[3]=y*A+v*S+w*I+C*J,r[7]=y*T+v*V+w*O+C*Z,r[11]=y*q+v*K+w*Y+C*re,r[15]=y*M+v*oe+w*ne+C*ce,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+n*l*f-n*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+n*c*u-n*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-n*l*u+n*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,v=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,w=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,C=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,A=n*y+i*v+s*w+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*T,e[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*T,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*T,e[4]=v*T,e[5]=(h*g*r-m*d*r+m*s*f-n*g*f-h*s*p+n*d*p)*T,e[6]=(m*l*r-a*g*r-m*s*c+n*g*c+a*s*p-n*l*p)*T,e[7]=(a*d*r-h*l*r+h*s*c-n*d*c-a*s*f+n*l*f)*T,e[8]=w*T,e[9]=(m*u*r-h*_*r-m*i*f+n*_*f+h*i*p-n*u*p)*T,e[10]=(a*_*r-m*o*r+m*i*c-n*_*c-a*i*p+n*o*p)*T,e[11]=(h*o*r-a*u*r-h*i*c+n*u*c+a*i*f-n*o*f)*T,e[12]=C*T,e[13]=(h*_*s-m*u*s+m*i*d-n*_*d-h*i*g+n*u*g)*T,e[14]=(m*o*s-a*_*s-m*i*l+n*_*l+a*i*g-n*o*g)*T,e[15]=(a*u*s-h*o*s+h*i*l-n*u*l-a*i*d+n*o*d)*T,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,y=l*c,v=l*h,w=l*u,C=i.x,A=i.y,T=i.z;return s[0]=(1-(_+p))*C,s[1]=(f+w)*C,s[2]=(m-v)*C,s[3]=0,s[4]=(f-w)*A,s[5]=(1-(d+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+v)*T,s[9]=(g-y)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=ha.set(s[0],s[1],s[2]).length(),a=ha.set(s[4],s[5],s[6]).length(),o=ha.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bi.copy(this);let c=1/r,h=1/a,u=1/o;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,n.setFromRotationMatrix(Bi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=xs){let l=this.elements,c=2*r/(n-e),h=2*r/(i-s),u=(n+e)/(n-e),d=(i+s)/(i-s),f,m;if(o===xs)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===fc)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=xs){let l=this.elements,c=1/(n-e),h=1/(i-s),u=1/(a-r),d=(n+e)*c,f=(i+s)*h,m,_;if(o===xs)m=(a+r)*u,_=-2*u;else if(o===fc)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ha=new R,Bi=new Qt,gy=new R(0,0,0),_y=new R(1,1,1),Gs=new R,Ul=new R,hi=new R,Gm=new Qt,Wm=new Vi,vc=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vc.DEFAULT_ORDER="XYZ";var xc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vy=0,Xm=new R,ua=new Vi,fs=new Qt,Fl=new R,So=new R,xy=new R,yy=new Vi,$m=new R(1,0,0),qm=new R(0,1,0),Ym=new R(0,0,1),My={type:"added"},by={type:"removed"},xn=class t extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new R,n=new vc,i=new Vi,s=new R(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new St}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ua.setFromAxisAngle(e,n),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,n){return ua.setFromAxisAngle(e,n),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(qm,e)}rotateZ(e){return this.rotateOnAxis(Ym,e)}translateOnAxis(e,n){return Xm.copy(e).applyQuaternion(this.quaternion),this.position.add(Xm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(qm,e)}translateZ(e){return this.translateOnAxis(Ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Fl.copy(e):Fl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(So,Fl,this.up):fs.lookAt(Fl,So,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(fs),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(My)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(by)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new R(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new R,ps=new R,Fu=new R,ms=new R,da=new R,fa=new R,jm=new R,Ou=new R,Bu=new R,ku=new R,Ol=!1,Er=class t{constructor(e=new R,n=new R,i=new R){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ki.subVectors(e,n),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ki.subVectors(s,n),ps.subVectors(i,n),Fu.subVectors(e,n);let a=ki.dot(ki),o=ki.dot(ps),l=ki.dot(Fu),c=ps.dot(ps),h=ps.dot(Fu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getUV(e,n,i,s,r,a,o,l){return Ol===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ol=!0),this.getInterpolation(e,n,i,s,r,a,o,l)}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static isFrontFacing(e,n,i,s){return ki.subVectors(i,n),ps.subVectors(e,n),ki.cross(ps).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),ki.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,s,r){return Ol===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ol=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;da.subVectors(s,i),fa.subVectors(r,i),Ou.subVectors(e,i);let l=da.dot(Ou),c=fa.dot(Ou);if(l<=0&&c<=0)return n.copy(i);Bu.subVectors(e,s);let h=da.dot(Bu),u=fa.dot(Bu);if(h>=0&&u<=h)return n.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(da,a);ku.subVectors(e,r);let f=da.dot(ku),m=fa.dot(ku);if(m>=0&&f<=m)return n.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(fa,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return jm.subVectors(r,s),o=(u-h)/(u-h+(f-m)),n.copy(s).addScaledVector(jm,o);let p=1/(g+_+d);return a=_*p,o=d*p,n.copy(i).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function zu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Te=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Ft.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ft.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Ft.workingColorSpace){if(e=hy(e,1),n=Rn(n,0,1),i=Rn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=zu(a,r,e+1/3),this.g=zu(a,r,e),this.b=zu(a,r,e-1/3)}return Ft.toWorkingColorSpace(this,s),this}setStyle(e,n=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=zt){let i=j0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=Ru(e.r),this.g=Ru(e.g),this.b=Ru(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Ft.fromWorkingColorSpace(kn.copy(this),e),Math.round(Rn(kn.r*255,0,255))*65536+Math.round(Rn(kn.g*255,0,255))*256+Math.round(Rn(kn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ft.workingColorSpace){Ft.fromWorkingColorSpace(kn.copy(this),n);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(kn.copy(this),n),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=zt){Ft.fromWorkingColorSpace(kn.copy(this),e);let n=kn.r,i=kn.g,s=kn.b;return e!==zt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+n,Ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ws),e.getHSL(Bl);let i=Tu(Ws.h,Bl.h,n),s=Tu(Ws.s,Bl.s,n),r=Tu(Ws.l,Bl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Te;Te.NAMES=j0;var Sy=0,Ji=class extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ca,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=oc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ca&&(i.blending=this.blending),this.side!==js&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ed&&(i.blendSrc=this.blendSrc),this.blendDst!==td&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ra&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ra&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ra&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},In=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new R,kl=new de,mt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=rd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$s,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)kl.fromBufferAttribute(this,n),kl.applyMatrix3(e),this.setXY(n,kl.x,kl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix3(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=vs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=vs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=vs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=vs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=vs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rd&&(e.usage=this.usage),e}};var yc=class extends mt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Mc=class extends mt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Et=class extends mt{constructor(e,n,i){super(new Float32Array(e),n,i)}};var Ey=0,xi=new Qt,Hu=new xn,pa=new R,ui=new bs,Eo=new bs,wn=new R,$t=class t extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?Mc:yc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,n,i){return xi.makeTranslation(e,n,i),this.applyMatrix4(xi),this}scale(e,n,i){return xi.makeScale(e,n,i),this.applyMatrix4(xi),this}lookAt(e){return Hu.lookAt(e),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Et(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(ui.min,Eo.min),ui.expandByPoint(wn),wn.addVectors(ui.max,Eo.max),ui.expandByPoint(wn)):(ui.expandByPoint(Eo.min),ui.expandByPoint(Eo.max))}ui.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wn.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(e,c),wn.add(pa)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=n.position.array,r=n.normal.array,a=n.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<o;S++)c[S]=new R,h[S]=new R;let u=new R,d=new R,f=new R,m=new de,_=new de,g=new de,p=new R,y=new R;function v(S,V,K){u.fromArray(s,S*3),d.fromArray(s,V*3),f.fromArray(s,K*3),m.fromArray(a,S*2),_.fromArray(a,V*2),g.fromArray(a,K*2),d.sub(u),f.sub(u),_.sub(m),g.sub(m);let oe=1/(_.x*g.y-g.x*_.y);isFinite(oe)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-_.y).multiplyScalar(oe),y.copy(f).multiplyScalar(_.x).addScaledVector(d,-g.x).multiplyScalar(oe),c[S].add(p),c[V].add(p),c[K].add(p),h[S].add(y),h[V].add(y),h[K].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let S=0,V=w.length;S<V;++S){let K=w[S],oe=K.start,I=K.count;for(let O=oe,Y=oe+I;O<Y;O+=3)v(i[O+0],i[O+1],i[O+2])}let C=new R,A=new R,T=new R,q=new R;function M(S){T.fromArray(r,S*3),q.copy(T);let V=c[S];C.copy(V),C.sub(T.multiplyScalar(T.dot(V))).normalize(),A.crossVectors(q,V);let oe=A.dot(h[S])<0?-1:1;l[S*4]=C.x,l[S*4+1]=C.y,l[S*4+2]=C.z,l[S*4+3]=oe}for(let S=0,V=w.length;S<V;++S){let K=w[S],oe=K.start,I=K.count;for(let O=oe,Y=oe+I;O<Y;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)wn.fromBufferAttribute(e,n),wn.normalize(),e.setXYZ(n,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zm=new Qt,xr=new _c,zl=new Ln,Km=new R,ma=new R,ga=new R,_a=new R,Vu=new R,Hl=new R,Vl=new de,Gl=new de,Wl=new de,Jm=new R,Qm=new R,e0=new R,Xl=new R,$l=new R,Ht=class extends xn{constructor(e=new $t,n=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vu.fromBufferAttribute(u,e),a?Hl.addScaledVector(Vu,h):Hl.addScaledVector(Vu.sub(n),h))}n.add(Hl)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),xr.copy(e.ray).recast(e.near),!(zl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(zl,Km)===null||xr.origin.distanceToSquared(Km)>(e.far-e.near)**2))&&(Zm.copy(r).invert(),xr.copy(e.ray).applyMatrix4(Zm),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,xr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=y,C=v;w<C;w+=3){let A=o.getX(w),T=o.getX(w+1),q=o.getX(w+2);s=ql(this,p,e,i,c,h,u,A,T,q),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=o.getX(g),v=o.getX(g+1),w=o.getX(g+2);s=ql(this,a,e,i,c,h,u,y,v,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=y,C=v;w<C;w+=3){let A=w,T=w+1,q=w+2;s=ql(this,p,e,i,c,h,u,A,T,q),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=g,v=g+1,w=g+2;s=ql(this,a,e,i,c,h,u,y,v,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function wy(t,e,n,i,s,r,a,o){let l;if(e.side===ei?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===js,o),l===null)return null;$l.copy(o),$l.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo($l);return c<n.near||c>n.far?null:{distance:c,point:$l.clone(),object:t}}function ql(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,ma),t.getVertexPosition(l,ga),t.getVertexPosition(c,_a);let h=wy(t,e,n,i,ma,ga,_a,Xl);if(h){s&&(Vl.fromBufferAttribute(s,o),Gl.fromBufferAttribute(s,l),Wl.fromBufferAttribute(s,c),h.uv=Er.getInterpolation(Xl,ma,ga,_a,Vl,Gl,Wl,new de)),r&&(Vl.fromBufferAttribute(r,o),Gl.fromBufferAttribute(r,l),Wl.fromBufferAttribute(r,c),h.uv1=Er.getInterpolation(Xl,ma,ga,_a,Vl,Gl,Wl,new de),h.uv2=h.uv1),a&&(Jm.fromBufferAttribute(a,o),Qm.fromBufferAttribute(a,l),e0.fromBufferAttribute(a,c),h.normal=Er.getInterpolation(Xl,ma,ga,_a,Jm,Qm,e0,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};Er.getNormal(ma,ga,_a,u.normal),h.face=u}return h}var Bo=class t extends $t{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,n,e,a,r,0),m("z","y","x",1,-1,i,n,-e,a,r,1),m("x","z","y",1,1,e,i,n,s,a,2),m("x","z","y",1,-1,e,i,-n,s,a,3),m("x","y","z",1,-1,e,n,i,s,r,4),m("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function m(_,g,p,y,v,w,C,A,T,q,M){let S=w/T,V=C/q,K=w/2,oe=C/2,I=A/2,O=T+1,Y=q+1,ne=0,J=0,Z=new R;for(let re=0;re<Y;re++){let ce=re*V-oe;for(let be=0;be<O;be++){let X=be*S-K;Z[_]=X*y,Z[g]=ce*v,Z[p]=I,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(be/T),u.push(1-re/q),ne+=1}}for(let re=0;re<q;re++)for(let ce=0;ce<T;ce++){let be=d+ce+O*re,X=d+ce+O*(re+1),se=d+(ce+1)+O*(re+1),Se=d+(ce+1)+O*re;l.push(be,X,Se),l.push(X,se,Se),J+=6}o.addGroup(f,J,M),f+=J,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ua(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function $n(t){let e={};for(let n=0;n<t.length;n++){let i=Ua(t[n]);for(let s in i)e[s]=i[s]}return e}function Ty(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Z0(t){return t.getRenderTarget()===null?t.outputColorSpace:Ft.workingColorSpace}var er={clone:Ua,merge:$n},Ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ay,this.fragmentShader=Ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=Ty(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},bc=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=xs}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=class extends bc{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=od*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return od*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(wu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},va=-90,xa=1,ud=class extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(va,xa,e,n);s.layers=this.layers,this.add(s);let r=new Cn(va,xa,e,n);r.layers=this.layers,this.add(r);let a=new Cn(va,xa,e,n);a.layers=this.layers,this.add(a);let o=new Cn(va,xa,e,n);o.layers=this.layers,this.add(o);let l=new Cn(va,xa,e,n);l.layers=this.layers,this.add(l);let c=new Cn(va,xa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===xs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sc=class extends fi{constructor(e,n,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:Ia,super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dd=class extends Yn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(Po("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ar?zt:Mi),this.texture=new Sc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:yi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bo(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Ki});r.uniforms.tEquirect.value=n;let a=new Ht(s,r),o=n.minFilter;return n.minFilter===Fo&&(n.minFilter=yi),new ud(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Gu=new R,Cy=new R,Py=new St,_s=class{constructor(e=new R(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Gu.subVectors(i,n).cross(Cy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Py.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new Ln,Yl=new R,ko=class{constructor(e=new _s,n=new _s,i=new _s,s=new _s,r=new _s,a=new _s){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=xs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],v=s[14],w=s[15];if(i[0].setComponents(l-r,d-c,g-f,w-p).normalize(),i[1].setComponents(l+r,d+c,g+f,w+p).normalize(),i[2].setComponents(l+a,d+h,g+m,w+y).normalize(),i[3].setComponents(l-a,d-h,g-m,w-y).normalize(),i[4].setComponents(l-o,d-u,g-_,w-v).normalize(),n===xs)i[5].setComponents(l+o,d+u,g+_,w+v).normalize();else if(n===fc)i[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){return yr.center.set(0,0,0),yr.radius=.7071067811865476,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Yl.x=s.normal.x>0?e.max.x:e.min.x,Yl.y=s.normal.y>0?e.max.y:e.min.y,Yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Ly(t,e){let n=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,m=t.createBuffer();t.bindBuffer(h,m),t.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,m=h.updateRanges;if(t.bindBuffer(u,c),f.count===-1&&m.length===0&&t.bufferSubData(u,0,d),m.length!==0){for(let _=0,g=m.length;_<g;_++){let p=m[_];n?t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(n?t.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):t.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Qi=class t extends $t{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=n/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let y=p*d-a;for(let v=0;v<c;v++){let w=v*u-r;m.push(w,-y,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,w=y+c*(p+1),C=y+1+c*(p+1),A=y+1+c*p;f.push(v,w,A),f.push(w,C,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dy=`#ifdef USE_ALPHAHASH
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
#endif`,Ny=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fy=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,By=`#ifdef USE_AOMAP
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
#endif`,ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xy=`#ifdef USE_IRIDESCENCE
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
#endif`,$y=`#ifdef USE_BUMPMAP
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t2=`#define PI 3.141592653589793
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
} // validated`,n2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i2=`vec3 transformedNormal = objectNormal;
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
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l2="gl_FragColor = linearToOutputTexel( gl_FragColor );",c2=`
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
}`,h2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x2=`#ifdef USE_GRADIENTMAP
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
}`,y2=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,M2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E2=`uniform bool receiveShadow;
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
#endif`,w2=`#ifdef USE_ENVMAP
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
#endif`,T2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P2=`PhysicalMaterial material;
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
#endif`,L2=`struct PhysicalMaterial {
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
}`,I2=`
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
#endif`,D2=`#if defined( RE_IndirectDiffuse )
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
#endif`,N2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,B2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,k2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V2=`#if defined( USE_POINTS_UV )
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
#endif`,G2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X2=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$2=`#ifdef USE_MORPHNORMALS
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
#endif`,q2=`#ifdef USE_MORPHTARGETS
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
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,j2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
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
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gM=`float getShadowMask() {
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
}`,_M=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vM=`#ifdef USE_SKINNING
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
#endif`,xM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,TM=`#ifdef USE_TRANSMISSION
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LM=`varying vec2 vUv;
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`#include <common>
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
}`,BM=`#if DEPTH_PACKING == 3200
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
}`,kM=`#define DISTANCE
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
}`,zM=`#define DISTANCE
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VM=`uniform sampler2D tEquirect;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,$M=`uniform vec3 diffuse;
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define LAMBERT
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
}`,jM=`#define MATCAP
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
}`,ZM=`#define MATCAP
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
}`,KM=`#define NORMAL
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
}`,JM=`#define NORMAL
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
}`,QM=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,sb=`#define TOON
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
}`,rb=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Iy,alphahash_pars_fragment:Dy,alphamap_fragment:Ny,alphamap_pars_fragment:Uy,alphatest_fragment:Fy,alphatest_pars_fragment:Oy,aomap_fragment:By,aomap_pars_fragment:ky,batching_pars_vertex:zy,batching_vertex:Hy,begin_vertex:Vy,beginnormal_vertex:Gy,bsdfs:Wy,iridescence_fragment:Xy,bumpmap_pars_fragment:$y,clipping_planes_fragment:qy,clipping_planes_pars_fragment:Yy,clipping_planes_pars_vertex:jy,clipping_planes_vertex:Zy,color_fragment:Ky,color_pars_fragment:Jy,color_pars_vertex:Qy,color_vertex:e2,common:t2,cube_uv_reflection_fragment:n2,defaultnormal_vertex:i2,displacementmap_pars_vertex:s2,displacementmap_vertex:r2,emissivemap_fragment:a2,emissivemap_pars_fragment:o2,colorspace_fragment:l2,colorspace_pars_fragment:c2,envmap_fragment:h2,envmap_common_pars_fragment:u2,envmap_pars_fragment:d2,envmap_pars_vertex:f2,envmap_physical_pars_fragment:w2,envmap_vertex:p2,fog_vertex:m2,fog_pars_vertex:g2,fog_fragment:_2,fog_pars_fragment:v2,gradientmap_pars_fragment:x2,lightmap_fragment:y2,lightmap_pars_fragment:M2,lights_lambert_fragment:b2,lights_lambert_pars_fragment:S2,lights_pars_begin:E2,lights_toon_fragment:T2,lights_toon_pars_fragment:A2,lights_phong_fragment:R2,lights_phong_pars_fragment:C2,lights_physical_fragment:P2,lights_physical_pars_fragment:L2,lights_fragment_begin:I2,lights_fragment_maps:D2,lights_fragment_end:N2,logdepthbuf_fragment:U2,logdepthbuf_pars_fragment:F2,logdepthbuf_pars_vertex:O2,logdepthbuf_vertex:B2,map_fragment:k2,map_pars_fragment:z2,map_particle_fragment:H2,map_particle_pars_fragment:V2,metalnessmap_fragment:G2,metalnessmap_pars_fragment:W2,morphcolor_vertex:X2,morphnormal_vertex:$2,morphtarget_pars_vertex:q2,morphtarget_vertex:Y2,normal_fragment_begin:j2,normal_fragment_maps:Z2,normal_pars_fragment:K2,normal_pars_vertex:J2,normal_vertex:Q2,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:sM,opaque_fragment:rM,packing:aM,premultiplied_alpha_fragment:oM,project_vertex:lM,dithering_fragment:cM,dithering_pars_fragment:hM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:dM,shadowmap_pars_fragment:fM,shadowmap_pars_vertex:pM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:_M,skinning_pars_vertex:vM,skinning_vertex:xM,skinnormal_vertex:yM,specularmap_fragment:MM,specularmap_pars_fragment:bM,tonemapping_fragment:SM,tonemapping_pars_fragment:EM,transmission_fragment:wM,transmission_pars_fragment:TM,uv_pars_fragment:AM,uv_pars_vertex:RM,uv_vertex:CM,worldpos_vertex:PM,background_vert:LM,background_frag:IM,backgroundCube_vert:DM,backgroundCube_frag:NM,cube_vert:UM,cube_frag:FM,depth_vert:OM,depth_frag:BM,distanceRGBA_vert:kM,distanceRGBA_frag:zM,equirect_vert:HM,equirect_frag:VM,linedashed_vert:GM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:$M,meshlambert_vert:qM,meshlambert_frag:YM,meshmatcap_vert:jM,meshmatcap_frag:ZM,meshnormal_vert:KM,meshnormal_frag:JM,meshphong_vert:QM,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ab,shadow_vert:ob,shadow_frag:lb,sprite_vert:cb,sprite_frag:hb},ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Zi={basic:{uniforms:$n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:$n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:$n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:$n([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:$n([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:$n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:$n([ve.points,ve.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:$n([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:$n([ve.common,ve.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:$n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:$n([ve.sprite,ve.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:$n([ve.common,ve.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:$n([ve.lights,ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Zi.physical={uniforms:$n([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var jl={r:0,b:0,g:0};function ub(t,e,n,i,s,r,a){let o=new Te(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(g,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?n:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),y=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Vc)?(h===void 0&&(h=new Ht(new Bo(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ua(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ft.getTransfer(v.colorSpace)!==Wt,(u!==v||d!==v.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ht(new Qi(2,2),new qt({name:"BackgroundMaterial",uniforms:Ua(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==Wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,p){g.getRGB(jl,Z0(t)),i.buffers.color.setClear(jl.r,jl.g,jl.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:m}}function db(t,e,n,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(I,O,Y,ne,J){let Z=!1;if(a){let re=_(ne,Y,O);c!==re&&(c=re,f(c.object)),Z=p(I,ne,Y,J),Z&&y(I,ne,Y,J)}else{let re=O.wireframe===!0;(c.geometry!==ne.id||c.program!==Y.id||c.wireframe!==re)&&(c.geometry=ne.id,c.program=Y.id,c.wireframe=re,Z=!0)}J!==null&&n.update(J,t.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,q(I,O,Y,ne),J!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function d(){return i.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function f(I){return i.isWebGL2?t.bindVertexArray(I):r.bindVertexArrayOES(I)}function m(I){return i.isWebGL2?t.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,O,Y){let ne=Y.wireframe===!0,J=o[I.id];J===void 0&&(J={},o[I.id]=J);let Z=J[O.id];Z===void 0&&(Z={},J[O.id]=Z);let re=Z[ne];return re===void 0&&(re=g(d()),Z[ne]=re),re}function g(I){let O=[],Y=[],ne=[];for(let J=0;J<s;J++)O[J]=0,Y[J]=0,ne[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:ne,object:I,attributes:{},index:null}}function p(I,O,Y,ne){let J=c.attributes,Z=O.attributes,re=0,ce=Y.getAttributes();for(let be in ce)if(ce[be].location>=0){let se=J[be],Se=Z[be];if(Se===void 0&&(be==="instanceMatrix"&&I.instanceMatrix&&(Se=I.instanceMatrix),be==="instanceColor"&&I.instanceColor&&(Se=I.instanceColor)),se===void 0||se.attribute!==Se||Se&&se.data!==Se.data)return!0;re++}return c.attributesNum!==re||c.index!==ne}function y(I,O,Y,ne){let J={},Z=O.attributes,re=0,ce=Y.getAttributes();for(let be in ce)if(ce[be].location>=0){let se=Z[be];se===void 0&&(be==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),be==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let Se={};Se.attribute=se,se&&se.data&&(Se.data=se.data),J[be]=Se,re++}c.attributes=J,c.attributesNum=re,c.index=ne}function v(){let I=c.newAttributes;for(let O=0,Y=I.length;O<Y;O++)I[O]=0}function w(I){C(I,0)}function C(I,O){let Y=c.newAttributes,ne=c.enabledAttributes,J=c.attributeDivisors;Y[I]=1,ne[I]===0&&(t.enableVertexAttribArray(I),ne[I]=1),J[I]!==O&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),J[I]=O)}function A(){let I=c.newAttributes,O=c.enabledAttributes;for(let Y=0,ne=O.length;Y<ne;Y++)O[Y]!==I[Y]&&(t.disableVertexAttribArray(Y),O[Y]=0)}function T(I,O,Y,ne,J,Z,re){re===!0?t.vertexAttribIPointer(I,O,Y,J,Z):t.vertexAttribPointer(I,O,Y,ne,J,Z)}function q(I,O,Y,ne){if(i.isWebGL2===!1&&(I.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let J=ne.attributes,Z=Y.getAttributes(),re=O.defaultAttributeValues;for(let ce in Z){let be=Z[ce];if(be.location>=0){let X=J[ce];if(X===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let se=X.normalized,Se=X.itemSize,Fe=n.get(X);if(Fe===void 0)continue;let He=Fe.buffer,Oe=Fe.type,rt=Fe.bytesPerElement,Ze=i.isWebGL2===!0&&(Oe===t.INT||Oe===t.UNSIGNED_INT||X.gpuType===k0);if(X.isInterleavedBufferAttribute){let gt=X.data,H=gt.stride,vn=X.offset;if(gt.isInstancedInterleavedBuffer){for(let Xe=0;Xe<be.locationSize;Xe++)C(be.location+Xe,gt.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Xe=0;Xe<be.locationSize;Xe++)w(be.location+Xe);t.bindBuffer(t.ARRAY_BUFFER,He);for(let Xe=0;Xe<be.locationSize;Xe++)T(be.location+Xe,Se/be.locationSize,Oe,se,H*rt,(vn+Se/be.locationSize*Xe)*rt,Ze)}else{if(X.isInstancedBufferAttribute){for(let gt=0;gt<be.locationSize;gt++)C(be.location+gt,X.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let gt=0;gt<be.locationSize;gt++)w(be.location+gt);t.bindBuffer(t.ARRAY_BUFFER,He);for(let gt=0;gt<be.locationSize;gt++)T(be.location+gt,Se/be.locationSize,Oe,se,Se*rt,Se/be.locationSize*gt*rt,Ze)}}else if(re!==void 0){let se=re[ce];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(be.location,se);break;case 3:t.vertexAttrib3fv(be.location,se);break;case 4:t.vertexAttrib4fv(be.location,se);break;default:t.vertexAttrib1fv(be.location,se)}}}}A()}function M(){K();for(let I in o){let O=o[I];for(let Y in O){let ne=O[Y];for(let J in ne)m(ne[J].object),delete ne[J];delete O[Y]}delete o[I]}}function S(I){if(o[I.id]===void 0)return;let O=o[I.id];for(let Y in O){let ne=O[Y];for(let J in ne)m(ne[J].object),delete ne[J];delete O[Y]}delete o[I.id]}function V(I){for(let O in o){let Y=o[O];if(Y[I.id]===void 0)continue;let ne=Y[I.id];for(let J in ne)m(ne[J].object),delete ne[J];delete Y[I.id]}}function K(){oe(),h=!0,c!==l&&(c=l,f(c.object))}function oe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:K,resetDefaultState:oe,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:V,initAttributes:v,enableAttribute:w,disableUnusedAttributes:A}}function fb(t,e,n,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){t.drawArrays(r,h,u),n.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,m;if(s)f=t,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,d),n.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];n.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function pb(t,e,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",o=n.precision!==void 0?n.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),p=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,w=a||e.has("OES_texture_float"),C=v&&w,A=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:w,floatVertexTextures:C,maxSamples:A}}function mb(t){let e=this,n=null,i=0,s=!1,r=!1,a=new _s,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,v=y*4,w=p.clippingState||null;l.value=w,w=h(m,d,v,f);for(let C=0;C!==v;++C)w[C]=n[C];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,w=f;v!==_;++v,w+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function gb(t){let e=new WeakMap;function n(a,o){return o===nd?a.mapping=Ia:o===id&&(a.mapping=Da),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nd||o===id)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dd(l.height/2);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Fa=class extends bc{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ta=4,t0=[.125,.215,.35,.446,.526,.582],Sr=20,Wu=new Fa,n0=new Te,Xu=null,$u=0,qu=0,Mr=(1+Math.sqrt(5))/2,ya=1/Mr,i0=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Mr,ya),new R(0,Mr,-ya),new R(ya,0,Mr),new R(-ya,0,Mr),new R(Mr,ya,0),new R(-Mr,ya,0)],Ec=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){Xu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,$u,qu),e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ia||e.mapping===Da?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Hi,format:zi,colorSpace:Ms,depthBuffer:!1},s=s0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s0(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_b(r)),this._blurMaterial=vb(r,e,n)}return s}_compileMaterial(e){let n=new Ht(this._lodPlanes[0],e);this._renderer.compile(n,Wu)}_sceneToCubeUV(e,n,i,s){let o=new Cn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(n0),h.toneMapping=qs,h.autoClear=!1;let f=new In({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),m=new Ht(new Bo,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(n0),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Zl(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Ia||e.mapping===Da;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Wu)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=i0[(s-1)%i0.length];this._blur(e,s-1,s,r,a)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Sr-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Sr;g>Sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Sr}`);let p=[],y=0;for(let T=0;T<Sr;++T){let q=T/_,M=Math.exp(-q*q/2);p.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let w=this._sizeLods[s],C=3*w*(s>v-Ta?s-v+Ta:0),A=4*(this._cubeSize-w);Zl(n,C,A,3*w,2*w),l.setRenderTarget(n),l.render(u,Wu)}};function _b(t){let e=[],n=[],i=[],s=t,r=t-Ta+1+t0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Ta?l=t0[a-t+Ta-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),v=new Float32Array(g*m*f),w=new Float32Array(p*m*f);for(let A=0;A<f;A++){let T=A%3*2/3-1,q=A>2?0:-1,M=[T,q,0,T+2/3,q,0,T+2/3,q+1,0,T,q,0,T+2/3,q+1,0,T,q+1,0];y.set(M,_*m*A),v.set(d,g*m*A);let S=[A,A,A,A,A,A];w.set(S,p*m*A)}let C=new $t;C.setAttribute("position",new mt(y,_)),C.setAttribute("uv",new mt(v,g)),C.setAttribute("faceIndex",new mt(w,p)),e.push(C),s>Ta&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function s0(t,e,n){let i=new Yn(t,e,n);return i.texture.mapping=Vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zl(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function vb(t,e,n){let i=new Float32Array(Sr),s=new R(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ef(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function r0(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ef(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function a0(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ef(){return`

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
	`}function xb(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===nd||l===id,h=l===Ia||l===Da;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return n===null&&(n=new Ec(t)),u=c?n.fromEquirectangular(o,u):n.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new Ec(t));let d=c?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function yb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mb(t,e,n,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],t.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],t.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let v=0,w=y.length;v<w;v+=3){let C=y[v+0],A=y[v+1],T=y[v+2];d.push(C,A,A,T,T,C)}}else if(m!==void 0){let y=m.array;_=m.version;for(let v=0,w=y.length/3-1;v<w;v+=3){let C=v+0,A=v+1,T=v+2;d.push(C,A,A,T,T,C)}}else return;let g=new(Y0(d)?Mc:yc)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bb(t,e,n,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,m){t.drawElements(r,m,o,f*l),n.update(m,r,1)}function u(f,m,_){if(_===0)return;let g,p;if(s)g=t,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,f*l,_),n.update(m,r,_)}function d(f,m,_){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<_;p++)this.render(f[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,f,0,_);let p=0;for(let y=0;y<_;y++)p+=m[y];n.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Sb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Eb(t,e){return t[0]-e[0]}function wb(t,e){return Math.abs(e[1])-Math.abs(t[1])}function Tb(t,e,n){let i={},s=new Float32Array(8),r=new WeakMap,a=new Tn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==m){let I=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],q=0;y===!0&&(q=1),v===!0&&(q=2),w===!0&&(q=3);let M=h.attributes.position.count*q,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let V=new Float32Array(M*S*4*m),K=new gc(V,M,S,m);K.type=$s,K.needsUpdate=!0;let oe=q*4;for(let O=0;O<m;O++){let Y=C[O],ne=A[O],J=T[O],Z=M*S*4*O;for(let re=0;re<Y.count;re++){let ce=re*oe;y===!0&&(a.fromBufferAttribute(Y,re),V[Z+ce+0]=a.x,V[Z+ce+1]=a.y,V[Z+ce+2]=a.z,V[Z+ce+3]=0),v===!0&&(a.fromBufferAttribute(ne,re),V[Z+ce+4]=a.x,V[Z+ce+5]=a.y,V[Z+ce+6]=a.z,V[Z+ce+7]=0),w===!0&&(a.fromBufferAttribute(J,re),V[Z+ce+8]=a.x,V[Z+ce+9]=a.y,V[Z+ce+10]=a.z,V[Z+ce+11]=J.itemSize===4?a.w:1)}}_={count:m,texture:K,size:new de(M,S)},r.set(h,_),h.addEventListener("dispose",I)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(t,"morphTargetBaseInfluence",p),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,m=i[h.id];if(m===void 0||m.length!==f){m=[];for(let v=0;v<f;v++)m[v]=[v,0];i[h.id]=m}for(let v=0;v<f;v++){let w=m[v];w[0]=v,w[1]=d[v]}m.sort(wb);for(let v=0;v<8;v++)v<f&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Eb);let _=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let w=o[v],C=w[0],A=w[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[C]&&h.setAttribute("morphTarget"+v,_[C]),g&&h.getAttribute("morphNormal"+v)!==g[C]&&h.setAttribute("morphNormal"+v,g[C]),s[v]=A,p+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",s)}}return{update:l}}function Ab(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var wc=class extends fi{constructor(e,n,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Tr,h!==Tr&&h!==Na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Tr&&(i=Xs),i===void 0&&h===Na&&(i=wr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},J0=new fi,Q0=new wc(1,1);Q0.compareFunction=q0;var eg=new gc,tg=new hd,ng=new Sc,o0=[],l0=[],c0=new Float32Array(16),h0=new Float32Array(9),u0=new Float32Array(4);function Ha(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=o0[s];if(r===void 0&&(r=new Float32Array(s),o0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function yn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Mn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xc(t,e){let n=l0[e];n===void 0&&(n=new Int32Array(e),l0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Rb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Cb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2fv(this.addr,e),Mn(n,e)}}function Pb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;t.uniform3fv(this.addr,e),Mn(n,e)}}function Lb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4fv(this.addr,e),Mn(n,e)}}function Ib(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Mn(n,e)}else{if(yn(n,i))return;u0.set(i),t.uniformMatrix2fv(this.addr,!1,u0),Mn(n,i)}}function Db(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Mn(n,e)}else{if(yn(n,i))return;h0.set(i),t.uniformMatrix3fv(this.addr,!1,h0),Mn(n,i)}}function Nb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Mn(n,e)}else{if(yn(n,i))return;c0.set(i),t.uniformMatrix4fv(this.addr,!1,c0),Mn(n,i)}}function Ub(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Fb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2iv(this.addr,e),Mn(n,e)}}function Ob(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3iv(this.addr,e),Mn(n,e)}}function Bb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4iv(this.addr,e),Mn(n,e)}}function kb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function zb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2uiv(this.addr,e),Mn(n,e)}}function Hb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3uiv(this.addr,e),Mn(n,e)}}function Vb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4uiv(this.addr,e),Mn(n,e)}}function Gb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r=this.type===t.SAMPLER_2D_SHADOW?Q0:J0;n.setTexture2D(e||r,s)}function Wb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||tg,s)}function Xb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||ng,s)}function $b(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||eg,s)}function qb(t){switch(t){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Lb;case 35674:return Ib;case 35675:return Db;case 35676:return Nb;case 5124:case 35670:return Ub;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return zb;case 36295:return Hb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return $b}}function Yb(t,e){t.uniform1fv(this.addr,e)}function jb(t,e){let n=Ha(e,this.size,2);t.uniform2fv(this.addr,n)}function Zb(t,e){let n=Ha(e,this.size,3);t.uniform3fv(this.addr,n)}function Kb(t,e){let n=Ha(e,this.size,4);t.uniform4fv(this.addr,n)}function Jb(t,e){let n=Ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Qb(t,e){let n=Ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function e3(t,e){let n=Ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function t3(t,e){t.uniform1iv(this.addr,e)}function n3(t,e){t.uniform2iv(this.addr,e)}function i3(t,e){t.uniform3iv(this.addr,e)}function s3(t,e){t.uniform4iv(this.addr,e)}function r3(t,e){t.uniform1uiv(this.addr,e)}function a3(t,e){t.uniform2uiv(this.addr,e)}function o3(t,e){t.uniform3uiv(this.addr,e)}function l3(t,e){t.uniform4uiv(this.addr,e)}function c3(t,e,n){let i=this.cache,s=e.length,r=Xc(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||J0,r[a])}function h3(t,e,n){let i=this.cache,s=e.length,r=Xc(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||tg,r[a])}function u3(t,e,n){let i=this.cache,s=e.length,r=Xc(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||ng,r[a])}function d3(t,e,n){let i=this.cache,s=e.length,r=Xc(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||eg,r[a])}function f3(t){switch(t){case 5126:return Yb;case 35664:return jb;case 35665:return Zb;case 35666:return Kb;case 35674:return Jb;case 35675:return Qb;case 35676:return e3;case 5124:case 35670:return t3;case 35667:case 35671:return n3;case 35668:case 35672:return i3;case 35669:case 35673:return s3;case 5125:return r3;case 36294:return a3;case 36295:return o3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return c3;case 35679:case 36299:case 36307:return h3;case 35680:case 36300:case 36308:case 36293:return u3;case 36289:case 36303:case 36311:case 36292:return d3}}var fd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qb(n.type)}},pd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=f3(n.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function d0(t,e){t.seq.push(e),t.map[e.id]=e}function p3(t,e,n){let i=t.name,s=i.length;for(Yu.lastIndex=0;;){let r=Yu.exec(i),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){d0(n,c===void 0?new fd(o,t,e):new pd(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new md(o),d0(n,u)),n=u}}}var La=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);p3(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function f0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var m3=37297,g3=0;function _3(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function v3(t){let e=Ft.getPrimaries(Ft.workingColorSpace),n=Ft.getPrimaries(t),i;switch(e===n?i="":e===dc&&n===uc?i="LinearDisplayP3ToLinearSRGB":e===uc&&n===dc&&(i="LinearSRGBToLinearDisplayP3"),t){case Ms:case Gc:return[i,"LinearTransferOETF"];case zt:case Qd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function p0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+_3(t.getShaderSource(e),a)}else return s}function x3(t,e){let n=v3(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function y3(t,e){let n;switch(e){case qd:n="Linear";break;case Yd:n="Reinhard";break;case jd:n="OptimizedCineon";break;case Nr:n="ACESFilmic";break;case Zd:n="AgX";break;case Wx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function M3(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Aa).join(`
`)}function b3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Aa).join(`
`)}function S3(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function E3(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Aa(t){return t!==""}function m0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w3=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(t){return t.replace(w3,A3)}var T3=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function A3(t,e){let n=vt[e];if(n===void 0){let i=T3.get(e);if(i!==void 0)n=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gd(n)}var R3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(t){return t.replace(R3,C3)}function C3(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function v0(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P3(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===O0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===vx?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===gs&&(e="SHADOWMAP_TYPE_VSM"),e}function L3(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ia:case Da:e="ENVMAP_TYPE_CUBE";break;case Vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I3(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Da&&(e="ENVMAP_MODE_REFRACTION"),e}function D3(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case $d:e="ENVMAP_BLENDING_MULTIPLY";break;case Vx:e="ENVMAP_BLENDING_MIX";break;case Gx:e="ENVMAP_BLENDING_ADD";break}return e}function N3(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function U3(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=P3(n),c=L3(n),h=I3(n),u=D3(n),d=N3(n),f=n.isWebGL2?"":M3(n),m=b3(n),_=S3(r),g=s.createProgram(),p,y,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Aa).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Aa).join(`
`),y.length>0&&(y+=`
`)):(p=[v0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),y=[f,v0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qs?"#define TONE_MAPPING":"",n.toneMapping!==qs?vt.tonemapping_pars_fragment:"",n.toneMapping!==qs?y3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,x3("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Aa).join(`
`)),a=gd(a),a=m0(a,n),a=g0(a,n),o=gd(o),o=m0(o,n),o=g0(o,n),a=_0(a),o=_0(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Om?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let w=v+p+a,C=v+y+o,A=f0(s,s.VERTEX_SHADER,w),T=f0(s,s.FRAGMENT_SHADER,C);s.attachShader(g,A),s.attachShader(g,T),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function q(K){if(t.debug.checkShaderErrors){let oe=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(T).trim(),Y=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,A,T);else{let J=p0(s,A,"vertex"),Z=p0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+oe+`
`+J+`
`+Z)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(I===""||O==="")&&(ne=!1);ne&&(K.diagnostics={runnable:Y,programLog:oe,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:y}})}s.deleteShader(A),s.deleteShader(T),M=new La(s,g),S=E3(s,g)}let M;this.getUniforms=function(){return M===void 0&&q(this),M};let S;this.getAttributes=function(){return S===void 0&&q(this),S};let V=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(g,m3)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=T,this}var F3=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new vd(e),n.set(e,i)),i}},vd=class{constructor(e){this.id=F3++,this.code=e,this.usedTimes=0}};function O3(t,e,n,i,s,r,a){let o=new xc,l=new _d,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function g(M,S,V,K,oe){let I=K.fog,O=oe.geometry,Y=M.isMeshStandardMaterial?K.environment:null,ne=(M.isMeshStandardMaterial?n:e).get(M.envMap||Y),J=ne&&ne.mapping===Vc?ne.image.height:null,Z=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=re!==void 0?re.length:0,be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let X,se,Se,Fe;if(Z){let ye=Zi[Z];X=ye.vertexShader,se=ye.fragmentShader}else X=M.vertexShader,se=M.fragmentShader,l.update(M),Se=l.getVertexShaderID(M),Fe=l.getFragmentShaderID(M);let He=t.getRenderTarget(),Oe=oe.isInstancedMesh===!0,rt=oe.isBatchedMesh===!0,Ze=!!M.map,gt=!!M.matcap,H=!!ne,vn=!!M.aoMap,Xe=!!M.lightMap,Qe=!!M.bumpMap,Ne=!!M.normalMap,Bt=!!M.displacementMap,at=!!M.emissiveMap,E=!!M.metalnessMap,x=!!M.roughnessMap,k=M.anisotropy>0,ae=M.clearcoat>0,ee=M.iridescence>0,le=M.sheen>0,Me=M.transmission>0,he=k&&!!M.anisotropyMap,xe=ae&&!!M.clearcoatMap,Le=ae&&!!M.clearcoatNormalMap,Ue=ae&&!!M.clearcoatRoughnessMap,ie=ee&&!!M.iridescenceMap,wt=ee&&!!M.iridescenceThicknessMap,$e=le&&!!M.sheenColorMap,et=le&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,Re=!!M.specularColorMap,ot=!!M.specularIntensityMap,ft=Me&&!!M.transmissionMap,bt=Me&&!!M.thicknessMap,lt=!!M.gradientMap,ge=!!M.alphaMap,P=M.alphaTest>0,U=!!M.alphaHash,z=!!M.extensions,fe=!!O.attributes.uv1,ue=!!O.attributes.uv2,it=!!O.attributes.uv3,_t=qs;return M.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(_t=t.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:se,defines:M.defines,customVertexShaderID:Se,customFragmentShaderID:Fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:rt,instancing:Oe,instancingColor:Oe&&oe.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:He===null?t.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Ms,map:Ze,matcap:gt,envMap:H,envMapMode:H&&ne.mapping,envMapCubeUVHeight:J,aoMap:vn,lightMap:Xe,bumpMap:Qe,normalMap:Ne,displacementMap:d&&Bt,emissiveMap:at,normalMapObjectSpace:Ne&&M.normalMapType===ny,normalMapTangentSpace:Ne&&M.normalMapType===Jd,metalnessMap:E,roughnessMap:x,anisotropy:k,anisotropyMap:he,clearcoat:ae,clearcoatMap:xe,clearcoatNormalMap:Le,clearcoatRoughnessMap:Ue,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:wt,sheen:le,sheenColorMap:$e,sheenRoughnessMap:et,specularMap:Pe,specularColorMap:Re,specularIntensityMap:ot,transmission:Me,transmissionMap:ft,thicknessMap:bt,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Ca,alphaMap:ge,alphaTest:P,alphaHash:U,combine:M.combine,mapUv:Ze&&_(M.map.channel),aoMapUv:vn&&_(M.aoMap.channel),lightMapUv:Xe&&_(M.lightMap.channel),bumpMapUv:Qe&&_(M.bumpMap.channel),normalMapUv:Ne&&_(M.normalMap.channel),displacementMapUv:Bt&&_(M.displacementMap.channel),emissiveMapUv:at&&_(M.emissiveMap.channel),metalnessMapUv:E&&_(M.metalnessMap.channel),roughnessMapUv:x&&_(M.roughnessMap.channel),anisotropyMapUv:he&&_(M.anisotropyMap.channel),clearcoatMapUv:xe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&_(M.sheenRoughnessMap.channel),specularMapUv:Pe&&_(M.specularMap.channel),specularColorMapUv:Re&&_(M.specularColorMap.channel),specularIntensityMapUv:ot&&_(M.specularIntensityMap.channel),transmissionMapUv:ft&&_(M.transmissionMap.channel),thicknessMapUv:bt&&_(M.thicknessMap.channel),alphaMapUv:ge&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ne||k),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:fe,vertexUv2s:ue,vertexUv3s:it,pointsUvs:oe.isPoints===!0&&!!O.attributes.uv&&(Ze||ge),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:oe.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&V.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ze&&M.map.isVideoTexture===!0&&Ft.getTransfer(M.map.colorSpace)===Wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:z&&M.extensions.derivatives===!0,extensionFragDepth:z&&M.extensions.fragDepth===!0,extensionDrawBuffers:z&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:z&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:z&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let V in M.defines)S.push(V),S.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(t.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function w(M){let S=m[M.type],V;if(S){let K=Zi[S];V=er.clone(K.uniforms)}else V=M.uniforms;return V}function C(M,S){let V;for(let K=0,oe=c.length;K<oe;K++){let I=c[K];if(I.cacheKey===S){V=I,++V.usedTimes;break}}return V===void 0&&(V=new U3(t,S,M,r),c.push(V)),V}function A(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function T(M){l.remove(M)}function q(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:q}}function B3(){let t=new WeakMap;function e(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function n(r){t.delete(r)}function i(r,a,o){t.get(r)[a]=o}function s(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:s}}function k3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function x0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function y0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,d,f,m,_,g){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,d,f,m,_,g){let p=a(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,m,_,g){let p=a(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(u,d){n.length>1&&n.sort(u||k3),i.length>1&&i.sort(d||x0),s.length>1&&s.sort(d||x0)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z3(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new y0,t.set(i,[a])):s>=r.length?(a=new y0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function H3(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new R,color:new Te};break;case"SpotLight":n={position:new R,direction:new R,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new R,color:new Te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new R,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":n={color:new Te,position:new R,halfWidth:new R,halfHeight:new R};break}return t[e.id]=n,n}}}function V3(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var G3=0;function W3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function X3(t,e){let n=new H3,i=V3(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,a=new Qt,o=new Qt;function l(h,u){let d=0,f=0,m=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let _=0,g=0,p=0,y=0,v=0,w=0,C=0,A=0,T=0,q=0,M=0;h.sort(W3);let S=u===!0?Math.PI:1;for(let K=0,oe=h.length;K<oe;K++){let I=h[K],O=I.color,Y=I.intensity,ne=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=O.r*Y*S,f+=O.g*Y*S,m+=O.b*Y*S;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(I.sh.coefficients[Z],Y);M++}else if(I.isDirectionalLight){let Z=n.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity*S),I.castShadow){let re=I.shadow,ce=i.get(I);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.directionalShadow[_]=ce,s.directionalShadowMap[_]=J,s.directionalShadowMatrix[_]=I.shadow.matrix,w++}s.directional[_]=Z,_++}else if(I.isSpotLight){let Z=n.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(O).multiplyScalar(Y*S),Z.distance=ne,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,s.spot[p]=Z;let re=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,re.updateMatrices(I),I.castShadow&&q++),s.spotLightMatrix[p]=re.matrix,I.castShadow){let ce=i.get(I);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.spotShadow[p]=ce,s.spotShadowMap[p]=J,A++}p++}else if(I.isRectAreaLight){let Z=n.get(I);Z.color.copy(O).multiplyScalar(Y),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=Z,y++}else if(I.isPointLight){let Z=n.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity*S),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let re=I.shadow,ce=i.get(I);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,s.pointShadow[g]=ce,s.pointShadowMap[g]=J,s.pointShadowMatrix[g]=I.shadow.matrix,C++}s.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=n.get(I);Z.skyColor.copy(I.color).multiplyScalar(Y*S),Z.groundColor.copy(I.groundColor).multiplyScalar(Y*S),s.hemi[v]=Z,v++}}y>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=m;let V=s.hash;(V.directionalLength!==_||V.pointLength!==g||V.spotLength!==p||V.rectAreaLength!==y||V.hemiLength!==v||V.numDirectionalShadows!==w||V.numPointShadows!==C||V.numSpotShadows!==A||V.numSpotMaps!==T||V.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+T-q,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=M,V.directionalLength=_,V.pointLength=g,V.spotLength=p,V.rectAreaLength=y,V.hemiLength=v,V.numDirectionalShadows=w,V.numPointShadows=C,V.numSpotShadows=A,V.numSpotMaps=T,V.numLightProbes=M,s.version=G3++)}function c(h,u){let d=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let w=h[y];if(w.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),d++}else if(w.isSpotLight){let C=s.spot[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),o.identity(),a.copy(w.matrixWorld),a.premultiply(p),o.extractRotation(a),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let C=s.point[f];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let C=s.hemi[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function M0(t,e){let n=new X3(t,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){n.setup(i,u)}function c(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $3(t,e){let n=new WeakMap;function i(r,a=0){let o=n.get(r),l;return o===void 0?(l=new M0(t,e),n.set(r,[l])):a>=o.length?(l=new M0(t,e),o.push(l)):l=o[a],l}function s(){n=new WeakMap}return{get:i,dispose:s}}var xd=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ey,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`;function j3(t,e,n){let i=new ko,s=new de,r=new de,a=new Tn,o=new xd({depthPacking:ty}),l=new yd,c={},h=n.maxTextureSize,u={[js]:ei,[ei]:js,[Pn]:Pn},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:q3,fragmentShader:Y3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=O0;let p=this.type;this.render=function(A,T,q){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=t.getRenderTarget(),S=t.getActiveCubeFace(),V=t.getActiveMipmapLevel(),K=t.state;K.setBlending(Ki),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let oe=p!==gs&&this.type===gs,I=p===gs&&this.type!==gs;for(let O=0,Y=A.length;O<Y;O++){let ne=A[O],J=ne.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Z=J.getFrameExtents();if(s.multiply(Z),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,J.mapSize.y=r.y)),J.map===null||oe===!0||I===!0){let ce=this.type!==gs?{minFilter:qn,magFilter:qn}:{};J.map!==null&&J.map.dispose(),J.map=new Yn(s.x,s.y,ce),J.map.texture.name=ne.name+".shadowMap",J.camera.updateProjectionMatrix()}t.setRenderTarget(J.map),t.clear();let re=J.getViewportCount();for(let ce=0;ce<re;ce++){let be=J.getViewport(ce);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),K.viewport(a),J.updateMatrices(ne,ce),i=J.getFrustum(),w(T,q,J.camera,ne,this.type)}J.isPointLightShadow!==!0&&this.type===gs&&y(J,q),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(M,S,V)};function y(A,T){let q=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(T,null,q,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(T,null,q,f,_,null)}function v(A,T,q,M){let S=null,V=q.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(V!==void 0)S=V;else if(S=q.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let K=S.uuid,oe=T.uuid,I=c[K];I===void 0&&(I={},c[K]=I);let O=I[oe];O===void 0&&(O=S.clone(),I[oe]=O,T.addEventListener("dispose",C)),S=O}if(S.visible=T.visible,S.wireframe=T.wireframe,M===gs?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,q.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let K=t.properties.get(S);K.light=q}return S}function w(A,T,q,M,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===gs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld);let oe=e.update(A),I=A.material;if(Array.isArray(I)){let O=oe.groups;for(let Y=0,ne=O.length;Y<ne;Y++){let J=O[Y],Z=I[J.materialIndex];if(Z&&Z.visible){let re=v(A,Z,M,S);A.onBeforeShadow(t,A,T,q,oe,re,J),t.renderBufferDirect(q,null,oe,re,A,J),A.onAfterShadow(t,A,T,q,oe,re,J)}}}else if(I.visible){let O=v(A,I,M,S);A.onBeforeShadow(t,A,T,q,oe,O,null),t.renderBufferDirect(q,null,oe,O,A,null),A.onAfterShadow(t,A,T,q,oe,O,null)}}let K=A.children;for(let oe=0,I=K.length;oe<I;oe++)w(K[oe],T,q,M,S)}function C(A){A.target.removeEventListener("dispose",C);for(let q in c){let M=c[q],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Z3(t,e,n){let i=n.isWebGL2;function s(){let P=!1,U=new Tn,z=null,fe=new Tn(0,0,0,0);return{setMask:function(ue){z!==ue&&!P&&(t.colorMask(ue,ue,ue,ue),z=ue)},setLocked:function(ue){P=ue},setClear:function(ue,it,_t,Rt,ye){ye===!0&&(ue*=Rt,it*=Rt,_t*=Rt),U.set(ue,it,_t,Rt),fe.equals(U)===!1&&(t.clearColor(ue,it,_t,Rt),fe.copy(U))},reset:function(){P=!1,z=null,fe.set(-1,0,0,0)}}}function r(){let P=!1,U=null,z=null,fe=null;return{setTest:function(ue){ue?rt(t.DEPTH_TEST):Ze(t.DEPTH_TEST)},setMask:function(ue){U!==ue&&!P&&(t.depthMask(ue),U=ue)},setFunc:function(ue){if(z!==ue){switch(ue){case Ux:t.depthFunc(t.NEVER);break;case Fx:t.depthFunc(t.ALWAYS);break;case Ox:t.depthFunc(t.LESS);break;case oc:t.depthFunc(t.LEQUAL);break;case Bx:t.depthFunc(t.EQUAL);break;case kx:t.depthFunc(t.GEQUAL);break;case zx:t.depthFunc(t.GREATER);break;case Hx:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}z=ue}},setLocked:function(ue){P=ue},setClear:function(ue){fe!==ue&&(t.clearDepth(ue),fe=ue)},reset:function(){P=!1,U=null,z=null,fe=null}}}function a(){let P=!1,U=null,z=null,fe=null,ue=null,it=null,_t=null,Rt=null,ye=null;return{setTest:function(Tt){P||(Tt?rt(t.STENCIL_TEST):Ze(t.STENCIL_TEST))},setMask:function(Tt){U!==Tt&&!P&&(t.stencilMask(Tt),U=Tt)},setFunc:function(Tt,kt,Yt){(z!==Tt||fe!==kt||ue!==Yt)&&(t.stencilFunc(Tt,kt,Yt),z=Tt,fe=kt,ue=Yt)},setOp:function(Tt,kt,Yt){(it!==Tt||_t!==kt||Rt!==Yt)&&(t.stencilOp(Tt,kt,Yt),it=Tt,_t=kt,Rt=Yt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){ye!==Tt&&(t.clearStencil(Tt),ye=Tt)},reset:function(){P=!1,U=null,z=null,fe=null,ue=null,it=null,_t=null,Rt=null,ye=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,_=[],g=null,p=!1,y=null,v=null,w=null,C=null,A=null,T=null,q=null,M=new Te(0,0,0),S=0,V=!1,K=null,oe=null,I=null,O=null,Y=null,ne=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Z=0,re=t.getParameter(t.VERSION);re.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(re)[1]),J=Z>=1):re.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),J=Z>=2);let ce=null,be={},X=t.getParameter(t.SCISSOR_BOX),se=t.getParameter(t.VIEWPORT),Se=new Tn().fromArray(X),Fe=new Tn().fromArray(se);function He(P,U,z,fe){let ue=new Uint8Array(4),it=t.createTexture();t.bindTexture(P,it),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let _t=0;_t<z;_t++)i&&(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)?t.texImage3D(U,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(U+_t,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return it}let Oe={};Oe[t.TEXTURE_2D]=He(t.TEXTURE_2D,t.TEXTURE_2D,1),Oe[t.TEXTURE_CUBE_MAP]=He(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Oe[t.TEXTURE_2D_ARRAY]=He(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Oe[t.TEXTURE_3D]=He(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),rt(t.DEPTH_TEST),l.setFunc(oc),at(!1),E(nm),rt(t.CULL_FACE),Ne(Ki);function rt(P){d[P]!==!0&&(t.enable(P),d[P]=!0)}function Ze(P){d[P]!==!1&&(t.disable(P),d[P]=!1)}function gt(P,U){return f[P]!==U?(t.bindFramebuffer(P,U),f[P]=U,i&&(P===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=U),P===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=U)),!0):!1}function H(P,U){let z=_,fe=!1;if(P)if(z=m.get(U),z===void 0&&(z=[],m.set(U,z)),P.isWebGLMultipleRenderTargets){let ue=P.texture;if(z.length!==ue.length||z[0]!==t.COLOR_ATTACHMENT0){for(let it=0,_t=ue.length;it<_t;it++)z[it]=t.COLOR_ATTACHMENT0+it;z.length=ue.length,fe=!0}}else z[0]!==t.COLOR_ATTACHMENT0&&(z[0]=t.COLOR_ATTACHMENT0,fe=!0);else z[0]!==t.BACK&&(z[0]=t.BACK,fe=!0);fe&&(n.isWebGL2?t.drawBuffers(z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(z))}function vn(P){return g!==P?(t.useProgram(P),g=P,!0):!1}let Xe={[br]:t.FUNC_ADD,[yx]:t.FUNC_SUBTRACT,[Mx]:t.FUNC_REVERSE_SUBTRACT};if(i)Xe[rm]=t.MIN,Xe[am]=t.MAX;else{let P=e.get("EXT_blend_minmax");P!==null&&(Xe[rm]=P.MIN_EXT,Xe[am]=P.MAX_EXT)}let Qe={[bx]:t.ZERO,[Sx]:t.ONE,[Ex]:t.SRC_COLOR,[ed]:t.SRC_ALPHA,[Px]:t.SRC_ALPHA_SATURATE,[Rx]:t.DST_COLOR,[Tx]:t.DST_ALPHA,[wx]:t.ONE_MINUS_SRC_COLOR,[td]:t.ONE_MINUS_SRC_ALPHA,[Cx]:t.ONE_MINUS_DST_COLOR,[Ax]:t.ONE_MINUS_DST_ALPHA,[Lx]:t.CONSTANT_COLOR,[Ix]:t.ONE_MINUS_CONSTANT_COLOR,[Dx]:t.CONSTANT_ALPHA,[Nx]:t.ONE_MINUS_CONSTANT_ALPHA};function Ne(P,U,z,fe,ue,it,_t,Rt,ye,Tt){if(P===Ki){p===!0&&(Ze(t.BLEND),p=!1);return}if(p===!1&&(rt(t.BLEND),p=!0),P!==xx){if(P!==y||Tt!==V){if((v!==br||A!==br)&&(t.blendEquation(t.FUNC_ADD),v=br,A=br),Tt)switch(P){case Ca:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case an:t.blendFunc(t.ONE,t.ONE);break;case im:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case sm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ca:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case an:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case im:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case sm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,C=null,T=null,q=null,M.set(0,0,0),S=0,y=P,V=Tt}return}ue=ue||U,it=it||z,_t=_t||fe,(U!==v||ue!==A)&&(t.blendEquationSeparate(Xe[U],Xe[ue]),v=U,A=ue),(z!==w||fe!==C||it!==T||_t!==q)&&(t.blendFuncSeparate(Qe[z],Qe[fe],Qe[it],Qe[_t]),w=z,C=fe,T=it,q=_t),(Rt.equals(M)===!1||ye!==S)&&(t.blendColor(Rt.r,Rt.g,Rt.b,ye),M.copy(Rt),S=ye),y=P,V=!1}function Bt(P,U){P.side===Pn?Ze(t.CULL_FACE):rt(t.CULL_FACE);let z=P.side===ei;U&&(z=!z),at(z),P.blending===Ca&&P.transparent===!1?Ne(Ki):Ne(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),o.setMask(P.colorWrite);let fe=P.stencilWrite;c.setTest(fe),fe&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),k(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(t.SAMPLE_ALPHA_TO_COVERAGE):Ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function at(P){K!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),K=P)}function E(P){P!==gx?(rt(t.CULL_FACE),P!==oe&&(P===nm?t.cullFace(t.BACK):P===_x?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ze(t.CULL_FACE),oe=P}function x(P){P!==I&&(J&&t.lineWidth(P),I=P)}function k(P,U,z){P?(rt(t.POLYGON_OFFSET_FILL),(O!==U||Y!==z)&&(t.polygonOffset(U,z),O=U,Y=z)):Ze(t.POLYGON_OFFSET_FILL)}function ae(P){P?rt(t.SCISSOR_TEST):Ze(t.SCISSOR_TEST)}function ee(P){P===void 0&&(P=t.TEXTURE0+ne-1),ce!==P&&(t.activeTexture(P),ce=P)}function le(P,U,z){z===void 0&&(ce===null?z=t.TEXTURE0+ne-1:z=ce);let fe=be[z];fe===void 0&&(fe={type:void 0,texture:void 0},be[z]=fe),(fe.type!==P||fe.texture!==U)&&(ce!==z&&(t.activeTexture(z),ce=z),t.bindTexture(P,U||Oe[P]),fe.type=P,fe.texture=U)}function Me(){let P=be[ce];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function he(){try{t.compressedTexImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{t.texSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ue(){try{t.texSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function wt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $e(){try{t.texStorage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{t.texStorage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(){try{t.texImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{t.texImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(P){Se.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),Se.copy(P))}function ft(P){Fe.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),Fe.copy(P))}function bt(P,U){let z=u.get(U);z===void 0&&(z=new WeakMap,u.set(U,z));let fe=z.get(P);fe===void 0&&(fe=t.getUniformBlockIndex(U,P.name),z.set(P,fe))}function lt(P,U){let fe=u.get(U).get(P);h.get(U)!==fe&&(t.uniformBlockBinding(U,fe,P.__bindingPointIndex),h.set(U,fe))}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ce=null,be={},f={},m=new WeakMap,_=[],g=null,p=!1,y=null,v=null,w=null,C=null,A=null,T=null,q=null,M=new Te(0,0,0),S=0,V=!1,K=null,oe=null,I=null,O=null,Y=null,Se.set(0,0,t.canvas.width,t.canvas.height),Fe.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:rt,disable:Ze,bindFramebuffer:gt,drawBuffers:H,useProgram:vn,setBlending:Ne,setMaterial:Bt,setFlipSided:at,setCullFace:E,setLineWidth:x,setPolygonOffset:k,setScissorTest:ae,activeTexture:ee,bindTexture:le,unbindTexture:Me,compressedTexImage2D:he,compressedTexImage3D:xe,texImage2D:Pe,texImage3D:Re,updateUBOMapping:bt,uniformBlockBinding:lt,texStorage2D:$e,texStorage3D:et,texSubImage2D:Le,texSubImage3D:Ue,compressedTexSubImage2D:ie,compressedTexSubImage3D:wt,scissor:ot,viewport:ft,reset:ge}}function K3(t,e,n,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return f?new OffscreenCanvas(E,x):Oo("canvas")}function _(E,x,k,ae){let ee=1;if((E.width>ae||E.height>ae)&&(ee=ae/Math.max(E.width,E.height)),ee<1||x===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let le=x?ld:Math.floor,Me=le(ee*E.width),he=le(ee*E.height);u===void 0&&(u=m(Me,he));let xe=k?m(Me,he):u;return xe.width=Me,xe.height=he,xe.getContext("2d").drawImage(E,0,0,Me,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Me+"x"+he+")."),xe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function g(E){return Bm(E.width)&&Bm(E.height)}function p(E){return o?!1:E.wrapS!==di||E.wrapT!==di||E.minFilter!==qn&&E.minFilter!==yi}function y(E,x){return E.generateMipmaps&&x&&E.minFilter!==qn&&E.minFilter!==yi}function v(E){t.generateMipmap(E)}function w(E,x,k,ae,ee=!1){if(o===!1)return x;if(E!==null){if(t[E]!==void 0)return t[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let le=x;if(x===t.RED&&(k===t.FLOAT&&(le=t.R32F),k===t.HALF_FLOAT&&(le=t.R16F),k===t.UNSIGNED_BYTE&&(le=t.R8)),x===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(le=t.R8UI),k===t.UNSIGNED_SHORT&&(le=t.R16UI),k===t.UNSIGNED_INT&&(le=t.R32UI),k===t.BYTE&&(le=t.R8I),k===t.SHORT&&(le=t.R16I),k===t.INT&&(le=t.R32I)),x===t.RG&&(k===t.FLOAT&&(le=t.RG32F),k===t.HALF_FLOAT&&(le=t.RG16F),k===t.UNSIGNED_BYTE&&(le=t.RG8)),x===t.RGBA){let Me=ee?hc:Ft.getTransfer(ae);k===t.FLOAT&&(le=t.RGBA32F),k===t.HALF_FLOAT&&(le=t.RGBA16F),k===t.UNSIGNED_BYTE&&(le=Me===Wt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT_4_4_4_4&&(le=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(le=t.RGB5_A1)}return(le===t.R16F||le===t.R32F||le===t.RG16F||le===t.RG32F||le===t.RGBA16F||le===t.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function C(E,x,k){return y(E,k)===!0||E.isFramebufferTexture&&E.minFilter!==qn&&E.minFilter!==yi?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){return E===qn||E===om||E===vu?t.NEAREST:t.LINEAR}function T(E){let x=E.target;x.removeEventListener("dispose",T),M(x),x.isVideoTexture&&h.delete(x)}function q(E){let x=E.target;x.removeEventListener("dispose",q),V(x)}function M(E){let x=i.get(E);if(x.__webglInit===void 0)return;let k=E.source,ae=d.get(k);if(ae){let ee=ae[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(E),Object.keys(ae).length===0&&d.delete(k)}i.remove(E)}function S(E){let x=i.get(E);t.deleteTexture(x.__webglTexture);let k=E.source,ae=d.get(k);delete ae[x.__cacheKey],a.memory.textures--}function V(E){let x=E.texture,k=i.get(E),ae=i.get(x);if(ae.__webglTexture!==void 0&&(t.deleteTexture(ae.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(k.__webglFramebuffer[ee]))for(let le=0;le<k.__webglFramebuffer[ee].length;le++)t.deleteFramebuffer(k.__webglFramebuffer[ee][le]);else t.deleteFramebuffer(k.__webglFramebuffer[ee]);k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer[ee])}else{if(Array.isArray(k.__webglFramebuffer))for(let ee=0;ee<k.__webglFramebuffer.length;ee++)t.deleteFramebuffer(k.__webglFramebuffer[ee]);else t.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&t.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ee=0;ee<k.__webglColorRenderbuffer.length;ee++)k.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(k.__webglColorRenderbuffer[ee]);k.__webglDepthRenderbuffer&&t.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let ee=0,le=x.length;ee<le;ee++){let Me=i.get(x[ee]);Me.__webglTexture&&(t.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(x[ee])}i.remove(x),i.remove(E)}let K=0;function oe(){K=0}function I(){let E=K;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),K+=1,E}function O(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let k=i.get(E);if(E.isVideoTexture&&Bt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let ae=E.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Se(k,E,x);return}}n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+x)}function ne(E,x){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Se(k,E,x);return}n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+x)}function J(E,x){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Se(k,E,x);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+x)}function Z(E,x){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Fe(k,E,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+x)}let re={[Uo]:t.REPEAT,[di]:t.CLAMP_TO_EDGE,[sd]:t.MIRRORED_REPEAT},ce={[qn]:t.NEAREST,[om]:t.NEAREST_MIPMAP_NEAREST,[vu]:t.NEAREST_MIPMAP_LINEAR,[yi]:t.LINEAR,[Xx]:t.LINEAR_MIPMAP_NEAREST,[Fo]:t.LINEAR_MIPMAP_LINEAR},be={[iy]:t.NEVER,[cy]:t.ALWAYS,[sy]:t.LESS,[q0]:t.LEQUAL,[ry]:t.EQUAL,[ly]:t.GEQUAL,[ay]:t.GREATER,[oy]:t.NOTEQUAL};function X(E,x,k){if(k?(t.texParameteri(E,t.TEXTURE_WRAP_S,re[x.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,re[x.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,re[x.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,ce[x.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,ce[x.minFilter])):(t.texParameteri(E,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(E,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(x.wrapS!==di||x.wrapT!==di)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(E,t.TEXTURE_MAG_FILTER,A(x.magFilter)),t.texParameteri(E,t.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==qn&&x.minFilter!==yi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===qn||x.minFilter!==vu&&x.minFilter!==Fo||x.type===$s&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Hi&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(t.texParameterf(E,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function se(E,x){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let ae=x.source,ee=d.get(ae);ee===void 0&&(ee={},d.set(ae,ee));let le=O(x);if(le!==E.__cacheKey){ee[le]===void 0&&(ee[le]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[le].usedTimes++;let Me=ee[E.__cacheKey];Me!==void 0&&(ee[E.__cacheKey].usedTimes--,Me.usedTimes===0&&S(x)),E.__cacheKey=le,E.__webglTexture=ee[le].texture}return k}function Se(E,x,k){let ae=t.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=t.TEXTURE_3D);let ee=se(E,x),le=x.source;n.bindTexture(ae,E.__webglTexture,t.TEXTURE0+k);let Me=i.get(le);if(le.version!==Me.__version||ee===!0){n.activeTexture(t.TEXTURE0+k);let he=Ft.getPrimaries(Ft.workingColorSpace),xe=x.colorSpace===Mi?null:Ft.getPrimaries(x.colorSpace),Le=x.colorSpace===Mi||he===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ue=p(x)&&g(x.image)===!1,ie=_(x.image,Ue,!1,s.maxTextureSize);ie=at(x,ie);let wt=g(ie)||o,$e=r.convert(x.format,x.colorSpace),et=r.convert(x.type),Pe=w(x.internalFormat,$e,et,x.colorSpace,x.isVideoTexture);X(ae,x,wt);let Re,ot=x.mipmaps,ft=o&&x.isVideoTexture!==!0&&Pe!==X0,bt=Me.__version===void 0||ee===!0,lt=C(x,ie,wt);if(x.isDepthTexture)Pe=t.DEPTH_COMPONENT,o?x.type===$s?Pe=t.DEPTH_COMPONENT32F:x.type===Xs?Pe=t.DEPTH_COMPONENT24:x.type===wr?Pe=t.DEPTH24_STENCIL8:Pe=t.DEPTH_COMPONENT16:x.type===$s&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Tr&&Pe===t.DEPTH_COMPONENT&&x.type!==Kd&&x.type!==Xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=Xs,et=r.convert(x.type)),x.format===Na&&Pe===t.DEPTH_COMPONENT&&(Pe=t.DEPTH_STENCIL,x.type!==wr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=wr,et=r.convert(x.type))),bt&&(ft?n.texStorage2D(t.TEXTURE_2D,1,Pe,ie.width,ie.height):n.texImage2D(t.TEXTURE_2D,0,Pe,ie.width,ie.height,0,$e,et,null));else if(x.isDataTexture)if(ot.length>0&&wt){ft&&bt&&n.texStorage2D(t.TEXTURE_2D,lt,Pe,ot[0].width,ot[0].height);for(let ge=0,P=ot.length;ge<P;ge++)Re=ot[ge],ft?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Re.width,Re.height,$e,et,Re.data):n.texImage2D(t.TEXTURE_2D,ge,Pe,Re.width,Re.height,0,$e,et,Re.data);x.generateMipmaps=!1}else ft?(bt&&n.texStorage2D(t.TEXTURE_2D,lt,Pe,ie.width,ie.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ie.width,ie.height,$e,et,ie.data)):n.texImage2D(t.TEXTURE_2D,0,Pe,ie.width,ie.height,0,$e,et,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ft&&bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,lt,Pe,ot[0].width,ot[0].height,ie.depth);for(let ge=0,P=ot.length;ge<P;ge++)Re=ot[ge],x.format!==zi?$e!==null?ft?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,ie.depth,$e,Re.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,Pe,Re.width,Re.height,ie.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,ie.depth,$e,et,Re.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,Pe,Re.width,Re.height,ie.depth,0,$e,et,Re.data)}else{ft&&bt&&n.texStorage2D(t.TEXTURE_2D,lt,Pe,ot[0].width,ot[0].height);for(let ge=0,P=ot.length;ge<P;ge++)Re=ot[ge],x.format!==zi?$e!==null?ft?n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,Re.width,Re.height,$e,Re.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,Pe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Re.width,Re.height,$e,et,Re.data):n.texImage2D(t.TEXTURE_2D,ge,Pe,Re.width,Re.height,0,$e,et,Re.data)}else if(x.isDataArrayTexture)ft?(bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,lt,Pe,ie.width,ie.height,ie.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,$e,et,ie.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Pe,ie.width,ie.height,ie.depth,0,$e,et,ie.data);else if(x.isData3DTexture)ft?(bt&&n.texStorage3D(t.TEXTURE_3D,lt,Pe,ie.width,ie.height,ie.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,$e,et,ie.data)):n.texImage3D(t.TEXTURE_3D,0,Pe,ie.width,ie.height,ie.depth,0,$e,et,ie.data);else if(x.isFramebufferTexture){if(bt)if(ft)n.texStorage2D(t.TEXTURE_2D,lt,Pe,ie.width,ie.height);else{let ge=ie.width,P=ie.height;for(let U=0;U<lt;U++)n.texImage2D(t.TEXTURE_2D,U,Pe,ge,P,0,$e,et,null),ge>>=1,P>>=1}}else if(ot.length>0&&wt){ft&&bt&&n.texStorage2D(t.TEXTURE_2D,lt,Pe,ot[0].width,ot[0].height);for(let ge=0,P=ot.length;ge<P;ge++)Re=ot[ge],ft?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,$e,et,Re):n.texImage2D(t.TEXTURE_2D,ge,Pe,$e,et,Re);x.generateMipmaps=!1}else ft?(bt&&n.texStorage2D(t.TEXTURE_2D,lt,Pe,ie.width,ie.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,$e,et,ie)):n.texImage2D(t.TEXTURE_2D,0,Pe,$e,et,ie);y(x,wt)&&v(ae),Me.__version=le.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Fe(E,x,k){if(x.image.length!==6)return;let ae=se(E,x),ee=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+k);let le=i.get(ee);if(ee.version!==le.__version||ae===!0){n.activeTexture(t.TEXTURE0+k);let Me=Ft.getPrimaries(Ft.workingColorSpace),he=x.colorSpace===Mi?null:Ft.getPrimaries(x.colorSpace),xe=x.colorSpace===Mi||Me===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Le=x.isCompressedTexture||x.image[0].isCompressedTexture,Ue=x.image[0]&&x.image[0].isDataTexture,ie=[];for(let ge=0;ge<6;ge++)!Le&&!Ue?ie[ge]=_(x.image[ge],!1,!0,s.maxCubemapSize):ie[ge]=Ue?x.image[ge].image:x.image[ge],ie[ge]=at(x,ie[ge]);let wt=ie[0],$e=g(wt)||o,et=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),Re=w(x.internalFormat,et,Pe,x.colorSpace),ot=o&&x.isVideoTexture!==!0,ft=le.__version===void 0||ae===!0,bt=C(x,wt,$e);X(t.TEXTURE_CUBE_MAP,x,$e);let lt;if(Le){ot&&ft&&n.texStorage2D(t.TEXTURE_CUBE_MAP,bt,Re,wt.width,wt.height);for(let ge=0;ge<6;ge++){lt=ie[ge].mipmaps;for(let P=0;P<lt.length;P++){let U=lt[P];x.format!==zi?et!==null?ot?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P,0,0,U.width,U.height,et,U.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P,Re,U.width,U.height,0,U.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P,0,0,U.width,U.height,et,Pe,U.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P,Re,U.width,U.height,0,et,Pe,U.data)}}}else{lt=x.mipmaps,ot&&ft&&(lt.length>0&&bt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,bt,Re,ie[0].width,ie[0].height));for(let ge=0;ge<6;ge++)if(Ue){ot?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie[ge].width,ie[ge].height,et,Pe,ie[ge].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Re,ie[ge].width,ie[ge].height,0,et,Pe,ie[ge].data);for(let P=0;P<lt.length;P++){let z=lt[P].image[ge].image;ot?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P+1,0,0,z.width,z.height,et,Pe,z.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P+1,Re,z.width,z.height,0,et,Pe,z.data)}}else{ot?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,et,Pe,ie[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Re,et,Pe,ie[ge]);for(let P=0;P<lt.length;P++){let U=lt[P];ot?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P+1,0,0,et,Pe,U.image[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,P+1,Re,et,Pe,U.image[ge])}}}y(x,$e)&&v(t.TEXTURE_CUBE_MAP),le.__version=ee.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function He(E,x,k,ae,ee,le){let Me=r.convert(k.format,k.colorSpace),he=r.convert(k.type),xe=w(k.internalFormat,Me,he,k.colorSpace);if(!i.get(x).__hasExternalTextures){let Ue=Math.max(1,x.width>>le),ie=Math.max(1,x.height>>le);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,le,xe,Ue,ie,x.depth,0,Me,he,null):n.texImage2D(ee,le,xe,Ue,ie,0,Me,he,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),Ne(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,ee,i.get(k).__webglTexture,0,Qe(x)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,ee,i.get(k).__webglTexture,le),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(E,x,k){if(t.bindRenderbuffer(t.RENDERBUFFER,E),x.depthBuffer&&!x.stencilBuffer){let ae=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(k||Ne(x)){let ee=x.depthTexture;ee&&ee.isDepthTexture&&(ee.type===$s?ae=t.DEPTH_COMPONENT32F:ee.type===Xs&&(ae=t.DEPTH_COMPONENT24));let le=Qe(x);Ne(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,le,ae,x.width,x.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,le,ae,x.width,x.height)}else t.renderbufferStorage(t.RENDERBUFFER,ae,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,E)}else if(x.depthBuffer&&x.stencilBuffer){let ae=Qe(x);k&&Ne(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,t.DEPTH24_STENCIL8,x.width,x.height):Ne(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,t.DEPTH24_STENCIL8,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,x.width,x.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,E)}else{let ae=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let ee=0;ee<ae.length;ee++){let le=ae[ee],Me=r.convert(le.format,le.colorSpace),he=r.convert(le.type),xe=w(le.internalFormat,Me,he,le.colorSpace),Le=Qe(x);k&&Ne(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,xe,x.width,x.height):Ne(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,xe,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,xe,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function rt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let ae=i.get(x.depthTexture).__webglTexture,ee=Qe(x);if(x.depthTexture.format===Tr)Ne(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(x.depthTexture.format===Na)Ne(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ze(E){let x=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");rt(x.__webglFramebuffer,E)}else if(k){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]=t.createRenderbuffer(),Oe(x.__webglDepthbuffer[ae],E,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=t.createRenderbuffer(),Oe(x.__webglDepthbuffer,E,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function gt(E,x,k){let ae=i.get(E);x!==void 0&&He(ae.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&Ze(E)}function H(E){let x=E.texture,k=i.get(E),ae=i.get(x);E.addEventListener("dispose",q),E.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=x.version,a.memory.textures++);let ee=E.isWebGLCubeRenderTarget===!0,le=E.isWebGLMultipleRenderTargets===!0,Me=g(E)||o;if(ee){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(o&&x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let xe=0;xe<x.mipmaps.length;xe++)k.__webglFramebuffer[he][xe]=t.createFramebuffer()}else k.__webglFramebuffer[he]=t.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)k.__webglFramebuffer[he]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(le)if(s.drawBuffers){let he=E.texture;for(let xe=0,Le=he.length;xe<Le;xe++){let Ue=i.get(he[xe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&Ne(E)===!1){let he=le?x:[x];k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<he.length;xe++){let Le=he[xe];k.__webglColorRenderbuffer[xe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);let Ue=r.convert(Le.format,Le.colorSpace),ie=r.convert(Le.type),wt=w(Le.internalFormat,Ue,ie,Le.colorSpace,E.isXRRenderTarget===!0),$e=Qe(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,wt,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),X(t.TEXTURE_CUBE_MAP,x,Me);for(let he=0;he<6;he++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)He(k.__webglFramebuffer[he][xe],E,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe);else He(k.__webglFramebuffer[he],E,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);y(x,Me)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(le){let he=E.texture;for(let xe=0,Le=he.length;xe<Le;xe++){let Ue=he[xe],ie=i.get(Ue);n.bindTexture(t.TEXTURE_2D,ie.__webglTexture),X(t.TEXTURE_2D,Ue,Me),He(k.__webglFramebuffer,E,Ue,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,0),y(Ue,Me)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let he=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?he=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(he,ae.__webglTexture),X(he,x,Me),o&&x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)He(k.__webglFramebuffer[xe],E,x,t.COLOR_ATTACHMENT0,he,xe);else He(k.__webglFramebuffer,E,x,t.COLOR_ATTACHMENT0,he,0);y(x,Me)&&v(he),n.unbindTexture()}E.depthBuffer&&Ze(E)}function vn(E){let x=g(E)||o,k=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ae=0,ee=k.length;ae<ee;ae++){let le=k[ae];if(y(le,x)){let Me=E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,he=i.get(le).__webglTexture;n.bindTexture(Me,he),v(Me),n.unbindTexture()}}}function Xe(E){if(o&&E.samples>0&&Ne(E)===!1){let x=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],k=E.width,ae=E.height,ee=t.COLOR_BUFFER_BIT,le=[],Me=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(E),xe=E.isWebGLMultipleRenderTargets===!0;if(xe)for(let Le=0;Le<x.length;Le++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Le=0;Le<x.length;Le++){le.push(t.COLOR_ATTACHMENT0+Le),E.depthBuffer&&le.push(Me);let Ue=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if(Ue===!1&&(E.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),xe&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[Le]),Ue===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Me]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Me])),xe){let ie=i.get(x[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ie,0)}t.blitFramebuffer(0,0,k,ae,0,0,k,ae,ee,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,le)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),xe)for(let Le=0;Le<x.length;Le++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,he.__webglColorRenderbuffer[Le]);let Ue=i.get(x[Le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,Ue,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function Qe(E){return Math.min(s.maxSamples,E.samples)}function Ne(E){let x=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Bt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function at(E,x){let k=E.colorSpace,ae=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===ad||k!==Ms&&k!==Mi&&(Ft.getTransfer(k)===Wt?o===!1?e.has("EXT_sRGB")===!0&&ae===zi?(E.format=ad,E.minFilter=yi,E.generateMipmaps=!1):x=pc.sRGBToLinear(x):(ae!==zi||ee!==Ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}this.allocateTextureUnit=I,this.resetTextureUnits=oe,this.setTexture2D=Y,this.setTexture2DArray=ne,this.setTexture3D=J,this.setTextureCube=Z,this.rebindTextures=gt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=vn,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Ne}function J3(t,e,n){let i=n.isWebGL2;function s(r,a=Mi){let o,l=Ft.getTransfer(a);if(r===Ys)return t.UNSIGNED_BYTE;if(r===z0)return t.UNSIGNED_SHORT_4_4_4_4;if(r===H0)return t.UNSIGNED_SHORT_5_5_5_1;if(r===$x)return t.BYTE;if(r===qx)return t.SHORT;if(r===Kd)return t.UNSIGNED_SHORT;if(r===k0)return t.INT;if(r===Xs)return t.UNSIGNED_INT;if(r===$s)return t.FLOAT;if(r===Hi)return i?t.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Yx)return t.ALPHA;if(r===zi)return t.RGBA;if(r===jx)return t.LUMINANCE;if(r===Zx)return t.LUMINANCE_ALPHA;if(r===Tr)return t.DEPTH_COMPONENT;if(r===Na)return t.DEPTH_STENCIL;if(r===ad)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Kx)return t.RED;if(r===V0)return t.RED_INTEGER;if(r===Jx)return t.RG;if(r===G0)return t.RG_INTEGER;if(r===W0)return t.RGBA_INTEGER;if(r===xu||r===yu||r===Mu||r===bu)if(l===Wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===xu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===xu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lm||r===cm||r===hm||r===um)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===um)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===X0)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dm||r===fm)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dm)return l===Wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===fm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pm||r===mm||r===gm||r===_m||r===vm||r===xm||r===ym||r===Mm||r===bm||r===Sm||r===Em||r===wm||r===Tm||r===Am)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===pm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_m)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ym)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Em)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tm)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Am)return l===Wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Su||r===Rm||r===Cm)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Su)return l===Wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rm)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qx||r===Pm||r===Lm||r===Im)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Su)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Pm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Im)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wr?i?t.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}return{convert:s}}var Md=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bi=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q3={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q3)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},bd=class extends Zs{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=n.getContextAttributes(),g=null,p=null,y=[],v=[],w=new de,C=null,A=new Cn;A.layers.enable(1),A.viewport=new Tn;let T=new Cn;T.layers.enable(2),T.viewport=new Tn;let q=[A,T],M=new Md;M.layers.enable(1),M.layers.enable(2);let S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=y[X];return se===void 0&&(se=new Lo,y[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=y[X];return se===void 0&&(se=new Lo,y[X]=se),se.getGripSpace()},this.getHand=function(X){let se=y[X];return se===void 0&&(se=new Lo,y[X]=se),se.getHandSpace()};function K(X){let se=v.indexOf(X.inputSource);if(se===-1)return;let Se=y[se];Se!==void 0&&(Se.update(X.inputSource,X.frame,c||a),Se.dispatchEvent({type:X.type,data:X.inputSource}))}function oe(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",I);for(let X=0;X<y.length;X++){let se=v[X];se!==null&&(v[X]=null,y[X].disconnect(se))}S=null,V=null,e.setRenderTarget(g),f=null,d=null,u=null,s=null,p=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let se={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Yn(f.framebufferWidth,f.framebufferHeight,{format:zi,type:Ys,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let se=null,Se=null,Fe=null;_.depth&&(Fe=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,se=_.stencil?Na:Tr,Se=_.stencil?wr:Xs);let He={colorFormat:n.RGBA8,depthFormat:Fe,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Yn(d.textureWidth,d.textureHeight,{format:zi,type:Ys,depthTexture:new wc(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Oe=e.properties.get(p);Oe.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(X){for(let se=0;se<X.removed.length;se++){let Se=X.removed[se],Fe=v.indexOf(Se);Fe>=0&&(v[Fe]=null,y[Fe].disconnect(Se))}for(let se=0;se<X.added.length;se++){let Se=X.added[se],Fe=v.indexOf(Se);if(Fe===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=v.length){v.push(Se),Fe=Oe;break}else if(v[Oe]===null){v[Oe]=Se,Fe=Oe;break}if(Fe===-1)break}let He=y[Fe];He&&He.connect(Se)}}let O=new R,Y=new R;function ne(X,se,Se){O.setFromMatrixPosition(se.matrixWorld),Y.setFromMatrixPosition(Se.matrixWorld);let Fe=O.distanceTo(Y),He=se.projectionMatrix.elements,Oe=Se.projectionMatrix.elements,rt=He[14]/(He[10]-1),Ze=He[14]/(He[10]+1),gt=(He[9]+1)/He[5],H=(He[9]-1)/He[5],vn=(He[8]-1)/He[0],Xe=(Oe[8]+1)/Oe[0],Qe=rt*vn,Ne=rt*Xe,Bt=Fe/(-vn+Xe),at=Bt*-vn;se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(at),X.translateZ(Bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let E=rt+Bt,x=Ze+Bt,k=Qe-at,ae=Ne+(Fe-at),ee=gt*Ze/x*E,le=H*Ze/x*E;X.projectionMatrix.makePerspective(k,ae,ee,le,E,x),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function J(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;M.near=T.near=A.near=X.near,M.far=T.far=A.far=X.far,(S!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,V=M.far);let se=X.parent,Se=M.cameras;J(M,se);for(let Fe=0;Fe<Se.length;Fe++)J(Se[Fe],se);Se.length===2?ne(M,A,T):M.projectionMatrix.copy(A.projectionMatrix),Z(X,M,se)};function Z(X,se,Se){Se===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(Se.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=od*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let re=null;function ce(X,se){if(h=se.getViewerPose(c||a),m=se,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Fe=!1;Se.length!==M.cameras.length&&(M.cameras.length=0,Fe=!0);for(let He=0;He<Se.length;He++){let Oe=Se[He],rt=null;if(f!==null)rt=f.getViewport(Oe);else{let gt=u.getViewSubImage(d,Oe);rt=gt.viewport,He===0&&(e.setRenderTargetTextures(p,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(p))}let Ze=q[He];Ze===void 0&&(Ze=new Cn,Ze.layers.enable(He),Ze.viewport=new Tn,q[He]=Ze),Ze.matrix.fromArray(Oe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Oe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(rt.x,rt.y,rt.width,rt.height),He===0&&(M.matrix.copy(Ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Fe===!0&&M.cameras.push(Ze)}}for(let Se=0;Se<y.length;Se++){let Fe=v[Se],He=y[Se];Fe!==null&&He!==void 0&&He.update(Fe,se,c||a)}re&&re(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let be=new K0;be.setAnimationLoop(ce),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}};function eS(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Z0(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ei&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ei&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let v=t._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*v,n(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ei&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tS(t,e,n,i){let s={},r={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let w=v.program;i.uniformBlockBinding(y,w)}function c(y,v){let w=s[y.id];w===void 0&&(m(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",g));let C=v.program;i.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let v=u();y.__bindingPointIndex=v;let w=t.createBuffer(),C=y.__size,A=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,C,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],w=y.uniforms,C=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let A=0,T=w.length;A<T;A++){let q=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,S=q.length;M<S;M++){let V=q[M];if(f(V,A,M,C)===!0){let K=V.__offset,oe=Array.isArray(V.value)?V.value:[V.value],I=0;for(let O=0;O<oe.length;O++){let Y=oe[O],ne=_(Y);typeof Y=="number"||typeof Y=="boolean"?(V.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,K+I,V.__data)):Y.isMatrix3?(V.__data[0]=Y.elements[0],V.__data[1]=Y.elements[1],V.__data[2]=Y.elements[2],V.__data[3]=0,V.__data[4]=Y.elements[3],V.__data[5]=Y.elements[4],V.__data[6]=Y.elements[5],V.__data[7]=0,V.__data[8]=Y.elements[6],V.__data[9]=Y.elements[7],V.__data[10]=Y.elements[8],V.__data[11]=0):(Y.toArray(V.__data,I),I+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,K,V.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(y,v,w,C){let A=y.value,T=v+"_"+w;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{let q=C[T];if(typeof A=="number"||typeof A=="boolean"){if(q!==A)return C[T]=A,!0}else if(q.equals(A)===!1)return q.copy(A),!0}return!1}function m(y){let v=y.uniforms,w=0,C=16;for(let T=0,q=v.length;T<q;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,V=M.length;S<V;S++){let K=M[S],oe=Array.isArray(K.value)?K.value:[K.value];for(let I=0,O=oe.length;I<O;I++){let Y=oe[I],ne=_(Y),J=w%C;J!==0&&C-J<ne.boundary&&(w+=C-J),K.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=w,w+=ne.storage}}}let A=w%C;return A>0&&(w+=C-A),y.__size=w,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let w=a.indexOf(v.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)t.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Rr=class{constructor(e={}){let{canvas:n=uy(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),m=new Int32Array(4),_=null,g=null,p=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this._useLegacyLights=!1,this.toneMapping=qs,this.toneMappingExposure=1;let v=this,w=!1,C=0,A=0,T=null,q=-1,M=null,S=new Tn,V=new Tn,K=null,oe=new Te(0),I=0,O=n.width,Y=n.height,ne=1,J=null,Z=null,re=new Tn(0,0,O,Y),ce=new Tn(0,0,O,Y),be=!1,X=new ko,se=!1,Se=!1,Fe=null,He=new Qt,Oe=new de,rt=new R,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function gt(){return T===null?ne:1}let H=i;function vn(b,F){for(let G=0;G<b.length;G++){let $=b[G],B=n.getContext($,F);if(B!==null)return B}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",P,!1),n.addEventListener("webglcontextcreationerror",U,!1),H===null){let F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),H=vn(F,b),H===null)throw vn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xe,Qe,Ne,Bt,at,E,x,k,ae,ee,le,Me,he,xe,Le,Ue,ie,wt,$e,et,Pe,Re,ot,ft;function bt(){Xe=new yb(H),Qe=new pb(H,Xe,e),Xe.init(Qe),Re=new J3(H,Xe,Qe),Ne=new Z3(H,Xe,Qe),Bt=new Sb(H),at=new B3,E=new K3(H,Xe,Ne,at,Qe,Re,Bt),x=new gb(v),k=new xb(v),ae=new Ly(H,Qe),ot=new db(H,Xe,ae,Qe),ee=new Mb(H,ae,Bt,ot),le=new Ab(H,ee,ae,Bt),$e=new Tb(H,Qe,E),Ue=new mb(at),Me=new O3(v,x,k,Xe,Qe,ot,Ue),he=new eS(v,at),xe=new z3,Le=new $3(Xe,Qe),wt=new ub(v,x,k,Ne,le,d,l),ie=new j3(v,le,Qe),ft=new tS(H,Bt,Qe,Ne),et=new fb(H,Xe,Bt,Qe),Pe=new bb(H,Xe,Bt,Qe),Bt.programs=Me.programs,v.capabilities=Qe,v.extensions=Xe,v.properties=at,v.renderLists=xe,v.shadowMap=ie,v.state=Ne,v.info=Bt}bt();let lt=new bd(v,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(O,Y,!1))},this.getSize=function(b){return b.set(O,Y)},this.setSize=function(b,F,G=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=b,Y=F,n.width=Math.floor(b*ne),n.height=Math.floor(F*ne),G===!0&&(n.style.width=b+"px",n.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(O*ne,Y*ne).floor()},this.setDrawingBufferSize=function(b,F,G){O=b,Y=F,ne=G,n.width=Math.floor(b*G),n.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(S)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,F,G,$){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,F,G,$),Ne.viewport(S.copy(re).multiplyScalar(ne).floor())},this.getScissor=function(b){return b.copy(ce)},this.setScissor=function(b,F,G,$){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,F,G,$),Ne.scissor(V.copy(ce).multiplyScalar(ne).floor())},this.getScissorTest=function(){return be},this.setScissorTest=function(b){Ne.setScissorTest(be=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){Z=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(b=!0,F=!0,G=!0){let $=0;if(b){let B=!1;if(T!==null){let Ee=T.texture.format;B=Ee===W0||Ee===G0||Ee===V0}if(B){let Ee=T.texture.type,Be=Ee===Ys||Ee===Xs||Ee===Kd||Ee===wr||Ee===z0||Ee===H0,Ke=wt.getClearColor(),nt=wt.getClearAlpha(),pt=Ke.r,D=Ke.g,W=Ke.b;Be?(f[0]=pt,f[1]=D,f[2]=W,f[3]=nt,H.clearBufferuiv(H.COLOR,0,f)):(m[0]=pt,m[1]=D,m[2]=W,m[3]=nt,H.clearBufferiv(H.COLOR,0,m))}else $|=H.COLOR_BUFFER_BIT}F&&($|=H.DEPTH_BUFFER_BIT),G&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",P,!1),n.removeEventListener("webglcontextcreationerror",U,!1),xe.dispose(),Le.dispose(),at.dispose(),x.dispose(),k.dispose(),le.dispose(),ot.dispose(),ft.dispose(),Me.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ye),lt.removeEventListener("sessionend",Tt),Fe&&(Fe.dispose(),Fe=null),kt.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=Bt.autoReset,F=ie.enabled,G=ie.autoUpdate,$=ie.needsUpdate,B=ie.type;bt(),Bt.autoReset=b,ie.enabled=F,ie.autoUpdate=G,ie.needsUpdate=$,ie.type=B}function U(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function z(b){let F=b.target;F.removeEventListener("dispose",z),fe(F)}function fe(b){ue(b),at.remove(b)}function ue(b){let F=at.get(b).programs;F!==void 0&&(F.forEach(function(G){Me.releaseProgram(G)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,$,B,Ee){F===null&&(F=Ze);let Be=B.isMesh&&B.matrixWorld.determinant()<0,Ke=vo(b,F,G,$,B);Ne.setMaterial($,Be);let nt=G.index,pt=1;if($.wireframe===!0){if(nt=ee.getWireframeAttribute(G),nt===void 0)return;pt=2}let D=G.drawRange,W=G.attributes.position,L=D.start*pt,te=(D.start+D.count)*pt;Ee!==null&&(L=Math.max(L,Ee.start*pt),te=Math.min(te,(Ee.start+Ee.count)*pt)),nt!==null?(L=Math.max(L,0),te=Math.min(te,nt.count)):W!=null&&(L=Math.max(L,0),te=Math.min(te,W.count));let pe=te-L;if(pe<0||pe===1/0)return;ot.setup(B,$,Ke,G,nt);let Ge,_e=et;if(nt!==null&&(Ge=ae.get(nt),_e=Pe,_e.setIndex(Ge)),B.isMesh)$.wireframe===!0?(Ne.setLineWidth($.wireframeLinewidth*gt()),_e.setMode(H.LINES)):_e.setMode(H.TRIANGLES);else if(B.isLine){let Q=$.linewidth;Q===void 0&&(Q=1),Ne.setLineWidth(Q*gt()),B.isLineSegments?_e.setMode(H.LINES):B.isLineLoop?_e.setMode(H.LINE_LOOP):_e.setMode(H.LINE_STRIP)}else B.isPoints?_e.setMode(H.POINTS):B.isSprite&&_e.setMode(H.TRIANGLES);if(B.isBatchedMesh)_e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)_e.renderInstances(L,pe,B.count);else if(G.isInstancedBufferGeometry){let Q=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ct=Math.min(G.instanceCount,Q);_e.renderInstances(L,pe,ct)}else _e.render(L,pe)};function it(b,F,G){b.transparent===!0&&b.side===Pn&&b.forceSinglePass===!1?(b.side=ei,b.needsUpdate=!0,On(b,F,G),b.side=js,b.needsUpdate=!0,On(b,F,G),b.side=Pn):On(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),g=Le.get(G),g.init(),y.push(g),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),b!==G&&b.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights(v._useLegacyLights);let $=new Set;return b.traverse(function(B){let Ee=B.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Ke=Ee[Be];it(Ke,G,B),$.add(Ke)}else it(Ee,G,B),$.add(Ee)}),y.pop(),g=null,$},this.compileAsync=function(b,F,G=null){let $=this.compile(b,F,G);return new Promise(B=>{function Ee(){if($.forEach(function(Be){at.get(Be).currentProgram.isReady()&&$.delete(Be)}),$.size===0){B(b);return}setTimeout(Ee,10)}Xe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let _t=null;function Rt(b){_t&&_t(b)}function ye(){kt.stop()}function Tt(){kt.start()}let kt=new K0;kt.setAnimationLoop(Rt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(b){_t=b,lt.setAnimationLoop(b),b===null?kt.stop():kt.start()},lt.addEventListener("sessionstart",ye),lt.addEventListener("sessionend",Tt),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,T),g=Le.get(b,y.length),g.init(),y.push(g),He.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(He),Se=this.localClippingEnabled,se=Ue.init(this.clippingPlanes,Se),_=xe.get(b,p.length),_.init(),p.push(_),Yt(b,F,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(J,Z),this.info.render.frame++,se===!0&&Ue.beginShadows();let G=g.state.shadowsArray;if(ie.render(G,b,F),se===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),wt.render(_,b),g.setupLights(v._useLegacyLights),F.isArrayCamera){let $=F.cameras;for(let B=0,Ee=$.length;B<Ee;B++){let Be=$[B];li(_,b,Be,Be.viewport)}}else li(_,b,F);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(v,b,F),ot.resetDefaultState(),q=-1,M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Yt(b,F,G,$){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){$&&rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(He);let Be=le.update(b),Ke=b.material;Ke.visible&&_.push(b,Be,Ke,G,rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){let Be=le.update(b),Ke=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),rt.copy(b.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),rt.copy(Be.boundingSphere.center)),rt.applyMatrix4(b.matrixWorld).applyMatrix4(He)),Array.isArray(Ke)){let nt=Be.groups;for(let pt=0,D=nt.length;pt<D;pt++){let W=nt[pt],L=Ke[W.materialIndex];L&&L.visible&&_.push(b,Be,L,G,rt.z,W)}}else Ke.visible&&_.push(b,Be,Ke,G,rt.z,null)}}let Ee=b.children;for(let Be=0,Ke=Ee.length;Be<Ke;Be++)Yt(Ee[Be],F,G,$)}function li(b,F,G,$){let B=b.opaque,Ee=b.transmissive,Be=b.transparent;g.setupLightsView(G),se===!0&&Ue.setGlobalState(v.clippingPlanes,G),Ee.length>0&&Di(B,Ee,F,G),$&&Ne.viewport(S.copy($)),B.length>0&&Ni(B,F,G),Ee.length>0&&Ni(Ee,F,G),Be.length>0&&Ni(Be,F,G),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Di(b,F,G,$){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let Ee=Qe.isWebGL2;Fe===null&&(Fe=new Yn(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")?Hi:Ys,minFilter:Fo,samples:Ee?4:0})),v.getDrawingBufferSize(Oe),Ee?Fe.setSize(Oe.x,Oe.y):Fe.setSize(ld(Oe.x),ld(Oe.y));let Be=v.getRenderTarget();v.setRenderTarget(Fe),v.getClearColor(oe),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let Ke=v.toneMapping;v.toneMapping=qs,Ni(b,G,$),E.updateMultisampleRenderTarget(Fe),E.updateRenderTargetMipmap(Fe);let nt=!1;for(let pt=0,D=F.length;pt<D;pt++){let W=F[pt],L=W.object,te=W.geometry,pe=W.material,Ge=W.group;if(pe.side===Pn&&L.layers.test($.layers)){let _e=pe.side;pe.side=ei,pe.needsUpdate=!0,Ui(L,G,$,te,pe,Ge),pe.side=_e,pe.needsUpdate=!0,nt=!0}}nt===!0&&(E.updateMultisampleRenderTarget(Fe),E.updateRenderTargetMipmap(Fe)),v.setRenderTarget(Be),v.setClearColor(oe,I),v.toneMapping=Ke}function Ni(b,F,G){let $=F.isScene===!0?F.overrideMaterial:null;for(let B=0,Ee=b.length;B<Ee;B++){let Be=b[B],Ke=Be.object,nt=Be.geometry,pt=$===null?Be.material:$,D=Be.group;Ke.layers.test(G.layers)&&Ui(Ke,F,G,nt,pt,D)}}function Ui(b,F,G,$,B,Ee){b.onBeforeRender(v,F,G,$,B,Ee),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,F,G,$,b,Ee),B.transparent===!0&&B.side===Pn&&B.forceSinglePass===!1?(B.side=ei,B.needsUpdate=!0,v.renderBufferDirect(G,F,$,B,b,Ee),B.side=js,B.needsUpdate=!0,v.renderBufferDirect(G,F,$,B,b,Ee),B.side=Pn):v.renderBufferDirect(G,F,$,B,b,Ee),b.onAfterRender(v,F,G,$,B,Ee)}function On(b,F,G){F.isScene!==!0&&(F=Ze);let $=at.get(b),B=g.state.lights,Ee=g.state.shadowsArray,Be=B.state.version,Ke=Me.getParameters(b,B.state,Ee,F,G),nt=Me.getProgramCacheKey(Ke),pt=$.programs;$.environment=b.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(b.isMeshStandardMaterial?k:x).get(b.envMap||$.environment),pt===void 0&&(b.addEventListener("dispose",z),pt=new Map,$.programs=pt);let D=pt.get(nt);if(D!==void 0){if($.currentProgram===D&&$.lightsStateVersion===Be)return gr(b,Ke),D}else Ke.uniforms=Me.getUniforms(b),b.onBuild(G,Ke,v),b.onBeforeCompile(Ke,v),D=Me.acquireProgram(Ke,nt),pt.set(nt,D),$.uniforms=Ke.uniforms;let W=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(W.clippingPlanes=Ue.uniform),gr(b,Ke),$.needsLights=sa(b),$.lightsStateVersion=Be,$.needsLights&&(W.ambientLightColor.value=B.state.ambient,W.lightProbe.value=B.state.probe,W.directionalLights.value=B.state.directional,W.directionalLightShadows.value=B.state.directionalShadow,W.spotLights.value=B.state.spot,W.spotLightShadows.value=B.state.spotShadow,W.rectAreaLights.value=B.state.rectArea,W.ltc_1.value=B.state.rectAreaLTC1,W.ltc_2.value=B.state.rectAreaLTC2,W.pointLights.value=B.state.point,W.pointLightShadows.value=B.state.pointShadow,W.hemisphereLights.value=B.state.hemi,W.directionalShadowMap.value=B.state.directionalShadowMap,W.directionalShadowMatrix.value=B.state.directionalShadowMatrix,W.spotShadowMap.value=B.state.spotShadowMap,W.spotLightMatrix.value=B.state.spotLightMatrix,W.spotLightMap.value=B.state.spotLightMap,W.pointShadowMap.value=B.state.pointShadowMap,W.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=D,$.uniformsList=null,D}function Vn(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=La.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function gr(b,F){let G=at.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function vo(b,F,G,$,B){F.isScene!==!0&&(F=Ze),E.resetTextureUnits();let Ee=F.fog,Be=$.isMeshStandardMaterial?F.environment:null,Ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ms,nt=($.isMeshStandardMaterial?k:x).get($.envMap||Be),pt=$.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,D=!!G.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),W=!!G.morphAttributes.position,L=!!G.morphAttributes.normal,te=!!G.morphAttributes.color,pe=qs;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=v.toneMapping);let Ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=Ge!==void 0?Ge.length:0,Q=at.get($),ct=g.state.lights;if(se===!0&&(Se===!0||b!==M)){let ut=b===M&&$.id===q;Ue.setState($,b,ut)}let ke=!1;$.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==ct.state.version||Q.outputColorSpace!==Ke||B.isBatchedMesh&&Q.batching===!1||!B.isBatchedMesh&&Q.batching===!0||B.isInstancedMesh&&Q.instancing===!1||!B.isInstancedMesh&&Q.instancing===!0||B.isSkinnedMesh&&Q.skinning===!1||!B.isSkinnedMesh&&Q.skinning===!0||B.isInstancedMesh&&Q.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Q.instancingColor===!1&&B.instanceColor!==null||Q.envMap!==nt||$.fog===!0&&Q.fog!==Ee||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==Ue.numPlanes||Q.numIntersection!==Ue.numIntersection)||Q.vertexAlphas!==pt||Q.vertexTangents!==D||Q.morphTargets!==W||Q.morphNormals!==L||Q.morphColors!==te||Q.toneMapping!==pe||Qe.isWebGL2===!0&&Q.morphTargetsCount!==_e)&&(ke=!0):(ke=!0,Q.__version=$.version);let tt=Q.currentProgram;ke===!0&&(tt=On($,F,B));let ht=!1,st=!1,Gt=!1,yt=tt.getUniforms(),It=Q.uniforms;if(Ne.useProgram(tt.program)&&(ht=!0,st=!0,Gt=!0),$.id!==q&&(q=$.id,st=!0),ht||M!==b){yt.setValue(H,"projectionMatrix",b.projectionMatrix),yt.setValue(H,"viewMatrix",b.matrixWorldInverse);let ut=yt.map.cameraPosition;ut!==void 0&&ut.setValue(H,rt.setFromMatrixPosition(b.matrixWorld)),Qe.logarithmicDepthBuffer&&yt.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,st=!0,Gt=!0)}if(B.isSkinnedMesh){yt.setOptional(H,B,"bindMatrix"),yt.setOptional(H,B,"bindMatrixInverse");let ut=B.skeleton;ut&&(Qe.floatVertexTextures?(ut.boneTexture===null&&ut.computeBoneTexture(),yt.setValue(H,"boneTexture",ut.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(yt.setOptional(H,B,"batchingTexture"),yt.setValue(H,"batchingTexture",B._matricesTexture,E));let tn=G.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0&&Qe.isWebGL2===!0)&&$e.update(B,G,tt),(st||Q.receiveShadow!==B.receiveShadow)&&(Q.receiveShadow=B.receiveShadow,yt.setValue(H,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(It.envMap.value=nt,It.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),st&&(yt.setValue(H,"toneMappingExposure",v.toneMappingExposure),Q.needsLights&&ia(It,Gt),Ee&&$.fog===!0&&he.refreshFogUniforms(It,Ee),he.refreshMaterialUniforms(It,$,ne,Y,Fe),La.upload(H,Vn(Q),It,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(La.upload(H,Vn(Q),It,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(H,"center",B.center),yt.setValue(H,"modelViewMatrix",B.modelViewMatrix),yt.setValue(H,"normalMatrix",B.normalMatrix),yt.setValue(H,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ut=$.uniformsGroups;for(let j=0,Ce=ut.length;j<Ce;j++)if(Qe.isWebGL2){let je=ut[j];ft.update(je,tt),ft.bind(je,tt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return tt}function ia(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function sa(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,F,G){at.get(b.texture).__webglTexture=F,at.get(b.depthTexture).__webglTexture=G;let $=at.get(b);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=G===void 0,$.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,F){let G=at.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,G=0){T=b,C=F,A=G;let $=!0,B=null,Ee=!1,Be=!1;if(b){let nt=at.get(b);nt.__useDefaultFramebuffer!==void 0?(Ne.bindFramebuffer(H.FRAMEBUFFER,null),$=!1):nt.__webglFramebuffer===void 0?E.setupRenderTarget(b):nt.__hasExternalTextures&&E.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);let pt=b.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Be=!0);let D=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(D[F])?B=D[F][G]:B=D[F],Ee=!0):Qe.isWebGL2&&b.samples>0&&E.useMultisampledRTT(b)===!1?B=at.get(b).__webglMultisampledFramebuffer:Array.isArray(D)?B=D[G]:B=D,S.copy(b.viewport),V.copy(b.scissor),K=b.scissorTest}else S.copy(re).multiplyScalar(ne).floor(),V.copy(ce).multiplyScalar(ne).floor(),K=be;if(Ne.bindFramebuffer(H.FRAMEBUFFER,B)&&Qe.drawBuffers&&$&&Ne.drawBuffers(b,B),Ne.viewport(S),Ne.scissor(V),Ne.setScissorTest(K),Ee){let nt=at.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,nt.__webglTexture,G)}else if(Be){let nt=at.get(b.texture),pt=F||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,nt.__webglTexture,G||0,pt)}q=-1},this.readRenderTargetPixels=function(b,F,G,$,B,Ee,Be){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Ke=Ke[Be]),Ke){Ne.bindFramebuffer(H.FRAMEBUFFER,Ke);try{let nt=b.texture,pt=nt.format,D=nt.type;if(pt!==zi&&Re.convert(pt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let W=D===Hi&&(Xe.has("EXT_color_buffer_half_float")||Qe.isWebGL2&&Xe.has("EXT_color_buffer_float"));if(D!==Ys&&Re.convert(D)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(D===$s&&(Qe.isWebGL2||Xe.has("OES_texture_float")||Xe.has("WEBGL_color_buffer_float")))&&!W){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-$&&G>=0&&G<=b.height-B&&H.readPixels(F,G,$,B,Re.convert(pt),Re.convert(D),Ee)}finally{let nt=T!==null?at.get(T).__webglFramebuffer:null;Ne.bindFramebuffer(H.FRAMEBUFFER,nt)}}},this.copyFramebufferToTexture=function(b,F,G=0){let $=Math.pow(2,-G),B=Math.floor(F.image.width*$),Ee=Math.floor(F.image.height*$);E.setTexture2D(F,0),H.copyTexSubImage2D(H.TEXTURE_2D,G,0,0,b.x,b.y,B,Ee),Ne.unbindTexture()},this.copyTextureToTexture=function(b,F,G,$=0){let B=F.image.width,Ee=F.image.height,Be=Re.convert(G.format),Ke=Re.convert(G.type);E.setTexture2D(G,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment),F.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,$,b.x,b.y,B,Ee,Be,Ke,F.image.data):F.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,$,b.x,b.y,F.mipmaps[0].width,F.mipmaps[0].height,Be,F.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,$,b.x,b.y,Be,Ke,F.image),$===0&&G.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),Ne.unbindTexture()},this.copyTextureToTexture3D=function(b,F,G,$,B=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=b.max.x-b.min.x+1,Be=b.max.y-b.min.y+1,Ke=b.max.z-b.min.z+1,nt=Re.convert($.format),pt=Re.convert($.type),D;if($.isData3DTexture)E.setTexture3D($,0),D=H.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)E.setTexture2DArray($,0),D=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);let W=H.getParameter(H.UNPACK_ROW_LENGTH),L=H.getParameter(H.UNPACK_IMAGE_HEIGHT),te=H.getParameter(H.UNPACK_SKIP_PIXELS),pe=H.getParameter(H.UNPACK_SKIP_ROWS),Ge=H.getParameter(H.UNPACK_SKIP_IMAGES),_e=G.isCompressedTexture?G.mipmaps[B]:G.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,b.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,b.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,b.min.z),G.isDataTexture||G.isData3DTexture?H.texSubImage3D(D,B,F.x,F.y,F.z,Ee,Be,Ke,nt,pt,_e.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(D,B,F.x,F.y,F.z,Ee,Be,Ke,nt,_e.data)):H.texSubImage3D(D,B,F.x,F.y,F.z,Ee,Be,Ke,nt,pt,_e),H.pixelStorei(H.UNPACK_ROW_LENGTH,W),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,L),H.pixelStorei(H.UNPACK_SKIP_PIXELS,te),H.pixelStorei(H.UNPACK_SKIP_ROWS,pe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ge),B===0&&$.generateMipmaps&&H.generateMipmap(D),Ne.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Ne.unbindTexture()},this.resetState=function(){C=0,A=0,T=null,Ne.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===Qd?"display-p3":"srgb",n.unpackColorSpace=Ft.workingColorSpace===Gc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===zt?Ar:$0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ar?zt:Ms}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Sd=class extends Rr{};Sd.prototype.isWebGL1Renderer=!0;var Oa=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},Ed=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=rd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xn=new R,Tc=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Xn.fromBufferAttribute(this,n),Xn.applyMatrix4(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xn.fromBufferAttribute(this,n),Xn.applyNormalMatrix(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xn.fromBufferAttribute(this,n),Xn.transformDirection(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}setX(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=vs(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=vs(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=vs(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=vs(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new mt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ks=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ma,wo=new R,ba=new R,Sa=new R,Ea=new de,To=new de,ig=new Qt,Kl=new R,Ao=new R,Jl=new R,b0=new de,ju=new de,S0=new de,Cr=class extends xn{constructor(e=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new $t;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ed(n,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new Tc(i,3,0,!1)),Ma.setAttribute("uv",new Tc(i,2,3,!1))}this.geometry=Ma,this.material=e,this.center=new de(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),ig.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-Sa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ql(Kl.set(-.5,-.5,0),Sa,a,ba,s,r),Ql(Ao.set(.5,-.5,0),Sa,a,ba,s,r),Ql(Jl.set(.5,.5,0),Sa,a,ba,s,r),b0.set(0,0),ju.set(1,0),S0.set(1,1);let o=e.ray.intersectTriangle(Kl,Ao,Jl,!1,wo);if(o===null&&(Ql(Ao.set(-.5,.5,0),Sa,a,ba,s,r),ju.set(0,1),o=e.ray.intersectTriangle(Kl,Jl,Ao,!1,wo),o===null))return;let l=e.ray.origin.distanceTo(wo);l<e.near||l>e.far||n.push({distance:l,point:wo.clone(),uv:Er.getInterpolation(wo,Kl,Ao,Jl,b0,ju,S0,new de),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ql(t,e,n,i,s,r){Ea.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(To.x=r*Ea.x-s*Ea.y,To.y=s*Ea.x+r*Ea.y):To.copy(Ea),t.copy(e),t.x+=To.x,t.y+=To.y,t.applyMatrix4(ig)}var Ac=class extends mt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wa=new Qt,E0=new Qt,ec=[],w0=new bs,nS=new Qt,Ro=new Ht,Co=new Ln,Js=class extends Ht{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nS)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,wa),w0.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(w0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,wa),Co.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Co)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wa),E0.multiplyMatrices(i,wa),Ro.matrixWorld=E0,Ro.raycast(e,ec);for(let a=0,o=ec.length;a<o;a++){let l=ec[a];l.instanceId=r,l.object=this,n.push(l)}ec.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var wd=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new Qt,Td=new _c,tc=new Ln,nc=new R,Gi=class extends xn{constructor(e=new $t,n=new wd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;T0.copy(s).invert(),Td.copy(e.ray).applyMatrix4(T0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);nc.fromBufferAttribute(u,g),A0(nc,g,l,s,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)nc.fromBufferAttribute(u,m),A0(nc,m,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function A0(t,e,n,i,s,r,a){let o=Td.distanceSqToPoint(t);if(o<n){let l=new R;Td.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Ss=class extends fi{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new de:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new R,s=[],r=[],a=[],o=new R,l=new Qt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Rn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(Rn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends ti{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new de,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ad=class extends zo{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var ic=new R,Zu=new tf,Ku=new tf,Ju=new tf,Ho=class extends ti{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new R){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ic.subVectors(s[0],s[1]).add(s[0]),c=ic);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ic),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Zu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Ku.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Ju.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ku.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ju.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Zu.calc(l),Ku.calc(l),Ju.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function iS(t,e){let n=1-t;return n*n*e}function sS(t,e){return 2*(1-t)*t*e}function rS(t,e){return t*t*e}function Io(t,e,n,i){return iS(t,e)+sS(t,n)+rS(t,i)}function aS(t,e){let n=1-t;return n*n*n*e}function oS(t,e){let n=1-t;return 3*n*n*t*e}function lS(t,e){return 3*(1-t)*t*t*e}function cS(t,e){return t*t*t*e}function Do(t,e,n,i,s){return aS(t,e)+oS(t,n)+lS(t,i)+cS(t,s)}var Rc=class extends ti{constructor(e=new de,n=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new de){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rd=class extends ti{constructor(e=new R,n=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new R){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y),Do(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends ti{constructor(e=new de,n=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new de){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new de){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends ti{constructor(e=new R,n=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new R){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new R){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends ti{constructor(e=new de,n=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new de){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Io(e,s.x,r.x,a.x),Io(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pd=class extends ti{constructor(e=new R,n=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new R){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Io(e,s.x,r.x,a.x),Io(e,s.y,r.y,a.y),Io(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new de){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(R0(o,l.x,c.x,h.x,u.x),R0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new de().fromArray(s))}return this}},C0=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:Ho,CubicBezierCurve:Rc,CubicBezierCurve3:Rd,EllipseCurve:zo,LineCurve:Cc,LineCurve3:Cd,QuadraticBezierCurve:Pc,QuadraticBezierCurve3:Pd,SplineCurve:Lc}),Ld=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new C0[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new C0[s.type]().fromJSON(s))}return this}},Ic=class extends Ld{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Cc(this.currentPoint.clone(),new de(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new Pc(this.currentPoint.clone(),new de(e,n),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Rc(this.currentPoint.clone(),new de(e,n),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Lc(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new zo(e,n,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dc=class t extends $t{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Rn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/n,u=new R,d=new de,f=new R,m=new R,_=new R,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=n;y++){let v=i+y*h*s,w=Math.sin(v),C=Math.cos(v);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*w,u.y=e[A].y,u.z=e[A].x*C,a.push(u.x,u.y,u.z),d.x=y/n,d.y=A/(e.length-1),o.push(d.x,d.y);let T=l[3*A+0]*w,q=l[3*A+1],M=l[3*A+0]*C;c.push(T,q,M)}}for(let y=0;y<n;y++)for(let v=0;v<e.length-1;v++){let w=v+y*e.length,C=w,A=w+e.length,T=w+e.length+1,q=w+1;r.push(C,A,q),r.push(T,q,A)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var Qs=class t extends $t{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;y(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function y(){let w=new R,C=new R,A=0,T=(n-e)/i;for(let q=0;q<=r;q++){let M=[],S=q/r,V=S*(n-e)+e;for(let K=0;K<=s;K++){let oe=K/s,I=oe*l+o,O=Math.sin(I),Y=Math.cos(I);C.x=V*O,C.y=-S*i+g,C.z=V*Y,u.push(C.x,C.y,C.z),w.set(O,T,Y).normalize(),d.push(w.x,w.y,w.z),f.push(oe,1-S),M.push(m++)}_.push(M)}for(let q=0;q<s;q++)for(let M=0;M<r;M++){let S=_[M][q],V=_[M+1][q],K=_[M+1][q+1],oe=_[M][q+1];h.push(S,V,oe),h.push(V,K,oe),A+=6}c.addGroup(p,A,0),p+=A}function v(w){let C=m,A=new de,T=new R,q=0,M=w===!0?e:n,S=w===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let V=m;for(let K=0;K<=s;K++){let I=K/s*l+o,O=Math.cos(I),Y=Math.sin(I);T.x=M*Y,T.y=g*S,T.z=M*O,u.push(T.x,T.y,T.z),d.push(0,S,0),A.x=O*.5+.5,A.y=Y*.5*S+.5,f.push(A.x,A.y),m++}for(let K=0;K<s;K++){let oe=C+K,I=V+K;w===!0?h.push(I,I+1,oe):h.push(I+1,I,oe),q+=3}c.addGroup(p,q,w===!0?1:2),p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nc=class t extends Qs{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vo=class extends Ic{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Ic().fromJSON(s))}return this}},hS={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=sg(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=mS(t,e,r,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let m=n;m<s;m+=n)u=t[m],d=t[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Go(r,a,n,o,l,f,0),a}};function sg(t,e,n,i,s){let r,a;if(s===TS(t,e,n,i)>0)for(r=e;r<n;r+=i)a=P0(r,t[r],t[r+1],a);else for(r=n-i;r>=e;r-=i)a=P0(r,t[r],t[r+1],a);return a&&$c(a,a.next)&&(Xo(a),a=a.next),a}function Pr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&($c(n,n.next)||nn(n.prev,n,n.next)===0)){if(Xo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Go(t,e,n,i,s,r,a){if(!t)return;!a&&r&&yS(t,i,s,r);let o=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,r?dS(t,i,s,r):uS(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),Xo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=fS(Pr(t),e,n),Go(t,e,n,i,s,r,2)):a===2&&pS(t,e,n,i,s,r):Go(Pr(t),e,n,i,s,r,1);break}}}function uS(t){let e=t.prev,n=t,i=t.next;if(nn(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ra(s,o,r,l,a,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dS(t,e,n,i){let s=t.prev,r=t,a=t.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Id(f,m,e,n,i),y=Id(_,g,e,n,i),v=t.prevZ,w=t.nextZ;for(;v&&v.z>=p&&w&&w.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Ra(o,h,l,u,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Ra(o,h,l,u,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Ra(o,h,l,u,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=y;){if(w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Ra(o,h,l,u,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function fS(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;!$c(s,r)&&rg(s,i,i.next,r)&&Wo(s,r)&&Wo(r,s)&&(e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),Xo(i),Xo(i.next),i=t=r),i=i.next}while(i!==t);return Pr(i)}function pS(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&SS(a,o)){let l=ag(a,o);a=Pr(a,a.next),l=Pr(l,l.next),Go(a,e,n,i,s,r,0),Go(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function mS(t,e,n,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=sg(t,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(bS(c));for(s.sort(gS),r=0;r<s.length;r++)n=_S(s[r],n);return n}function gS(t,e){return t.x-e.x}function _S(t,e){let n=vS(t,e);if(!n)return e;let i=ag(n,t);return Pr(i,i.next),Pr(n,n.next)}function vS(t,e){let n=e,i=-1/0,s,r=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){let d=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=r&&d>i&&(i=d,s=n.x<n.next.x?n:n.next,d===r))return s}n=n.next}while(n!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&Ra(a<c?r:i,a,l,c,a<c?i:r,a,n.x,n.y)&&(u=Math.abs(a-n.y)/(r-n.x),Wo(n,t)&&(u<h||u===h&&(n.x>s.x||n.x===s.x&&xS(s,n)))&&(s=n,h=u)),n=n.next;while(n!==o);return s}function xS(t,e){return nn(t.prev,t,e.prev)<0&&nn(e.next,t,t.next)<0}function yS(t,e,n,i){let s=t;do s.z===0&&(s.z=Id(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,MS(s)}function MS(t){let e,n,i,s,r,a,o,l,c=1;do{for(n=t,t=null,r=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(a>1);return t}function Id(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function bS(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Ra(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function SS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!ES(t,e)&&(Wo(t,e)&&Wo(e,t)&&wS(t,e)&&(nn(t.prev,t,e.prev)||nn(t,e.prev,e))||$c(t,e)&&nn(t.prev,t,t.next)>0&&nn(e.prev,e,e.next)>0)}function nn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function $c(t,e){return t.x===e.x&&t.y===e.y}function rg(t,e,n,i){let s=rc(nn(t,e,n)),r=rc(nn(t,e,i)),a=rc(nn(n,i,t)),o=rc(nn(n,i,e));return!!(s!==r&&a!==o||s===0&&sc(t,n,e)||r===0&&sc(t,i,e)||a===0&&sc(n,t,i)||o===0&&sc(n,e,i))}function sc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function rc(t){return t>0?1:t<0?-1:0}function ES(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&rg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Wo(t,e){return nn(t.prev,t,t.next)<0?nn(t,e,t.next)>=0&&nn(t,t.prev,e)>=0:nn(t,e,t.prev)<0||nn(t,t.next,e)<0}function wS(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function ag(t,e){let n=new Dd(t.i,t.x,t.y),i=new Dd(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function P0(t,e,n,i){let s=new Dd(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Dd(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function TS(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var No=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];L0(e),I0(i,e);let a=e.length;n.forEach(L0);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,I0(i,n[l]);let o=hS.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function L0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function I0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Uc=class t extends $t{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(n-e)/s,f=new R,m=new de;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/n+1)/2,m.y=(f.y/n+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let y=p+g,v=y,w=y+i+1,C=y+i+2,A=y+1;o.push(v,w,A),o.push(w,C,A)}}this.setIndex(o),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$o=class t extends $t{constructor(e=new Vo([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(r,3)),this.setAttribute("uv",new Et(a,2));function c(h){let u=s.length/3,d=h.extractPoints(n),f=d.shape,m=d.holes;No.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];No.isClockWise(y)===!0&&(m[g]=y.reverse())}let _=No.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){let y=_[g],v=y[0]+u,w=y[1]+u,C=y[2]+u;i.push(v,w,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return AS(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function AS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var Fc=class t extends $t{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,w=0;p===0&&a===0?w=.5/n:p===i&&l===Math.PI&&(w=-.5/n);for(let C=0;C<=n;C++){let A=C/n;u.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+w,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<n;y++){let v=h[p][y+1],w=h[p][y],C=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&f.push(v,w,A),(p!==i-1||l<Math.PI)&&f.push(w,C,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oc=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lr=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jd,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ba=class extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jd,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ac(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function RS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ka=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nd=class extends ka{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dm,endingEnd:Dm}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nm:r=e,o=2*n-i;break;case Um:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nm:a=e,l=2*i-n;break;case Um:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-n)/(s-n),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,w=f*g-f*_;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+y*a[c+C]+v*a[l+C]+w*a[u+C];return r}},Ud=class extends ka{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fd=class extends ka{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ac(n,this.TimeBufferType),this.values=ac(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ac(e.times,Array),values:ac(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case lc:n=this.InterpolantFactoryMethodDiscrete;break;case cc:n=this.InterpolantFactoryMethodLinear;break;case Eu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&RS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Eu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=n[u+m];if(_!==n[d+m]||_!==n[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=cc;var Ir=class extends Wi{};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=lc;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Od=class extends Wi{};Od.prototype.ValueTypeName="color";var Bd=class extends Wi{};Bd.prototype.ValueTypeName="number";var kd=class extends ka{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)Vi.slerpFlat(r,0,a,c-o,a,c,l);return r}},qo=class extends Wi{InterpolantFactoryMethodLinear(e){return new kd(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.DefaultInterpolation=cc;qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Wi{};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=lc;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var zd=class extends Wi{};zd.prototype.ValueTypeName="vector";var D0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Hd=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},CS=new Hd,Yo=class{constructor(e){this.manager=e!==void 0?e:CS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vd=class extends Yo{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=D0.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=Oo("img");function l(){h(),D0.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Bc=class extends Yo{constructor(e){super(e)}load(e,n,i,s){let r=new fi,a=new Vd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}},kc=class extends xn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},zc=class extends kc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Qu=new Qt,N0=new R,U0=new R,Gd=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;N0.setFromMatrixPosition(e.matrixWorld),n.position.copy(N0),U0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(U0),n.updateMatrixWorld(),Qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wd=class extends Gd{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends kc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Wd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=F0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=F0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function F0(){return(typeof performance>"u"?Date:performance).now()}var nf="\\[\\]\\.:\\/",PS=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",LS="[^"+nf.replace("\\.","")+"]",IS=/((?:WC+[\/:])*)/.source.replace("WC",sf),DS=/(WCOD+)?/.source.replace("WCOD",LS),NS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),US=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),FS=new RegExp("^"+IS+DS+NS+US+"$"),OS=["material","materials","bones","map"],Xd=class{constructor(e,n,i){let s=i||Jt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Jt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PS,"")}static parseTrackName(e){let n=FS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);OS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Xd;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uA=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var qc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BS=new Fa(-1,1,1,-1,0,1),rf=class extends $t{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}},kS=new rf,tr=class{constructor(e){this._mesh=new Ht(kS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,BS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yc=class extends pi{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=er.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new tr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var jo=class extends pi{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jc=class extends pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zc=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new de);this._width=i.width,this._height=i.height,n=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yc(qc),this.copyPass.material.blending=Ki,this.clock=new Hc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jo!==void 0&&(a instanceof jo?i=!0:a instanceof jc&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends pi{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var lg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Va=class t extends pi{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(r,a,{type:Hi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Yn(r,a,{type:Hi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Yn(r,a,{type:Hi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=lg;this.highPassUniforms=er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=qc;this.copyUniforms=er.clone(h.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Te,this.oldClearAlpha=1,this.basic=new In,this.fsQuad=new tr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Va.BlurDirectionX=new de(1,0);Va.BlurDirectionY=new de(0,1);var cg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Jc=class extends pi{constructor(){super();let e=cg;this.uniforms=er.clone(e.uniforms),this.material=new Oc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new tr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zd&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var jn=Math.PI*2,ug=(t,e,n)=>Math.min(n,Math.max(e,t)),sn=(t,e,n)=>t+(e-t)*n,hg=(t,e,n)=>{let i=ug((n-t)/(e-t),0,1);return i*i*(3-2*i)};function af(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ga(t){return t=ug(t,0,1),2.28*Math.pow(1-t,.88)+.085}var zS=`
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
`,HS=`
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
`;function VS(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createRadialGradient(512/2,512/2,512*.03,512/2,512/2,512*.505);s.addColorStop(0,"rgba(203,232,247,.96)"),s.addColorStop(.22,"rgba(168,213,237,.91)"),s.addColorStop(.47,"rgba(107,164,201,.74)"),s.addColorStop(.71,"rgba(55,112,151,.46)"),s.addColorStop(.9,"rgba(20,64,93,.16)"),s.addColorStop(1,"rgba(4,24,36,0)"),i.fillStyle=s,i.beginPath(),i.arc(512/2,512/2,512*.505,0,jn),i.fill(),i.save(),i.globalCompositeOperation="screen";for(let a=0;a<46;a++){let o=t()*jn,l=Math.sqrt(t())*512*.38,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l*.92,u=18+t()*40,d=i.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(224,244,255,${.035+t()*.07})`),d.addColorStop(1,"rgba(224,244,255,0)"),i.fillStyle=d,i.fillRect(c-u,h-u,u*2,u*2)}i.restore();for(let a=0;a<1500;a++){let o=t()*jn,l=Math.pow(t(),.62)*512*.415,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=.25+t()*.62,d=.6+Math.pow(t(),2.3)*2.2;i.fillStyle=t()<.24?`rgba(255,231,180,${u})`:`rgba(225,247,255,${u})`,i.beginPath(),i.arc(c,h,d,0,jn),i.fill()}i.save(),i.globalCompositeOperation="lighter";for(let a=0;a<34;a++){let o=t()*jn,l=Math.sqrt(t())*512*.36,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=3+t()*7;i.strokeStyle=`rgba(238,248,255,${.3+t()*.45})`,i.lineWidth=.9+t(),i.beginPath(),i.moveTo(c-u,h),i.lineTo(c+u,h),i.moveTo(c,h-u),i.lineTo(c,h+u),i.stroke()}i.restore();let r=new Ss(n);return r.colorSpace=zt,r.anisotropy=4,r}function GS(){let n=document.createElement("canvas");n.width=128,n.height=256;let i=n.getContext("2d"),s=af(627);i.fillStyle="#2a1a12",i.fillRect(0,0,128,256);for(let a=0;a<150;a++){let o=s()*128,l=s()*256,c=16+s()*74;i.strokeStyle=s()<.5?`rgba(10,6,4,${.24+s()*.32})`:`rgba(112,73,45,${.12+s()*.2})`,i.lineWidth=1+s()*2.2,i.beginPath(),i.moveTo(o,l),i.bezierCurveTo(o+(s()-.5)*9,l+c*.3,o+(s()-.5)*10,l+c*.7,o+(s()-.5)*8,l+c),i.stroke()}let r=new Ss(n);return r.colorSpace=zt,r.wrapS=r.wrapT=Uo,r.repeat.set(2,3),r}function WS(t=8675309,e=19){let n=af(t),i=[],s=[],r=[.055,.155,.075],a=[.085,.235,.105],o=[.27,.55,.26];function l(u,d,f){return[sn(u[0],d[0],f),sn(u[1],d[1],f),sn(u[2],d[2],f)]}function c(u,d){i.push(u[0],u[1],u[2]),s.push(d[0],d[1],d[2])}for(let u=0;u<e;u++){let d=u/e,f=d*.3,m=[(n()-.5)*.085,(n()-.5)*.085,f+(n()-.5)*.035],_=n()*jn,g=.25+(.63-.23*d)*Math.pow(n(),.72),p=Math.sin(g)*Math.cos(_),y=Math.sin(g)*Math.sin(_)*.86,v=Math.cos(g),w=(.22+.34*n())*(1-.24*d),C=[p,y,v],A=-v,T=.05+.2*n(),q=p,M=Math.hypot(A,T,q)||1;A/=M,T/=M,q/=M;let S=(.011+.012*n())*(.85+.2*n()),V=[m[0]+C[0]*w*.38+A*S,m[1]+C[1]*w*.38+T*S,m[2]+C[2]*w*.38+q*S],K=[m[0]+C[0]*w*.6-A*S,m[1]+C[1]*w*.6-T*S,m[2]+C[2]*w*.6-q*S],oe=[m[0]+C[0]*w,m[1]+C[1]*w,m[2]+C[2]*w],I=l(r,a,.2+.45*n()),O=l(a,o,.35+.5*n());c(m,I),c(V,O),c(oe,l(O,o,.65)),c(m,I),c(oe,l(O,o,.65)),c(K,O)}let h=new $t;return h.setAttribute("position",new Et(i,3)),h.setAttribute("color",new Et(s,3)),h.computeVertexNormals(),h.boundingSphere=new Ln(new R(0,0,.2),.8),h}function dg(t,e={}){let n=e.bottom??-3.3,i=e.top??3.25,s=e.starY??3.64,r=i-n,a=af(20261225),o=new Rr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});o.setClearColor(0,0),o.outputColorSpace=zt,o.toneMapping=Nr,o.toneMappingExposure=1.12;let l=new Oa,c=new Cn(34,1,.1,100);c.position.set(0,.05,15.4);let h=new zc(12115442,860440,1.05);l.add(h);let u=new za(13100031,3);u.position.set(-5.5,7.5,8.5),l.add(u);let d=new za(6480056,1.9);d.position.set(6.5,3,-5),l.add(d);let f=new za(16759154,1.05);f.position.set(1.5,-4.5,6),l.add(f);let m=new bi;l.add(m);let _=VS(a),g=new In({map:_,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}),p=new Ht(new Qi(8.2,8.2),g);p.rotation.x=-Math.PI/2,p.position.y=n-.075,p.renderOrder=2,m.add(p);let y=GS(),v=new Ht(new Qs(.075,.23,r-.08,12,1,!0),new Lr({map:y,color:11836034,roughness:.96,metalness:0}));v.position.y=n+.04+(r-.08)/2,m.add(v);let w=new Ht(new Qs(.075,.36,.44,12,1,!1),new Lr({map:y,color:10717812,roughness:.98}));w.position.y=n-.02,m.add(w);let C=[];for(let U=0;U<=22;U++){let z=U/22;C.push(new de(Math.max(.02,Ga(z)*.56),n+z*r))}let A=new Ht(new Dc(C,20),new Ba({color:new Te(.018,.062,.03)}));A.scale.z=.92,A.position.y=0,m.add(A);let T=new Nc(1,1,18,1,!0),q=new Ba({color:new Te(.025,.095,.045),side:Pn}),M=new Js(T,q,16),S=new xn;for(let U=0;U<16;U++){let z=.075+U*.057,fe=Ga(z)*(.63+.03*Math.sin(U*2.1)),ue=r/16*2.1;S.position.set(0,n+z*r-ue*.15,0),S.scale.set(fe,ue,fe*.93),S.rotation.set(0,U*1.37,0),S.updateMatrix(),M.setMatrixAt(U,S.matrix)}m.add(M);let V=WS(12172026,19),K=new Ba({vertexColors:!0,side:Pn}),oe=[],I=new Vi,O=new Vi,Y=new R(0,0,1),ne=25;for(let U=0;U<ne;U++){let z=sn(.055,.988,Math.pow(U/(ne-1),.96)),fe=n+z*r,ue=Ga(z),it=Math.round(sn(25,7.5,Math.pow(z,.86))),_t=U*2.399963+.4*Math.sin(U*1.3);for(let Rt=0;Rt<it;Rt++){let ye=_t+Rt/it*jn+(a()-.5)*.15,Tt=ue*(.8+.22*a())*(.95+.07*Math.sin(ye*3+U)),kt=sn(.055,.018,z),Yt=(.18+.38*Math.pow(1-z,1.05))*(.72+.55*a()),li=Math.max(4,Math.round(sn(10,4.2,z)*(.85+.32*a()))),Di=(a()-.5)*.12,Ni=Math.cos(ye),Ui=Math.sin(ye);for(let On=0;On<li;On++){let Vn=sn(.12,1,Math.pow((On+a()*.4)/li,.9)),gr=sn(kt,Tt,Vn),vo=fe-Yt*Math.pow(Vn,1.55)+(a()-.5)*.055,ia=ye+Di*Vn,sa=Math.cos(ia),b=Math.sin(ia),F=new R(sa*gr,vo,b*gr),G=Tt-kt,$=-Yt*1.55*Math.pow(Math.max(Vn,.02),.55),B=new R(sa*G,$,b*G).normalize();B.y+=sn(.22,-.1,z)*(Vn-.4)+(a()-.5)*.14,B.x+=(a()-.5)*.12,B.z+=(a()-.5)*.12,B.normalize(),I.setFromUnitVectors(Y,B),O.setFromAxisAngle(Y,a()*jn),I.multiply(O);let Ee=(.82+.4*a())*(.82+.3*(1-Vn)*.4);oe.push({p:F,q:I.clone(),s:Ee})}}for(let Rt=0;Rt<Math.round(it*.55);Rt++){let ye=_t+1.57+Rt/Math.max(1,Math.round(it*.55))*jn+(a()-.5)*.3,Tt=ue*(.48+.25*a()),kt=(.1+.25*(1-z))*(.7+.5*a());for(let Yt=0;Yt<2;Yt++){let li=Yt===0?.35+a()*.2:.7+a()*.25,Di=Tt*li,Ni=fe-kt*li-.01,Ui=new R(Math.cos(ye)*Di,Ni,Math.sin(ye)*Di),On=new R(Math.cos(ye),-kt/Math.max(.1,Tt)+.1,Math.sin(ye)).normalize();I.setFromUnitVectors(Y,On),O.setFromAxisAngle(Y,a()*jn),I.multiply(O),oe.push({p:Ui,q:I.clone(),s:.7+.26*a()})}}}let J=new Js(V,K,oe.length);J.frustumCulled=!1;let Z=new Te;for(let U=0;U<oe.length;U++){let z=oe[U];S.position.copy(z.p),S.quaternion.copy(z.q),S.scale.set(z.s,z.s,z.s),S.updateMatrix(),J.setMatrixAt(U,S.matrix);let fe=a()<.24,ue=fe?.46+a()*.05:.34+a()*.07,it=.44+a()*.27,_t=(.31+a()*.27)*(fe?.9:1.04);Z.setHSL(ue,it,_t),Z.r*=.75+a()*.27,Z.g*=.92+a()*.2,Z.b*=.74+a()*.36,J.setColorAt(U,Z)}J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),m.add(J);let re=new Fc(1,16,12),ce=new Lr({color:16777215,roughness:.2,metalness:.5,emissive:new Te(.055,.035,.02),emissiveIntensity:.5}),be=[[.95,.12,.13],[.82,.06,.1],[.9,.22,.18],[.94,.66,.2],[.95,.78,.39],[1,.88,.62],[.82,.91,.94],[.55,.79,.76]],X=[],se=58,Se=0;for(;X.length<se&&Se++<500;){let U=.065+a()*.865;if(U>.31&&U<.39&&a()<.45)continue;let z=a()*jn,fe=n+U*r-.05-a()*.16,ue=Ga(U)*(.87+a()*.115),it=(.09+Math.pow(a(),1.8)*.085)*(1-.22*U),_t=Math.floor(a()*be.length);if(a()<.45&&X.push({x:Math.cos(z)*ue,y:fe,z:Math.sin(z)*ue,r:it}),a()<.2){let Rt=z+.14+a()*.8;X.push({x:Math.cos(Rt)*ue*.96,y:fe-.12-a()*.2,z:Math.sin(Rt)*ue*.96,r:it*(.72+a()*.2)})}}let Fe=new Js(re,ce,X.length),He=[],Oe=[];for(let U=0;U<X.length;U++){let z=X[U];S.position.set(z.x,z.y,z.z),S.quaternion.identity(),S.scale.setScalar(z.r),S.updateMatrix(),Fe.setMatrixAt(U,S.matrix);let fe=be[(U*7+3)%be.length],ue=new Te(fe[0],fe[1],fe[2]);Fe.setColorAt(U,ue),He.push(ue),Oe.push({x:z.x,y:z.y,z:z.z,r:z.r,col:ue})}Fe.instanceColor.needsUpdate=!0,Fe.frustumCulled=!1,m.add(Fe);let rt=new Qs(.22,.3,.38,8),Ze=new Lr({color:new Te(.7,.5,.22),roughness:.3,metalness:.8}),gt=new Js(rt,Ze,X.length);for(let U=0;U<X.length;U++){let z=X[U];S.position.set(z.x,z.y+z.r*.94,z.z),S.quaternion.identity(),S.scale.setScalar(z.r),S.updateMatrix(),gt.setMatrixAt(U,S.matrix)}gt.frustumCulled=!1,m.add(gt);let H=new In({color:new Te(.8,.65,.36),transparent:!0,opacity:.55,depthWrite:!1}),vn=new Qs(.012,.012,1,4),Xe=new Js(vn,H,X.length);for(let U=0;U<X.length;U++){let z=X[U],fe=.12+a()*.15;S.position.set(z.x,z.y+z.r+fe/2-.01,z.z),S.quaternion.identity(),S.scale.set(1,fe,1),S.updateMatrix(),Xe.setMatrixAt(U,S.matrix)}Xe.frustumCulled=!1,m.add(Xe);let Qe=[],Ne=[],Bt=[],at=[],E=[[1,.82,.48],[1,.72,.36],[1,.93,.76],[1,.86,.61],[1,.64,.37]];function x(U,z,fe,ue,it){Qe.push(U,z,fe),Ne.push(ue[0],ue[1],ue[2]),Bt.push(it),at.push(a())}function k(U,z,fe,ue,it,_t,Rt,ye,Tt=1){for(let kt=0;kt<ue;kt++){if(kt%Tt!==0)continue;let Yt=kt/(ue-1),li=sn(it,_t,Yt),Di=z+fe*Yt*U*jn+.18*Math.sin(Yt*29+z),Ni=Ga(li)*Rt*(.955+.1*Math.sin(Yt*jn*7+z)),Ui=n+li*r-.03+.055*Math.sin(Yt*41+z),On=E[Math.floor(a()*E.length)],Vn=.88+a()*.26;x(Math.cos(Di)*Ni,Ui,Math.sin(Di)*Ni,[On[0]*Vn,On[1]*Vn,On[2]*Vn],ye*(.72+.6*a()))}}k(4.6,.45,1,150,.075,.965,1.015,.72,1),k(3.3,2.2,-1,105,.06,.955,.985,.6,1),k(2.6,4,1,80,.085,.955,.9,.48,1);for(let U=0;U<85;U++){let z=.08+a()*.86,fe=a()*jn,ue=Ga(z)*(.63+.36*a()),it=E[Math.floor(a()*E.length)];x(Math.cos(fe)*ue,n+z*r-a()*.16,Math.sin(fe)*ue,it,.36+a()*.33)}for(let U of Oe){let z=U.col;x(U.x,U.y+U.r*.12,U.z,[z.r*1.35+.08,z.g*1.15+.03,z.b*1.1+.02],U.r*(4.2+a()*1.3))}let ae=new $t;ae.setAttribute("position",new Et(Qe,3)),ae.setAttribute("aCol",new Et(Ne,3)),ae.setAttribute("aSize",new Et(Bt,1)),ae.setAttribute("aSeed",new Et(at,1));let ee=new qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:zS,fragmentShader:HS,transparent:!0,depthWrite:!1,depthTest:!0,blending:an,toneMapped:!1}),le=new Gi(ae,ee);le.frustumCulled=!1,le.renderOrder=5,m.add(le);let Me=[],he=[],xe=[],Le=[];for(let U=0;U<190;U++){let z=a()*jn,fe=Math.sqrt(a())*3.4;Me.push(Math.cos(z)*fe,n-.055+a()*.025,Math.sin(z)*fe*.62+.15);let ue=a()<.2;he.push(ue?1:.72,ue?.86:.9,ue?.58:1),xe.push(.22+a()*.68),Le.push(a())}let Ue=new $t;Ue.setAttribute("position",new Et(Me,3)),Ue.setAttribute("aCol",new Et(he,3)),Ue.setAttribute("aSize",new Et(xe,1)),Ue.setAttribute("aSeed",new Et(Le,1));let ie=ee.clone();ie.uniforms={uTime:{value:0},uPixelRatio:{value:1}};let wt=new Gi(Ue,ie);wt.frustumCulled=!1,wt.renderOrder=3,m.add(wt);let $e=0,et=0,Pe=0,Re="aurora",ot=new Te(1,1,1),ft=new Te(1,.85,.91),bt={v:0};function lt(U,z,fe){o.setPixelRatio(fe),o.setSize(U,z,!1),c.aspect=U/z,c.updateProjectionMatrix(),ee.uniforms.uPixelRatio.value=fe,ie.uniforms.uPixelRatio.value=fe}function ge(U,z,fe){z=Math.min(Math.max(z,1e-4),.05),Pe=U;let ue=1;fe.mode==="greeting"?ue=0:fe.introT!=null?ue=hg(5.2,7.35,fe.introT):ue=1-hg(.015,.44,fe.expansion),et=ue;let it=ue<$e?4.2:fe.introT!=null?3:5;if($e+=(ue-$e)*(1-Math.exp(-z*it)),$e<.0012&&($e=0),$e>.9988&&($e=1),t.style.opacity!==String($e)&&(t.style.opacity=String($e)),$e<=.002)return;m.rotation.z=Math.sin(U*.31)*.01+Math.sin(U*.19+1)*.006,m.scale.setScalar(1+.006*Math.sin(U*.86)),ee.uniforms.uTime.value=U,ie.uniforms.uTime.value=U;let _t=fe.theme==="rose";bt.v+=((_t?1:0)-bt.v)*(1-Math.exp(-z*2.6)),u.color.setRGB(sn(.78,1,bt.v),sn(.89,.72,bt.v),sn(1,.85,bt.v)),d.color.setRGB(sn(.38,.95,bt.v),sn(.88,.46,bt.v),sn(.72,.76,bt.v)),f.color.setRGB(sn(1,1,bt.v),sn(.73,.56,bt.v),sn(.45,.6,bt.v)),g.color.setRGB(sn(1,1,bt.v),sn(1,.87,bt.v),sn(1,.94,bt.v))}function P(U){$e<=.002||(c.position.copy(U.position),c.quaternion.copy(U.quaternion),c.fov=U.fov,c.aspect=U.aspect,c.updateProjectionMatrix(),o.render(l,c))}return{renderer:o,scene:l,camera:c,group:m,update:ge,render:P,resize:lt,get strength(){return $e},get instances(){return oe.length},get ornaments(){return X.length},get lights(){return Qe.length/3}}}var XS=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|Windows Phone|BlackBerry/i;function Zo(t=window,e=navigator){let n=t.innerWidth||1280,i=t.innerHeight||720,s=n/i,r=e.userAgent||"",a=XS.test(r),o=/Macintosh/.test(r)&&(e.maxTouchPoints||0)>1,l=!1;try{l=!!(t.matchMedia&&t.matchMedia("(pointer: coarse)").matches)}catch{}let c=(e.maxTouchPoints||0)>0||l,h=l&&c&&Math.min(n,i)<=820,u=a||o||h?"phone":"desktop",d=u==="phone"&&s<1.15&&n<=1024;return{kind:u,touch:c,uaMobile:a,portraitPhone:d,width:n,height:i,aspect:s}}function Qc(t,e=34){let n=Math.max(.3,t.aspect||1),s=4.95/(2*Math.tan(e*Math.PI/360)*n*.77),r=15.4*Math.max(1,1.55/n);return{mobile:t.portraitPhone,compactZ:t.portraitPhone?Math.min(25,Math.max(21.2,s)):r,introWideZ:t.portraitPhone?Math.min(31,Math.max(17,15.2*Math.max(1,1.58/n))):15.4*Math.max(1,1.58/n),galaxyZ:t.portraitPhone?18.6/n:(15.4+.75)*Math.max(1,1.58/n),memoryZ:t.portraitPhone?11.8/n:(15.4+.32)*Math.max(1,1.58/n),greetingZ:t.portraitPhone?13.8/n:(15.4+.05)*Math.max(1,1.58/n),label:`${t.kind} \xB7 ${t.width}\xD7${t.height}`}}function eh(t=Zo()){let e=document.documentElement;return e.dataset.device=t.kind,e.dataset.framing=t.portraitPhone?"portrait":"landscape",t}var nr=Math.PI*2,Ko=-3.3,$S=3.25,ih=$S-Ko,th=3.64,qS=4.55,zn=(t,e,n)=>Math.min(n,Math.max(e,t)),Es=(t,e,n)=>t+(e-t)*n,ir=(t,e,n)=>{let i=zn((n-t)/(e-t),0,1);return i*i*(3-2*i)},YS=t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2);function jS(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function of(t){t=zn(t,0,1);let e=2.28*Math.pow(1-t,.93)+.13,n=((t*5.15+.08)%1+1)%1,i=.86+.19*Math.pow(n,.72);return e*i}var nh=`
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
`,ZS=`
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
    float h = clamp((position.y - (${Ko.toFixed(3)})) / ${ih.toFixed(3)}, 0.0, 1.0);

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
`,KS=`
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
`,JS=`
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
`,QS=`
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
    vAlpha = uFade * (0.62 + 0.38 * tw) * (0.7 + head * 0.6);
  }
`,eE=`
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
`,tE=`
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
`,nE=`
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
`,iE=`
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
`;function sE(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.85)"),n.addColorStop(.4,"rgba(255,255,255,.28)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Ss(t);return i.colorSpace=zt,i}function rE(){let n=document.createElement("canvas");n.width=1024,n.height=772;let i=n.getContext("2d"),s=24;function r(l,c,h,u,d){i.beginPath(),i.moveTo(l+d,c),i.arcTo(l+h,c,l+h,c+u,d),i.arcTo(l+h,c+u,l,c+u,d),i.arcTo(l,c+u,l,c,d),i.arcTo(l,c,l+h,c,d),i.closePath()}r(4,4,1016,764,s);let a=i.createLinearGradient(0,0,1024,772);a.addColorStop(0,"#fbf2dd"),a.addColorStop(.5,"#f4e8cd"),a.addColorStop(1,"#e7d7b6"),i.fillStyle=a,i.fill(),i.lineWidth=5,i.strokeStyle="rgba(132,105,58,.42)",i.stroke(),r(17,17,990,738,s-8),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,.55)",i.stroke();let o=new Ss(n);return o.colorSpace=zt,o.anisotropy=8,o}function aE(t,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=128;let r=s.getContext("2d"),a=e?64:62,o=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;for(r.font=o,r.textAlign="center",r.textBaseline="middle";r.measureText(t).width>940&&a>30;)a-=4,r.font=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;r.fillStyle="#58482e",r.fillText(t,1024/2,128/2+4);let l=new Ss(s);return l.colorSpace=zt,l.anisotropy=8,l}function fg(t,e={}){let n=new Rr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=Nr,n.toneMappingExposure=1,n.outputColorSpace=zt;let i=1.55,s=document.getElementById("evergreenCanvas")||e.evergreenCanvas||null,r=null;if(s)try{r=dg(s)}catch(D){console.warn("NOEL evergreen unavailable:",D)}let a=new Oa,o=new Cn(34,1,.1,90);o.position.set(0,.05,15.2);let l=new Zc(n);l.setPixelRatio(1);let c=new Kc(a,o);l.addPass(c);let h=new Va(new de(1280,720),.42,.34,.8);l.addPass(h),l.addPass(new Jc);let u=sE(),d=rE(),f=new Bc,m=jS(20251225),_={value:new Te(1,1,1)},g=new Te(1,1,1),p=new Te(1.26,.56,1.08),y=new Te(1,1,1);function v(){let W=new Float32Array(12600),L=new Float32Array(4200),te=new Float32Array(4200),pe=new Float32Array(4200),Ge=new Float32Array(4200*3),_e=[[.78,.9,1],[1,1,1],[.66,.88,1],[.88,.96,1],[.78,.96,.94]];for(let tt=0;tt<4200;tt++){W[tt*3]=(m()-.5)*23,W[tt*3+1]=(m()-.5)*12.4,W[tt*3+2]=-4+m()*6.2,L[tt]=.36+Math.pow(m(),2.4)*2.2,te[tt]=m(),pe[tt]=m()<.45?.76+m()*.2:0;let ht=_e[Math.floor(m()*_e.length)];Ge[tt*3]=ht[0],Ge[tt*3+1]=ht[1],Ge[tt*3+2]=ht[2]}let Q=new $t;Q.setAttribute("position",new mt(W,3)),Q.setAttribute("aSize",new mt(L,1)),Q.setAttribute("aSeed",new mt(te,1)),Q.setAttribute("aShape",new mt(pe,1)),Q.setAttribute("aCol",new mt(Ge,3)),Q.boundingSphere=new Ln(new R(0,0,0),50);let ct=new qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_,uSizeMul:{value:1},uSpreadX:{value:1}},vertexShader:eE,fragmentShader:tE,transparent:!0,depthWrite:!1,depthTest:!1,blending:an}),ke=new Gi(Q,ct);return ke.frustumCulled=!1,ke.renderOrder=2,a.add(ke),{pts:ke,mat:ct}}let w=v();function C(){let W=new Float32Array(5100),L=new Float32Array(1700),te=new Float32Array(1700),pe=new Float32Array(1700*3),Ge=[[.75,.87,1],[1,1,1],[1,.9,.72],[.62,.85,1],[.72,1,.9]];for(let ke=0;ke<1700;ke++){W[ke*3]=(m()-.5)*28,W[ke*3+1]=(m()-.5)*11.5,W[ke*3+2]=-12+m()*9,L[ke]=.35+Math.pow(m(),3)*1.2,te[ke]=m();let tt=Ge[Math.floor(m()*Ge.length)];pe[ke*3]=tt[0],pe[ke*3+1]=tt[1],pe[ke*3+2]=tt[2]}let _e=new $t;_e.setAttribute("position",new mt(W,3)),_e.setAttribute("aSize",new mt(L,1)),_e.setAttribute("aSeed",new mt(te,1)),_e.setAttribute("aCol",new mt(pe,3)),_e.boundingSphere=new Ln(new R(0,0,0),60);let Q=new qt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_},vertexShader:nE,fragmentShader:nh,transparent:!0,depthWrite:!1,depthTest:!1,blending:an}),ct=new Gi(_e,Q);return ct.frustumCulled=!1,ct.renderOrder=1,a.add(ct),{pts:ct,mat:Q}}let A=C(),T={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uAssemble:{value:1},uPulse:{value:0},uPixelRatio:{value:1},uTint:_,uTreeDim:{value:1}},q=new qt({uniforms:T,vertexShader:ZS,fragmentShader:nh,transparent:!0,depthWrite:!1,depthTest:!1,blending:an});function M(){let pe=new Float32Array(76500),Ge=new Float32Array(25500*3),_e=new Float32Array(25500*3),Q=new Float32Array(25500*3),ct=new Float32Array(25500),ke=new Float32Array(25500),tt=[[.78,.94,1],[.52,.8,1],[.93,.98,1],[.6,.95,.92],[.74,.86,1],[.86,.93,1]],ht=[[1,.86,.62],[1,.78,.48],[1,.93,.78],[1,.66,.52],[1,.76,.84]],st=0;function Gt(ut,j,Ce){let je=.95+(1-j)*4.55+Math.pow(m(),2)*.9,ze=Ce+(m()-.5)*.32;Ge[ut*3]=Math.cos(ze)*je,Ge[ut*3+1]=(j-.52)*1.95+Math.sin(ze*3+j*6)*.24+(m()-.5)*.45,Ge[ut*3+2]=Math.sin(ze)*je*.55}function yt(ut){Q[ut*3]=m()*2-1,Q[ut*3+1]=m()*2-1,Q[ut*3+2]=m()*2-1}for(let ut=0;ut<24e3;ut++,st++){let j=Math.pow(m(),1.5),Ce=m()*nr,je=of(j),ze=.22+.8*Math.pow(m(),.42),Pt=je*ze,Ut=Ko+j*ih+(m()-.5)*.07;pe[st*3]=Math.cos(Ce)*Pt,pe[st*3+1]=Ut,pe[st*3+2]=Math.sin(Ce)*Pt*.92,Gt(st,j,Ce),yt(st);let Gn=m()<.09,Wn=(Gn?ht:tt)[Math.floor(m()*(Gn?ht.length:tt.length))],Fi=.62+m()*.5;_e[st*3]=Wn[0]*Fi,_e[st*3+1]=Wn[1]*Fi,_e[st*3+2]=Wn[2]*Fi,ct[st]=.12+Math.pow(m(),2.1)*.32,ke[st]=m()}for(let ut=0;ut<1500;ut++,st++){let j=.05+m()*.86,Ce=m()*nr,je=of(j)*(.95+m()*.07),ze=Ko+j*ih+(m()-.5)*.05;pe[st*3]=Math.cos(Ce)*je,pe[st*3+1]=ze,pe[st*3+2]=Math.sin(Ce)*je*.92,Gt(st,j,Ce),yt(st);let Pt=ht[Math.floor(m()*ht.length)],Ut=.82+m()*.5;_e[st*3]=Pt[0]*Ut,_e[st*3+1]=Pt[1]*Ut,_e[st*3+2]=Pt[2]*Ut,ct[st]=.4+Math.pow(m(),1.8)*.78,ke[st]=m()}let It=new $t;It.setAttribute("position",new mt(pe,3)),It.setAttribute("aGal",new mt(Ge,3)),It.setAttribute("aCol",new mt(_e,3)),It.setAttribute("aRand",new mt(Q,3)),It.setAttribute("aSize",new mt(ct,1)),It.setAttribute("aSeed",new mt(ke,1)),It.boundingSphere=new Ln(new R(0,0,0),30);let tn=new Gi(It,q);return tn.frustumCulled=!1,tn.renderOrder=10,a.add(tn),tn}let S=M(),V={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uRibbonAlpha:{value:1},uTint:_},K=new qt({uniforms:V,vertexShader:KS,fragmentShader:JS,transparent:!0,depthWrite:!1,depthTest:!1,blending:an,side:Pn}),oe=[{turns:4.5,dir:1,bottom:-3.24,top:3.12,phase:.5,width:.06,a:[.78,.94,1],b:[.55,.84,1]},{turns:3.25,dir:-1,bottom:-3.28,top:3.1,phase:2.2,width:.046,a:[.72,.94,1],b:[.8,.98,.92]},{turns:5.2,dir:1,bottom:-3.2,top:3.06,phase:4.1,width:.034,a:[1,.86,.62],b:[1,.76,.5]},{turns:2.45,dir:-1,bottom:-3.25,top:3.08,phase:5.2,width:.031,a:[.78,.78,1],b:[.9,.8,1]}];function I(D){let te=new Float32Array(2646),pe=new Float32Array(882*3),Ge=new Float32Array(882*3),_e=new Float32Array(882*2),Q=[];for(let tt=0;tt<=440;tt++){let ht=tt/440,st=Es(D.bottom,D.top,ht),Gt=zn((st-Ko)/ih,0,1),yt=Math.max(of(Gt)*1.012,.085),It=D.phase+D.dir*ht*D.turns*nr+.13*Math.sin(ht*11+D.phase*1.7),tn=Math.cos(It)*yt,ut=Math.sin(It)*yt*.93,j=st+Math.sin(ht*26+D.phase)*.035,Ce=D.width*.5,je=tt*2,ze=tt*2+1;te[je*3]=tn,te[je*3+1]=j-Ce,te[je*3+2]=ut,te[ze*3]=tn,te[ze*3+1]=j+Ce,te[ze*3+2]=ut;let Pt=.95+(1-Gt)*4.55,Ut=It*.94+.25;for(let ci of[je,ze])pe[ci*3]=Math.cos(Ut)*Pt,pe[ci*3+1]=(Gt-.52)*1.95+Math.sin(Ut*3+Gt*6)*.24,pe[ci*3+2]=Math.sin(Ut)*Pt*.55;let Gn=.5+.5*Math.sin(ht*nr*2.2+D.phase*2),Wn=D.a,Fi=D.b,xo=[Es(Wn[0],Fi[0],Gn),Es(Wn[1],Fi[1],Gn),Es(Wn[2],Fi[2],Gn)];for(let ci of[je,ze])Ge[ci*3]=xo[0],Ge[ci*3+1]=xo[1],Ge[ci*3+2]=xo[2];_e[je*2]=0,_e[je*2+1]=ht,_e[ze*2]=1,_e[ze*2+1]=ht,tt<440&&Q.push(je,ze,je+2,ze,ze+2,je+2)}let ct=new $t;ct.setAttribute("position",new mt(te,3)),ct.setAttribute("aGal",new mt(pe,3)),ct.setAttribute("aCol",new mt(Ge,3)),ct.setAttribute("aUv",new mt(_e,2)),ct.setIndex(Q),ct.boundingSphere=new Ln(new R(0,0,0),30);let ke=new Ht(ct,K);return ke.frustumCulled=!1,ke.renderOrder=11,a.add(ke),ke}let O=oe.map(I),Y=new bi;function ne(D,W){let L=new Vo;for(let te=0;te<10;te++){let pe=te%2===0?D:W,Ge=Math.PI/2+te*Math.PI/5,_e=Math.cos(Ge)*pe,Q=Math.sin(Ge)*pe;te===0?L.moveTo(_e,Q):L.lineTo(_e,Q)}return L.closePath(),L}{let D=new $o(ne(.55,.225)),W=new In({color:new Te(1.25,1.05,.68),transparent:!0,opacity:.92,side:Pn,depthTest:!1,depthWrite:!1,blending:an}),L=new Ht(D,W);L.renderOrder=14,Y.add(L);let te=new $o(ne(.68,.28)),pe=new In({color:new Te(.48,.42,.28),transparent:!0,opacity:.32,side:Pn,depthTest:!1,depthWrite:!1,blending:an}),Ge=new Ht(te,pe);Ge.rotation.z=Math.PI/5,Ge.renderOrder=14,Y.add(Ge);let _e=new Cr(new Ks({map:u,color:new Te(1,.86,.6),transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1,blending:an}));_e.scale.set(2.7,2.7,1),_e.renderOrder=13,Y.add(_e),Y.position.set(0,th,.12),a.add(Y)}let J=[];function Z(D,W,L,te){let pe=new Uc(D,D+W,140,1),Ge=new In({color:new Te(te[0],te[1],te[2]),transparent:!0,opacity:L,side:Pn,depthTest:!1,depthWrite:!1,blending:an}),_e=new Ht(pe,Ge);return _e.rotation.x=-Math.PI/2,_e.position.y=-3.72,_e.renderOrder=3,a.add(_e),_e}let re=[Z(1.65,.012,.24,[.55,.88,1]),Z(2.25,.01,.13,[.7,.85,1]),Z(2.95,.008,.08,[.8,.78,1])],ce=[1.65,2.25,2.95],be=1,X=2/3,se=1.17,Se=.882,Fe=.0475,He=-.36,Oe=[],rt=new bi;a.add(rt);let Ze=[{caption:"Paris in gold",cn:"\u91D1\u8272\u5DF4\u9ECE",src:"assets/photos/photo-1.jpg",x:-2.3,y:.34,rot:.1,s:.86},{caption:"Tulips by the canal",cn:"\u8FD0\u6CB3\u8FB9\u7684\u90C1\u91D1\u9999",src:"assets/photos/photo-2.jpg",x:1.66,y:1.63,rot:-.1,s:.8},{caption:"Painted heavens",cn:"\u7A79\u9876\u4E0A\u7684\u753B",src:"assets/photos/photo-3.jpg",x:2.02,y:-.87,rot:.09,s:.85},{caption:"Under a Roman sky",cn:"\u7F57\u9A6C\u7684\u6674\u7A7A",src:"assets/photos/photo-4.jpg",x:-2.26,y:-1.62,rot:-.11,s:.88},{caption:"A quiet afternoon",cn:"\u5B89\u9759\u7684\u5348\u540E",src:"assets/photos/photo-5.jpg",x:-.3,y:-2.37,rot:.06,s:.83},{caption:"A bouquet of joy",cn:"\u82B1\u4E0E\u597D\u5FC3\u60C5",src:"assets/photos/photo-6.jpg",x:2.2,y:-2.24,rot:-.08,s:.85},{caption:"Autumn by the lake",cn:"\u6E56\u7554\u79CB\u8272",src:"assets/photos/photo-7.jpg",x:-1.52,y:2.13,rot:-.07,s:.76},{caption:"Lamplight & leaves",cn:"\u706F\u706B\u4E0E\u665A\u98CE",src:"assets/photos/photo-8.jpg",x:2.26,y:.42,rot:.11,s:.82}],gt=[[.7,.9,1],[1,.88,.62],[.8,.9,1],[1,.86,.66]];function H({src:D,caption:W,cn:L="",compact:te,gal:pe,isCn:Ge=!1}){let _e=Oe.length,Q=new bi,ct=gt[_e%gt.length],ke=new In({map:u,color:new Te(...ct),transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,blending:an}),tt=new Ht(new Qi(2.5,2.5),ke);tt.position.z=-.035,Q.add(tt);let ht=new In({map:d,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),st=new Ht(new Qi(se,Se),ht);st.position.z=0,Q.add(st);let Gt=new In({color:1846324,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),yt=new Ht(new Qi(be,X),Gt);yt.position.set(0,Fe,.005),Q.add(yt);let It=aE(W||"A memory to keep",Ge),tn=new In({map:It,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),ut=new Ht(new Qi(.92,.115),tn);ut.position.set(0,He,.007),Q.add(ut),Q.visible=!1,Q.scale.setScalar(te.s),rt.add(Q);let j=!1,Ce=f.load(D,()=>{j=!0,Ce.colorSpace=zt,Gt.map=Ce,Gt.color.set(16777215),Gt.needsUpdate=!0},void 0,()=>{});Ce.colorSpace=zt,Ce.repeat.set(1,.8889),Ce.offset.set(0,.0556),Ce.wrapS=Ce.wrapT=di,Ce.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let je=100+_e*6;tt.renderOrder=je,st.renderOrder=je+1,yt.renderOrder=je+2,ut.renderOrder=je+3;let ze={index:_e,group:Q,halo:tt,bg:st,photoMesh:yt,capMesh:ut,haloMat:ke,bgMat:ht,photoMat:Gt,capMat:tn,tex:Ce,meta:{src:D,caption:W,cn:L},compact:te,gal:pe,alpha:0,targetAlpha:0,curPos:new R(te.x,te.y,.55),curScale:te.s,curRot:te.rot,order:je,isSelected:!1,loaded:!1};return Oe.push(ze),ze}function vn(){Ze.forEach((D,W)=>{let L={r:2.9+(W*7+3)%5*.4,ang:.75+W*2.399,y:(W%2===0?-1:1)*(.35+W%4*.32),phase:W*1.37};H({src:D.src,caption:D.caption,cn:D.cn,compact:{x:D.x,y:D.y,rot:D.rot,s:D.s},gal:L})})}vn();function Xe(D){let W=D-Ze.length,L=W*2.399+.35,te=1.05+.44*Math.sqrt(W+1.2),pe=zn(Math.cos(L)*te*1.58,-3.05,3.05),Ge=zn(.05+Math.sin(L)*te*1.08,-2.35,2.35);return{x:pe,y:Ge,rot:(W%3-1)*.085,s:.7+W%3*.035}}function Qe({src:D,caption:W,cn:L="",isCn:te=!1}){let pe=Oe.length,Ge=Xe(pe),_e={r:2.8+pe*3%5*.42,ang:pe*2.399+.5,y:(pe*.618%1-.5)*2.2,phase:pe*1.13};return H({src:D,caption:W,cn:L,compact:Ge,gal:_e,isCn:te})}let Ne=.122,Bt=.62;function at(D){let W=Math.sin(D),L=Math.cos(D),te=16*W*W*W,pe=13*L-5*Math.cos(2*D)-2*Math.cos(3*D)-Math.cos(4*D);return{x:-te*Ne,y:pe*Ne+Bt}}function E(D,W,L){let te=new Float32Array(W*3),pe=new Float32Array(W),Ge=new Float32Array(W),_e=new Float32Array(W*3),Q=L.palette;for(let ht=0;ht<W;ht++){let st=m(),Gt=D.getPointAt(st),yt=D.getPointAt(Math.min(1,st+.004)),It=yt.x-Gt.x,tn=yt.y-Gt.y,ut=Math.hypot(It,tn)||1,j=-tn/ut,Ce=It/ut,je=(m()+m()+m()-1.5)/1.5,ze=(m()-.5)*.14;te[ht*3]=Gt.x+j*je*L.thickness+(m()-.5)*.025,te[ht*3+1]=Gt.y+Ce*je*L.thickness+(m()-.5)*.025,te[ht*3+2]=ze,pe[ht]=zn(st+(m()-.5)*.006,0,1),Ge[ht]=L.size*(.5+Math.pow(m(),2)*1.5);let Pt=Q[Math.floor(m()*Q.length)],Ut=.68+m()*.5;_e[ht*3]=Pt[0]*Ut,_e[ht*3+1]=Pt[1]*Ut,_e[ht*3+2]=Pt[2]*Ut}let ct=new $t;ct.setAttribute("position",new mt(te,3)),ct.setAttribute("aOffset",new mt(pe,1)),ct.setAttribute("aSize",new mt(Ge,1)),ct.setAttribute("aCol",new mt(_e,3)),ct.boundingSphere=new Ln(new R(0,0,0),30);let ke=new qt({uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0},uPixelRatio:{value:1},uTint:{value:new Te(1,1,1)}},vertexShader:QS,fragmentShader:nh,transparent:!0,depthWrite:!1,depthTest:!1,blending:an}),tt=new Gi(ct,ke);return tt.frustumCulled=!1,tt.renderOrder=15,a.add(tt),{pts:tt,mat:ke}}class x extends ti{getPoint(W,L=new R){let te=at(W*nr);return L.set(te.x,te.y,.15)}}let k=new x,ee=E(k,5600,{thickness:.095,size:.85,palette:[[.72,.92,1],[.92,.98,1],[.58,.8,1],[.8,1,.97],[.85,.82,1]]}),le=new Ho([new R(-6.6,2.35,.5),new R(-4.7,2.9,.4),new R(-3.3,2,.3),new R(-2.45,.65,.2),new R(-2.95,-.7,.2),new R(-1.45,-1.05,.25),new R(.3,-.35,.3),new R(1.35,.65,.25),new R(.72,1.38,.2),new R(0,at(0).y,.15)],!1,"catmullrom",.5),Me=E(le,720,{thickness:.03,size:.7,palette:[[.7,.9,1],[1,1,1],[.8,.9,1]]});Me.pts.visible=!1;let he=new Cr(new Ks({map:u,color:new Te(1.8,1.9,2),transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:an}));he.scale.set(1.15,1.15,1),he.renderOrder=17,he.visible=!1,a.add(he);let xe=new Cr(new Ks({map:u,color:new Te(3,3,3.2),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,blending:an}));xe.scale.set(.42,.42,1),xe.renderOrder=18,xe.visible=!1,he.add(xe);let Le=new Cr(new Ks({map:u,color:new Te(1,1,1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:an}));Le.scale.set(1,1,1),Le.visible=!1,Le.renderOrder=20,a.add(Le);let Ue={life:0,max:1,size:5,r:1,g:1,b:1},ie=9e3,wt=new Float32Array(ie*3),$e=new Float32Array(ie*3),et=new Float32Array(ie),Pe=new $t;Pe.setAttribute("position",new mt(wt,3).setUsage(Wc)),Pe.setAttribute("aCol",new mt($e,3).setUsage(Wc)),Pe.setAttribute("aSize",new mt(et,1).setUsage(Wc)),Pe.boundingSphere=new Ln(new R(0,0,0),40);let Re=new qt({uniforms:{uPixelRatio:{value:1},uTint:_},vertexShader:iE,fragmentShader:nh,transparent:!0,depthWrite:!1,depthTest:!1,blending:an}),ot=new Gi(Pe,Re);ot.frustumCulled=!1,ot.renderOrder=16,a.add(ot);let ft=[],bt=["#9fe8ff","#ffffff","#ffe2a0","#c6b1ff","#8fdfff"],lt=["#ffe1a4","#ffd07a","#fff3d4","#ffbf86"],ge=["#ffa7d6","#ffd0e8","#ffe5c2","#c7b2ff"],P=D=>D.map(W=>new Te(W)),U={ice:P(["#9fe8ff","#e8f8ff","#74d8ff","#b8edff"]),white:P(["#ffffff","#e8f4ff","#d6e6ff"]),gold:P(lt),rose:P(ge),lilac:P(["#c7b1ff","#e5d0ff","#9fb8ff","#ffffff"]),teal:P(["#8fffe3","#c9fff4","#6fdfff","#ffffff"])};function z(D){let{x:W=0,y:L=0,z:te=0,count:pe=400,speed:Ge=2.2,colors:_e=U.ice,life:Q=1.8,gravity:ct=.45,drag:ke=1.1,size:tt=.22,ring:ht=0,spread:st=.3}=D;for(let Gt=0;Gt<pe&&!(ft.length>=ie);Gt++){let yt,It,tn;if(Math.random()<ht){let ze=Math.random()*nr,Pt=Math.random()*.9+.25,Ut=Math.random()*nr,Gn=Math.cos(ze),Wn=Math.sin(ze)*Pt;yt=Gn*Math.cos(Ut)-Wn*Math.sin(Ut),It=Gn*Math.sin(Ut)+Wn*Math.cos(Ut),tn=(Math.random()-.5)*.18}else{let ze=Math.random()*nr,Pt=Math.acos(2*Math.random()-1),Ut=Math.sin(Pt);yt=Ut*Math.cos(ze),It=Math.cos(Pt)*.92,tn=Ut*Math.sin(ze)*.62}let ut=Ge*(.28+Math.pow(Math.random(),.62)*.78),j=_e[Math.floor(Math.random()*_e.length)],Ce=.72+Math.random()*.6,je=Q*(.62+Math.random()*.44);ft.push({x:W+(Math.random()-.5)*st,y:L+(Math.random()-.5)*st,z:te+(Math.random()-.5)*st*.8,vx:yt*ut,vy:It*ut,vz:tn*ut,life:je,maxLife:je,gravity:ct,drag:ke,r:j.r*Ce,g:j.g*Ce,b:j.b*Ce,size:tt*(.5+Math.pow(Math.random(),1.5)*1.35)})}}let fe=1.2;function ue(){let D=this.theme==="rose",W=this.mode==="greeting",L=W?U.gold:D?ge:Math.random()<.5?lt:["#9fe8ff","#d8f2ff","#ffe2a0"],pe=(Math.random()<.5?-1:1)*(2.8+Math.random()*2.2),Ge=1.35+Math.random()*1.85;z({x:pe,y:Ge,z:-.4-Math.random(),count:300+Math.floor(Math.random()*120),speed:1.35+Math.random()*.75,colors:W?L:P(L),life:1.7+Math.random()*.5,gravity:.32,drag:1.25,size:.17,ring:.18})}function it(D){let W=ft.length;for(let L=W-1;L>=0;L--){let te=ft[L];if(te.life-=D,te.life<=0){ft[L]=ft[W-1],ft.pop(),W--;continue}let pe=Math.exp(-te.drag*D);te.vx*=pe,te.vy*=pe,te.vz*=pe,te.vy-=te.gravity*D,te.x+=te.vx*D,te.y+=te.vy*D,te.z+=te.vz*D}W=ft.length;for(let L=0;L<W;L++){let te=ft[L],pe=zn(te.life/te.maxLife,0,1),Ge=Math.pow(pe,.72),_e=.86+.14*Math.sin(te.life*40+L*1.7);wt[L*3]=te.x,wt[L*3+1]=te.y,wt[L*3+2]=te.z,$e[L*3]=te.r*Ge*_e,$e[L*3+1]=te.g*Ge*_e,$e[L*3+2]=te.b*Ge*_e,et[L]=te.size*(.45+.55*pe)}Pe.setDrawRange(0,W),Pe.attributes.position.needsUpdate=!0,Pe.attributes.aCol.needsUpdate=!0,Pe.attributes.aSize.needsUpdate=!0}function _t(){ft.length=0,Pe.setDrawRange(0,0)}function Rt(D,W,L,te,pe,Ge,_e,Q=.6){Le.position.set(D,W,L),Ue.life=Q,Ue.max=Q,Ue.size=te,Ue.r=pe,Ue.g=Ge,Ue.b=_e,Le.visible=!0}let ye={mode:"intro",introT:null,introPrev:-1,expansion:0,expansionTarget:0,spin:1,spinTarget:1,selected:-1,theme:"aurora",turbo:!1,memoryZoom:1,pointerX:0,pointerY:0,hoverIndex:-1,time:0,greetDim:1,startTime:0,ambientTimer:1.2,introEventIdx:0,distanceScale:1,viewAspect:1.777,width:1280,height:720,dpr:1,phone:!1,device:"desktop",touch:!1,frame:null},Tt=[{t:3.02,x:0,y:.35,z:0,count:2400,speed:4.3,colors:U.ice.concat(U.white,U.gold,U.lilac),life:2.15,gravity:.55,drag:1.15,size:.22,ring:.25,spread:.6},{t:3.34,x:-3.3,y:1.62,z:-.5,count:820,speed:2.5,colors:U.gold,life:1.75,gravity:.42,drag:1.2,size:.19,ring:.22},{t:3.62,x:3.35,y:1.15,z:-.4,count:820,speed:2.6,colors:U.teal,life:1.8,gravity:.38,drag:1.2,size:.19,ring:.22},{t:4.02,x:-1.95,y:-.85,z:-.4,count:560,speed:2.05,colors:U.gold,life:1.5,gravity:.45,drag:1.25,size:.17,ring:.18},{t:4.32,x:2.02,y:-1.02,z:-.5,count:560,speed:2.15,colors:U.ice,life:1.6,gravity:.4,drag:1.25,size:.17,ring:.18},{t:8.03,x:0,y:th,z:.6,count:260,speed:1.25,colors:U.gold.concat(U.white),life:1.35,gravity:.05,drag:1.45,size:.19,ring:0}],kt=[{t:3.02,x:0,y:.35,z:0,size:8.5,r:1,g:.95,b:.8,dur:.7},{t:5.02,x:0,y:.2,z:0,size:12.5,r:.8,g:.95,b:1,dur:.85},{t:8.03,x:0,y:th,z:.8,size:3.4,r:1,g:.88,b:.65,dur:.65}];function Yt(){ye.introT=0,ye.introPrev=-1,ye.introEventIdx=0,ye.expansion=0,ye.expansionTarget=0,ye.spin=1,ye.spinTarget=1,ye.selected=-1,ye.mode="intro",ye.ambientTimer=1.2,_t(),Ue.life=0,Le.visible=!1,ee.mat.uniforms.uProgress.value=0,ee.mat.uniforms.uFade.value=0,Me.mat.uniforms.uProgress.value=0,Me.mat.uniforms.uFade.value=0,Me.pts.visible=!1,he.visible=!1,xe.visible=!1,T.uAssemble.value=-1,V.uRibbonAlpha.value=0,re.forEach(D=>{D.visible=!1}),Oe.forEach(D=>{D.alpha=0,D.targetAlpha=0,D.group.visible=!1})}function li(D){ye.mode=D,D==="memory"&&ye.selected<0&&(ye.selected=Oe.length?0:-1),D!=="memory"&&D!=="greeting"&&D!=="galaxy"&&(ye.selected=-1)}function Di(D){if(D===ye.selected)return;if(ye.selected=D,D<0){Oe.forEach(L=>{L.isSelected=!1});return}Oe.forEach(L=>{L.isSelected=L.index===D});let W=Oe[D];W&&(W.halo.renderOrder=2e3,W.bg.renderOrder=2001,W.photoMesh.renderOrder=2002,W.capMesh.renderOrder=2003)}function Ni(D){if(D===Oe[ye.selected])return;let W=D.order;D.halo.renderOrder=W,D.bg.renderOrder=W+1,D.photoMesh.renderOrder=W+2,D.capMesh.renderOrder=W+3}function Ui(){let D=window.innerWidth,W=window.innerHeight,L=Math.min(window.devicePixelRatio||1,i);ye.width=D,ye.height=W,ye.dpr=L,ye.viewAspect=D/W;let te=eh(Zo());ye.profile=te,ye.device=te.kind,ye.touch=te.touch,ye.phone=te.portraitPhone,ye.frame=Qc(te),ye.distanceScale=Math.max(1,1.58/ye.viewAspect),n.setPixelRatio(L),n.setSize(D,W,!1),l.setPixelRatio(L),l.setSize(D,W),o.aspect=D/W,o.updateProjectionMatrix(),r&&r.resize(D,W,L),[q,K].forEach(pe=>{pe.uniforms.uPixelRatio&&(pe.uniforms.uPixelRatio.value=L)}),w.mat.uniforms.uPixelRatio.value=L,A.mat.uniforms.uPixelRatio.value=L,Re.uniforms.uPixelRatio.value=L,ee.mat.uniforms.uPixelRatio.value=L,Me.mat.uniforms.uPixelRatio.value=L,h.strength=ye.viewAspect<1?.34:.42}window.addEventListener("resize",Ui),Ui();function On(D){ye.theme=D,g.copy(D==="rose"?p:y)}function Vn(D,W){ye.pointerX=D,ye.pointerY=W}function gr(D){ye.introT=D}function vo(){ye.introT=null,ye.mode="compact",ee.mat.uniforms.uFade.value=0,ee.pts.visible=!1,Me.pts.visible=!1,Me.mat.uniforms.uFade.value=0,he.visible=!1,xe.visible=!1,T.uAssemble.value=1,V.uRibbonAlpha.value=1,ye.expansion=0,ye.expansionTarget=0,_t()}function ia(D){ye.expansionTarget=zn(D,0,1)}function sa(D){ye.expansion=zn(D,0,1),ye.expansionTarget=ye.expansion}function b(D){ye.spinTarget=D}function F(){return ye.expansion}function G(D=.25){ye.pulse=Math.max(ye.pulse||0,D)}function $(){return Oe.length}function B(D){return Oe[D]?Oe[D].meta:null}function Ee(){return Oe.map(D=>({index:D.index,caption:D.meta.caption,cn:D.meta.cn,src:D.meta.src}))}let Be=new R,Ke=new R(0,.05,15.2);function nt(D,W){let L=ye;L.time=D,W=Math.min(Math.max(W,1e-4),.05);let te=L.expansionTarget,pe=L.spinTarget;L.mode==="intro"?(te=0,pe=1):L.mode==="galaxy"?(te=1,pe=L.turbo?3.9:1):L.mode==="memory"?(te=1,pe=.55):L.mode==="greeting"?(te=0,pe=.35):(te=0,pe=1),L.expansionTarget=te,L.spinTarget=pe;let Ge=L.mode==="greeting"?4.5:L.mode==="memory"||L.mode==="galaxy"?4.4:4.8;L.expansion+=(te-L.expansion)*(1-Math.exp(-W*Ge)),Math.abs(te-L.expansion)<6e-4&&(L.expansion=te),L.spin+=(pe-L.spin)*(1-Math.exp(-W*3.2)),_.value.lerp(g,1-Math.exp(-W*3.6));let _e=L.mode==="greeting"?.28:1;L.greetDim+=(_e-L.greetDim)*(1-Math.exp(-W*3));let Q=L.introT,ct=1,ke=1;if(Q!=null){ct=Q<4.95?-1:zn((Q-4.95)/2.75,0,1),ct=ct<0?-1:ct*ct*(3-2*ct),ke=ir(6.5,8.5,Q),L.introPrev<0&&(L.introPrev=-.001);for(let ze of Tt)L.introPrev<ze.t&&Q>=ze.t&&z(ze);for(let ze of kt)L.introPrev<ze.t&&Q>=ze.t&&Rt(ze.x,ze.y,ze.z,ze.size,ze.r,ze.g,ze.b,ze.dur);L.introPrev=Q;let j=zn((Q-.92)/1.6,0,1),Ce=Q>3;ee.mat.uniforms.uProgress.value=Ce?1:j,ee.mat.uniforms.uFade.value=Ce?1-ir(3,3.32,Q):j>0?1:0,ee.pts.visible=Q>=.92&&Q<3.35;let je=zn((Q-.1)/.85,0,1);if(Me.mat.uniforms.uProgress.value=je,Me.mat.uniforms.uFade.value=Q<3?1-ir(2.65,3,Q):0,Me.pts.visible=Q>=.02&&Q<3,je>.01&&Q<3){let ze=le.getPointAt(je);he.position.copy(ze),he.visible=!0,xe.visible=!0;let Pt=.9+.25*Math.sin(D*12);he.scale.setScalar(1+.35*je+.1*Pt)}else if(Q>=.92&&Q<3){let ze=k.getPointAt(j);he.position.copy(ze),he.visible=Q<3,xe.visible=Q<3,he.scale.setScalar(.95+.2*Math.sin(D*8))}else he.visible=!1,xe.visible=!1}else ee.pts.visible&&(ee.pts.visible=!1,ee.mat.uniforms.uFade.value=0),Me.pts.visible&&(Me.pts.visible=!1,Me.mat.uniforms.uFade.value=0),he.visible&&(he.visible=!1,xe.visible=!1);T.uAssemble.value=Q==null?1:ct<0?-1:ct,r&&r.update(D,W,L);let tt=r?r.strength:0;if(Q==null&&(ke=L.mode==="greeting"?1:ir(.02,.45,L.expansion)),V.uRibbonAlpha.value=ke*(1-ir(0,.6,tt)*(Q==null?1:.25)),Q==null&&L.mode!=="memory"&&(L.ambientTimer-=W,L.ambientTimer<=0)){let j=L.mode==="galaxy"?1.9:L.mode==="greeting"?2.5:3.2;L.ambientTimer=j+Math.random()*2.3,ft.length<3500&&ue.call(L)}L.pulse=Math.max(0,(L.pulse||0)-W*3);let ht;if(L.phone){let j=L.frame.compactZ;if(L.mode==="intro"){let Ce=L.frame.introWideZ,je=ir(4.95,6.7,L.introT==null?99:L.introT);ht=Es(Ce,j,je)}else L.mode==="galaxy"?ht=L.frame.galaxyZ:L.mode==="memory"?ht=L.frame.memoryZ:L.mode==="greeting"?ht=L.frame.greetingZ:ht=j}else{let j=L.distanceScale,Ce=0;L.mode==="galaxy"?Ce=.75:L.mode==="memory"?Ce=.32:L.mode==="greeting"&&(Ce=.05),ht=L.frame.compactZ+Ce*j}o.position.z+=(ht-o.position.z)*(1-Math.exp(-W*2.6));let st=L.pointerX*.34,Gt=L.pointerY*.22;if(o.position.x+=(st-o.position.x)*(1-Math.exp(-W*2)),o.position.y+=(.05+Gt-o.position.y)*(1-Math.exp(-W*2)),Ke.set(0,.05,0),o.lookAt(Ke),T.uTime.value=D,T.uExpansion.value=L.expansion,T.uSpin.value=L.spin,T.uPulse.value=L.pulse||0,T.uTreeDim.value=L.greetDim*(1-tt),V.uTime.value=D,V.uExpansion.value=L.expansion,V.uSpin.value=L.spin,w.mat.uniforms.uTime.value=D,L.phone){let j=2*Math.tan(Math.PI/180*17)*L.viewAspect*o.position.z,Ce=L.frame.compactZ;w.mat.uniforms.uSpreadX.value=zn(j/23*1.04,.2,.78),w.mat.uniforms.uSizeMul.value=.36*(o.position.z/Ce)}else w.mat.uniforms.uSpreadX.value=1,w.mat.uniforms.uSizeMul.value=1;A.mat.uniforms.uTime.value=D,ee.mat.uniforms.uTime.value=D,Me.mat.uniforms.uTime.value=D,ee.mat.uniforms.uTint.value.copy(_.value),Me.mat.uniforms.uTint.value.copy(_.value);let yt;if(Q!=null){let j=zn((Q-7.82)/.95,0,1);yt=j<=0?0:YS(j)}else yt=1+.045*Math.sin(D*1.9);Y.visible=yt>.002,Y.scale.setScalar(Math.max(1e-4,yt)),Y.rotation.z=.04*Math.sin(D*.55)+(Q!=null?(1-zn((Q-7.82)/.95,0,1))*1.5:0),Y.position.y=th+.025*Math.sin(D*.9),re.forEach((j,Ce)=>{let je=ce[Ce],ze=je*(1+1.25*L.expansion)*(.95+.04*Math.sin(D*.7+Ce));j.scale.setScalar(ze/je);let Pt=Q!=null?ir(6.8,8.4,Q):1;j.visible=Pt>.01,j.material.opacity=(Ce===0?.22:Ce===1?.12:.07)*Pt*(1-.45*L.expansion),j.rotation.z=D*(.05+Ce*.02)});let It=L.mode==="greeting",tn=Q!=null?ir(6.9,8.3,Q):It?0:1;for(let j of Oe){let Ce=j.index,je,ze,Pt,Ut,Gn,Wn=tn,Fi=L.hoverIndex===Ce&&(L.mode==="compact"||L.mode==="galaxy");if(L.mode==="memory"&&Ce===L.selected)je=0,ze=.06,Pt=1.6,Ut=qS*(L.memoryZoom||1),Gn=0,Wn=1;else if(L.mode==="memory"){let vi=j.gal.r,ks=j.gal.ang+D*(.055+.06*vi)*L.spin;je=Math.cos(ks)*vi,ze=j.gal.y+Math.sin(D*.7+ks*3+j.gal.phase)*.2,Pt=Math.sin(ks)*vi*.55,Ut=.8+.07*Math.sin(D*.8+Ce),Gn=j.compact.rot*.6,Wn=1}else if(L.expansion>.02&&L.mode!=="greeting"){let vi=j.gal.r,ks=j.gal.ang+D*(.055+.06*vi)*L.spin,fx=Math.cos(ks)*vi,px=j.gal.y+Math.sin(D*.7+ks*3+j.gal.phase)*.2,mx=Math.sin(ks)*vi*.55,yo=L.expansion;je=Es(j.compact.x,fx,yo),ze=Es(j.compact.y,px,yo),Pt=Es(.55,mx,yo),Ut=Es(j.compact.s,.84+.07*Math.sin(D*.8+Ce),yo)*(Fi?1.07:1),Gn=j.compact.rot*(1-yo)}else je=j.compact.x,ze=j.compact.y+Math.sin(D*.8+Ce*1.7)*.028,Pt=.55,Ut=j.compact.s*(Fi?1.09:1)+.006*Math.sin(D*.9+Ce),Gn=j.compact.rot+.012*Math.sin(D*.7+Ce*1.1);let xo=1-Math.exp(-W*(Wn>j.alpha?2.6:3.8));j.alpha+=(Wn-j.alpha)*xo;let ci=L.mode==="memory"&&Ce===L.selected?1-Math.exp(-W*5.2):1-Math.exp(-W*4.2);j.curPos.x+=(je-j.curPos.x)*ci,j.curPos.y+=(ze-j.curPos.y)*ci,j.curPos.z+=(Pt-j.curPos.z)*ci,j.curScale+=(Ut-j.curScale)*ci,j.curRot+=(Gn-j.curRot)*ci,j.group.position.copy(j.curPos),j.group.scale.setScalar(j.curScale),j.group.rotation.z=j.curRot;let tm=j.alpha>.006;if(j.group.visible=tm,tm){j.bgMat.opacity=j.alpha,j.photoMat.opacity=j.alpha,j.capMat.opacity=j.alpha;let vi=L.mode==="memory"&&Ce===L.selected;j.haloMat.opacity=j.alpha*(vi?.16:Fi?.62:.44)*(.85+.15*Math.sin(D*1.7+Ce)),!vi&&j.halo.renderOrder>=2e3?(j.halo.renderOrder=j.order,j.bg.renderOrder=j.order+1,j.photoMesh.renderOrder=j.order+2,j.capMesh.renderOrder=j.order+3):vi&&j.halo.renderOrder<2e3&&(j.halo.renderOrder=2e3,j.bg.renderOrder=2001,j.photoMesh.renderOrder=2002,j.capMesh.renderOrder=2003),j.bgMat.color.setRGB(1,1,1),j.photoMat.color.setRGB(1,1,1),j.capMat.color.setRGB(1,1,1)}}if(Q==null&&(L.mode==="compact"||L.mode==="galaxy")){let j=-1,Ce=.055*.055*(16/9)/L.viewAspect;for(let je of Oe){if(je.alpha<.4)continue;Be.copy(je.group.position).project(o);let ze=Be.x-L.pointerX,Pt=Be.y-L.pointerY,Ut=ze*ze+Pt*Pt*.56;Ut<Ce&&(Ce=Ut,j=je.index)}L.hoverIndex=j}else L.hoverIndex=-1;if(Ue.life>0){Ue.life-=W;let j=zn(Ue.life/Ue.max,0,1);Le.visible=Ue.life>0;let Ce=Ue.size*(1.15-.55*j+.08*Math.sin((1-j)*10));Le.scale.set(Ce,Ce,1),Le.material.color.setRGB(Ue.r,Ue.g,Ue.b),Le.material.opacity=.62*Math.pow(j,1.2)*(.85+.15*Math.sin(D*30))}else Le.visible=!1;it(W);let ut=L.mode==="greeting"?.5:L.mode==="galaxy"?.46:.42;h.strength+=(ut-h.strength)*(1-Math.exp(-W*2))}function pt(){r&&r.render(o),l.render()}return Yt(),{scene:a,camera:o,renderer:n,composer:l,bloomPass:h,state:ye,treeUniforms:T,ribbonUniforms:V,resetIntro:Yt,setMode:li,setSelected:Di,setIntroTime:gr,skipIntro:vo,setExpansionTarget:ia,snapExpansion:sa,setSpin:b,getExpansion:F,setTheme:On,setPointer:Vn,pulse:G,addPhoto:Qe,getPhotoCount:$,getPhotoMeta:B,getPhotos:Ee,update:nt,render:pt,resize:Ui,spawnBurst:z,spawnFlash:Rt,photos:Oe,evergreen:r,_clearFireworks:_t}}var Za=typeof self<"u"?self:{};function O1(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Za,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Zt(t,e){t=t.split(".");for(var n,i=Za;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Ur(){throw Error("Invalid UTF8")}function pg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var lf,mg,sh=void 0,oE=typeof TextDecoder<"u",lE=typeof TextEncoder<"u";function B1(t){if(lE)t=(mg||(mg=new TextEncoder)).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var gg=O1(748402147,!0),cE=O1(1904398745,!1);function _g(){var t=Za.navigator;return t&&(t=t.userAgent)?t:""}function Bh(t){return Bh[" "](t),t}Bh[" "]=function(){};var k1={},rl=null;function hE(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=rl[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}z1();for(var l=0;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function z1(){if(!rl){rl={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));k1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];rl[r]===void 0&&(rl[r]=s)}}}}var uE=typeof Uint8Array<"u",H1=!(_g().indexOf("Trident")!=-1||_g().indexOf("MSIE")!=-1)&&typeof btoa=="function",vg=/[-_.]/g,dE={"-":"+",_:"/",".":"="};function fE(t){return dE[t]||""}function V1(t){if(!H1)return hE(t);t=vg.test(t)?t.replace(vg,fE):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Xf(t){return uE&&t!=null&&t instanceof Uint8Array}var Ka={};function $f(t){G1(Ka);var e=t.h;return(e=e==null||Xf(e)?e:typeof e=="string"?V1(e):null)==null?e:t.h=e}var xg,ns=class{i(){return new Uint8Array($f(this)||0)}constructor(t,e){if(G1(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Gr(){return xg||(xg=new ns(null,Ka))}function G1(t){if(t!==Ka)throw Error("illegal external caller")}function W1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var yg=void 0;function hl(t){return W1(t=Error(t),"warning"),t}function Ja(t,e){if(t!=null){var n=yg??(yg={}),i=n[t]||0;i>=e||(n[t]=i+1,W1(t=Error(),"incident"),(function(s){Za.setTimeout(()=>{throw s},0)})(t))}}function $r(){return typeof BigInt=="function"}var ro=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Ns(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var cr,pE=Ns("jas",void 0,!0),Mg=Ns(void 0,"0di"),Jo=Ns(void 0,"1oa"),is=Ns(void 0,Symbol()),mE=Ns(void 0,"0ub"),gE=Ns(void 0,"0ubs"),vf=Ns(void 0,"0ubsb"),_E=Ns(void 0,"0actk"),X1=Ns("m_m","Ka",!0),$1={Ba:{value:0,configurable:!0,writable:!0,enumerable:!1}},q1=Object.defineProperties,De=ro?pE:"Ba",bg=[];function ml(t,e){ro||De in t||q1(t,$1),t[De]|=e}function mn(t,e){ro||De in t||q1(t,$1),t[De]=e}function ao(t){return ml(t,34),t}function ul(t){return ml(t,8192),t}function qf(t,e){return 2&e&&(t|=2),1|t}mn(bg,7),cr=Object.freeze(bg);var Y1={};function Qa(t){return t!=null&&t[X1]===Y1}function Kn(t,e){return e===void 0?t.i!==Wr&&!!(2&t.B[De]):!!(2&e)&&t.i!==Wr}var Wr={};function kh(t,e){if(t!=null){if(typeof t=="string")t=t?new ns(t,Ka):Gr();else if(!(t instanceof ns))if(Xf(t))t=t.length?new ns(new Uint8Array(t),Ka):Gr();else{if(!e)throw Error();t=void 0}}return t}var gh=class{constructor(e,n,i){this.h=e,this.i=n,this.m=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.m,e.value)),e}[Symbol.iterator](){return this}};function j1(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var vE={};function hr(t){return 128&t?vE:void 0}function zh(t){return t.Ja=!0,t}var xE=zh(t=>typeof t=="number"),Sg=zh(t=>typeof t=="string"),yE=zh(t=>typeof t=="boolean"),Hh=typeof Za.BigInt=="function"&&typeof Za.BigInt(0)=="bigint";function on(t){var e=t;if(Sg(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(xE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Hh?BigInt(t):t=yE(t)?t?"1":"0":Sg(t)?t.trim()||"0":String(t)}var xf=zh(t=>Hh?t>=bE&&t<=EE:t[0]==="-"?Eg(t,ME):Eg(t,SE)),ME=Number.MIN_SAFE_INTEGER.toString(),bE=Hh?BigInt(Number.MIN_SAFE_INTEGER):void 0,SE=Number.MAX_SAFE_INTEGER.toString(),EE=Hh?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Eg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var _h,wE=typeof Uint8Array.prototype.slice=="function";function qr(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?jf(s,t,e,n):e.call(n,s,t)}function Yf(t){var e=_h||(_h=new DataView(new ArrayBuffer(8)));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function Z1(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Xr(t,e)}function TE(t,e){return on($r()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Xr(t,e))}function AE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=Z1(t,e))=="number"?n?-t:t:n?"-"+t:t}function K1(t,e){return $r()?on(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):on(Vh(t,e))}function Xr(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else $r()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+wg(n)+wg(t));return n}function wg(t){return t=String(t),"0000000".slice(t.length)+t}function Vh(t,e){return 2147483648&e?$r()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+jf(t,e,Xr):Xr(t,e)}function Yr(t,e,n){if(t.length<16)return qr(Number(t),e,n);if($r())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?jf(s,r,e,n):e.call(n,s,r)}function jf(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Xi(t){return Array.prototype.slice.call(t)}var Br=typeof BigInt=="function"?BigInt.asIntN:void 0,yf=typeof BigInt=="function"?BigInt.asUintN:void 0,$i=Number.isSafeInteger,gl=Number.isFinite,ar=Math.trunc,RE=on(0);function Mf(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function gi(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function vh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var CE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function oo(t){switch(typeof t){case"bigint":return!0;case"number":return gl(t);case"string":return CE.test(t);default:return!1}}function Ls(t){if(t!=null){if(!gl(t))throw hl("enum");t|=0}return t}function jr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return gl(t)?0|t:void 0}function J1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return gl(t)?t>>>0:void 0}function Q1(t,e){if(e??(e=1024),!oo(t))throw hl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return xh(t);case"bigint":return String(Br(64,t));default:return bf(t)}case 1024:switch(n){case"string":return n_(t);case"bigint":return on(Br(64,t));default:return on($i(t)?t:bf(t))}case 0:switch(n){case"string":return xh(t);case"bigint":return on(Br(64,t));default:return Zf(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function e_(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function t_(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Zf(t){return t=ar(t),$i(t)?t:qr(t,AE)}function bf(t){return t=ar(t),$i(t)?String(t):qr(t,Vh)}function xh(t){var e=ar(Number(t));return $i(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t_(t)?t:Yr(t,Vh))}function n_(t){var e=ar(Number(t));return $i(e)?on(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),$r()?on(Br(64,BigInt(t))):on(t_(t)?t:Yr(t,Vh)))}function yh(t){var e=typeof t;return t==null?t:e==="bigint"?on(Br(64,t)):oo(t)?e==="string"?n_(t):on($i(t)?t:bf(t)):void 0}function Kf(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return on(Br(64,t));if(oo(t)){if(e==="string")return xh(t);if(e==="number")return Zf(t)}}function PE(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return on(yf(64,t));if(oo(t)){if(e==="string")return e=ar(Number(t)),$i(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=e_(t)?t:Yr(t,Xr)),t;if(e==="number")return(function(n){return(n=ar(n))>=0&&$i(n)?n:qr(n,Z1)})(t)}}function i_(t){if(t==null||typeof t=="string"||t instanceof ns)return t}function s_(t){if(typeof t!="string")throw Error();return t}function Rs(t){if(t!=null&&typeof t!="string")throw Error();return t}function Un(t){return t==null||typeof t=="string"?t:void 0}function Jf(t,e,n,i){return Qa(t)?t:Array.isArray(t)?((i=(n=0|t[De])|32&i|2&i)!==n&&mn(t,i),new e(t)):(n?2&i?((t=e[Mg])||(ao((t=new e).B),t=e[Mg]=t),e=t):e=new e:e=void 0,e)}function LE(t,e,n){return e?Q1(t,1024):yh(t)??(n?RE:void 0)}function IE(t){return t}var DE={},NE=(function(){try{return Bh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ol=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},UE=NE?(Object.setPrototypeOf(ol.prototype,Map.prototype),Object.defineProperties(ol.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ol):class extends Map{constructor(){super()}};function Tg(t){return t}function cf(t){if(2&t.M)throw Error("Cannot mutate an immutable Map")}var Ag,Is=class extends UE{constructor(t,e,n=Tg,i=Tg){super(),this.M=0|t[De],this.N=e,this.Y=n,this.ga=this.N?FE:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.M),super.set(a,o)}}ba(t){return ul(Array.from(super.entries(),t))}clear(){cf(this),super.clear()}delete(t){return cf(this),super.delete(this.Y(t,!0,!1))}entries(){if(this.N){var t=super.keys();t=new gh(t,OE,this)}else t=super.entries();return t}values(){if(this.N){var t=super.keys();t=new gh(t,Is.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.N?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return cf(this),(t=this.Y(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ga(e,!0,!0,this.N,!1,this.M))}Ga(t){var e=this.Y(t[0],!1,!0);t=t[1],t=this.N?t===void 0?null:t:this.ga(t,!1,!0,void 0,!1,this.M),super.set(e,t)}has(t){return super.has(this.Y(t,!1,!1))}get(t){t=this.Y(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.N;return n?((n=this.ga(e,!1,!0,n,this.ya,this.M))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function FE(t,e,n,i,s,r){return t=Jf(t,i,n,r),s&&(t=ep(t)),t}function OE(t){return[t,this.get(t)]}function Rg(){return Ag||(Ag=new Is(ao([]),void 0,void 0,void 0,DE))}function Gh(t){return is?t[is]:void 0}function Mh(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Is.prototype.toJSON=void 0;var BE,Cg,Pg,Sf=class{};function kE(t,e){e<100||Ja(gE,1)}function Wh(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=is;!s&&ro&&a&&(r=t[a])&&Mh(r,kE),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=o&&t[o-1];u!=null&&typeof u=="object"&&u.constructor===Object?r=--o:u=void 0,!c||128&e||s||(l=!0,r=(BE??IE)(r-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=r){let m=d-h;(e??(e={}))[m]=f}else a[d]=f}if(u)for(let f in u){if((o=u[f])==null||(o=n(o,i))==null)continue;let m;d=+f,c&&!Number.isNaN(d)&&(m=d+h)<r?a[m]=o:(e??(e={}))[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=is)&&(t=Gh(t))&&t instanceof Sf&&(a[n]=(function(f){var m=new Sf;return Mh(f,(_,g,p)=>{m[g]=Xi(p)}),m.h=f.h,m})(t)),a}function zE(t){return t[0]=dl(t[0]),t[1]=dl(t[1]),t}function dl(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return xf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[De];return t.length===0&&1&e?void 0:Wh(t,e,dl)}if(Qa(t))return r_(t);if(t instanceof ns){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(H1){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),z1(),n=k1[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof Is?t=t.size!==0?t.ba(zE):void 0:void 0}return t}function r_(t){return Wh(t=t.B,0|t[De],dl)}function kr(t,e){return a_(t,e[0],e[1])}function a_(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[De],gg&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(gg)throw Error("carr");Ja(_E,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&mn(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return mn(t,64|s|i),t}function HE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[De];return t.length===0&&1&n?void 0:Lg(t,n,e)}if(Qa(t))return Ig(t);if(t instanceof Is){if(2&(e=t.M))return t;if(!t.size)return;if(n=ao(t.ba()),t.N)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:Qa(s)?Ig(s):Array.isArray(s)?Lg(s,0|s[De],!!(32&e)):void 0,i[1]=s}return n}return t instanceof ns?t:void 0}function Lg(t,e,n){return 2&e||(!n||4096&e||16&e?t=lo(t,e,!1,n&&!(16&e)):(ml(t,34),4&e&&Object.freeze(t))),t}function Qf(t,e,n){return t=new t.constructor(e),n&&(t.i=Wr),t.u=Wr,t}function Ig(t){var e=t.B,n=0|e[De];return Kn(t,n)?t:tp(t,e,n)?Qf(t,e):lo(e,n)}function o_(t){var e=t.B,n=0|e[De];return tp(t,e,n)?Qf(t,e,!0):new t.constructor(lo(e,n,!1))}function lo(t,e,n,i){return i??(i=!!(34&e)),t=Wh(t,e,HE,i),i=32,n&&(i|=2),mn(t,e=16769217&e|i),t}function ep(t){var e=t.B,n=0|e[De];return Kn(t,n)?tp(t,e,n)?Qf(t,e,!0):new t.constructor(lo(e,n,!1)):t}function co(t){if(t.i!==Wr)return!1;var e=t.B;return ml(e=lo(e,0|e[De]),2048),t.B=e,t.i=void 0,t.u=void 0,!0}function Zr(t){if(!co(t)&&Kn(t,0|t.B[De]))throw Error()}function ur(t,e){e===void 0&&(e=0|t[De]),32&e&&!(4096&e)&&mn(t,4096|e)}function tp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(mn(e,2|n),t.i=Wr,!0)}var l_=on(0),sr={};function en(t,e,n,i){if((e=ss(t.B,e,void 0,i))!==null||n&&t.u!==Wr)return e}function ss(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function dt(t,e,n,i){Zr(t);var s=t.B;return pn(s,0|s[De],e,n,i),t}function pn(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??(e=0|t[De]))>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function c_(t,e){return Qa(t=ss(t.B,e))||Array.isArray(t)}function h_(t,e,n){return c_(t,e=p_(t,n)===e?e:-1)}function Fr(t,e,n,i,s){var r=t.B,a=0|r[De];i=i&&i!==4?i!==1&&(t?Kn(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&co(t)&&(a=0|(r=t.B)[De]);var o=(t=np(r,e))===cr?7:0|t[De],l=qf(o,a),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(mn(t,l),2&l&&Object.freeze(t)),u_(t,l,r,a,e,i,c,s)}function u_(t,e,n,i,s,r,a,o){var l=e,c=eo(e);return c&&r===2&&(t=Xi(t),l=0,e=zr(e,i),i=pn(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&mn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&mn(t,e))),2&e||!(4096&e||16&e)||ur(n,i),t}function np(t,e,n){return t=ss(t,e,n),Array.isArray(t)?t:cr}function eo(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function d_(t){return kh(t,!0)}function f_(t){t=Xi(t);for(let e=0;e<t.length;e++){let n=t[e]=Xi(t[e]);Array.isArray(n[1])&&(n[1]=ao(n[1]))}return ul(t)}function $a(t,e,n,i){Zr(t),pn(t=t.B,0|t[De],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function dr(t,e,n){if(2&e)throw Error();var i=hr(e),s=np(t,n,i),r=s===cr?7:0|s[De],a=qf(r,e);return(2&a||eo(a)||16&a)&&(a===r||eo(a)||mn(s,a),s=Xi(s),r=0,a=zr(a,e),pn(t,e,n,s,i)),(a&=-13)!==r&&mn(s,a),s}function p_(t,e){return sp(ip(t=t.B),t,void 0,e)}function ip(t){if(ro)return t[Jo]??(t[Jo]=new Map);if(Jo in t)return t[Jo];var e=new Map;return Object.defineProperty(t,Jo,{value:e}),e}function m_(t,e,n,i,s){var r=ip(t),a=sp(r,t,e,n,s);return a!==i&&(a&&(e=pn(t,e,a,void 0,s)),r.set(n,i)),e}function sp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];ss(e,o,s)!=null&&(r!==0&&(n=pn(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function rp(t,e,n){var i=0|t[De],s=hr(i),r=ss(t,n,s);if(Qa(r)){if(!Kn(r))return co(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&ao(a));if(a){let o=0|a[De];2&o&&(a=lo(a,o))}return(a=kr(a,e))!==r&&pn(t,i,n,a,s),a}function VE(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return ss(a,o,l,c)})(t,i,s,a=>{var o=Jf(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!Kn(i)&&ur(t,e),i}function Nt(t,e,n,i){var s=t.B,r=0|s[De];if((e=VE(s,r,e,n,i))==null)return e;if(!Kn(t,r=0|s[De])){let a=ep(e);a!==e&&(co(t)&&(r=0|(s=t.B)[De]),ur(s,r=pn(s,r,n,e=a,i)))}return e}function g_(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?Kn(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?Kn(t,n):2&n);(r===2||l)&&t&&co(t)&&(n=0|(e=t.B)[De]);var c=(t=np(e,s))===cr?7:0|t[De],h=qf(c,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){let y=Jf(u[g],i,!1,d);if(y instanceof i){if(!f){let v=Kn(y);m&&(m=!v),_&&(_=v)}u[p++]=y}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(mn(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(eo(h)&&(t=Xi(t),h=zr(h,n),n=pn(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=ep(u))&&(i[c]=h);l|=8,mn(t,h=l=i.length?4096|l:-4097&l)}return u_(t,h,e,n,s,r,o,a)}function Kr(t,e,n){var i=t.B;return g_(t,i,0|i[De],e,n,void 0,!1,!0)}function __(t){return t==null&&(t=void 0),t}function Ye(t,e,n,i,s){return dt(t,n,i=__(i),s),i&&!Kn(i)&&ur(t.B),t}function Cs(t,e,n,i){e:{var s=i=__(i);Zr(t);let r=t.B,a=0|r[De];if(s==null){let o=ip(r);if(sp(o,r,a,n)!==e)break e;o.set(n,0)}else a=m_(r,a,n,e);pn(r,a,e,s)}return i&&!Kn(i)&&ur(t.B),t}function Ef(t,e,n){Zr(t);var i=t.B,s=0|i[De];if(n==null)pn(i,s,e);else{var r=n===cr?7:0|n[De],a=r,o=eo(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];o||(u=Kn(u),c&&(c=!u),h&&(h=u))}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=Xi(n),a=0,r=zr(r,s)),r!==a&&mn(n,r),s=pn(i,s,e,n),2&r||!(4096&r||16&r)||ur(i,s)}return t}function zr(t,e){return-273&(2&e?2|t:-3&t)}function bh(t,e,n,i){Zr(t);var s=t.B;t=g_(t,s,0|s[De],n,e,2,!0),i=i??new n,t.push(i),e=n=t===cr?7:0|t[De],(i=Kn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&mn(t,n),i||ur(s)}function Ti(t,e,n){return jr(en(t,e,n))}function Zn(t,e){return en(t,e,void 0,gi)??0}function wf(t,e,n,i){return Nt(t,e,n=p_(t,i)===n?n:-1,void 0)}function rs(t,e,n){if(n!=null){if(typeof n!="number"||!gl(n))throw hl("int32");n|=0}dt(t,e,n)}function hf(t,e,n){return dt(t,e,n==null?n:Q1(n))}function lh(t,e,n){return dt(t,e,n==null?n:(function(i){if(!oo(i))throw hl("uint64");switch(typeof i){case"string":var s=ar(Number(i));return $i(s)&&s>=0?i=on(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=$r()?on(yf(64,BigInt(i))):on(e_(i)?i:Yr(i,Xr))),i;case"bigint":return on(yf(64,i));default:return i>=0&&$i(i)||(i=(i=ar(i))>=0&&$i(i)?String(i):qr(i,Xr)),on(i)}})(n))}function qe(t,e,n){dt(t,e,n==null?n:Mf(n))}function Ai(t,e,n){$a(t,e,Rs(n),"")}function Sh(t,e,n){{Zr(t);let a=t.B,o=0|a[De];if(n==null)pn(a,o,e);else{var i=t=n===cr?7:0|n[De],s=eo(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Xi(n),i=0,t=zr(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=s_(l);Object.is(l,c)||(r&&(n=Xi(n),i=0,t=zr(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=Xi(n),t=zr(t,o)),mn(n,t)),pn(a,o,e,n)}}}function Xh(t,e,n){Zr(t),Fr(t,e,Un,2,!0).push(s_(n))}var Wa=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function $h(t,e){if(typeof t=="string")return new Wa(V1(t),e);if(Array.isArray(t))return new Wa(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Wa(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Wa(t,!1);if(t.constructor===ns)return e=$f(t)||new Uint8Array(0),new Wa(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Wa(t,!1);throw Error()}function ap(t,e){var n=0,i=0,s=0,r=t.i,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(Hr(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function op(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return Hr(t,n),!!(127&e)}throw Error()}function Ds(t){return v_(t,!1)}function v_(t,e){var n=t.i,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Hr(t,i),r}function as(t){return Ds(t)>>>0}function Eh(t){return ap(t,K1)}function Tf(t){var e=t.i,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],Hr(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function wh(t){var e=Tf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function GE(t){return Ds(t)}function Hr(t,e){if(t.h=e,e>t.m)throw Error()}function x_(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.m)throw Error();return t.h=e,n}function y_(t,e){if(e==0)return Gr();var n=x_(t,e);return t.ca&&t.v?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):wE?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Gr():new ns(n,Ka)}var WE=class{constructor(t,e,n,i){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.init(t,e,n,i)}init(t,e,n,{ca:i=!1,fa:s=!1}={}){this.ca=i,this.fa=s,t&&(t=$h(t,this.fa),this.i=t.buffer,this.v=t.h,this.u=e||0,this.m=n!==void 0?this.u+n:this.i.length,this.h=this.u)}clear(){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.ca=!1}},Dg=[],to=0;function M_(t,e,n,i){if(Th.length){let s=Th.pop();return s.C(i),s.h.init(t,e,n,i),s}return new XE(t,e,n,i)}function b_(t){t.h.clear(),t.m=-1,t.i=-1,Th.length<100&&Th.push(t)}function S_(t){var e=t.h;if(e.h==e.m)return!1;t.u=t.h.h;var n=cE?v_(t.h,!0)>>>0:as(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.m=e,t.i=n,!0}function ch(t){try{switch(t.i){case 0:t.i!=0?ch(t):op(t.h);break;case 1:var e=t.h;Hr(e,e.h+8);break;case 2:if(t.i!=2)ch(t);else{var n=as(t.h),i=t.h;Hr(i,i.h+n)}break;case 5:var s=t.h;Hr(s,s.h+4);break;case 3:E_();let r=t.m;try{for(;;){if(!S_(t))throw Error();if(t.i==4){if(t.m!=r)throw Error();break}ch(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{to>0&&to--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function E_(){if(to>=100)throw new SyntaxError;to++}function _l(t,e,n){var i=t.h.m,s=as(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.m=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.m=i,e}function lp(t){var e=as(t.h),n=x_(t=t.h,e);if(t=t.i,oE){var i,s=t;(i=lf)||(i=lf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(sh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),sh=!0}catch{sh=!1}}throw!sh&&(lf=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?Ur():(o=t[r++],a<194||(192&o)!=128?(r--,Ur()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?Ur():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,Ur()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?Ur():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,Ur()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Ur(),n.length>=8192&&(l=pg(l,n),n.length=0)}r=pg(l,n)}return r}function cp(t){var e=as(t.h);return y_(t.h,e)}function vl(t,e,n){var i=as(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var XE=class{constructor(t,e,n,i){if(Dg.length){let s=Dg.pop();s.init(t,e,n,i),t=s}else t=new WE(t,e,n,i);this.h=t,this.u=this.h.h,this.i=this.m=-1,this.C(i)}C({ma:t=!1}={}){this.ma=t}},Th=[];function $E(t,e){return new Ah(t,e)}function qE(t,e){return new Rh(t,e)}function YE(t){return new Ah(4294967295&t,Math.floor(t/4294967296))}var Ng,Ah=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function jE(t){return new Rh(4294967295&t,Math.floor(t/4294967296))}var Ug,Fg,Og,Bg,uf,kg,Qo,rh,Rh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function w_(t,e,n){return typeof BigInt64Array<"u"?(Qo||(Qo=new BigInt64Array(1),rh=new Uint32Array(Qo.buffer),Qo[0]=BigInt(1),kg=rh[0]===1),Qo[0]=t,new e(rh[t=kg?0:1],rh[1-t])):(uf||(Fg=BigInt(Number.MIN_SAFE_INTEGER),Og=BigInt(Number.MAX_SAFE_INTEGER),Bg=BigInt(4294967295),uf=BigInt(32)),t>=Fg&&t<=Og?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Bg),Number(t>>uf))))}function or(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function fl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function ho(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function xl(t,e){if(e>=0)ho(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var ZE=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function T_(t,e){or(this,t,e)}function KE(t,e){var n=e>>31;or(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function no(t,e){e.length!==0&&(t.m.push(e),t.i+=e.length)}function Qn(t,e,n){ho(t.h,8*e+n)}function hp(t,e){return Qn(t,e,2),e=t.h.end(),no(t,e),e.push(t.i),e}function up(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function A_(t,e,n){if(n!=null)switch(Qn(t,e,0),typeof n){case"number":qr(n,T_,t.h);break;case"bigint":e=w_(n,Rh,jE),or(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?Yr(n,qE):null:Ug||(Ug=new Rh(0,0)),or(t.h,e.i,e.h)}}function yl(t,e,n){Qn(t,e,2),ho(t.h,n.length),no(t,t.h.end()),no(t,n)}function Ch(t,e,n,i){n!=null&&(e=hp(t,e),i(n,t),up(t,e))}var JE=class{constructor(){this.m=[],this.i=0,this.h=new ZE}};function Ci(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var dp=Ci(),R_=Ci(),fp=Ci(),qh=Ci(),pp=Ci(),Yh=Ci(),QE=Ci(),ew=Ci(),jh=Ci(),tw=Ci(),Zh=Ci(),mp=Ci();function Us(t,e,n){var i=t.B;is&&is in i&&(i=i[is])&&delete i[e.h],i=hr(0|t.B[De]),e.i?e.u(t,e.i,e.h,n,i):e.u(t,e.h,n,i)}var we=class{constructor(t,e){this.B=a_(t,e,void 0,2048)}toJSON(){return r_(this)}v(){var t=qw,e=this.B,n=t.h,i=is;return ro&&i&&e[i]?.[n]!=null&&Ja(mE,3),e=hr(0|this.B[De]),t.i?t.m(this,t.i,t.h,e):t.m(this,t.h,t.defaultValue,e)}};we.prototype[X1]=Y1,we.prototype.toString=function(){return this.B.toString()};var uo=class{constructor(t,e,n){this.h=t,this.i=e,t=dp,this.m=!!t&&n===t||!1}};function Kh(t,e){return new uo(t,e,dp)}function C_(t,e,n,i,s){Ch(t,n,L_(e,i),s)}var Af,Rf,nw=Kh(function(t,e,n,i,s){return t.i===2&&(_l(t,rp(e,i,n),s),!0)},C_),iw=Kh(function(t,e,n,i,s){return t.i===2&&(_l(t,rp(e,i,n),s),!0)},C_),Jh=Symbol(),Qh=Symbol(),Cf=Symbol(),zg=Symbol(),Hg=Symbol();function Jr(t,e,n,i){var s=i[t];if(s)return s;(s={}).xa=i,s.Z=(function(u){switch(typeof u){case"boolean":return Cg||(Cg=[0,void 0,!0]);case"number":return u>0?void 0:u===0?Pg||(Pg=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.na=!0,Af??(Af=r),Rf??(Rf=i[a+1]),r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof uo?u=r:(u=nw,a--),u?.m){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?n(s,l,u,c,d):e(s,l,u,d)}}return i[t]=s}function P_(t){return Array.isArray(t)?t[0]instanceof uo?t:[iw,t]:[t,void 0]}function L_(t,e){return t instanceof we?t.B:Array.isArray(t)?kr(t,e):void 0}function gp(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function _p(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||(a=Jr(Qh,gp,_p,i).Z),r||(r=vp(i)),s)}function vp(t){var e=t[Cf];if(e!=null)return e;var n=Jr(Qh,gp,_p,t);return e=n.na?(i,s)=>Af(i,s,n):(i,s)=>{e:{E_();try{for(;S_(s)&&s.i!=4;){let d=s.m,f=n[d];if(f==null){let m=n.extensions;if(m){let _=m[d];if(_){let g=rw(_);g!=null&&(f=n[d]=g)}}}if(f==null||!f(s,i,d)){var r=s;let m=r.u;if(ch(r),r.ma)var a=void 0;else{let _=r.h.h-m;r.h.h=m,a=y_(r.h,_)}r=void 0;var o=i,l=d,c=a;c&&((r=o[is]??(o[is]=new Sf))[l]??(r[l]=[])).push(c)}}let u=Gh(i);u&&(u.h=n.xa[Hg]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{to>0&&to--}h=void 0}return h},t[Cf]=e,t[Hg]=sw.bind(t),e}function sw(t,e,n,i){var s=this[Qh],r=this[Cf],a=kr(void 0,s.Z),o=Gh(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(let f of d){h=M_(f);try{l=!0,r(a,h)}finally{b_(h)}}else i?.(t,u,d)},e==null)Mh(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[De];if(2&h&&2048&h&&!n?.Ma)throw Error();let u=hr(h),d=(f,m)=>{if(ss(t,f,u)!=null){if(n?.La===1)return;throw Error()}m!=null&&(h=pn(t,h,f,m,u)),delete o[f]};e==null?j1(a,0|a[De],(f,m)=>{d(f,m)}):d(e,ss(a,e,u))}}}}function rw(t){var e=(t=P_(t))[0].h;if(t=t[1]){let n=vp(t),i=Jr(Qh,gp,_p,t).Z;return(s,r,a)=>e(s,r,a,i,n)}return e}function eu(t,e,n){t[e]=n.i}function tu(t,e,n,i){var s,r,a=n.i;t[e]=(o,l,c)=>a(o,l,c,r||(r=Jr(Jh,eu,tu,i).Z),s||(s=I_(i)))}function I_(t){var e=t[zg];if(!e){let n=Jr(Jh,eu,tu,t);e=(i,s)=>D_(i,s,n),t[zg]=e}return e}function D_(t,e,n){j1(t,0|t[De],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=P_(l))[0].i;if(l=l[1]){let h=I_(l),u=Jr(Jh,eu,tu,l).Z;l=a.na?Rf(u,h):(d,f,m)=>c(d,f,m,u,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||Ja(vf,3)}}),(t=Gh(t))&&Mh(t,(i,s,r)=>{for(no(e,e.h.end()),i=0;i<r.length;i++)no(e,$f(r[i])||new Uint8Array(0))})}var aw=on(0);function Fs(t,e,n){if(Array.isArray(e)){var i=0|e[De];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&mn(e,t),n&&2&t&&Object.freeze(e),e}}var N_=(t,e)=>{var n=new JE;D_(t.B,n,Jr(Jh,eu,tu,e)),no(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.m).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.m=[t],t};function un(t,e,n){return new uo(t,e,n)}function Os(t,e,n){return new uo(t,e,n)}function En(t,e,n){pn(t,0|t[De],e,n,hr(0|t[De]))}var ow=Kh(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=Xi(t=_l(t,kr([void 0,void 0],i),s)),s=hr(i=0|e[De]),2&i)throw Error();var r=ss(e,n,s);if(r instanceof Is)2&r.M?((r=r.ba()).push(t),pn(e,i,n,r,s)):r.Ga(t);else if(Array.isArray(r)){var a=0|r[De];8192&a||mn(r,a|=8192),2&a&&pn(e,i,n,r=f_(r),s),r.push(t)}else pn(e,i,n,ul([t]),s);return!0},function(t,e,n,i,s){if(e instanceof Is)e.forEach((r,a)=>{Ch(t,n,kr([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&Ch(t,n,kr(a,i),s)}ul(e)}});function U_(t,e,n){(e=gi(e))!=null&&(Qn(t,n,5),fl(t.h,Yf(e)))}function xp(t,e,n){(e=Kf(e))!=null&&A_(t,n,e)}function F_(t,e,n){(e=jr(e))!=null&&e!=null&&(Qn(t,n,0),xl(t.h,e))}function O_(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Qn(t,n,0),t.h.h.push(e?1:0))}function B_(t,e,n){(e=Un(e))!=null&&yl(t,n,B1(e))}function k_(t,e,n,i,s){Ch(t,n,L_(e,i),s)}function yp(t,e,n){(e=i_(e))!=null&&yl(t,n,$h(e,!0).buffer)}function z_(t,e,n){(e=J1(e))!=null&&e!=null&&(Qn(t,n,0),ho(t.h,e))}function H_(t,e,n){(e=jr(e))!=null&&(e=parseInt(e,10),Qn(t,n,0),xl(t.h,e))}function V_(t,e,n){return(t.i===5||t.i===2)&&(e=dr(e,0|e[De],n),t.i==2?vl(t,wh,e):e.push(wh(t.h)),!0)}function G_(t,e,n){return t.i===0&&(En(e,n,Eh(t.h)),!0)}function W_(t,e,n){return(t.i===0||t.i===2)&&(e=dr(e,0|e[De],n),t.i==2?vl(t,Ds,e):e.push(Ds(t.h)),!0)}function X_(t,e,n){return t.i===2&&(En(e,n,(t=cp(t))===Gr()?void 0:t),!0)}var Vg=un(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=Tf(i);var s=Tf(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,En(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=gi(e))!=null&&(Qn(t,n,1),t=t.h,(n=_h||(_h=new DataView(new ArrayBuffer(8)))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),fl(t,e),fl(t,n))},tw),rn=un(function(t,e,n){return t.i===5&&(En(e,n,wh(t.h)),!0)},U_,jh),lw=Os(V_,function(t,e,n){if((e=Fs(gi,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Qn(i,s,5),fl(i.h,Yf(r)))}},jh),Mp=Os(V_,function(t,e,n){if((e=Fs(gi,e,!0))!=null&&e.length)for(Qn(t,n,2),ho(t.h,4*e.length),n=0;n<e.length;n++)fl(t.h,Yf(e[n]))},jh),cw=un(function(t,e,n){return t.i===5&&(En(e,n,(t=wh(t.h))===0?void 0:t),!0)},U_,jh),el=un(function(t,e,n){return G_(t,e,n)},xp,Yh),jt=un(function(t,e,n){return G_(t,e,n)},xp,Yh),hw=Os(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=dr(e,0|e[De],n),t.i==2?vl(t,Eh,e):e.push(Eh(t.h)),t=!0),t},function(t,e,n){if((e=Fs(Kf,e,!1))!=null)for(let i=0;i<e.length;i++)A_(t,n,e[i])},Yh),hh=un(function(t,e,n){return t.i!==0?e=!1:(En(e,n,(t=Eh(t.h))===aw?void 0:t),e=!0),e},xp,Yh),Ph=un(function(t,e,n){return t.i!==0?t=!1:(En(e,n,ap(t.h,TE)),t=!0),t},function(t,e,n){if((e=PE(e))!=null&&e!=null)switch(Qn(t,n,0),typeof e){case"number":qr(e,T_,t.h);break;case"bigint":n=w_(e,Ah,YE),or(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?Yr(e,$E):null:Ng||(Ng=new Ah(0,0)),or(t.h,n.i,n.h)}},QE),Mt=un(function(t,e,n){return t.i===0&&(En(e,n,Ds(t.h)),!0)},F_,qh),Gg=Os(W_,function(t,e,n){if((e=Fs(jr,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Qn(i,s,0),xl(i.h,r))}},qh),fo=Os(W_,function(t,e,n){if((e=Fs(jr,e,!0))!=null&&e.length){n=hp(t,n);for(let i=0;i<e.length;i++)xl(t.h,e[i]);up(t,n)}},qh),Or=un(function(t,e,n){return t.i===0&&(En(e,n,(t=Ds(t.h))===0?void 0:t),!0)},F_,qh),Je=un(function(t,e,n){return t.i===0&&(En(e,n,op(t.h)),!0)},O_,R_),Vr=un(function(t,e,n){return t.i===0&&(En(e,n,(t=op(t.h))===!1?void 0:t),!0)},O_,R_),bn=Os(function(t,e,n){return t.i===2&&(t=lp(t),dr(e,0|e[De],n).push(t),!0)},function(t,e,n){if((e=Fs(Un,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&yl(i,s,B1(r))}},fp),Ts=un(function(t,e,n){return t.i===2&&(En(e,n,(t=lp(t))===""?void 0:t),!0)},B_,fp),me=un(function(t,e,n){return t.i===2&&(En(e,n,lp(t)),!0)},B_,fp),Kt=(function(t,e,n=dp){return new uo(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=kr(void 0,i),dr(e,0|e[De],n).push(i),_l(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)k_(t,e[r],n,i,s);1&(t=0|e[De])||mn(e,1|t)}}),Ct=Kh(function(t,e,n,i,s,r){if(t.i!==2)return!1;var a=0|e[De];return m_(e,a,r,n,hr(a)),_l(t,e=rp(e,i,n),s),!0},k_),qa=un(function(t,e,n){return t.i===2&&(En(e,n,cp(t)),!0)},yp,Zh),$_=Os(function(t,e,n){return t.i===2&&(t=cp(t),dr(e,0|e[De],n).push(t),!0)},function(t,e,n){if((e=Fs(i_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&yl(i,s,$h(r,!0).buffer)}},Zh),q_=un(function(t,e,n){return t.i===0&&(En(e,n,as(t.h)),!0)},z_,pp),uw=Os(function(t,e,n){return(t.i===0||t.i===2)&&(e=dr(e,0|e[De],n),t.i==2?vl(t,as,e):e.push(as(t.h)),!0)},function(t,e,n){if((e=Fs(J1,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Qn(i,s,0),ho(i.h,r))}},pp),dw=un(function(t,e,n){return t.i===0&&(En(e,n,(t=as(t.h))===0?void 0:t),!0)},z_,pp),Ie=un(function(t,e,n){return t.i===0&&(En(e,n,Ds(t.h)),!0)},H_,mp),uh=un(function(t,e,n){return t.i===0&&(En(e,n,(t=Ds(t.h))===0?void 0:t),!0)},H_,mp),fw=un(function(t,e,n){return t.i!==0?t=!1:(En(e,n,(function(i){return ap(i,(s,r)=>{var a=-(1&s);return K1(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Kf(e))!=null&&e!=null)switch(Qn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),or(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),or(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:Yr(e,KE,t.h)}},ew),Pf=class{constructor(e,n){this.h=e,this.i=n,this.m=Nt,this.u=Ye,this.defaultValue=void 0}register(){Bh(this)}};function os(t,e){return new Pf(t,e)}function fr(t,e){return(n,i)=>{e:{let r={fa:!0};i&&Object.assign(r,i),n=M_(n,void 0,void 0,r);try{let a=new t,o=a.B;vp(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{b_(n)}s=void 0}return s}}function bp(t){return e=>N_(e,t)}function nu(t){return function(){return N_(this,t)}}var pw=[0,qa,$_,Je,me],mw=[0,Ts,[0,uh,[0,hh,Or],uh,-1,[0,Ie],uh,-1],un(X_,yp,Zh)],df,Wg=class extends we{constructor(t){super(t)}},Xg=[0,Ts,un(X_,function(t,e,n){if(e!=null){if(e instanceof we){let i=e.Na;return void(i?(e=i(e),e!=null&&yl(t,n,$h(e,!0).buffer)):Ja(vf,3))}if(Array.isArray(e))return void Ja(vf,3)}yp(t,e,n)},Zh)],gw=[0,1,[0,12,Mt,10,Je],[0,7,[0,Mt,-1]]],$g=globalThis.trustedTypes,_w=class{constructor(t){this.h=t}toString(){return this.h+""}};function qg(t){var e;return df===void 0&&(df=(function(){var n=null;if(!$g)return n;try{let i=s=>s;n=$g.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=df)?e.createScriptURL(t):t,new _w(t)}function tl(t,...e){if(e.length===0)return qg(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return qg(n)}var Y_=[0,Mt,Ie,Je,-1,fo,Ie,-1,Je,-1],j_=[0,Ie,-1,Je],Z_=class extends we{constructor(t){super(t)}},K_=[0,Je,me,Je,Ie,-1,Os(function(t,e,n){return(t.i===0||t.i===2)&&(e=dr(e,0|e[De],n),t.i==2?vl(t,GE,e):e.push(Ds(t.h)),!0)},function(t,e,n){if((e=Fs(jr,e,!0))!=null&&e.length){n=hp(t,n);for(let i=0;i<e.length;i++)xl(t.h,e[i]);up(t,n)}},mp),me,-1,[0,Je,-1],Ie,Je,-1,j_],vw=class extends we{constructor(t){super(t)}},xw=class extends we{constructor(t){super(t)}},J_=class extends we{constructor(t){super(t)}h(){return c_(this,9)}},Q_=[0,3,Je,-1,2,[0,[2],Mt,Ct,[0,q_]],[0,Ie,Je,Ie,Je,Ie,4,[0,Je,me,-1,Je,Mt,-1,Je],Ie,Je,-4,Ie,bn,Je,bn,Je,-1,Mt,Je,-3,[0,Je,Mt],[0,me,Mt,-1],[0,Je],[0,Je,-1],[0,Je,Mt,-1]],[0,[3,4],me,-1,Ct,[0,Mt],Ct,[0,Ie,-2]],[0],me,Je],ev=[0,me,-2],Yg=class extends we{constructor(t){super(t)}},tv=[0],yw=class extends we{constructor(t){super(t)}},nv=[0,Mt,Je,1,Je,-4],qi=class extends we{constructor(t){super(t,2)}},Sn={};Sn[336783863]=[0,me,Je,-1,Mt,[0,[1,2,3,4,5,6,7,8,9],Ct,tv,Ct,K_,Ct,ev,Ct,nv,Ct,Y_,Ct,[0,me,-2],Ct,[0,me,Ie],Ct,Q_,Ct,j_],[0,me],Je,[0,[1,3],[2,4],Ct,[0,fo],-1,Ct,[0,bn],-1,Kt,[0,me,-1]],me];var jg=[0,hh,-1,Vr,-3,hh,fo,Ts,Or,hh,-1,Vr,Or,Vr,-2,Ts];function ln(t,e){Xh(t,3,e)}function Dt(t,e){Xh(t,4,e)}var _i=class extends we{constructor(t){super(t,500)}C(t){return Ye(this,0,7,t)}},ll=[-1,{}],Zg=[0,me,1,ll],Kg=[0,me,bn,ll];function Yi(t,e){bh(t,1,_i,e)}function gn(t,e){Xh(t,10,e)}function Vt(t,e){Xh(t,15,e)}var Pi=class extends we{constructor(t){super(t,500)}C(t){return Ye(this,0,1001,t)}},iv=[-500,Kt,[-500,Ts,-1,bn,-3,[-2,Sn,Je],Kt,Xg,Or,-1,Zg,Kg,Kt,[0,Ts,Vr],Ts,jg,Or,bn,987,bn],4,Kt,[-500,me,-1,[-1,{}],998,me],Kt,[-500,me,bn,-1,[-2,{},Je],997,bn,-1],Or,Kt,[-500,me,bn,ll,998,bn],bn,Or,Zg,Kg,Kt,[0,Ts,-1,ll],bn,-2,jg,Ts,-1,Vr,[0,Vr,dw],978,ll,Kt,Xg];Pi.prototype.h=nu(iv);var Mw=fr(Pi,iv),bw=class extends we{constructor(t){super(t)}},sv=class extends we{constructor(t){super(t)}h(){return Kr(this,bw,1)}},rv=[0,Kt,[0,Mt,rn,me,-1]],iu=fr(sv,rv),Sw=class extends we{constructor(t){super(t)}},Ew=class extends we{constructor(t){super(t)}},ff=class extends we{constructor(t){super(t)}m(){return Nt(this,Sw,2)}h(){return Kr(this,Ew,5)}},av=fr(class extends we{constructor(t){super(t)}},[0,bn,fo,Mp,[0,Ie,[0,Mt,-3],[0,rn,-3],[0,Mt,-1,[0,Kt,[0,Mt,-2]]],Kt,[0,rn,-1,me,rn]],me,-1,jt,Kt,[0,Mt,rn],bn,jt]),ww=class extends we{constructor(t){super(t)}},Ya=fr(class extends we{constructor(t){super(t)}},[0,Kt,[0,rn,-4]]),Tw=class extends we{constructor(t){super(t)}},Ml=fr(class extends we{constructor(t){super(t)}},[0,Kt,[0,rn,-4]]),Aw=class extends we{constructor(t){super(t)}},Rw=[0,Mt,-1,Mp,Ie],ov=class extends we{constructor(t){super(t)}};ov.prototype.h=nu([0,rn,-4,jt]);var Cw=class extends we{constructor(t){super(t)}},Pw=fr(class extends we{constructor(t){super(t)}},[0,Kt,[0,1,Mt,me,rv],jt]),Lw=class extends we{constructor(t){super(t)}},Iw=class extends we{constructor(t){super(t)}h(){var t=en(this,1,void 0,d_);return t??Gr()}},Dw=class extends we{constructor(t){super(t)}},dh=[1,2],Nw=fr(class extends we{constructor(t){super(t)}},[0,Kt,[0,dh,Ct,[0,Mp],Ct,[0,qa],Mt,me],jt]),Sp=class extends we{constructor(t){super(t)}},lv=[0,me,Mt,rn,bn,-1],Jg=class extends we{constructor(t){super(t)}},Uw=[0,Je,-1],Lh=class extends we{constructor(t){super(t)}h(){return h_(this,2,Ps)}m(){return wf(this,J_,6,Ps)}},Ps=[1,2,3,4,5,6],Ih=class extends we{constructor(t){super(t)}h(){return en(this,1,void 0,d_)!=null}m(){return Un(en(this,2))!=null}},cn=class extends we{constructor(t){super(t)}},cv=[0,qa,me,[0,Mt,jt,-1],[0,Ph,jt]],hn=[0,cv,Je,[0,Ps,Ct,nv,Ct,K_,Ct,Y_,Ct,tv,Ct,ev,Ct,Q_],Ie],Fw=bp(hn),su=class extends we{constructor(t){super(t)}},Ep=[0,hn,rn,-1,Mt],Ow=os(502141897,su);Sn[502141897]=Ep;var Bw=fr(class extends we{constructor(t){super(t)}},[0,[0,Ie,-1,lw,uw],Rw]),hv=class extends we{constructor(t){super(t)}},uv=class extends we{constructor(t){super(t)}},Lf=[0,hn,rn,[0,hn],Je],kw=os(508968150,uv);Sn[508968150]=[0,hn,Ep,Lf,rn,[0,[0,cv]]],Sn[508968149]=Lf;var Xa=class extends we{constructor(t){super(t)}m(){return Nt(this,Sp,2)}h(){dt(this,2)}},dv=[0,hn,lv];Sn[478825465]=dv;var zw=class extends we{constructor(t){super(t)}},fv=class extends we{constructor(t){super(t)}},wp=class extends we{constructor(t){super(t)}},Tp=class extends we{constructor(t){super(t)}},pv=class extends we{constructor(t){super(t)}},Qg=[0,hn,[0,hn],dv,-1],mv=[0,hn,rn,Mt],Ap=[0,hn,rn],gv=[0,hn,mv,Ap,rn],Hw=os(479097054,pv);Sn[479097054]=[0,hn,gv,Qg],Sn[463370452]=Qg,Sn[464864288]=mv;var Vw=os(462713202,Tp);Sn[462713202]=gv,Sn[474472470]=Ap;var Gw=class extends we{constructor(t){super(t)}},_v=class extends we{constructor(t){super(t)}},vv=class extends we{constructor(t){super(t)}},xv=class extends we{constructor(t){super(t)}},Rp=[0,hn,rn,-1,Mt],If=[0,hn,rn,Je];xv.prototype.h=nu([0,hn,Ap,[0,hn],Ep,Lf,Rp,If]);var yv=class extends we{constructor(t){super(t)}},Ww=os(456383383,yv);Sn[456383383]=[0,hn,lv];var Mv=class extends we{constructor(t){super(t)}},Xw=os(476348187,Mv);Sn[476348187]=[0,hn,Uw];var $w=class extends we{constructor(t){super(t)}},e1=class extends we{constructor(t){super(t)}},bv=[0,Ie,-1],qw=os(458105876,class extends we{constructor(t){super(t)}h(){var t=this.B,e=0|t[De],n=Kn(this,e);return t=(function(i,s,r,a){var o=e1;!a&&co(i)&&(r=0|(s=i.B)[De]);var l=ss(s,2);if(i=!1,l==null){if(a)return Rg();l=[]}else if(l.constructor===Is){if(!(2&l.M)||a)return l;l=l.ba()}else Array.isArray(l)?i=!!(2&l[De]):l=[];if(a){if(!l.length)return Rg();i||(i=!0,ao(l))}else i&&(i=!1,ul(l),l=f_(l));return!i&&32&r&&ml(l,32),r=pn(s,r,2,a=new Is(l,o,LE,void 0)),i||ur(s,r),a})(this,t,e,n),!n&&e1&&(t.ya=!0),t}});Sn[458105876]=[0,bv,ow,[!0,jt,[0,me,-1,bn]],[0,fo,Je,Ie],Je];var Sv=class extends we{constructor(t){super(t)}},Yw=os(458105758,Sv);Sn[458105758]=[0,hn,me,bv];var jw=class extends we{constructor(t){super(t)}},Zw=class extends we{constructor(t){super(t)}},Kw=class extends we{constructor(t){super(t)}},Jw=bp([0,Kt,[0,uh,Kt,[0,cw,-1],Vr]]),Ev=class extends we{constructor(t){super(t)}},Qw=os(443442058,Ev);Sn[443442058]=[0,hn,me,Mt,rn,bn,-1,Je,rn],Sn[514774813]=Rp;var wv=class extends we{constructor(t){super(t)}},eT=os(516587230,wv);function Df(t,e){return e=e?o_(e):new Sp,t.displayNamesLocale!==void 0?dt(e,1,Rs(t.displayNamesLocale)):t.displayNamesLocale===void 0&&dt(e,1),t.maxResults!==void 0?rs(e,2,t.maxResults):"maxResults"in t&&dt(e,2),t.scoreThreshold!==void 0?qe(e,3,t.scoreThreshold):"scoreThreshold"in t&&dt(e,3),t.categoryAllowlist!==void 0?Sh(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&dt(e,4),t.categoryDenylist!==void 0?Sh(e,5,t.categoryDenylist):"categoryDenylist"in t&&dt(e,5),e}function Tv(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Cp(t,e=-1,n=""){return{categories:t.map(i=>({index:Ti(i,1)??0??-1,score:Zn(i,2)??0,categoryName:Un(en(i,3))??""??"",displayName:Un(en(i,4))??""??""})),headIndex:e,headName:n}}function tT(t){var e={classifications:Kr(t,Cw,1).map(n=>Cp(Nt(n,sv,4)?.h()??[],Ti(n,2)??0,Un(en(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(xf(n)?n=Number(n):(n=Br(64,n),n=xf(n)?Number(n):String(n)),n):oo(n)?typeof n=="number"?Zf(n):xh(n):void 0})(en(t,2,void 0,yh))!=null&&(e.timestampMs=Tv(en(t,2,void 0,yh)??l_)),e}function Av(t){var e=Fr(t,3,gi),n=Fr(t,2,jr),i=Fr(t,1,Un),s=Fr(t,9,Un),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Nt(t,ff,4)?.m())&&(r.boundingBox={originX:Ti(e,1,sr)??0,originY:Ti(e,2,sr)??0,width:Ti(e,3,sr)??0,height:Ti(e,4,sr)??0,angle:0}),Nt(t,ff,4)?.h().length)for(let a of Nt(t,ff,4).h())r.keypoints.push({x:en(a,1,sr,gi)??0,y:en(a,2,sr,gi)??0,score:en(a,4,sr,gi)??0,label:Un(en(a,3,sr))??""});return r}function bl(t){var e=[];for(let n of Kr(t,Tw,1))t={x:Zn(n,1)??0,y:Zn(n,2)??0,z:Zn(n,3)??0,visibility:Zn(n,4)??0},en(n,5,void 0,gi)!=null&&(t.presence=Zn(n,5)??0),e.push(t);return e}function ja(t){var e=[];for(let n of Kr(t,ww,1))t={x:Zn(n,1)??0,y:Zn(n,2)??0,z:Zn(n,3)??0,visibility:Zn(n,4)??0},en(n,5,void 0,gi)!=null&&(t.presence=Zn(n,5)??0),e.push(t);return e}function t1(t){return Array.from(t,e=>e>127?e-256:e)}function n1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function nl(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}Sn[516587230]=[0,hn,Rp,If,rn],Sn[518928384]=If;var il=class{};function i1(t){return dt(new Nf,1,Ls(t))}il.forVisionTasks=function(t,e=!1){return nl("vision",t??tl``,e)},il.forTextTasks=function(t,e=!1){return nl("text",t??tl``,e)},il.forRetrievalTasks=function(t,e=!1){return nl("retrieval",t??tl``,e)},il.forDecisionTasks=function(t,e=!1){return nl("decision",t??tl``,e)},il.forAudioTasks=function(t,e=!1){return nl("audio",t??tl``,e)};var Nf=class extends we{constructor(t){super(t)}},nT=class extends we{constructor(t){super(t)}},s1=[0,Ie,2,Ph,-2,jt,Kt,[0,Ie,jt]],iT=class extends we{constructor(t){super(t)}},sT=class extends we{constructor(t){super(t)}};function Uf(t,e){return dt(t,1,Ls(e))}function Ff(t,e){return dt(t,2,Ls(e))}var Of=class extends we{constructor(t){super(t)}},Dh=[3,4,5,6,7],rT=class extends we{constructor(t){super(t)}},Rv=class extends we{constructor(t){super(t)}};Rv.prototype.h=nu([0,[0,Ie,me,-3,Ie],[0,Dh,Ie,-1,Ct,[0,Ie,me,Ph],Ct,s1,Ct,[0,1,s1],Ct,[0,Ie],Ct,[0,Ie,me,Ph]]]);var aT=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.ea>0?setTimeout(()=>{s.abort()},t.ea):void 0;try{let a=await fetch(t.url,{method:t.Fa,headers:{...t.Ea},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ea&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},oT=class extends we{constructor(t){super(t,37)}},r1=[-4,{},gw,Ie,mw],a1=[0,me,Ie,1,me,-1,Ie,1,Ie,1,jt],o1=[0,Ie,me,-2],l1=[0,me,Ie],c1=[0,me,Ie],h1=[0,Je,-3],u1=[0,Ie,me,-1,jt,Mt,-1,me,-5,Kt,[0,me,-4],-1,Je,[0,Je,-3],Ie],lT=class extends we{constructor(t){super(t,19)}},cT=bp([-19,{},[0,Ie,1,[0,me,-6,jt,Mt,me,-1,jt],1,[0,me,1,me,-5],me,-1,[0,Ie,me,-8],[0,me,-3],[0,me,Ie,me,-2],[0,me,-1,Ie,me,-1,Ie,me,-1,[0,Kt,[0,me,-1],Je,me,-5],[0,Ie,Je,Mt,-2]],jt,[0,me,-3,jt,Mt,me,-1],[0,Ie,me,-1],[0,me,-9],[0,me,-6,Ie,me,1,me,Je,Ie,-1,Je,me,-2,Ie,me,Ie,me,Mt,-1],1,[0,Ie],1,[0,me,-4],1,a1,[0,[1,2,3,4,5,6],Ct,a1,Ct,l1,Ct,c1,Ct,[0,Ie],Ct,u1,Ct,o1],l1,c1,u1,[0,[0,Ie,me,-1,jt,Mt,-1,me,-4,Kt,[0,me,-4],-1,1,h1],[0,Ie,me,-1,jt,Mt,-1,me,-4,h1]],o1,[0,me,[0,Mt,-3,Ie],Ie,-2,[0,Mt,-1],Je],4,[0,me,Ie,me,-1,jt,Ie,me,-1,Ie,Mt,-1]],Ie,Kt,[-37,{},el,me,Kt,[0,me,-1],qa,1,qa,[0,bn,-1,Gg,hw,-1],me,[0,Mt,me,-1],Je,Mt,jt,me,-1,fw,pw,el,qa,Ie,Gg,jt,-1,[0,Ie,-1],me,Je,me,fo,me,-1,Vg,1,Vg,r1,Je,[0,Ie,[0,rn,Mt,-2],[0,rn]],[0,Ie,jt]],el,$_,me,-1,el,Ie,-1,[0,Je,-1,Ie,Je],[0,jt,-1,me],[0,el,Je,jt],jt,1,q_,1,r1]),hT=class{constructor(t){this.i=[],this.u=new aT,this.m=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new lT;return Ef(s=dt(s,2,Ls(1786)),3,i)})(n),n=cT(n),this.u.send({url:"https://odml.pa.googleapis.com/v1/log",Fa:"POST",ea:1e4,body:n,Ia:2,Ea:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.m},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},Nh=class{constructor(){this.X=this.T=this.V=this.R=this.U=this.S=this.P=0}};function Bf(t,e){var n=new Rv;n=Ye(n,0,1,t.A),n=Ye(n,0,2,e),e=dt(e=new oT,6,kh(n=n.h(),!1)),(t=t.l).error||t.i.push(e)}function d1(t,e){var n={P:e.P-t.m.P,S:e.S-t.m.S,U:e.U-t.m.U,R:e.R-t.m.R,V:e.V-t.m.V,T:e.T,X:e.X},i=Ff(Uf(new Of,t.D),1);n=Cv(t,n),Bf(t,i=Cs(i,4,Dh,n)),t.m=e}function Cv(t,e){var n=new nT;return t=lh(t=hf(t=dt(n,1,Ls(t.F)),7,e.R),5,e.T),t=lh(t,6,e.X),e.U>0&&lh(t,4,e.V/e.U),e.P!==0&&(n=hf(n=i1(3),2,e.P),bh(t,8,Nf,n)),e.S!==0&&(e=hf(n=i1(4),2,e.S),bh(t,8,Nf,e)),t}var uT=class{constructor(t,e,n){this.o=performance.now(),this.u=performance.now(),this.i=new Map,this.v=0,this.h=new Nh,this.m=new Nh,this.l=new hT(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new rT,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=dt(t,1,Ls(e)),t=dt(t,2,Rs("")),t=dt(t,3,Rs("")),t=dt(t,4,Rs("1.4.0")),t=dt(t,5,Rs("")),this.A=dt(t,6,Ls((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}pa(){var t=new sT;t=lh(t=dt(t,1,Ls(this.F)),3,performance.now()-this.o),Bf(this,t=Cs(Ff(Uf(new Of,this.D),0),3,Dh,t)),this.u=performance.now()}qa(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.U,this.h.V+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.u+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.R++,this.i.delete(t));e={...this.h,X:performance.now()-this.u},this.h.T=0,this.u=performance.now(),d1(this,e)}}oa(){var t={...this.h,R:this.h.R+this.i.size,T:this.v,X:performance.now()-this.o};d1(this,t);var e=new iT;e=Ye(e,0,2,t=Cv(this,t)),Bf(this,e=Cs(t=Ff(Uf(new Of,this.D),2),5,Dh,e))}close(){var t=this.l;typeof t.close=="function"?t.close():t.flush()}};function Pv(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function cl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function Lv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function pf(t){var e=await fetch(t);if(!e.ok)throw Error(`Failed to fetch Wasm binary: ${t} (${e.status})`);return new Uint8Array(await e.arrayBuffer())}async function dT(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=cl(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){cl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(Lv(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=cl(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function fT(t,e,n){e=e.toLowerCase();var i=Pv();if(!i)return pf(t);var s=await(async function(r,a){try{var o=await r.getFileHandle({algorithm:"SHA-256",value:a})}catch(l){if((r=cl(l))==="NotFoundError")return{status:"miss"};if(r==="TypeError"||r==="SyntaxError")throw l;return r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(l){return(r=cl(l))==="NotFoundError"?{status:"miss"}:(r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"})}})(i,e);return s.status==="unavailable"?pf(t):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(s=await pf(t),await dT(i,t,e,n,s),s)}function Pp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function f1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Lp(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function We(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function Iv(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Lp(e);return!t.m||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function p1(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function es(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function rr(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var Dv=class{constructor(t,e){this.m=!0,this.j=t,this.h=null,this.i=0,this.u=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:Pp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),We(this,i||"input_audio",r=>{We(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.m=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}da(t){es(this,"__graph_config__",e=>{t(e)}),We(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),We(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){We(this,e,i=>{var[s,r]=Iv(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){We(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){We(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){We(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){We(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){We(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){We(this,e,i=>{We(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){We(this,e,i=>{p1(this,Object.keys(t),s=>{p1(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){We(this,n,s=>{We(this,e,r=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){We(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){We(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)We(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){We(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){We(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){We(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){We(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){We(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){We(this,e,n=>{We(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){We(this,n,i=>{We(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){We(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)We(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){es(this,t,e),We(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){rr(this,t,e),We(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){es(this,t,e),We(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){rr(this,t,e),We(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),es(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),We(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}},pT=async(t,e,n,i,s)=>{if(e&&await f1(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await f1(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let f=s,m=typeof f.locateFile=="function"?_=>f.locateFile(_):void 0;(r=await(async function(_){var g=_.scope===!1?void 0:_.scope;if(g!==void 0&&Pv()){if(_.wasmHash){var p=(function(C,A){var T=C?.split(/[?#]/)[0],q=T?.slice(T.lastIndexOf("/")+1),M=q&&/\.m?js$/.test(q)?q.replace(/\.m?js$/,".wasm"):"module.wasm";return A?A(M):C&&T!==void 0?(C=C.slice(T.length),q&&/\.m?js$/.test(q)?`${T.replace(/\.m?js$/,".wasm")}${C}`:`${T.slice(0,T.lastIndexOf("/")+1)}${M}${C}`):M})(_.Ha,_.locateFile);_=await fT(p,_.wasmHash,g);var y,v=await WebAssembly.compile(Lv(_)),w=!1;return(_=new Promise((C,A)=>{y=A})).catch(()=>{}),{instantiateWasm:(C,A)=>{var T=v;return w||!T||(async()=>{try{let q=await WebAssembly.instantiate(T,C);w||A(q,T)}catch(q){w||y?.(q)}finally{v=y=void 0}})(),{}},za:_,cancel(){w=!0,v=y=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,Ha:e?.toString(),locateFile:m}))&&(s={...f,...m?{locateFile:m}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let d=u(l??s);var c=r?await Promise.race([d,r.za]):await d}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function Nv(t){return class extends t{get ia(){return this.j}Aa(){if(typeof this.ia._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ia._mediapipeLoggerGetEncodedApiKey();return this.ia._decodeBase64(e)}}}}function Uv(t){return class extends t{Da(){this.j._registerModelResourcesGraphService()}}}var mT=Nv(Uv(Dv)),gT=class extends mT{};async function _T(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.Aa();s.m=new uT(s.D(),r,a)})(t=await pT(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function fh(t,e,n,i){return _T(t,e,n,i)}function mf(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),kf(t,`/${n}`)}function kf(t,e){var n=Nt(t.baseOptions,Ih,1)||new Ih;typeof e=="string"?(dt(n,2,Rs(e)),dt(n,1)):e instanceof Uint8Array&&(dt(n,1,kh(e,!1)),dt(n,2)),Ye(t.baseOptions,0,1,n)}function m1(t){try{let e=t.J.length;if(e===1)throw Error(t.J[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.J.map(n=>n.message).join(", "))}finally{t.J=[]}}function Ve(t,e){t.I=Math.max(t.I,e)}function Ip(t,e){t.F=new _i,Ai(t.F,2,"PassThroughCalculator"),ln(t.F,"free_memory"),Dt(t.F,"free_memory_unused_out"),gn(e,"free_memory"),Yi(e,t.F)}function Uh(t,e){ln(t.F,e),Dt(t.F,e+"_unused_out")}function Dp(t){t.h.addBoolToStream(!0,"free_memory",t.I)}var Fh=class{constructor(t){this.h=t,this.J=[],this.I=0,this.h.setAutoRenderToScreen(!1)}u(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Nt(this.baseOptions,Ih,1)?.h()||Nt(this.baseOptions,Ih,1)?.m()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Nt(a.baseOptions,Lh,3);if(!c){var h=c=new Lh,u=new Yg;Cs(h,4,Ps,u)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new Z_,Cs(o,2,Ps,h)):(o=c,h=new Yg,Cs(o,4,Ps,h))),l&&(l=c.m(),o=c.h()||l?.h()===!0,l=new J_,o?Ye(l,0,9,o=new xw):Ye(l,0,8,o=new vw),Cs(c,6,Ps,l)),Ye(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{mf(this,new Uint8Array(a),r),this.v(),this.L()});if(s.modelAssetBuffer instanceof Uint8Array)n?mf(this,s.modelAssetBuffer,r):kf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?mf(this,a,r):kf(this,a),this.v(),this.L()})}return this.v(),this.L(),Promise.resolve()}L(){}da(){var t;if(this.h.da(e=>{t=Mw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.J.push(Error(i))}),this.h.Da(),this.h.setGraph(t,e),this.m?.pa(),this.F=void 0,this.I=0,m1(this)}finishProcessing(t){this.h.finishProcessing(),m1(this),this.m&&t!==void 0&&this.m.qa(t)}close(){this.F=void 0,this.m?.oa(),this.m?.close(),this.h.closeGraph()}};function Jn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Fh.prototype.close=Fh.prototype.close;var zf=class{constructor(e,n,i,s){this.h=e,this.i=n,this.u=i,this.m=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.u),this.h.deleteBuffer(this.m)}};function g1(t,e,n){var i=t.h;if(n=Jn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function _1(t,e){var n=t.h,i=Jn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=Jn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=Jn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new zf(n,i,s,r)}function Np(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function Sl(t,e,n,i){return Np(t,e),t.i||(t.u(),t.I()),n?(t.l||(t.l=_1(t,!0)),n=t.l):(t.F||(t.F=_1(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.m(),t=i(),n.h.bindVertexArray(null),t}function lr(t,e,n){return Np(t,e),t=Jn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function ru(t,e,n){Np(t,e),t.D||(t.D=Jn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Up(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Qr=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}u(){var t=this.h;if(this.i=Jn(t.createProgram(),"Failed to create WebGL program"),this.aa=g1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=g1(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.J=t.getAttribLocation(this.i,"aTex")}I(){}m(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.aa),t.deleteShader(this.W)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.l&&this.l.close()}},vT=class extends Qr{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.o=lr(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=lr(this,t,t.NEAREST)}u(){super.u();var t=this.h;this.H=Jn(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.O=Jn(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.L=Jn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.H,1),t.uniform1i(this.O,2)}close(){this.o&&this.h.deleteTexture(this.o),this.v&&this.h.deleteTexture(this.v),super.close()}},xT=class extends Qr{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=lr(this,t),t.activeTexture(t.TEXTURE2),this.o=lr(this,t)}u(){super.u();var t=this.h;this.L=Jn(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.H=Jn(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=Jn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.L,1),t.uniform1i(this.H,2)}close(){this.v&&this.h.deleteTexture(this.v),this.o&&this.h.deleteTexture(this.o),super.close()}};function As(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Hf(t){var e=As(t,1);if(!e){if(e=As(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=io(t);var n=Fp(t);if(ru(n,i,Fv(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Fv(t){var e=As(t,2);if(!e){let n=io(t);e=Bv(t);let i=Hf(t),s=Ov(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),Vf(t)}return e}function io(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.m||(t.m=Jn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.m}function Ov(t){if(t=io(t),!ah)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))ah=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");ah=t.R16F}return ah}function Fp(t){return t.u||(t.u=new Qr),t.u}function Bv(t){var e=io(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=As(t,2);return n||(n=lr(Fp(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.l=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Vf(t){t.m.bindTexture(t.m.TEXTURE_2D,null)}var ah,fn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.l=n,this.canvas=i,this.u=s,this.width=r,this.height=a,this.l&&--v1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!As(this,0)}I(){return!!As(this,1)}D(){return!!As(this,2)}A(){return(e=As(t=this,0))||(e=Hf(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}o(){return Hf(this)}i(){return Fv(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=io(this),s=Fp(this);i.activeTexture(i.TEXTURE1),n=lr(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Ov(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ru(s,i,n),Sl(s,i,!1,()=>{Bv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Vf(this)}),Up(s),Vf(this)}}t.push(n)}return new fn(t,this.v,this.D(),this.canvas,this.u,this.width,this.height)}close(){this.l&&io(this).deleteTexture(As(this,2)),v1=-1}};fn.prototype.close=fn.prototype.close,fn.prototype.clone=fn.prototype.F,fn.prototype.getAsWebGLTexture=fn.prototype.i,fn.prototype.getAsFloat32Array=fn.prototype.o,fn.prototype.getAsUint8Array=fn.prototype.A,fn.prototype.hasWebGLTexture=fn.prototype.D,fn.prototype.hasFloat32Array=fn.prototype.I,fn.prototype.hasUint8Array=fn.prototype.J;var v1=250,yT={color:"white",lineWidth:4,radius:6};function gf(t){return{...yT,fillColor:(t=t||{}).color,...t}}function ws(t,e){return t instanceof Function?t(e):t}function x1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function sl(t){if(!t.m)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.m}function pl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function y1(t,e,n){if(e.D())n(e.i());else{let i=e.I()?e.o():e.A();t.u=t.u??new Qr;let s=pl(t);n((t=new fn([i],e.v,!1,s.canvas,t.u,e.width,e.height)).i()),t.close()}}function M1(t,e,n,i){var s=(function(o){return o.h||(o.h=new vT),o.h})(t),r=pl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Sl(s,r,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.o),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.K&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[_,g]of f){f=_;let p=g,y=m.next();if(y.done)return!1;let[v,w]=y.value;if(f!==v||p[0]!==w[0]||p[1]!==w[1]||p[2]!==w[2]||p[3]!==w[3])return!1}return!!m.next().done})(l.K,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.K=u;let f=Array(1024).fill(0);u.forEach((m,_)=>{if(m.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=m[0],f[4*_+1]=m[1],f[4*_+2]=m[2],f[4*_+3]=m[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function b1(t,e,n,i){var s=pl(t),r=(function(l){return l.i||(l.i=new xT),l.i})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Sl(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.o),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var ni=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.m=t,this.v=e):this.v=t}A(t,e){if(t){var n=sl(this);e=gf(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=ws(e.fillColor,{index:s,from:r}),n.strokeStyle=ws(e.color,{index:s,from:r}),n.lineWidth=ws(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,ws(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}o(t,e,n){if(t&&e){var i=sl(this);n=gf(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=ws(n.color,{index:r,from:e,to:o}),i.lineWidth=ws(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=sl(this);e=gf(e),n.save(),n.beginPath(),n.lineWidth=ws(e.lineWidth,{}),n.strokeStyle=ws(e.color,{}),n.fillStyle=ws(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}l(t,e,n=[0,0,0,255]){this.m?(function(i,s,r,a){var o=pl(i);y1(i,s,l=>{M1(i,l,r,a),(l=sl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):M1(this,t.i(),n,e)}F(t,e,n){this.m?(function(i,s,r,a){var o=pl(i);y1(i,s,l=>{b1(i,l,r,a),(l=sl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):b1(this,t.i(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.u?.close(),this.u=void 0}};function ts(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function kv(t){var e=ts(t,0);if(!e){e=so(t);let n=au(t),i=new Uint8Array(t.width*t.height*4);ru(n,e,ph(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),Up(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function ph(t){var e=ts(t,2);if(!e){let n=so(t);e=mh(t);let i=ts(t,1)||kv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),al(t)}return e}function so(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Jn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function au(t){return t.m||(t.m=new Qr),t.m}function mh(t){var e=so(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=ts(t,2);return n||(n=lr(au(t),e),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function al(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function S1(t){var e=so(t);return Sl(au(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}ni.prototype.close=ni.prototype.close,ni.prototype.drawConfidenceMask=ni.prototype.F,ni.prototype.drawCategoryMask=ni.prototype.l,ni.prototype.drawBoundingBox=ni.prototype.D,ni.prototype.drawConnectors=ni.prototype.o,ni.prototype.drawLandmarks=ni.prototype.A,ni.lerp=function(t,e,n,i,s){return x1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},ni.clamp=x1;var Dn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.u=n,this.canvas=i,this.m=s,this.width=r,this.height=a,(this.v||this.u)&&--E1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!ts(this,0)}l(){return!!ts(this,1)}D(){return!!ts(this,2)}I(){return kv(this)}A(){var t=ts(this,1);return t||(ph(this),mh(this),t=S1(this),al(this),this.h.push(t),this.v=!0),t}o(){return ph(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=so(this),s=au(this);i.activeTexture(i.TEXTURE1),n=lr(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ru(s,i,n),Sl(s,i,!1,()=>{mh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),al(this)}),Up(s),al(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);ph(this),mh(this),n=S1(this),al(this)}t.push(n)}return new Dn(t,this.l(),this.D(),this.canvas,this.m,this.width,this.height)}close(){this.v&&ts(this,1).close(),this.u&&so(this).deleteTexture(ts(this,2)),E1=-1}};Dn.prototype.close=Dn.prototype.close,Dn.prototype.clone=Dn.prototype.F,Dn.prototype.getAsWebGLTexture=Dn.prototype.o,Dn.prototype.getAsImageBitmap=Dn.prototype.A,Dn.prototype.getAsImageData=Dn.prototype.I,Dn.prototype.hasWebGLTexture=Dn.prototype.D,Dn.prototype.hasImageBitmap=Dn.prototype.l,Dn.prototype.hasImageData=Dn.prototype.J;var E1=250;function ji(...t){return t.map(([e,n])=>({start:e,end:n}))}var w1,MT=Uv((w1=Nv(Dv),class extends w1{get ha(){return this.j}wa(t,e,n){We(this,e,i=>{var[s,r]=Iv(this,t,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)})}ka(t,e){es(this,t,e),We(this,t,n=>{this.ha._attachImageListener(n)})}la(t,e){rr(this,t,e),We(this,t,n=>{this.ha._attachImageVectorListener(n)})}})),ls=class extends MT{};async function Ot(t,e,n){return fh(t,n.canvas??(Pp()?void 0:document.createElement("canvas")),e,n)}function zv(t,e,n,i){if(t.m&&i!==void 0){var s=Nt(t.baseOptions,Lh,3);s?.h()||s?.m()?.h()?(++(s=t.m).h.S,s.i.set(i,performance.now())):(++(s=t.m).h.P,s.i.set(i,performance.now()))}if(t.ja){if(s=new ov,n?.regionOfInterest){if(!t.va)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");qe(s,1,(r.left+r.right)/2),qe(s,2,(r.top+r.bottom)/2),qe(s,4,r.right-r.left),qe(s,3,r.bottom-r.top)}else qe(s,1,.5),qe(s,2,.5),qe(s,4,1),qe(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(qe(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Lp(e);n=Zn(s,4)*r/a,qe(s,4,Zn(s,3)*a/r),qe(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ja,i)}t.h.wa(e,t.ua,i??performance.now()),t.finishProcessing(i)}function cs(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");zv(t,e,n,t.I+1)}function hs(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");zv(t,e,n,i)}function Oh(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new fn([s],n,!1,t.h.j.canvas,t.aa,r,e),i?t.F():t}var Ri=class extends Fh{constructor(t,e,n,i){super(t),this.h=t,this.ua=e,this.ja=n,this.va=i,this.aa=new Qr,this.K=!1}u(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.K=!!t.runningMode&&t.runningMode!=="IMAGE",dt(this.baseOptions,2,vh(this.K))),t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.u(t,e,n,i)}close(){this.aa.close(),super.close()}};Ri.prototype.close=Ri.prototype.close;var Si=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect_in",!1),this.l={detections:[]},Ye(t=this.i=new su,0,1,e=new cn),qe(this.i,2,.5),qe(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&qe(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&qe(this.i,3,t.minSuppressionThreshold??.3),this.u(t)}o(t,e){return this.l={detections:[]},cs(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},hs(this,t,n,e),this.l}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect_in"),Vt(t,"detections");var e=new qi;Us(e,Ow,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect_in"),Dt(n,"DETECTIONS:detections"),n.C(e),Yi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=av(r),this.l.detections.push(Av(i));Ve(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Si.prototype.detectForVideo=Si.prototype.A,Si.prototype.detect=Si.prototype.o,Si.prototype.setOptions=Si.prototype.C,Si.createFromModelPath=async function(t,e){return Ot(Si,t,{baseOptions:{modelAssetPath:e}})},Si.createFromModelBuffer=function(t,e){return Ot(Si,t,{baseOptions:{modelAssetBuffer:e}})},Si.createFromOptions=function(t,e){return Ot(Si,t,e)};var Op=ji([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Bp=ji([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),kp=ji([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Hv=ji([474,475],[475,476],[476,477],[477,474]),zp=ji([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Hp=ji([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Vv=ji([469,470],[470,471],[471,472],[472,469]),Vp=ji([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Gv=[...Op,...Bp,...kp,...zp,...Hp,...Vp],Wv=ji([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function T1(t){t.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Lt=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!1),this.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ye(t=this.i=new uv,0,1,e=new cn),this.A=new hv,Ye(this.i,0,3,this.A),this.o=new su,Ye(this.i,0,2,this.o),rs(this.o,4,1),qe(this.o,2,.5),qe(this.A,2,.5),qe(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return"numFaces"in t&&rs(this.o,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&qe(this.o,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&qe(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.u(t)}G(t,e){return T1(this),cs(this,t,e),this.l}H(t,e,n){return T1(this),hs(this,t,n,e),this.l}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect"),Vt(t,"face_landmarks");var e=new qi;Us(e,kw,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Yi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Ml(r),this.l.faceLandmarks.push(bl(i));Ve(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ve(this,i)}),this.outputFaceBlendshapes&&(Vt(t,"blendshapes"),Dt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=iu(r),this.l.faceBlendshapes.push(Cp(i.h()??[]));Ve(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ve(this,i)})),this.outputFacialTransformationMatrixes&&(Vt(t,"face_geometry"),Dt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Nt(i=Bw(r),Aw,2))&&this.l.facialTransformationMatrixes.push({rows:Ti(i,1)??0??0,columns:Ti(i,2)??0??0,data:Fr(i,3,gi).slice()??[]});Ve(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ve(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Lt.prototype.detectForVideo=Lt.prototype.H,Lt.prototype.detect=Lt.prototype.G,Lt.prototype.setOptions=Lt.prototype.C,Lt.createFromModelPath=function(t,e){return Ot(Lt,t,{baseOptions:{modelAssetPath:e}})},Lt.createFromModelBuffer=function(t,e){return Ot(Lt,t,{baseOptions:{modelAssetBuffer:e}})},Lt.createFromOptions=function(t,e){return Ot(Lt,t,e)},Lt.FACE_LANDMARKS_LIPS=Op,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Lt.FACE_LANDMARKS_LIPS),Lt.FACE_LANDMARKS_LEFT_EYE=Bp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Lt.FACE_LANDMARKS_LEFT_EYE),Lt.FACE_LANDMARKS_LEFT_EYEBROW=kp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Lt.FACE_LANDMARKS_LEFT_EYEBROW),Lt.FACE_LANDMARKS_LEFT_IRIS=Hv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Lt.FACE_LANDMARKS_LEFT_IRIS),Lt.FACE_LANDMARKS_RIGHT_EYE=zp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Lt.FACE_LANDMARKS_RIGHT_EYE),Lt.FACE_LANDMARKS_RIGHT_EYEBROW=Hp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Lt.FACE_LANDMARKS_RIGHT_EYEBROW),Lt.FACE_LANDMARKS_RIGHT_IRIS=Vv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Lt.FACE_LANDMARKS_RIGHT_IRIS),Lt.FACE_LANDMARKS_FACE_OVAL=Vp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Lt.FACE_LANDMARKS_FACE_OVAL),Lt.FACE_LANDMARKS_CONTOURS=Gv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Lt.FACE_LANDMARKS_CONTOURS),Lt.FACE_LANDMARKS_TESSELATION=Wv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Lt.FACE_LANDMARKS_TESSELATION);var Gp=ji([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function A1(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function R1(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function C1(t,e=!0){var n=[];for(let s of t){var i=iu(s);t=[];for(let r of i.h())i=e&&Ti(r,1)!=null?Ti(r,1)??0:-1,t.push({score:Zn(r,2)??0,index:i,categoryName:Un(en(r,3))??""??"",displayName:Un(en(r,4))??""??""});n.push(t)}return n}var ii=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ye(t=this.l=new pv,0,1,e=new cn),this.o=new Tp,Ye(this.l,0,2,this.o),this.G=new wp,Ye(this.o,0,3,this.G),this.A=new fv,Ye(this.o,0,2,this.A),this.i=new zw,Ye(this.l,0,3,this.i),qe(this.A,2,.5),qe(this.o,4,.5),qe(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Nt(this.l,cn,1)}set baseOptions(t){Ye(this.l,0,1,t)}C(t){if(rs(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&qe(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.o,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&qe(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Xa,n=e,i=Df(t.cannedGesturesClassifierOptions,Nt(this.i,Xa,3)?.m());Ye(n,0,2,i),Ye(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Nt(this.i,Xa,3)?.h();return t.customGesturesClassifierOptions?(Ye(n=e=new Xa,0,2,i=Df(t.customGesturesClassifierOptions,Nt(this.i,Xa,4)?.m())),Ye(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Nt(this.i,Xa,4)?.h(),this.u(t)}H(t,e){return A1(this),cs(this,t,e),R1(this)}O(t,e,n){return A1(this),hs(this,t,n,e),R1(this)}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect"),Vt(t,"hand_gestures"),Vt(t,"hand_landmarks"),Vt(t,"world_hand_landmarks"),Vt(t,"handedness");var e=new qi;Us(e,Hw,this.l);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"HAND_GESTURES:hand_gestures"),Dt(n,"LANDMARKS:hand_landmarks"),Dt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Dt(n,"HANDEDNESS:handedness"),n.C(e),Yi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Ml(r),this.landmarks.push(bl(i));Ve(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ve(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ya(r),this.worldLandmarks.push(ja(i));Ve(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ve(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...C1(i,!1)),Ve(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ve(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...C1(i)),Ve(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function P1(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}ii.prototype.recognizeForVideo=ii.prototype.O,ii.prototype.recognize=ii.prototype.H,ii.prototype.setOptions=ii.prototype.C,ii.createFromModelPath=function(t,e){return Ot(ii,t,{baseOptions:{modelAssetPath:e}})},ii.createFromModelBuffer=function(t,e){return Ot(ii,t,{baseOptions:{modelAssetBuffer:e}})},ii.createFromOptions=function(t,e){return Ot(ii,t,e)},ii.HAND_CONNECTIONS=Gp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",ii.HAND_CONNECTIONS);var Nn=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ye(t=this.i=new Tp,0,1,e=new cn),this.o=new wp,Ye(this.i,0,3,this.o),this.l=new fv,Ye(this.i,0,2,this.l),rs(this.l,3,1),qe(this.l,2,.5),qe(this.o,2,.5),qe(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return"numHands"in t&&rs(this.l,3,t.numHands??1),"minHandDetectionConfidence"in t&&qe(this.l,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&qe(this.o,2,t.minHandPresenceConfidence??.5),this.u(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],cs(this,t,e),P1(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],hs(this,t,n,e),P1(this)}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect"),Vt(t,"hand_landmarks"),Vt(t,"world_hand_landmarks"),Vt(t,"handedness");var e=new qi;Us(e,Vw,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"LANDMARKS:hand_landmarks"),Dt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Dt(n,"HANDEDNESS:handedness"),n.C(e),Yi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Ml(r),this.landmarks.push(bl(i));Ve(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ve(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ya(r),this.worldLandmarks.push(ja(i));Ve(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ve(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=iu(l);let c=[];for(let h of i.h())c.push({score:Zn(h,2)??0,index:Ti(h,1)??0??-1,categoryName:Un(en(h,3))??""??"",displayName:Un(en(h,4))??""??""});o.push(c)}a.call(r,...o),Ve(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.A,Nn.prototype.setOptions=Nn.prototype.C,Nn.createFromModelPath=function(t,e){return Ot(Nn,t,{baseOptions:{modelAssetPath:e}})},Nn.createFromModelBuffer=function(t,e){return Ot(Nn,t,{baseOptions:{modelAssetBuffer:e}})},Nn.createFromOptions=function(t,e){return Ot(Nn,t,e)},Nn.HAND_CONNECTIONS=Gp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Nn.HAND_CONNECTIONS);var Xv=ji([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function L1(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function I1(t){try{if(!t.G)return t.i;t.G(t.i)}finally{Dp(t)}}function oh(t,e){t=Ml(t),e.push(bl(t))}var At=class extends Ri{constructor(t,e){super(new ls(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ye(t=this.l=new xv,0,1,e=new cn),this.O=new wp,Ye(this.l,0,2,this.O),this.ta=new Gw,Ye(this.l,0,3,this.ta),this.o=new su,Ye(this.l,0,4,this.o),this.H=new hv,Ye(this.l,0,5,this.H),this.A=new _v,Ye(this.l,0,6,this.A),this.W=new vv,Ye(this.l,0,7,this.W),qe(this.o,2,.5),qe(this.o,3,.3),qe(this.H,2,.5),qe(this.A,2,.5),qe(this.A,3,.3),qe(this.W,2,.5),qe(this.O,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Nt(this.l,cn,1)}set baseOptions(t){Ye(this.l,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&qe(this.o,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&qe(this.o,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&qe(this.H,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&qe(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&qe(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&qe(this.W,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&qe(this.O,2,t.minHandLandmarksConfidence??.5),this.u(t)}ra(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,L1(this),cs(this,t,i),I1(this)}sa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,L1(this),hs(this,t,s,e),I1(this)}v(){var t=new Pi;gn(t,"input_frames_image"),Vt(t,"pose_landmarks"),Vt(t,"pose_world_landmarks"),Vt(t,"face_landmarks"),Vt(t,"left_hand_landmarks"),Vt(t,"left_hand_world_landmarks"),Vt(t,"right_hand_landmarks"),Vt(t,"right_hand_world_landmarks");var e=new qi,n=new Wg;Ai(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))dt(s,2,Wh(r,0,dl));else{if(!(typeof r=="string"||r instanceof ns||Xf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");$a(s,2,kh(r,!1),Gr())}})(n,this.l.h());var i=new _i;Ai(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),bh(i,8,Wg,n),ln(i,"IMAGE:input_frames_image"),Dt(i,"POSE_LANDMARKS:pose_landmarks"),Dt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Dt(i,"FACE_LANDMARKS:face_landmarks"),Dt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Dt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Dt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Dt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Yi(t,i),Ip(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{oh(s,this.i.poseLandmarks),Ve(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ve(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=Ya(s),a.push(ja(s)),Ve(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ve(this,s)}),this.outputPoseSegmentationMasks&&(Dt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Uh(this,"pose_segmentation_mask"),this.h.ka("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[Oh(this,s,!0,!this.G)],Ve(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ve(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{oh(s,this.i.faceLandmarks),Ve(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ve(this,s)}),this.outputFaceBlendshapes&&(Vt(t,"extra_blendshapes"),Dt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=iu(s),a.push(Cp(s.h()??[]))),Ve(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ve(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{oh(s,this.i.leftHandLandmarks),Ve(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ve(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=Ya(s),a.push(ja(s)),Ve(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ve(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{oh(s,this.i.rightHandLandmarks),Ve(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ve(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=Ya(s),a.push(ja(s)),Ve(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ve(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};At.prototype.detectForVideo=At.prototype.sa,At.prototype.detect=At.prototype.ra,At.prototype.setOptions=At.prototype.C,At.createFromModelPath=function(t,e){return Ot(At,t,{baseOptions:{modelAssetPath:e}})},At.createFromModelBuffer=function(t,e){return Ot(At,t,{baseOptions:{modelAssetBuffer:e}})},At.createFromOptions=function(t,e){return Ot(At,t,e)},At.HAND_CONNECTIONS=Gp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",At.HAND_CONNECTIONS),At.POSE_CONNECTIONS=Xv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",At.POSE_CONNECTIONS),At.FACE_LANDMARKS_LIPS=Op,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",At.FACE_LANDMARKS_LIPS),At.FACE_LANDMARKS_LEFT_EYE=Bp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",At.FACE_LANDMARKS_LEFT_EYE),At.FACE_LANDMARKS_LEFT_EYEBROW=kp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",At.FACE_LANDMARKS_LEFT_EYEBROW),At.FACE_LANDMARKS_LEFT_IRIS=Hv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",At.FACE_LANDMARKS_LEFT_IRIS),At.FACE_LANDMARKS_RIGHT_EYE=zp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",At.FACE_LANDMARKS_RIGHT_EYE),At.FACE_LANDMARKS_RIGHT_EYEBROW=Hp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",At.FACE_LANDMARKS_RIGHT_EYEBROW),At.FACE_LANDMARKS_RIGHT_IRIS=Vv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",At.FACE_LANDMARKS_RIGHT_IRIS),At.FACE_LANDMARKS_FACE_OVAL=Vp,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",At.FACE_LANDMARKS_FACE_OVAL),At.FACE_LANDMARKS_CONTOURS=Gv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",At.FACE_LANDMARKS_CONTOURS),At.FACE_LANDMARKS_TESSELATION=Wv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",At.FACE_LANDMARKS_TESSELATION);var Ei=class extends Ri{constructor(t,e){super(new ls(t,e),"input_image","norm_rect",!0),this.l={classifications:[]},Ye(t=this.i=new yv,0,1,e=new cn)}D(){return"ImageClassifier"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return Ye(this.i,0,2,Df(t,Nt(this.i,Sp,2))),this.u(t)}o(t,e){return this.l={classifications:[]},cs(this,t,e),this.l}A(t,e,n){return this.l={classifications:[]},hs(this,t,n,e),this.l}v(){var t=new Pi;gn(t,"input_image"),gn(t,"norm_rect"),Vt(t,"classifications");var e=new qi;Us(e,Ww,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ln(n,"IMAGE:input_image"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"CLASSIFICATIONS:classifications"),n.C(e),Yi(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.l=tT(Pw(i)),Ve(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ei.prototype.classifyForVideo=Ei.prototype.A,Ei.prototype.classify=Ei.prototype.o,Ei.prototype.setOptions=Ei.prototype.C,Ei.createFromModelPath=function(t,e){return Ot(Ei,t,{baseOptions:{modelAssetPath:e}})},Ei.createFromModelBuffer=function(t,e){return Ot(Ei,t,{baseOptions:{modelAssetBuffer:e}})},Ei.createFromOptions=function(t,e){return Ot(Ei,t,e)};var mi=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!0),this.i=new Mv,this.embeddings={embeddings:[]},Ye(t=this.i,0,1,e=new cn)}D(){return"ImageEmbedder"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){var e=this.i,n=Nt(this.i,Jg,2);return n=n?o_(n):new Jg,t.l2Normalize!==void 0?dt(n,1,vh(t.l2Normalize)):"l2Normalize"in t&&dt(n,1),t.quantize!==void 0?dt(n,2,vh(t.quantize)):"quantize"in t&&dt(n,2),Ye(e,0,2,n),this.u(t)}l(t,e){return cs(this,t,e),this.embeddings}o(t,e,n){return hs(this,t,n,e),this.embeddings}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect"),Vt(t,"embeddings_out");var e=new qi;Us(e,Xw,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"EMBEDDINGS:embeddings_out"),n.C(e),Yi(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=Nw(i),this.embeddings=(function(r){return{embeddings:Kr(r,Dw,1).map(a=>{var o={headIndex:Ti(a,3)??0??-1,headName:Un(en(a,4))??""??""};if(h_(a,1,dh))a=Fr(a=wf(a,Lw,1,dh),1,gi),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=wf(a,Iw,2,dh)?.h()?.i()??l}return o}),timestampMs:Tv(en(r,2,void 0,yh)??l_)}})(i),Ve(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};mi.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=n1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=n1(t1(t.quantizedEmbedding),t1(e.quantizedEmbedding))}return t},mi.prototype.embedForVideo=mi.prototype.o,mi.prototype.embed=mi.prototype.l,mi.prototype.setOptions=mi.prototype.C,mi.createFromModelPath=function(t,e){return Ot(mi,t,{baseOptions:{modelAssetPath:e}})},mi.createFromModelBuffer=function(t,e){return Ot(mi,t,{baseOptions:{modelAssetBuffer:e}})},mi.createFromOptions=function(t,e){return Ot(mi,t,e)};var Gf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function bT(t){var e=(function(n){return Kr(n,_i,1)})(t.da()).filter(n=>(Un(en(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.o=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Nt(e[0],qi,7)?.v()?.h()??new Map).forEach((n,i)=>{t.o[Number(i)]=Un(en(n,1))??""})}function D1(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function N1(t){try{let e=new Gf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.l)return e;t.l(e)}finally{Dp(t)}}Gf.prototype.close=Gf.prototype.close;var si=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!1),this.o=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Sv,this.H=new $w,Ye(this.i,0,3,this.H),Ye(t=this.i,0,1,e=new cn)}D(){return"ImageSegmenter"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?dt(this.i,2,Rs(t.displayNamesLocale)):"displayNamesLocale"in t&&dt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.u(t)}L(){bT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.l=typeof e=="function"?e:n,D1(this),cs(this,t,i),N1(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.l=typeof n=="function"?n:i,D1(this),hs(this,t,s,e),N1(this)}A(){return this.o}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect");var e=new qi;Us(e,Yw,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),n.C(e),Yi(t,n),Ip(this,t),this.outputConfidenceMasks&&(Vt(t,"confidence_masks"),Dt(n,"CONFIDENCE_MASKS:confidence_masks"),Uh(this,"confidence_masks"),this.h.la("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Oh(this,r,!0,!this.l)),Ve(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ve(this,i)})),this.outputCategoryMask&&(Vt(t,"category_mask"),Dt(n,"CATEGORY_MASK:category_mask"),Uh(this,"category_mask"),this.h.ka("category_mask",(i,s)=>{this.categoryMask=Oh(this,i,!1,!this.l),Ve(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ve(this,i)})),Vt(t,"quality_scores"),Dt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Ve(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};si.prototype.getLabels=si.prototype.A,si.prototype.segmentForVideo=si.prototype.G,si.prototype.segment=si.prototype.segment,si.prototype.setOptions=si.prototype.C,si.createFromModelPath=function(t,e){return Ot(si,t,{baseOptions:{modelAssetPath:e}})},si.createFromModelBuffer=function(t,e){return Ot(si,t,{baseOptions:{modelAssetBuffer:e}})},si.createFromOptions=function(t,e){return Ot(si,t,e)};var ST={0:0,1:1,2:2,3:3};function _f(){return Pp()?void 0:document.createElement("canvas")}var ri=class extends Fh{constructor(t,e){super(new gT(t,e)),this.o=new Qr,this.delegate="CPU",this.i=0,this.baseOptions=new cn,this.A=this.l=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.u(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.l!==0&&(this.j._free(this.l),this.l=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Lp(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ca:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ca:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.l=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:u,brushMode:d,point:f})=>{d=ST[d]??0,f=f.map(({x:_,y:g})=>{var p=new jw;return $a(p,1,_==null?_:Mf(_),0),$a(p,2,g==null?g:Mf(g),0),p});var m=new Zw;return $a(m,3,vh(u),!1),$a(m,1,Ls(d),0),Ef(m,2,f),m});var h=new Kw;return Ef(h,1,c),Jw(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.m)if(this.delegate==="GPU"){var o=this.m;++o.h.S,o.i.set(a,performance.now())}else{var l=this.m;++l.h.P,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.m?.qa(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],u=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),d=new Float32Array(u);if(o=c*h,(d instanceof Uint8Array||d instanceof Float32Array)&&d.length!==o)throw Error("Unsupported channel count: "+d.length/o);return new fn([d],!0,!1,this.h.j.canvas??void 0,this.o,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}v(){this.i!==0&&(this.m?.oa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0);var t=new Lh;if(this.delegate==="GPU"){var e=new Z_;Cs(t,2,Ps,e)}else rs(e=new yw,1,4),Cs(t,1,Ps,e);if(Ye(this.baseOptions,0,3,t),t=Fw(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.m?.pa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0),this.o.close(),super.close()}};ri.prototype.close=ri.prototype.close,ri.prototype.segment=ri.prototype.segment,ri.prototype.setImage=ri.prototype.G,ri.prototype.setOptions=ri.prototype.C,ri.createFromModelPath=function(t,e){return fh(ri,_f(),t,{baseOptions:{modelAssetPath:e}})},ri.createFromModelBuffer=function(t,e){return fh(ri,_f(),t,{baseOptions:{modelAssetBuffer:e}})},ri.createFromOptions=function(t,e){var n=e.canvas??_f();return fh(ri,n,t,e)};var wi=class extends Ri{constructor(t,e){super(new ls(t,e),"input_frame_gpu","norm_rect",!1),this.l={detections:[]},Ye(t=this.i=new Ev,0,1,e=new cn)}D(){return"ObjectDetector"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?dt(this.i,2,Rs(t.displayNamesLocale)):"displayNamesLocale"in t&&dt(this.i,2),t.maxResults!==void 0?rs(this.i,3,t.maxResults):"maxResults"in t&&dt(this.i,3),t.scoreThreshold!==void 0?qe(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&dt(this.i,4),t.categoryAllowlist!==void 0?Sh(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&dt(this.i,5),t.categoryDenylist!==void 0?Sh(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&dt(this.i,6),this.u(t)}o(t,e){return this.l={detections:[]},cs(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},hs(this,t,n,e),this.l}v(){var t=new Pi;gn(t,"input_frame_gpu"),gn(t,"norm_rect"),Vt(t,"detections");var e=new qi;Us(e,Qw,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ln(n,"IMAGE:input_frame_gpu"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"DETECTIONS:detections"),n.C(e),Yi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=av(r),this.l.detections.push(Av(i));Ve(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ve(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};wi.prototype.detectForVideo=wi.prototype.A,wi.prototype.detect=wi.prototype.o,wi.prototype.setOptions=wi.prototype.C,wi.createFromModelPath=async function(t,e){return Ot(wi,t,{baseOptions:{modelAssetPath:e}})},wi.createFromModelBuffer=function(t,e){return Ot(wi,t,{baseOptions:{modelAssetBuffer:e}})},wi.createFromOptions=function(t,e){return Ot(wi,t,e)};var Wf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function U1(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function F1(t){try{let e=new Wf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.o)return e;t.o(e)}finally{Dp(t)}}Wf.prototype.close=Wf.prototype.close;var ai=class extends Ri{constructor(t,e){super(new ls(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ye(t=this.i=new wv,0,1,e=new cn),this.A=new vv,Ye(this.i,0,3,this.A),this.l=new _v,Ye(this.i,0,2,this.l),rs(this.l,4,1),qe(this.l,2,.5),qe(this.A,2,.5),qe(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Nt(this.i,cn,1)}set baseOptions(t){Ye(this.i,0,1,t)}C(t){return"numPoses"in t&&rs(this.l,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&qe(this.l,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&qe(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&qe(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.u(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.o=typeof e=="function"?e:n,U1(this),cs(this,t,i),F1(this)}H(t,e,n,i){var s=typeof n!="function"?n:{};return this.o=typeof n=="function"?n:i,U1(this),hs(this,t,s,e),F1(this)}v(){var t=new Pi;gn(t,"image_in"),gn(t,"norm_rect"),Vt(t,"normalized_landmarks"),Vt(t,"world_landmarks"),Vt(t,"segmentation_masks");var e=new qi;Us(e,eT,this.i);var n=new _i;Ai(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ln(n,"IMAGE:image_in"),ln(n,"NORM_RECT:norm_rect"),Dt(n,"NORM_LANDMARKS:normalized_landmarks"),Dt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Yi(t,n),Ip(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Ml(r),this.landmarks.push(bl(i));Ve(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ve(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ya(r),this.worldLandmarks.push(ja(i));Ve(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ve(this,i)}),this.outputSegmentationMasks&&(Dt(n,"SEGMENTATION_MASK:segmentation_masks"),Uh(this,"segmentation_masks"),this.h.la("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Oh(this,r,!0,!this.o)),Ve(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ve(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ai.prototype.detectForVideo=ai.prototype.H,ai.prototype.detect=ai.prototype.G,ai.prototype.setOptions=ai.prototype.C,ai.createFromModelPath=function(t,e){return Ot(ai,t,{baseOptions:{modelAssetPath:e}})},ai.createFromModelBuffer=function(t,e){return Ot(ai,t,{baseOptions:{modelAssetBuffer:e}})},ai.createFromOptions=function(t,e){return Ot(ai,t,e)},ai.POSE_CONNECTIONS=Xv,Zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",ai.POSE_CONNECTIONS);var ET="ptmaker-vision-models@1.1.0/hand_landmarker.task",wT="@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm",Yv=["https://jsd.onmicrosoft.cn/npm/","https://gcore.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/"],TT=[...Yv.map(t=>t+ET),new URL("../vendor/hand_landmarker.task",import.meta.url).href],AT=[...Yv.map(t=>t+wT),new URL("../vendor/mediapipe/wasm/vision_wasm_internal.wasm",import.meta.url).href],RT=new URL("../vendor/mediapipe/wasm/vision_wasm_internal.js",import.meta.url).href,lu={model:7819105,wasm:14754812},$v={model:"fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1",wasm:"f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3"},ou=lu.model+lu.wasm;async function CT(t,e){if(!e)return;let n=globalThis.crypto&&globalThis.crypto.subtle;if(!n)return;let i=new Uint8Array(await n.digest("SHA-256",t)),s="";for(let r=0;r<i.length;r++)s+=i[r].toString(16).padStart(2,"0");if(s!==e)throw new Error("sha256-mismatch")}async function qv(t,e,n,i){let s;for(let r of t){let a=new AbortController,o=0,l=(c,h)=>{clearTimeout(o),o=setTimeout(()=>{try{a.abort(new Error(h))}catch{}},c)};try{l(6e3,"connect-timeout"),i(0,r);let c=await fetch(r,{signal:a.signal,priority:"high"});if(!c.ok)throw new Error("HTTP "+c.status);let h=0,u=[];if(c.body&&c.body.getReader){let m=c.body.getReader();for(;;){l(9e3,"transfer-timeout");let{done:_,value:g}=await m.read();if(_)break;g&&g.length&&(u.push(g),h+=g.length,i(h,r))}}else{let m=await c.arrayBuffer();u.push(new Uint8Array(m)),h=m.byteLength,i(h,r)}if(clearTimeout(o),e&&h!==e)throw new Error("bad-size "+h+"/"+e);let d=new Uint8Array(h),f=0;for(let m of u)d.set(m,f),f+=m.length;return await CT(d,n),{data:d,url:r}}catch(c){clearTimeout(o),s=c,console.warn("[gesture] asset source failed, trying fallback:",r,c&&c.message)}}throw s||new Error("no gesture asset source available")}var cu={OPEN_PALM:"Open palm",FIST:"Fist",BACK:"Back of hand",V:"V SIGN DETECTED",PINCH:"Pinch",SWIPE:"Swipe",NONE:"No gesture",NO_HAND:"No hand"},PT=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],po=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,(t.z||0)-(e.z||0));function Wp(t,e,n={}){let i=t[0],s=Math.max(.02,po(t[0],t[9])),a=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(([y,v,w,C])=>{let A=po(t[C],i)>po(t[v],i)*1.08,T=po(t[C],i)>po(t[w],i)*1.035;return A&&T}),o=a.filter(Boolean).length,l=t[5].x-t[0].x,c=t[5].y-t[0].y,h=t[17].x-t[0].x,u=t[17].y-t[0].y,d=l*u-c*h,f=e==="Left"?"Right":"Left",m=f==="Right"?d>0:d<0,_=po(t[4],t[8]),g=_<s*.42,p="NONE";return o===0?p="FIST":g&&o>=1?p="PINCH":a[0]&&a[1]&&!a[2]&&!a[3]?p=Math.abs(t[8].x-t[12].x)+Math.abs(t[8].y-t[12].y)>s*.16||o===2?"V":"NONE":o>=3||o===2&&!a[0]&&a[1]?p=m?"OPEN_PALM":"BACK":(o<=1,p="NONE"),{gesture:p,ext:a,extCount:o,pinch:g,palmFacing:m,anatomical:f,pinchDist:_,handScale:s}}var hu=class{constructor({video:e,overlay:n,onLabel:i,onGesture:s,onStatus:r,onHand:a,onError:o,onPreload:l}={}){this.video=e,this.overlay=n,this.ctx=n?n.getContext("2d"):null,this.onLabel=i||(()=>{}),this.onGesture=s||(()=>{}),this.onStatus=r||(()=>{}),this.onHand=a||(()=>{}),this.onError=o||(()=>{}),this.onPreload=l||(()=>{}),this.stream=null,this.detector=null,this._detectorPromise=null,this.preloadState="idle",this.running=!1,this.loading=!1,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.stable="NO_HAND",this.displayed="NO_HAND",this.candidate="NONE",this.candidateFrames=0,this.lastSeen=0,this.handPresent=!1,this.track=[],this.lastSwipeAt=0,this.swipeLabelUntil=0,this.swipeDir=1,this.stats={frames:0,detections:0,gestures:0},this.lastResult=null,this._errCount=0,this._loop=this._loop.bind(this)}setLabel(e,n={}){this.displayed===e&&!n.force||(this.displayed=e,this.onLabel(e,n))}async _ensureDetector(){if(this.detector)return this.detector;if(this._detectorPromise)return this._detectorPromise;this._detectorPromise=(async()=>{let e={model:0,wasm:0},n=-1,i=c=>(h,u)=>{e[c]=h;let d=Math.floor(Math.min(1,(e.model+e.wasm)/ou)*100),f=Math.max(n,d);f!==n&&(n=f,this._assetInfo={phase:"assets",percent:f,loaded:e.model+e.wasm,total:ou,source:u},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo))},[s,r]=await Promise.all([qv(TT,lu.model,$v.model,i("model")),qv(AT,lu.wasm,$v.wasm,i("wasm"))]);this.assetSource={model:s.url,wasm:r.url},this._assetInfo={phase:"compile",percent:100,loaded:ou,total:ou},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo);let a=URL.createObjectURL(new Blob([r.data],{type:"application/wasm"})),o={wasmLoaderPath:RT,wasmBinaryPath:a},l=c=>({baseOptions:{modelAssetBuffer:s.data.slice(),delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{try{this.detector=await Nn.createFromOptions(o,l("GPU")),this.delegateUsed="GPU"}catch{this.detector=await Nn.createFromOptions(o,l("CPU")),this.delegateUsed="CPU"}}finally{try{URL.revokeObjectURL(a)}catch{}}return this.detector})();try{return await this._detectorPromise}catch(e){throw this._detectorPromise=null,e}}preload(){return this.detector?(this.preloadState!=="ready"&&(this.preloadState="ready",this.onPreload("ready")),Promise.resolve(this.detector)):this.preloadState==="loading"?this._detectorPromise||Promise.resolve(null):(this.preloadState="loading",this.onPreload("loading"),this._ensureDetector().then(()=>(this.preloadState="ready",this.onPreload("ready"),this.detector)).catch(e=>(this.preloadState="idle",this.onPreload("idle"),console.warn("[gesture] background model warm-up failed (will retry on click)",e),null)))}async start(){if(!(this.running||this.loading)){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){let e=new Error("insecure-context");this.onError(e);return}this.loading=!0,this.onStatus("loading","\u8BF7\u6C42\u6444\u50CF\u5934\u2026"),this.setLabel("NO_HAND",{force:!0});try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play().catch(()=>{}),this.detector)this.onStatus("loading","\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026");else{this.onStatus("loading",this.preloadState==="loading"?"\u672C\u673A\u624B\u52BF\u6A21\u578B\u5373\u5C06\u5C31\u7EEA\uFF0C\u9A6C\u4E0A\u5F00\u542F\u2026":"\u6B63\u5728\u52A0\u8F7D\u672C\u673A\u624B\u52BF\u6A21\u578B\u2026"),this.preloadState!=="loading"&&(this.preloadState="loading",this.onPreload("loading"));try{await this._ensureDetector()}finally{this.detector?(this.preloadState="ready",this.onPreload("ready")):this.preloadState==="loading"&&(this.preloadState="idle",this.onPreload("idle"))}}this.running=!0,this.loading=!1,this.lastSeen=0,this.stable="NO_HAND",this.track=[],this.onStatus("live",""),this.raf=requestAnimationFrame(this._loop)}catch(e){this.loading=!1,this.running=!1,this._releaseStream(),this.onStatus("error",""),this.onError(e)}}}stop(){this.running=!1,this.loading=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this._releaseStream(),this.handPresent=!1,this.stable="NO_HAND",this.track=[],this._clearOverlay(),this.setLabel("NO_HAND",{force:!0}),this.onHand(!1),this.onStatus("off","")}_releaseStream(){this.stream&&(this.stream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this.stream=null);try{this.video.pause()}catch{}this.video.srcObject&&(this.video.srcObject=null)}dispose(){if(this.stop(),this.detector){try{this.detector.close()}catch{}this.detector=null}}_loop(e){if(this.running&&(this.raf=requestAnimationFrame(this._loop),!(!this.video||!this.video.videoWidth)&&(this.video.currentTime===this.lastVideoTime&&e-this.lastDetect<120,!(e-this.lastDetect<30)))){this.lastDetect=e,this.stats.frames++;try{let n=this.detector.detectForVideo(this.video,e);this.lastResult=n,this.stats.detections++,this._handle(n,e)}catch(n){this._errCount++,this._errCount<3&&console.warn("[gesture] detect error",n)}}}_handle(e,n){let i=e&&e.landmarks&&e.landmarks[0];if(!i){this.handPresent&&(this.handPresent=!1,this.onHand(!1)),n-this.lastSeen>260&&(this.track=[],this.candidate="NONE",this.candidateFrames=0,this.stable!=="NO_HAND"&&(this.stable="NO_HAND",this.onLabel),n>this.swipeLabelUntil&&this.setLabel("NO_HAND")),this._clearOverlay();return}this.handPresent||(this.handPresent=!0,this.onHand(!0),this.lastSwipeAt=0,this.track=[]),this.lastSeen=n;let s=e.handedness&&e.handedness[0]&&e.handedness[0][0]&&e.handedness[0][0].categoryName||"Right",r=Wp(i,s),a=i[9];for(this.track.push({t:n,x:a.x,y:a.y});this.track.length&&n-this.track[0].t>420;)this.track.shift();let o=!1;if(this.track.length>3&&n-this.lastSwipeAt>850){let c=this.track[0],h=this.track[this.track.length-1],u=h.x-c.x,d=h.y-c.y,f=(h.t-c.t)/1e3;Math.abs(u)>.18&&Math.abs(u)>Math.abs(d)*1.35&&f<.44&&(this.lastSwipeAt=n,this.swipeLabelUntil=n+700,this.swipeDir=u>0?1:-1,this.track=[],o=!0,this.onGesture("SWIPE",{dir:this.swipeDir}))}let l=r.gesture==="V"||r.gesture==="PINCH"?2:3;if(r.gesture===this.candidate?this.candidateFrames++:(this.candidate=r.gesture,this.candidateFrames=1),this.candidateFrames>=l){let c=this.candidate;if(c!==this.stable){let h=this.stable;this.stable=c,c!=="NONE"&&(this.stats.gestures++,this.onGesture(c,{prev:h,anatomical:r.anatomical,palmFacing:r.palmFacing}))}}if(n<this.swipeLabelUntil)this.displayed!=="SWIPE"?this.setLabel("SWIPE",{dir:this.swipeDir,force:!0}):this.onLabel("SWIPE",{dir:this.swipeDir,silent:!0});else{let c=this.stable;(c==="NONE"||c==="NO_HAND")&&(c=this.handPresent?"NONE":"NO_HAND"),this.displayed!==c&&this.setLabel(c,{force:!0})}this._drawOverlay(i,r.gesture,n)}_clearOverlay(){!this.ctx||!this.overlay||this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}_drawOverlay(e,n,i){let s=this.overlay,r=this.ctx;if(!r)return;let a=this.video.videoWidth||640,o=this.video.videoHeight||480;(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),r.clearRect(0,0,a,o);let l=e.map(f=>({x:f.x*a,y:f.y*o})),c=n==="V"?"rgba(255,225,155,1)":n==="PINCH"?"rgba(255,214,170,1)":"rgba(150,235,255,1)";r.save(),r.lineCap="round",r.lineJoin="round",r.shadowColor="rgba(90,220,255,.75)",r.shadowBlur=10,r.strokeStyle="rgba(200,245,255,.86)",r.lineWidth=Math.max(2,a*.0042),r.beginPath();for(let[f,m]of PT)r.moveTo(l[f].x,l[f].y),r.lineTo(l[m].x,l[m].y);r.stroke(),r.shadowBlur=0;for(let f=0;f<l.length;f++){let m=[4,8,12,16,20].includes(f);r.beginPath(),r.fillStyle=m?c:"rgba(230,250,255,.9)",r.arc(l[f].x,l[f].y,m?a*.0075:a*.0048,0,Math.PI*2),r.fill()}if(n==="PINCH"){let f=(l[4].x+l[8].x)/2,m=(l[4].y+l[8].y)/2;r.beginPath(),r.strokeStyle="rgba(255,224,168,.95)",r.lineWidth=a*.008,r.arc(f,m,a*.035,0,Math.PI*2),r.stroke()}r.fillStyle="rgba(4,16,22,.55)";let h=Math.min(a*.44,178),u=Math.max(26,o*.085);r.beginPath(),r.roundRect(a-h-14,14,h,u,10),r.fill(),r.font=`${Math.max(13,Math.round(o*.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=c;let d=cu[this.displayed]||cu.NONE;d.length>18&&(d="V SIGN DETECTED"),r.fillText(d,a-h/2-14,14+u/2+1),r.restore()}};var jv=[[146.83,220,329.63,369.99,440],[123.47,185,246.94,293.66,369.99],[98,146.83,196,246.94,369.99],[110,164.81,220,293.66,329.63]],Zv=[587.33,659.25,739.99,880,987.77,1174.66,1479.98],uu=10.5,du=class{constructor(){this.ctx=null,this.master=null,this.convolver=null,this.wet=null,this.enabled=!1,this.timer=null,this.nextChord=0,this.nextBell=0,this.chordIndex=0,this.volume=.55}async enable(){if(this.enabled&&this.ctx)return await this.ctx.resume(),!0;try{this.ctx||this._build(),await this.ctx.resume(),this.enabled=!0;let e=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(this.volume,e+2.4),this.nextChord=e+.15,this.nextBell=e+1.8,this.chordIndex=0,this.timer&&clearInterval(this.timer),this.timer=setInterval(()=>this._schedule(),130),this._schedule(),!0}catch(e){return console.warn("[sound] could not enable",e),!1}}disable(){if(this.enabled=!1,this.timer&&(clearInterval(this.timer),this.timer=null),this.ctx&&this.master){let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(1e-4,e+.45)}}async toggle(){return this.enabled?(this.disable(),!1):await this.enable()}_build(){let e=window.AudioContext||window.webkitAudioContext,n=new e;this.ctx=n;let i=n.createGain();i.gain.value=1e-4,i.connect(n.destination),this.master=i;let s=Math.floor(n.sampleRate*3.4),r=n.createBuffer(2,s,n.sampleRate);for(let _=0;_<2;_++){let g=r.getChannelData(_);for(let p=0;p<s;p++){let y=p/s;g[p]=(Math.random()*2-1)*Math.pow(1-y,2.8)*(1-Math.exp(-p/140))}}let a=n.createConvolver();a.buffer=r;let o=n.createGain();o.gain.value=.42,a.connect(o),o.connect(i),this.convolver=a,this.wet=o;let l=n.sampleRate*4,c=n.createBuffer(1,l,n.sampleRate),h=c.getChannelData(0),u=0;for(let _=0;_<l;_++){let g=Math.random()*2-1;u=(u+.02*g)/1.02,h[_]=u*3.2}let d=n.createBufferSource();d.buffer=c,d.loop=!0;let f=n.createBiquadFilter();f.type="lowpass",f.frequency.value=640,f.Q.value=.3;let m=n.createGain();m.gain.value=.08,d.connect(f),f.connect(m),m.connect(i),m.connect(a),d.start(),this.noiseGain=m}_tone(e,n,{type:i="sine",gain:s=.08,dur:r=3,attack:a=.012,detune:o=0,wet:l=!0,pan:c=0}={}){let h=this.ctx,u=h.createOscillator();u.type=i,u.frequency.value=e,u.detune.value=o;let d=h.createGain(),f=h.createStereoPanner?h.createStereoPanner():null;d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(s,n+a),d.gain.exponentialRampToValueAtTime(1e-4,n+r),f?(f.pan.value=c,u.connect(d),d.connect(f),f.connect(this.master),l&&f.connect(this.convolver)):(u.connect(d),d.connect(this.master),l&&d.connect(this.convolver)),u.start(n),u.stop(n+r+.1)}_bell(e,n,i=.12,s=3.4,r=0){this._tone(e,n,{type:"sine",gain:i,dur:s,attack:.008,wet:!0,pan:r}),this._tone(e*2.001,n,{type:"sine",gain:i*.26,dur:s*.62,attack:.004,wet:!0,pan:r}),this._tone(e*3.012,n,{type:"sine",gain:i*.07,dur:s*.36,attack:.002,wet:!0,pan:r})}_padChord(e,n){let i=this.ctx,s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=540,s.Q.value=.35;let r=i.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+3),r.gain.setValueAtTime(.14,e+uu-3),r.gain.linearRampToValueAtTime(1e-4,e+uu+.2),s.connect(r),r.connect(this.master),r.connect(this.convolver),n.forEach((a,o)=>{for(let l=0;l<2;l++){let c=i.createOscillator();c.type=l===0?"triangle":"sine",c.frequency.value=a,c.detune.value=(l===0?-4:4)+o*1.2;let h=i.createGain();h.gain.value=l===0?.35:.24,c.connect(h),h.connect(s),c.start(e),c.stop(e+uu+.4)}})}_schedule(){if(!this.enabled||!this.ctx)return;let e=this.ctx,n=e.currentTime;for(;this.nextChord<n+1.2;)this._padChord(this.nextChord,jv[this.chordIndex%jv.length]),this.chordIndex++,this.nextChord+=uu-1.4;for(;this.nextBell<n+.8;){let i=this.nextBell;if(Math.random()<.86){let r=Math.floor(Math.random()*Zv.length),a=Zv[r],o=.045+Math.random()*.05;this._bell(a,i,o,3+Math.random()*1.8,(Math.random()*2-1)*.55),Math.random()<.24&&this._bell(a*1.5,i+.16,o*.55,2.6,(Math.random()*2-1)*.4)}let s=[.55,.7,.85,1,1.2,1.5,1.9,2.4];this.nextBell+=s[Math.floor(Math.random()*s.length)]}}chime(e="pinch"){if(!this.enabled||!this.ctx)return;let n=this.ctx.currentTime+.03;e==="open"?[587.33,739.99,880,1174.66,1479.98].forEach((i,s)=>this._bell(i,n+s*.075,.095-s*.006,3.6,-.25+s*.12)):e==="fist"?[440,369.99,293.66,220].forEach((i,s)=>this._bell(i,n+s*.07,.065,2.2,.2-s*.1)):e==="back"?[440,587.33,739.99,880].forEach((i,s)=>this._bell(i*1.5,n+s*.055,.05,1.8,s%2?.4:-.4)):e==="v"?([880,1108.73,1318.51,1760].forEach((i,s)=>this._bell(i,n+s*.06,.08,3.8,-.2+s*.13)),this._tone(293.66,n,{type:"sine",gain:.06,dur:2.8,attack:.2,wet:!0})):e==="pinch"?(this._bell(1174.66,n,.11,3.4,.15),this._bell(1760,n+.08,.055,2.6,-.15)):e==="swipe"?(this._bell(987.77,n,.085,1.7,-.3),this._bell(1318.51,n+.075,.075,1.8,.3)):e==="memory"?[739.99,1108.73,1479.98].forEach((i,s)=>this._bell(i,n+s*.08,.075,3.8,0)):e==="star"?[1174.66,1479.98,1760,2349.32].forEach((i,s)=>this._bell(i,n+s*.045,.045,2.3,-.25+s*.16)):e==="night"&&(this._bell(587.33,n,.05,4.6,0),this._bell(739.99,n+.25,.045,4.4,.3),this._bell(880,n+.52,.04,4,-.3))}};var xt=t=>document.getElementById(t),Al=(t,e,n)=>Math.max(e,Math.min(n,t)),LT=8.8,IT="noel-xingyuan-christmas-wlx",mr="photos",fu=[{en:`Dear wlx, may your Christmas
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
\u79BB\u6240\u671F\u76FC\u7684\u66F4\u8FD1\u4E00\u6B65\u3002`,subZh:"\u6765\u81EA NOEL \xB7 \u661F\u613F\u5723\u8BDE \u7684\u6E29\u6696\u795D\u613F\u3002"}],DT=[{title:"Warm Wishes",cls:"dark",style:{left:"4.2%",top:"17%","--r":"-8deg","--d":"0.05s"}},{title:"Cozy Moments",cls:"light",style:{right:"3.6%",top:"14%","--r":"6deg","--d":"0.18s"}},{title:"Peace & Love",cls:"dark",style:{left:"1.4%",top:"39%","--r":"-6deg","--d":"0.32s"}},{title:"Holiday Cheer",cls:"dark",style:{right:"2%",top:"37.5%","--r":"7deg","--d":"0.46s"}},{title:"Home for Christmas",cls:"dark",style:{right:"7.5%",top:"60%","--r":"-8deg","--d":"0.6s"}},{title:"Winter Stars",cls:"dark",style:{left:"16%",bottom:"11%","--r":"-7deg","--d":"0.74s"}},{title:"Season of Peace",cls:"light",style:{right:"18.5%",bottom:"8%","--r":"8deg","--d":"0.88s"}},{title:"For wlx",cls:"light",style:{left:"6.2%",bottom:"29.5%","--r":"-4deg","--d":"1.02s"}}],N={mode:"intro",introT:0,introStart:0,startedAt:performance.now(),turbo:!1,selected:-1,memoryIndex:0,memoryZoom:1,wishIndex:0,lang:"en",theme:"aurora",camState:"off",modalOpen:!1,welcomed:!1,wishTimer:0,toastTimer:0};function NT(){let t=xt("forest"),e="http://www.w3.org/2000/svg",n=(()=>{let a=20261225;return()=>(a=a*1664525+1013904223>>>0,a/4294967296)})();t.innerHTML="";let i=document.createElementNS(e,"defs");i.innerHTML=`
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`,t.appendChild(i);function s(a,o,l,c,h,u,d){let f="";for(let _=0;_<h;_++){let g=(_+.3+n()*.5)/h*1980-30,p=o+n()*(l-o),y=p*c*(.8+n()*.4),v=a+n()*12;f+=`M${(g-y*.11).toFixed(1)},${v.toFixed(1)} `,f+=`L${(g-y*.3).toFixed(1)},${(v-p*.26).toFixed(1)} L${(g-y*.17).toFixed(1)},${(v-p*.28).toFixed(1)} `,f+=`L${(g-y*.44).toFixed(1)},${(v-p*.54).toFixed(1)} L${(g-y*.25).toFixed(1)},${(v-p*.56).toFixed(1)} `,f+=`L${(g-y*.58).toFixed(1)},${(v-p*.84).toFixed(1)} L${(g-y*.22).toFixed(1)},${(v-p*.79).toFixed(1)} `,f+=`L${g.toFixed(1)},${(v-p).toFixed(1)} `,f+=`L${(g+y*.22).toFixed(1)},${(v-p*.79).toFixed(1)} L${(g+y*.58).toFixed(1)},${(v-p*.84).toFixed(1)} `,f+=`L${(g+y*.25).toFixed(1)},${(v-p*.56).toFixed(1)} L${(g+y*.44).toFixed(1)},${(v-p*.54).toFixed(1)} `,f+=`L${(g+y*.17).toFixed(1)},${(v-p*.28).toFixed(1)} L${(g+y*.3).toFixed(1)},${(v-p*.26).toFixed(1)} `,f+=`L${(g+y*.11).toFixed(1)},${v.toFixed(1)} Z `}let m=document.createElementNS(e,"path");m.setAttribute("d",f),m.setAttribute("fill",u),m.setAttribute("opacity",String(d)),t.appendChild(m)}s(312,60,135,.52,52,"url(#pineFar)",.78);let r=document.createElementNS(e,"rect");r.setAttribute("x","-10"),r.setAttribute("y","270"),r.setAttribute("width","1940"),r.setAttribute("height","95"),r.setAttribute("fill","url(#forestMist)"),t.appendChild(r),s(365,110,250,.56,26,"url(#pineNear)",.95)}function Yp(){return new Promise((t,e)=>{if(!("indexedDB"in window)){e(new Error("no-idb"));return}let n=indexedDB.open(IT,1);n.onupgradeneeded=()=>{let i=n.result;i.objectStoreNames.contains(mr)||i.createObjectStore(mr,{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}async function UT(){let t=await Yp();return await new Promise((e,n)=>{let i=t.transaction(mr,"readonly"),s=i.objectStore(mr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>n(s.error),i.oncomplete=()=>t.close()})}async function FT(t){let e=await Yp();return await new Promise((n,i)=>{let s=e.transaction(mr,"readwrite");s.objectStore(mr).put(t),s.oncomplete=()=>{e.close(),n()},s.onerror=()=>{e.close(),i(s.error)}})}async function OT(){let t=await Yp();return await new Promise((e,n)=>{let i=t.transaction(mr,"readwrite");i.objectStore(mr).clear(),i.oncomplete=()=>{t.close(),e()},i.onerror=()=>{t.close(),n(i.error)}})}var BT=xt("scene"),kT=xt("camVideo"),zT=xt("camOverlay"),Li=xt("cameraCard"),Hn=xt("camEnable"),ta=xt("camStatus"),Ii=xt("handStatus"),hC=xt("camProgress"),HT=xt("camProgressFill"),Bs=xt("gestureChip"),jp=xt("scriptTitle"),Zp=xt("scriptTitleSpan"),VT=xt("wishOverlay"),GT=xt("wishCards"),go=xt("wishText"),WT=xt("wishMain"),XT=xt("wishSub"),$T=xt("modeName"),qT=xt("modeSub"),YT=xt("expVal"),jT=xt("expFill"),ZT=xt("memCount"),El=xt("dock"),Xp=xt("toast"),_o=xt("helpModal"),pu=xt("fileInput"),mo=xt("btnSound"),Jv=xt("themeSwitch");NT();for(let t of DT){let e=document.createElement("div");e.className=`wc ${t.cls}`,e.textContent=t.title;for(let[n,i]of Object.entries(t.style))e.style.setProperty(n,i);GT.appendChild(e)}var Ae=null;try{Ae=fg(BT)}catch(t){throw console.error("[NOEL] WebGL init failed",t),An("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6CA1\u80FD\u5F00\u542F WebGL\uFF0C\u8BF7\u6362\u7528\u6700\u65B0\u7248 Chrome / Edge \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002",8e3),t}window.__NOEL__={tree:Ae,App:N,classifyLandmarks:Wp};function Qv(){if(!window.__NOEL__)return;let t=eh(Zo()),e=Qc(t);window.__NOEL__.device=t,window.__NOEL__.framing=e}Qv();window.addEventListener("resize",Qv);var _n=new du,Fn=null;try{Fn=new hu({video:kT,overlay:zT,onLabel:tA,onGesture:(t,e)=>pr(t,e),onStatus:nx,onHand:iA,onError:sA,onPreload:nA})}catch(t){console.warn("[NOEL] gesture controller unavailable",t)}Fn&&(window.__NOEL__.gesture=Fn);function An(t,e=2600){Xp.textContent=t,Xp.classList.add("show"),clearTimeout(N.toastTimer),N.toastTimer=setTimeout(()=>Xp.classList.remove("show"),e)}var Kp=(()=>{let t=new Set;return(e,n,i)=>{t.has(e)||(t.add(e),An(n,i))}})(),ea={name:"",sub:"",pct:-1};function ex(){let t="COMPACT MODE",e="";if(N.mode==="galaxy")if(N.turbo)t="TURBO SPIN",e="";else{t="GALAXY MODE";let i=Ae.getExpansion();i<.3?e="Energy Charge":i<.985?e="Magic Explosion":e=""}else N.mode==="memory"?t="MEMORY MODE":N.mode==="greeting"&&(t="GREETING MODE",e=N.lang==="zh"?"\u661F\u613F\u795D\u798F":"Warm Wishes");t!==ea.name&&($T.textContent=t,ea.name=t),e!==ea.sub&&(qT.textContent=e,ea.sub=e);let n=Math.round(Al(Ae.getExpansion(),0,1)*100);n!==ea.pct&&(ea.pct=n,YT.textContent=`${n}%`,jT.style.width=`${n}%`)}function oi(){if(N.mode==="galaxy")El.innerHTML=`
      <button type="button" data-dock="gather" class="primary" title="\u63E1\u62F3\u6536\u62E2\u6210\u6811 (2)"><span class="ico">\u270A</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6 (5)"><span class="ico">\u25A7</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="\u624B\u80CC\u7FFB\u8F6C\uFF0C\u8BA9\u6781\u5149\u65CB\u96EA (3)"><span class="ico">\u{1F91A}</span> Stir the snow</button>`;else if(N.mode==="memory"){let t=Ae.getPhotoCount(),e=Al(N.selected+1,1,Math.max(1,t));El.innerHTML=`
      <button type="button" data-dock="prev" class="circle-btn" aria-label="\u4E0A\u4E00\u5F20\u8BB0\u5FC6">\u2039</button>
      <span class="counter"><span class="num">${e} / ${t}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="\u4E0B\u4E00\u5F20\u8BB0\u5FC6">\u203A</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="\u7F29\u5C0F\u7167\u7247" title="\u7F29\u5C0F (\u6EDA\u8F6E)">\u2212</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="\u653E\u5927\u7167\u7247" title="\u653E\u5927 (\u6EDA\u8F6E)">\uFF0B</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="\u5173\u95ED\u8BB0\u5FC6" title="\u5173\u95ED\u8BB0\u5FC6 (Esc)">\xD7</button>`}else if(N.mode==="greeting"){let t=N.lang==="en"?"\u4E2D\u6587":"EN";El.innerHTML=`
      <span class="hint"><b>V</b> / \u6325\u624B \xB7 \u6362\u4E00\u53E5\u795D\u798F</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="\u4E0A\u4E00\u53E5\u795D\u798F">\u2039</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="\u4E0B\u4E00\u53E5\u795D\u798F">\u203A</button>
      <button type="button" data-dock="lang" class="lang" title="\u5207\u6362\u663E\u793A\u8BED\u8A00">${t}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="\u63E1\u62F3\u6216\u5F20\u5F00\u624B\u638C\u9000\u51FA (Esc)">\u2715 Exit greeting</button>`}else El.innerHTML=""}El.addEventListener("click",t=>{let e=t.target.closest("button[data-dock]");if(!e)return;let n=e.dataset.dock;n==="gather"?Qp():n==="open-memory"?em():n==="prev"?Tl(-1):n==="next"?Tl(1):n==="zoom-in"?$p(.12):n==="zoom-out"?$p(-.12):n==="close-memory"?mu("galaxy"):n==="wish-prev"?na(-1):n==="wish-next"?na(1):n==="lang"?JT():n==="exit-greeting"?wl():n==="back"&&tx()});function Jp(t=!1){let e=fu[N.wishIndex%fu.length];VT.classList.toggle("zh",N.lang==="zh"),WT.textContent=N.lang==="zh"?e.zh:e.en,XT.textContent=N.lang==="zh"?e.subZh:e.subEn,go.classList.remove("in"),go.offsetWidth,clearTimeout(N.wishTimer),N.wishTimer=setTimeout(()=>go.classList.add("in"),t?550:120)}function KT(){N.mode==="intro"||N.mode==="greeting"||(N.turbo=!1,Ae&&(Ae.state.turbo=!1),N.selected=-1,N.mode="greeting",Ae.setSelected(-1),Ae.setMode("greeting"),document.body.dataset.mode="greeting",Jp(!0),oi(),Ae.pulse(.3),_n.chime("v"),Kp("greeting","\u{1F48C} \u795D\u798F\u6A21\u5F0F \xB7 \u518D\u6BD4\u4E00\u6B21 V\u3001\u6325\u6325\u624B\uFF0C\u6216\u70B9 \u2039 \u203A \u6362\u4E00\u53E5\u795D\u798F",3200))}function wl(){N.mode==="greeting"&&(N.mode="compact",document.body.dataset.mode="compact",go.classList.remove("in"),clearTimeout(N.wishTimer),Ae.setMode("compact"),oi(),_n.chime("fist"))}function na(t=1){N.mode==="greeting"&&(N.wishIndex=(N.wishIndex+t+fu.length)%fu.length,Jp(!1),_n.chime("swipe"))}function JT(){N.lang=N.lang==="en"?"zh":"en",Jp(!1),oi(),_n.chime("pinch")}function QT(){N.mode==="compact"&&(N.turbo=!1,Ae.state.turbo=!1,N.mode="galaxy",document.body.dataset.mode="galaxy",Ae.setMode("galaxy"),Ae.pulse(.25),oi(),_n.chime("open"),Kp("galaxy","\u2728 \u661F\u6CB3\u76DB\u653E \xB7 \u63E1\u62F3\u6536\u62E2\u6210\u6811\uFF0C\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",3e3))}function Qp(){if(N.mode==="greeting"){wl();return}if(N.mode==="compact"){Ae.pulse(.2);return}N.mode==="memory"&&(Ae.setSelected(-1),N.selected=-1,N.memoryZoom=1,Ae.state.memoryZoom=1),N.turbo=!1,Ae.state.turbo=!1,N.mode="compact",document.body.dataset.mode="compact",Ae.setMode("compact"),oi(),Ae.pulse(.3),_n.chime("fist")}function tx(){N.mode==="intro"||N.mode==="greeting"||N.mode==="memory"||(N.mode==="compact"&&(N.mode="galaxy",document.body.dataset.mode="galaxy",Ae.setMode("galaxy")),N.turbo=!0,Ae.state.turbo=!0,oi(),Ae.pulse(.45),_n.chime("back"),Kp("turbo","\u2744 \u624B\u80CC\u7FFB\u8F6C \xB7 \u6781\u5149\u65CB\u96EA Turbo Spin\uFF0C\u518D\u5F20\u5F00\u624B\u638C\u5C31\u80FD\u505C\u4E0B",3e3))}function em(t){if(N.mode==="intro")return;let e=Ae.getPhotoCount();if(!e){An("\u8FD8\u6CA1\u6709\u8BB0\u5FC6\u7167\u7247 \u2014 \u70B9\u53F3\u4E0B\u89D2 Upload photos \u6302\u4E0A\u4F60\u7684\u7B2C\u4E00\u5F20\u7167\u7247\u5427");return}N.mode==="greeting"&&(N.mode="compact",document.body.dataset.mode="compact",go.classList.remove("in"),clearTimeout(N.wishTimer),Ae.setMode("compact"));let n=typeof t=="number"?t:N.memoryIndex%e;n=(n%e+e)%e,N.selected=n,N.mode="memory",N.turbo=!1,Ae.state.turbo=!1,N.memoryZoom=1,Ae.state.memoryZoom=1,document.body.dataset.mode="memory",Ae.setMode("memory"),Ae.setSelected(n),N.memoryIndex=(n+1)%e,Ae.pulse(.28),oi(),_n.chime("memory")}function mu(t="galaxy"){N.mode==="memory"&&(Ae.setSelected(-1),N.selected=-1,N.memoryZoom=1,Ae.state.memoryZoom=1,N.mode=t,document.body.dataset.mode=t,Ae.setMode(t),oi(),_n.chime("swipe"))}function Tl(t=1){if(N.mode!=="memory")return;let e=Ae.getPhotoCount();if(!e)return;let n=((N.selected+t)%e+e)%e;N.selected=n,N.memoryZoom=1,Ae.state.memoryZoom=1,Ae.setSelected(n),N.memoryIndex=(n+1)%e,Ae.pulse(.22),oi(),_n.chime("swipe")}function $p(t){N.mode==="memory"&&(N.memoryZoom=Al((N.memoryZoom||1)+t,.72,1.45),Ae.state.memoryZoom=N.memoryZoom)}function eA(t=1){N.mode==="intro"||N.modalOpen||(N.mode==="greeting"?na(t):N.mode==="memory"?Tl(t):(N.mode==="compact"||N.mode==="galaxy")&&em())}var qp={};function pr(t,e={}){if(N.mode==="intro"||N.modalOpen)return;let n=performance.now(),i={OPEN_PALM:520,FIST:520,BACK:620,V:620,PINCH:520,SWIPE:420}[t]??450;n-(qp[t]||0)<i||(qp[t]=n,t==="OPEN_PALM"?N.mode==="compact"?QT():N.mode==="memory"?mu("galaxy"):N.mode==="greeting"?wl():N.mode==="galaxy"&&(N.turbo?(N.turbo=!1,Ae.state.turbo=!1,Ae.pulse(.2),oi()):Ae.pulse(.18)):t==="FIST"?N.mode==="greeting"?wl():N.mode==="memory"?(Ae.setSelected(-1),N.selected=-1,N.memoryZoom=1,Ae.state.memoryZoom=1,N.mode="compact",document.body.dataset.mode="compact",Ae.setMode("compact"),oi(),Ae.pulse(.3),_n.chime("fist")):Qp():t==="BACK"?tx():t==="V"?N.mode==="greeting"?na(1):KT():t==="PINCH"?N.mode==="greeting"?na(1):N.mode==="memory"?mu("galaxy"):em():t==="SWIPE"&&eA(e.dir||1))}function tA(t,e={}){if(!Bs)return;let n=cu[t]||"No gesture";t==="SWIPE"&&e.dir&&(n=e.dir>0?"Swipe \u2192":"\u2190 Swipe"),Bs.textContent!==n&&(Bs.textContent=n);let i=!["NO_HAND","NONE"].includes(t);Bs.classList.toggle("hot",i),Bs.classList.toggle("vdetect",t==="V")}function nx(t,e=""){if(N.camState=t,t==="loading")Li.classList.add("is-live"),Li.classList.add("is-loading"),N.preloadInfo||Li.classList.remove("is-warming"),ta.textContent=e||"\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",Ii.textContent=e.includes("\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F")?"\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026":e.includes("\u6A21\u578B")?"\u6A21\u578B\u52A0\u8F7D\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026":"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u6444\u50CF\u5934",Hn.disabled=!0,Hn.textContent="\u6B63\u5728\u5F00\u542F\u2026",Hn.classList.remove("is-ready");else if(t==="live")Li.classList.add("is-live"),Li.classList.remove("is-loading"),Li.classList.remove("is-warming"),N.preloadInfo=null,ta.textContent="Camera on",Ii.textContent="\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B",Hn.disabled=!1,Hn.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",Hn.classList.remove("is-ready");else if(t==="off"){Li.classList.remove("is-live","is-loading"),N.preloadInfo||Li.classList.remove("is-warming"),ta.textContent="Camera off";let n=!!(Fn&&Fn.preloadState==="ready");Ii.textContent=n?"\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1":"\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",Hn.disabled=!1,Hn.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",Hn.classList.toggle("is-ready",n),Bs.classList.remove("hot","vdetect"),Bs.textContent="No gesture"}else t==="error"&&(Li.classList.remove("is-live","is-loading"),Li.classList.remove("is-warming"),N.preloadInfo=null,ta.textContent="Camera unavailable",Hn.disabled=!1,Hn.textContent="\u91CD\u65B0\u5C1D\u8BD5")}function nA(t,e){if(t==="loading"){let n=e&&typeof e.percent=="number"?e.percent:0,i=e&&e.phase==="compile";N.preloadInfo=e||{},Li.classList.add("is-warming"),HT.style.width=Math.max(4,Math.min(100,n))+"%",N.camState==="off"?(Ii.textContent=i?"\u6A21\u578B\u5DF2\u4E0B\u5B8C \xB7 \u5F15\u64CE\u521D\u59CB\u5316\u4E2D\u2026":`\u672C\u673A\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Hn.classList.remove("is-ready")):N.camState==="loading"&&(i?(ta.textContent="\u6A21\u578B\u5DF2\u4E0B\u5B8C",Ii.textContent="\u6B63\u5728\u7F16\u8BD1\u672C\u673A\u63A8\u7406\u5F15\u64CE\u2026"):n>0&&(ta.textContent=`\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Ii.textContent="\u6B63\u5728\u5E76\u884C\u4E0B\u8F7D\u672C\u673A\u6A21\u578B\u2026"));return}if(N.preloadInfo=null,Li.classList.remove("is-warming"),N.camState==="loading"&&t==="ready"){ta.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA",Ii.textContent="\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026";return}N.camState==="off"&&(t==="ready"?(Ii.textContent="\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1",Hn.classList.add("is-ready")):t==="idle"?(Ii.textContent="\u624B\u52BF\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",Hn.classList.remove("is-ready")):(Ii.textContent="\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",Hn.classList.remove("is-ready")))}function iA(t){N.camState==="live"&&(Ii.textContent=t?"Hand detected":"\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B")}function sA(t){console.warn("[NOEL] camera error",t);let e="\u6444\u50CF\u5934\u6216\u624B\u52BF\u6A21\u578B\u542F\u52A8\u5931\u8D25\uFF0C\u70B9\u6309\u94AE\u91CD\u8BD5",n=t&&(t.name||t.message||"");n==="insecure-context"||n==="NotSupportedError"?e="\u8BF7\u4F7F\u7528 http://localhost \u6216 https \u6253\u5F00\u672C\u9875":n==="NotAllowedError"||n==="PermissionDeniedError"||n==="SecurityError"?e="\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u53EF\u5728\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\u540E\u91CD\u8BD5":n==="NotFoundError"||n==="DevicesNotFoundError"||n==="OverconstrainedError"?e="\u6CA1\u6709\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934":(n==="NotReadableError"||n==="TrackStartError"||n==="AbortError")&&(e="\u6444\u50CF\u5934\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\uFF0C\u5173\u6389\u5B83\u518D\u91CD\u8BD5"),nx("error"),Ii.textContent=e,Bs.classList.remove("hot","vdetect"),Bs.textContent="Off",An(`\u{1F4F7} ${e}`,4200)}async function ix(){if(!Fn){An("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u52A0\u8F7D\u624B\u52BF\u6A21\u5757",3e3);return}N.camState==="live"||N.camState==="loading"?Fn.stop():await Fn.start()}function rA(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("image-decode")),i.src=t})}function aA(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(i.error),i.readAsDataURL(t)})}async function oA(t,e=1200){let n=await rA(t),i=Math.min(1,e/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height)),s=Math.max(1,Math.round((n.naturalWidth||n.width)*i)),r=Math.max(1,Math.round((n.naturalHeight||n.height)*i)),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d");return o.fillStyle="#0b1a22",o.fillRect(0,0,s,r),o.drawImage(n,0,0,s,r),a.toDataURL("image/jpeg",.86)}function sx(){let t=Ae.getPhotoCount();ZT.textContent=String(t),N.mode==="memory"&&(N.selected>=t&&(N.selected=t-1),N.selected>=0&&Ae.setSelected(N.selected),oi())}async function rx(t){let e=Array.from(t||[]).filter(i=>i.type&&i.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|bmp)$/i.test(i.name||""));if(!e.length){An("\u8BF7\u9009\u62E9 JPG / PNG / WebP \u56FE\u7247\u6587\u4EF6");return}let n=0;An(`\u6B63\u5728\u628A ${e.length} \u5F20\u7167\u7247\u6302\u4E0A\u5723\u8BDE\u6811\u2026`,2200);for(let i of e)try{if(i.size>25*1024*1024){An(`\u300C${i.name}\u300D\u5927\u4E8E 25MB\uFF0C\u5DF2\u8DF3\u8FC7`);continue}let s=await aA(i),r=await oA(s),a=(i.name||"My memory").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,28)||"My memory",o=/[\u3400-\u9fff]/.test(a);Ae.addPhoto({src:r,caption:a,cn:a,isCn:o}),n++;let l={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,src:r,caption:a,isCn:o,createdAt:Date.now()};try{await FT(l)}catch(c){console.warn("[NOEL] could not persist photo",c)}sx()}catch(s){console.warn("[NOEL] upload failed for",i&&i.name,s),An(`\u300C${i&&i.name?i.name:"\u56FE\u7247"}\u300D\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7`,3e3)}pu.value="",n>0&&(Ae.pulse(.4),An(`\u2728 \u5DF2\u6302\u4E0A ${n} \u5F20\u65B0\u8BB0\u5FC6\uFF0C\u73B0\u5728\u5171\u6709 ${Ae.getPhotoCount()} \u5F20 \u2728\uFF08\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF09`,3600),_n.chime("star"))}async function lA(){try{let t=await UT();if(!t||!t.length)return;t.sort((e,n)=>(e.createdAt||0)-(n.createdAt||0));for(let e of t)try{Ae.addPhoto({src:e.src,caption:e.caption||"My memory",cn:e.caption||"",isCn:!!e.isCn})}catch(n){console.warn("[NOEL] restore failed",n)}sx(),t.length&&setTimeout(()=>An(`\u5DF2\u4ECE\u672C\u673A\u6062\u590D\u4F60\u4E0A\u4F20\u7684 ${t.length} \u5F20\u7167\u7247 \u2728`,2800),600)}catch(t){console.warn("[NOEL] idb load skipped",t)}}function cA(t){let e=(1-Al(t,0,1))*100;Zp.style.clipPath=`inset(-30% ${e.toFixed(2)}% -30% 0)`,jp.classList.toggle("visible",!0)}function hA(t){let e=Al((t-5.35)/1.95,0,1),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;cA(n)}function ax(){N.mode="intro",N.introT=0,N.introStart=performance.now(),N.turbo=!1,Ae.state.turbo=!1,N.selected=-1,N.memoryIndex=0,N.memoryZoom=1,Ae.state.memoryZoom=1,N.wishIndex=0,N.lang="en",clearTimeout(N.wishTimer),document.body.dataset.mode="intro",document.body.classList.remove("intro-done"),Ae.setTheme(N.theme),Ae.resetIntro(),Ae.state.memoryZoom=1,go.classList.remove("in"),Zp.style.clipPath="inset(-30% 100% -30% 0)",jp.classList.remove("visible"),ea={name:"",sub:"",pct:-1},oi()}function gu(t=!1){N.mode==="intro"&&(N.mode="compact",N.introT=0,document.body.dataset.mode="compact",document.body.classList.add("intro-done"),Ae.setIntroTime(null),Ae.skipIntro(),Ae.setMode("compact"),jp.classList.add("visible"),Zp.style.clipPath="inset(-30% 0% -30% 0)",oi(),ex(),N.welcomed||(N.welcomed=!0,setTimeout(()=>{N.mode==="compact"&&An("\u2728 \u6B22\u8FCE\u6765\u5230 wlx \u7684\u661F\u613F\u5723\u8BDE\u591C \xB7 \u70B9\u5DE6\u4E0B\u89D2\u5F00\u542F\u624B\u52BF\uFF0C\u6216\u76F4\u63A5\u70B9\u5E95\u90E8\u7684\u6307\u5357",4200)},1300)),_n.chime("star"))}function ox(t){N.theme=t==="rose"?"rose":"aurora",document.documentElement.dataset.theme=N.theme,Ae.setTheme(N.theme),Jv.querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.theme===N.theme));try{localStorage.setItem("noel-theme-wlx",N.theme)}catch{}}Jv.addEventListener("click",t=>{let e=t.target.closest("button[data-theme]");!e||e.dataset.theme===N.theme||(ox(e.dataset.theme),An(e.dataset.theme==="rose"?"\u{1F339} \u73AB\u7470\u661F\u6CB3 \xB7 \u5DF2\u6362\u4E0A\u7C89\u8272\u6781\u5149":"\u2744 \u6781\u5149\u70DF\u82B1 \xB7 \u5DF2\u6362\u56DE\u51B0\u84DD\u6781\u5149",1800),_n.chime("swipe"))});mo.setAttribute("aria-pressed","false");mo.addEventListener("click",async()=>{let t=await _n.toggle();mo.setAttribute("aria-pressed",t?"true":"false"),t?(mo.textContent="\u266A \u97F3\u6548\u5F00",_n.chime("night"),An("\u{1F3B5} \u97F3\u6548\u5DF2\u5F00\u542F \xB7 \u96EA\u591C\u94A2\u7434\u3001\u98CE\u94C3\u548C\u624B\u52BF\u63D0\u793A\u97F3",2400)):(mo.textContent="\u266A \u97F3\u6548",An("\u97F3\u6548\u5DF2\u5173\u95ED"))});xt("btnReplay").addEventListener("click",()=>{cx()});xt("btnHelp").addEventListener("click",lx);xt("helpClose").addEventListener("click",_u);_o.addEventListener("click",t=>{t.target===_o&&_u()});var Rl=document.createElement("button");Rl.type="button";Rl.textContent="\u6E05\u9664\u6211\u4E0A\u4F20\u7684\u7167\u7247";Rl.style.cssText="margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;";Rl.addEventListener("click",async()=>{try{await OT(),An("\u5DF2\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u4E0A\u4F20\u7167\u7247\uFF0C\u6B63\u5728\u6062\u590D\u9ED8\u8BA4\u7684 8 \u5F20\u793A\u4F8B\u8BB0\u5FC6\u2026"),setTimeout(()=>location.reload(),1100)}catch{An("\u6E05\u9664\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u672C\u5730\u5B58\u50A8")}});document.querySelector(".modal-foot").appendChild(Rl);function lx(){N.modalOpen=!0,_o.classList.add("open"),_o.setAttribute("aria-hidden","false"),setTimeout(()=>{try{xt("helpClose").focus()}catch{}},60)}function _u(){N.modalOpen=!1,_o.classList.remove("open"),_o.setAttribute("aria-hidden","true");try{xt("btnHelp").focus({preventScroll:!0})}catch{}}function cx(){N.modalOpen&&_u(),ax(),N.camState==="live"||N.camState,_n.chime("night"),N.welcomed=!0}async function hx(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{An("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6682\u65F6\u4E0D\u652F\u6301\u5168\u5C4F")}}xt("btnFull").addEventListener("click",hx);document.addEventListener("fullscreenchange",()=>{let t=xt("btnFull");t.textContent=document.fullscreenElement?"\u2922":"\u26F6"});document.querySelectorAll(".guide-item").forEach(t=>{t.addEventListener("click",()=>{let e=t.dataset.act,n={open:"OPEN_PALM",fist:"FIST",back:"BACK",v:"V",pinch:"PINCH",swipe:"SWIPE"};t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash");let i=performance.now(),s=n[e];if(N.mode==="intro"){gu(!0);return}N.modalOpen||(qp[s]=0,pr(s,{dir:1,manual:!0}))})});(()=>{let t=xt("guide"),e=xt("guideDots");if(!t||!e)return;let n=Array.from(t.querySelectorAll(".guide-item")),i=n.map(()=>{let a=document.createElement("span");return e.appendChild(a),a}),s=0,r=()=>{if(s=0,!t.clientWidth||t.scrollWidth<=t.clientWidth+1){i.forEach((c,h)=>c.classList.toggle("on",h===0));return}let a=t.scrollLeft+t.clientWidth/2,o=0,l=1/0;n.forEach((c,h)=>{let u=c.offsetLeft+c.offsetWidth/2,d=Math.abs(u-a);d<l&&(o=h,l=d)}),i.forEach((c,h)=>c.classList.toggle("on",h===o))};t.addEventListener("scroll",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),window.addEventListener("resize",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),r()})();xt("uploadBtn").addEventListener("click",()=>pu.click());pu.addEventListener("change",()=>rx(pu.files));window.addEventListener("dragover",t=>{t.preventDefault()});window.addEventListener("drop",t=>{t.preventDefault(),t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files.length&&rx(t.dataTransfer.files)});window.addEventListener("pointermove",t=>{if(!Ae)return;let e=t.clientX/window.innerWidth*2-1,n=-(t.clientY/window.innerHeight*2-1);Ae.setPointer(e,n)},{passive:!0});window.addEventListener("pointerleave",()=>{Ae&&Ae.setPointer(0,0)});window.addEventListener("wheel",t=>{N.mode!=="memory"||N.modalOpen||(t.preventDefault(),$p(t.deltaY<0?.07:-.07))},{passive:!1});window.addEventListener("keydown",t=>{let e=(t.target&&t.target.tagName||"").toLowerCase();if(e==="input"||e==="textarea")return;let n=t.key;if(n==="Escape"){if(N.modalOpen){_u();return}if(N.mode==="intro"){gu(!0);return}if(N.mode==="greeting"){wl();return}if(N.mode==="memory"){mu("galaxy");return}if(N.mode==="galaxy"){Qp();return}return}if(N.modalOpen)return;if(N.mode==="intro"){(n===" "||n==="Enter")&&(t.preventDefault(),gu(!0));return}let i=n.toLowerCase();i==="m"?(t.preventDefault(),ix()):i==="r"?cx():i==="s"?mo.click():i==="h"||n==="?"?lx():i==="f"?hx():n==="1"?pr("OPEN_PALM",{manual:!0}):n==="2"?pr("FIST",{manual:!0}):n==="3"?pr("BACK",{manual:!0}):n==="4"?pr("V",{manual:!0}):n==="5"?pr("PINCH",{manual:!0}):n==="6"?pr("SWIPE",{dir:1,manual:!0}):n==="ArrowLeft"&&N.mode==="memory"?Tl(-1):n==="ArrowRight"&&N.mode==="memory"?Tl(1):n==="ArrowLeft"&&N.mode==="greeting"?na(-1):n==="ArrowRight"&&N.mode==="greeting"&&na(1)});Hn.addEventListener("click",ix);xt("camStop").addEventListener("click",()=>{Fn&&(N.camState==="live"||N.camState==="loading")&&Fn.stop()});document.addEventListener("visibilitychange",()=>{document.hidden&&(N.camState==="live"||N.camState==="loading")&&Fn&&Fn.stop()});window.addEventListener("beforeunload",()=>{try{Fn&&Fn.dispose()}catch{}});window.addEventListener("pointerdown",()=>{_n.ctx&&_n.ctx.state==="suspended"&&_n.ctx.resume().catch(()=>{})},{passive:!0});var ux="aurora";try{ux=localStorage.getItem("noel-theme-wlx")||"aurora"}catch{}ox(ux);var Kv=performance.now();function dx(t){requestAnimationFrame(dx);let e=Math.min(.05,(t-Kv)/1e3);Kv=t;let n=t/1e3;N.mode==="intro"&&(N.introT=(t-N.introStart)/1e3,Ae.setIntroTime(N.introT),hA(N.introT),N.introT>=LT&&gu(!1)),Ae.update(n,e),ex(),Ae.render()}lA();ax();requestAnimationFrame(dx);setTimeout(()=>{Fn&&Fn.preloadState==="idle"&&N.camState==="off"&&Fn.preload()},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
