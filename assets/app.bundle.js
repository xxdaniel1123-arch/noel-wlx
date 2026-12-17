var C2=0,xm=1,P2=2;var eg=1,L2=2,Is=3,dr=0,ui=1,Vn=2;var hs=0,$a=1,gn=2,ym=3,Mm=4,I2=5,kr=100,N2=101,D2=102,bm=103,Sm=104,U2=200,F2=201,O2=202,B2=203,gd=204,_d=205,k2=206,z2=207,H2=208,G2=209,V2=210,W2=211,X2=212,$2=213,q2=214,Y2=0,j2=1,Z2=2,Ec=3,K2=4,J2=5,Q2=6,ex=7,cf=0,tx=1,nx=2,hr=0,hf=1,uf=2,df=3,Kr=4,ix=5,ff=6;var tg=300,ja=301,Za=302,vd=303,xd=304,rh=306,el=1e3,Si=1001,yd=1002,si=1003,Em=1004;var Du=1005;var Ni=1006,sx=1007;var tl=1008;var ur=1009,rx=1010,ax=1011,pf=1012,ng=1013,lr=1014,cr=1015,Ki=1016,ig=1017,sg=1018,Gr=1020,ox=1021,Zi=1023,lx=1024,cx=1025,Vr=1026,Ka=1027,hx=1028,rg=1029,ux=1030,ag=1031,og=1033,Uu=33776,Fu=33777,Ou=33778,Bu=33779,wm=35840,Tm=35841,Am=35842,Rm=35843,lg=36196,Cm=37492,Pm=37496,Lm=37808,Im=37809,Nm=37810,Dm=37811,Um=37812,Fm=37813,Om=37814,Bm=37815,km=37816,zm=37817,Hm=37818,Gm=37819,Vm=37820,Wm=37821,ku=36492,Xm=36494,$m=36495,dx=36283,qm=36284,Ym=36285,jm=36286;var wc=2300,Tc=2301,zu=2302,Zm=2400,Km=2401,Jm=2402;var cg=3e3,Wr=3001,fx=3200,px=3201,mf=0,mx=1,Di="",Yt="srgb",Os="srgb-linear",gf="display-p3",ah="display-p3-linear",Ac="linear",Kt="srgb",Rc="rec709",Cc="p3";var ba=7680;var Qm=519,gx=512,_x=513,vx=514,hg=515,xx=516,yx=517,Mx=518,bx=519,Md=35044,oh=35048;var e0="300 es",bd=1035,Us=2e3,Pc=2001,fr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hu=Math.PI/180,Sd=180/Math.PI;function Fs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[t&255]+Kn[t>>8&255]+Kn[t>>16&255]+Kn[t>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[n&63|128]+Kn[n>>8&255]+"-"+Kn[n>>16&255]+Kn[n>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Hn(t,e,n){return Math.max(e,Math.min(n,t))}function Sx(t,e){return(t%e+e)%e}function Gu(t,e,n){return(1-n)*t+n*e}function t0(t){return(t&t-1)===0&&t!==0}function Ed(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ds(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Jt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Se=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],v=s[4],E=s[7],L=s[2],C=s[5],R=s[8];return r[0]=a*_+o*M+l*L,r[3]=a*g+o*v+l*C,r[6]=a*p+o*E+l*R,r[1]=c*_+h*M+u*L,r[4]=c*g+h*v+u*C,r[7]=c*p+h*E+u*R,r[2]=d*_+f*M+m*L,r[5]=d*g+f*v+m*C,r[8]=d*p+f*E+m*R,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=n*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=f*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Vu.makeScale(e,n)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Vu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new At;function ug(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ex(){let t=nl("canvas");return t.style.display="block",t}var n0={};function jo(t){t in n0||(n0[t]=!0,console.warn(t))}var i0=new At().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),s0=new At().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$l={[Os]:{transfer:Ac,primaries:Rc,toReference:t=>t,fromReference:t=>t},[Yt]:{transfer:Kt,primaries:Rc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[ah]:{transfer:Ac,primaries:Cc,toReference:t=>t.applyMatrix3(s0),fromReference:t=>t.applyMatrix3(i0)},[gf]:{transfer:Kt,primaries:Cc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(s0),fromReference:t=>t.applyMatrix3(i0).convertLinearToSRGB()}},wx=new Set([Os,ah]),Xt={enabled:!0,_workingColorSpace:Os,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!wx.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=$l[e].toReference,s=$l[n].fromReference;return s(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return $l[t].primaries},getTransfer:function(t){return t===Di?Ac:$l[t].transfer}};function qa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Wu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Sa,Lc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sa===void 0&&(Sa=nl("canvas")),Sa.width=e.width,Sa.height=e.height;let i=Sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sa}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=nl("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qa(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qa(n[i]/255)*255):n[i]=qa(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tx=0,Ic=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Fs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xu(s[a].image)):r.push(Xu(s[a]))}else r=Xu(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Xu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Lc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ax=0,Ei=class t extends fr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Si,s=Si,r=Ni,a=tl,o=Zi,l=ur,c=t.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Fs(),this.name="",this.source=new Ic(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(jo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Wr?Yt:Di),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return jo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Yt?Wr:cg}set encoding(e){jo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wr?Yt:Di}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=tg;Ei.DEFAULT_ANISOTROPY=1;var Bn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,E=(f+1)/2,L=(p+1)/2,C=(h+d)/4,R=(u+_)/4,W=(m+g)/4;return v>E&&v>L?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=C/i,r=R/i):E>L?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=C/s,r=W/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=R/r,s=W/r),this.set(i,s,r,n),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wd=class extends fr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Bn(0,0,e,n),this.scissorTest=!1,this.viewport=new Bn(0,0,e,n);let s={width:e,height:n,depth:1};i.encoding!==void 0&&(jo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Wr?Yt:Di),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ei(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Ic(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends wd{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Nc=class extends Ei{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Td=class extends Ei{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u;return}if(o===1){e[n+0]=d,e[n+1]=f,e[n+2]=m,e[n+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let L=Math.sqrt(v),C=Math.atan2(L,p*M);g=Math.sin(g*C)/L,o=Math.sin(o*C)/L}let E=o*M;if(l=l*g+d*E,c=c*g+f*E,h=h*g+m*E,u=u*g+_*E,g===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[n]=o*m+h*u+l*f-c*d,e[n+1]=l*m+h*d+c*u-o*f,e[n+2]=c*m+h*f+o*d-l*u,e[n+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(r0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new N,r0=new Ji,Bs=class{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(qi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(qi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=qi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Yl.subVectors(this.max,zo),Ea.subVectors(e.a,zo),wa.subVectors(e.b,zo),Ta.subVectors(e.c,zo),ir.subVectors(wa,Ea),sr.subVectors(Ta,wa),Dr.subVectors(Ea,Ta);let n=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Dr.z,Dr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Dr.z,0,-Dr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Dr.y,Dr.x,0];return!qu(n,Ea,wa,Ta,Yl)||(n=[1,0,0,0,1,0,0,0,1],!qu(n,Ea,wa,Ta,Yl))?!1:(jl.crossVectors(ir,sr),n=[jl.x,jl.y,jl.z],qu(n,Ea,wa,Ta,Yl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},As=[new N,new N,new N,new N,new N,new N,new N,new N],qi=new N,ql=new Bs,Ea=new N,wa=new N,Ta=new N,ir=new N,sr=new N,Dr=new N,zo=new N,Yl=new N,jl=new N,Ur=new N;function qu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Ur.fromArray(t,r);let o=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),c=n.dot(Ur),h=i.dot(Ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rx=new Bs,Ho=new N,Yu=new N,Wn=class{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Rx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let n=Ho.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Yu)),this.expandByPoint(Ho.copy(e.center).sub(Yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rs=new N,ju=new N,Zl=new N,rr=new N,Zu=new N,Kl=new N,Ku=new N,Dc=class{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Rs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,n),Rs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){ju.copy(e).add(n).multiplyScalar(.5),Zl.copy(n).sub(e).normalize(),rr.copy(this.origin).sub(ju);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Zl),o=rr.dot(this.direction),l=-rr.dot(Zl),c=rr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ju).addScaledVector(Zl,d),f}intersectSphere(e,n){Rs.subVectors(e.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,n,i,s,r){Zu.subVectors(n,e),Kl.subVectors(i,e),Ku.crossVectors(Zu,Kl);let a=this.direction.dot(Ku),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rr.subVectors(this.origin,e);let l=o*this.direction.dot(Kl.crossVectors(rr,Kl));if(l<0)return null;let c=o*this.direction.dot(Zu.cross(rr));if(c<0||l+c>a)return null;let h=-o*rr.dot(Ku);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class t{constructor(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g)}set(e,n,i,s,r,a,o,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Aa.setFromMatrixColumn(e,0).length(),r=1/Aa.setFromMatrixColumn(e,1).length(),a=1/Aa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+m*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=m+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d+_*o,n[4]=m*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-m,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=m+f*o,n[1]=f+m*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;n[0]=l*h,n[4]=m*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=m*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+m,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cx,e,Px)}lookAt(e,n,i){let s=this.elements;return Mi.subVectors(e,n),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ar.crossVectors(i,Mi),ar.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ar.crossVectors(i,Mi)),ar.normalize(),Jl.crossVectors(Mi,ar),s[0]=ar.x,s[4]=Jl.x,s[8]=Mi.x,s[1]=ar.y,s[5]=Jl.y,s[9]=Mi.y,s[2]=ar.z,s[6]=Jl.z,s[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],v=i[7],E=i[11],L=i[15],C=s[0],R=s[4],W=s[8],b=s[12],w=s[1],j=s[5],J=s[9],fe=s[13],U=s[2],H=s[6],ee=s[10],re=s[14],se=s[3],ie=s[7],de=s[11],_e=s[15];return r[0]=a*C+o*w+l*U+c*se,r[4]=a*R+o*j+l*H+c*ie,r[8]=a*W+o*J+l*ee+c*de,r[12]=a*b+o*fe+l*re+c*_e,r[1]=h*C+u*w+d*U+f*se,r[5]=h*R+u*j+d*H+f*ie,r[9]=h*W+u*J+d*ee+f*de,r[13]=h*b+u*fe+d*re+f*_e,r[2]=m*C+_*w+g*U+p*se,r[6]=m*R+_*j+g*H+p*ie,r[10]=m*W+_*J+g*ee+p*de,r[14]=m*b+_*fe+g*re+p*_e,r[3]=M*C+v*w+E*U+L*se,r[7]=M*R+v*j+E*H+L*ie,r[11]=M*W+v*J+E*ee+L*de,r[15]=M*b+v*fe+E*re+L*_e,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+n*l*f-n*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+n*c*u-n*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-n*l*u+n*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],M=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,v=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,E=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,L=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,C=n*M+i*v+s*E+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=M*R,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*R,e[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,e[4]=v*R,e[5]=(h*g*r-m*d*r+m*s*f-n*g*f-h*s*p+n*d*p)*R,e[6]=(m*l*r-a*g*r-m*s*c+n*g*c+a*s*p-n*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-n*d*c-a*s*f+n*l*f)*R,e[8]=E*R,e[9]=(m*u*r-h*_*r-m*i*f+n*_*f+h*i*p-n*u*p)*R,e[10]=(a*_*r-m*o*r+m*i*c-n*_*c-a*i*p+n*o*p)*R,e[11]=(h*o*r-a*u*r-h*i*c+n*u*c+a*i*f-n*o*f)*R,e[12]=L*R,e[13]=(h*_*s-m*u*s+m*i*d-n*_*d-h*i*g+n*u*g)*R,e[14]=(m*o*s-a*_*s-m*i*l+n*_*l+a*i*g-n*o*g)*R,e[15]=(a*u*s-h*o*s+h*i*l-n*u*l-a*i*d+n*o*d)*R,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,M=l*c,v=l*h,E=l*u,L=i.x,C=i.y,R=i.z;return s[0]=(1-(_+p))*L,s[1]=(f+E)*L,s[2]=(m-v)*L,s[3]=0,s[4]=(f-E)*C,s[5]=(1-(d+p))*C,s[6]=(g+M)*C,s[7]=0,s[8]=(m+v)*R,s[9]=(g-M)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Aa.set(s[0],s[1],s[2]).length(),a=Aa.set(s[4],s[5],s[6]).length(),o=Aa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yi.copy(this);let c=1/r,h=1/a,u=1/o;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,n.setFromRotationMatrix(Yi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Us){let l=this.elements,c=2*r/(n-e),h=2*r/(i-s),u=(n+e)/(n-e),d=(i+s)/(i-s),f,m;if(o===Us)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pc)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Us){let l=this.elements,c=1/(n-e),h=1/(i-s),u=1/(a-r),d=(n+e)*c,f=(i+s)*h,m,_;if(o===Us)m=(a+r)*u,_=-2*u;else if(o===Pc)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Aa=new N,Yi=new cn,Cx=new N(0,0,0),Px=new N(1,1,1),ar=new N,Jl=new N,Mi=new N,a0=new cn,o0=new Ji,Uc=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Uc.DEFAULT_ORDER="XYZ";var Fc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lx=0,l0=new N,Ra=new Ji,Cs=new cn,Ql=new N,Go=new N,Ix=new N,Nx=new Ji,c0=new N(1,0,0),h0=new N(0,1,0),u0=new N(0,0,1),Dx={type:"added"},Ux={type:"removed"},Ln=class t extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new N,n=new Uc,i=new Ji,s=new N(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new cn},normalMatrix:{value:new At}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ra.setFromAxisAngle(e,n),this.quaternion.multiply(Ra),this}rotateOnWorldAxis(e,n){return Ra.setFromAxisAngle(e,n),this.quaternion.premultiply(Ra),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,n){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ql.copy(e):Ql.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Go,Ql,this.up):Cs.lookAt(Ql,Go,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),Ra.setFromRotationMatrix(Cs),this.quaternion.premultiply(Ra.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Dx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ux)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new N(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new N,Ps=new N,Ju=new N,Ls=new N,Ca=new N,Pa=new N,d0=new N,Qu=new N,ed=new N,td=new N,ec=!1,Hr=class t{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ji.subVectors(e,n),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ji.subVectors(s,n),Ps.subVectors(i,n),Ju.subVectors(e,n);let a=ji.dot(ji),o=ji.dot(Ps),l=ji.dot(Ju),c=Ps.dot(Ps),h=Ps.dot(Ju),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getUV(e,n,i,s,r,a,o,l){return ec===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ec=!0),this.getInterpolation(e,n,i,s,r,a,o,l)}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(a,Ls.y),l.addScaledVector(o,Ls.z),l)}static isFrontFacing(e,n,i,s){return ji.subVectors(i,n),Ps.subVectors(e,n),ji.cross(Ps).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),ji.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,s,r){return ec===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ec=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Ca.subVectors(s,i),Pa.subVectors(r,i),Qu.subVectors(e,i);let l=Ca.dot(Qu),c=Pa.dot(Qu);if(l<=0&&c<=0)return n.copy(i);ed.subVectors(e,s);let h=Ca.dot(ed),u=Pa.dot(ed);if(h>=0&&u<=h)return n.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Ca,a);td.subVectors(e,r);let f=Ca.dot(td),m=Pa.dot(td);if(m>=0&&f<=m)return n.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Pa,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return d0.subVectors(r,s),o=(u-h)/(u-h+(f-m)),n.copy(s).addScaledVector(d0,o);let p=1/(g+_+d);return a=_*p,o=d*p,n.copy(i).addScaledVector(Ca,a).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},tc={h:0,s:0,l:0};function nd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var De=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Xt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Xt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Xt.workingColorSpace){if(e=Sx(e,1),n=Hn(n,0,1),i=Hn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=nd(a,r,e+1/3),this.g=nd(a,r,e),this.b=nd(a,r,e-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(e,n=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yt){let i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}copyLinearToSRGB(e){return this.r=Wu(e.r),this.g=Wu(e.g),this.b=Wu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Xt.fromWorkingColorSpace(Jn.copy(this),e),Math.round(Hn(Jn.r*255,0,255))*65536+Math.round(Hn(Jn.g*255,0,255))*256+Math.round(Hn(Jn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Jn.copy(this),n);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Jn.copy(this),n),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Yt){Xt.fromWorkingColorSpace(Jn.copy(this),e);let n=Jn.r,i=Jn.g,s=Jn.b;return e!==Yt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+n,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(or),e.getHSL(tc);let i=Gu(or.h,tc.h,n),s=Gu(or.s,tc.s,n),r=Gu(or.l,tc.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new De;De.NAMES=dg;var Fx=0,us=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=$a,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=_d,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ec,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$a&&(i.blending=this.blending),this.side!==dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gd&&(i.blendSrc=this.blendSrc),this.blendDst!==_d&&(i.blendDst=this.blendDst),this.blendEquation!==kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ec&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ba&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ba&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ba&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xn=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Sn=new N,nc=new Se,bt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Md,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=cr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nc.fromBufferAttribute(this,n),nc.applyMatrix3(e),this.setXY(n,nc.x,nc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix3(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ds(n,this.array)),n}setX(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ds(n,this.array)),n}setY(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ds(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ds(n,this.array)),n}setW(e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Md&&(e.usage=this.usage),e}};var Oc=class extends bt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Bc=class extends bt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rt=class extends bt{constructor(e,n,i){super(new Float32Array(e),n,i)}};var Ox=0,Ii=new cn,id=new Ln,La=new N,bi=new Bs,Vo=new Bs,On=new N,Qt=class t extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ug(e)?Bc:Oc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,n,i){return Ii.makeTranslation(e,n,i),this.applyMatrix4(Ii),this}scale(e,n,i){return Ii.makeScale(e,n,i),this.applyMatrix4(Ii),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(La).negate(),this.translate(La.x,La.y,La.z),this}setFromPoints(e){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Rt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Vo.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(bi.min,Vo.min),bi.expandByPoint(On),On.addVectors(bi.max,Vo.max),bi.expandByPoint(On)):(bi.expandByPoint(Vo.min),bi.expandByPoint(Vo.max))}bi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(On));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(La.fromBufferAttribute(e,c),On.add(La)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=n.position.array,r=n.normal.array,a=n.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new N,h[w]=new N;let u=new N,d=new N,f=new N,m=new Se,_=new Se,g=new Se,p=new N,M=new N;function v(w,j,J){u.fromArray(s,w*3),d.fromArray(s,j*3),f.fromArray(s,J*3),m.fromArray(a,w*2),_.fromArray(a,j*2),g.fromArray(a,J*2),d.sub(u),f.sub(u),_.sub(m),g.sub(m);let fe=1/(_.x*g.y-g.x*_.y);isFinite(fe)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-_.y).multiplyScalar(fe),M.copy(f).multiplyScalar(_.x).addScaledVector(d,-g.x).multiplyScalar(fe),c[w].add(p),c[j].add(p),c[J].add(p),h[w].add(M),h[j].add(M),h[J].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let w=0,j=E.length;w<j;++w){let J=E[w],fe=J.start,U=J.count;for(let H=fe,ee=fe+U;H<ee;H+=3)v(i[H+0],i[H+1],i[H+2])}let L=new N,C=new N,R=new N,W=new N;function b(w){R.fromArray(r,w*3),W.copy(R);let j=c[w];L.copy(j),L.sub(R.multiplyScalar(R.dot(j))).normalize(),C.crossVectors(W,j);let fe=C.dot(h[w])<0?-1:1;l[w*4]=L.x,l[w*4+1]=L.y,l[w*4+2]=L.z,l[w*4+3]=fe}for(let w=0,j=E.length;w<j;++w){let J=E[w],fe=J.start,U=J.count;for(let H=fe,ee=fe+U;H<ee;H+=3)b(i[H+0]),b(i[H+1]),b(i[H+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)On.fromBufferAttribute(e,n),On.normalize(),e.setXYZ(n,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},f0=new cn,Fr=new Dc,ic=new Wn,p0=new N,Ia=new N,Na=new N,Da=new N,sd=new N,sc=new N,rc=new Se,ac=new Se,oc=new Se,m0=new N,g0=new N,_0=new N,lc=new N,cc=new N,jt=class extends Ln{constructor(e=new Qt,n=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(sd.fromBufferAttribute(u,e),a?sc.addScaledVector(sd,h):sc.addScaledVector(sd.sub(n),h))}n.add(sc)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(ic.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ic,p0)===null||Fr.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(f0.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(f0),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Fr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,L=v;E<L;E+=3){let C=o.getX(E),R=o.getX(E+1),W=o.getX(E+2);s=hc(this,p,e,i,c,h,u,C,R,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=o.getX(g),v=o.getX(g+1),E=o.getX(g+2);s=hc(this,a,e,i,c,h,u,M,v,E),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,L=v;E<L;E+=3){let C=E,R=E+1,W=E+2;s=hc(this,p,e,i,c,h,u,C,R,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=g,v=g+1,E=g+2;s=hc(this,a,e,i,c,h,u,M,v,E),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Bx(t,e,n,i,s,r,a,o){let l;if(e.side===ui?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===dr,o),l===null)return null;cc.copy(o),cc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(cc);return c<n.near||c>n.far?null:{distance:c,point:cc.clone(),object:t}}function hc(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Ia),t.getVertexPosition(l,Na),t.getVertexPosition(c,Da);let h=Bx(t,e,n,i,Ia,Na,Da,lc);if(h){s&&(rc.fromBufferAttribute(s,o),ac.fromBufferAttribute(s,l),oc.fromBufferAttribute(s,c),h.uv=Hr.getInterpolation(lc,Ia,Na,Da,rc,ac,oc,new Se)),r&&(rc.fromBufferAttribute(r,o),ac.fromBufferAttribute(r,l),oc.fromBufferAttribute(r,c),h.uv1=Hr.getInterpolation(lc,Ia,Na,Da,rc,ac,oc,new Se),h.uv2=h.uv1),a&&(m0.fromBufferAttribute(a,o),g0.fromBufferAttribute(a,l),_0.fromBufferAttribute(a,c),h.normal=Hr.getInterpolation(lc,Ia,Na,Da,m0,g0,_0,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Hr.getNormal(Ia,Na,Da,u.normal),h.face=u}return h}var il=class t extends Qt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,n,e,a,r,0),m("z","y","x",1,-1,i,n,-e,a,r,1),m("x","z","y",1,1,e,i,n,s,a,2),m("x","z","y",1,-1,e,i,-n,s,a,3),m("x","y","z",1,-1,e,n,i,s,r,4),m("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function m(_,g,p,M,v,E,L,C,R,W,b){let w=E/R,j=L/W,J=E/2,fe=L/2,U=C/2,H=R+1,ee=W+1,re=0,se=0,ie=new N;for(let de=0;de<ee;de++){let _e=de*j-fe;for(let Ce=0;Ce<H;Ce++){let Y=Ce*w-J;ie[_]=Y*M,ie[g]=_e*v,ie[p]=U,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[p]=C>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ce/R),u.push(1-de/W),re+=1}}for(let de=0;de<W;de++)for(let _e=0;_e<R;_e++){let Ce=d+_e+H*de,Y=d+_e+H*(de+1),ue=d+(_e+1)+H*(de+1),Pe=d+(_e+1)+H*de;l.push(Ce,Y,Pe),l.push(Y,ue,Pe),se+=6}o.addGroup(f,se,b),f+=se,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ja(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function ii(t){let e={};for(let n=0;n<t.length;n++){let i=Ja(t[n]);for(let s in i)e[s]=i[s]}return e}function kx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function fg(t){return t.getRenderTarget()===null?t.outputColorSpace:Xt.workingColorSpace}var _r={clone:Ja,merge:ii},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ja(e.uniforms),this.uniformsGroups=kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},kc=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Us}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=class extends kc{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Sd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sd*2*Math.atan(Math.tan(Hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Hu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ua=-90,Fa=1,Ad=class extends Ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Ua,Fa,e,n);s.layers=this.layers,this.add(s);let r=new Gn(Ua,Fa,e,n);r.layers=this.layers,this.add(r);let a=new Gn(Ua,Fa,e,n);a.layers=this.layers,this.add(a);let o=new Gn(Ua,Fa,e,n);o.layers=this.layers,this.add(o);let l=new Gn(Ua,Fa,e,n);l.layers=this.layers,this.add(l);let c=new Gn(Ua,Fa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},zc=class extends Ei{constructor(e,n,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:ja,super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rd=class extends ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(jo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Wr?Yt:Di),this.texture=new zc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ni}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new il(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ja(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:hs});r.uniforms.tEquirect.value=n;let a=new jt(s,r),o=n.minFilter;return n.minFilter===tl&&(n.minFilter=Ni),new Ad(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},rd=new N,Gx=new N,Vx=new At,Ns=class{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=rd.subVectors(i,n).cross(Gx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(rd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Vx.getNormalMatrix(e),s=this.coplanarPoint(rd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new Wn,uc=new N,sl=class{constructor(e=new Ns,n=new Ns,i=new Ns,s=new Ns,r=new Ns,a=new Ns){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Us){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],v=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,g-f,E-p).normalize(),i[1].setComponents(l+r,d+c,g+f,E+p).normalize(),i[2].setComponents(l+a,d+h,g+m,E+M).normalize(),i[3].setComponents(l-a,d-h,g-m,E-M).normalize(),i[4].setComponents(l-o,d-u,g-_,E-v).normalize(),n===Us)i[5].setComponents(l+o,d+u,g+_,E+v).normalize();else if(n===Pc)i[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(uc.x=s.normal.x>0?e.max.x:e.min.x,uc.y=s.normal.y>0?e.max.y:e.min.y,uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pg(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Wx(t,e){let n=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,m=t.createBuffer();t.bindBuffer(h,m),t.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,m=h.updateRanges;if(t.bindBuffer(u,c),f.count===-1&&m.length===0&&t.bufferSubData(u,0,d),m.length!==0){for(let _=0,g=m.length;_<g;_++){let p=m[_];n?t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(n?t.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):t.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var ds=class t extends Qt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=n/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let M=p*d-a;for(let v=0;v<c;v++){let E=v*u-r;m.push(E,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,E=M+c*(p+1),L=M+1+c*(p+1),C=M+1+c*p;f.push(v,E,C),f.push(E,L,C)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,py=`#define PI 3.141592653589793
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
} // validated`,my=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gy=`vec3 transformedNormal = objectNormal;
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
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",by=`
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
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ly=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iy=`#ifdef USE_GRADIENTMAP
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
}`,Ny=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oy=`uniform bool receiveShadow;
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
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vy=`PhysicalMaterial material;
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
#endif`,Wy=`struct PhysicalMaterial {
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
}`,Xy=`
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ky=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sM=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rM=`#ifdef USE_MORPHNORMALS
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
#endif`,aM=`#ifdef USE_MORPHTARGETS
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
#endif`,oM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fM=`#ifdef USE_NORMALMAP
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
#endif`,pM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_M=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CM=`float getShadowMask() {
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
}`,PM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LM=`#ifdef USE_SKINNING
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
#endif`,IM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,DM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`#include <common>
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
}`,KM=`#if DEPTH_PACKING == 3200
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
}`,JM=`#define DISTANCE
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
}`,QM=`#define DISTANCE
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
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`uniform float scale;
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
}`,i3=`uniform vec3 diffuse;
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
}`,s3=`#include <common>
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
}`,r3=`uniform vec3 diffuse;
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
}`,a3=`#define LAMBERT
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
}`,o3=`#define LAMBERT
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
}`,l3=`#define MATCAP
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
}`,c3=`#define MATCAP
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
}`,h3=`#define NORMAL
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
}`,u3=`#define NORMAL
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
}`,d3=`#define PHONG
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
}`,f3=`#define PHONG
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
}`,p3=`#define STANDARD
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
}`,m3=`#define STANDARD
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
}`,g3=`#define TOON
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
}`,_3=`#define TOON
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
}`,v3=`uniform float size;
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
}`,x3=`uniform vec3 diffuse;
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
}`,y3=`#include <common>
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
}`,M3=`uniform vec3 color;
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
}`,b3=`uniform float rotation;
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
}`,S3=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Xx,alphahash_pars_fragment:$x,alphamap_fragment:qx,alphamap_pars_fragment:Yx,alphatest_fragment:jx,alphatest_pars_fragment:Zx,aomap_fragment:Kx,aomap_pars_fragment:Jx,batching_pars_vertex:Qx,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:sy,bumpmap_pars_fragment:ry,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:hy,color_pars_fragment:uy,color_pars_vertex:dy,color_vertex:fy,common:py,cube_uv_reflection_fragment:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:_y,displacementmap_vertex:vy,emissivemap_fragment:xy,emissivemap_pars_fragment:yy,colorspace_fragment:My,colorspace_pars_fragment:by,envmap_fragment:Sy,envmap_common_pars_fragment:Ey,envmap_pars_fragment:wy,envmap_pars_vertex:Ty,envmap_physical_pars_fragment:By,envmap_vertex:Ay,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Py,fog_pars_fragment:Ly,gradientmap_pars_fragment:Iy,lightmap_fragment:Ny,lightmap_pars_fragment:Dy,lights_lambert_fragment:Uy,lights_lambert_pars_fragment:Fy,lights_pars_begin:Oy,lights_toon_fragment:ky,lights_toon_pars_fragment:zy,lights_phong_fragment:Hy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Vy,lights_physical_pars_fragment:Wy,lights_fragment_begin:Xy,lights_fragment_maps:$y,lights_fragment_end:qy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:jy,logdepthbuf_pars_vertex:Zy,logdepthbuf_vertex:Ky,map_fragment:Jy,map_pars_fragment:Qy,map_particle_fragment:eM,map_particle_pars_fragment:tM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphcolor_vertex:sM,morphnormal_vertex:rM,morphtarget_pars_vertex:aM,morphtarget_vertex:oM,normal_fragment_begin:lM,normal_fragment_maps:cM,normal_pars_fragment:hM,normal_pars_vertex:uM,normal_vertex:dM,normalmap_pars_fragment:fM,clearcoat_normal_fragment_begin:pM,clearcoat_normal_fragment_maps:mM,clearcoat_pars_fragment:gM,iridescence_pars_fragment:_M,opaque_fragment:vM,packing:xM,premultiplied_alpha_fragment:yM,project_vertex:MM,dithering_fragment:bM,dithering_pars_fragment:SM,roughnessmap_fragment:EM,roughnessmap_pars_fragment:wM,shadowmap_pars_fragment:TM,shadowmap_pars_vertex:AM,shadowmap_vertex:RM,shadowmask_pars_fragment:CM,skinbase_vertex:PM,skinning_pars_vertex:LM,skinning_vertex:IM,skinnormal_vertex:NM,specularmap_fragment:DM,specularmap_pars_fragment:UM,tonemapping_fragment:FM,tonemapping_pars_fragment:OM,transmission_fragment:BM,transmission_pars_fragment:kM,uv_pars_fragment:zM,uv_pars_vertex:HM,uv_vertex:GM,worldpos_vertex:VM,background_vert:WM,background_frag:XM,backgroundCube_vert:$M,backgroundCube_frag:qM,cube_vert:YM,cube_frag:jM,depth_vert:ZM,depth_frag:KM,distanceRGBA_vert:JM,distanceRGBA_frag:QM,equirect_vert:e3,equirect_frag:t3,linedashed_vert:n3,linedashed_frag:i3,meshbasic_vert:s3,meshbasic_frag:r3,meshlambert_vert:a3,meshlambert_frag:o3,meshmatcap_vert:l3,meshmatcap_frag:c3,meshnormal_vert:h3,meshnormal_frag:u3,meshphong_vert:d3,meshphong_frag:f3,meshphysical_vert:p3,meshphysical_frag:m3,meshtoon_vert:g3,meshtoon_frag:_3,points_vert:v3,points_frag:x3,shadow_vert:y3,shadow_frag:M3,sprite_vert:b3,sprite_frag:S3},Ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},cs={basic:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ii([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ii([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ii([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ii([Ae.points,Ae.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ii([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ii([Ae.common,Ae.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ii([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ii([Ae.sprite,Ae.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:ii([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:ii([Ae.lights,Ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};cs.physical={uniforms:ii([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var dc={r:0,b:0,g:0};function E3(t,e,n,i,s,r,a){let o=new De(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(g,p){let M=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?n:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),M=!0);let E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||M)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),v&&(v.isCubeTexture||v.mapping===rh)?(h===void 0&&(h=new jt(new il(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ja(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Xt.getTransfer(v.colorSpace)!==Kt,(u!==v||d!==v.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new ds(2,2),new en({name:"BackgroundMaterial",uniforms:Ja(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,p){g.getRGB(dc,fg(t)),i.buffers.color.setClear(dc.r,dc.g,dc.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:m}}function w3(t,e,n,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(U,H,ee,re,se){let ie=!1;if(a){let de=_(re,ee,H);c!==de&&(c=de,f(c.object)),ie=p(U,re,ee,se),ie&&M(U,re,ee,se)}else{let de=H.wireframe===!0;(c.geometry!==re.id||c.program!==ee.id||c.wireframe!==de)&&(c.geometry=re.id,c.program=ee.id,c.wireframe=de,ie=!0)}se!==null&&n.update(se,t.ELEMENT_ARRAY_BUFFER),(ie||h)&&(h=!1,W(U,H,ee,re),se!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(se).buffer))}function d(){return i.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?t.bindVertexArray(U):r.bindVertexArrayOES(U)}function m(U){return i.isWebGL2?t.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,H,ee){let re=ee.wireframe===!0,se=o[U.id];se===void 0&&(se={},o[U.id]=se);let ie=se[H.id];ie===void 0&&(ie={},se[H.id]=ie);let de=ie[re];return de===void 0&&(de=g(d()),ie[re]=de),de}function g(U){let H=[],ee=[],re=[];for(let se=0;se<s;se++)H[se]=0,ee[se]=0,re[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ee,attributeDivisors:re,object:U,attributes:{},index:null}}function p(U,H,ee,re){let se=c.attributes,ie=H.attributes,de=0,_e=ee.getAttributes();for(let Ce in _e)if(_e[Ce].location>=0){let ue=se[Ce],Pe=ie[Ce];if(Pe===void 0&&(Ce==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),Ce==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),ue===void 0||ue.attribute!==Pe||Pe&&ue.data!==Pe.data)return!0;de++}return c.attributesNum!==de||c.index!==re}function M(U,H,ee,re){let se={},ie=H.attributes,de=0,_e=ee.getAttributes();for(let Ce in _e)if(_e[Ce].location>=0){let ue=ie[Ce];ue===void 0&&(Ce==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),Ce==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor));let Pe={};Pe.attribute=ue,ue&&ue.data&&(Pe.data=ue.data),se[Ce]=Pe,de++}c.attributes=se,c.attributesNum=de,c.index=re}function v(){let U=c.newAttributes;for(let H=0,ee=U.length;H<ee;H++)U[H]=0}function E(U){L(U,0)}function L(U,H){let ee=c.newAttributes,re=c.enabledAttributes,se=c.attributeDivisors;ee[U]=1,re[U]===0&&(t.enableVertexAttribArray(U),re[U]=1),se[U]!==H&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,H),se[U]=H)}function C(){let U=c.newAttributes,H=c.enabledAttributes;for(let ee=0,re=H.length;ee<re;ee++)H[ee]!==U[ee]&&(t.disableVertexAttribArray(ee),H[ee]=0)}function R(U,H,ee,re,se,ie,de){de===!0?t.vertexAttribIPointer(U,H,ee,se,ie):t.vertexAttribPointer(U,H,ee,re,se,ie)}function W(U,H,ee,re){if(i.isWebGL2===!1&&(U.isInstancedMesh||re.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let se=re.attributes,ie=ee.getAttributes(),de=H.defaultAttributeValues;for(let _e in ie){let Ce=ie[_e];if(Ce.location>=0){let Y=se[_e];if(Y===void 0&&(_e==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),_e==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let ue=Y.normalized,Pe=Y.itemSize,He=n.get(Y);if(He===void 0)continue;let qe=He.buffer,P=He.type,ae=He.bytesPerElement,F=i.isWebGL2===!0&&(P===t.INT||P===t.UNSIGNED_INT||Y.gpuType===ng);if(Y.isInterleavedBufferAttribute){let z=Y.data,y=z.stride,oe=Y.offset;if(z.isInstancedInterleavedBuffer){for(let Q=0;Q<Ce.locationSize;Q++)L(Ce.location+Q,z.meshPerAttribute);U.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<Ce.locationSize;Q++)E(Ce.location+Q);t.bindBuffer(t.ARRAY_BUFFER,qe);for(let Q=0;Q<Ce.locationSize;Q++)R(Ce.location+Q,Pe/Ce.locationSize,P,ue,y*ae,(oe+Pe/Ce.locationSize*Q)*ae,F)}else{if(Y.isInstancedBufferAttribute){for(let z=0;z<Ce.locationSize;z++)L(Ce.location+z,Y.meshPerAttribute);U.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let z=0;z<Ce.locationSize;z++)E(Ce.location+z);t.bindBuffer(t.ARRAY_BUFFER,qe);for(let z=0;z<Ce.locationSize;z++)R(Ce.location+z,Pe/Ce.locationSize,P,ue,Pe*ae,Pe/Ce.locationSize*z*ae,F)}}else if(de!==void 0){let ue=de[_e];if(ue!==void 0)switch(ue.length){case 2:t.vertexAttrib2fv(Ce.location,ue);break;case 3:t.vertexAttrib3fv(Ce.location,ue);break;case 4:t.vertexAttrib4fv(Ce.location,ue);break;default:t.vertexAttrib1fv(Ce.location,ue)}}}}C()}function b(){J();for(let U in o){let H=o[U];for(let ee in H){let re=H[ee];for(let se in re)m(re[se].object),delete re[se];delete H[ee]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let H=o[U.id];for(let ee in H){let re=H[ee];for(let se in re)m(re[se].object),delete re[se];delete H[ee]}delete o[U.id]}function j(U){for(let H in o){let ee=o[H];if(ee[U.id]===void 0)continue;let re=ee[U.id];for(let se in re)m(re[se].object),delete re[se];delete ee[U.id]}}function J(){fe(),h=!0,c!==l&&(c=l,f(c.object))}function fe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:J,resetDefaultState:fe,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:j,initAttributes:v,enableAttribute:E,disableUnusedAttributes:C}}function T3(t,e,n,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){t.drawArrays(r,h,u),n.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,m;if(s)f=t,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,d),n.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];n.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function A3(t,e,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",o=n.precision!==void 0?n.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),p=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,E=a||e.has("OES_texture_float"),L=v&&E,C=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:E,floatVertexTextures:L,maxSamples:C}}function R3(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Ns,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,v=M*4,E=p.clippingState||null;l.value=E,E=h(m,d,v,f);for(let L=0;L!==v;++L)E[L]=n[L];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,E=f;v!==_;++v,E+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function C3(t){let e=new WeakMap;function n(a,o){return o===vd?a.mapping=ja:o===xd&&(a.mapping=Za),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===vd||o===xd)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rd(l.height/2);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qa=class extends kc{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Va=4,v0=[.125,.215,.35,.446,.526,.582],zr=20,ad=new Qa,x0=new De,od=null,ld=0,cd=0,Br=(1+Math.sqrt(5))/2,Oa=1/Br,y0=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Br,Oa),new N(0,Br,-Oa),new N(Oa,0,Br),new N(-Oa,0,Br),new N(Br,Oa,0),new N(-Br,Oa,0)],Hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){od=this._renderer.getRenderTarget(),ld=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(od,ld,cd),e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ja||e.mapping===Za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),od=this._renderer.getRenderTarget(),ld=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Ki,format:Zi,colorSpace:Os,depthBuffer:!1},s=M0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P3(r)),this._blurMaterial=L3(r,e,n)}return s}_compileMaterial(e){let n=new jt(this._lodPlanes[0],e);this._renderer.compile(n,ad)}_sceneToCubeUV(e,n,i,s){let o=new Gn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(x0),h.toneMapping=hr,h.autoClear=!1;let f=new Xn({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),m=new jt(new il,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(x0),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;fc(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===ja||e.mapping===Za;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;fc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,ad)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=y0[(s-1)%y0.length];this._blur(e,s-1,s,r,a)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zr-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):zr;g>zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zr}`);let p=[],M=0;for(let R=0;R<zr;++R){let W=R/_,b=Math.exp(-W*W/2);p.push(b),R===0?M+=b:R<g&&(M+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let E=this._sizeLods[s],L=3*E*(s>v-Va?s-v+Va:0),C=4*(this._cubeSize-E);fc(n,L,C,3*E,2*E),l.setRenderTarget(n),l.render(u,ad)}};function P3(t){let e=[],n=[],i=[],s=t,r=t-Va+1+v0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Va?l=v0[a-t+Va-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),v=new Float32Array(g*m*f),E=new Float32Array(p*m*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,W=C>2?0:-1,b=[R,W,0,R+2/3,W,0,R+2/3,W+1,0,R,W,0,R+2/3,W+1,0,R,W+1,0];M.set(b,_*m*C),v.set(d,g*m*C);let w=[C,C,C,C,C,C];E.set(w,p*m*C)}let L=new Qt;L.setAttribute("position",new bt(M,_)),L.setAttribute("uv",new bt(v,g)),L.setAttribute("faceIndex",new bt(E,p)),e.push(L),s>Va&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function M0(t,e,n){let i=new ri(t,e,n);return i.texture.mapping=rh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function L3(t,e,n){let i=new Float32Array(zr),s=new N(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function b0(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function S0(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function I3(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===vd||l===xd,h=l===ja||l===Za;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return n===null&&(n=new Hc(t)),u=c?n.fromEquirectangular(o,u):n.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new Hc(t));let d=c?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function N3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D3(t,e,n,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],t.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],t.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,E=M.length;v<E;v+=3){let L=M[v+0],C=M[v+1],R=M[v+2];d.push(L,C,C,R,R,L)}}else if(m!==void 0){let M=m.array;_=m.version;for(let v=0,E=M.length/3-1;v<E;v+=3){let L=v+0,C=v+1,R=v+2;d.push(L,C,C,R,R,L)}}else return;let g=new(ug(d)?Bc:Oc)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function U3(t,e,n,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,m){t.drawElements(r,m,o,f*l),n.update(m,r,1)}function u(f,m,_){if(_===0)return;let g,p;if(s)g=t,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,f*l,_),n.update(m,r,_)}function d(f,m,_){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<_;p++)this.render(f[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,f,0,_);let p=0;for(let M=0;M<_;M++)p+=m[M];n.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function F3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function O3(t,e){return t[0]-e[0]}function B3(t,e){return Math.abs(e[1])-Math.abs(t[1])}function k3(t,e,n){let i={},s=new Float32Array(8),r=new WeakMap,a=new Bn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==m){let U=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],W=0;M===!0&&(W=1),v===!0&&(W=2),E===!0&&(W=3);let b=h.attributes.position.count*W,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let j=new Float32Array(b*w*4*m),J=new Nc(j,b,w,m);J.type=cr,J.needsUpdate=!0;let fe=W*4;for(let H=0;H<m;H++){let ee=L[H],re=C[H],se=R[H],ie=b*w*4*H;for(let de=0;de<ee.count;de++){let _e=de*fe;M===!0&&(a.fromBufferAttribute(ee,de),j[ie+_e+0]=a.x,j[ie+_e+1]=a.y,j[ie+_e+2]=a.z,j[ie+_e+3]=0),v===!0&&(a.fromBufferAttribute(re,de),j[ie+_e+4]=a.x,j[ie+_e+5]=a.y,j[ie+_e+6]=a.z,j[ie+_e+7]=0),E===!0&&(a.fromBufferAttribute(se,de),j[ie+_e+8]=a.x,j[ie+_e+9]=a.y,j[ie+_e+10]=a.z,j[ie+_e+11]=se.itemSize===4?a.w:1)}}_={count:m,texture:J,size:new Se(b,w)},r.set(h,_),h.addEventListener("dispose",U)}let g=0;for(let M=0;M<d.length;M++)g+=d[M];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(t,"morphTargetBaseInfluence",p),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,m=i[h.id];if(m===void 0||m.length!==f){m=[];for(let v=0;v<f;v++)m[v]=[v,0];i[h.id]=m}for(let v=0;v<f;v++){let E=m[v];E[0]=v,E[1]=d[v]}m.sort(B3);for(let v=0;v<8;v++)v<f&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(O3);let _=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let E=o[v],L=E[0],C=E[1];L!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+v)!==_[L]&&h.setAttribute("morphTarget"+v,_[L]),g&&h.getAttribute("morphNormal"+v)!==g[L]&&h.setAttribute("morphNormal"+v,g[L]),s[v]=C,p+=C):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let M=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(t,"morphTargetBaseInfluence",M),u.getUniforms().setValue(t,"morphTargetInfluences",s)}}return{update:l}}function z3(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var Gc=class extends Ei{constructor(e,n,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Vr,h!==Vr&&h!==Ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vr&&(i=lr),i===void 0&&h===Ka&&(i=Gr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},mg=new Ei,gg=new Gc(1,1);gg.compareFunction=hg;var _g=new Nc,vg=new Td,xg=new zc,E0=[],w0=[],T0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function ro(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=E0[s];if(r===void 0&&(r=new Float32Array(s),E0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function In(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Nn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function lh(t,e){let n=w0[e];n===void 0&&(n=new Int32Array(e),w0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function H3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function G3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;t.uniform2fv(this.addr,e),Nn(n,e)}}function V3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(In(n,e))return;t.uniform3fv(this.addr,e),Nn(n,e)}}function W3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;t.uniform4fv(this.addr,e),Nn(n,e)}}function X3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(In(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Nn(n,e)}else{if(In(n,i))return;R0.set(i),t.uniformMatrix2fv(this.addr,!1,R0),Nn(n,i)}}function $3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(In(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Nn(n,e)}else{if(In(n,i))return;A0.set(i),t.uniformMatrix3fv(this.addr,!1,A0),Nn(n,i)}}function q3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(In(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Nn(n,e)}else{if(In(n,i))return;T0.set(i),t.uniformMatrix4fv(this.addr,!1,T0),Nn(n,i)}}function Y3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function j3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;t.uniform2iv(this.addr,e),Nn(n,e)}}function Z3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(In(n,e))return;t.uniform3iv(this.addr,e),Nn(n,e)}}function K3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;t.uniform4iv(this.addr,e),Nn(n,e)}}function J3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Q3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;t.uniform2uiv(this.addr,e),Nn(n,e)}}function eb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(In(n,e))return;t.uniform3uiv(this.addr,e),Nn(n,e)}}function tb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;t.uniform4uiv(this.addr,e),Nn(n,e)}}function nb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r=this.type===t.SAMPLER_2D_SHADOW?gg:mg;n.setTexture2D(e||r,s)}function ib(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||vg,s)}function sb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||xg,s)}function rb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||_g,s)}function ab(t){switch(t){case 5126:return H3;case 35664:return G3;case 35665:return V3;case 35666:return W3;case 35674:return X3;case 35675:return $3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return j3;case 35668:case 35672:return Z3;case 35669:case 35673:return K3;case 5125:return J3;case 36294:return Q3;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return rb}}function ob(t,e){t.uniform1fv(this.addr,e)}function lb(t,e){let n=ro(e,this.size,2);t.uniform2fv(this.addr,n)}function cb(t,e){let n=ro(e,this.size,3);t.uniform3fv(this.addr,n)}function hb(t,e){let n=ro(e,this.size,4);t.uniform4fv(this.addr,n)}function ub(t,e){let n=ro(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function db(t,e){let n=ro(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function fb(t,e){let n=ro(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function pb(t,e){t.uniform1iv(this.addr,e)}function mb(t,e){t.uniform2iv(this.addr,e)}function gb(t,e){t.uniform3iv(this.addr,e)}function _b(t,e){t.uniform4iv(this.addr,e)}function vb(t,e){t.uniform1uiv(this.addr,e)}function xb(t,e){t.uniform2uiv(this.addr,e)}function yb(t,e){t.uniform3uiv(this.addr,e)}function Mb(t,e){t.uniform4uiv(this.addr,e)}function bb(t,e,n){let i=this.cache,s=e.length,r=lh(n,s);In(i,r)||(t.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||mg,r[a])}function Sb(t,e,n){let i=this.cache,s=e.length,r=lh(n,s);In(i,r)||(t.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||vg,r[a])}function Eb(t,e,n){let i=this.cache,s=e.length,r=lh(n,s);In(i,r)||(t.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||xg,r[a])}function wb(t,e,n){let i=this.cache,s=e.length,r=lh(n,s);In(i,r)||(t.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||_g,r[a])}function Tb(t){switch(t){case 5126:return ob;case 35664:return lb;case 35665:return cb;case 35666:return hb;case 35674:return ub;case 35675:return db;case 35676:return fb;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return _b;case 5125:return vb;case 36294:return xb;case 36295:return yb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Sb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return wb}}var Cd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ab(n.type)}},Pd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Tb(n.type)}},Ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;function C0(t,e){t.seq.push(e),t.map[e.id]=e}function Ab(t,e,n){let i=t.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),a=hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){C0(n,c===void 0?new Cd(o,t,e):new Pd(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new Ld(o),C0(n,u)),n=u}}}var Ya=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);Ab(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function P0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Rb=37297,Cb=0;function Pb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function Lb(t){let e=Xt.getPrimaries(Xt.workingColorSpace),n=Xt.getPrimaries(t),i;switch(e===n?i="":e===Cc&&n===Rc?i="LinearDisplayP3ToLinearSRGB":e===Rc&&n===Cc&&(i="LinearSRGBToLinearDisplayP3"),t){case Os:case ah:return[i,"LinearTransferOETF"];case Yt:case gf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function L0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Pb(t.getShaderSource(e),a)}else return s}function Ib(t,e){let n=Lb(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Nb(t,e){let n;switch(e){case hf:n="Linear";break;case uf:n="Reinhard";break;case df:n="OptimizedCineon";break;case Kr:n="ACESFilmic";break;case ff:n="AgX";break;case ix:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Db(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Wa).join(`
`)}function Ub(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Wa).join(`
`)}function Fb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ob(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Wa(t){return t!==""}function I0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function N0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(t){return t.replace(Bb,zb)}var kb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zb(t,e){let n=Et[e];if(n===void 0){let i=kb.get(e);if(i!==void 0)n=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Id(n)}var Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(t){return t.replace(Hb,Gb)}function Gb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vb(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===eg?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===L2?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Is&&(e="SHADOWMAP_TYPE_VSM"),e}function Wb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ja:case Za:e="ENVMAP_TYPE_CUBE";break;case rh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xb(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Za&&(e="ENVMAP_MODE_REFRACTION"),e}function $b(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case cf:e="ENVMAP_BLENDING_MULTIPLY";break;case tx:e="ENVMAP_BLENDING_MIX";break;case nx:e="ENVMAP_BLENDING_ADD";break}return e}function qb(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Yb(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Vb(n),c=Wb(n),h=Xb(n),u=$b(n),d=qb(n),f=n.isWebGL2?"":Db(n),m=Ub(n),_=Fb(r),g=s.createProgram(),p,M,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Wa).join(`
`),p.length>0&&(p+=`
`),M=[f,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Wa).join(`
`),M.length>0&&(M+=`
`)):(p=[U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),M=[f,U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?Et.tonemapping_pars_fragment:"",n.toneMapping!==hr?Nb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Ib("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Id(a),a=I0(a,n),a=N0(a,n),o=Id(o),o=I0(o,n),o=N0(o,n),a=D0(a),o=D0(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===e0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===e0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let E=v+p+a,L=v+M+o,C=P0(s,s.VERTEX_SHADER,E),R=P0(s,s.FRAGMENT_SHADER,L);s.attachShader(g,C),s.attachShader(g,R),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function W(J){if(t.debug.checkShaderErrors){let fe=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(R).trim(),ee=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ee=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,C,R);else{let se=L0(s,C,"vertex"),ie=L0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+fe+`
`+se+`
`+ie)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(U===""||H==="")&&(re=!1);re&&(J.diagnostics={runnable:ee,programLog:fe,vertexShader:{log:U,prefix:p},fragmentShader:{log:H,prefix:M}})}s.deleteShader(C),s.deleteShader(R),b=new Ya(s,g),w=Ob(s,g)}let b;this.getUniforms=function(){return b===void 0&&W(this),b};let w;this.getAttributes=function(){return w===void 0&&W(this),w};let j=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(g,Rb)),j},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=R,this}var jb=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Dd(e),n.set(e,i)),i}},Dd=class{constructor(e){this.id=jb++,this.code=e,this.usedTimes=0}};function Zb(t,e,n,i,s,r,a){let o=new Fc,l=new Nd,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function g(b,w,j,J,fe){let U=J.fog,H=fe.geometry,ee=b.isMeshStandardMaterial?J.environment:null,re=(b.isMeshStandardMaterial?n:e).get(b.envMap||ee),se=re&&re.mapping===rh?re.image.height:null,ie=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let de=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_e=de!==void 0?de.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let Y,ue,Pe,He;if(ie){let Ye=cs[ie];Y=Ye.vertexShader,ue=Ye.fragmentShader}else Y=b.vertexShader,ue=b.fragmentShader,l.update(b),Pe=l.getVertexShaderID(b),He=l.getFragmentShaderID(b);let qe=t.getRenderTarget(),P=fe.isInstancedMesh===!0,ae=fe.isBatchedMesh===!0,F=!!b.map,z=!!b.matcap,y=!!re,oe=!!b.aoMap,Q=!!b.lightMap,ge=!!b.bumpMap,xe=!!b.normalMap,dt=!!b.displacementMap,it=!!b.emissiveMap,T=!!b.metalnessMap,x=!!b.roughnessMap,$=b.anisotropy>0,me=b.clearcoat>0,pe=b.iridescence>0,le=b.sheen>0,Xe=b.transmission>0,Re=$&&!!b.anisotropyMap,Fe=me&&!!b.clearcoatMap,nt=me&&!!b.clearcoatNormalMap,$e=me&&!!b.clearcoatRoughnessMap,he=pe&&!!b.iridescenceMap,Nt=pe&&!!b.iridescenceThicknessMap,Oe=le&&!!b.sheenColorMap,We=le&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Te=!!b.specularColorMap,ke=!!b.specularIntensityMap,Ct=Xe&&!!b.transmissionMap,Bt=Xe&&!!b.thicknessMap,ft=!!b.gradientMap,we=!!b.alphaMap,I=b.alphaTest>0,G=!!b.alphaHash,V=!!b.extensions,ce=!!H.attributes.uv1,ve=!!H.attributes.uv2,rt=!!H.attributes.uv3,_t=hr;return b.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(_t=t.toneMapping),{isWebGL2:h,shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:ue,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:He,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ae,instancing:P,instancingColor:P&&fe.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:qe===null?t.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Os,map:F,matcap:z,envMap:y,envMapMode:y&&re.mapping,envMapCubeUVHeight:se,aoMap:oe,lightMap:Q,bumpMap:ge,normalMap:xe,displacementMap:d&&dt,emissiveMap:it,normalMapObjectSpace:xe&&b.normalMapType===mx,normalMapTangentSpace:xe&&b.normalMapType===mf,metalnessMap:T,roughnessMap:x,anisotropy:$,anisotropyMap:Re,clearcoat:me,clearcoatMap:Fe,clearcoatNormalMap:nt,clearcoatRoughnessMap:$e,iridescence:pe,iridescenceMap:he,iridescenceThicknessMap:Nt,sheen:le,sheenColorMap:Oe,sheenRoughnessMap:We,specularMap:ze,specularColorMap:Te,specularIntensityMap:ke,transmission:Xe,transmissionMap:Ct,thicknessMap:Bt,gradientMap:ft,opaque:b.transparent===!1&&b.blending===$a,alphaMap:we,alphaTest:I,alphaHash:G,combine:b.combine,mapUv:F&&_(b.map.channel),aoMapUv:oe&&_(b.aoMap.channel),lightMapUv:Q&&_(b.lightMap.channel),bumpMapUv:ge&&_(b.bumpMap.channel),normalMapUv:xe&&_(b.normalMap.channel),displacementMapUv:dt&&_(b.displacementMap.channel),emissiveMapUv:it&&_(b.emissiveMap.channel),metalnessMapUv:T&&_(b.metalnessMap.channel),roughnessMapUv:x&&_(b.roughnessMap.channel),anisotropyMapUv:Re&&_(b.anisotropyMap.channel),clearcoatMapUv:Fe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(b.sheenRoughnessMap.channel),specularMapUv:ze&&_(b.specularMap.channel),specularColorMapUv:Te&&_(b.specularColorMap.channel),specularIntensityMapUv:ke&&_(b.specularIntensityMap.channel),transmissionMapUv:Ct&&_(b.transmissionMap.channel),thicknessMapUv:Bt&&_(b.thicknessMap.channel),alphaMapUv:we&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xe||$),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:ce,vertexUv2s:ve,vertexUv3s:rt,pointsUvs:fe.isPoints===!0&&!!H.attributes.uv&&(F||we),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:fe.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&j.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,useLegacyLights:t._useLegacyLights,decodeVideoTexture:F&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===Kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vn,flipSided:b.side===ui,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:V&&b.extensions.derivatives===!0,extensionFragDepth:V&&b.extensions.fragDepth===!0,extensionDrawBuffers:V&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:V&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:V&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let j in b.defines)w.push(j),w.push(b.defines[j]);return b.isRawShaderMaterial===!1&&(M(w,b),v(w,b),w.push(t.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function E(b){let w=m[b.type],j;if(w){let J=cs[w];j=_r.clone(J.uniforms)}else j=b.uniforms;return j}function L(b,w){let j;for(let J=0,fe=c.length;J<fe;J++){let U=c[J];if(U.cacheKey===w){j=U,++j.usedTimes;break}}return j===void 0&&(j=new Yb(t,w,b,r),c.push(j)),j}function C(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function R(b){l.remove(b)}function W(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:c,dispose:W}}function Kb(){let t=new WeakMap;function e(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function n(r){t.delete(r)}function i(r,a,o){t.get(r)[a]=o}function s(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:s}}function Jb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function F0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function O0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,d,f,m,_,g){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},t[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,d,f,m,_,g){let p=a(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,m,_,g){let p=a(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(u,d){n.length>1&&n.sort(u||Jb),i.length>1&&i.sort(d||F0),s.length>1&&s.sort(d||F0)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Qb(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new O0,t.set(i,[a])):s>=r.length?(a=new O0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function eS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new De};break;case"SpotLight":n={position:new N,direction:new N,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function tS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var nS=0;function iS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sS(t,e){let n=new eS,i=tS(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new cn,o=new cn;function l(h,u){let d=0,f=0,m=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let _=0,g=0,p=0,M=0,v=0,E=0,L=0,C=0,R=0,W=0,b=0;h.sort(iS);let w=u===!0?Math.PI:1;for(let J=0,fe=h.length;J<fe;J++){let U=h[J],H=U.color,ee=U.intensity,re=U.distance,se=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=H.r*ee*w,f+=H.g*ee*w,m+=H.b*ee*w;else if(U.isLightProbe){for(let ie=0;ie<9;ie++)s.probe[ie].addScaledVector(U.sh.coefficients[ie],ee);b++}else if(U.isDirectionalLight){let ie=n.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let de=U.shadow,_e=i.get(U);_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,s.directionalShadow[_]=_e,s.directionalShadowMap[_]=se,s.directionalShadowMatrix[_]=U.shadow.matrix,E++}s.directional[_]=ie,_++}else if(U.isSpotLight){let ie=n.get(U);ie.position.setFromMatrixPosition(U.matrixWorld),ie.color.copy(H).multiplyScalar(ee*w),ie.distance=re,ie.coneCos=Math.cos(U.angle),ie.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ie.decay=U.decay,s.spot[p]=ie;let de=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,de.updateMatrices(U),U.castShadow&&W++),s.spotLightMatrix[p]=de.matrix,U.castShadow){let _e=i.get(U);_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,s.spotShadow[p]=_e,s.spotShadowMap[p]=se,C++}p++}else if(U.isRectAreaLight){let ie=n.get(U);ie.color.copy(H).multiplyScalar(ee),ie.halfWidth.set(U.width*.5,0,0),ie.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=ie,M++}else if(U.isPointLight){let ie=n.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity*w),ie.distance=U.distance,ie.decay=U.decay,U.castShadow){let de=U.shadow,_e=i.get(U);_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,_e.shadowCameraNear=de.camera.near,_e.shadowCameraFar=de.camera.far,s.pointShadow[g]=_e,s.pointShadowMap[g]=se,s.pointShadowMatrix[g]=U.shadow.matrix,L++}s.point[g]=ie,g++}else if(U.isHemisphereLight){let ie=n.get(U);ie.skyColor.copy(U.color).multiplyScalar(ee*w),ie.groundColor.copy(U.groundColor).multiplyScalar(ee*w),s.hemi[v]=ie,v++}}M>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=m;let j=s.hash;(j.directionalLength!==_||j.pointLength!==g||j.spotLength!==p||j.rectAreaLength!==M||j.hemiLength!==v||j.numDirectionalShadows!==E||j.numPointShadows!==L||j.numSpotShadows!==C||j.numSpotMaps!==R||j.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=M,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+R-W,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=b,j.directionalLength=_,j.pointLength=g,j.spotLength=p,j.rectAreaLength=M,j.hemiLength=v,j.numDirectionalShadows=E,j.numPointShadows=L,j.numSpotShadows=C,j.numSpotMaps=R,j.numLightProbes=b,s.version=nS++)}function c(h,u){let d=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let E=h[M];if(E.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),d++}else if(E.isSpotLight){let L=s.spot[m];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let L=s.rectArea[_];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(E.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let L=s.point[f];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let L=s.hemi[g];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function B0(t,e){let n=new sS(t,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){n.setup(i,u)}function c(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rS(t,e){let n=new WeakMap;function i(r,a=0){let o=n.get(r),l;return o===void 0?(l=new B0(t,e),n.set(r,[l])):a>=o.length?(l=new B0(t,e),o.push(l)):l=o[a],l}function s(){n=new WeakMap}return{get:i,dispose:s}}var Ud=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fd=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oS=`uniform sampler2D shadow_pass;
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
}`;function lS(t,e,n){let i=new sl,s=new Se,r=new Se,a=new Bn,o=new Ud({depthPacking:px}),l=new Fd,c={},h=n.maxTextureSize,u={[dr]:ui,[ui]:dr,[Vn]:Vn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:aS,fragmentShader:oS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Qt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eg;let p=this.type;this.render=function(C,R,W){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let b=t.getRenderTarget(),w=t.getActiveCubeFace(),j=t.getActiveMipmapLevel(),J=t.state;J.setBlending(hs),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let fe=p!==Is&&this.type===Is,U=p===Is&&this.type!==Is;for(let H=0,ee=C.length;H<ee;H++){let re=C[H],se=re.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let ie=se.getFrameExtents();if(s.multiply(ie),r.copy(se.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,se.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,se.mapSize.y=r.y)),se.map===null||fe===!0||U===!0){let _e=this.type!==Is?{minFilter:si,magFilter:si}:{};se.map!==null&&se.map.dispose(),se.map=new ri(s.x,s.y,_e),se.map.texture.name=re.name+".shadowMap",se.camera.updateProjectionMatrix()}t.setRenderTarget(se.map),t.clear();let de=se.getViewportCount();for(let _e=0;_e<de;_e++){let Ce=se.getViewport(_e);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),J.viewport(a),se.updateMatrices(re,_e),i=se.getFrustum(),E(R,W,se.camera,re,this.type)}se.isPointLightShadow!==!0&&this.type===Is&&M(se,W),se.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(b,w,j)};function M(C,R){let W=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(R,null,W,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(R,null,W,f,_,null)}function v(C,R,W,b){let w=null,j=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(j!==void 0)w=j;else if(w=W.isPointLight===!0?l:o,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let J=w.uuid,fe=R.uuid,U=c[J];U===void 0&&(U={},c[J]=U);let H=U[fe];H===void 0&&(H=w.clone(),U[fe]=H,R.addEventListener("dispose",L)),w=H}if(w.visible=R.visible,w.wireframe=R.wireframe,b===Is?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let J=t.properties.get(w);J.light=W}return w}function E(C,R,W,b,w){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Is)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let fe=e.update(C),U=C.material;if(Array.isArray(U)){let H=fe.groups;for(let ee=0,re=H.length;ee<re;ee++){let se=H[ee],ie=U[se.materialIndex];if(ie&&ie.visible){let de=v(C,ie,b,w);C.onBeforeShadow(t,C,R,W,fe,de,se),t.renderBufferDirect(W,null,fe,de,C,se),C.onAfterShadow(t,C,R,W,fe,de,se)}}}else if(U.visible){let H=v(C,U,b,w);C.onBeforeShadow(t,C,R,W,fe,H,null),t.renderBufferDirect(W,null,fe,H,C,null),C.onAfterShadow(t,C,R,W,fe,H,null)}}let J=C.children;for(let fe=0,U=J.length;fe<U;fe++)E(J[fe],R,W,b,w)}function L(C){C.target.removeEventListener("dispose",L);for(let W in c){let b=c[W],w=C.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function cS(t,e,n){let i=n.isWebGL2;function s(){let I=!1,G=new Bn,V=null,ce=new Bn(0,0,0,0);return{setMask:function(ve){V!==ve&&!I&&(t.colorMask(ve,ve,ve,ve),V=ve)},setLocked:function(ve){I=ve},setClear:function(ve,rt,_t,pt,Ye){Ye===!0&&(ve*=pt,rt*=pt,_t*=pt),G.set(ve,rt,_t,pt),ce.equals(G)===!1&&(t.clearColor(ve,rt,_t,pt),ce.copy(G))},reset:function(){I=!1,V=null,ce.set(-1,0,0,0)}}}function r(){let I=!1,G=null,V=null,ce=null;return{setTest:function(ve){ve?ae(t.DEPTH_TEST):F(t.DEPTH_TEST)},setMask:function(ve){G!==ve&&!I&&(t.depthMask(ve),G=ve)},setFunc:function(ve){if(V!==ve){switch(ve){case Y2:t.depthFunc(t.NEVER);break;case j2:t.depthFunc(t.ALWAYS);break;case Z2:t.depthFunc(t.LESS);break;case Ec:t.depthFunc(t.LEQUAL);break;case K2:t.depthFunc(t.EQUAL);break;case J2:t.depthFunc(t.GEQUAL);break;case Q2:t.depthFunc(t.GREATER);break;case ex:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}V=ve}},setLocked:function(ve){I=ve},setClear:function(ve){ce!==ve&&(t.clearDepth(ve),ce=ve)},reset:function(){I=!1,G=null,V=null,ce=null}}}function a(){let I=!1,G=null,V=null,ce=null,ve=null,rt=null,_t=null,pt=null,Ye=null;return{setTest:function(Ue){I||(Ue?ae(t.STENCIL_TEST):F(t.STENCIL_TEST))},setMask:function(Ue){G!==Ue&&!I&&(t.stencilMask(Ue),G=Ue)},setFunc:function(Ue,zt,qt){(V!==Ue||ce!==zt||ve!==qt)&&(t.stencilFunc(Ue,zt,qt),V=Ue,ce=zt,ve=qt)},setOp:function(Ue,zt,qt){(rt!==Ue||_t!==zt||pt!==qt)&&(t.stencilOp(Ue,zt,qt),rt=Ue,_t=zt,pt=qt)},setLocked:function(Ue){I=Ue},setClear:function(Ue){Ye!==Ue&&(t.clearStencil(Ue),Ye=Ue)},reset:function(){I=!1,G=null,V=null,ce=null,ve=null,rt=null,_t=null,pt=null,Ye=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,_=[],g=null,p=!1,M=null,v=null,E=null,L=null,C=null,R=null,W=null,b=new De(0,0,0),w=0,j=!1,J=null,fe=null,U=null,H=null,ee=null,re=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,ie=0,de=t.getParameter(t.VERSION);de.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(de)[1]),se=ie>=1):de.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),se=ie>=2);let _e=null,Ce={},Y=t.getParameter(t.SCISSOR_BOX),ue=t.getParameter(t.VIEWPORT),Pe=new Bn().fromArray(Y),He=new Bn().fromArray(ue);function qe(I,G,V,ce){let ve=new Uint8Array(4),rt=t.createTexture();t.bindTexture(I,rt),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let _t=0;_t<V;_t++)i&&(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)?t.texImage3D(G,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(G+_t,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return rt}let P={};P[t.TEXTURE_2D]=qe(t.TEXTURE_2D,t.TEXTURE_2D,1),P[t.TEXTURE_CUBE_MAP]=qe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(P[t.TEXTURE_2D_ARRAY]=qe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),P[t.TEXTURE_3D]=qe(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ae(t.DEPTH_TEST),l.setFunc(Ec),it(!1),T(xm),ae(t.CULL_FACE),xe(hs);function ae(I){d[I]!==!0&&(t.enable(I),d[I]=!0)}function F(I){d[I]!==!1&&(t.disable(I),d[I]=!1)}function z(I,G){return f[I]!==G?(t.bindFramebuffer(I,G),f[I]=G,i&&(I===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=G),I===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=G)),!0):!1}function y(I,G){let V=_,ce=!1;if(I)if(V=m.get(G),V===void 0&&(V=[],m.set(G,V)),I.isWebGLMultipleRenderTargets){let ve=I.texture;if(V.length!==ve.length||V[0]!==t.COLOR_ATTACHMENT0){for(let rt=0,_t=ve.length;rt<_t;rt++)V[rt]=t.COLOR_ATTACHMENT0+rt;V.length=ve.length,ce=!0}}else V[0]!==t.COLOR_ATTACHMENT0&&(V[0]=t.COLOR_ATTACHMENT0,ce=!0);else V[0]!==t.BACK&&(V[0]=t.BACK,ce=!0);ce&&(n.isWebGL2?t.drawBuffers(V):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(V))}function oe(I){return g!==I?(t.useProgram(I),g=I,!0):!1}let Q={[kr]:t.FUNC_ADD,[N2]:t.FUNC_SUBTRACT,[D2]:t.FUNC_REVERSE_SUBTRACT};if(i)Q[bm]=t.MIN,Q[Sm]=t.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Q[bm]=I.MIN_EXT,Q[Sm]=I.MAX_EXT)}let ge={[U2]:t.ZERO,[F2]:t.ONE,[O2]:t.SRC_COLOR,[gd]:t.SRC_ALPHA,[V2]:t.SRC_ALPHA_SATURATE,[H2]:t.DST_COLOR,[k2]:t.DST_ALPHA,[B2]:t.ONE_MINUS_SRC_COLOR,[_d]:t.ONE_MINUS_SRC_ALPHA,[G2]:t.ONE_MINUS_DST_COLOR,[z2]:t.ONE_MINUS_DST_ALPHA,[W2]:t.CONSTANT_COLOR,[X2]:t.ONE_MINUS_CONSTANT_COLOR,[$2]:t.CONSTANT_ALPHA,[q2]:t.ONE_MINUS_CONSTANT_ALPHA};function xe(I,G,V,ce,ve,rt,_t,pt,Ye,Ue){if(I===hs){p===!0&&(F(t.BLEND),p=!1);return}if(p===!1&&(ae(t.BLEND),p=!0),I!==I2){if(I!==M||Ue!==j){if((v!==kr||C!==kr)&&(t.blendEquation(t.FUNC_ADD),v=kr,C=kr),Ue)switch(I){case $a:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gn:t.blendFunc(t.ONE,t.ONE);break;case ym:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Mm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case $a:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gn:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case ym:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Mm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,L=null,R=null,W=null,b.set(0,0,0),w=0,M=I,j=Ue}return}ve=ve||G,rt=rt||V,_t=_t||ce,(G!==v||ve!==C)&&(t.blendEquationSeparate(Q[G],Q[ve]),v=G,C=ve),(V!==E||ce!==L||rt!==R||_t!==W)&&(t.blendFuncSeparate(ge[V],ge[ce],ge[rt],ge[_t]),E=V,L=ce,R=rt,W=_t),(pt.equals(b)===!1||Ye!==w)&&(t.blendColor(pt.r,pt.g,pt.b,Ye),b.copy(pt),w=Ye),M=I,j=!1}function dt(I,G){I.side===Vn?F(t.CULL_FACE):ae(t.CULL_FACE);let V=I.side===ui;G&&(V=!V),it(V),I.blending===$a&&I.transparent===!1?xe(hs):xe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let ce=I.stencilWrite;c.setTest(ce),ce&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):F(t.SAMPLE_ALPHA_TO_COVERAGE)}function it(I){J!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),J=I)}function T(I){I!==C2?(ae(t.CULL_FACE),I!==fe&&(I===xm?t.cullFace(t.BACK):I===P2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):F(t.CULL_FACE),fe=I}function x(I){I!==U&&(se&&t.lineWidth(I),U=I)}function $(I,G,V){I?(ae(t.POLYGON_OFFSET_FILL),(H!==G||ee!==V)&&(t.polygonOffset(G,V),H=G,ee=V)):F(t.POLYGON_OFFSET_FILL)}function me(I){I?ae(t.SCISSOR_TEST):F(t.SCISSOR_TEST)}function pe(I){I===void 0&&(I=t.TEXTURE0+re-1),_e!==I&&(t.activeTexture(I),_e=I)}function le(I,G,V){V===void 0&&(_e===null?V=t.TEXTURE0+re-1:V=_e);let ce=Ce[V];ce===void 0&&(ce={type:void 0,texture:void 0},Ce[V]=ce),(ce.type!==I||ce.texture!==G)&&(_e!==V&&(t.activeTexture(V),_e=V),t.bindTexture(I,G||P[I]),ce.type=I,ce.texture=G)}function Xe(){let I=Ce[_e];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{t.texSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(){try{t.texSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(){try{t.texStorage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(){try{t.texStorage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(){try{t.texImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{t.texImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(I){Pe.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),Pe.copy(I))}function Ct(I){He.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),He.copy(I))}function Bt(I,G){let V=u.get(G);V===void 0&&(V=new WeakMap,u.set(G,V));let ce=V.get(I);ce===void 0&&(ce=t.getUniformBlockIndex(G,I.name),V.set(I,ce))}function ft(I,G){let ce=u.get(G).get(I);h.get(G)!==ce&&(t.uniformBlockBinding(G,ce,I.__bindingPointIndex),h.set(G,ce))}function we(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},_e=null,Ce={},f={},m=new WeakMap,_=[],g=null,p=!1,M=null,v=null,E=null,L=null,C=null,R=null,W=null,b=new De(0,0,0),w=0,j=!1,J=null,fe=null,U=null,H=null,ee=null,Pe.set(0,0,t.canvas.width,t.canvas.height),He.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ae,disable:F,bindFramebuffer:z,drawBuffers:y,useProgram:oe,setBlending:xe,setMaterial:dt,setFlipSided:it,setCullFace:T,setLineWidth:x,setPolygonOffset:$,setScissorTest:me,activeTexture:pe,bindTexture:le,unbindTexture:Xe,compressedTexImage2D:Re,compressedTexImage3D:Fe,texImage2D:ze,texImage3D:Te,updateUBOMapping:Bt,uniformBlockBinding:ft,texStorage2D:Oe,texStorage3D:We,texSubImage2D:nt,texSubImage3D:$e,compressedTexSubImage2D:he,compressedTexSubImage3D:Nt,scissor:ke,viewport:Ct,reset:we}}function hS(t,e,n,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return f?new OffscreenCanvas(T,x):nl("canvas")}function _(T,x,$,me){let pe=1;if((T.width>me||T.height>me)&&(pe=me/Math.max(T.width,T.height)),pe<1||x===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let le=x?Ed:Math.floor,Xe=le(pe*T.width),Re=le(pe*T.height);u===void 0&&(u=m(Xe,Re));let Fe=$?m(Xe,Re):u;return Fe.width=Xe,Fe.height=Re,Fe.getContext("2d").drawImage(T,0,0,Xe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Xe+"x"+Re+")."),Fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return t0(T.width)&&t0(T.height)}function p(T){return o?!1:T.wrapS!==Si||T.wrapT!==Si||T.minFilter!==si&&T.minFilter!==Ni}function M(T,x){return T.generateMipmaps&&x&&T.minFilter!==si&&T.minFilter!==Ni}function v(T){t.generateMipmap(T)}function E(T,x,$,me,pe=!1){if(o===!1)return x;if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let le=x;if(x===t.RED&&($===t.FLOAT&&(le=t.R32F),$===t.HALF_FLOAT&&(le=t.R16F),$===t.UNSIGNED_BYTE&&(le=t.R8)),x===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(le=t.R8UI),$===t.UNSIGNED_SHORT&&(le=t.R16UI),$===t.UNSIGNED_INT&&(le=t.R32UI),$===t.BYTE&&(le=t.R8I),$===t.SHORT&&(le=t.R16I),$===t.INT&&(le=t.R32I)),x===t.RG&&($===t.FLOAT&&(le=t.RG32F),$===t.HALF_FLOAT&&(le=t.RG16F),$===t.UNSIGNED_BYTE&&(le=t.RG8)),x===t.RGBA){let Xe=pe?Ac:Xt.getTransfer(me);$===t.FLOAT&&(le=t.RGBA32F),$===t.HALF_FLOAT&&(le=t.RGBA16F),$===t.UNSIGNED_BYTE&&(le=Xe===Kt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(le=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(le=t.RGB5_A1)}return(le===t.R16F||le===t.R32F||le===t.RG16F||le===t.RG32F||le===t.RGBA16F||le===t.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function L(T,x,$){return M(T,$)===!0||T.isFramebufferTexture&&T.minFilter!==si&&T.minFilter!==Ni?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){return T===si||T===Em||T===Du?t.NEAREST:t.LINEAR}function R(T){let x=T.target;x.removeEventListener("dispose",R),b(x),x.isVideoTexture&&h.delete(x)}function W(T){let x=T.target;x.removeEventListener("dispose",W),j(x)}function b(T){let x=i.get(T);if(x.__webglInit===void 0)return;let $=T.source,me=d.get($);if(me){let pe=me[x.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(T),Object.keys(me).length===0&&d.delete($)}i.remove(T)}function w(T){let x=i.get(T);t.deleteTexture(x.__webglTexture);let $=T.source,me=d.get($);delete me[x.__cacheKey],a.memory.textures--}function j(T){let x=T.texture,$=i.get(T),me=i.get(x);if(me.__webglTexture!==void 0&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray($.__webglFramebuffer[pe]))for(let le=0;le<$.__webglFramebuffer[pe].length;le++)t.deleteFramebuffer($.__webglFramebuffer[pe][le]);else t.deleteFramebuffer($.__webglFramebuffer[pe]);$.__webglDepthbuffer&&t.deleteRenderbuffer($.__webglDepthbuffer[pe])}else{if(Array.isArray($.__webglFramebuffer))for(let pe=0;pe<$.__webglFramebuffer.length;pe++)t.deleteFramebuffer($.__webglFramebuffer[pe]);else t.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&t.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&t.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let pe=0;pe<$.__webglColorRenderbuffer.length;pe++)$.__webglColorRenderbuffer[pe]&&t.deleteRenderbuffer($.__webglColorRenderbuffer[pe]);$.__webglDepthRenderbuffer&&t.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let pe=0,le=x.length;pe<le;pe++){let Xe=i.get(x[pe]);Xe.__webglTexture&&(t.deleteTexture(Xe.__webglTexture),a.memory.textures--),i.remove(x[pe])}i.remove(x),i.remove(T)}let J=0;function fe(){J=0}function U(){let T=J;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function H(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ee(T,x){let $=i.get(T);if(T.isVideoTexture&&dt(T),T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){let me=T.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe($,T,x);return}}n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+x)}function re(T,x){let $=i.get(T);if(T.version>0&&$.__version!==T.version){Pe($,T,x);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+x)}function se(T,x){let $=i.get(T);if(T.version>0&&$.__version!==T.version){Pe($,T,x);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+x)}function ie(T,x){let $=i.get(T);if(T.version>0&&$.__version!==T.version){He($,T,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+x)}let de={[el]:t.REPEAT,[Si]:t.CLAMP_TO_EDGE,[yd]:t.MIRRORED_REPEAT},_e={[si]:t.NEAREST,[Em]:t.NEAREST_MIPMAP_NEAREST,[Du]:t.NEAREST_MIPMAP_LINEAR,[Ni]:t.LINEAR,[sx]:t.LINEAR_MIPMAP_NEAREST,[tl]:t.LINEAR_MIPMAP_LINEAR},Ce={[gx]:t.NEVER,[bx]:t.ALWAYS,[_x]:t.LESS,[hg]:t.LEQUAL,[vx]:t.EQUAL,[Mx]:t.GEQUAL,[xx]:t.GREATER,[yx]:t.NOTEQUAL};function Y(T,x,$){if($?(t.texParameteri(T,t.TEXTURE_WRAP_S,de[x.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,de[x.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,de[x.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,_e[x.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,_e[x.minFilter])):(t.texParameteri(T,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(T,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(x.wrapS!==Si||x.wrapT!==Si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(T,t.TEXTURE_MAG_FILTER,C(x.magFilter)),t.texParameteri(T,t.TEXTURE_MIN_FILTER,C(x.minFilter)),x.minFilter!==si&&x.minFilter!==Ni&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===si||x.minFilter!==Du&&x.minFilter!==tl||x.type===cr&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Ki&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(t.texParameterf(T,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function ue(T,x){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));let me=x.source,pe=d.get(me);pe===void 0&&(pe={},d.set(me,pe));let le=H(x);if(le!==T.__cacheKey){pe[le]===void 0&&(pe[le]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,$=!0),pe[le].usedTimes++;let Xe=pe[T.__cacheKey];Xe!==void 0&&(pe[T.__cacheKey].usedTimes--,Xe.usedTimes===0&&w(x)),T.__cacheKey=le,T.__webglTexture=pe[le].texture}return $}function Pe(T,x,$){let me=t.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(me=t.TEXTURE_2D_ARRAY),x.isData3DTexture&&(me=t.TEXTURE_3D);let pe=ue(T,x),le=x.source;n.bindTexture(me,T.__webglTexture,t.TEXTURE0+$);let Xe=i.get(le);if(le.version!==Xe.__version||pe===!0){n.activeTexture(t.TEXTURE0+$);let Re=Xt.getPrimaries(Xt.workingColorSpace),Fe=x.colorSpace===Di?null:Xt.getPrimaries(x.colorSpace),nt=x.colorSpace===Di||Re===Fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let $e=p(x)&&g(x.image)===!1,he=_(x.image,$e,!1,s.maxTextureSize);he=it(x,he);let Nt=g(he)||o,Oe=r.convert(x.format,x.colorSpace),We=r.convert(x.type),ze=E(x.internalFormat,Oe,We,x.colorSpace,x.isVideoTexture);Y(me,x,Nt);let Te,ke=x.mipmaps,Ct=o&&x.isVideoTexture!==!0&&ze!==lg,Bt=Xe.__version===void 0||pe===!0,ft=L(x,he,Nt);if(x.isDepthTexture)ze=t.DEPTH_COMPONENT,o?x.type===cr?ze=t.DEPTH_COMPONENT32F:x.type===lr?ze=t.DEPTH_COMPONENT24:x.type===Gr?ze=t.DEPTH24_STENCIL8:ze=t.DEPTH_COMPONENT16:x.type===cr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Vr&&ze===t.DEPTH_COMPONENT&&x.type!==pf&&x.type!==lr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=lr,We=r.convert(x.type)),x.format===Ka&&ze===t.DEPTH_COMPONENT&&(ze=t.DEPTH_STENCIL,x.type!==Gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Gr,We=r.convert(x.type))),Bt&&(Ct?n.texStorage2D(t.TEXTURE_2D,1,ze,he.width,he.height):n.texImage2D(t.TEXTURE_2D,0,ze,he.width,he.height,0,Oe,We,null));else if(x.isDataTexture)if(ke.length>0&&Nt){Ct&&Bt&&n.texStorage2D(t.TEXTURE_2D,ft,ze,ke[0].width,ke[0].height);for(let we=0,I=ke.length;we<I;we++)Te=ke[we],Ct?n.texSubImage2D(t.TEXTURE_2D,we,0,0,Te.width,Te.height,Oe,We,Te.data):n.texImage2D(t.TEXTURE_2D,we,ze,Te.width,Te.height,0,Oe,We,Te.data);x.generateMipmaps=!1}else Ct?(Bt&&n.texStorage2D(t.TEXTURE_2D,ft,ze,he.width,he.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,he.width,he.height,Oe,We,he.data)):n.texImage2D(t.TEXTURE_2D,0,ze,he.width,he.height,0,Oe,We,he.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ct&&Bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ft,ze,ke[0].width,ke[0].height,he.depth);for(let we=0,I=ke.length;we<I;we++)Te=ke[we],x.format!==Zi?Oe!==null?Ct?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,we,0,0,0,Te.width,Te.height,he.depth,Oe,Te.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,we,ze,Te.width,Te.height,he.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?n.texSubImage3D(t.TEXTURE_2D_ARRAY,we,0,0,0,Te.width,Te.height,he.depth,Oe,We,Te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,we,ze,Te.width,Te.height,he.depth,0,Oe,We,Te.data)}else{Ct&&Bt&&n.texStorage2D(t.TEXTURE_2D,ft,ze,ke[0].width,ke[0].height);for(let we=0,I=ke.length;we<I;we++)Te=ke[we],x.format!==Zi?Oe!==null?Ct?n.compressedTexSubImage2D(t.TEXTURE_2D,we,0,0,Te.width,Te.height,Oe,Te.data):n.compressedTexImage2D(t.TEXTURE_2D,we,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?n.texSubImage2D(t.TEXTURE_2D,we,0,0,Te.width,Te.height,Oe,We,Te.data):n.texImage2D(t.TEXTURE_2D,we,ze,Te.width,Te.height,0,Oe,We,Te.data)}else if(x.isDataArrayTexture)Ct?(Bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ft,ze,he.width,he.height,he.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Oe,We,he.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,Oe,We,he.data);else if(x.isData3DTexture)Ct?(Bt&&n.texStorage3D(t.TEXTURE_3D,ft,ze,he.width,he.height,he.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Oe,We,he.data)):n.texImage3D(t.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,Oe,We,he.data);else if(x.isFramebufferTexture){if(Bt)if(Ct)n.texStorage2D(t.TEXTURE_2D,ft,ze,he.width,he.height);else{let we=he.width,I=he.height;for(let G=0;G<ft;G++)n.texImage2D(t.TEXTURE_2D,G,ze,we,I,0,Oe,We,null),we>>=1,I>>=1}}else if(ke.length>0&&Nt){Ct&&Bt&&n.texStorage2D(t.TEXTURE_2D,ft,ze,ke[0].width,ke[0].height);for(let we=0,I=ke.length;we<I;we++)Te=ke[we],Ct?n.texSubImage2D(t.TEXTURE_2D,we,0,0,Oe,We,Te):n.texImage2D(t.TEXTURE_2D,we,ze,Oe,We,Te);x.generateMipmaps=!1}else Ct?(Bt&&n.texStorage2D(t.TEXTURE_2D,ft,ze,he.width,he.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Oe,We,he)):n.texImage2D(t.TEXTURE_2D,0,ze,Oe,We,he);M(x,Nt)&&v(me),Xe.__version=le.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function He(T,x,$){if(x.image.length!==6)return;let me=ue(T,x),pe=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+$);let le=i.get(pe);if(pe.version!==le.__version||me===!0){n.activeTexture(t.TEXTURE0+$);let Xe=Xt.getPrimaries(Xt.workingColorSpace),Re=x.colorSpace===Di?null:Xt.getPrimaries(x.colorSpace),Fe=x.colorSpace===Di||Xe===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let nt=x.isCompressedTexture||x.image[0].isCompressedTexture,$e=x.image[0]&&x.image[0].isDataTexture,he=[];for(let we=0;we<6;we++)!nt&&!$e?he[we]=_(x.image[we],!1,!0,s.maxCubemapSize):he[we]=$e?x.image[we].image:x.image[we],he[we]=it(x,he[we]);let Nt=he[0],Oe=g(Nt)||o,We=r.convert(x.format,x.colorSpace),ze=r.convert(x.type),Te=E(x.internalFormat,We,ze,x.colorSpace),ke=o&&x.isVideoTexture!==!0,Ct=le.__version===void 0||me===!0,Bt=L(x,Nt,Oe);Y(t.TEXTURE_CUBE_MAP,x,Oe);let ft;if(nt){ke&&Ct&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Bt,Te,Nt.width,Nt.height);for(let we=0;we<6;we++){ft=he[we].mipmaps;for(let I=0;I<ft.length;I++){let G=ft[I];x.format!==Zi?We!==null?ke?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I,0,0,G.width,G.height,We,G.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I,Te,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I,0,0,G.width,G.height,We,ze,G.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I,Te,G.width,G.height,0,We,ze,G.data)}}}else{ft=x.mipmaps,ke&&Ct&&(ft.length>0&&Bt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Bt,Te,he[0].width,he[0].height));for(let we=0;we<6;we++)if($e){ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,he[we].width,he[we].height,We,ze,he[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,he[we].width,he[we].height,0,We,ze,he[we].data);for(let I=0;I<ft.length;I++){let V=ft[I].image[we].image;ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I+1,0,0,V.width,V.height,We,ze,V.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I+1,Te,V.width,V.height,0,We,ze,V.data)}}else{ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,We,ze,he[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,We,ze,he[we]);for(let I=0;I<ft.length;I++){let G=ft[I];ke?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I+1,0,0,We,ze,G.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,I+1,Te,We,ze,G.image[we])}}}M(x,Oe)&&v(t.TEXTURE_CUBE_MAP),le.__version=pe.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function qe(T,x,$,me,pe,le){let Xe=r.convert($.format,$.colorSpace),Re=r.convert($.type),Fe=E($.internalFormat,Xe,Re,$.colorSpace);if(!i.get(x).__hasExternalTextures){let $e=Math.max(1,x.width>>le),he=Math.max(1,x.height>>le);pe===t.TEXTURE_3D||pe===t.TEXTURE_2D_ARRAY?n.texImage3D(pe,le,Fe,$e,he,x.depth,0,Xe,Re,null):n.texImage2D(pe,le,Fe,$e,he,0,Xe,Re,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),xe(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,pe,i.get($).__webglTexture,0,ge(x)):(pe===t.TEXTURE_2D||pe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,me,pe,i.get($).__webglTexture,le),n.bindFramebuffer(t.FRAMEBUFFER,null)}function P(T,x,$){if(t.bindRenderbuffer(t.RENDERBUFFER,T),x.depthBuffer&&!x.stencilBuffer){let me=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if($||xe(x)){let pe=x.depthTexture;pe&&pe.isDepthTexture&&(pe.type===cr?me=t.DEPTH_COMPONENT32F:pe.type===lr&&(me=t.DEPTH_COMPONENT24));let le=ge(x);xe(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,le,me,x.width,x.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,le,me,x.width,x.height)}else t.renderbufferStorage(t.RENDERBUFFER,me,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,T)}else if(x.depthBuffer&&x.stencilBuffer){let me=ge(x);$&&xe(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,t.DEPTH24_STENCIL8,x.width,x.height):xe(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,t.DEPTH24_STENCIL8,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,x.width,x.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,T)}else{let me=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let pe=0;pe<me.length;pe++){let le=me[pe],Xe=r.convert(le.format,le.colorSpace),Re=r.convert(le.type),Fe=E(le.internalFormat,Xe,Re,le.colorSpace),nt=ge(x);$&&xe(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt,Fe,x.width,x.height):xe(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt,Fe,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,Fe,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ae(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ee(x.depthTexture,0);let me=i.get(x.depthTexture).__webglTexture,pe=ge(x);if(x.depthTexture.format===Vr)xe(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,me,0,pe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,me,0);else if(x.depthTexture.format===Ka)xe(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,me,0,pe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function F(T){let x=i.get(T),$=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ae(x.__webglFramebuffer,T)}else if($){x.__webglDepthbuffer=[];for(let me=0;me<6;me++)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[me]),x.__webglDepthbuffer[me]=t.createRenderbuffer(),P(x.__webglDepthbuffer[me],T,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=t.createRenderbuffer(),P(x.__webglDepthbuffer,T,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function z(T,x,$){let me=i.get(T);x!==void 0&&qe(me.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&F(T)}function y(T){let x=T.texture,$=i.get(T),me=i.get(x);T.addEventListener("dispose",W),T.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture()),me.__version=x.version,a.memory.textures++);let pe=T.isWebGLCubeRenderTarget===!0,le=T.isWebGLMultipleRenderTargets===!0,Xe=g(T)||o;if(pe){$.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<x.mipmaps.length;Fe++)$.__webglFramebuffer[Re][Fe]=t.createFramebuffer()}else $.__webglFramebuffer[Re]=t.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer=[];for(let Re=0;Re<x.mipmaps.length;Re++)$.__webglFramebuffer[Re]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(le)if(s.drawBuffers){let Re=T.texture;for(let Fe=0,nt=Re.length;Fe<nt;Fe++){let $e=i.get(Re[Fe]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&xe(T)===!1){let Re=le?x:[x];$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Fe=0;Fe<Re.length;Fe++){let nt=Re[Fe];$.__webglColorRenderbuffer[Fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[Fe]);let $e=r.convert(nt.format,nt.colorSpace),he=r.convert(nt.type),Nt=E(nt.internalFormat,$e,he,nt.colorSpace,T.isXRRenderTarget===!0),Oe=ge(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Oe,Nt,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.RENDERBUFFER,$.__webglColorRenderbuffer[Fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),P($.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,me.__webglTexture),Y(t.TEXTURE_CUBE_MAP,x,Xe);for(let Re=0;Re<6;Re++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Fe=0;Fe<x.mipmaps.length;Fe++)qe($.__webglFramebuffer[Re][Fe],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else qe($.__webglFramebuffer[Re],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);M(x,Xe)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(le){let Re=T.texture;for(let Fe=0,nt=Re.length;Fe<nt;Fe++){let $e=Re[Fe],he=i.get($e);n.bindTexture(t.TEXTURE_2D,he.__webglTexture),Y(t.TEXTURE_2D,$e,Xe),qe($.__webglFramebuffer,T,$e,t.COLOR_ATTACHMENT0+Fe,t.TEXTURE_2D,0),M($e,Xe)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let Re=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Re=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Re,me.__webglTexture),Y(Re,x,Xe),o&&x.mipmaps&&x.mipmaps.length>0)for(let Fe=0;Fe<x.mipmaps.length;Fe++)qe($.__webglFramebuffer[Fe],T,x,t.COLOR_ATTACHMENT0,Re,Fe);else qe($.__webglFramebuffer,T,x,t.COLOR_ATTACHMENT0,Re,0);M(x,Xe)&&v(Re),n.unbindTexture()}T.depthBuffer&&F(T)}function oe(T){let x=g(T)||o,$=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let me=0,pe=$.length;me<pe;me++){let le=$[me];if(M(le,x)){let Xe=T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Re=i.get(le).__webglTexture;n.bindTexture(Xe,Re),v(Xe),n.unbindTexture()}}}function Q(T){if(o&&T.samples>0&&xe(T)===!1){let x=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],$=T.width,me=T.height,pe=t.COLOR_BUFFER_BIT,le=[],Xe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Re=i.get(T),Fe=T.isWebGLMultipleRenderTargets===!0;if(Fe)for(let nt=0;nt<x.length;nt++)n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+nt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+nt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let nt=0;nt<x.length;nt++){le.push(t.COLOR_ATTACHMENT0+nt),T.depthBuffer&&le.push(Xe);let $e=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if($e===!1&&(T.depthBuffer&&(pe|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&(pe|=t.STENCIL_BUFFER_BIT)),Fe&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Re.__webglColorRenderbuffer[nt]),$e===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Xe]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Xe])),Fe){let he=i.get(x[nt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,he,0)}t.blitFramebuffer(0,0,$,me,0,0,$,me,pe,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,le)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Fe)for(let nt=0;nt<x.length;nt++){n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+nt,t.RENDERBUFFER,Re.__webglColorRenderbuffer[nt]);let $e=i.get(x[nt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+nt,t.TEXTURE_2D,$e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function ge(T){return Math.min(s.maxSamples,T.samples)}function xe(T){let x=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function dt(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function it(T,x){let $=T.colorSpace,me=T.format,pe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===bd||$!==Os&&$!==Di&&(Xt.getTransfer($)===Kt?o===!1?e.has("EXT_sRGB")===!0&&me===Zi?(T.format=bd,T.minFilter=Ni,T.generateMipmaps=!1):x=Lc.sRGBToLinear(x):(me!==Zi||pe!==ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),x}this.allocateTextureUnit=U,this.resetTextureUnits=fe,this.setTexture2D=ee,this.setTexture2DArray=re,this.setTexture3D=se,this.setTextureCube=ie,this.rebindTextures=z,this.setupRenderTarget=y,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=xe}function uS(t,e,n){let i=n.isWebGL2;function s(r,a=Di){let o,l=Xt.getTransfer(a);if(r===ur)return t.UNSIGNED_BYTE;if(r===ig)return t.UNSIGNED_SHORT_4_4_4_4;if(r===sg)return t.UNSIGNED_SHORT_5_5_5_1;if(r===rx)return t.BYTE;if(r===ax)return t.SHORT;if(r===pf)return t.UNSIGNED_SHORT;if(r===ng)return t.INT;if(r===lr)return t.UNSIGNED_INT;if(r===cr)return t.FLOAT;if(r===Ki)return i?t.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ox)return t.ALPHA;if(r===Zi)return t.RGBA;if(r===lx)return t.LUMINANCE;if(r===cx)return t.LUMINANCE_ALPHA;if(r===Vr)return t.DEPTH_COMPONENT;if(r===Ka)return t.DEPTH_STENCIL;if(r===bd)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===hx)return t.RED;if(r===rg)return t.RED_INTEGER;if(r===ux)return t.RG;if(r===ag)return t.RG_INTEGER;if(r===og)return t.RGBA_INTEGER;if(r===Uu||r===Fu||r===Ou||r===Bu)if(l===Kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Uu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ou)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Bu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Uu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ou)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Bu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===wm||r===Tm||r===Am||r===Rm)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===wm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Am)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lg)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cm||r===Pm)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Cm)return l===Kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Pm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lm||r===Im||r===Nm||r===Dm||r===Um||r===Fm||r===Om||r===Bm||r===km||r===zm||r===Hm||r===Gm||r===Vm||r===Wm)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Lm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Im)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Um)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Om)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===km)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wm)return l===Kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ku||r===Xm||r===$m)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===ku)return l===Kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xm)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$m)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===dx||r===qm||r===Ym||r===jm)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===ku)return o.COMPRESSED_RED_RGTC1_EXT;if(r===qm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ym)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gr?i?t.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}return{convert:s}}var Od=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ui=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},dS={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Bd=class extends fr{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=n.getContextAttributes(),g=null,p=null,M=[],v=[],E=new Se,L=null,C=new Gn;C.layers.enable(1),C.viewport=new Bn;let R=new Gn;R.layers.enable(2),R.viewport=new Bn;let W=[C,R],b=new Od;b.layers.enable(1),b.layers.enable(2);let w=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ue=M[Y];return ue===void 0&&(ue=new Zo,M[Y]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Y){let ue=M[Y];return ue===void 0&&(ue=new Zo,M[Y]=ue),ue.getGripSpace()},this.getHand=function(Y){let ue=M[Y];return ue===void 0&&(ue=new Zo,M[Y]=ue),ue.getHandSpace()};function J(Y){let ue=v.indexOf(Y.inputSource);if(ue===-1)return;let Pe=M[ue];Pe!==void 0&&(Pe.update(Y.inputSource,Y.frame,c||a),Pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function fe(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<M.length;Y++){let ue=v[Y];ue!==null&&(v[Y]=null,M[Y].disconnect(ue))}w=null,j=null,e.setRenderTarget(g),f=null,d=null,u=null,s=null,p=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await n.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ue={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ri(f.framebufferWidth,f.framebufferHeight,{format:Zi,type:ur,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ue=null,Pe=null,He=null;_.depth&&(He=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=_.stencil?Ka:Vr,Pe=_.stencil?Gr:lr);let qe={colorFormat:n.RGBA8,depthFormat:He,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new ri(d.textureWidth,d.textureHeight,{format:Zi,type:ur,depthTexture:new Gc(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let P=e.properties.get(p);P.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Y){for(let ue=0;ue<Y.removed.length;ue++){let Pe=Y.removed[ue],He=v.indexOf(Pe);He>=0&&(v[He]=null,M[He].disconnect(Pe))}for(let ue=0;ue<Y.added.length;ue++){let Pe=Y.added[ue],He=v.indexOf(Pe);if(He===-1){for(let P=0;P<M.length;P++)if(P>=v.length){v.push(Pe),He=P;break}else if(v[P]===null){v[P]=Pe,He=P;break}if(He===-1)break}let qe=M[He];qe&&qe.connect(Pe)}}let H=new N,ee=new N;function re(Y,ue,Pe){H.setFromMatrixPosition(ue.matrixWorld),ee.setFromMatrixPosition(Pe.matrixWorld);let He=H.distanceTo(ee),qe=ue.projectionMatrix.elements,P=Pe.projectionMatrix.elements,ae=qe[14]/(qe[10]-1),F=qe[14]/(qe[10]+1),z=(qe[9]+1)/qe[5],y=(qe[9]-1)/qe[5],oe=(qe[8]-1)/qe[0],Q=(P[8]+1)/P[0],ge=ae*oe,xe=ae*Q,dt=He/(-oe+Q),it=dt*-oe;ue.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let T=ae+dt,x=F+dt,$=ge-it,me=xe+(He-it),pe=z*F/x*T,le=y*F/x*T;Y.projectionMatrix.makePerspective($,me,pe,le,T,x),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function se(Y,ue){ue===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ue.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;b.near=R.near=C.near=Y.near,b.far=R.far=C.far=Y.far,(w!==b.near||j!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,j=b.far);let ue=Y.parent,Pe=b.cameras;se(b,ue);for(let He=0;He<Pe.length;He++)se(Pe[He],ue);Pe.length===2?re(b,C,R):b.projectionMatrix.copy(C.projectionMatrix),ie(Y,b,ue)};function ie(Y,ue,Pe){Pe===null?Y.matrix.copy(ue.matrixWorld):(Y.matrix.copy(Pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ue.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ue.projectionMatrix),Y.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Sd*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)};let de=null;function _e(Y,ue){if(h=ue.getViewerPose(c||a),m=ue,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let He=!1;Pe.length!==b.cameras.length&&(b.cameras.length=0,He=!0);for(let qe=0;qe<Pe.length;qe++){let P=Pe[qe],ae=null;if(f!==null)ae=f.getViewport(P);else{let z=u.getViewSubImage(d,P);ae=z.viewport,qe===0&&(e.setRenderTargetTextures(p,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(p))}let F=W[qe];F===void 0&&(F=new Gn,F.layers.enable(qe),F.viewport=new Bn,W[qe]=F),F.matrix.fromArray(P.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(P.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(ae.x,ae.y,ae.width,ae.height),qe===0&&(b.matrix.copy(F.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),He===!0&&b.cameras.push(F)}}for(let Pe=0;Pe<M.length;Pe++){let He=v[Pe],qe=M[Pe];He!==null&&qe!==void 0&&qe.update(He,ue,c||a)}de&&de(Y,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),m=null}let Ce=new pg;Ce.setAnimationLoop(_e),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}};function fS(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,fg(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ui&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ui&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p).envMap;if(M&&(g.envMap.value=M,g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let v=t._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*v,n(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ui&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pS(t,e,n,i){let s={},r={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let E=v.program;i.uniformBlockBinding(M,E)}function c(M,v){let E=s[M.id];E===void 0&&(m(M),E=h(M),s[M.id]=E,M.addEventListener("dispose",g));let L=v.program;i.updateUBOMapping(M,L);let C=e.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function h(M){let v=u();M.__bindingPointIndex=v;let E=t.createBuffer(),L=M.__size,C=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,L,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,E),E}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],E=M.uniforms,L=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let C=0,R=E.length;C<R;C++){let W=Array.isArray(E[C])?E[C]:[E[C]];for(let b=0,w=W.length;b<w;b++){let j=W[b];if(f(j,C,b,L)===!0){let J=j.__offset,fe=Array.isArray(j.value)?j.value:[j.value],U=0;for(let H=0;H<fe.length;H++){let ee=fe[H],re=_(ee);typeof ee=="number"||typeof ee=="boolean"?(j.__data[0]=ee,t.bufferSubData(t.UNIFORM_BUFFER,J+U,j.__data)):ee.isMatrix3?(j.__data[0]=ee.elements[0],j.__data[1]=ee.elements[1],j.__data[2]=ee.elements[2],j.__data[3]=0,j.__data[4]=ee.elements[3],j.__data[5]=ee.elements[4],j.__data[6]=ee.elements[5],j.__data[7]=0,j.__data[8]=ee.elements[6],j.__data[9]=ee.elements[7],j.__data[10]=ee.elements[8],j.__data[11]=0):(ee.toArray(j.__data,U),U+=re.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,J,j.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(M,v,E,L){let C=M.value,R=v+"_"+E;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{let W=L[R];if(typeof C=="number"||typeof C=="boolean"){if(W!==C)return L[R]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function m(M){let v=M.uniforms,E=0,L=16;for(let R=0,W=v.length;R<W;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,j=b.length;w<j;w++){let J=b[w],fe=Array.isArray(J.value)?J.value:[J.value];for(let U=0,H=fe.length;U<H;U++){let ee=fe[U],re=_(ee),se=E%L;se!==0&&L-se<re.boundary&&(E+=L-se),J.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=E,E+=re.storage}}}let C=E%L;return C>0&&(E+=L-C),M.__size=E,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let E=a.indexOf(v.__bindingPointIndex);a.splice(E,1),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)t.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Xr=class{constructor(e={}){let{canvas:n=Ex(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),m=new Int32Array(4),_=null,g=null,p=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this._useLegacyLights=!1,this.toneMapping=hr,this.toneMappingExposure=1;let v=this,E=!1,L=0,C=0,R=null,W=-1,b=null,w=new Bn,j=new Bn,J=null,fe=new De(0),U=0,H=n.width,ee=n.height,re=1,se=null,ie=null,de=new Bn(0,0,H,ee),_e=new Bn(0,0,H,ee),Ce=!1,Y=new sl,ue=!1,Pe=!1,He=null,qe=new cn,P=new Se,ae=new N,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function z(){return R===null?re:1}let y=i;function oe(S,k){for(let q=0;q<S.length;q++){let Z=S[q],X=n.getContext(Z,k);if(X!==null)return X}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",I,!1),n.addEventListener("webglcontextcreationerror",G,!1),y===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),y=oe(k,S),y===null)throw oe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),y.getShaderPrecisionFormat===void 0&&(y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Q,ge,xe,dt,it,T,x,$,me,pe,le,Xe,Re,Fe,nt,$e,he,Nt,Oe,We,ze,Te,ke,Ct;function Bt(){Q=new N3(y),ge=new A3(y,Q,e),Q.init(ge),Te=new uS(y,Q,ge),xe=new cS(y,Q,ge),dt=new F3(y),it=new Kb,T=new hS(y,Q,xe,it,ge,Te,dt),x=new C3(v),$=new I3(v),me=new Wx(y,ge),ke=new w3(y,Q,me,ge),pe=new D3(y,me,dt,ke),le=new z3(y,pe,me,dt),Oe=new k3(y,ge,T),$e=new R3(it),Xe=new Zb(v,x,$,Q,ge,ke,$e),Re=new fS(v,it),Fe=new Qb,nt=new rS(Q,ge),Nt=new E3(v,x,$,xe,le,d,l),he=new lS(v,le,ge),Ct=new pS(y,dt,ge,xe),We=new T3(y,Q,dt,ge),ze=new U3(y,Q,dt,ge),dt.programs=Xe.programs,v.capabilities=ge,v.extensions=Q,v.properties=it,v.renderLists=Fe,v.shadowMap=he,v.state=xe,v.info=dt}Bt();let ft=new Bd(v,y);this.xr=ft,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let S=Q.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Q.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(S){S!==void 0&&(re=S,this.setSize(H,ee,!1))},this.getSize=function(S){return S.set(H,ee)},this.setSize=function(S,k,q=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,ee=k,n.width=Math.floor(S*re),n.height=Math.floor(k*re),q===!0&&(n.style.width=S+"px",n.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(H*re,ee*re).floor()},this.setDrawingBufferSize=function(S,k,q){H=S,ee=k,re=q,n.width=Math.floor(S*q),n.height=Math.floor(k*q),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,k,q,Z){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,k,q,Z),xe.viewport(w.copy(de).multiplyScalar(re).floor())},this.getScissor=function(S){return S.copy(_e)},this.setScissor=function(S,k,q,Z){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,k,q,Z),xe.scissor(j.copy(_e).multiplyScalar(re).floor())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(S){xe.setScissorTest(Ce=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(S=!0,k=!0,q=!0){let Z=0;if(S){let X=!1;if(R!==null){let Ie=R.texture.format;X=Ie===og||Ie===ag||Ie===rg}if(X){let Ie=R.texture.type,Je=Ie===ur||Ie===lr||Ie===pf||Ie===Gr||Ie===ig||Ie===sg,at=Nt.getClearColor(),ht=Nt.getClearAlpha(),Mt=at.r,mt=at.g,vt=at.b;Je?(f[0]=Mt,f[1]=mt,f[2]=vt,f[3]=ht,y.clearBufferuiv(y.COLOR,0,f)):(m[0]=Mt,m[1]=mt,m[2]=vt,m[3]=ht,y.clearBufferiv(y.COLOR,0,m))}else Z|=y.COLOR_BUFFER_BIT}k&&(Z|=y.DEPTH_BUFFER_BIT),q&&(Z|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",I,!1),n.removeEventListener("webglcontextcreationerror",G,!1),Fe.dispose(),nt.dispose(),it.dispose(),x.dispose(),$.dispose(),le.dispose(),ke.dispose(),Ct.dispose(),Xe.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ye),ft.removeEventListener("sessionend",Ue),He&&(He.dispose(),He=null),zt.stop()};function we(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=dt.autoReset,k=he.enabled,q=he.autoUpdate,Z=he.needsUpdate,X=he.type;Bt(),dt.autoReset=S,he.enabled=k,he.autoUpdate=q,he.needsUpdate=Z,he.type=X}function G(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function V(S){let k=S.target;k.removeEventListener("dispose",V),ce(k)}function ce(S){ve(S),it.remove(S)}function ve(S){let k=it.get(S).programs;k!==void 0&&(k.forEach(function(q){Xe.releaseProgram(q)}),S.isShaderMaterial&&Xe.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,q,Z,X,Ie){k===null&&(k=F);let Je=X.isMesh&&X.matrixWorld.determinant()<0,at=Fo(S,k,q,Z,X);xe.setMaterial(Z,Je);let ht=q.index,Mt=1;if(Z.wireframe===!0){if(ht=pe.getWireframeAttribute(q),ht===void 0)return;Mt=2}let mt=q.drawRange,vt=q.attributes.position,un=mt.start*Mt,zn=(mt.start+mt.count)*Mt;Ie!==null&&(un=Math.max(un,Ie.start*Mt),zn=Math.min(zn,(Ie.start+Ie.count)*Mt)),ht!==null?(un=Math.max(un,0),zn=Math.min(zn,ht.count)):vt!=null&&(un=Math.max(un,0),zn=Math.min(zn,vt.count));let mn=zn-un;if(mn<0||mn===1/0)return;ke.setup(X,Z,at,q,ht);let $i,nn=We;if(ht!==null&&($i=me.get(ht),nn=ze,nn.setIndex($i)),X.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*z()),nn.setMode(y.LINES)):nn.setMode(y.TRIANGLES);else if(X.isLine){let St=Z.linewidth;St===void 0&&(St=1),xe.setLineWidth(St*z()),X.isLineSegments?nn.setMode(y.LINES):X.isLineLoop?nn.setMode(y.LINE_LOOP):nn.setMode(y.LINE_STRIP)}else X.isPoints?nn.setMode(y.POINTS):X.isSprite&&nn.setMode(y.TRIANGLES);if(X.isBatchedMesh)nn.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)nn.renderInstances(un,mn,X.count);else if(q.isInstancedBufferGeometry){let St=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,O=Math.min(q.instanceCount,St);nn.renderInstances(un,mn,O)}else nn.render(un,mn)};function rt(S,k,q){S.transparent===!0&&S.side===Vn&&S.forceSinglePass===!1?(S.side=ui,S.needsUpdate=!0,Zn(S,k,q),S.side=dr,S.needsUpdate=!0,Zn(S,k,q),S.side=Vn):Zn(S,k,q)}this.compile=function(S,k,q=null){q===null&&(q=S),g=nt.get(q),g.init(),M.push(g),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),S!==q&&S.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights(v._useLegacyLights);let Z=new Set;return S.traverse(function(X){let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let Je=0;Je<Ie.length;Je++){let at=Ie[Je];rt(at,q,X),Z.add(at)}else rt(Ie,q,X),Z.add(Ie)}),M.pop(),g=null,Z},this.compileAsync=function(S,k,q=null){let Z=this.compile(S,k,q);return new Promise(X=>{function Ie(){if(Z.forEach(function(Je){it.get(Je).currentProgram.isReady()&&Z.delete(Je)}),Z.size===0){X(S);return}setTimeout(Ie,10)}Q.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let _t=null;function pt(S){_t&&_t(S)}function Ye(){zt.stop()}function Ue(){zt.start()}let zt=new pg;zt.setAnimationLoop(pt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(S){_t=S,ft.setAnimationLoop(S),S===null?zt.stop():zt.start()},ft.addEventListener("sessionstart",Ye),ft.addEventListener("sessionend",Ue),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,R),g=nt.get(S,M.length),g.init(),M.push(g),qe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(qe),Pe=this.localClippingEnabled,ue=$e.init(this.clippingPlanes,Pe),_=Fe.get(S,p.length),_.init(),p.push(_),qt(S,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(se,ie),this.info.render.frame++,ue===!0&&$e.beginShadows();let q=g.state.shadowsArray;if(he.render(q,S,k),ue===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset(),Nt.render(_,S),g.setupLights(v._useLegacyLights),k.isArrayCamera){let Z=k.cameras;for(let X=0,Ie=Z.length;X<Ie;X++){let Je=Z[X];xi(_,S,Je,Je.viewport)}}else xi(_,S,k);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,k),ke.resetDefaultState(),W=-1,b=null,M.pop(),M.length>0?g=M[M.length-1]:g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function qt(S,k,q,Z){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){Z&&ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(qe);let Je=le.update(S),at=S.material;at.visible&&_.push(S,Je,at,q,ae.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let Je=le.update(S),at=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ae.copy(S.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),ae.copy(Je.boundingSphere.center)),ae.applyMatrix4(S.matrixWorld).applyMatrix4(qe)),Array.isArray(at)){let ht=Je.groups;for(let Mt=0,mt=ht.length;Mt<mt;Mt++){let vt=ht[Mt],un=at[vt.materialIndex];un&&un.visible&&_.push(S,Je,un,q,ae.z,vt)}}else at.visible&&_.push(S,Je,at,q,ae.z,null)}}let Ie=S.children;for(let Je=0,at=Ie.length;Je<at;Je++)qt(Ie[Je],k,q,Z)}function xi(S,k,q,Z){let X=S.opaque,Ie=S.transmissive,Je=S.transparent;g.setupLightsView(q),ue===!0&&$e.setGlobalState(v.clippingPlanes,q),Ie.length>0&&yi(X,Ie,k,q),Z&&xe.viewport(w.copy(Z)),X.length>0&&Ft(X,k,q),Ie.length>0&&Ft(Ie,k,q),Je.length>0&&Ft(Je,k,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function yi(S,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let Ie=ge.isWebGL2;He===null&&(He=new ri(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Ki:ur,minFilter:tl,samples:Ie?4:0})),v.getDrawingBufferSize(P),Ie?He.setSize(P.x,P.y):He.setSize(Ed(P.x),Ed(P.y));let Je=v.getRenderTarget();v.setRenderTarget(He),v.getClearColor(fe),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let at=v.toneMapping;v.toneMapping=hr,Ft(S,q,Z),T.updateMultisampleRenderTarget(He),T.updateRenderTargetMipmap(He);let ht=!1;for(let Mt=0,mt=k.length;Mt<mt;Mt++){let vt=k[Mt],un=vt.object,zn=vt.geometry,mn=vt.material,$i=vt.group;if(mn.side===Vn&&un.layers.test(Z.layers)){let nn=mn.side;mn.side=ui,mn.needsUpdate=!0,Ke(un,q,Z,zn,mn,$i),mn.side=nn,mn.needsUpdate=!0,ht=!0}}ht===!0&&(T.updateMultisampleRenderTarget(He),T.updateRenderTargetMipmap(He)),v.setRenderTarget(Je),v.setClearColor(fe,U),v.toneMapping=at}function Ft(S,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Ie=S.length;X<Ie;X++){let Je=S[X],at=Je.object,ht=Je.geometry,Mt=Z===null?Je.material:Z,mt=Je.group;at.layers.test(q.layers)&&Ke(at,k,q,ht,Mt,mt)}}function Ke(S,k,q,Z,X,Ie){S.onBeforeRender(v,k,q,Z,X,Ie),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(v,k,q,Z,S,Ie),X.transparent===!0&&X.side===Vn&&X.forceSinglePass===!1?(X.side=ui,X.needsUpdate=!0,v.renderBufferDirect(q,k,Z,X,S,Ie),X.side=dr,X.needsUpdate=!0,v.renderBufferDirect(q,k,Z,X,S,Ie),X.side=Vn):v.renderBufferDirect(q,k,Z,X,S,Ie),S.onAfterRender(v,k,q,Z,X,Ie)}function Zn(S,k,q){k.isScene!==!0&&(k=F);let Z=it.get(S),X=g.state.lights,Ie=g.state.shadowsArray,Je=X.state.version,at=Xe.getParameters(S,X.state,Ie,k,q),ht=Xe.getProgramCacheKey(at),Mt=Z.programs;Z.environment=S.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(S.isMeshStandardMaterial?$:x).get(S.envMap||Z.environment),Mt===void 0&&(S.addEventListener("dispose",V),Mt=new Map,Z.programs=Mt);let mt=Mt.get(ht);if(mt!==void 0){if(Z.currentProgram===mt&&Z.lightsStateVersion===Je)return tr(S,at),mt}else at.uniforms=Xe.getUniforms(S),S.onBuild(q,at,v),S.onBeforeCompile(at,v),mt=Xe.acquireProgram(at,ht),Mt.set(ht,mt),Z.uniforms=at.uniforms;let vt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(vt.clippingPlanes=$e.uniform),tr(S,at),Z.needsLights=Oo(S),Z.lightsStateVersion=Je,Z.needsLights&&(vt.ambientLightColor.value=X.state.ambient,vt.lightProbe.value=X.state.probe,vt.directionalLights.value=X.state.directional,vt.directionalLightShadows.value=X.state.directionalShadow,vt.spotLights.value=X.state.spot,vt.spotLightShadows.value=X.state.spotShadow,vt.rectAreaLights.value=X.state.rectArea,vt.ltc_1.value=X.state.rectAreaLTC1,vt.ltc_2.value=X.state.rectAreaLTC2,vt.pointLights.value=X.state.point,vt.pointLightShadows.value=X.state.pointShadow,vt.hemisphereLights.value=X.state.hemi,vt.directionalShadowMap.value=X.state.directionalShadowMap,vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,vt.spotShadowMap.value=X.state.spotShadowMap,vt.spotLightMatrix.value=X.state.spotLightMatrix,vt.spotLightMap.value=X.state.spotLightMap,vt.pointShadowMap.value=X.state.pointShadowMap,vt.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=mt,Z.uniformsList=null,mt}function ti(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ya.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function tr(S,k){let q=it.get(S);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Fo(S,k,q,Z,X){k.isScene!==!0&&(k=F),T.resetTextureUnits();let Ie=k.fog,Je=Z.isMeshStandardMaterial?k.environment:null,at=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,ht=(Z.isMeshStandardMaterial?$:x).get(Z.envMap||Je),Mt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,mt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),vt=!!q.morphAttributes.position,un=!!q.morphAttributes.normal,zn=!!q.morphAttributes.color,mn=hr;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(mn=v.toneMapping);let $i=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=$i!==void 0?$i.length:0,St=it.get(Z),O=g.state.lights;if(ue===!0&&(Pe===!0||S!==b)){let lt=S===b&&Z.id===W;$e.setState(Z,S,lt)}let K=!1;Z.version===St.__version?(St.needsLights&&St.lightsStateVersion!==O.state.version||St.outputColorSpace!==at||X.isBatchedMesh&&St.batching===!1||!X.isBatchedMesh&&St.batching===!0||X.isInstancedMesh&&St.instancing===!1||!X.isInstancedMesh&&St.instancing===!0||X.isSkinnedMesh&&St.skinning===!1||!X.isSkinnedMesh&&St.skinning===!0||X.isInstancedMesh&&St.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&St.instancingColor===!1&&X.instanceColor!==null||St.envMap!==ht||Z.fog===!0&&St.fog!==Ie||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==$e.numPlanes||St.numIntersection!==$e.numIntersection)||St.vertexAlphas!==Mt||St.vertexTangents!==mt||St.morphTargets!==vt||St.morphNormals!==un||St.morphColors!==zn||St.toneMapping!==mn||ge.isWebGL2===!0&&St.morphTargetsCount!==nn)&&(K=!0):(K=!0,St.__version=Z.version);let D=St.currentProgram;K===!0&&(D=Zn(Z,k,X));let ne=!1,ye=!1,je=!1,Me=D.getUniforms(),be=St.uniforms;if(xe.useProgram(D.program)&&(ne=!0,ye=!0,je=!0),Z.id!==W&&(W=Z.id,ye=!0),ne||b!==S){Me.setValue(y,"projectionMatrix",S.projectionMatrix),Me.setValue(y,"viewMatrix",S.matrixWorldInverse);let lt=Me.map.cameraPosition;lt!==void 0&&lt.setValue(y,ae.setFromMatrixPosition(S.matrixWorld)),ge.logarithmicDepthBuffer&&Me.setValue(y,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Me.setValue(y,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,ye=!0,je=!0)}if(X.isSkinnedMesh){Me.setOptional(y,X,"bindMatrix"),Me.setOptional(y,X,"bindMatrixInverse");let lt=X.skeleton;lt&&(ge.floatVertexTextures?(lt.boneTexture===null&&lt.computeBoneTexture(),Me.setValue(y,"boneTexture",lt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Me.setOptional(y,X,"batchingTexture"),Me.setValue(y,"batchingTexture",X._matricesTexture,T));let ot=q.morphAttributes;if((ot.position!==void 0||ot.normal!==void 0||ot.color!==void 0&&ge.isWebGL2===!0)&&Oe.update(X,q,D),(ye||St.receiveShadow!==X.receiveShadow)&&(St.receiveShadow=X.receiveShadow,Me.setValue(y,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(be.envMap.value=ht,be.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),ye&&(Me.setValue(y,"toneMappingExposure",v.toneMappingExposure),St.needsLights&&Ma(be,je),Ie&&Z.fog===!0&&Re.refreshFogUniforms(be,Ie),Re.refreshMaterialUniforms(be,Z,re,ee,He),Ya.upload(y,ti(St),be,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ya.upload(y,ti(St),be,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Me.setValue(y,"center",X.center),Me.setValue(y,"modelViewMatrix",X.modelViewMatrix),Me.setValue(y,"normalMatrix",X.normalMatrix),Me.setValue(y,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let lt=Z.uniformsGroups;for(let gt=0,Lt=lt.length;gt<Lt;gt++)if(ge.isWebGL2){let ct=lt[gt];Ct.update(ct,D),Ct.bind(ct,D)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return D}function Ma(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Oo(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,q){it.get(S.texture).__webglTexture=k,it.get(S.depthTexture).__webglTexture=q;let Z=it.get(S);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,k){let q=it.get(S);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,q=0){R=S,L=k,C=q;let Z=!0,X=null,Ie=!1,Je=!1;if(S){let ht=it.get(S);ht.__useDefaultFramebuffer!==void 0?(xe.bindFramebuffer(y.FRAMEBUFFER,null),Z=!1):ht.__webglFramebuffer===void 0?T.setupRenderTarget(S):ht.__hasExternalTextures&&T.rebindTextures(S,it.get(S.texture).__webglTexture,it.get(S.depthTexture).__webglTexture);let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(Je=!0);let mt=it.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(mt[k])?X=mt[k][q]:X=mt[k],Ie=!0):ge.isWebGL2&&S.samples>0&&T.useMultisampledRTT(S)===!1?X=it.get(S).__webglMultisampledFramebuffer:Array.isArray(mt)?X=mt[q]:X=mt,w.copy(S.viewport),j.copy(S.scissor),J=S.scissorTest}else w.copy(de).multiplyScalar(re).floor(),j.copy(_e).multiplyScalar(re).floor(),J=Ce;if(xe.bindFramebuffer(y.FRAMEBUFFER,X)&&ge.drawBuffers&&Z&&xe.drawBuffers(S,X),xe.viewport(w),xe.scissor(j),xe.setScissorTest(J),Ie){let ht=it.get(S.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+k,ht.__webglTexture,q)}else if(Je){let ht=it.get(S.texture),Mt=k||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,ht.__webglTexture,q||0,Mt)}W=-1},this.readRenderTargetPixels=function(S,k,q,Z,X,Ie,Je){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Je!==void 0&&(at=at[Je]),at){xe.bindFramebuffer(y.FRAMEBUFFER,at);try{let ht=S.texture,Mt=ht.format,mt=ht.type;if(Mt!==Zi&&Te.convert(Mt)!==y.getParameter(y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let vt=mt===Ki&&(Q.has("EXT_color_buffer_half_float")||ge.isWebGL2&&Q.has("EXT_color_buffer_float"));if(mt!==ur&&Te.convert(mt)!==y.getParameter(y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(mt===cr&&(ge.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Z&&q>=0&&q<=S.height-X&&y.readPixels(k,q,Z,X,Te.convert(Mt),Te.convert(mt),Ie)}finally{let ht=R!==null?it.get(R).__webglFramebuffer:null;xe.bindFramebuffer(y.FRAMEBUFFER,ht)}}},this.copyFramebufferToTexture=function(S,k,q=0){let Z=Math.pow(2,-q),X=Math.floor(k.image.width*Z),Ie=Math.floor(k.image.height*Z);T.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,q,0,0,S.x,S.y,X,Ie),xe.unbindTexture()},this.copyTextureToTexture=function(S,k,q,Z=0){let X=k.image.width,Ie=k.image.height,Je=Te.convert(q.format),at=Te.convert(q.type);T.setTexture2D(q,0),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,q.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Z,S.x,S.y,X,Ie,Je,at,k.image.data):k.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Z,S.x,S.y,k.mipmaps[0].width,k.mipmaps[0].height,Je,k.mipmaps[0].data):y.texSubImage2D(y.TEXTURE_2D,Z,S.x,S.y,Je,at,k.image),Z===0&&q.generateMipmaps&&y.generateMipmap(y.TEXTURE_2D),xe.unbindTexture()},this.copyTextureToTexture3D=function(S,k,q,Z,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ie=S.max.x-S.min.x+1,Je=S.max.y-S.min.y+1,at=S.max.z-S.min.z+1,ht=Te.convert(Z.format),Mt=Te.convert(Z.type),mt;if(Z.isData3DTexture)T.setTexture3D(Z,0),mt=y.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)T.setTexture2DArray(Z,0),mt=y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,Z.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,Z.unpackAlignment);let vt=y.getParameter(y.UNPACK_ROW_LENGTH),un=y.getParameter(y.UNPACK_IMAGE_HEIGHT),zn=y.getParameter(y.UNPACK_SKIP_PIXELS),mn=y.getParameter(y.UNPACK_SKIP_ROWS),$i=y.getParameter(y.UNPACK_SKIP_IMAGES),nn=q.isCompressedTexture?q.mipmaps[X]:q.image;y.pixelStorei(y.UNPACK_ROW_LENGTH,nn.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,nn.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,S.min.x),y.pixelStorei(y.UNPACK_SKIP_ROWS,S.min.y),y.pixelStorei(y.UNPACK_SKIP_IMAGES,S.min.z),q.isDataTexture||q.isData3DTexture?y.texSubImage3D(mt,X,k.x,k.y,k.z,Ie,Je,at,ht,Mt,nn.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),y.compressedTexSubImage3D(mt,X,k.x,k.y,k.z,Ie,Je,at,ht,nn.data)):y.texSubImage3D(mt,X,k.x,k.y,k.z,Ie,Je,at,ht,Mt,nn),y.pixelStorei(y.UNPACK_ROW_LENGTH,vt),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,un),y.pixelStorei(y.UNPACK_SKIP_PIXELS,zn),y.pixelStorei(y.UNPACK_SKIP_ROWS,mn),y.pixelStorei(y.UNPACK_SKIP_IMAGES,$i),X===0&&Z.generateMipmaps&&y.generateMipmap(mt),xe.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){L=0,C=0,R=null,xe.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===gf?"display-p3":"srgb",n.unpackColorSpace=Xt.workingColorSpace===ah?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Yt?Wr:cg}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wr?Yt:Os}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},kd=class extends Xr{};kd.prototype.isWebGL1Renderer=!0;var eo=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},zd=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Md,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new N,Vc=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)ni.fromBufferAttribute(this,n),ni.applyMatrix4(e),this.setXYZ(n,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)ni.fromBufferAttribute(this,n),ni.applyNormalMatrix(e),this.setXYZ(n,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)ni.fromBufferAttribute(this,n),ni.transformDirection(e),this.setXYZ(n,ni.x,ni.y,ni.z);return this}setX(e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Ds(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Ds(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Ds(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Ds(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Jt(n,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new bt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pr=class extends us{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Wo=new N,ka=new N,za=new N,Ha=new Se,Xo=new Se,yg=new cn,pc=new N,$o=new N,mc=new N,k0=new Se,ud=new Se,z0=new Se,$r=class extends Ln{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new Qt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zd(n,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new Vc(i,3,0,!1)),Ba.setAttribute("uv",new Vc(i,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new Se(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ka.setFromMatrixScale(this.matrixWorld),yg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),za.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ka.multiplyScalar(-za.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;gc(pc.set(-.5,-.5,0),za,a,ka,s,r),gc($o.set(.5,-.5,0),za,a,ka,s,r),gc(mc.set(.5,.5,0),za,a,ka,s,r),k0.set(0,0),ud.set(1,0),z0.set(1,1);let o=e.ray.intersectTriangle(pc,$o,mc,!1,Wo);if(o===null&&(gc($o.set(-.5,.5,0),za,a,ka,s,r),ud.set(0,1),o=e.ray.intersectTriangle(pc,mc,$o,!1,Wo),o===null))return;let l=e.ray.origin.distanceTo(Wo);l<e.near||l>e.far||n.push({distance:l,point:Wo.clone(),uv:Hr.getInterpolation(Wo,pc,$o,mc,k0,ud,z0,new Se),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function gc(t,e,n,i,s,r){Ha.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Xo.x=r*Ha.x-s*Ha.y,Xo.y=s*Ha.x+r*Ha.y):Xo.copy(Ha),t.copy(e),t.x+=Xo.x,t.y+=Xo.y,t.applyMatrix4(yg)}var Wc=class extends bt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ga=new cn,H0=new cn,_c=[],G0=new Bs,mS=new cn,qo=new jt,Yo=new Wn,mr=class extends jt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mS)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ga),G0.copy(e.boundingBox).applyMatrix4(Ga),this.boundingBox.union(G0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ga),Yo.copy(e.boundingSphere).applyMatrix4(Ga),this.boundingSphere.union(Yo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ga),H0.multiplyMatrices(i,Ga),qo.matrixWorld=H0,qo.raycast(e,_c);for(let a=0,o=_c.length;a<o;a++){let l=_c[a];l.instanceId=r,l.object=this,n.push(l)}_c.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Hd=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},V0=new cn,Gd=new Dc,vc=new Wn,xc=new N,Qi=class extends Ln{constructor(e=new Qt,n=new Hd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;V0.copy(s).invert(),Gd.copy(e.ray).applyMatrix4(V0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);xc.fromBufferAttribute(u,g),W0(xc,g,l,s,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)xc.fromBufferAttribute(u,m),W0(xc,m,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function W0(t,e,n,i,s,r,a){let o=Gd.distanceSqToPoint(t);if(o<n){let l=new N;Gd.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ks=class extends Ei{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Se:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new N,s=[],r=[],a=[],o=new N,l=new cn;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Hn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(Hn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rl=class extends di{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new Se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vd=class extends rl{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var yc=new N,dd=new vf,fd=new vf,pd=new vf,to=class extends di{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new N){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yc.subVectors(s[0],s[1]).add(s[0]),c=yc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),dd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),fd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),pd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(dd.calc(l),fd.calc(l),pd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function X0(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function gS(t,e){let n=1-t;return n*n*e}function _S(t,e){return 2*(1-t)*t*e}function vS(t,e){return t*t*e}function Ko(t,e,n,i){return gS(t,e)+_S(t,n)+vS(t,i)}function xS(t,e){let n=1-t;return n*n*n*e}function yS(t,e){let n=1-t;return 3*n*n*t*e}function MS(t,e){return 3*(1-t)*t*t*e}function bS(t,e){return t*t*t*e}function Jo(t,e,n,i,s){return xS(t,e)+yS(t,n)+MS(t,i)+bS(t,s)}var Xc=class extends di{constructor(e=new Se,n=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new Se){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Jo(e,s.x,r.x,a.x,o.x),Jo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wd=class extends di{constructor(e=new N,n=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new N){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Jo(e,s.x,r.x,a.x,o.x),Jo(e,s.y,r.y,a.y,o.y),Jo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends di{constructor(e=new Se,n=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Se){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Se){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xd=class extends di{constructor(e=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new N){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends di{constructor(e=new Se,n=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Se){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ko(e,s.x,r.x,a.x),Ko(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$d=class extends di{constructor(e=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new N){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ko(e,s.x,r.x,a.x),Ko(e,s.y,r.y,a.y),Ko(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Se){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(X0(o,l.x,c.x,h.x,u.x),X0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Se().fromArray(s))}return this}},$0=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:to,CubicBezierCurve:Xc,CubicBezierCurve3:Wd,EllipseCurve:rl,LineCurve:$c,LineCurve3:Xd,QuadraticBezierCurve:qc,QuadraticBezierCurve3:$d,SplineCurve:Yc}),qd=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $0[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new $0[s.type]().fromJSON(s))}return this}},jc=class extends qd{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new $c(this.currentPoint.clone(),new Se(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new qc(this.currentPoint.clone(),new Se(e,n),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Xc(this.currentPoint.clone(),new Se(e,n),new Se(i,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Yc(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new rl(e,n,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zc=class t extends Qt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Hn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/n,u=new N,d=new Se,f=new N,m=new N,_=new N,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=n;M++){let v=i+M*h*s,E=Math.sin(v),L=Math.cos(v);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*E,u.y=e[C].y,u.z=e[C].x*L,a.push(u.x,u.y,u.z),d.x=M/n,d.y=C/(e.length-1),o.push(d.x,d.y);let R=l[3*C+0]*E,W=l[3*C+1],b=l[3*C+0]*L;c.push(R,W,b)}}for(let M=0;M<n;M++)for(let v=0;v<e.length-1;v++){let E=v+M*e.length,L=E,C=E+e.length,R=E+e.length+1,W=E+1;r.push(L,C,W),r.push(R,W,C)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var gr=class t extends Qt{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;M(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function M(){let E=new N,L=new N,C=0,R=(n-e)/i;for(let W=0;W<=r;W++){let b=[],w=W/r,j=w*(n-e)+e;for(let J=0;J<=s;J++){let fe=J/s,U=fe*l+o,H=Math.sin(U),ee=Math.cos(U);L.x=j*H,L.y=-w*i+g,L.z=j*ee,u.push(L.x,L.y,L.z),E.set(H,R,ee).normalize(),d.push(E.x,E.y,E.z),f.push(fe,1-w),b.push(m++)}_.push(b)}for(let W=0;W<s;W++)for(let b=0;b<r;b++){let w=_[b][W],j=_[b+1][W],J=_[b+1][W+1],fe=_[b][W+1];h.push(w,j,fe),h.push(j,J,fe),C+=6}c.addGroup(p,C,0),p+=C}function v(E){let L=m,C=new Se,R=new N,W=0,b=E===!0?e:n,w=E===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let j=m;for(let J=0;J<=s;J++){let U=J/s*l+o,H=Math.cos(U),ee=Math.sin(U);R.x=b*ee,R.y=g*w,R.z=b*H,u.push(R.x,R.y,R.z),d.push(0,w,0),C.x=H*.5+.5,C.y=ee*.5*w+.5,f.push(C.x,C.y),m++}for(let J=0;J<s;J++){let fe=L+J,U=j+J;E===!0?h.push(U,U+1,fe):h.push(U+1,U,fe),W+=3}c.addGroup(p,W,E===!0?1:2),p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kc=class t extends gr{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var al=class extends jc{constructor(e){super(e),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new jc().fromJSON(s))}return this}},SS={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Mg(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=RS(t,e,r,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let m=n;m<s;m+=n)u=t[m],d=t[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ol(r,a,n,o,l,f,0),a}};function Mg(t,e,n,i,s){let r,a;if(s===kS(t,e,n,i)>0)for(r=e;r<n;r+=i)a=q0(r,t[r],t[r+1],a);else for(r=n-i;r>=e;r-=i)a=q0(r,t[r],t[r+1],a);return a&&ch(a,a.next)&&(cl(a),a=a.next),a}function qr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ch(n,n.next)||fn(n.prev,n,n.next)===0)){if(cl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ol(t,e,n,i,s,r,a){if(!t)return;!a&&r&&NS(t,i,s,r);let o=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,r?wS(t,i,s,r):ES(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),cl(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=TS(qr(t),e,n),ol(t,e,n,i,s,r,2)):a===2&&AS(t,e,n,i,s,r):ol(qr(t),e,n,i,s,r,1);break}}}function ES(t){let e=t.prev,n=t,i=t.next;if(fn(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Xa(s,o,r,l,a,c,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wS(t,e,n,i){let s=t.prev,r=t,a=t.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Yd(f,m,e,n,i),M=Yd(_,g,e,n,i),v=t.prevZ,E=t.nextZ;for(;v&&v.z>=p&&E&&E.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Xa(o,h,l,u,c,d,v.x,v.y)&&fn(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=f&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Xa(o,h,l,u,c,d,E.x,E.y)&&fn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Xa(o,h,l,u,c,d,v.x,v.y)&&fn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=M;){if(E.x>=f&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Xa(o,h,l,u,c,d,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function TS(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;!ch(s,r)&&bg(s,i,i.next,r)&&ll(s,r)&&ll(r,s)&&(e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),cl(i),cl(i.next),i=t=r),i=i.next}while(i!==t);return qr(i)}function AS(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&FS(a,o)){let l=Sg(a,o);a=qr(a,a.next),l=qr(l,l.next),ol(a,e,n,i,s,r,0),ol(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function RS(t,e,n,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=Mg(t,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(US(c));for(s.sort(CS),r=0;r<s.length;r++)n=PS(s[r],n);return n}function CS(t,e){return t.x-e.x}function PS(t,e){let n=LS(t,e);if(!n)return e;let i=Sg(n,t);return qr(i,i.next),qr(n,n.next)}function LS(t,e){let n=e,i=-1/0,s,r=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){let d=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=r&&d>i&&(i=d,s=n.x<n.next.x?n:n.next,d===r))return s}n=n.next}while(n!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&Xa(a<c?r:i,a,l,c,a<c?i:r,a,n.x,n.y)&&(u=Math.abs(a-n.y)/(r-n.x),ll(n,t)&&(u<h||u===h&&(n.x>s.x||n.x===s.x&&IS(s,n)))&&(s=n,h=u)),n=n.next;while(n!==o);return s}function IS(t,e){return fn(t.prev,t,e.prev)<0&&fn(e.next,t,t.next)<0}function NS(t,e,n,i){let s=t;do s.z===0&&(s.z=Yd(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,DS(s)}function DS(t){let e,n,i,s,r,a,o,l,c=1;do{for(n=t,t=null,r=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(a>1);return t}function Yd(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function US(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Xa(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function FS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!OS(t,e)&&(ll(t,e)&&ll(e,t)&&BS(t,e)&&(fn(t.prev,t,e.prev)||fn(t,e.prev,e))||ch(t,e)&&fn(t.prev,t,t.next)>0&&fn(e.prev,e,e.next)>0)}function fn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ch(t,e){return t.x===e.x&&t.y===e.y}function bg(t,e,n,i){let s=bc(fn(t,e,n)),r=bc(fn(t,e,i)),a=bc(fn(n,i,t)),o=bc(fn(n,i,e));return!!(s!==r&&a!==o||s===0&&Mc(t,n,e)||r===0&&Mc(t,i,e)||a===0&&Mc(n,t,i)||o===0&&Mc(n,e,i))}function Mc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function bc(t){return t>0?1:t<0?-1:0}function OS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&bg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ll(t,e){return fn(t.prev,t,t.next)<0?fn(t,e,t.next)>=0&&fn(t,t.prev,e)>=0:fn(t,e,t.prev)<0||fn(t,t.next,e)<0}function BS(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Sg(t,e){let n=new jd(t.i,t.x,t.y),i=new jd(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function q0(t,e,n,i){let s=new jd(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function jd(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kS(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var Qo=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];Y0(e),j0(i,e);let a=e.length;n.forEach(Y0);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,j0(i,n[l]);let o=SS.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Y0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function j0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Jc=class t extends Qt{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(n-e)/s,f=new N,m=new Se;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/n+1)/2,m.y=(f.y/n+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let M=p+g,v=M,E=M+i+1,L=M+i+2,C=M+1;o.push(v,E,C),o.push(E,L,C)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hl=class t extends Qt{constructor(e=new al([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(n),f=d.shape,m=d.holes;Qo.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let M=m[g];Qo.isClockWise(M)===!0&&(m[g]=M.reverse())}let _=Qo.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){let M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){let M=_[g],v=M[0]+u,E=M[1]+u,L=M[2]+u;i.push(v,E,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return zS(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function zS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var Qc=class t extends Qt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let M=[],v=p/i,E=0;p===0&&a===0?E=.5/n:p===i&&l===Math.PI&&(E=-.5/n);for(let L=0;L<=n;L++){let C=L/n;u.x=-e*Math.cos(s+C*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(C+E,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<n;M++){let v=h[p][M+1],E=h[p][M],L=h[p+1][M],C=h[p+1][M+1];(p!==0||a>0)&&f.push(v,E,C),(p!==i-1||l<Math.PI)&&f.push(E,L,C)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eh=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yr=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var no=class extends us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Sc(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function HS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var io=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zd=class extends io{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zm,endingEnd:Zm}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Km:r=e,o=2*n-i;break;case Jm:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Km:a=e,l=2*i-n;break;case Jm:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-n)/(s-n),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,E=f*g-f*_;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+M*a[c+L]+v*a[l+L]+E*a[u+L];return r}},Kd=class extends io{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jd=class extends io{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},es=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sc(n,this.TimeBufferType),this.values=Sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Sc(e.times,Array),values:Sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case wc:n=this.InterpolantFactoryMethodDiscrete;break;case Tc:n=this.InterpolantFactoryMethodLinear;break;case zu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wc;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&HS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=n[u+m];if(_!==n[d+m]||_!==n[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=Tc;var jr=class extends es{};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=wc;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qd=class extends es{};Qd.prototype.ValueTypeName="color";var ef=class extends es{};ef.prototype.ValueTypeName="number";var tf=class extends io{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)Ji.slerpFlat(r,0,a,c-o,a,c,l);return r}},ul=class extends es{InterpolantFactoryMethodLinear(e){return new tf(this.times,this.values,this.getValueSize(),e)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.DefaultInterpolation=Tc;ul.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends es{};Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=wc;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends es{};nf.prototype.ValueTypeName="vector";var Z0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},sf=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},GS=new sf,dl=class{constructor(e){this.manager=e!==void 0?e:GS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var rf=class extends dl{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Z0.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=nl("img");function l(){h(),Z0.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var th=class extends dl{constructor(e){super(e)}load(e,n,i,s){let r=new Ei,a=new rf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}},nh=class extends Ln{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},ih=class extends nh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},md=new cn,K0=new N,J0=new N,af=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;K0.setFromMatrixPosition(e.matrixWorld),n.position.copy(K0),J0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(J0),n.updateMatrixWorld(),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var of=class extends af{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends nh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Q0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=Q0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function Q0(){return(typeof performance>"u"?Date:performance).now()}var xf="\\[\\]\\.:\\/",VS=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",WS="[^"+xf.replace("\\.","")+"]",XS=/((?:WC+[\/:])*)/.source.replace("WC",yf),$S=/(WCOD+)?/.source.replace("WCOD",WS),qS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),YS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),jS=new RegExp("^"+XS+$S+qS+YS+"$"),ZS=["material","materials","bones","map"],lf=class{constructor(e,n,i){let s=i||ln.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},ln=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(VS,"")}static parseTrackName(e){let n=jS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ZS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=lf;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NA=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var hh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KS=new Qa(-1,1,1,-1,0,1),Mf=class extends Qt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},JS=new Mf,vr=class{constructor(e){this._mesh=new jt(JS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uh=class extends wi{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_r.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fl=class extends wi{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dh=class extends wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fh=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,n=new ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ki}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uh(hh),this.copyPass.material.blending=hs,this.clock=new sh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fl!==void 0&&(a instanceof fl?i=!0:a instanceof dh&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ph=class extends wi{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var wg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ao=class t extends wi{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ri(r,a,{type:Ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ri(r,a,{type:Ki});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ri(r,a,{type:Ki});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=wg;this.highPassUniforms=_r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=hh;this.copyUniforms=_r.clone(h.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new vr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}};ao.BlurDirectionX=new Se(1,0);ao.BlurDirectionY=new Se(0,1);var Tg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mh=class extends wi{constructor(){super();let e=Tg;this.uniforms=_r.clone(e.uniforms),this.material=new eh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xt.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===df?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ff&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ai=Math.PI*2,Rg=(t,e,n)=>Math.min(n,Math.max(e,t)),ts=(t,e,n)=>t+(e-t)*n,Ag=(t,e,n)=>{let i=Rg((n-t)/(e-t),0,1);return i*i*(3-2*i)};function bf(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function oo(t){return t=Rg(t,0,1),2.28*Math.pow(1-t,.88)+.085}var QS=`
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
`,eE=`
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
`;function tE(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createRadialGradient(512/2,512/2,512*.03,512/2,512/2,512*.505);s.addColorStop(0,"rgba(203,232,247,.96)"),s.addColorStop(.22,"rgba(168,213,237,.91)"),s.addColorStop(.47,"rgba(107,164,201,.74)"),s.addColorStop(.71,"rgba(55,112,151,.46)"),s.addColorStop(.9,"rgba(20,64,93,.16)"),s.addColorStop(1,"rgba(4,24,36,0)"),i.fillStyle=s,i.beginPath(),i.arc(512/2,512/2,512*.505,0,ai),i.fill(),i.save(),i.globalCompositeOperation="screen";for(let a=0;a<46;a++){let o=t()*ai,l=Math.sqrt(t())*512*.38,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l*.92,u=18+t()*40,d=i.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(224,244,255,${.035+t()*.07})`),d.addColorStop(1,"rgba(224,244,255,0)"),i.fillStyle=d,i.fillRect(c-u,h-u,u*2,u*2)}i.restore();for(let a=0;a<1500;a++){let o=t()*ai,l=Math.pow(t(),.62)*512*.415,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=.25+t()*.62,d=.6+Math.pow(t(),2.3)*2.2;i.fillStyle=t()<.24?`rgba(255,231,180,${u})`:`rgba(225,247,255,${u})`,i.beginPath(),i.arc(c,h,d,0,ai),i.fill()}i.save(),i.globalCompositeOperation="lighter";for(let a=0;a<34;a++){let o=t()*ai,l=Math.sqrt(t())*512*.36,c=512/2+Math.cos(o)*l,h=512/2+Math.sin(o)*l,u=3+t()*7;i.strokeStyle=`rgba(238,248,255,${.3+t()*.45})`,i.lineWidth=.9+t(),i.beginPath(),i.moveTo(c-u,h),i.lineTo(c+u,h),i.moveTo(c,h-u),i.lineTo(c,h+u),i.stroke()}i.restore();let r=new ks(n);return r.colorSpace=Yt,r.anisotropy=4,r}function nE(){let n=document.createElement("canvas");n.width=128,n.height=256;let i=n.getContext("2d"),s=bf(627);i.fillStyle="#2a1a12",i.fillRect(0,0,128,256);for(let a=0;a<150;a++){let o=s()*128,l=s()*256,c=16+s()*74;i.strokeStyle=s()<.5?`rgba(10,6,4,${.24+s()*.32})`:`rgba(112,73,45,${.12+s()*.2})`,i.lineWidth=1+s()*2.2,i.beginPath(),i.moveTo(o,l),i.bezierCurveTo(o+(s()-.5)*9,l+c*.3,o+(s()-.5)*10,l+c*.7,o+(s()-.5)*8,l+c),i.stroke()}let r=new ks(n);return r.colorSpace=Yt,r.wrapS=r.wrapT=el,r.repeat.set(2,3),r}function iE(t=8675309,e=19){let n=bf(t),i=[],s=[],r=[.055,.155,.075],a=[.085,.235,.105],o=[.27,.55,.26];function l(u,d,f){return[ts(u[0],d[0],f),ts(u[1],d[1],f),ts(u[2],d[2],f)]}function c(u,d){i.push(u[0],u[1],u[2]),s.push(d[0],d[1],d[2])}for(let u=0;u<e;u++){let d=u/e,f=d*.3,m=[(n()-.5)*.085,(n()-.5)*.085,f+(n()-.5)*.035],_=n()*ai,g=.25+(.63-.23*d)*Math.pow(n(),.72),p=Math.sin(g)*Math.cos(_),M=Math.sin(g)*Math.sin(_)*.86,v=Math.cos(g),E=(.22+.34*n())*(1-.24*d),L=[p,M,v],C=-v,R=.05+.2*n(),W=p,b=Math.hypot(C,R,W)||1;C/=b,R/=b,W/=b;let w=(.011+.012*n())*(.85+.2*n()),j=[m[0]+L[0]*E*.38+C*w,m[1]+L[1]*E*.38+R*w,m[2]+L[2]*E*.38+W*w],J=[m[0]+L[0]*E*.6-C*w,m[1]+L[1]*E*.6-R*w,m[2]+L[2]*E*.6-W*w],fe=[m[0]+L[0]*E,m[1]+L[1]*E,m[2]+L[2]*E],U=l(r,a,.2+.45*n()),H=l(a,o,.35+.5*n());c(m,U),c(j,H),c(fe,l(H,o,.65)),c(m,U),c(fe,l(H,o,.65)),c(J,H)}let h=new Qt;return h.setAttribute("position",new Rt(i,3)),h.setAttribute("color",new Rt(s,3)),h.computeVertexNormals(),h.boundingSphere=new Wn(new N(0,0,.2),.8),h}function Cg(t,e={}){let n=e.bottom??-3.3,i=e.top??3.25,s=e.starY??3.64,r=i-n,a=bf(20261225),o=new Xr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});o.setClearColor(0,0),o.outputColorSpace=Yt,o.toneMapping=Kr,o.toneMappingExposure=1.12;let l=new eo,c=new Gn(34,1,.1,100);c.position.set(0,.05,15.4);let h=new ih(12115442,860440,1.05);l.add(h);let u=new so(13100031,3);u.position.set(-5.5,7.5,8.5),l.add(u);let d=new so(6480056,1.9);d.position.set(6.5,3,-5),l.add(d);let f=new so(16759154,1.05);f.position.set(1.5,-4.5,6),l.add(f);let m=new Ui;l.add(m);let _=tE(a),g=new Xn({map:_,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}),p=new jt(new ds(8.2,8.2),g);p.rotation.x=-Math.PI/2,p.position.y=n-.075,p.renderOrder=2,m.add(p);let M=nE(),v=new jt(new gr(.075,.23,r-.08,12,1,!0),new Yr({map:M,color:11836034,roughness:.96,metalness:0}));v.position.y=n+.04+(r-.08)/2,m.add(v);let E=new jt(new gr(.075,.36,.44,12,1,!1),new Yr({map:M,color:10717812,roughness:.98}));E.position.y=n-.02,m.add(E);let L=[];for(let G=0;G<=22;G++){let V=G/22;L.push(new Se(Math.max(.02,oo(V)*.56),n+V*r))}let C=new jt(new Zc(L,20),new no({color:new De(.018,.062,.03)}));C.scale.z=.92,C.position.y=0,m.add(C);let R=new Kc(1,1,18,1,!0),W=new no({color:new De(.025,.095,.045),side:Vn}),b=new mr(R,W,16),w=new Ln;for(let G=0;G<16;G++){let V=.075+G*.057,ce=oo(V)*(.63+.03*Math.sin(G*2.1)),ve=r/16*2.1;w.position.set(0,n+V*r-ve*.15,0),w.scale.set(ce,ve,ce*.93),w.rotation.set(0,G*1.37,0),w.updateMatrix(),b.setMatrixAt(G,w.matrix)}m.add(b);let j=iE(12172026,19),J=new no({vertexColors:!0,side:Vn}),fe=[],U=new Ji,H=new Ji,ee=new N(0,0,1),re=25;for(let G=0;G<re;G++){let V=ts(.055,.988,Math.pow(G/(re-1),.96)),ce=n+V*r,ve=oo(V),rt=Math.round(ts(25,7.5,Math.pow(V,.86))),_t=G*2.399963+.4*Math.sin(G*1.3);for(let pt=0;pt<rt;pt++){let Ye=_t+pt/rt*ai+(a()-.5)*.15,Ue=ve*(.8+.22*a())*(.95+.07*Math.sin(Ye*3+G)),zt=ts(.055,.018,V),qt=(.18+.38*Math.pow(1-V,1.05))*(.72+.55*a()),xi=Math.max(4,Math.round(ts(10,4.2,V)*(.85+.32*a()))),yi=(a()-.5)*.12,Ft=Math.cos(Ye),Ke=Math.sin(Ye);for(let Zn=0;Zn<xi;Zn++){let ti=ts(.12,1,Math.pow((Zn+a()*.4)/xi,.9)),tr=ts(zt,Ue,ti),Fo=ce-qt*Math.pow(ti,1.55)+(a()-.5)*.055,Ma=Ye+yi*ti,Oo=Math.cos(Ma),S=Math.sin(Ma),k=new N(Oo*tr,Fo,S*tr),q=Ue-zt,Z=-qt*1.55*Math.pow(Math.max(ti,.02),.55),X=new N(Oo*q,Z,S*q).normalize();X.y+=ts(.22,-.1,V)*(ti-.4)+(a()-.5)*.14,X.x+=(a()-.5)*.12,X.z+=(a()-.5)*.12,X.normalize(),U.setFromUnitVectors(ee,X),H.setFromAxisAngle(ee,a()*ai),U.multiply(H);let Ie=(.82+.4*a())*(.82+.3*(1-ti)*.4);fe.push({p:k,q:U.clone(),s:Ie})}}for(let pt=0;pt<Math.round(rt*.55);pt++){let Ye=_t+1.57+pt/Math.max(1,Math.round(rt*.55))*ai+(a()-.5)*.3,Ue=ve*(.48+.25*a()),zt=(.1+.25*(1-V))*(.7+.5*a());for(let qt=0;qt<2;qt++){let xi=qt===0?.35+a()*.2:.7+a()*.25,yi=Ue*xi,Ft=ce-zt*xi-.01,Ke=new N(Math.cos(Ye)*yi,Ft,Math.sin(Ye)*yi),Zn=new N(Math.cos(Ye),-zt/Math.max(.1,Ue)+.1,Math.sin(Ye)).normalize();U.setFromUnitVectors(ee,Zn),H.setFromAxisAngle(ee,a()*ai),U.multiply(H),fe.push({p:Ke,q:U.clone(),s:.7+.26*a()})}}}let se=new mr(j,J,fe.length);se.frustumCulled=!1;let ie=new De;for(let G=0;G<fe.length;G++){let V=fe[G];w.position.copy(V.p),w.quaternion.copy(V.q),w.scale.set(V.s,V.s,V.s),w.updateMatrix(),se.setMatrixAt(G,w.matrix);let ce=a()<.24,ve=ce?.46+a()*.05:.34+a()*.07,rt=.44+a()*.27,_t=(.31+a()*.27)*(ce?.9:1.04);ie.setHSL(ve,rt,_t),ie.r*=.75+a()*.27,ie.g*=.92+a()*.2,ie.b*=.74+a()*.36,se.setColorAt(G,ie)}se.instanceMatrix.needsUpdate=!0,se.instanceColor&&(se.instanceColor.needsUpdate=!0),m.add(se);let de=new Qc(1,16,12),_e=new Yr({color:16777215,roughness:.2,metalness:.5,emissive:new De(.055,.035,.02),emissiveIntensity:.5}),Ce=[[.95,.12,.13],[.82,.06,.1],[.9,.22,.18],[.94,.66,.2],[.95,.78,.39],[1,.88,.62],[.82,.91,.94],[.55,.79,.76]],Y=[],ue=58,Pe=0;for(;Y.length<ue&&Pe++<500;){let G=.065+a()*.865;if(G>.31&&G<.39&&a()<.45)continue;let V=a()*ai,ce=n+G*r-.05-a()*.16,ve=oo(G)*(.87+a()*.115),rt=(.09+Math.pow(a(),1.8)*.085)*(1-.22*G),_t=Math.floor(a()*Ce.length);if(a()<.45&&Y.push({x:Math.cos(V)*ve,y:ce,z:Math.sin(V)*ve,r:rt}),a()<.2){let pt=V+.14+a()*.8;Y.push({x:Math.cos(pt)*ve*.96,y:ce-.12-a()*.2,z:Math.sin(pt)*ve*.96,r:rt*(.72+a()*.2)})}}let He=new mr(de,_e,Y.length),qe=[],P=[];for(let G=0;G<Y.length;G++){let V=Y[G];w.position.set(V.x,V.y,V.z),w.quaternion.identity(),w.scale.setScalar(V.r),w.updateMatrix(),He.setMatrixAt(G,w.matrix);let ce=Ce[(G*7+3)%Ce.length],ve=new De(ce[0],ce[1],ce[2]);He.setColorAt(G,ve),qe.push(ve),P.push({x:V.x,y:V.y,z:V.z,r:V.r,col:ve})}He.instanceColor.needsUpdate=!0,He.frustumCulled=!1,m.add(He);let ae=new gr(.22,.3,.38,8),F=new Yr({color:new De(.7,.5,.22),roughness:.3,metalness:.8}),z=new mr(ae,F,Y.length);for(let G=0;G<Y.length;G++){let V=Y[G];w.position.set(V.x,V.y+V.r*.94,V.z),w.quaternion.identity(),w.scale.setScalar(V.r),w.updateMatrix(),z.setMatrixAt(G,w.matrix)}z.frustumCulled=!1,m.add(z);let y=new Xn({color:new De(.8,.65,.36),transparent:!0,opacity:.55,depthWrite:!1}),oe=new gr(.012,.012,1,4),Q=new mr(oe,y,Y.length);for(let G=0;G<Y.length;G++){let V=Y[G],ce=.12+a()*.15;w.position.set(V.x,V.y+V.r+ce/2-.01,V.z),w.quaternion.identity(),w.scale.set(1,ce,1),w.updateMatrix(),Q.setMatrixAt(G,w.matrix)}Q.frustumCulled=!1,m.add(Q);let ge=[],xe=[],dt=[],it=[],T=[[1,.82,.48],[1,.72,.36],[1,.93,.76],[1,.86,.61],[1,.64,.37]];function x(G,V,ce,ve,rt){ge.push(G,V,ce),xe.push(ve[0],ve[1],ve[2]),dt.push(rt),it.push(a())}function $(G,V,ce,ve,rt,_t,pt,Ye,Ue=1){for(let zt=0;zt<ve;zt++){if(zt%Ue!==0)continue;let qt=zt/(ve-1),xi=ts(rt,_t,qt),yi=V+ce*qt*G*ai+.18*Math.sin(qt*29+V),Ft=oo(xi)*pt*(.955+.1*Math.sin(qt*ai*7+V)),Ke=n+xi*r-.03+.055*Math.sin(qt*41+V),Zn=T[Math.floor(a()*T.length)],ti=.88+a()*.26;x(Math.cos(yi)*Ft,Ke,Math.sin(yi)*Ft,[Zn[0]*ti,Zn[1]*ti,Zn[2]*ti],Ye*(.72+.6*a()))}}$(4.6,.45,1,150,.075,.965,1.015,.72,1),$(3.3,2.2,-1,105,.06,.955,.985,.6,1),$(2.6,4,1,80,.085,.955,.9,.48,1);for(let G=0;G<85;G++){let V=.08+a()*.86,ce=a()*ai,ve=oo(V)*(.63+.36*a()),rt=T[Math.floor(a()*T.length)];x(Math.cos(ce)*ve,n+V*r-a()*.16,Math.sin(ce)*ve,rt,.36+a()*.33)}for(let G of P){let V=G.col;x(G.x,G.y+G.r*.12,G.z,[V.r*1.35+.08,V.g*1.15+.03,V.b*1.1+.02],G.r*(4.2+a()*1.3))}let me=new Qt;me.setAttribute("position",new Rt(ge,3)),me.setAttribute("aCol",new Rt(xe,3)),me.setAttribute("aSize",new Rt(dt,1)),me.setAttribute("aSeed",new Rt(it,1));let pe=new en({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:QS,fragmentShader:eE,transparent:!0,depthWrite:!1,depthTest:!0,blending:gn,toneMapped:!1}),le=new Qi(me,pe);le.frustumCulled=!1,le.renderOrder=5,m.add(le);let Xe=[],Re=[],Fe=[],nt=[];for(let G=0;G<190;G++){let V=a()*ai,ce=Math.sqrt(a())*3.4;Xe.push(Math.cos(V)*ce,n-.055+a()*.025,Math.sin(V)*ce*.62+.15);let ve=a()<.2;Re.push(ve?1:.72,ve?.86:.9,ve?.58:1),Fe.push(.22+a()*.68),nt.push(a())}let $e=new Qt;$e.setAttribute("position",new Rt(Xe,3)),$e.setAttribute("aCol",new Rt(Re,3)),$e.setAttribute("aSize",new Rt(Fe,1)),$e.setAttribute("aSeed",new Rt(nt,1));let he=pe.clone();he.uniforms={uTime:{value:0},uPixelRatio:{value:1}};let Nt=new Qi($e,he);Nt.frustumCulled=!1,Nt.renderOrder=3,m.add(Nt);let Oe=0,We=0,ze=0,Te=0,ke=0,Ct=0,Bt=(G,V,ce,ve,rt)=>G.map((_t,pt)=>_t+(V[pt]-_t)*ve+(ce[pt]-_t)*rt);function ft(G,V,ce){o.setPixelRatio(ce),o.setSize(G,V,!1),c.aspect=G/V,c.updateProjectionMatrix(),pe.uniforms.uPixelRatio.value=ce,he.uniforms.uPixelRatio.value=ce}function we(G,V,ce){V=Math.min(Math.max(V,1e-4),.05),ze=G;let ve=1;ce.mode==="greeting"?ve=0:ce.introT!=null?ve=Ag(5.2,7.35,ce.introT):ce.theme==="pine"?ve=1:ve=1-Ag(.015,.44,ce.expansion),We=ve;let rt=ve<Oe?4.2:ce.introT!=null?3:5;if(Oe+=(ve-Oe)*(1-Math.exp(-V*rt)),Oe<.0012&&(Oe=0),Oe>.9988&&(Oe=1),t.style.opacity!==String(Oe)&&(t.style.opacity=String(Oe)),Oe<=.002)return;let _t=ce.theme==="rose"?1:0,pt=ce.theme==="pine"?1:0;Te+=(_t-Te)*(1-Math.exp(-V*2.6)),ke+=(pt-ke)*(1-Math.exp(-V*2.6));let Ye=Bt([.78,.89,1],[1,.72,.85],[1,.86,.61],Te,ke),Ue=Bt([.38,.88,.72],[.95,.46,.76],[.55,.95,.6],Te,ke),zt=Bt([1,.73,.45],[1,.56,.6],[1,.6,.24],Te,ke),qt=Bt([1,1,1],[1,.87,.94],[.94,.86,.7],Te,ke);u.color.setRGB(Ye[0],Ye[1],Ye[2]),d.color.setRGB(Ue[0],Ue[1],Ue[2]),f.color.setRGB(zt[0],zt[1],zt[2]),g.color.setRGB(qt[0],qt[1],qt[2]),ce.introT==null&&(Ct+=V*ce.spin*(ce.mode==="galaxy"?.42:.145)*ke),m.rotation.y=Ct,m.rotation.z=Math.sin(G*.31)*.01+Math.sin(G*.19+1)*.006,m.scale.setScalar(1+.006*Math.sin(G*.86)),pe.uniforms.uTime.value=G,he.uniforms.uTime.value=G}function I(G){Oe<=.002||(c.position.copy(G.position),c.quaternion.copy(G.quaternion),c.fov=G.fov,c.aspect=G.aspect,c.updateProjectionMatrix(),o.render(l,c))}return{renderer:o,scene:l,camera:c,group:m,update:we,render:I,resize:ft,get strength(){return Oe},get instances(){return fe.length},get ornaments(){return Y.length},get lights(){return ge.length/3}}}var sE=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|Windows Phone|BlackBerry/i;function pl(t=window,e=navigator){let n=t.innerWidth||1280,i=t.innerHeight||720,s=n/i,r=e.userAgent||"",a=sE.test(r),o=/Macintosh/.test(r)&&(e.maxTouchPoints||0)>1,l=!1;try{l=!!(t.matchMedia&&t.matchMedia("(pointer: coarse)").matches)}catch{}let c=(e.maxTouchPoints||0)>0||l,h=l&&c&&Math.min(n,i)<=820,u=a||o||h?"phone":"desktop",d=u==="phone"&&s<1.15&&n<=1024;return{kind:u,touch:c,uaMobile:a,portraitPhone:d,width:n,height:i,aspect:s}}function gh(t,e=34){let n=Math.max(.3,t.aspect||1),s=4.95/(2*Math.tan(e*Math.PI/360)*n*.77),r=15.4*Math.max(1,1.55/n);return{mobile:t.portraitPhone,compactZ:t.portraitPhone?Math.min(25,Math.max(21.2,s)):r,introWideZ:t.portraitPhone?Math.min(31,Math.max(17,15.2*Math.max(1,1.58/n))):15.4*Math.max(1,1.58/n),galaxyZ:t.portraitPhone?18.6/n:(15.4+.75)*Math.max(1,1.58/n),memoryZ:t.portraitPhone?11.8/n:(15.4+.32)*Math.max(1,1.58/n),greetingZ:t.portraitPhone?13.8/n:(15.4+.05)*Math.max(1,1.58/n),label:`${t.kind} \xB7 ${t.width}\xD7${t.height}`}}function _h(t=pl()){let e=document.documentElement;return e.dataset.device=t.kind,e.dataset.framing=t.portraitPhone?"portrait":"landscape",t}var zs=Math.PI*2,xr=-3.3,rE=3.25,yh=rE-xr,vh=3.64,aE=4.55,Qn=(t,e,n)=>Math.min(n,Math.max(e,t)),ns=(t,e,n)=>t+(e-t)*n,fs=(t,e,n)=>{let i=Qn((n-t)/(e-t),0,1);return i*i*(3-2*i)},oE=t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2);function lE(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Sf(t){t=Qn(t,0,1);let e=2.28*Math.pow(1-t,.93)+.13,n=((t*5.15+.08)%1+1)%1,i=.86+.19*Math.pow(n,.72);return e*i}var xh=`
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
`,cE=`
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
    float h = clamp((position.y - (${xr.toFixed(3)})) / ${yh.toFixed(3)}, 0.0, 1.0);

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
`,hE=`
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
`,uE=`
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
`,dE=`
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
`,fE=`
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
`,pE=`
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
`,mE=`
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
`,gE=`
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
`;function _E(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.85)"),n.addColorStop(.4,"rgba(255,255,255,.28)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new ks(t);return i.colorSpace=Yt,i}function vE(){let n=document.createElement("canvas");n.width=1024,n.height=772;let i=n.getContext("2d"),s=24;function r(l,c,h,u,d){i.beginPath(),i.moveTo(l+d,c),i.arcTo(l+h,c,l+h,c+u,d),i.arcTo(l+h,c+u,l,c+u,d),i.arcTo(l,c+u,l,c,d),i.arcTo(l,c,l+h,c,d),i.closePath()}r(4,4,1016,764,s);let a=i.createLinearGradient(0,0,1024,772);a.addColorStop(0,"#fbf2dd"),a.addColorStop(.5,"#f4e8cd"),a.addColorStop(1,"#e7d7b6"),i.fillStyle=a,i.fill(),i.lineWidth=5,i.strokeStyle="rgba(132,105,58,.42)",i.stroke(),r(17,17,990,738,s-8),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,.55)",i.stroke();let o=new ks(n);return o.colorSpace=Yt,o.anisotropy=8,o}function xE(t,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=128;let r=s.getContext("2d"),a=e?64:62,o=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;for(r.font=o,r.textAlign="center",r.textBaseline="middle";r.measureText(t).width>940&&a>30;)a-=4,r.font=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;r.fillStyle="#58482e",r.fillText(t,1024/2,128/2+4);let l=new ks(s);return l.colorSpace=Yt,l.anisotropy=8,l}function Pg(t,e={}){let n=new Xr({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=Kr,n.toneMappingExposure=1,n.outputColorSpace=Yt;let i=1.55,s=document.getElementById("evergreenCanvas")||e.evergreenCanvas||null,r=null;if(s)try{r=Cg(s)}catch(O){console.warn("NOEL evergreen unavailable:",O)}let a=new eo,o=new Gn(34,1,.1,90);o.position.set(0,.05,15.2);let l=new fh(n);l.setPixelRatio(1);let c=new ph(a,o);l.addPass(c);let h=new ao(new Se(1280,720),.42,.34,.8);l.addPass(h),l.addPass(new mh);let u=_E(),d=vE(),f=new th,m=lE(20251225),_={value:new De(1,1,1)},g=new De(1,1,1),p=new De(1.26,.56,1.08),M=new De(1,1,1),v=new De(1.3,1.04,.7);function E(){let K=new Float32Array(12600),D=new Float32Array(4200),ne=new Float32Array(4200),ye=new Float32Array(4200),je=new Float32Array(4200*3),Me=[[.78,.9,1],[1,1,1],[.66,.88,1],[.88,.96,1],[.78,.96,.94]];for(let gt=0;gt<4200;gt++){K[gt*3]=(m()-.5)*23,K[gt*3+1]=(m()-.5)*12.4,K[gt*3+2]=-4+m()*6.2,D[gt]=.36+Math.pow(m(),2.4)*2.2,ne[gt]=m(),ye[gt]=m()<.45?.76+m()*.2:0;let Lt=Me[Math.floor(m()*Me.length)];je[gt*3]=Lt[0],je[gt*3+1]=Lt[1],je[gt*3+2]=Lt[2]}let be=new Qt;be.setAttribute("position",new bt(K,3)),be.setAttribute("aSize",new bt(D,1)),be.setAttribute("aSeed",new bt(ne,1)),be.setAttribute("aShape",new bt(ye,1)),be.setAttribute("aCol",new bt(je,3)),be.boundingSphere=new Wn(new N(0,0,0),50);let ot=new en({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_,uSizeMul:{value:1},uSpreadX:{value:1}},vertexShader:fE,fragmentShader:pE,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}),lt=new Qi(be,ot);return lt.frustumCulled=!1,lt.renderOrder=2,a.add(lt),{pts:lt,mat:ot}}let L=E();function C(){let K=new Float32Array(5100),D=new Float32Array(1700),ne=new Float32Array(1700),ye=new Float32Array(1700*3),je=[[.75,.87,1],[1,1,1],[1,.9,.72],[.62,.85,1],[.72,1,.9]];for(let lt=0;lt<1700;lt++){K[lt*3]=(m()-.5)*28,K[lt*3+1]=(m()-.5)*11.5,K[lt*3+2]=-12+m()*9,D[lt]=.35+Math.pow(m(),3)*1.2,ne[lt]=m();let gt=je[Math.floor(m()*je.length)];ye[lt*3]=gt[0],ye[lt*3+1]=gt[1],ye[lt*3+2]=gt[2]}let Me=new Qt;Me.setAttribute("position",new bt(K,3)),Me.setAttribute("aSize",new bt(D,1)),Me.setAttribute("aSeed",new bt(ne,1)),Me.setAttribute("aCol",new bt(ye,3)),Me.boundingSphere=new Wn(new N(0,0,0),60);let be=new en({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:_},vertexShader:mE,fragmentShader:xh,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}),ot=new Qi(Me,be);return ot.frustumCulled=!1,ot.renderOrder=1,a.add(ot),{pts:ot,mat:be}}let R=C(),W={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uAssemble:{value:1},uPulse:{value:0},uPixelRatio:{value:1},uTint:_,uTreeDim:{value:1}},b=new en({uniforms:W,vertexShader:cE,fragmentShader:xh,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn});function w(){let ye=new Float32Array(76500),je=new Float32Array(25500*3),Me=new Float32Array(25500*3),be=new Float32Array(25500*3),ot=new Float32Array(25500),lt=new Float32Array(25500),gt=[[.78,.94,1],[.52,.8,1],[.93,.98,1],[.6,.95,.92],[.74,.86,1],[.86,.93,1]],Lt=[[1,.86,.62],[1,.78,.48],[1,.93,.78],[1,.66,.52],[1,.76,.84]],ct=0;function dn(Wt,on,te){let Be=.95+(1-on)*4.55+Math.pow(m(),2)*.9,ut=te+(m()-.5)*.32;je[Wt*3]=Math.cos(ut)*Be,je[Wt*3+1]=(on-.52)*1.95+Math.sin(ut*3+on*6)*.24+(m()-.5)*.45,je[Wt*3+2]=Math.sin(ut)*Be*.55}function Cn(Wt){be[Wt*3]=m()*2-1,be[Wt*3+1]=m()*2-1,be[Wt*3+2]=m()*2-1}for(let Wt=0;Wt<24e3;Wt++,ct++){let on=Math.pow(m(),1.5),te=m()*zs,Be=Sf(on),ut=.22+.8*Math.pow(m(),.42),Ht=Be*ut,Ut=xr+on*yh+(m()-.5)*.07;ye[ct*3]=Math.cos(te)*Ht,ye[ct*3+1]=Ut,ye[ct*3+2]=Math.sin(te)*Ht*.92,dn(ct,on,te),Cn(ct);let Pt=m()<.09,bn=(Pt?Lt:gt)[Math.floor(m()*(Pt?Lt.length:gt.length))],Pi=.62+m()*.5;Me[ct*3]=bn[0]*Pi,Me[ct*3+1]=bn[1]*Pi,Me[ct*3+2]=bn[2]*Pi,ot[ct]=.12+Math.pow(m(),2.1)*.32,lt[ct]=m()}for(let Wt=0;Wt<1500;Wt++,ct++){let on=.05+m()*.86,te=m()*zs,Be=Sf(on)*(.95+m()*.07),ut=xr+on*yh+(m()-.5)*.05;ye[ct*3]=Math.cos(te)*Be,ye[ct*3+1]=ut,ye[ct*3+2]=Math.sin(te)*Be*.92,dn(ct,on,te),Cn(ct);let Ht=Lt[Math.floor(m()*Lt.length)],Ut=.82+m()*.5;Me[ct*3]=Ht[0]*Ut,Me[ct*3+1]=Ht[1]*Ut,Me[ct*3+2]=Ht[2]*Ut,ot[ct]=.4+Math.pow(m(),1.8)*.78,lt[ct]=m()}let tn=new Qt;tn.setAttribute("position",new bt(ye,3)),tn.setAttribute("aGal",new bt(je,3)),tn.setAttribute("aCol",new bt(Me,3)),tn.setAttribute("aRand",new bt(be,3)),tn.setAttribute("aSize",new bt(ot,1)),tn.setAttribute("aSeed",new bt(lt,1)),tn.boundingSphere=new Wn(new N(0,0,0),30);let Pn=new Qi(tn,b);return Pn.frustumCulled=!1,Pn.renderOrder=10,a.add(Pn),Pn}let j=w(),J={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uRibbonAlpha:{value:1},uTint:_},fe=new en({uniforms:J,vertexShader:hE,fragmentShader:uE,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,side:Vn}),U=[{turns:4.5,dir:1,bottom:-3.24,top:3.12,phase:.5,width:.06,a:[.78,.94,1],b:[.55,.84,1]},{turns:3.25,dir:-1,bottom:-3.28,top:3.1,phase:2.2,width:.046,a:[.72,.94,1],b:[.8,.98,.92]},{turns:5.2,dir:1,bottom:-3.2,top:3.06,phase:4.1,width:.034,a:[1,.86,.62],b:[1,.76,.5]},{turns:2.45,dir:-1,bottom:-3.25,top:3.08,phase:5.2,width:.031,a:[.78,.78,1],b:[.9,.8,1]}];function H(O){let ne=new Float32Array(2646),ye=new Float32Array(882*3),je=new Float32Array(882*3),Me=new Float32Array(882*2),be=[];for(let gt=0;gt<=440;gt++){let Lt=gt/440,ct=ns(O.bottom,O.top,Lt),dn=Qn((ct-xr)/yh,0,1),Cn=Math.max(Sf(dn)*1.012,.085),tn=O.phase+O.dir*Lt*O.turns*zs+.13*Math.sin(Lt*11+O.phase*1.7),Pn=Math.cos(tn)*Cn,Wt=Math.sin(tn)*Cn*.93,on=ct+Math.sin(Lt*26+O.phase)*.035,te=O.width*.5,Be=gt*2,ut=gt*2+1;ne[Be*3]=Pn,ne[Be*3+1]=on-te,ne[Be*3+2]=Wt,ne[ut*3]=Pn,ne[ut*3+1]=on+te,ne[ut*3+2]=Wt;let Ht=.95+(1-dn)*4.55,Ut=tn*.94+.25;for(let Ts of[Be,ut])ye[Ts*3]=Math.cos(Ut)*Ht,ye[Ts*3+1]=(dn-.52)*1.95+Math.sin(Ut*3+dn*6)*.24,ye[Ts*3+2]=Math.sin(Ut)*Ht*.55;let Pt=.5+.5*Math.sin(Lt*zs*2.2+O.phase*2),bn=O.a,Pi=O.b,Nr=[ns(bn[0],Pi[0],Pt),ns(bn[1],Pi[1],Pt),ns(bn[2],Pi[2],Pt)];for(let Ts of[Be,ut])je[Ts*3]=Nr[0],je[Ts*3+1]=Nr[1],je[Ts*3+2]=Nr[2];Me[Be*2]=0,Me[Be*2+1]=Lt,Me[ut*2]=1,Me[ut*2+1]=Lt,gt<440&&be.push(Be,ut,Be+2,ut,ut+2,Be+2)}let ot=new Qt;ot.setAttribute("position",new bt(ne,3)),ot.setAttribute("aGal",new bt(ye,3)),ot.setAttribute("aCol",new bt(je,3)),ot.setAttribute("aUv",new bt(Me,2)),ot.setIndex(be),ot.boundingSphere=new Wn(new N(0,0,0),30);let lt=new jt(ot,fe);return lt.frustumCulled=!1,lt.renderOrder=11,a.add(lt),lt}let ee=U.map(H),re=new Ui;function se(O,K){let D=new al;for(let ne=0;ne<10;ne++){let ye=ne%2===0?O:K,je=Math.PI/2+ne*Math.PI/5,Me=Math.cos(je)*ye,be=Math.sin(je)*ye;ne===0?D.moveTo(Me,be):D.lineTo(Me,be)}return D.closePath(),D}{let O=new hl(se(.55,.225)),K=new Xn({color:new De(1.25,1.05,.68),transparent:!0,opacity:.92,side:Vn,depthTest:!1,depthWrite:!1,blending:gn}),D=new jt(O,K);D.renderOrder=14,re.add(D);let ne=new hl(se(.68,.28)),ye=new Xn({color:new De(.48,.42,.28),transparent:!0,opacity:.32,side:Vn,depthTest:!1,depthWrite:!1,blending:gn}),je=new jt(ne,ye);je.rotation.z=Math.PI/5,je.renderOrder=14,re.add(je);let Me=new $r(new pr({map:u,color:new De(1,.86,.6),transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1,blending:gn}));Me.scale.set(2.7,2.7,1),Me.renderOrder=13,re.add(Me),re.position.set(0,vh,.12),a.add(re)}let ie=[];function de(O,K,D,ne){let ye=new Jc(O,O+K,140,1),je=new Xn({color:new De(ne[0],ne[1],ne[2]),transparent:!0,opacity:D,side:Vn,depthTest:!1,depthWrite:!1,blending:gn}),Me=new jt(ye,je);return Me.rotation.x=-Math.PI/2,Me.position.y=-3.72,Me.renderOrder=3,a.add(Me),Me}let _e=[de(1.65,.012,.24,[.55,.88,1]),de(2.25,.01,.13,[.7,.85,1]),de(2.95,.008,.08,[.8,.78,1])],Ce=[1.65,2.25,2.95],Y=1,ue=2/3,Pe=1.17,He=.882,qe=.0475,P=-.36,ae=[],F=new Ui;a.add(F);let z=[{caption:"Paris in gold",cn:"\u91D1\u8272\u5DF4\u9ECE",src:"assets/photos/photo-1.jpg",x:-2.3,y:.34,rot:.1,s:.86},{caption:"Tulips by the canal",cn:"\u8FD0\u6CB3\u8FB9\u7684\u90C1\u91D1\u9999",src:"assets/photos/photo-2.jpg",x:1.66,y:1.63,rot:-.1,s:.8},{caption:"Painted heavens",cn:"\u7A79\u9876\u4E0A\u7684\u753B",src:"assets/photos/photo-3.jpg",x:2.02,y:-.87,rot:.09,s:.85},{caption:"Under a Roman sky",cn:"\u7F57\u9A6C\u7684\u6674\u7A7A",src:"assets/photos/photo-4.jpg",x:-2.26,y:-1.62,rot:-.11,s:.88},{caption:"A quiet afternoon",cn:"\u5B89\u9759\u7684\u5348\u540E",src:"assets/photos/photo-5.jpg",x:-.3,y:-2.37,rot:.06,s:.83},{caption:"A bouquet of joy",cn:"\u82B1\u4E0E\u597D\u5FC3\u60C5",src:"assets/photos/photo-6.jpg",x:2.2,y:-2.24,rot:-.08,s:.85},{caption:"Autumn by the lake",cn:"\u6E56\u7554\u79CB\u8272",src:"assets/photos/photo-7.jpg",x:-1.52,y:2.13,rot:-.07,s:.76},{caption:"Lamplight & leaves",cn:"\u706F\u706B\u4E0E\u665A\u98CE",src:"assets/photos/photo-8.jpg",x:2.26,y:.42,rot:.11,s:.82}],y=[[.7,.9,1],[1,.88,.62],[.8,.9,1],[1,.86,.66]];function oe({src:O,caption:K,cn:D="",compact:ne,gal:ye,isCn:je=!1}){let Me=ae.length,be=new Ui,ot=y[Me%y.length],lt=new Xn({map:u,color:new De(...ot),transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,blending:gn}),gt=new jt(new ds(2.5,2.5),lt);gt.position.z=-.035,be.add(gt);let Lt=new Xn({map:d,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),ct=new jt(new ds(Pe,He),Lt);ct.position.z=0,be.add(ct);let dn=new Xn({color:1846324,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Cn=new jt(new ds(Y,ue),dn);Cn.position.set(0,qe,.005),be.add(Cn);let tn=xE(K||"A memory to keep",je),Pn=new Xn({map:tn,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Wt=new jt(new ds(.92,.115),Pn);Wt.position.set(0,P,.007),be.add(Wt),be.visible=!1,be.scale.setScalar(ne.s),F.add(be);let on=!1,te=f.load(O,()=>{on=!0,te.colorSpace=Yt,dn.map=te,dn.color.set(16777215),dn.needsUpdate=!0},void 0,()=>{});te.colorSpace=Yt,te.repeat.set(1,.8889),te.offset.set(0,.0556),te.wrapS=te.wrapT=Si,te.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let Be=100+Me*6;gt.renderOrder=Be,ct.renderOrder=Be+1,Cn.renderOrder=Be+2,Wt.renderOrder=Be+3;let ut={index:Me,group:be,halo:gt,bg:ct,photoMesh:Cn,capMesh:Wt,haloMat:lt,bgMat:Lt,photoMat:dn,capMat:Pn,tex:te,meta:{src:O,caption:K,cn:D},compact:ne,gal:ye,alpha:0,targetAlpha:0,curPos:new N(ne.x,ne.y,.55),curScale:ne.s,curRot:ne.rot,order:Be,isSelected:!1,loaded:!1};return ae.push(ut),ut}function Q(){z.forEach((O,K)=>{let D={r:2.9+(K*7+3)%5*.4,ang:.75+K*2.399,y:(K%2===0?-1:1)*(.35+K%4*.32),phase:K*1.37};oe({src:O.src,caption:O.caption,cn:O.cn,compact:{x:O.x,y:O.y,rot:O.rot,s:O.s},gal:D})})}Q();function ge(O){let K=O-z.length,D=K*2.399+.35,ne=1.05+.44*Math.sqrt(K+1.2),ye=Qn(Math.cos(D)*ne*1.58,-3.05,3.05),je=Qn(.05+Math.sin(D)*ne*1.08,-2.35,2.35);return{x:ye,y:je,rot:(K%3-1)*.085,s:.7+K%3*.035}}function xe({src:O,caption:K,cn:D="",isCn:ne=!1}){let ye=ae.length,je=ge(ye),Me={r:2.8+ye*3%5*.42,ang:ye*2.399+.5,y:(ye*.618%1-.5)*2.2,phase:ye*1.13};return oe({src:O,caption:K,cn:D,compact:je,gal:Me,isCn:ne})}let dt=.122,it=.62;function T(O){let K=Math.sin(O),D=Math.cos(O),ne=16*K*K*K,ye=13*D-5*Math.cos(2*O)-2*Math.cos(3*O)-Math.cos(4*O);return{x:-ne*dt,y:ye*dt+it}}function x(O,K,D){let ne=new Float32Array(K*3),ye=new Float32Array(K),je=new Float32Array(K),Me=new Float32Array(K*3),be=D.palette;for(let Lt=0;Lt<K;Lt++){let ct=m(),dn=O.getPointAt(ct),Cn=O.getPointAt(Math.min(1,ct+.004)),tn=Cn.x-dn.x,Pn=Cn.y-dn.y,Wt=Math.hypot(tn,Pn)||1,on=-Pn/Wt,te=tn/Wt,Be=(m()+m()+m()-1.5)/1.5,ut=(m()-.5)*.14;ne[Lt*3]=dn.x+on*Be*D.thickness+(m()-.5)*.025,ne[Lt*3+1]=dn.y+te*Be*D.thickness+(m()-.5)*.025,ne[Lt*3+2]=ut,ye[Lt]=Qn(ct+(m()-.5)*.006,0,1),je[Lt]=D.size*(.5+Math.pow(m(),2)*1.5);let Ht=be[Math.floor(m()*be.length)],Ut=.68+m()*.5;Me[Lt*3]=Ht[0]*Ut,Me[Lt*3+1]=Ht[1]*Ut,Me[Lt*3+2]=Ht[2]*Ut}let ot=new Qt;ot.setAttribute("position",new bt(ne,3)),ot.setAttribute("aOffset",new bt(ye,1)),ot.setAttribute("aSize",new bt(je,1)),ot.setAttribute("aCol",new bt(Me,3)),ot.boundingSphere=new Wn(new N(0,0,0),30);let lt=new en({uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0},uPixelRatio:{value:1},uTint:{value:new De(1,1,1)}},vertexShader:dE,fragmentShader:xh,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}),gt=new Qi(ot,lt);return gt.frustumCulled=!1,gt.renderOrder=15,a.add(gt),{pts:gt,mat:lt}}class $ extends di{getPoint(K,D=new N){let ne=T(K*zs);return D.set(ne.x,ne.y,.15)}}let me=new $,le=x(me,5600,{thickness:.095,size:.85,palette:[[.72,.92,1],[.92,.98,1],[.58,.8,1],[.8,1,.97],[.85,.82,1]]}),Xe=[],Re=3.02,Fe=1.25;for(let O=0;O<10;O++){let K=-Math.PI/2+O*Math.PI/5,D=(O%2===0?Re:Fe)*(1-.018*O/10);Xe.push(new N(Math.cos(K)*D,Math.sin(K)*D*.84+.44,.12*Math.sin(O*1.7)))}let nt=new to(Xe,!0,"catmullrom",.32),$e=x(nt,2100,{thickness:.048,size:.86,palette:[[1,.95,.8],[1,.82,.5],[.82,.95,1],[.68,.9,1],[1,.9,.63]]}),he=[];for(let O=0;O<=22;O++){let K=O/22,D=Math.PI*.22+K*zs*2.55,ne=ns(2.42,.26,Math.pow(K,.8));he.push(new N(Math.cos(D)*ne,ns(2.72,xr+.1,K),Math.sin(D)*ne*.62))}let Nt=new to(he,!1,"catmullrom",.4),Oe=x(Nt,2600,{thickness:.06,size:.94,palette:[[1,.92,.7],[.78,.95,1],[.7,.9,1],[1,.79,.46]]});Oe.pts.visible=!1,$e.pts.visible=!1;let We=new $r(new pr({map:u,color:new De(1.8,1.9,2),transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:gn}));We.scale.set(1.15,1.15,1),We.renderOrder=17,We.visible=!1,a.add(We);let ze=new $r(new pr({map:u,color:new De(3,3,3.2),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,blending:gn}));ze.scale.set(.42,.42,1),ze.renderOrder=18,ze.visible=!1,We.add(ze);let Te=new $r(new pr({map:u,color:new De(1,1,1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:gn}));Te.scale.set(1,1,1),Te.visible=!1,Te.renderOrder=20,a.add(Te);let ke={life:0,max:1,size:5,r:1,g:1,b:1},Ct=9e3,Bt=new Float32Array(Ct*3),ft=new Float32Array(Ct*3),we=new Float32Array(Ct),I=new Qt;I.setAttribute("position",new bt(Bt,3).setUsage(oh)),I.setAttribute("aCol",new bt(ft,3).setUsage(oh)),I.setAttribute("aSize",new bt(we,1).setUsage(oh)),I.boundingSphere=new Wn(new N(0,0,0),40);let G=new en({uniforms:{uPixelRatio:{value:1},uTint:_},vertexShader:gE,fragmentShader:xh,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}),V=new Qi(I,G);V.frustumCulled=!1,V.renderOrder=16,a.add(V);let ce=[],ve=["#9fe8ff","#ffffff","#ffe2a0","#c6b1ff","#8fdfff"],rt=["#ffe1a4","#ffd07a","#fff3d4","#ffbf86"],_t=["#ffa7d6","#ffd0e8","#ffe5c2","#c7b2ff"],pt=O=>O.map(K=>new De(K)),Ye={ice:pt(["#9fe8ff","#e8f8ff","#74d8ff","#b8edff"]),white:pt(["#ffffff","#e8f4ff","#d6e6ff"]),gold:pt(rt),rose:pt(_t),lilac:pt(["#c7b1ff","#e5d0ff","#9fb8ff","#ffffff"]),teal:pt(["#8fffe3","#c9fff4","#6fdfff","#ffffff"])};function Ue(O){let{x:K=0,y:D=0,z:ne=0,count:ye=400,speed:je=2.2,colors:Me=Ye.ice,life:be=1.8,gravity:ot=.45,drag:lt=1.1,size:gt=.22,ring:Lt=0,spread:ct=.3}=O;for(let dn=0;dn<ye&&!(ce.length>=Ct);dn++){let Cn,tn,Pn;if(Math.random()<Lt){let ut=Math.random()*zs,Ht=Math.random()*.9+.25,Ut=Math.random()*zs,Pt=Math.cos(ut),bn=Math.sin(ut)*Ht;Cn=Pt*Math.cos(Ut)-bn*Math.sin(Ut),tn=Pt*Math.sin(Ut)+bn*Math.cos(Ut),Pn=(Math.random()-.5)*.18}else{let ut=Math.random()*zs,Ht=Math.acos(2*Math.random()-1),Ut=Math.sin(Ht);Cn=Ut*Math.cos(ut),tn=Math.cos(Ht)*.92,Pn=Ut*Math.sin(ut)*.62}let Wt=je*(.28+Math.pow(Math.random(),.62)*.78),on=Me[Math.floor(Math.random()*Me.length)],te=.72+Math.random()*.6,Be=be*(.62+Math.random()*.44);ce.push({x:K+(Math.random()-.5)*ct,y:D+(Math.random()-.5)*ct,z:ne+(Math.random()-.5)*ct*.8,vx:Cn*Wt,vy:tn*Wt,vz:Pn*Wt,life:Be,maxLife:Be,gravity:ot,drag:lt,r:on.r*te,g:on.g*te,b:on.b*te,size:gt*(.5+Math.pow(Math.random(),1.5)*1.35)})}}let zt=1.2;function qt(){let O=this.theme==="rose",K=this.theme==="pine",D=this.mode==="greeting",ne=D?Ye.gold:O?_t:K||Math.random()<.5?rt:["#9fe8ff","#d8f2ff","#ffe2a0"],je=(Math.random()<.5?-1:1)*(2.8+Math.random()*2.2),Me=1.35+Math.random()*1.85;Ue({x:je,y:Me,z:-.4-Math.random(),count:300+Math.floor(Math.random()*120),speed:1.35+Math.random()*.75,colors:D?ne:pt(ne),life:1.7+Math.random()*.5,gravity:.32,drag:1.25,size:.17,ring:.18})}function xi(O){let K=ce.length;for(let D=K-1;D>=0;D--){let ne=ce[D];if(ne.life-=O,ne.life<=0){ce[D]=ce[K-1],ce.pop(),K--;continue}let ye=Math.exp(-ne.drag*O);ne.vx*=ye,ne.vy*=ye,ne.vz*=ye,ne.vy-=ne.gravity*O,ne.x+=ne.vx*O,ne.y+=ne.vy*O,ne.z+=ne.vz*O}K=ce.length;for(let D=0;D<K;D++){let ne=ce[D],ye=Qn(ne.life/ne.maxLife,0,1),je=Math.pow(ye,.72),Me=.86+.14*Math.sin(ne.life*40+D*1.7);Bt[D*3]=ne.x,Bt[D*3+1]=ne.y,Bt[D*3+2]=ne.z,ft[D*3]=ne.r*je*Me,ft[D*3+1]=ne.g*je*Me,ft[D*3+2]=ne.b*je*Me,we[D]=ne.size*(.45+.55*ye)}I.setDrawRange(0,K),I.attributes.position.needsUpdate=!0,I.attributes.aCol.needsUpdate=!0,I.attributes.aSize.needsUpdate=!0}function yi(){ce.length=0,I.setDrawRange(0,0)}function Ft(O,K,D,ne,ye,je,Me,be=.6){Te.position.set(O,K,D),ke.life=be,ke.max=be,ke.size=ne,ke.r=ye,ke.g=je,ke.b=Me,Te.visible=!0}let Ke={mode:"intro",introT:null,introPrev:-1,expansion:0,expansionTarget:0,spin:1,spinTarget:1,selected:-1,theme:"aurora",turbo:!1,memoryZoom:1,pointerX:0,pointerY:0,hoverIndex:-1,time:0,greetDim:1,startTime:0,ambientTimer:1.2,introEventIdx:0,distanceScale:1,viewAspect:1.777,width:1280,height:720,dpr:1,phone:!1,device:"desktop",touch:!1,frame:null},Zn=[{t:.12,x:0,y:3,z:.2,count:90,speed:.85,colors:Ye.gold.concat(Ye.white),life:.9,gravity:.03,drag:1.6,size:.16,ring:0,spread:.06},{t:2.3,x:0,y:.38,z:0,count:1600,speed:4.55,colors:Ye.gold.concat(Ye.white,Ye.ice,Ye.teal),life:2.05,gravity:.42,drag:1.18,size:.22,ring:.38,spread:.45},{t:2.66,x:0,y:.32,z:-.1,count:1100,speed:3.5,colors:Ye.lilac.concat(Ye.teal,Ye.gold),life:1.95,gravity:.32,drag:1.22,size:.19,ring:.5,spread:.38},{t:3.1,x:-2.45,y:1.15,z:-.6,count:500,speed:2,colors:Ye.gold,life:1.65,gravity:.36,drag:1.22,size:.18,ring:.25},{t:3.44,x:2.42,y:.95,z:-.5,count:500,speed:2.15,colors:Ye.teal,life:1.7,gravity:.34,drag:1.22,size:.18,ring:.25},{t:4.22,x:-2.25,y:-.55,z:-.5,count:420,speed:1.78,colors:Ye.lilac.concat(Ye.white),life:1.45,gravity:.34,drag:1.25,size:.17,ring:.2},{t:4.58,x:2.15,y:-.45,z:-.4,count:420,speed:1.8,colors:Ye.gold,life:1.45,gravity:.32,drag:1.25,size:.17,ring:.2},{t:5.32,x:0,y:xr+.16,z:.3,count:560,speed:1.65,colors:Ye.gold.concat(Ye.white),life:1.7,gravity:.16,drag:1.3,size:.18,ring:.55,spread:.35},{t:6.58,x:0,y:vh,z:.6,count:380,speed:1.55,colors:Ye.gold.concat(Ye.white,Ye.teal),life:1.5,gravity:.04,drag:1.5,size:.19,ring:.16}],ti=[{t:.1,x:0,y:3,z:.2,size:2.6,r:1,g:.9,b:.68,dur:.55},{t:2.3,x:0,y:.38,z:0,size:8,r:1,g:.93,b:.78,dur:.65},{t:3.12,x:0,y:.15,z:0,size:10.5,r:.86,g:.96,b:1,dur:.85},{t:5.32,x:0,y:xr+.4,z:.2,size:6.5,r:1,g:.86,b:.58,dur:.75},{t:6.58,x:0,y:vh,z:.8,size:3.8,r:1,g:.9,b:.65,dur:.65}];function tr(){Ke.introT=0,Ke.introPrev=-1,Ke.introEventIdx=0,Ke.expansion=0,Ke.expansionTarget=0,Ke.spin=1,Ke.spinTarget=1,Ke.selected=-1,Ke.mode="intro",Ke.ambientTimer=1.2,yi(),ke.life=0,Te.visible=!1,le.mat.uniforms.uProgress.value=0,le.mat.uniforms.uFade.value=0,$e.mat.uniforms.uProgress.value=0,$e.mat.uniforms.uFade.value=0,$e.pts.visible=!1,We.visible=!1,ze.visible=!1,Oe.mat.uniforms.uProgress.value=0,Oe.mat.uniforms.uFade.value=0,Oe.pts.visible=!1,W.uAssemble.value=-1,J.uRibbonAlpha.value=0,_e.forEach(O=>{O.visible=!1}),ae.forEach(O=>{O.alpha=0,O.targetAlpha=0,O.group.visible=!1})}function Fo(O){Ke.mode=O,O==="memory"&&Ke.selected<0&&(Ke.selected=ae.length?0:-1),O!=="memory"&&O!=="greeting"&&O!=="galaxy"&&(Ke.selected=-1)}function Ma(O){if(O===Ke.selected)return;if(Ke.selected=O,O<0){ae.forEach(D=>{D.isSelected=!1});return}ae.forEach(D=>{D.isSelected=D.index===O});let K=ae[O];K&&(K.halo.renderOrder=2e3,K.bg.renderOrder=2001,K.photoMesh.renderOrder=2002,K.capMesh.renderOrder=2003)}function Oo(O){if(O===ae[Ke.selected])return;let K=O.order;O.halo.renderOrder=K,O.bg.renderOrder=K+1,O.photoMesh.renderOrder=K+2,O.capMesh.renderOrder=K+3}function S(){let O=window.innerWidth,K=window.innerHeight,D=Math.min(window.devicePixelRatio||1,i);Ke.width=O,Ke.height=K,Ke.dpr=D,Ke.viewAspect=O/K;let ne=_h(pl());Ke.profile=ne,Ke.device=ne.kind,Ke.touch=ne.touch,Ke.phone=ne.portraitPhone,Ke.frame=gh(ne),Ke.distanceScale=Math.max(1,1.58/Ke.viewAspect),n.setPixelRatio(D),n.setSize(O,K,!1),l.setPixelRatio(D),l.setSize(O,K),o.aspect=O/K,o.updateProjectionMatrix(),r&&r.resize(O,K,D),[b,fe].forEach(ye=>{ye.uniforms.uPixelRatio&&(ye.uniforms.uPixelRatio.value=D)}),L.mat.uniforms.uPixelRatio.value=D,R.mat.uniforms.uPixelRatio.value=D,G.uniforms.uPixelRatio.value=D,le.mat.uniforms.uPixelRatio.value=D,$e.mat.uniforms.uPixelRatio.value=D,Oe.mat.uniforms.uPixelRatio.value=D,h.strength=Ke.viewAspect<1?.34:.42}window.addEventListener("resize",S),S();function k(O){Ke.theme=O,g.copy(O==="rose"?p:O==="pine"?v:M)}function q(O,K){Ke.pointerX=O,Ke.pointerY=K}function Z(O){Ke.introT=O}function X(){Ke.introT=null,Ke.mode="compact",le.mat.uniforms.uFade.value=0,le.pts.visible=!1,$e.pts.visible=!1,$e.mat.uniforms.uFade.value=0,We.visible=!1,ze.visible=!1,Oe.pts.visible=!1,Oe.mat.uniforms.uFade.value=0,W.uAssemble.value=1,J.uRibbonAlpha.value=1,Ke.expansion=0,Ke.expansionTarget=0,yi()}function Ie(O){Ke.expansionTarget=Qn(O,0,1)}function Je(O){Ke.expansion=Qn(O,0,1),Ke.expansionTarget=Ke.expansion}function at(O){Ke.spinTarget=O}function ht(){return Ke.expansion}function Mt(O=.25){Ke.pulse=Math.max(Ke.pulse||0,O)}function mt(){return ae.length}function vt(O){return ae[O]?ae[O].meta:null}function un(){return ae.map(O=>({index:O.index,caption:O.meta.caption,cn:O.meta.cn,src:O.meta.src}))}let zn=new N,mn=new N(0,.05,15.2);function $i(O,K){let D=Ke;D.time=O,K=Math.min(Math.max(K,1e-4),.05);let ne=D.expansionTarget,ye=D.spinTarget;D.mode==="intro"?(ne=0,ye=1):D.mode==="galaxy"?(ne=1,ye=D.turbo?3.9:1):D.mode==="memory"?(ne=1,ye=.55):D.mode==="greeting"?(ne=0,ye=.35):(ne=0,ye=1),D.expansionTarget=ne,D.spinTarget=ye;let je=D.mode==="greeting"?4.5:D.mode==="memory"||D.mode==="galaxy"?4.4:4.8;D.expansion+=(ne-D.expansion)*(1-Math.exp(-K*je)),Math.abs(ne-D.expansion)<6e-4&&(D.expansion=ne),D.spin+=(ye-D.spin)*(1-Math.exp(-K*3.2)),_.value.lerp(g,1-Math.exp(-K*3.6));let Me=D.mode==="greeting"?.28:1;D.greetDim+=(Me-D.greetDim)*(1-Math.exp(-K*3));let be=D.introT,ot=1,lt=1;if(be!=null){let te=Qn((be-.1)/2.1,0,1);ot=be<3.1?-1:Qn((be-3.1)/3.3,0,1),ot=ot<0?-1:fs(0,1,ot),lt=fs(5.05,6.8,be),D.introPrev<0&&(D.introPrev=-.001);for(let Pt of Zn)D.introPrev<Pt.t&&be>=Pt.t&&Ue(Pt);for(let Pt of ti)D.introPrev<Pt.t&&be>=Pt.t&&Ft(Pt.x,Pt.y,Pt.z,Pt.size,Pt.r,Pt.g,Pt.b,Pt.dur);D.introPrev=be,le.pts.visible=!1,le.mat.uniforms.uProgress.value=0,le.mat.uniforms.uFade.value=0,$e.mat.uniforms.uProgress.value=te,$e.mat.uniforms.uFade.value=1-fs(2.25,3.05,be),$e.pts.visible=be>=.04&&be<3.05;let Be=Qn((be-2.42)/2.86,0,1);Oe.mat.uniforms.uProgress.value=Be,Oe.mat.uniforms.uFade.value=1-fs(5.28,6.05,be),Oe.pts.visible=be>=2.38&&be<6.05;let ut=2.32,Ht=2.48,Ut=5.36;if(te>.005&&be<=ut){let Pt=nt.getPointAt(te);We.position.copy(Pt),We.visible=!0,ze.visible=!0;let bn=.9+.25*Math.sin(O*12);We.scale.setScalar(1+.35*te+.1*bn)}else if(be>=Ht&&be<5.96){let Pt=Nt.getPointAt(Be);We.position.copy(Pt),We.visible=!0,ze.visible=!0;let bn=(1.15+.22*Math.sin(Math.PI*Be))*(1-.9*fs(5.42,5.96,be));We.scale.setScalar(Math.max(.06,bn*(.96+.08*Math.sin(O*12))))}else We.visible=!1,ze.visible=!1}else le.pts.visible&&(le.pts.visible=!1,le.mat.uniforms.uFade.value=0),$e.pts.visible&&($e.pts.visible=!1,$e.mat.uniforms.uFade.value=0),Oe.pts.visible&&(Oe.pts.visible=!1,Oe.mat.uniforms.uFade.value=0),We.visible&&(We.visible=!1,ze.visible=!1);W.uAssemble.value=be==null?1:ot<0?-1:ot,r&&r.update(O,K,D);let gt=r?r.strength:0;be==null&&(lt=D.mode==="greeting"?1:fs(.02,.45,D.expansion));let Lt=D.theme==="pine"&&be==null&&D.mode!=="greeting";if(J.uRibbonAlpha.value=Lt?1:lt*(1-fs(0,.6,gt)*(be==null?1:.25)),be==null&&D.mode!=="memory"&&(D.ambientTimer-=K,D.ambientTimer<=0)){let te=D.mode==="galaxy"?1.9:D.mode==="greeting"?2.5:3.2;D.ambientTimer=te+Math.random()*2.3,ce.length<3500&&qt.call(D)}D.pulse=Math.max(0,(D.pulse||0)-K*3);let ct;if(D.phone){let te=D.frame.compactZ;if(D.mode==="intro"){let Be=D.frame.introWideZ,ut=fs(4.6,6.2,D.introT==null?99:D.introT);ct=ns(Be,te,ut)}else D.mode==="galaxy"?ct=D.frame.galaxyZ:D.mode==="memory"?ct=D.frame.memoryZ:D.mode==="greeting"?ct=D.frame.greetingZ:ct=te}else{let te=D.distanceScale,Be=0;D.mode==="galaxy"?Be=.75:D.mode==="memory"?Be=.32:D.mode==="greeting"&&(Be=.05),ct=D.frame.compactZ+Be*te}o.position.z+=(ct-o.position.z)*(1-Math.exp(-K*2.6));let dn=D.pointerX*.34,Cn=D.pointerY*.22;if(o.position.x+=(dn-o.position.x)*(1-Math.exp(-K*2)),o.position.y+=(.05+Cn-o.position.y)*(1-Math.exp(-K*2)),mn.set(0,.05,0),o.lookAt(mn),W.uTime.value=O,W.uExpansion.value=D.expansion,W.uSpin.value=D.spin,W.uPulse.value=D.pulse||0,W.uTreeDim.value=D.greetDim*(1-gt),J.uTime.value=O,J.uExpansion.value=D.expansion,J.uSpin.value=D.spin,L.mat.uniforms.uTime.value=O,D.phone){let te=2*Math.tan(Math.PI/180*17)*D.viewAspect*o.position.z,Be=D.frame.compactZ;L.mat.uniforms.uSpreadX.value=Qn(te/23*1.04,.2,.78),L.mat.uniforms.uSizeMul.value=.36*(o.position.z/Be)}else L.mat.uniforms.uSpreadX.value=1,L.mat.uniforms.uSizeMul.value=1;R.mat.uniforms.uTime.value=O,le.mat.uniforms.uTime.value=O,$e.mat.uniforms.uTime.value=O,Oe.mat.uniforms.uTime.value=O,le.mat.uniforms.uTint.value.copy(_.value),$e.mat.uniforms.uTint.value.copy(_.value),Oe.mat.uniforms.uTint.value.copy(_.value);let tn;if(be!=null){let te=Qn((be-6.42)/.85,0,1);tn=te<=0?0:oE(te)}else tn=1+.045*Math.sin(O*1.9);re.visible=tn>.002,re.scale.setScalar(Math.max(1e-4,tn)),re.rotation.z=.04*Math.sin(O*.55)+(be!=null?(1-Qn((be-6.42)/.85,0,1))*1.5:0),re.position.y=vh+.025*Math.sin(O*.9),_e.forEach((te,Be)=>{let ut=Ce[Be],Ht=ut*(1+1.25*D.expansion)*(.95+.04*Math.sin(O*.7+Be));te.scale.setScalar(Ht/ut);let Ut=be!=null?fs(5.55,6.8,be):1;te.visible=Ut>.01,te.material.opacity=(Be===0?.22:Be===1?.12:.07)*Ut*(1-.45*D.expansion),te.rotation.z=O*(.05+Be*.02)});let Pn=D.mode==="greeting",Wt=be!=null?fs(6.5,7.95,be):Pn?0:1;for(let te of ae){let Be=te.index,ut,Ht,Ut,Pt,bn,Pi=Wt,Nr=D.hoverIndex===Be&&(D.mode==="compact"||D.mode==="galaxy");if(D.mode==="memory"&&Be===D.selected)ut=0,Ht=.06,Ut=1.6,Pt=aE*(D.memoryZoom||1),bn=0,Pi=1;else if(D.mode==="memory"){let Li=te.gal.r,nr=te.gal.ang+O*(.055+.06*Li)*D.spin;ut=Math.cos(nr)*Li,Ht=te.gal.y+Math.sin(O*.7+nr*3+te.gal.phase)*.2,Ut=Math.sin(nr)*Li*.55,Pt=.8+.07*Math.sin(O*.8+Be),bn=te.compact.rot*.6,Pi=1}else if(D.expansion>.02&&D.mode!=="greeting"){let Li=te.gal.r,nr=te.gal.ang+O*(.055+.06*Li)*D.spin,T2=Math.cos(nr)*Li,A2=te.gal.y+Math.sin(O*.7+nr*3+te.gal.phase)*.2,R2=Math.sin(nr)*Li*.55,ko=D.expansion;ut=ns(te.compact.x,T2,ko),Ht=ns(te.compact.y,A2,ko),Ut=ns(.55,R2,ko),Pt=ns(te.compact.s,.84+.07*Math.sin(O*.8+Be),ko)*(Nr?1.07:1),bn=te.compact.rot*(1-ko)}else ut=te.compact.x,Ht=te.compact.y+Math.sin(O*.8+Be*1.7)*.028,Ut=.55,Pt=te.compact.s*(Nr?1.09:1)+.006*Math.sin(O*.9+Be),bn=te.compact.rot+.012*Math.sin(O*.7+Be*1.1);let Ts=1-Math.exp(-K*(Pi>te.alpha?2.6:3.8));te.alpha+=(Pi-te.alpha)*Ts;let Bo=D.mode==="memory"&&Be===D.selected?1-Math.exp(-K*5.2):1-Math.exp(-K*4.2);te.curPos.x+=(ut-te.curPos.x)*Bo,te.curPos.y+=(Ht-te.curPos.y)*Bo,te.curPos.z+=(Ut-te.curPos.z)*Bo,te.curScale+=(Pt-te.curScale)*Bo,te.curRot+=(bn-te.curRot)*Bo,te.group.position.copy(te.curPos),te.group.scale.setScalar(te.curScale),te.group.rotation.z=te.curRot;let vm=te.alpha>.006;if(te.group.visible=vm,vm){te.bgMat.opacity=te.alpha,te.photoMat.opacity=te.alpha,te.capMat.opacity=te.alpha;let Li=D.mode==="memory"&&Be===D.selected;te.haloMat.opacity=te.alpha*(Li?.16:Nr?.62:.44)*(.85+.15*Math.sin(O*1.7+Be)),!Li&&te.halo.renderOrder>=2e3?(te.halo.renderOrder=te.order,te.bg.renderOrder=te.order+1,te.photoMesh.renderOrder=te.order+2,te.capMesh.renderOrder=te.order+3):Li&&te.halo.renderOrder<2e3&&(te.halo.renderOrder=2e3,te.bg.renderOrder=2001,te.photoMesh.renderOrder=2002,te.capMesh.renderOrder=2003),te.bgMat.color.setRGB(1,1,1),te.photoMat.color.setRGB(1,1,1),te.capMat.color.setRGB(1,1,1)}}if(be==null&&(D.mode==="compact"||D.mode==="galaxy")){let te=-1,Be=.055*.055*(16/9)/D.viewAspect;for(let ut of ae){if(ut.alpha<.4)continue;zn.copy(ut.group.position).project(o);let Ht=zn.x-D.pointerX,Ut=zn.y-D.pointerY,Pt=Ht*Ht+Ut*Ut*.56;Pt<Be&&(Be=Pt,te=ut.index)}D.hoverIndex=te}else D.hoverIndex=-1;if(ke.life>0){ke.life-=K;let te=Qn(ke.life/ke.max,0,1);Te.visible=ke.life>0;let Be=ke.size*(1.15-.55*te+.08*Math.sin((1-te)*10));Te.scale.set(Be,Be,1),Te.material.color.setRGB(ke.r,ke.g,ke.b),Te.material.opacity=.62*Math.pow(te,1.2)*(.85+.15*Math.sin(O*30))}else Te.visible=!1;xi(K);let on=D.mode==="greeting"?.5:D.mode==="galaxy"?.46:.42;h.strength+=(on-h.strength)*(1-Math.exp(-K*2))}function nn(){r&&r.render(o),l.render()}function St(O,K={}){if(!O||!Ye)return;let D=K.dir||1,ne=Ye.gold,ye=Ye.white,je=Ye.ice,Me=Ye.teal,be=Ye.lilac,ot=Ye.rose;Ke.theme==="rose"?O==="OPEN_PALM"?(Ue({x:0,y:.12,z:.4,count:660,speed:3.5,colors:ot.concat(ne,ye),life:2,gravity:.18,drag:1.42,size:.19,ring:.24,spread:.7}),Ft(0,.25,.6,6.8,1,.62,.78,.7)):O==="FIST"?(Ue({x:0,y:.2,z:.3,count:380,speed:1.9,colors:ot.concat(ne),life:1.55,gravity:-.03,drag:1.75,size:.18,ring:.32,spread:.75}),Ft(0,.3,.6,3.2,1,.55,.72,.5)):O==="BACK"?Ue({x:0,y:.2,z:-.2,count:520,speed:2.7,colors:ot.concat(ne,ye),life:1.9,gravity:.08,drag:1.02,size:.18,ring:.78,spread:1.3}):O==="V"?(Ue({x:-1.55,y:1.05,z:.25,count:360,speed:1.95,colors:ot.concat(ne),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),Ue({x:1.55,y:1.05,z:.25,count:360,speed:1.95,colors:ot.concat(ne),life:1.95,gravity:.1,drag:1.3,size:.18,ring:.28}),Ft(0,.55,.6,5.6,1,.6,.76,.7)):O==="PINCH"?(Ue({x:0,y:.1,z:1.2,count:360,speed:1.55,colors:ot.concat(ne,ye),life:1.75,gravity:.18,drag:1.35,size:.18,ring:.25}),Ft(0,.25,1.2,4.2,1,.66,.8,.55)):O==="SWIPE"?(Ue({x:D*2.8,y:.5,z:-.2,count:460,speed:2.1,colors:ot.concat(ne,ye),life:1.75,gravity:.08,drag:1.18,size:.19,ring:.4,spread:.9}),Ft(D*2.1,.95,.5,3.2,1,.66,.8,.5)):O==="THEME"&&(Ue({x:0,y:.2,z:.2,count:520,speed:2.7,colors:ot.concat(ne),life:1.8,gravity:.1,drag:1.32,size:.18,ring:.55}),Ft(0,.35,.5,4.8,1,.68,.8,.6)):Ke.theme==="pine"?O==="OPEN_PALM"?(Ue({x:0,y:.12,z:.35,count:720,speed:3.35,colors:ne.concat(ye,Me),life:2.15,gravity:.24,drag:1.35,size:.2,ring:.3,spread:.75}),Ft(0,.25,.6,6.8,1,.86,.58,.75)):O==="FIST"?(Ue({x:0,y:2.55,z:.15,count:560,speed:1.62,colors:ne.concat(ye),life:2.15,gravity:.7,drag:1.3,size:.19,ring:.08,spread:2.5}),Ft(0,1.98,.4,2.8,1,.84,.58,.5)):O==="BACK"?(Ue({x:0,y:.25,z:-.2,count:680,speed:2.55,colors:ne.concat(ye,Me),life:1.95,gravity:.12,drag:1.1,size:.19,ring:.8,spread:1}),Ft(0,.6,.5,3.6,1,.86,.55,.6)):O==="V"?(Ue({x:0,y:.8,z:.2,count:680,speed:2.35,colors:ne.concat(ye,Me),life:2.25,gravity:-.18,drag:1.02,size:.2,ring:.12,spread:1.4}),Ft(0,1.25,.7,5.2,1,.85,.55,.7)):O==="PINCH"?(Ue({x:0,y:.1,z:1.2,count:330,speed:1.5,colors:ne.concat(ye),life:1.85,gravity:.16,drag:1.32,size:.19,ring:.22}),Ft(0,.25,1.2,4.4,1,.86,.56,.55)):O==="SWIPE"?(Ue({x:D*2.7,y:.3,z:-.2,count:540,speed:2.2,colors:ne.concat(ye),life:1.8,gravity:.1,drag:1.2,size:.2,ring:.36,spread:1}),Ft(D*2.1,.8,.55,3.4,1,.85,.55,.5)):O==="THEME"&&(Ue({x:0,y:.2,z:.2,count:560,speed:2.6,colors:ne.concat(ye),life:1.85,gravity:.14,drag:1.3,size:.19,ring:.5}),Ft(0,.35,.5,4.8,1,.86,.56,.6)):O==="OPEN_PALM"?(Ue({x:0,y:.2,z:.25,count:820,speed:3.8,colors:Me.concat(be,je,ye),life:2.3,gravity:.05,drag:1.68,size:.19,ring:.66,spread:.55}),Ue({x:0,y:.2,z:.25,count:240,speed:2.1,colors:ye.concat(Me),life:2,gravity:.02,drag:1.55,size:.17,ring:.86,spread:.3}),Ft(0,.3,.5,7.4,.58,.96,1,.8)):O==="FIST"?(Ue({x:0,y:.2,z:.2,count:560,speed:2.85,colors:je.concat(Me,be),life:1.7,gravity:.08,drag:1.7,size:.18,ring:.68,spread:.45}),Ft(0,.3,.5,3.4,.56,.94,1,.5)):O==="BACK"?(Ue({x:0,y:.2,z:-.1,count:800,speed:3.15,colors:Me.concat(be,je,ye),life:1.95,gravity:.03,drag:1.03,size:.18,ring:.9,spread:1.1}),Ft(0,.35,.5,4.2,.5,.92,1,.55)):O==="V"?(Ue({x:-1.85,y:1.35,z:.1,count:380,speed:2.2,colors:Me.concat(je),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),Ue({x:1.85,y:1.35,z:.1,count:360,speed:2.15,colors:be.concat(ne,ye),life:1.95,gravity:.15,drag:1.42,size:.18,ring:.28}),Ft(0,1.25,.5,4.6,.68,.88,1,.65)):O==="PINCH"?(Ue({x:0,y:.1,z:1.2,count:380,speed:1.65,colors:je.concat(Me,be,ye),life:1.8,gravity:.1,drag:1.42,size:.18,ring:.42}),Ft(0,.3,1.2,5.2,.6,.92,1,.55)):O==="SWIPE"?(Ue({x:D*2.5,y:.4,z:-.2,count:540,speed:2.35,colors:Me.concat(be,je),life:1.95,gravity:.04,drag:1.24,size:.18,ring:.72,spread:.6}),Ue({x:D*3.4,y:1,z:-.5,count:180,speed:1.75,colors:je.concat(ye),life:1.5,gravity:-.06,drag:1.5,size:.16,ring:.25,spread:.4}),Ft(D*2.2,.8,.5,3.8,.6,.93,1,.55)):O==="THEME"&&(Ue({x:0,y:.2,z:.2,count:600,speed:2.9,colors:Me.concat(be,je,ye),life:1.95,gravity:.06,drag:1.45,size:.19,ring:.58}),Ft(0,.35,.5,4.8,.58,.94,1,.6))}return tr(),{scene:a,camera:o,renderer:n,composer:l,bloomPass:h,state:Ke,treeUniforms:W,ribbonUniforms:J,resetIntro:tr,setMode:Fo,setSelected:Ma,setIntroTime:Z,skipIntro:X,setExpansionTarget:Ie,snapExpansion:Je,setSpin:at,getExpansion:ht,setTheme:k,setPointer:q,pulse:Mt,addPhoto:xe,getPhotoCount:mt,getPhotoMeta:vt,getPhotos:un,update:$i,render:nn,resize:S,spawnBurst:Ue,spawnFlash:Ft,playThemeGesture:St,photos:ae,evergreen:r,_clearFireworks:yi}}var mo=typeof self<"u"?self:{};function $1(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=mo,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function rn(t,e){t=t.split(".");for(var n,i=mo;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Jr(){throw Error("Invalid UTF8")}function Lg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Ef,yE,Mh=void 0,ME=typeof TextDecoder<"u",bE=typeof TextEncoder<"u";function q1(t){if(bE)t=(yE||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var Ig=$1(748402147,!0),SE=$1(1904398745,!1);function Ng(){var t=mo.navigator;return t&&(t=t.userAgent)?t:""}function eu(t){return eu[" "](t),t}eu[" "]=function(){};var Y1={},bl=null;function EE(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=bl[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}j1();for(var l=0;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function j1(){if(!bl){bl={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));Y1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];bl[r]===void 0&&(bl[r]=s)}}}}var wE=typeof Uint8Array<"u",Z1=!(Ng().indexOf("Trident")!=-1||Ng().indexOf("MSIE")!=-1)&&typeof btoa=="function",Dg=/[-_.]/g,TE={"-":"+",_:"/",".":"="};function AE(t){return TE[t]||""}function K1(t){if(!Z1)return EE(t);t=Dg.test(t)?t.replace(Dg,AE):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function rp(t){return wE&&t!=null&&t instanceof Uint8Array}var go={};function ap(t){J1(go);var e=t.h;return(e=e==null||rp(e)?e:typeof e=="string"?K1(e):null)==null?e:t.h=e}var RE,gs=class{i(){return new Uint8Array(ap(this)||0)}constructor(t,e){if(J1(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function aa(){return RE||=new gs(null,go)}function J1(t){if(t!==go)throw Error("illegal external caller")}function Q1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var CE=void 0;function Al(t){return Q1(t=Error(t),"warning"),t}function _o(t,e){if(t!=null){var n=CE??={},i=n[t]||0;i>=e||(n[t]=i+1,Q1(t=Error(),"incident"),(function(s){mo.setTimeout(()=>{throw s},0)})(t))}}function ca(){return typeof BigInt=="function"}var Eo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Zs(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var wr,PE=Zs("jas",void 0,!0),Ug=Zs(void 0,"0di"),ml=Zs(void 0,"1oa"),_s=Zs(void 0,Symbol()),LE=Zs(void 0,"0ub"),IE=Zs(void 0,"0ubs"),Df=Zs(void 0,"0ubsb"),NE=Zs(void 0,"0actk"),e_=Zs("m_m","Ka",!0),t_={Ba:{value:0,configurable:!0,writable:!0,enumerable:!1}},n_=Object.defineProperties,Ve=Eo?PE:"Ba",Fg=[];function Il(t,e){Eo||Ve in t||n_(t,t_),t[Ve]|=e}function Tn(t,e){Eo||Ve in t||n_(t,t_),t[Ve]=e}function wo(t){return Il(t,34),t}function Rl(t){return Il(t,8192),t}function op(t,e){return 2&e&&(t|=2),1|t}Tn(Fg,7),wr=Object.freeze(Fg);var i_={};function vo(t){return t!=null&&t[e_]===i_}function li(t,e){return e===void 0?t.i!==oa&&!!(2&t.B[Ve]):!!(2&e)&&t.i!==oa}var oa={};function tu(t,e){if(t!=null){if(typeof t=="string")t=t?new gs(t,go):aa();else if(!(t instanceof gs))if(rp(t))t=t.length?new gs(new Uint8Array(t),go):aa();else{if(!e)throw Error();t=void 0}}return t}var Nh=class{constructor(e,n,i){this.h=e,this.i=n,this.m=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.m,e.value)),e}[Symbol.iterator](){return this}};function s_(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var DE={};function Tr(t){return 128&t?DE:void 0}function nu(t){return t.Ja=!0,t}var UE=nu(t=>typeof t=="number"),Og=nu(t=>typeof t=="string"),FE=nu(t=>typeof t=="boolean"),iu=typeof mo.BigInt=="function"&&typeof mo.BigInt(0)=="bigint";function _n(t){var e=t;if(Og(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(UE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return iu?BigInt(t):t=FE(t)?t?"1":"0":Og(t)?t.trim()||"0":String(t)}var Uf=nu(t=>iu?t>=BE&&t<=zE:t[0]==="-"?Bg(t,OE):Bg(t,kE)),OE=Number.MIN_SAFE_INTEGER.toString(),BE=iu?BigInt(Number.MIN_SAFE_INTEGER):void 0,kE=Number.MAX_SAFE_INTEGER.toString(),zE=iu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Bg(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var r_,HE=typeof Uint8Array.prototype.slice=="function";function ha(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?cp(s,t,e,n):e.call(n,s,t)}function lp(t){var e=r_||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function a_(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:la(t,e)}function GE(t,e){return _n(ca()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):la(t,e))}function VE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=a_(t,e))=="number"?n?-t:t:n?"-"+t:t}function o_(t,e){return ca()?_n(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):_n(su(t,e))}function la(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else ca()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+kg(n)+kg(t));return n}function kg(t){return t=String(t),"0000000".slice(t.length)+t}function su(t,e){return 2147483648&e?ca()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+cp(t,e,la):la(t,e)}function ua(t,e,n){if(t.length<16)return ha(Number(t),e,n);if(ca())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?cp(s,r,e,n):e.call(n,s,r)}function cp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function is(t){return Array.prototype.slice.call(t)}var ta=typeof BigInt=="function"?BigInt.asIntN:void 0,Ff=typeof BigInt=="function"?BigInt.asUintN:void 0,ss=Number.isSafeInteger,Nl=Number.isFinite,br=Math.trunc,WE=_n(0);function Of(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Ai(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function Dh(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var XE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function To(t){switch(typeof t){case"bigint":return!0;case"number":return Nl(t);case"string":return XE.test(t);default:return!1}}function qs(t){if(t!=null){if(!Nl(t))throw Al("enum");t|=0}return t}function da(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Nl(t)?0|t:void 0}function l_(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Nl(t)?t>>>0:void 0}function c_(t,e){if(e??=1024,!To(t))throw Al("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return Uh(t);case"bigint":return String(ta(64,t));default:return Bf(t)}case 1024:switch(n){case"string":return d_(t);case"bigint":return _n(ta(64,t));default:return _n(ss(t)?t:Bf(t))}case 0:switch(n){case"string":return Uh(t);case"bigint":return _n(ta(64,t));default:return hp(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function h_(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function u_(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function hp(t){return t=br(t),ss(t)?t:ha(t,VE)}function Bf(t){return t=br(t),ss(t)?String(t):ha(t,su)}function Uh(t){var e=br(Number(t));return ss(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),u_(t)?t:ua(t,su))}function d_(t){var e=br(Number(t));return ss(e)?_n(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),ca()?_n(ta(64,BigInt(t))):_n(u_(t)?t:ua(t,su)))}function Fh(t){var e=typeof t;return t==null?t:e==="bigint"?_n(ta(64,t)):To(t)?e==="string"?d_(t):_n(ss(t)?t:Bf(t)):void 0}function up(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return _n(ta(64,t));if(To(t)){if(e==="string")return Uh(t);if(e==="number")return hp(t)}}function $E(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return _n(Ff(64,t));if(To(t)){if(e==="string")return e=br(Number(t)),ss(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=h_(t)?t:ua(t,la)),t;if(e==="number")return(function(n){return(n=br(n))>=0&&ss(n)?n:ha(n,a_)})(t)}}function f_(t){if(t==null||typeof t=="string"||t instanceof gs)return t}function p_(t){if(typeof t!="string")throw Error();return t}function Ws(t){if(t!=null&&typeof t!="string")throw Error();return t}function Yn(t){return t==null||typeof t=="string"?t:void 0}function dp(t,e,n,i){return vo(t)?t:Array.isArray(t)?((i=(n=0|t[Ve])|32&i|2&i)!==n&&Tn(t,i),new e(t)):(n?2&i?((t=e[Ug])||(wo((t=new e).B),t=e[Ug]=t),e=t):e=new e:e=void 0,e)}function qE(t,e,n){return e?c_(t,1024):Fh(t)??(n?WE:void 0)}function YE(t){return t}var jE={},ZE=(function(){try{return eu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),El=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},KE=ZE?(Object.setPrototypeOf(El.prototype,Map.prototype),Object.defineProperties(El.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),El):class extends Map{constructor(){super()}};function zg(t){return t}function wf(t){if(2&t.M)throw Error("Cannot mutate an immutable Map")}var JE,Ys=class extends KE{constructor(t,e,n=zg,i=zg){super(),this.M=0|t[Ve],this.N=e,this.Y=n,this.ga=this.N?QE:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.M),super.set(a,o)}}ba(t){return Rl(Array.from(super.entries(),t))}clear(){wf(this),super.clear()}delete(t){return wf(this),super.delete(this.Y(t,!0,!1))}entries(){if(this.N){var t=super.keys();t=new Nh(t,ew,this)}else t=super.entries();return t}values(){if(this.N){var t=super.keys();t=new Nh(t,Ys.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.N?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return wf(this),(t=this.Y(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ga(e,!0,!0,this.N,!1,this.M))}Ga(t){var e=this.Y(t[0],!1,!0);t=t[1],t=this.N?t===void 0?null:t:this.ga(t,!1,!0,void 0,!1,this.M),super.set(e,t)}has(t){return super.has(this.Y(t,!1,!1))}get(t){t=this.Y(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.N;return n?((n=this.ga(e,!1,!0,n,this.ya,this.M))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function QE(t,e,n,i,s,r){return t=dp(t,i,n,r),s&&(t=pp(t)),t}function ew(t){return[t,this.get(t)]}function Hg(){return JE||=new Ys(wo([]),void 0,void 0,void 0,jE)}function ru(t){return _s?t[_s]:void 0}function Oh(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Ys.prototype.toJSON=void 0;var tw,nw,iw,kf=class{};function sw(t,e){e<100||_o(IE,1)}function au(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=_s;!s&&Eo&&a&&(r=t[a])&&Oh(r,sw),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=o&&t[o-1];u!=null&&typeof u=="object"&&u.constructor===Object?r=--o:u=void 0,!c||128&e||s||(l=!0,r=(tw??YE)(r-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=r){let m=d-h;(e??={})[m]=f}else a[d]=f}if(u)for(let f in u){if((o=u[f])==null||(o=n(o,i))==null)continue;let m;d=+f,c&&!Number.isNaN(d)&&(m=d+h)<r?a[m]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=_s)&&(t=ru(t))&&t instanceof kf&&(a[n]=(function(f){var m=new kf;return Oh(f,(_,g,p)=>{m[g]=is(p)}),m.h=f.h,m})(t)),a}function rw(t){return t[0]=Cl(t[0]),t[1]=Cl(t[1]),t}function Cl(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Uf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ve];return t.length===0&&1&e?void 0:au(t,e,Cl)}if(vo(t))return m_(t);if(t instanceof gs){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(Z1){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),j1(),n=Y1[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof Ys?t=t.size!==0?t.ba(rw):void 0:void 0}return t}function m_(t){return au(t=t.B,0|t[Ve],Cl)}function na(t,e){return g_(t,e[0],e[1])}function g_(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Ve],Ig&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Ig)throw Error("carr");_o(NE,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Tn(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return Tn(t,64|s|i),t}function aw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ve];return t.length===0&&1&n?void 0:Gg(t,n,e)}if(vo(t))return Vg(t);if(t instanceof Ys){if(2&(e=t.M))return t;if(!t.size)return;if(n=wo(t.ba()),t.N)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:vo(s)?Vg(s):Array.isArray(s)?Gg(s,0|s[Ve],!!(32&e)):void 0,i[1]=s}return n}return t instanceof gs?t:void 0}function Gg(t,e,n){return 2&e||(!n||4096&e||16&e?t=Ao(t,e,!1,n&&!(16&e)):(Il(t,34),4&e&&Object.freeze(t))),t}function fp(t,e,n){return t=new t.constructor(e),n&&(t.i=oa),t.u=oa,t}function Vg(t){var e=t.B,n=0|e[Ve];return li(t,n)?t:mp(t,e,n)?fp(t,e):Ao(e,n)}function __(t){var e=t.B,n=0|e[Ve];return mp(t,e,n)?fp(t,e,!0):new t.constructor(Ao(e,n,!1))}function Ao(t,e,n,i){return i??=!!(34&e),t=au(t,e,aw,i),i=32,n&&(i|=2),Tn(t,e=16769217&e|i),t}function pp(t){var e=t.B,n=0|e[Ve];return li(t,n)?mp(t,e,n)?fp(t,e,!0):new t.constructor(Ao(e,n,!1)):t}function Ro(t){if(t.i!==oa)return!1;var e=t.B;return Il(e=Ao(e,0|e[Ve]),2048),t.B=e,t.i=void 0,t.u=void 0,!0}function fa(t){if(!Ro(t)&&li(t,0|t.B[Ve]))throw Error()}function Ar(t,e){e===void 0&&(e=0|t[Ve]),32&e&&!(4096&e)&&Tn(t,4096|e)}function mp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Tn(e,2|n),t.i=oa,!0)}var v_=_n(0),yr={};function hn(t,e,n,i){if((e=vs(t.B,e,void 0,i))!==null||n&&t.u!==oa)return e}function vs(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function xt(t,e,n,i){fa(t);var s=t.B;return wn(s,0|s[Ve],e,n,i),t}function wn(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ve])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function x_(t,e){return vo(t=vs(t.B,e))||Array.isArray(t)}function y_(t,e,n){return x_(t,e=E_(t,n)===e?e:-1)}function Qr(t,e,n,i,s){var r=t.B,a=0|r[Ve];i=i&&i!==4?i!==1&&(t?li(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Ro(t)&&(a=0|(r=t.B)[Ve]);var o=(t=gp(r,e))===wr?7:0|t[Ve],l=op(o,a),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(Tn(t,l),2&l&&Object.freeze(t)),M_(t,l,r,a,e,i,c,s)}function M_(t,e,n,i,s,r,a,o){var l=e,c=xo(e);return c&&r===2&&(t=is(t),l=0,e=ia(e,i),i=wn(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Tn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&Tn(t,e))),2&e||!(4096&e||16&e)||Ar(n,i),t}function gp(t,e,n){return t=vs(t,e,n),Array.isArray(t)?t:wr}function xo(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function b_(t){return tu(t,!0)}function S_(t){t=is(t);for(let e=0;e<t.length;e++){let n=t[e]=is(t[e]);Array.isArray(n[1])&&(n[1]=wo(n[1]))}return Rl(t)}function ho(t,e,n,i){fa(t),wn(t=t.B,0|t[Ve],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Rr(t,e,n){if(2&e)throw Error();var i=Tr(e),s=gp(t,n,i),r=s===wr?7:0|s[Ve],a=op(r,e);return(2&a||xo(a)||16&a)&&(a===r||xo(a)||Tn(s,a),s=is(s),r=0,a=ia(a,e),wn(t,e,n,s,i)),(a&=-13)!==r&&Tn(s,a),s}function E_(t,e){return vp(_p(t=t.B),t,void 0,e)}function _p(t){if(Eo)return t[ml]??(t[ml]=new Map);if(ml in t)return t[ml];var e=new Map;return Object.defineProperty(t,ml,{value:e}),e}function w_(t,e,n,i,s){var r=_p(t),a=vp(r,t,e,n,s);return a!==i&&(a&&(e=wn(t,e,a,void 0,s)),r.set(n,i)),e}function vp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];vs(e,o,s)!=null&&(r!==0&&(n=wn(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function xp(t,e,n){var i=0|t[Ve],s=Tr(i),r=vs(t,n,s);if(vo(r)){if(!li(r))return Ro(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&wo(a));if(a){let o=0|a[Ve];2&o&&(a=Ao(a,o))}return(a=na(a,e))!==r&&wn(t,i,n,a,s),a}function ow(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return vs(a,o,l,c)})(t,i,s,a=>{var o=dp(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!li(i)&&Ar(t,e),i}function Vt(t,e,n,i){var s=t.B,r=0|s[Ve];if((e=ow(s,r,e,n,i))==null)return e;if(!li(t,r=0|s[Ve])){let a=pp(e);a!==e&&(Ro(t)&&(r=0|(s=t.B)[Ve]),Ar(s,r=wn(s,r,n,e=a,i)))}return e}function T_(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?li(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?li(t,n):2&n);(r===2||l)&&t&&Ro(t)&&(n=0|(e=t.B)[Ve]);var c=(t=gp(e,s))===wr?7:0|t[Ve],h=op(c,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){let M=dp(u[g],i,!1,d);if(M instanceof i){if(!f){let v=li(M);m&&=!v,_&&=v}u[p++]=M}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(Tn(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(xo(h)&&(t=is(t),h=ia(h,n),n=wn(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=pp(u))&&(i[c]=h);l|=8,Tn(t,h=l=i.length?4096|l:-4097&l)}return M_(t,h,e,n,s,r,o,a)}function pa(t,e,n){var i=t.B;return T_(t,i,0|i[Ve],e,n,void 0,!1,!0)}function A_(t){return t==null&&(t=void 0),t}function tt(t,e,n,i,s){return xt(t,n,i=A_(i),s),i&&!li(i)&&Ar(t.B),t}function Xs(t,e,n,i){e:{var s=i=A_(i);fa(t);let r=t.B,a=0|r[Ve];if(s==null){let o=_p(r);if(vp(o,r,a,n)!==e)break e;o.set(n,0)}else a=w_(r,a,n,e);wn(r,a,e,s)}return i&&!li(i)&&Ar(t.B),t}function zf(t,e,n){fa(t);var i=t.B,s=0|i[Ve];if(n==null)wn(i,s,e);else{var r=n===wr?7:0|n[Ve],a=r,o=xo(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];o||(u=li(u),c&&=!u,h&&=u)}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=is(n),a=0,r=ia(r,s)),r!==a&&Tn(n,r),s=wn(i,s,e,n),2&r||!(4096&r||16&r)||Ar(i,s)}return t}function ia(t,e){return-273&(2&e?2|t:-3&t)}function Bh(t,e,n,i){fa(t);var s=t.B;t=T_(t,s,0|s[Ve],n,e,2,!0),i=i??new n,t.push(i),e=n=t===wr?7:0|t[Ve],(i=li(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Tn(t,n),i||Ar(s)}function ki(t,e,n){return da(hn(t,e,n))}function oi(t,e){return hn(t,e,void 0,Ai)??0}function Hf(t,e,n,i){return Vt(t,e,n=E_(t,i)===n?n:-1,void 0)}function xs(t,e,n){if(n!=null){if(typeof n!="number"||!Nl(n))throw Al("int32");n|=0}xt(t,e,n)}function Tf(t,e,n){return xt(t,e,n==null?n:c_(n))}function wh(t,e,n){return xt(t,e,n==null?n:(function(i){if(!To(i))throw Al("uint64");switch(typeof i){case"string":var s=br(Number(i));return ss(s)&&s>=0?i=_n(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=ca()?_n(Ff(64,BigInt(i))):_n(h_(i)?i:ua(i,la))),i;case"bigint":return _n(Ff(64,i));default:return i>=0&&ss(i)||(i=(i=br(i))>=0&&ss(i)?String(i):ha(i,la)),_n(i)}})(n))}function et(t,e,n){xt(t,e,n==null?n:Of(n))}function zi(t,e,n){ho(t,e,Ws(n),"")}function kh(t,e,n){{fa(t);let a=t.B,o=0|a[Ve];if(n==null)wn(a,o,e);else{var i=t=n===wr?7:0|n[Ve],s=xo(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=is(n),i=0,t=ia(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=p_(l);Object.is(l,c)||(r&&(n=is(n),i=0,t=ia(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=is(n),t=ia(t,o)),Tn(n,t)),wn(a,o,e,n)}}}function ou(t,e,n){fa(t),Qr(t,e,Yn,2,!0).push(p_(n))}var lo=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function lu(t,e){if(typeof t=="string")return new lo(K1(t),e);if(Array.isArray(t))return new lo(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new lo(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new lo(t,!1);if(t.constructor===gs)return e=ap(t)||new Uint8Array(0),new lo(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new lo(t,!1);throw Error()}function yp(t,e){var n=0,i=0,s=0,r=t.i,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(sa(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function Mp(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return sa(t,n),!!(127&e)}throw Error()}function js(t){return R_(t,!1)}function R_(t,e){var n=t.i,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return sa(t,i),r}function ys(t){return js(t)>>>0}function zh(t){return yp(t,o_)}function Gf(t){var e=t.i,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],sa(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function Hh(t){var e=Gf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function lw(t){return js(t)}function sa(t,e){if(t.h=e,e>t.m)throw Error()}function C_(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.m)throw Error();return t.h=e,n}function P_(t,e){if(e==0)return aa();var n=C_(t,e);return t.ca&&t.v?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):HE?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?aa():new gs(n,go)}var cw=class{constructor(t,e,n,i){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.init(t,e,n,i)}init(t,e,n,{ca:i=!1,fa:s=!1}={}){this.ca=i,this.fa=s,t&&(t=lu(t,this.fa),this.i=t.buffer,this.v=t.h,this.u=e||0,this.m=n!==void 0?this.u+n:this.i.length,this.h=this.u)}clear(){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.ca=!1}},Wg=[],yo=0;function L_(t,e,n,i){if(Gh.length){let s=Gh.pop();return s.C(i),s.h.init(t,e,n,i),s}return new hw(t,e,n,i)}function I_(t){t.h.clear(),t.m=-1,t.i=-1,Gh.length<100&&Gh.push(t)}function N_(t){var e=t.h;if(e.h==e.m)return!1;t.u=t.h.h;var n=SE?R_(t.h,!0)>>>0:ys(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.m=e,t.i=n,!0}function Th(t){try{switch(t.i){case 0:t.i!=0?Th(t):Mp(t.h);break;case 1:var e=t.h;sa(e,e.h+8);break;case 2:if(t.i!=2)Th(t);else{var n=ys(t.h),i=t.h;sa(i,i.h+n)}break;case 5:var s=t.h;sa(s,s.h+4);break;case 3:D_();let r=t.m;try{for(;;){if(!N_(t))throw Error();if(t.i==4){if(t.m!=r)throw Error();break}Th(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{yo>0&&yo--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function D_(){if(yo>=100)throw new SyntaxError;yo++}function Dl(t,e,n){var i=t.h.m,s=ys(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.m=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.m=i,e}function bp(t){var e=ys(t.h),n=C_(t=t.h,e);if(t=t.i,ME){var i,s=t;(i=Ef)||(i=Ef=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(Mh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Mh=!0}catch{Mh=!1}}throw!Mh&&(Ef=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?Jr():(o=t[r++],a<194||(192&o)!=128?(r--,Jr()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?Jr():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,Jr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?Jr():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,Jr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Jr(),n.length>=8192&&(l=Lg(l,n),n.length=0)}r=Lg(l,n)}return r}function Sp(t){var e=ys(t.h);return P_(t.h,e)}function Ul(t,e,n){var i=ys(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var hw=class{constructor(t,e,n,i){if(Wg.length){let s=Wg.pop();s.init(t,e,n,i),t=s}else t=new cw(t,e,n,i);this.h=t,this.u=this.h.h,this.i=this.m=-1,this.C(i)}C({ma:t=!1}={}){this.ma=t}},Gh=[];function uw(t,e){return new Vh(t,e)}function dw(t,e){return new Wh(t,e)}function fw(t){return new Vh(4294967295&t,Math.floor(t/4294967296))}var pw,Vh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function mw(t){return new Wh(4294967295&t,Math.floor(t/4294967296))}var gw,Xg,$g,qg,Af,Yg,gl,bh,Wh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function U_(t,e,n){return typeof BigInt64Array<"u"?(gl||(gl=new BigInt64Array(1),bh=new Uint32Array(gl.buffer),gl[0]=BigInt(1),Yg=bh[0]===1),gl[0]=t,new e(bh[t=Yg?0:1],bh[1-t])):(Af||(Xg=BigInt(Number.MIN_SAFE_INTEGER),$g=BigInt(Number.MAX_SAFE_INTEGER),qg=BigInt(4294967295),Af=BigInt(32)),t>=Xg&&t<=$g?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&qg),Number(t>>Af))))}function Sr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Pl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Co(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Fl(t,e){if(e>=0)Co(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var _w=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function F_(t,e){Sr(this,t,e)}function vw(t,e){var n=e>>31;Sr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Mo(t,e){e.length!==0&&(t.m.push(e),t.i+=e.length)}function hi(t,e,n){Co(t.h,8*e+n)}function Ep(t,e){return hi(t,e,2),e=t.h.end(),Mo(t,e),e.push(t.i),e}function wp(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function O_(t,e,n){if(n!=null)switch(hi(t,e,0),typeof n){case"number":ha(n,F_,t.h);break;case"bigint":e=U_(n,Wh,mw),Sr(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?ua(n,dw):null:gw||=new Wh(0,0),Sr(t.h,e.i,e.h)}}function Ol(t,e,n){hi(t,e,2),Co(t.h,n.length),Mo(t,t.h.end()),Mo(t,n)}function Xh(t,e,n,i){n!=null&&(e=Ep(t,e),i(n,t),wp(t,e))}var xw=class{constructor(){this.m=[],this.i=0,this.h=new _w}};function Gi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Tp=Gi(),B_=Gi(),Ap=Gi(),cu=Gi(),Rp=Gi(),hu=Gi(),yw=Gi(),Mw=Gi(),uu=Gi(),bw=Gi(),du=Gi(),Cp=Gi();function Ks(t,e,n){var i=t.B;_s&&_s in i&&(i=i[_s])&&delete i[e.h],i=Tr(0|t.B[Ve]),e.i?e.u(t,e.i,e.h,n,i):e.u(t,e.h,n,i)}var Ne=class{constructor(t,e){this.B=g_(t,e,void 0,2048)}toJSON(){return m_(this)}v(){var t=pT,e=this.B,n=t.h,i=_s;return Eo&&i&&e[i]?.[n]!=null&&_o(LE,3),e=Tr(0|this.B[Ve]),t.i?t.m(this,t.i,t.h,e):t.m(this,t.h,t.defaultValue,e)}};Ne.prototype[e_]=i_,Ne.prototype.toString=function(){return this.B.toString()};var Po=class{constructor(t,e,n){this.h=t,this.i=e,t=Tp,this.m=!!t&&n===t||!1}};function fu(t,e){return new Po(t,e,Tp)}function k_(t,e,n,i,s){Xh(t,n,V_(e,i),s)}var z_,H_,Sw=fu(function(t,e,n,i,s){return t.i===2&&(Dl(t,xp(e,i,n),s),!0)},k_),Ew=fu(function(t,e,n,i,s){return t.i===2&&(Dl(t,xp(e,i,n),s),!0)},k_),pu=Symbol(),mu=Symbol(),Vf=Symbol(),jg=Symbol(),Zg=Symbol();function ma(t,e,n,i){var s=i[t];if(s)return s;(s={}).xa=i,s.Z=(function(u){switch(typeof u){case"boolean":return nw||=[0,void 0,!0];case"number":return u>0?void 0:u===0?iw||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.na=!0,z_??=r,H_??=i[a+1],r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Po?u=r:(u=Sw,a--),u?.m){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?n(s,l,u,c,d):e(s,l,u,d)}}return i[t]=s}function G_(t){return Array.isArray(t)?t[0]instanceof Po?t:[Ew,t]:[t,void 0]}function V_(t,e){return t instanceof Ne?t.B:Array.isArray(t)?na(t,e):void 0}function Pp(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Lp(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=ma(mu,Pp,Lp,i).Z,r||=Ip(i),s)}function Ip(t){var e=t[Vf];if(e!=null)return e;var n=ma(mu,Pp,Lp,t);return e=n.na?(i,s)=>z_(i,s,n):(i,s)=>{e:{D_();try{for(;N_(s)&&s.i!=4;){let d=s.m,f=n[d];if(f==null){let m=n.extensions;if(m){let _=m[d];if(_){let g=Tw(_);g!=null&&(f=n[d]=g)}}}if(f==null||!f(s,i,d)){var r=s;let m=r.u;if(Th(r),r.ma)var a=void 0;else{let _=r.h.h-m;r.h.h=m,a=P_(r.h,_)}r=void 0;var o=i,l=d,c=a;c&&((r=o[_s]??(o[_s]=new kf))[l]??(r[l]=[])).push(c)}}let u=ru(i);u&&(u.h=n.xa[Zg]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{yo>0&&yo--}h=void 0}return h},t[Vf]=e,t[Zg]=ww.bind(t),e}function ww(t,e,n,i){var s=this[mu],r=this[Vf],a=na(void 0,s.Z),o=ru(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(let f of d){h=L_(f);try{l=!0,r(a,h)}finally{I_(h)}}else i?.(t,u,d)},e==null)Oh(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[Ve];if(2&h&&2048&h&&!n?.Ma)throw Error();let u=Tr(h),d=(f,m)=>{if(vs(t,f,u)!=null){if(n?.La===1)return;throw Error()}m!=null&&(h=wn(t,h,f,m,u)),delete o[f]};e==null?s_(a,0|a[Ve],(f,m)=>{d(f,m)}):d(e,vs(a,e,u))}}}}function Tw(t){var e=(t=G_(t))[0].h;if(t=t[1]){let n=Ip(t),i=ma(mu,Pp,Lp,t).Z;return(s,r,a)=>e(s,r,a,i,n)}return e}function gu(t,e,n){t[e]=n.i}function _u(t,e,n,i){var s,r,a=n.i;t[e]=(o,l,c)=>a(o,l,c,r||=ma(pu,gu,_u,i).Z,s||=W_(i))}function W_(t){var e=t[jg];if(!e){let n=ma(pu,gu,_u,t);e=(i,s)=>X_(i,s,n),t[jg]=e}return e}function X_(t,e,n){s_(t,0|t[Ve],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=G_(l))[0].i;if(l=l[1]){let h=W_(l),u=ma(pu,gu,_u,l).Z;l=a.na?H_(u,h):(d,f,m)=>c(d,f,m,u,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||_o(Df,3)}}),(t=ru(t))&&Oh(t,(i,s,r)=>{for(Mo(e,e.h.end()),i=0;i<r.length;i++)Mo(e,ap(r[i])||new Uint8Array(0))})}var Aw=_n(0);function Js(t,e,n){if(Array.isArray(e)){var i=0|e[Ve];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&Tn(e,t),n&&2&t&&Object.freeze(e),e}}var $_=(t,e)=>{var n=new xw;X_(t.B,n,ma(pu,gu,_u,e)),Mo(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.m).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.m=[t],t};function Mn(t,e,n){return new Po(t,e,n)}function Qs(t,e,n){return new Po(t,e,n)}function Fn(t,e,n){wn(t,0|t[Ve],e,n,Tr(0|t[Ve]))}var Rw=fu(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=is(t=Dl(t,na([void 0,void 0],i),s)),s=Tr(i=0|e[Ve]),2&i)throw Error();var r=vs(e,n,s);if(r instanceof Ys)2&r.M?((r=r.ba()).push(t),wn(e,i,n,r,s)):r.Ga(t);else if(Array.isArray(r)){var a=0|r[Ve];8192&a||Tn(r,a|=8192),2&a&&wn(e,i,n,r=S_(r),s),r.push(t)}else wn(e,i,n,Rl([t]),s);return!0},function(t,e,n,i,s){if(e instanceof Ys)e.forEach((r,a)=>{Xh(t,n,na([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&Xh(t,n,na(a,i),s)}Rl(e)}});function q_(t,e,n){(e=Ai(e))!=null&&(hi(t,n,5),Pl(t.h,lp(e)))}function Np(t,e,n){(e=up(e))!=null&&O_(t,n,e)}function Y_(t,e,n){(e=da(e))!=null&&e!=null&&(hi(t,n,0),Fl(t.h,e))}function j_(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(hi(t,n,0),t.h.h.push(e?1:0))}function Z_(t,e,n){(e=Yn(e))!=null&&Ol(t,n,q1(e))}function K_(t,e,n,i,s){Xh(t,n,V_(e,i),s)}function Dp(t,e,n){(e=f_(e))!=null&&Ol(t,n,lu(e,!0).buffer)}function J_(t,e,n){(e=l_(e))!=null&&e!=null&&(hi(t,n,0),Co(t.h,e))}function Q_(t,e,n){(e=da(e))!=null&&(e=parseInt(e,10),hi(t,n,0),Fl(t.h,e))}function ev(t,e,n){return(t.i===5||t.i===2)&&(e=Rr(e,0|e[Ve],n),t.i==2?Ul(t,Hh,e):e.push(Hh(t.h)),!0)}function tv(t,e,n){return t.i===0&&(Fn(e,n,zh(t.h)),!0)}function nv(t,e,n){return(t.i===0||t.i===2)&&(e=Rr(e,0|e[Ve],n),t.i==2?Ul(t,js,e):e.push(js(t.h)),!0)}function iv(t,e,n){return t.i===2&&(Fn(e,n,(t=Sp(t))===aa()?void 0:t),!0)}var Kg=Mn(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=Gf(i);var s=Gf(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,Fn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Ai(e))!=null&&(hi(t,n,1),t=t.h,(n=r_||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Pl(t,e),Pl(t,n))},bw),pn=Mn(function(t,e,n){return t.i===5&&(Fn(e,n,Hh(t.h)),!0)},q_,uu),Cw=Qs(ev,function(t,e,n){if((e=Js(Ai,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(hi(i,s,5),Pl(i.h,lp(r)))}},uu),Up=Qs(ev,function(t,e,n){if((e=Js(Ai,e,!0))!=null&&e.length)for(hi(t,n,2),Co(t.h,4*e.length),n=0;n<e.length;n++)Pl(t.h,lp(e[n]))},uu),Pw=Mn(function(t,e,n){return t.i===5&&(Fn(e,n,(t=Hh(t.h))===0?void 0:t),!0)},q_,uu),_l=Mn(function(t,e,n){return tv(t,e,n)},Np,hu),sn=Mn(function(t,e,n){return tv(t,e,n)},Np,hu),Lw=Qs(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=Rr(e,0|e[Ve],n),t.i==2?Ul(t,zh,e):e.push(zh(t.h)),t=!0),t},function(t,e,n){if((e=Js(up,e,!1))!=null)for(let i=0;i<e.length;i++)O_(t,n,e[i])},hu),Ah=Mn(function(t,e,n){return t.i!==0?e=!1:(Fn(e,n,(t=zh(t.h))===Aw?void 0:t),e=!0),e},Np,hu),$h=Mn(function(t,e,n){return t.i!==0?t=!1:(Fn(e,n,yp(t.h,GE)),t=!0),t},function(t,e,n){if((e=$E(e))!=null&&e!=null)switch(hi(t,n,0),typeof e){case"number":ha(e,F_,t.h);break;case"bigint":n=U_(e,Vh,fw),Sr(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?ua(e,uw):null:pw||=new Vh(0,0),Sr(t.h,n.i,n.h)}},yw),wt=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,js(t.h)),!0)},Y_,cu),Jg=Qs(nv,function(t,e,n){if((e=Js(da,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(hi(i,s,0),Fl(i.h,r))}},cu),Lo=Qs(nv,function(t,e,n){if((e=Js(da,e,!0))!=null&&e.length){n=Ep(t,n);for(let i=0;i<e.length;i++)Fl(t.h,e[i]);wp(t,n)}},cu),ea=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,(t=js(t.h))===0?void 0:t),!0)},Y_,cu),st=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,Mp(t.h)),!0)},j_,B_),ra=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,(t=Mp(t.h))===!1?void 0:t),!0)},j_,B_),Dn=Qs(function(t,e,n){return t.i===2&&(t=bp(t),Rr(e,0|e[Ve],n).push(t),!0)},function(t,e,n){if((e=Js(Yn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Ol(i,s,q1(r))}},Ap),Gs=Mn(function(t,e,n){return t.i===2&&(Fn(e,n,(t=bp(t))===""?void 0:t),!0)},Z_,Ap),Ee=Mn(function(t,e,n){return t.i===2&&(Fn(e,n,bp(t)),!0)},Z_,Ap),an=(function(t,e,n=Tp){return new Po(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=na(void 0,i),Rr(e,0|e[Ve],n).push(i),Dl(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)K_(t,e[r],n,i,s);1&(t=0|e[Ve])||Tn(e,1|t)}}),Ot=fu(function(t,e,n,i,s,r){if(t.i!==2)return!1;var a=0|e[Ve];return w_(e,a,r,n,Tr(a)),Dl(t,e=xp(e,i,n),s),!0},K_),uo=Mn(function(t,e,n){return t.i===2&&(Fn(e,n,Sp(t)),!0)},Dp,du),sv=Qs(function(t,e,n){return t.i===2&&(t=Sp(t),Rr(e,0|e[Ve],n).push(t),!0)},function(t,e,n){if((e=Js(f_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Ol(i,s,lu(r,!0).buffer)}},du),rv=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,ys(t.h)),!0)},J_,Rp),Iw=Qs(function(t,e,n){return(t.i===0||t.i===2)&&(e=Rr(e,0|e[Ve],n),t.i==2?Ul(t,ys,e):e.push(ys(t.h)),!0)},function(t,e,n){if((e=Js(l_,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(hi(i,s,0),Co(i.h,r))}},Rp),Nw=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,(t=ys(t.h))===0?void 0:t),!0)},J_,Rp),Ge=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,js(t.h)),!0)},Q_,Cp),Rh=Mn(function(t,e,n){return t.i===0&&(Fn(e,n,(t=js(t.h))===0?void 0:t),!0)},Q_,Cp),Dw=Mn(function(t,e,n){return t.i!==0?t=!1:(Fn(e,n,(function(i){return yp(i,(s,r)=>{var a=-(1&s);return o_(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=up(e))!=null&&e!=null)switch(hi(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Sr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Sr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:ua(e,vw,t.h)}},Mw),Wf=class{constructor(e,n){this.h=e,this.i=n,this.m=Vt,this.u=tt,this.defaultValue=void 0}register(){eu(this)}};function Ms(t,e){return new Wf(t,e)}function Cr(t,e){return(n,i)=>{e:{let r={fa:!0};i&&Object.assign(r,i),n=L_(n,void 0,void 0,r);try{let a=new t,o=a.B;Ip(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{I_(n)}s=void 0}return s}}function Fp(t){return e=>$_(e,t)}function vu(t){return function(){return $_(this,t)}}var Uw=[0,uo,sv,st,Ee],Fw=[0,Gs,[0,Rh,[0,Ah,ea],Rh,-1,[0,Ge],Rh,-1],Mn(iv,Dp,du)],Rf,Qg=class extends Ne{constructor(t){super(t)}},e1=[0,Gs,Mn(iv,function(t,e,n){if(e!=null){if(e instanceof Ne){let i=e.Na;return void(i?(e=i(e),e!=null&&Ol(t,n,lu(e,!0).buffer)):_o(Df,3))}if(Array.isArray(e))return void _o(Df,3)}Dp(t,e,n)},du)],Ow=[0,1,[0,12,wt,10,st],[0,7,[0,wt,-1]]],t1=globalThis.trustedTypes,Bw=class{constructor(t){this.h=t}toString(){return this.h+""}};function n1(t){var e;return Rf===void 0&&(Rf=(function(){var n=null;if(!t1)return n;try{let i=s=>s;n=t1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Rf)?e.createScriptURL(t):t,new Bw(t)}function vl(t,...e){if(e.length===0)return n1(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return n1(n)}var av=[0,wt,Ge,st,-1,Lo,Ge,-1,st,-1],ov=[0,Ge,-1,st],lv=class extends Ne{constructor(t){super(t)}},cv=[0,st,Ee,st,Ge,-1,Qs(function(t,e,n){return(t.i===0||t.i===2)&&(e=Rr(e,0|e[Ve],n),t.i==2?Ul(t,lw,e):e.push(js(t.h)),!0)},function(t,e,n){if((e=Js(da,e,!0))!=null&&e.length){n=Ep(t,n);for(let i=0;i<e.length;i++)Fl(t.h,e[i]);wp(t,n)}},Cp),Ee,-1,[0,st,-1],Ge,st,-1,ov],kw=class extends Ne{constructor(t){super(t)}},zw=class extends Ne{constructor(t){super(t)}},hv=class extends Ne{constructor(t){super(t)}h(){return x_(this,9)}},uv=[0,3,st,-1,2,[0,[2],wt,Ot,[0,rv]],[0,Ge,st,Ge,st,Ge,4,[0,st,Ee,-1,st,wt,-1,st],Ge,st,-4,Ge,Dn,st,Dn,st,-1,wt,st,-3,[0,st,wt],[0,Ee,wt,-1],[0,st],[0,st,-1],[0,st,wt,-1]],[0,[3,4],Ee,-1,Ot,[0,wt],Ot,[0,Ge,-2]],[0],Ee,st],dv=[0,Ee,-2],i1=class extends Ne{constructor(t){super(t)}},fv=[0],Hw=class extends Ne{constructor(t){super(t)}},pv=[0,wt,st,1,st,-4],rs=class extends Ne{constructor(t){super(t,2)}},Un={};Un[336783863]=[0,Ee,st,-1,wt,[0,[1,2,3,4,5,6,7,8,9],Ot,fv,Ot,cv,Ot,dv,Ot,pv,Ot,av,Ot,[0,Ee,-2],Ot,[0,Ee,Ge],Ot,uv,Ot,ov],[0,Ee],st,[0,[1,3],[2,4],Ot,[0,Lo],-1,Ot,[0,Dn],-1,an,[0,Ee,-1]],Ee];var s1=[0,Ah,-1,ra,-3,Ah,Lo,Gs,ea,Ah,-1,ra,ea,ra,-2,Gs];function vn(t,e){ou(t,3,e)}function Gt(t,e){ou(t,4,e)}var Ri=class extends Ne{constructor(t){super(t,500)}C(t){return tt(this,0,7,t)}},wl=[-1,{}],r1=[0,Ee,1,wl],a1=[0,Ee,Dn,wl];function as(t,e){Bh(t,1,Ri,e)}function An(t,e){ou(t,10,e)}function Zt(t,e){ou(t,15,e)}var Vi=class extends Ne{constructor(t){super(t,500)}C(t){return tt(this,0,1001,t)}},mv=[-500,an,[-500,Gs,-1,Dn,-3,[-2,Un,st],an,e1,ea,-1,r1,a1,an,[0,Gs,ra],Gs,s1,ea,Dn,987,Dn],4,an,[-500,Ee,-1,[-1,{}],998,Ee],an,[-500,Ee,Dn,-1,[-2,{},st],997,Dn,-1],ea,an,[-500,Ee,Dn,wl,998,Dn],Dn,ea,r1,a1,an,[0,Gs,-1,wl],Dn,-2,s1,Gs,-1,ra,[0,ra,Nw],978,wl,an,e1];Vi.prototype.h=vu(mv);var Gw=Cr(Vi,mv),Vw=class extends Ne{constructor(t){super(t)}},gv=class extends Ne{constructor(t){super(t)}h(){return pa(this,Vw,1)}},_v=[0,an,[0,wt,pn,Ee,-1]],xu=Cr(gv,_v),Ww=class extends Ne{constructor(t){super(t)}},Xw=class extends Ne{constructor(t){super(t)}},Cf=class extends Ne{constructor(t){super(t)}m(){return Vt(this,Ww,2)}h(){return pa(this,Xw,5)}},vv=Cr(class extends Ne{constructor(t){super(t)}},[0,Dn,Lo,Up,[0,Ge,[0,wt,-3],[0,pn,-3],[0,wt,-1,[0,an,[0,wt,-2]]],an,[0,pn,-1,Ee,pn]],Ee,-1,sn,an,[0,wt,pn],Dn,sn]),$w=class extends Ne{constructor(t){super(t)}},fo=Cr(class extends Ne{constructor(t){super(t)}},[0,an,[0,pn,-4]]),qw=class extends Ne{constructor(t){super(t)}},Bl=Cr(class extends Ne{constructor(t){super(t)}},[0,an,[0,pn,-4]]),Yw=class extends Ne{constructor(t){super(t)}},jw=[0,wt,-1,Up,Ge],xv=class extends Ne{constructor(t){super(t)}};xv.prototype.h=vu([0,pn,-4,sn]);var Zw=class extends Ne{constructor(t){super(t)}},Kw=Cr(class extends Ne{constructor(t){super(t)}},[0,an,[0,1,wt,Ee,_v],sn]),Jw=class extends Ne{constructor(t){super(t)}},Qw=class extends Ne{constructor(t){super(t)}h(){var t=hn(this,1,void 0,b_);return t??aa()}},eT=class extends Ne{constructor(t){super(t)}},Ch=[1,2],tT=Cr(class extends Ne{constructor(t){super(t)}},[0,an,[0,Ch,Ot,[0,Up],Ot,[0,uo],wt,Ee],sn]),Op=class extends Ne{constructor(t){super(t)}},yv=[0,Ee,wt,pn,Dn,-1],o1=class extends Ne{constructor(t){super(t)}},nT=[0,st,-1],qh=class extends Ne{constructor(t){super(t)}h(){return y_(this,2,$s)}m(){return Hf(this,hv,6,$s)}},$s=[1,2,3,4,5,6],Yh=class extends Ne{constructor(t){super(t)}h(){return hn(this,1,void 0,b_)!=null}m(){return Yn(hn(this,2))!=null}},xn=class extends Ne{constructor(t){super(t)}},Mv=[0,uo,Ee,[0,wt,sn,-1],[0,$h,sn]],yn=[0,Mv,st,[0,$s,Ot,pv,Ot,cv,Ot,av,Ot,fv,Ot,dv,Ot,uv],Ge],iT=Fp(yn),yu=class extends Ne{constructor(t){super(t)}},Bp=[0,yn,pn,-1,wt],sT=Ms(502141897,yu);Un[502141897]=Bp;var rT=Cr(class extends Ne{constructor(t){super(t)}},[0,[0,Ge,-1,Cw,Iw],jw]),bv=class extends Ne{constructor(t){super(t)}},Sv=class extends Ne{constructor(t){super(t)}},Xf=[0,yn,pn,[0,yn],st],aT=Ms(508968150,Sv);Un[508968150]=[0,yn,Bp,Xf,pn,[0,[0,Mv]]],Un[508968149]=Xf;var co=class extends Ne{constructor(t){super(t)}m(){return Vt(this,Op,2)}h(){xt(this,2)}},Ev=[0,yn,yv];Un[478825465]=Ev;var oT=class extends Ne{constructor(t){super(t)}},wv=class extends Ne{constructor(t){super(t)}},kp=class extends Ne{constructor(t){super(t)}},zp=class extends Ne{constructor(t){super(t)}},Tv=class extends Ne{constructor(t){super(t)}},l1=[0,yn,[0,yn],Ev,-1],Av=[0,yn,pn,wt],Hp=[0,yn,pn],Rv=[0,yn,Av,Hp,pn],lT=Ms(479097054,Tv);Un[479097054]=[0,yn,Rv,l1],Un[463370452]=l1,Un[464864288]=Av;var cT=Ms(462713202,zp);Un[462713202]=Rv,Un[474472470]=Hp;var hT=class extends Ne{constructor(t){super(t)}},Cv=class extends Ne{constructor(t){super(t)}},Pv=class extends Ne{constructor(t){super(t)}},Lv=class extends Ne{constructor(t){super(t)}},Gp=[0,yn,pn,-1,wt],$f=[0,yn,pn,st];Lv.prototype.h=vu([0,yn,Hp,[0,yn],Bp,Xf,Gp,$f]);var Iv=class extends Ne{constructor(t){super(t)}},uT=Ms(456383383,Iv);Un[456383383]=[0,yn,yv];var Nv=class extends Ne{constructor(t){super(t)}},dT=Ms(476348187,Nv);Un[476348187]=[0,yn,nT];var fT=class extends Ne{constructor(t){super(t)}},c1=class extends Ne{constructor(t){super(t)}},Dv=[0,Ge,-1],pT=Ms(458105876,class extends Ne{constructor(t){super(t)}h(){var t=this.B,e=0|t[Ve],n=li(this,e);return t=(function(i,s,r,a){var o=c1;!a&&Ro(i)&&(r=0|(s=i.B)[Ve]);var l=vs(s,2);if(i=!1,l==null){if(a)return Hg();l=[]}else if(l.constructor===Ys){if(!(2&l.M)||a)return l;l=l.ba()}else Array.isArray(l)?i=!!(2&l[Ve]):l=[];if(a){if(!l.length)return Hg();i||(i=!0,wo(l))}else i&&(i=!1,Rl(l),l=S_(l));return!i&&32&r&&Il(l,32),r=wn(s,r,2,a=new Ys(l,o,qE,void 0)),i||Ar(s,r),a})(this,t,e,n),!n&&c1&&(t.ya=!0),t}});Un[458105876]=[0,Dv,Rw,[!0,sn,[0,Ee,-1,Dn]],[0,Lo,st,Ge],st];var Uv=class extends Ne{constructor(t){super(t)}},mT=Ms(458105758,Uv);Un[458105758]=[0,yn,Ee,Dv];var gT=class extends Ne{constructor(t){super(t)}},_T=class extends Ne{constructor(t){super(t)}},vT=class extends Ne{constructor(t){super(t)}},xT=Fp([0,an,[0,Rh,an,[0,Pw,-1],ra]]),Fv=class extends Ne{constructor(t){super(t)}},yT=Ms(443442058,Fv);Un[443442058]=[0,yn,Ee,wt,pn,Dn,-1,st,pn],Un[514774813]=Gp;var Ov=class extends Ne{constructor(t){super(t)}},MT=Ms(516587230,Ov);function qf(t,e){return e=e?__(e):new Op,t.displayNamesLocale!==void 0?xt(e,1,Ws(t.displayNamesLocale)):t.displayNamesLocale===void 0&&xt(e,1),t.maxResults!==void 0?xs(e,2,t.maxResults):"maxResults"in t&&xt(e,2),t.scoreThreshold!==void 0?et(e,3,t.scoreThreshold):"scoreThreshold"in t&&xt(e,3),t.categoryAllowlist!==void 0?kh(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&xt(e,4),t.categoryDenylist!==void 0?kh(e,5,t.categoryDenylist):"categoryDenylist"in t&&xt(e,5),e}function Bv(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Vp(t,e=-1,n=""){return{categories:t.map(i=>({index:ki(i,1)??0??-1,score:oi(i,2)??0,categoryName:Yn(hn(i,3))??""??"",displayName:Yn(hn(i,4))??""??""})),headIndex:e,headName:n}}function bT(t){var e={classifications:pa(t,Zw,1).map(n=>Vp(Vt(n,gv,4)?.h()??[],ki(n,2)??0,Yn(hn(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Uf(n)?n=Number(n):(n=ta(64,n),n=Uf(n)?Number(n):String(n)),n):To(n)?typeof n=="number"?hp(n):Uh(n):void 0})(hn(t,2,void 0,Fh))!=null&&(e.timestampMs=Bv(hn(t,2,void 0,Fh)??v_)),e}function kv(t){var e=Qr(t,3,Ai),n=Qr(t,2,da),i=Qr(t,1,Yn),s=Qr(t,9,Yn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Vt(t,Cf,4)?.m())&&(r.boundingBox={originX:ki(e,1,yr)??0,originY:ki(e,2,yr)??0,width:ki(e,3,yr)??0,height:ki(e,4,yr)??0,angle:0}),Vt(t,Cf,4)?.h().length)for(let a of Vt(t,Cf,4).h())r.keypoints.push({x:hn(a,1,yr,Ai)??0,y:hn(a,2,yr,Ai)??0,score:hn(a,4,yr,Ai)??0,label:Yn(hn(a,3,yr))??""});return r}function kl(t){var e=[];for(let n of pa(t,qw,1))t={x:oi(n,1)??0,y:oi(n,2)??0,z:oi(n,3)??0,visibility:oi(n,4)??0},hn(n,5,void 0,Ai)!=null&&(t.presence=oi(n,5)??0),e.push(t);return e}function po(t){var e=[];for(let n of pa(t,$w,1))t={x:oi(n,1)??0,y:oi(n,2)??0,z:oi(n,3)??0,visibility:oi(n,4)??0},hn(n,5,void 0,Ai)!=null&&(t.presence=oi(n,5)??0),e.push(t);return e}function h1(t){return Array.from(t,e=>e>127?e-256:e)}function u1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function xl(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}Un[516587230]=[0,yn,Gp,$f,pn],Un[518928384]=$f;var yl=class{};function d1(t){return xt(new Yf,1,qs(t))}yl.forVisionTasks=function(t,e=!1){return xl("vision",t??vl``,e)},yl.forTextTasks=function(t,e=!1){return xl("text",t??vl``,e)},yl.forRetrievalTasks=function(t,e=!1){return xl("retrieval",t??vl``,e)},yl.forDecisionTasks=function(t,e=!1){return xl("decision",t??vl``,e)},yl.forAudioTasks=function(t,e=!1){return xl("audio",t??vl``,e)};var Yf=class extends Ne{constructor(t){super(t)}},ST=class extends Ne{constructor(t){super(t)}},f1=[0,Ge,2,$h,-2,sn,an,[0,Ge,sn]],ET=class extends Ne{constructor(t){super(t)}},wT=class extends Ne{constructor(t){super(t)}};function jf(t,e){return xt(t,1,qs(e))}function Zf(t,e){return xt(t,2,qs(e))}var Kf=class extends Ne{constructor(t){super(t)}},jh=[3,4,5,6,7],TT=class extends Ne{constructor(t){super(t)}},zv=class extends Ne{constructor(t){super(t)}};zv.prototype.h=vu([0,[0,Ge,Ee,-3,Ge],[0,jh,Ge,-1,Ot,[0,Ge,Ee,$h],Ot,f1,Ot,[0,1,f1],Ot,[0,Ge],Ot,[0,Ge,Ee,$h]]]);var AT=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.ea>0?setTimeout(()=>{s.abort()},t.ea):void 0;try{let a=await fetch(t.url,{method:t.Fa,headers:{...t.Ea},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ea&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},RT=class extends Ne{constructor(t){super(t,37)}},p1=[-4,{},Ow,Ge,Fw],m1=[0,Ee,Ge,1,Ee,-1,Ge,1,Ge,1,sn],g1=[0,Ge,Ee,-2],_1=[0,Ee,Ge],v1=[0,Ee,Ge],x1=[0,st,-3],y1=[0,Ge,Ee,-1,sn,wt,-1,Ee,-5,an,[0,Ee,-4],-1,st,[0,st,-3],Ge],CT=class extends Ne{constructor(t){super(t,19)}},PT=Fp([-19,{},[0,Ge,1,[0,Ee,-6,sn,wt,Ee,-1,sn],1,[0,Ee,1,Ee,-5],Ee,-1,[0,Ge,Ee,-8],[0,Ee,-3],[0,Ee,Ge,Ee,-2],[0,Ee,-1,Ge,Ee,-1,Ge,Ee,-1,[0,an,[0,Ee,-1],st,Ee,-5],[0,Ge,st,wt,-2]],sn,[0,Ee,-3,sn,wt,Ee,-1],[0,Ge,Ee,-1],[0,Ee,-9],[0,Ee,-6,Ge,Ee,1,Ee,st,Ge,-1,st,Ee,-2,Ge,Ee,Ge,Ee,wt,-1],1,[0,Ge],1,[0,Ee,-4],1,m1,[0,[1,2,3,4,5,6],Ot,m1,Ot,_1,Ot,v1,Ot,[0,Ge],Ot,y1,Ot,g1],_1,v1,y1,[0,[0,Ge,Ee,-1,sn,wt,-1,Ee,-4,an,[0,Ee,-4],-1,1,x1],[0,Ge,Ee,-1,sn,wt,-1,Ee,-4,x1]],g1,[0,Ee,[0,wt,-3,Ge],Ge,-2,[0,wt,-1],st],4,[0,Ee,Ge,Ee,-1,sn,Ge,Ee,-1,Ge,wt,-1]],Ge,an,[-37,{},_l,Ee,an,[0,Ee,-1],uo,1,uo,[0,Dn,-1,Jg,Lw,-1],Ee,[0,wt,Ee,-1],st,wt,sn,Ee,-1,Dw,Uw,_l,uo,Ge,Jg,sn,-1,[0,Ge,-1],Ee,st,Ee,Lo,Ee,-1,Kg,1,Kg,p1,st,[0,Ge,[0,pn,wt,-2],[0,pn]],[0,Ge,sn]],_l,sv,Ee,-1,_l,Ge,-1,[0,st,-1,Ge,st],[0,sn,-1,Ee],[0,_l,st,sn],sn,1,rv,1,p1]),LT=class{constructor(t){this.i=[],this.u=new AT,this.m=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new CT;return zf(s=xt(s,2,qs(1786)),3,i)})(n),n=PT(n),this.u.send({url:"https://odml.pa.googleapis.com/v1/log",Fa:"POST",ea:1e4,body:n,Ia:2,Ea:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.m},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},Zh=class{constructor(){this.X=this.T=this.V=this.R=this.U=this.S=this.P=0}};function Jf(t,e){var n=new zv;n=tt(n,0,1,t.A),n=tt(n,0,2,e),e=xt(e=new RT,6,tu(n=n.h(),!1)),(t=t.l).error||t.i.push(e)}function M1(t,e){var n={P:e.P-t.m.P,S:e.S-t.m.S,U:e.U-t.m.U,R:e.R-t.m.R,V:e.V-t.m.V,T:e.T,X:e.X},i=Zf(jf(new Kf,t.D),1);n=Hv(t,n),Jf(t,i=Xs(i,4,jh,n)),t.m=e}function Hv(t,e){var n=new ST;return t=wh(t=Tf(t=xt(n,1,qs(t.F)),7,e.R),5,e.T),t=wh(t,6,e.X),e.U>0&&wh(t,4,e.V/e.U),e.P!==0&&(n=Tf(n=d1(3),2,e.P),Bh(t,8,Yf,n)),e.S!==0&&(e=Tf(n=d1(4),2,e.S),Bh(t,8,Yf,e)),t}var IT=class{constructor(t,e,n){this.o=performance.now(),this.u=performance.now(),this.i=new Map,this.v=0,this.h=new Zh,this.m=new Zh,this.l=new LT(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new TT,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=xt(t,1,qs(e)),t=xt(t,2,Ws("")),t=xt(t,3,Ws("")),t=xt(t,4,Ws("1.4.0")),t=xt(t,5,Ws("")),this.A=xt(t,6,qs((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}pa(){var t=new wT;t=wh(t=xt(t,1,qs(this.F)),3,performance.now()-this.o),Jf(this,t=Xs(Zf(jf(new Kf,this.D),0),3,jh,t)),this.u=performance.now()}qa(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.U,this.h.V+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.u+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.R++,this.i.delete(t));e={...this.h,X:performance.now()-this.u},this.h.T=0,this.u=performance.now(),M1(this,e)}}oa(){var t={...this.h,R:this.h.R+this.i.size,T:this.v,X:performance.now()-this.o};M1(this,t);var e=new ET;e=tt(e,0,2,t=Hv(this,t)),Jf(this,e=Xs(t=Zf(jf(new Kf,this.D),2),5,jh,e))}close(){var t=this.l;typeof t.close=="function"?t.close():t.flush()}};function Gv(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function Tl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function Vv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Pf(t){var e=await fetch(t);if(!e.ok)throw Error(`Failed to fetch Wasm binary: ${t} (${e.status})`);return new Uint8Array(await e.arrayBuffer())}async function NT(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=Tl(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){Tl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(Vv(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=Tl(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function DT(t,e,n){e=e.toLowerCase();var i=Gv();if(!i)return Pf(t);var s=await(async function(r,a){try{var o=await r.getFileHandle({algorithm:"SHA-256",value:a})}catch(l){if((r=Tl(l))==="NotFoundError")return{status:"miss"};if(r==="TypeError"||r==="SyntaxError")throw l;return r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(l){return(r=Tl(l))==="NotFoundError"?{status:"miss"}:(r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"})}})(i,e);return s.status==="unavailable"?Pf(t):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(s=await Pf(t),await NT(i,t,e,n,s),s)}function Wp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function b1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Xp(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Qe(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function Wv(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Xp(e);return!t.m||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function S1(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function ps(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Mr(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var Xv=class{constructor(t,e){this.m=!0,this.j=t,this.h=null,this.i=0,this.u=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:Wp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Qe(this,i||"input_audio",r=>{Qe(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.m=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}da(t){ps(this,"__graph_config__",e=>{t(e)}),Qe(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),Qe(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){Qe(this,e,i=>{var[s,r]=Wv(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Qe(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Qe(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Qe(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Qe(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Qe(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Qe(this,e,i=>{Qe(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Qe(this,e,i=>{S1(this,Object.keys(t),s=>{S1(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Qe(this,n,s=>{Qe(this,e,r=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){Qe(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Qe(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Qe(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Qe(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Qe(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Qe(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Qe(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Qe(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Qe(this,e,n=>{Qe(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Qe(this,n,i=>{Qe(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Qe(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Qe(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){ps(this,t,e),Qe(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Mr(this,t,e),Qe(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){ps(this,t,e),Qe(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Mr(this,t,e),Qe(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ps(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Qe(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}},UT=async(t,e,n,i,s)=>{if(e&&await b1(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await b1(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let f=s,m=typeof f.locateFile=="function"?_=>f.locateFile(_):void 0;(r=await(async function(_){var g=_.scope===!1?void 0:_.scope;if(g!==void 0&&Gv()){if(_.wasmHash){var p=(function(L,C){var R=L?.split(/[?#]/)[0],W=R?.slice(R.lastIndexOf("/")+1),b=W&&/\.m?js$/.test(W)?W.replace(/\.m?js$/,".wasm"):"module.wasm";return C?C(b):L&&R!==void 0?(L=L.slice(R.length),W&&/\.m?js$/.test(W)?`${R.replace(/\.m?js$/,".wasm")}${L}`:`${R.slice(0,R.lastIndexOf("/")+1)}${b}${L}`):b})(_.Ha,_.locateFile);_=await DT(p,_.wasmHash,g);var M,v=await WebAssembly.compile(Vv(_)),E=!1;return(_=new Promise((L,C)=>{M=C})).catch(()=>{}),{instantiateWasm:(L,C)=>{var R=v;return E||!R||(async()=>{try{let W=await WebAssembly.instantiate(R,L);E||C(W,R)}catch(W){E||M?.(W)}finally{v=M=void 0}})(),{}},za:_,cancel(){E=!0,v=M=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,Ha:e?.toString(),locateFile:m}))&&(s={...f,...m?{locateFile:m}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let d=u(l??s);var c=r?await Promise.race([d,r.za]):await d}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function $v(t){return class extends t{get ia(){return this.j}Aa(){if(typeof this.ia._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ia._mediapipeLoggerGetEncodedApiKey();return this.ia._decodeBase64(e)}}}}function qv(t){return class extends t{Da(){this.j._registerModelResourcesGraphService()}}}var FT=$v(qv(Xv)),OT=class extends FT{};async function BT(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.Aa();s.m=new IT(s.D(),r,a)})(t=await UT(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Ph(t,e,n,i){return BT(t,e,n,i)}function Lf(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),Qf(t,`/${n}`)}function Qf(t,e){var n=Vt(t.baseOptions,Yh,1)||new Yh;typeof e=="string"?(xt(n,2,Ws(e)),xt(n,1)):e instanceof Uint8Array&&(xt(n,1,tu(e,!1)),xt(n,2)),tt(t.baseOptions,0,1,n)}function E1(t){try{let e=t.J.length;if(e===1)throw Error(t.J[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.J.map(n=>n.message).join(", "))}finally{t.J=[]}}function Ze(t,e){t.I=Math.max(t.I,e)}function $p(t,e){t.F=new Ri,zi(t.F,2,"PassThroughCalculator"),vn(t.F,"free_memory"),Gt(t.F,"free_memory_unused_out"),An(e,"free_memory"),as(e,t.F)}function Kh(t,e){vn(t.F,e),Gt(t.F,e+"_unused_out")}function qp(t){t.h.addBoolToStream(!0,"free_memory",t.I)}var Jh=class{constructor(t){this.h=t,this.J=[],this.I=0,this.h.setAutoRenderToScreen(!1)}u(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Vt(this.baseOptions,Yh,1)?.h()||Vt(this.baseOptions,Yh,1)?.m()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Vt(a.baseOptions,qh,3);if(!c){var h=c=new qh,u=new i1;Xs(h,4,$s,u)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new lv,Xs(o,2,$s,h)):(o=c,h=new i1,Xs(o,4,$s,h))),l&&(l=c.m(),o=c.h()||l?.h()===!0,l=new hv,o?tt(l,0,9,o=new zw):tt(l,0,8,o=new kw),Xs(c,6,$s,l)),tt(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{Lf(this,new Uint8Array(a),r),this.v(),this.L()});if(s.modelAssetBuffer instanceof Uint8Array)n?Lf(this,s.modelAssetBuffer,r):Qf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?Lf(this,a,r):Qf(this,a),this.v(),this.L()})}return this.v(),this.L(),Promise.resolve()}L(){}da(){var t;if(this.h.da(e=>{t=Gw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.J.push(Error(i))}),this.h.Da(),this.h.setGraph(t,e),this.m?.pa(),this.F=void 0,this.I=0,E1(this)}finishProcessing(t){this.h.finishProcessing(),E1(this),this.m&&t!==void 0&&this.m.qa(t)}close(){this.F=void 0,this.m?.oa(),this.m?.close(),this.h.closeGraph()}};function ci(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Jh.prototype.close=Jh.prototype.close;var ep=class{constructor(e,n,i,s){this.h=e,this.i=n,this.u=i,this.m=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.u),this.h.deleteBuffer(this.m)}};function w1(t,e,n){var i=t.h;if(n=ci(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function T1(t,e){var n=t.h,i=ci(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=ci(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=ci(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new ep(n,i,s,r)}function Yp(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function zl(t,e,n,i){return Yp(t,e),t.i||(t.u(),t.I()),n?(t.l||(t.l=T1(t,!0)),n=t.l):(t.F||(t.F=T1(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.m(),t=i(),n.h.bindVertexArray(null),t}function Er(t,e,n){return Yp(t,e),t=ci(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Mu(t,e,n){Yp(t,e),t.D||(t.D=ci(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function jp(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var ga=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}u(){var t=this.h;if(this.i=ci(t.createProgram(),"Failed to create WebGL program"),this.aa=w1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=w1(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.J=t.getAttribLocation(this.i,"aTex")}I(){}m(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.aa),t.deleteShader(this.W)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.l&&this.l.close()}},kT=class extends ga{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.o=Er(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Er(this,t,t.NEAREST)}u(){super.u();var t=this.h;this.H=ci(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.O=ci(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.L=ci(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.H,1),t.uniform1i(this.O,2)}close(){this.o&&this.h.deleteTexture(this.o),this.v&&this.h.deleteTexture(this.v),super.close()}},zT=class extends ga{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Er(this,t),t.activeTexture(t.TEXTURE2),this.o=Er(this,t)}u(){super.u();var t=this.h;this.L=ci(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.H=ci(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=ci(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.L,1),t.uniform1i(this.H,2)}close(){this.v&&this.h.deleteTexture(this.v),this.o&&this.h.deleteTexture(this.o),super.close()}};function Vs(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function tp(t){var e=Vs(t,1);if(!e){if(e=Vs(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=bo(t);var n=Zp(t);if(Mu(n,i,Yv(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Yv(t){var e=Vs(t,2);if(!e){let n=bo(t);e=Zv(t);let i=tp(t),s=jv(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),np(t)}return e}function bo(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.m||(t.m=ci(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.m}function jv(t){if(t=bo(t),!Sh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Sh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Sh=t.R16F}return Sh}function Zp(t){return t.u||(t.u=new ga),t.u}function Zv(t){var e=bo(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Vs(t,2);return n||(n=Er(Zp(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.l=!0),e.bindTexture(e.TEXTURE_2D,n),n}function np(t){t.m.bindTexture(t.m.TEXTURE_2D,null)}var Sh,En=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.l=n,this.canvas=i,this.u=s,this.width=r,this.height=a,this.l&&--A1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!Vs(this,0)}I(){return!!Vs(this,1)}D(){return!!Vs(this,2)}A(){return(e=Vs(t=this,0))||(e=tp(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}o(){return tp(this)}i(){return Yv(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=bo(this),s=Zp(this);i.activeTexture(i.TEXTURE1),n=Er(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=jv(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Mu(s,i,n),zl(s,i,!1,()=>{Zv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),np(this)}),jp(s),np(this)}}t.push(n)}return new En(t,this.v,this.D(),this.canvas,this.u,this.width,this.height)}close(){this.l&&bo(this).deleteTexture(Vs(this,2)),A1=-1}};En.prototype.close=En.prototype.close,En.prototype.clone=En.prototype.F,En.prototype.getAsWebGLTexture=En.prototype.i,En.prototype.getAsFloat32Array=En.prototype.o,En.prototype.getAsUint8Array=En.prototype.A,En.prototype.hasWebGLTexture=En.prototype.D,En.prototype.hasFloat32Array=En.prototype.I,En.prototype.hasUint8Array=En.prototype.J;var A1=250,HT={color:"white",lineWidth:4,radius:6};function If(t){return{...HT,fillColor:(t=t||{}).color,...t}}function Hs(t,e){return t instanceof Function?t(e):t}function R1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Ml(t){if(!t.m)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.m}function Ll(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function C1(t,e,n){if(e.D())n(e.i());else{let i=e.I()?e.o():e.A();t.u=t.u??new ga;let s=Ll(t);n((t=new En([i],e.v,!1,s.canvas,t.u,e.width,e.height)).i()),t.close()}}function P1(t,e,n,i){var s=(function(o){return o.h||(o.h=new kT),o.h})(t),r=Ll(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;zl(s,r,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.o),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.K&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[_,g]of f){f=_;let p=g,M=m.next();if(M.done)return!1;let[v,E]=M.value;if(f!==v||p[0]!==E[0]||p[1]!==E[1]||p[2]!==E[2]||p[3]!==E[3])return!1}return!!m.next().done})(l.K,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.K=u;let f=Array(1024).fill(0);u.forEach((m,_)=>{if(m.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=m[0],f[4*_+1]=m[1],f[4*_+2]=m[2],f[4*_+3]=m[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function L1(t,e,n,i){var s=Ll(t),r=(function(l){return l.i||(l.i=new zT),l.i})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;zl(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.o),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var fi=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.m=t,this.v=e):this.v=t}A(t,e){if(t){var n=Ml(this);e=If(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=Hs(e.fillColor,{index:s,from:r}),n.strokeStyle=Hs(e.color,{index:s,from:r}),n.lineWidth=Hs(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,Hs(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}o(t,e,n){if(t&&e){var i=Ml(this);n=If(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Hs(n.color,{index:r,from:e,to:o}),i.lineWidth=Hs(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=Ml(this);e=If(e),n.save(),n.beginPath(),n.lineWidth=Hs(e.lineWidth,{}),n.strokeStyle=Hs(e.color,{}),n.fillStyle=Hs(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}l(t,e,n=[0,0,0,255]){this.m?(function(i,s,r,a){var o=Ll(i);C1(i,s,l=>{P1(i,l,r,a),(l=Ml(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):P1(this,t.i(),n,e)}F(t,e,n){this.m?(function(i,s,r,a){var o=Ll(i);C1(i,s,l=>{L1(i,l,r,a),(l=Ml(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):L1(this,t.i(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.u?.close(),this.u=void 0}};function ms(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Kv(t){var e=ms(t,0);if(!e){e=So(t);let n=bu(t),i=new Uint8Array(t.width*t.height*4);Mu(n,e,Lh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),jp(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Lh(t){var e=ms(t,2);if(!e){let n=So(t);e=Ih(t);let i=ms(t,1)||Kv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Sl(t)}return e}function So(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=ci(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function bu(t){return t.m||(t.m=new ga),t.m}function Ih(t){var e=So(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=ms(t,2);return n||(n=Er(bu(t),e),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Sl(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function I1(t){var e=So(t);return zl(bu(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}fi.prototype.close=fi.prototype.close,fi.prototype.drawConfidenceMask=fi.prototype.F,fi.prototype.drawCategoryMask=fi.prototype.l,fi.prototype.drawBoundingBox=fi.prototype.D,fi.prototype.drawConnectors=fi.prototype.o,fi.prototype.drawLandmarks=fi.prototype.A,fi.lerp=function(t,e,n,i,s){return R1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},fi.clamp=R1;var $n=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.u=n,this.canvas=i,this.m=s,this.width=r,this.height=a,(this.v||this.u)&&--N1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!ms(this,0)}l(){return!!ms(this,1)}D(){return!!ms(this,2)}I(){return Kv(this)}A(){var t=ms(this,1);return t||(Lh(this),Ih(this),t=I1(this),Sl(this),this.h.push(t),this.v=!0),t}o(){return Lh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=So(this),s=bu(this);i.activeTexture(i.TEXTURE1),n=Er(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Mu(s,i,n),zl(s,i,!1,()=>{Ih(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Sl(this)}),jp(s),Sl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Lh(this),Ih(this),n=I1(this),Sl(this)}t.push(n)}return new $n(t,this.l(),this.D(),this.canvas,this.m,this.width,this.height)}close(){this.v&&ms(this,1).close(),this.u&&So(this).deleteTexture(ms(this,2)),N1=-1}};$n.prototype.close=$n.prototype.close,$n.prototype.clone=$n.prototype.F,$n.prototype.getAsWebGLTexture=$n.prototype.o,$n.prototype.getAsImageBitmap=$n.prototype.A,$n.prototype.getAsImageData=$n.prototype.I,$n.prototype.hasWebGLTexture=$n.prototype.D,$n.prototype.hasImageBitmap=$n.prototype.l,$n.prototype.hasImageData=$n.prototype.J;var N1=250;function os(...t){return t.map(([e,n])=>({start:e,end:n}))}var D1,GT=qv((D1=$v(Xv),class extends D1{get ha(){return this.j}wa(t,e,n){Qe(this,e,i=>{var[s,r]=Wv(this,t,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)})}ka(t,e){ps(this,t,e),Qe(this,t,n=>{this.ha._attachImageListener(n)})}la(t,e){Mr(this,t,e),Qe(this,t,n=>{this.ha._attachImageVectorListener(n)})}})),bs=class extends GT{};async function $t(t,e,n){return Ph(t,n.canvas??(Wp()?void 0:document.createElement("canvas")),e,n)}function Jv(t,e,n,i){if(t.m&&i!==void 0){var s=Vt(t.baseOptions,qh,3);s?.h()||s?.m()?.h()?(++(s=t.m).h.S,s.i.set(i,performance.now())):(++(s=t.m).h.P,s.i.set(i,performance.now()))}if(t.ja){if(s=new xv,n?.regionOfInterest){if(!t.va)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");et(s,1,(r.left+r.right)/2),et(s,2,(r.top+r.bottom)/2),et(s,4,r.right-r.left),et(s,3,r.bottom-r.top)}else et(s,1,.5),et(s,2,.5),et(s,4,1),et(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(et(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Xp(e);n=oi(s,4)*r/a,et(s,4,oi(s,3)*a/r),et(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ja,i)}t.h.wa(e,t.ua,i??performance.now()),t.finishProcessing(i)}function Ss(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Jv(t,e,n,t.I+1)}function Es(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Jv(t,e,n,i)}function Qh(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new En([s],n,!1,t.h.j.canvas,t.aa,r,e),i?t.F():t}var Hi=class extends Jh{constructor(t,e,n,i){super(t),this.h=t,this.ua=e,this.ja=n,this.va=i,this.aa=new ga,this.K=!1}u(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.K=!!t.runningMode&&t.runningMode!=="IMAGE",xt(this.baseOptions,2,Dh(this.K))),t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.u(t,e,n,i)}close(){this.aa.close(),super.close()}};Hi.prototype.close=Hi.prototype.close;var Fi=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect_in",!1),this.l={detections:[]},tt(t=this.i=new yu,0,1,e=new xn),et(this.i,2,.5),et(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&et(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&et(this.i,3,t.minSuppressionThreshold??.3),this.u(t)}o(t,e){return this.l={detections:[]},Ss(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Es(this,t,n,e),this.l}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect_in"),Zt(t,"detections");var e=new rs;Ks(e,sT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect_in"),Gt(n,"DETECTIONS:detections"),n.C(e),as(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=vv(r),this.l.detections.push(kv(i));Ze(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Fi.prototype.detectForVideo=Fi.prototype.A,Fi.prototype.detect=Fi.prototype.o,Fi.prototype.setOptions=Fi.prototype.C,Fi.createFromModelPath=async function(t,e){return $t(Fi,t,{baseOptions:{modelAssetPath:e}})},Fi.createFromModelBuffer=function(t,e){return $t(Fi,t,{baseOptions:{modelAssetBuffer:e}})},Fi.createFromOptions=function(t,e){return $t(Fi,t,e)};var Kp=os([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Jp=os([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Qp=os([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Qv=os([474,475],[475,476],[476,477],[477,474]),em=os([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),tm=os([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),e2=os([469,470],[470,471],[471,472],[472,469]),nm=os([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),t2=[...Kp,...Jp,...Qp,...em,...tm,...nm],n2=os([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function U1(t){t.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var kt=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!1),this.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,tt(t=this.i=new Sv,0,1,e=new xn),this.A=new bv,tt(this.i,0,3,this.A),this.o=new yu,tt(this.i,0,2,this.o),xs(this.o,4,1),et(this.o,2,.5),et(this.A,2,.5),et(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return"numFaces"in t&&xs(this.o,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&et(this.o,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&et(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&et(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.u(t)}G(t,e){return U1(this),Ss(this,t,e),this.l}H(t,e,n){return U1(this),Es(this,t,n,e),this.l}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect"),Zt(t,"face_landmarks");var e=new rs;Ks(e,aT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),as(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Bl(r),this.l.faceLandmarks.push(kl(i));Ze(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ze(this,i)}),this.outputFaceBlendshapes&&(Zt(t,"blendshapes"),Gt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=xu(r),this.l.faceBlendshapes.push(Vp(i.h()??[]));Ze(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ze(this,i)})),this.outputFacialTransformationMatrixes&&(Zt(t,"face_geometry"),Gt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Vt(i=rT(r),Yw,2))&&this.l.facialTransformationMatrixes.push({rows:ki(i,1)??0??0,columns:ki(i,2)??0??0,data:Qr(i,3,Ai).slice()??[]});Ze(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};kt.prototype.detectForVideo=kt.prototype.H,kt.prototype.detect=kt.prototype.G,kt.prototype.setOptions=kt.prototype.C,kt.createFromModelPath=function(t,e){return $t(kt,t,{baseOptions:{modelAssetPath:e}})},kt.createFromModelBuffer=function(t,e){return $t(kt,t,{baseOptions:{modelAssetBuffer:e}})},kt.createFromOptions=function(t,e){return $t(kt,t,e)},kt.FACE_LANDMARKS_LIPS=Kp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",kt.FACE_LANDMARKS_LIPS),kt.FACE_LANDMARKS_LEFT_EYE=Jp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",kt.FACE_LANDMARKS_LEFT_EYE),kt.FACE_LANDMARKS_LEFT_EYEBROW=Qp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",kt.FACE_LANDMARKS_LEFT_EYEBROW),kt.FACE_LANDMARKS_LEFT_IRIS=Qv,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",kt.FACE_LANDMARKS_LEFT_IRIS),kt.FACE_LANDMARKS_RIGHT_EYE=em,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",kt.FACE_LANDMARKS_RIGHT_EYE),kt.FACE_LANDMARKS_RIGHT_EYEBROW=tm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",kt.FACE_LANDMARKS_RIGHT_EYEBROW),kt.FACE_LANDMARKS_RIGHT_IRIS=e2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",kt.FACE_LANDMARKS_RIGHT_IRIS),kt.FACE_LANDMARKS_FACE_OVAL=nm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",kt.FACE_LANDMARKS_FACE_OVAL),kt.FACE_LANDMARKS_CONTOURS=t2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",kt.FACE_LANDMARKS_CONTOURS),kt.FACE_LANDMARKS_TESSELATION=n2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",kt.FACE_LANDMARKS_TESSELATION);var im=os([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function F1(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function O1(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function B1(t,e=!0){var n=[];for(let s of t){var i=xu(s);t=[];for(let r of i.h())i=e&&ki(r,1)!=null?ki(r,1)??0:-1,t.push({score:oi(r,2)??0,index:i,categoryName:Yn(hn(r,3))??""??"",displayName:Yn(hn(r,4))??""??""});n.push(t)}return n}var pi=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],tt(t=this.l=new Tv,0,1,e=new xn),this.o=new zp,tt(this.l,0,2,this.o),this.G=new kp,tt(this.o,0,3,this.G),this.A=new wv,tt(this.o,0,2,this.A),this.i=new oT,tt(this.l,0,3,this.i),et(this.A,2,.5),et(this.o,4,.5),et(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Vt(this.l,xn,1)}set baseOptions(t){tt(this.l,0,1,t)}C(t){if(xs(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&et(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&et(this.o,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&et(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new co,n=e,i=qf(t.cannedGesturesClassifierOptions,Vt(this.i,co,3)?.m());tt(n,0,2,i),tt(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Vt(this.i,co,3)?.h();return t.customGesturesClassifierOptions?(tt(n=e=new co,0,2,i=qf(t.customGesturesClassifierOptions,Vt(this.i,co,4)?.m())),tt(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Vt(this.i,co,4)?.h(),this.u(t)}H(t,e){return F1(this),Ss(this,t,e),O1(this)}O(t,e,n){return F1(this),Es(this,t,n,e),O1(this)}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect"),Zt(t,"hand_gestures"),Zt(t,"hand_landmarks"),Zt(t,"world_hand_landmarks"),Zt(t,"handedness");var e=new rs;Ks(e,lT,this.l);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"HAND_GESTURES:hand_gestures"),Gt(n,"LANDMARKS:hand_landmarks"),Gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Gt(n,"HANDEDNESS:handedness"),n.C(e),as(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Bl(r),this.landmarks.push(kl(i));Ze(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=fo(r),this.worldLandmarks.push(po(i));Ze(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ze(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...B1(i,!1)),Ze(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...B1(i)),Ze(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function k1(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}pi.prototype.recognizeForVideo=pi.prototype.O,pi.prototype.recognize=pi.prototype.H,pi.prototype.setOptions=pi.prototype.C,pi.createFromModelPath=function(t,e){return $t(pi,t,{baseOptions:{modelAssetPath:e}})},pi.createFromModelBuffer=function(t,e){return $t(pi,t,{baseOptions:{modelAssetBuffer:e}})},pi.createFromOptions=function(t,e){return $t(pi,t,e)},pi.HAND_CONNECTIONS=im,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",pi.HAND_CONNECTIONS);var qn=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],tt(t=this.i=new zp,0,1,e=new xn),this.o=new kp,tt(this.i,0,3,this.o),this.l=new wv,tt(this.i,0,2,this.l),xs(this.l,3,1),et(this.l,2,.5),et(this.o,2,.5),et(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return"numHands"in t&&xs(this.l,3,t.numHands??1),"minHandDetectionConfidence"in t&&et(this.l,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&et(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&et(this.o,2,t.minHandPresenceConfidence??.5),this.u(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ss(this,t,e),k1(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Es(this,t,n,e),k1(this)}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect"),Zt(t,"hand_landmarks"),Zt(t,"world_hand_landmarks"),Zt(t,"handedness");var e=new rs;Ks(e,cT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"LANDMARKS:hand_landmarks"),Gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Gt(n,"HANDEDNESS:handedness"),n.C(e),as(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Bl(r),this.landmarks.push(kl(i));Ze(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=fo(r),this.worldLandmarks.push(po(i));Ze(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=xu(l);let c=[];for(let h of i.h())c.push({score:oi(h,2)??0,index:ki(h,1)??0??-1,categoryName:Yn(hn(h,3))??""??"",displayName:Yn(hn(h,4))??""??""});o.push(c)}a.call(r,...o),Ze(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};qn.prototype.detectForVideo=qn.prototype.G,qn.prototype.detect=qn.prototype.A,qn.prototype.setOptions=qn.prototype.C,qn.createFromModelPath=function(t,e){return $t(qn,t,{baseOptions:{modelAssetPath:e}})},qn.createFromModelBuffer=function(t,e){return $t(qn,t,{baseOptions:{modelAssetBuffer:e}})},qn.createFromOptions=function(t,e){return $t(qn,t,e)},qn.HAND_CONNECTIONS=im,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",qn.HAND_CONNECTIONS);var i2=os([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function z1(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function H1(t){try{if(!t.G)return t.i;t.G(t.i)}finally{qp(t)}}function Eh(t,e){t=Bl(t),e.push(kl(t))}var It=class extends Hi{constructor(t,e){super(new bs(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,tt(t=this.l=new Lv,0,1,e=new xn),this.O=new kp,tt(this.l,0,2,this.O),this.ta=new hT,tt(this.l,0,3,this.ta),this.o=new yu,tt(this.l,0,4,this.o),this.H=new bv,tt(this.l,0,5,this.H),this.A=new Cv,tt(this.l,0,6,this.A),this.W=new Pv,tt(this.l,0,7,this.W),et(this.o,2,.5),et(this.o,3,.3),et(this.H,2,.5),et(this.A,2,.5),et(this.A,3,.3),et(this.W,2,.5),et(this.O,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Vt(this.l,xn,1)}set baseOptions(t){tt(this.l,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&et(this.o,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&et(this.o,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&et(this.H,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&et(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&et(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&et(this.W,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&et(this.O,2,t.minHandLandmarksConfidence??.5),this.u(t)}ra(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,z1(this),Ss(this,t,i),H1(this)}sa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,z1(this),Es(this,t,s,e),H1(this)}v(){var t=new Vi;An(t,"input_frames_image"),Zt(t,"pose_landmarks"),Zt(t,"pose_world_landmarks"),Zt(t,"face_landmarks"),Zt(t,"left_hand_landmarks"),Zt(t,"left_hand_world_landmarks"),Zt(t,"right_hand_landmarks"),Zt(t,"right_hand_world_landmarks");var e=new rs,n=new Qg;zi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))xt(s,2,au(r,0,Cl));else{if(!(typeof r=="string"||r instanceof gs||rp(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ho(s,2,tu(r,!1),aa())}})(n,this.l.h());var i=new Ri;zi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Bh(i,8,Qg,n),vn(i,"IMAGE:input_frames_image"),Gt(i,"POSE_LANDMARKS:pose_landmarks"),Gt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Gt(i,"FACE_LANDMARKS:face_landmarks"),Gt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Gt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Gt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Gt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),as(t,i),$p(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Eh(s,this.i.poseLandmarks),Ze(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ze(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=fo(s),a.push(po(s)),Ze(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ze(this,s)}),this.outputPoseSegmentationMasks&&(Gt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Kh(this,"pose_segmentation_mask"),this.h.ka("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[Qh(this,s,!0,!this.G)],Ze(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ze(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Eh(s,this.i.faceLandmarks),Ze(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ze(this,s)}),this.outputFaceBlendshapes&&(Zt(t,"extra_blendshapes"),Gt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=xu(s),a.push(Vp(s.h()??[]))),Ze(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ze(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Eh(s,this.i.leftHandLandmarks),Ze(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ze(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=fo(s),a.push(po(s)),Ze(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ze(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Eh(s,this.i.rightHandLandmarks),Ze(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ze(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=fo(s),a.push(po(s)),Ze(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ze(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};It.prototype.detectForVideo=It.prototype.sa,It.prototype.detect=It.prototype.ra,It.prototype.setOptions=It.prototype.C,It.createFromModelPath=function(t,e){return $t(It,t,{baseOptions:{modelAssetPath:e}})},It.createFromModelBuffer=function(t,e){return $t(It,t,{baseOptions:{modelAssetBuffer:e}})},It.createFromOptions=function(t,e){return $t(It,t,e)},It.HAND_CONNECTIONS=im,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",It.HAND_CONNECTIONS),It.POSE_CONNECTIONS=i2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",It.POSE_CONNECTIONS),It.FACE_LANDMARKS_LIPS=Kp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",It.FACE_LANDMARKS_LIPS),It.FACE_LANDMARKS_LEFT_EYE=Jp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",It.FACE_LANDMARKS_LEFT_EYE),It.FACE_LANDMARKS_LEFT_EYEBROW=Qp,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",It.FACE_LANDMARKS_LEFT_EYEBROW),It.FACE_LANDMARKS_LEFT_IRIS=Qv,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",It.FACE_LANDMARKS_LEFT_IRIS),It.FACE_LANDMARKS_RIGHT_EYE=em,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",It.FACE_LANDMARKS_RIGHT_EYE),It.FACE_LANDMARKS_RIGHT_EYEBROW=tm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",It.FACE_LANDMARKS_RIGHT_EYEBROW),It.FACE_LANDMARKS_RIGHT_IRIS=e2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",It.FACE_LANDMARKS_RIGHT_IRIS),It.FACE_LANDMARKS_FACE_OVAL=nm,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",It.FACE_LANDMARKS_FACE_OVAL),It.FACE_LANDMARKS_CONTOURS=t2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",It.FACE_LANDMARKS_CONTOURS),It.FACE_LANDMARKS_TESSELATION=n2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",It.FACE_LANDMARKS_TESSELATION);var Oi=class extends Hi{constructor(t,e){super(new bs(t,e),"input_image","norm_rect",!0),this.l={classifications:[]},tt(t=this.i=new Iv,0,1,e=new xn)}D(){return"ImageClassifier"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return tt(this.i,0,2,qf(t,Vt(this.i,Op,2))),this.u(t)}o(t,e){return this.l={classifications:[]},Ss(this,t,e),this.l}A(t,e,n){return this.l={classifications:[]},Es(this,t,n,e),this.l}v(){var t=new Vi;An(t,"input_image"),An(t,"norm_rect"),Zt(t,"classifications");var e=new rs;Ks(e,uT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),vn(n,"IMAGE:input_image"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"CLASSIFICATIONS:classifications"),n.C(e),as(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.l=bT(Kw(i)),Ze(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Oi.prototype.classifyForVideo=Oi.prototype.A,Oi.prototype.classify=Oi.prototype.o,Oi.prototype.setOptions=Oi.prototype.C,Oi.createFromModelPath=function(t,e){return $t(Oi,t,{baseOptions:{modelAssetPath:e}})},Oi.createFromModelBuffer=function(t,e){return $t(Oi,t,{baseOptions:{modelAssetBuffer:e}})},Oi.createFromOptions=function(t,e){return $t(Oi,t,e)};var Ti=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!0),this.i=new Nv,this.embeddings={embeddings:[]},tt(t=this.i,0,1,e=new xn)}D(){return"ImageEmbedder"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){var e=this.i,n=Vt(this.i,o1,2);return n=n?__(n):new o1,t.l2Normalize!==void 0?xt(n,1,Dh(t.l2Normalize)):"l2Normalize"in t&&xt(n,1),t.quantize!==void 0?xt(n,2,Dh(t.quantize)):"quantize"in t&&xt(n,2),tt(e,0,2,n),this.u(t)}l(t,e){return Ss(this,t,e),this.embeddings}o(t,e,n){return Es(this,t,n,e),this.embeddings}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect"),Zt(t,"embeddings_out");var e=new rs;Ks(e,dT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"EMBEDDINGS:embeddings_out"),n.C(e),as(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=tT(i),this.embeddings=(function(r){return{embeddings:pa(r,eT,1).map(a=>{var o={headIndex:ki(a,3)??0??-1,headName:Yn(hn(a,4))??""??""};if(y_(a,1,Ch))a=Qr(a=Hf(a,Jw,1,Ch),1,Ai),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Hf(a,Qw,2,Ch)?.h()?.i()??l}return o}),timestampMs:Bv(hn(r,2,void 0,Fh)??v_)}})(i),Ze(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ti.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=u1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=u1(h1(t.quantizedEmbedding),h1(e.quantizedEmbedding))}return t},Ti.prototype.embedForVideo=Ti.prototype.o,Ti.prototype.embed=Ti.prototype.l,Ti.prototype.setOptions=Ti.prototype.C,Ti.createFromModelPath=function(t,e){return $t(Ti,t,{baseOptions:{modelAssetPath:e}})},Ti.createFromModelBuffer=function(t,e){return $t(Ti,t,{baseOptions:{modelAssetBuffer:e}})},Ti.createFromOptions=function(t,e){return $t(Ti,t,e)};var ip=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function VT(t){var e=(function(n){return pa(n,Ri,1)})(t.da()).filter(n=>(Yn(hn(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.o=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Vt(e[0],rs,7)?.v()?.h()??new Map).forEach((n,i)=>{t.o[Number(i)]=Yn(hn(n,1))??""})}function G1(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function V1(t){try{let e=new ip(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.l)return e;t.l(e)}finally{qp(t)}}ip.prototype.close=ip.prototype.close;var mi=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!1),this.o=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Uv,this.H=new fT,tt(this.i,0,3,this.H),tt(t=this.i,0,1,e=new xn)}D(){return"ImageSegmenter"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?xt(this.i,2,Ws(t.displayNamesLocale)):"displayNamesLocale"in t&&xt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.u(t)}L(){VT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.l=typeof e=="function"?e:n,G1(this),Ss(this,t,i),V1(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.l=typeof n=="function"?n:i,G1(this),Es(this,t,s,e),V1(this)}A(){return this.o}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect");var e=new rs;Ks(e,mT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),n.C(e),as(t,n),$p(this,t),this.outputConfidenceMasks&&(Zt(t,"confidence_masks"),Gt(n,"CONFIDENCE_MASKS:confidence_masks"),Kh(this,"confidence_masks"),this.h.la("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Qh(this,r,!0,!this.l)),Ze(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ze(this,i)})),this.outputCategoryMask&&(Zt(t,"category_mask"),Gt(n,"CATEGORY_MASK:category_mask"),Kh(this,"category_mask"),this.h.ka("category_mask",(i,s)=>{this.categoryMask=Qh(this,i,!1,!this.l),Ze(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ze(this,i)})),Zt(t,"quality_scores"),Gt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Ze(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};mi.prototype.getLabels=mi.prototype.A,mi.prototype.segmentForVideo=mi.prototype.G,mi.prototype.segment=mi.prototype.segment,mi.prototype.setOptions=mi.prototype.C,mi.createFromModelPath=function(t,e){return $t(mi,t,{baseOptions:{modelAssetPath:e}})},mi.createFromModelBuffer=function(t,e){return $t(mi,t,{baseOptions:{modelAssetBuffer:e}})},mi.createFromOptions=function(t,e){return $t(mi,t,e)};var WT={0:0,1:1,2:2,3:3};function Nf(){return Wp()?void 0:document.createElement("canvas")}var gi=class extends Jh{constructor(t,e){super(new OT(t,e)),this.o=new ga,this.delegate="CPU",this.i=0,this.baseOptions=new xn,this.A=this.l=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.u(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.l!==0&&(this.j._free(this.l),this.l=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Xp(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ca:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ca:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.l=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:u,brushMode:d,point:f})=>{d=WT[d]??0,f=f.map(({x:_,y:g})=>{var p=new gT;return ho(p,1,_==null?_:Of(_),0),ho(p,2,g==null?g:Of(g),0),p});var m=new _T;return ho(m,3,Dh(u),!1),ho(m,1,qs(d),0),zf(m,2,f),m});var h=new vT;return zf(h,1,c),xT(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.m)if(this.delegate==="GPU"){var o=this.m;++o.h.S,o.i.set(a,performance.now())}else{var l=this.m;++l.h.P,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.m?.qa(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],u=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),d=new Float32Array(u);if(o=c*h,(d instanceof Uint8Array||d instanceof Float32Array)&&d.length!==o)throw Error("Unsupported channel count: "+d.length/o);return new En([d],!0,!1,this.h.j.canvas??void 0,this.o,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}v(){this.i!==0&&(this.m?.oa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0);var t=new qh;if(this.delegate==="GPU"){var e=new lv;Xs(t,2,$s,e)}else xs(e=new Hw,1,4),Xs(t,1,$s,e);if(tt(this.baseOptions,0,3,t),t=iT(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.m?.pa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0),this.o.close(),super.close()}};gi.prototype.close=gi.prototype.close,gi.prototype.segment=gi.prototype.segment,gi.prototype.setImage=gi.prototype.G,gi.prototype.setOptions=gi.prototype.C,gi.createFromModelPath=function(t,e){return Ph(gi,Nf(),t,{baseOptions:{modelAssetPath:e}})},gi.createFromModelBuffer=function(t,e){return Ph(gi,Nf(),t,{baseOptions:{modelAssetBuffer:e}})},gi.createFromOptions=function(t,e){var n=e.canvas??Nf();return Ph(gi,n,t,e)};var Bi=class extends Hi{constructor(t,e){super(new bs(t,e),"input_frame_gpu","norm_rect",!1),this.l={detections:[]},tt(t=this.i=new Fv,0,1,e=new xn)}D(){return"ObjectDetector"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?xt(this.i,2,Ws(t.displayNamesLocale)):"displayNamesLocale"in t&&xt(this.i,2),t.maxResults!==void 0?xs(this.i,3,t.maxResults):"maxResults"in t&&xt(this.i,3),t.scoreThreshold!==void 0?et(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&xt(this.i,4),t.categoryAllowlist!==void 0?kh(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&xt(this.i,5),t.categoryDenylist!==void 0?kh(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&xt(this.i,6),this.u(t)}o(t,e){return this.l={detections:[]},Ss(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},Es(this,t,n,e),this.l}v(){var t=new Vi;An(t,"input_frame_gpu"),An(t,"norm_rect"),Zt(t,"detections");var e=new rs;Ks(e,yT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),vn(n,"IMAGE:input_frame_gpu"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"DETECTIONS:detections"),n.C(e),as(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=vv(r),this.l.detections.push(kv(i));Ze(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Bi.prototype.detectForVideo=Bi.prototype.A,Bi.prototype.detect=Bi.prototype.o,Bi.prototype.setOptions=Bi.prototype.C,Bi.createFromModelPath=async function(t,e){return $t(Bi,t,{baseOptions:{modelAssetPath:e}})},Bi.createFromModelBuffer=function(t,e){return $t(Bi,t,{baseOptions:{modelAssetBuffer:e}})},Bi.createFromOptions=function(t,e){return $t(Bi,t,e)};var sp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function W1(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function X1(t){try{let e=new sp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.o)return e;t.o(e)}finally{qp(t)}}sp.prototype.close=sp.prototype.close;var _i=class extends Hi{constructor(t,e){super(new bs(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,tt(t=this.i=new Ov,0,1,e=new xn),this.A=new Pv,tt(this.i,0,3,this.A),this.l=new Cv,tt(this.i,0,2,this.l),xs(this.l,4,1),et(this.l,2,.5),et(this.A,2,.5),et(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Vt(this.i,xn,1)}set baseOptions(t){tt(this.i,0,1,t)}C(t){return"numPoses"in t&&xs(this.l,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&et(this.l,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&et(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&et(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.u(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.o=typeof e=="function"?e:n,W1(this),Ss(this,t,i),X1(this)}H(t,e,n,i){var s=typeof n!="function"?n:{};return this.o=typeof n=="function"?n:i,W1(this),Es(this,t,s,e),X1(this)}v(){var t=new Vi;An(t,"image_in"),An(t,"norm_rect"),Zt(t,"normalized_landmarks"),Zt(t,"world_landmarks"),Zt(t,"segmentation_masks");var e=new rs;Ks(e,MT,this.i);var n=new Ri;zi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),vn(n,"IMAGE:image_in"),vn(n,"NORM_RECT:norm_rect"),Gt(n,"NORM_LANDMARKS:normalized_landmarks"),Gt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),as(t,n),$p(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Bl(r),this.landmarks.push(kl(i));Ze(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ze(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=fo(r),this.worldLandmarks.push(po(i));Ze(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ze(this,i)}),this.outputSegmentationMasks&&(Gt(n,"SEGMENTATION_MASK:segmentation_masks"),Kh(this,"segmentation_masks"),this.h.la("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Qh(this,r,!0,!this.o)),Ze(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};_i.prototype.detectForVideo=_i.prototype.H,_i.prototype.detect=_i.prototype.G,_i.prototype.setOptions=_i.prototype.C,_i.createFromModelPath=function(t,e){return $t(_i,t,{baseOptions:{modelAssetPath:e}})},_i.createFromModelBuffer=function(t,e){return $t(_i,t,{baseOptions:{modelAssetBuffer:e}})},_i.createFromOptions=function(t,e){return $t(_i,t,e)},_i.POSE_CONNECTIONS=i2,rn("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",_i.POSE_CONNECTIONS);var XT="ptmaker-vision-models@1.1.0/hand_landmarker.task",$T="@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm",a2=["https://jsd.onmicrosoft.cn/npm/","https://gcore.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/"],qT=[...a2.map(t=>t+XT),new URL("../vendor/hand_landmarker.task",import.meta.url).href],YT=[...a2.map(t=>t+$T),new URL("../vendor/mediapipe/wasm/vision_wasm_internal.wasm",import.meta.url).href],jT=new URL("../vendor/mediapipe/wasm/vision_wasm_internal.js",import.meta.url).href,Eu={model:7819105,wasm:14754812},s2={model:"fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1",wasm:"f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3"},Su=Eu.model+Eu.wasm;async function ZT(t,e){if(!e)return;let n=globalThis.crypto&&globalThis.crypto.subtle;if(!n)return;let i=new Uint8Array(await n.digest("SHA-256",t)),s="";for(let r=0;r<i.length;r++)s+=i[r].toString(16).padStart(2,"0");if(s!==e)throw new Error("sha256-mismatch")}async function r2(t,e,n,i){let s;for(let r of t){let a=new AbortController,o=0,l=(c,h)=>{clearTimeout(o),o=setTimeout(()=>{try{a.abort(new Error(h))}catch{}},c)};try{l(6e3,"connect-timeout"),i(0,r);let c=await fetch(r,{signal:a.signal,priority:"high"});if(!c.ok)throw new Error("HTTP "+c.status);let h=0,u=[];if(c.body&&c.body.getReader){let m=c.body.getReader();for(;;){l(9e3,"transfer-timeout");let{done:_,value:g}=await m.read();if(_)break;g&&g.length&&(u.push(g),h+=g.length,i(h,r))}}else{let m=await c.arrayBuffer();u.push(new Uint8Array(m)),h=m.byteLength,i(h,r)}if(clearTimeout(o),e&&h!==e)throw new Error("bad-size "+h+"/"+e);let d=new Uint8Array(h),f=0;for(let m of u)d.set(m,f),f+=m.length;return await ZT(d,n),{data:d,url:r}}catch(c){clearTimeout(o),s=c,console.warn("[gesture] asset source failed, trying fallback:",r,c&&c.message)}}throw s||new Error("no gesture asset source available")}var wu={OPEN_PALM:"Open palm",FIST:"Fist",BACK:"Back of hand",V:"V SIGN DETECTED",PINCH:"Pinch",SWIPE:"Swipe",NONE:"No gesture",NO_HAND:"No hand"},KT=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Io=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,(t.z||0)-(e.z||0));function sm(t,e,n={}){let i=t[0],s=Math.max(.02,Io(t[0],t[9])),a=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(([M,v,E,L])=>{let C=Io(t[L],i)>Io(t[v],i)*1.08,R=Io(t[L],i)>Io(t[E],i)*1.035;return C&&R}),o=a.filter(Boolean).length,l=t[5].x-t[0].x,c=t[5].y-t[0].y,h=t[17].x-t[0].x,u=t[17].y-t[0].y,d=l*u-c*h,f=e==="Left"?"Right":"Left",m=f==="Right"?d>0:d<0,_=Io(t[4],t[8]),g=_<s*.42,p="NONE";return o===0?p="FIST":g&&o>=1?p="PINCH":a[0]&&a[1]&&!a[2]&&!a[3]?p=Math.abs(t[8].x-t[12].x)+Math.abs(t[8].y-t[12].y)>s*.16||o===2?"V":"NONE":o>=3||o===2&&!a[0]&&a[1]?p=m?"OPEN_PALM":"BACK":(o<=1,p="NONE"),{gesture:p,ext:a,extCount:o,pinch:g,palmFacing:m,anatomical:f,pinchDist:_,handScale:s}}var Tu=class{constructor({video:e,overlay:n,onLabel:i,onGesture:s,onStatus:r,onHand:a,onError:o,onPreload:l}={}){this.video=e,this.overlay=n,this.ctx=n?n.getContext("2d"):null,this.onLabel=i||(()=>{}),this.onGesture=s||(()=>{}),this.onStatus=r||(()=>{}),this.onHand=a||(()=>{}),this.onError=o||(()=>{}),this.onPreload=l||(()=>{}),this.stream=null,this.detector=null,this._detectorPromise=null,this.preloadState="idle",this.running=!1,this.loading=!1,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.stable="NO_HAND",this.displayed="NO_HAND",this.candidate="NONE",this.candidateFrames=0,this.lastSeen=0,this.handPresent=!1,this.track=[],this.lastSwipeAt=0,this.swipeLabelUntil=0,this.swipeDir=1,this.stats={frames:0,detections:0,gestures:0},this.lastResult=null,this._errCount=0,this._loop=this._loop.bind(this)}setLabel(e,n={}){this.displayed===e&&!n.force||(this.displayed=e,this.onLabel(e,n))}async _ensureDetector(){if(this.detector)return this.detector;if(this._detectorPromise)return this._detectorPromise;this._detectorPromise=(async()=>{let e={model:0,wasm:0},n=-1,i=c=>(h,u)=>{e[c]=h;let d=Math.floor(Math.min(1,(e.model+e.wasm)/Su)*100),f=Math.max(n,d);f!==n&&(n=f,this._assetInfo={phase:"assets",percent:f,loaded:e.model+e.wasm,total:Su,source:u},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo))},[s,r]=await Promise.all([r2(qT,Eu.model,s2.model,i("model")),r2(YT,Eu.wasm,s2.wasm,i("wasm"))]);this.assetSource={model:s.url,wasm:r.url},this._assetInfo={phase:"compile",percent:100,loaded:Su,total:Su},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo);let a=URL.createObjectURL(new Blob([r.data],{type:"application/wasm"})),o={wasmLoaderPath:jT,wasmBinaryPath:a},l=c=>({baseOptions:{modelAssetBuffer:s.data.slice(),delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{try{this.detector=await qn.createFromOptions(o,l("GPU")),this.delegateUsed="GPU"}catch{this.detector=await qn.createFromOptions(o,l("CPU")),this.delegateUsed="CPU"}}finally{try{URL.revokeObjectURL(a)}catch{}}return this.detector})();try{return await this._detectorPromise}catch(e){throw this._detectorPromise=null,e}}preload(){return this.detector?(this.preloadState!=="ready"&&(this.preloadState="ready",this.onPreload("ready")),Promise.resolve(this.detector)):this.preloadState==="loading"?this._detectorPromise||Promise.resolve(null):(this.preloadState="loading",this.onPreload("loading"),this._ensureDetector().then(()=>(this.preloadState="ready",this.onPreload("ready"),this.detector)).catch(e=>(this.preloadState="idle",this.onPreload("idle"),console.warn("[gesture] background model warm-up failed (will retry on click)",e),null)))}async start(){if(!(this.running||this.loading)){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){let e=new Error("insecure-context");this.onError(e);return}this.loading=!0,this.onStatus("loading","\u8BF7\u6C42\u6444\u50CF\u5934\u2026"),this.setLabel("NO_HAND",{force:!0});try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play().catch(()=>{}),this.detector)this.onStatus("loading","\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026");else{this.onStatus("loading",this.preloadState==="loading"?"\u672C\u673A\u624B\u52BF\u6A21\u578B\u5373\u5C06\u5C31\u7EEA\uFF0C\u9A6C\u4E0A\u5F00\u542F\u2026":"\u6B63\u5728\u52A0\u8F7D\u672C\u673A\u624B\u52BF\u6A21\u578B\u2026"),this.preloadState!=="loading"&&(this.preloadState="loading",this.onPreload("loading"));try{await this._ensureDetector()}finally{this.detector?(this.preloadState="ready",this.onPreload("ready")):this.preloadState==="loading"&&(this.preloadState="idle",this.onPreload("idle"))}}this.running=!0,this.loading=!1,this.lastSeen=0,this.stable="NO_HAND",this.track=[],this.onStatus("live",""),this.raf=requestAnimationFrame(this._loop)}catch(e){this.loading=!1,this.running=!1,this._releaseStream(),this.onStatus("error",""),this.onError(e)}}}stop(){this.running=!1,this.loading=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this._releaseStream(),this.handPresent=!1,this.stable="NO_HAND",this.track=[],this._clearOverlay(),this.setLabel("NO_HAND",{force:!0}),this.onHand(!1),this.onStatus("off","")}_releaseStream(){this.stream&&(this.stream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this.stream=null);try{this.video.pause()}catch{}this.video.srcObject&&(this.video.srcObject=null)}dispose(){if(this.stop(),this.detector){try{this.detector.close()}catch{}this.detector=null}}_loop(e){if(this.running&&(this.raf=requestAnimationFrame(this._loop),!(!this.video||!this.video.videoWidth)&&(this.video.currentTime===this.lastVideoTime&&e-this.lastDetect<120,!(e-this.lastDetect<30)))){this.lastDetect=e,this.stats.frames++;try{let n=this.detector.detectForVideo(this.video,e);this.lastResult=n,this.stats.detections++,this._handle(n,e)}catch(n){this._errCount++,this._errCount<3&&console.warn("[gesture] detect error",n)}}}_handle(e,n){let i=e&&e.landmarks&&e.landmarks[0];if(!i){this.handPresent&&(this.handPresent=!1,this.onHand(!1)),n-this.lastSeen>260&&(this.track=[],this.candidate="NONE",this.candidateFrames=0,this.stable!=="NO_HAND"&&(this.stable="NO_HAND",this.onLabel),n>this.swipeLabelUntil&&this.setLabel("NO_HAND")),this._clearOverlay();return}this.handPresent||(this.handPresent=!0,this.onHand(!0),this.lastSwipeAt=0,this.track=[]),this.lastSeen=n;let s=e.handedness&&e.handedness[0]&&e.handedness[0][0]&&e.handedness[0][0].categoryName||"Right",r=sm(i,s),a=i[9];for(this.track.push({t:n,x:a.x,y:a.y});this.track.length&&n-this.track[0].t>420;)this.track.shift();let o=!1;if(this.track.length>3&&n-this.lastSwipeAt>850){let c=this.track[0],h=this.track[this.track.length-1],u=h.x-c.x,d=h.y-c.y,f=(h.t-c.t)/1e3;Math.abs(u)>.18&&Math.abs(u)>Math.abs(d)*1.35&&f<.44&&(this.lastSwipeAt=n,this.swipeLabelUntil=n+700,this.swipeDir=u>0?1:-1,this.track=[],o=!0,this.onGesture("SWIPE",{dir:this.swipeDir}))}let l=r.gesture==="V"||r.gesture==="PINCH"?2:3;if(r.gesture===this.candidate?this.candidateFrames++:(this.candidate=r.gesture,this.candidateFrames=1),this.candidateFrames>=l){let c=this.candidate;if(c!==this.stable){let h=this.stable;this.stable=c,c!=="NONE"&&(this.stats.gestures++,this.onGesture(c,{prev:h,anatomical:r.anatomical,palmFacing:r.palmFacing}))}}if(n<this.swipeLabelUntil)this.displayed!=="SWIPE"?this.setLabel("SWIPE",{dir:this.swipeDir,force:!0}):this.onLabel("SWIPE",{dir:this.swipeDir,silent:!0});else{let c=this.stable;(c==="NONE"||c==="NO_HAND")&&(c=this.handPresent?"NONE":"NO_HAND"),this.displayed!==c&&this.setLabel(c,{force:!0})}this._drawOverlay(i,r.gesture,n)}_clearOverlay(){!this.ctx||!this.overlay||this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}_drawOverlay(e,n,i){let s=this.overlay,r=this.ctx;if(!r)return;let a=this.video.videoWidth||640,o=this.video.videoHeight||480;(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),r.clearRect(0,0,a,o);let l=e.map(f=>({x:f.x*a,y:f.y*o})),c=n==="V"?"rgba(255,225,155,1)":n==="PINCH"?"rgba(255,214,170,1)":"rgba(150,235,255,1)";r.save(),r.lineCap="round",r.lineJoin="round",r.shadowColor="rgba(90,220,255,.75)",r.shadowBlur=10,r.strokeStyle="rgba(200,245,255,.86)",r.lineWidth=Math.max(2,a*.0042),r.beginPath();for(let[f,m]of KT)r.moveTo(l[f].x,l[f].y),r.lineTo(l[m].x,l[m].y);r.stroke(),r.shadowBlur=0;for(let f=0;f<l.length;f++){let m=[4,8,12,16,20].includes(f);r.beginPath(),r.fillStyle=m?c:"rgba(230,250,255,.9)",r.arc(l[f].x,l[f].y,m?a*.0075:a*.0048,0,Math.PI*2),r.fill()}if(n==="PINCH"){let f=(l[4].x+l[8].x)/2,m=(l[4].y+l[8].y)/2;r.beginPath(),r.strokeStyle="rgba(255,224,168,.95)",r.lineWidth=a*.008,r.arc(f,m,a*.035,0,Math.PI*2),r.stroke()}r.fillStyle="rgba(4,16,22,.55)";let h=Math.min(a*.44,178),u=Math.max(26,o*.085);r.beginPath(),r.roundRect(a-h-14,14,h,u,10),r.fill(),r.font=`${Math.max(13,Math.round(o*.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=c;let d=wu[this.displayed]||wu.NONE;d.length>18&&(d="V SIGN DETECTED"),r.fillText(d,a-h/2-14,14+u/2+1),r.restore()}};var o2=[[146.83,220,329.63,369.99,440],[123.47,185,246.94,293.66,369.99],[98,146.83,196,246.94,369.99],[110,164.81,220,293.66,329.63]],l2=[587.33,659.25,739.99,880,987.77,1174.66,1479.98],Au=10.5,Ru=class{constructor(){this.ctx=null,this.master=null,this.convolver=null,this.wet=null,this.enabled=!1,this.timer=null,this.nextChord=0,this.nextBell=0,this.chordIndex=0,this.volume=.55}async enable(){if(this.enabled&&this.ctx)return await this.ctx.resume(),!0;try{this.ctx||this._build(),await this.ctx.resume(),this.enabled=!0;let e=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(this.volume,e+2.4),this.nextChord=e+.15,this.nextBell=e+1.8,this.chordIndex=0,this.timer&&clearInterval(this.timer),this.timer=setInterval(()=>this._schedule(),130),this._schedule(),!0}catch(e){return console.warn("[sound] could not enable",e),!1}}disable(){if(this.enabled=!1,this.timer&&(clearInterval(this.timer),this.timer=null),this.ctx&&this.master){let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(1e-4,e+.45)}}async toggle(){return this.enabled?(this.disable(),!1):await this.enable()}_build(){let e=window.AudioContext||window.webkitAudioContext,n=new e;this.ctx=n;let i=n.createGain();i.gain.value=1e-4,i.connect(n.destination),this.master=i;let s=Math.floor(n.sampleRate*3.4),r=n.createBuffer(2,s,n.sampleRate);for(let _=0;_<2;_++){let g=r.getChannelData(_);for(let p=0;p<s;p++){let M=p/s;g[p]=(Math.random()*2-1)*Math.pow(1-M,2.8)*(1-Math.exp(-p/140))}}let a=n.createConvolver();a.buffer=r;let o=n.createGain();o.gain.value=.42,a.connect(o),o.connect(i),this.convolver=a,this.wet=o;let l=n.sampleRate*4,c=n.createBuffer(1,l,n.sampleRate),h=c.getChannelData(0),u=0;for(let _=0;_<l;_++){let g=Math.random()*2-1;u=(u+.02*g)/1.02,h[_]=u*3.2}let d=n.createBufferSource();d.buffer=c,d.loop=!0;let f=n.createBiquadFilter();f.type="lowpass",f.frequency.value=640,f.Q.value=.3;let m=n.createGain();m.gain.value=.08,d.connect(f),f.connect(m),m.connect(i),m.connect(a),d.start(),this.noiseGain=m}_tone(e,n,{type:i="sine",gain:s=.08,dur:r=3,attack:a=.012,detune:o=0,wet:l=!0,pan:c=0}={}){let h=this.ctx,u=h.createOscillator();u.type=i,u.frequency.value=e,u.detune.value=o;let d=h.createGain(),f=h.createStereoPanner?h.createStereoPanner():null;d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(s,n+a),d.gain.exponentialRampToValueAtTime(1e-4,n+r),f?(f.pan.value=c,u.connect(d),d.connect(f),f.connect(this.master),l&&f.connect(this.convolver)):(u.connect(d),d.connect(this.master),l&&d.connect(this.convolver)),u.start(n),u.stop(n+r+.1)}_bell(e,n,i=.12,s=3.4,r=0){this._tone(e,n,{type:"sine",gain:i,dur:s,attack:.008,wet:!0,pan:r}),this._tone(e*2.001,n,{type:"sine",gain:i*.26,dur:s*.62,attack:.004,wet:!0,pan:r}),this._tone(e*3.012,n,{type:"sine",gain:i*.07,dur:s*.36,attack:.002,wet:!0,pan:r})}_padChord(e,n){let i=this.ctx,s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=540,s.Q.value=.35;let r=i.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+3),r.gain.setValueAtTime(.14,e+Au-3),r.gain.linearRampToValueAtTime(1e-4,e+Au+.2),s.connect(r),r.connect(this.master),r.connect(this.convolver),n.forEach((a,o)=>{for(let l=0;l<2;l++){let c=i.createOscillator();c.type=l===0?"triangle":"sine",c.frequency.value=a,c.detune.value=(l===0?-4:4)+o*1.2;let h=i.createGain();h.gain.value=l===0?.35:.24,c.connect(h),h.connect(s),c.start(e),c.stop(e+Au+.4)}})}_schedule(){if(!this.enabled||!this.ctx)return;let e=this.ctx,n=e.currentTime;for(;this.nextChord<n+1.2;)this._padChord(this.nextChord,o2[this.chordIndex%o2.length]),this.chordIndex++,this.nextChord+=Au-1.4;for(;this.nextBell<n+.8;){let i=this.nextBell;if(Math.random()<.86){let r=Math.floor(Math.random()*l2.length),a=l2[r],o=.045+Math.random()*.05;this._bell(a,i,o,3+Math.random()*1.8,(Math.random()*2-1)*.55),Math.random()<.24&&this._bell(a*1.5,i+.16,o*.55,2.6,(Math.random()*2-1)*.4)}let s=[.55,.7,.85,1,1.2,1.5,1.9,2.4];this.nextBell+=s[Math.floor(Math.random()*s.length)]}}chime(e="pinch"){if(!this.enabled||!this.ctx)return;let n=this.ctx.currentTime+.03;e==="open"?[587.33,739.99,880,1174.66,1479.98].forEach((i,s)=>this._bell(i,n+s*.075,.095-s*.006,3.6,-.25+s*.12)):e==="fist"?[440,369.99,293.66,220].forEach((i,s)=>this._bell(i,n+s*.07,.065,2.2,.2-s*.1)):e==="back"?[440,587.33,739.99,880].forEach((i,s)=>this._bell(i*1.5,n+s*.055,.05,1.8,s%2?.4:-.4)):e==="v"?([880,1108.73,1318.51,1760].forEach((i,s)=>this._bell(i,n+s*.06,.08,3.8,-.2+s*.13)),this._tone(293.66,n,{type:"sine",gain:.06,dur:2.8,attack:.2,wet:!0})):e==="pinch"?(this._bell(1174.66,n,.11,3.4,.15),this._bell(1760,n+.08,.055,2.6,-.15)):e==="swipe"?(this._bell(987.77,n,.085,1.7,-.3),this._bell(1318.51,n+.075,.075,1.8,.3)):e==="memory"?[739.99,1108.73,1479.98].forEach((i,s)=>this._bell(i,n+s*.08,.075,3.8,0)):e==="star"?[1174.66,1479.98,1760,2349.32].forEach((i,s)=>this._bell(i,n+s*.045,.045,2.3,-.25+s*.16)):e==="night"&&(this._bell(587.33,n,.05,4.6,0),this._bell(739.99,n+.25,.045,4.4,.3),this._bell(880,n+.52,.04,4,-.3))}};var Tt=Math.PI*2,A=(t,e)=>t+Math.random()*(e-t),Dt=t=>t[Math.random()*t.length|0],rm=(t,e,n)=>Math.max(e,Math.min(n,t)),Pr=["#ff8bcf","#ffb7df","#ffe0ef","#ff6fae","#e2a1ff","#ffd2c2"],ls=["#76ffe6","#6edcff","#b4a7ff","#e6ffff","#8fffe9","#ffdca3"],ws=["#ffe3a1","#ffd079","#fff0c7","#ffbd68","#ffeaba"],c2=new Map;function JT(t){let e=c2.get(t);if(!e){let n=t.replace("#","");e=[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)],c2.set(t,e)}return e}function _a(t,e){let n=JT(t);return`rgba(${n[0]},${n[1]},${n[2]},${e.toFixed(3)})`}function h2(t){if(!t)return null;let e=t.getContext("2d");if(!e)return null;let n=1,i=1,s=1,r=1,a=0,o=0,l="aurora",c="compact",h=0,u=0,d=620,f=[],m=[],_=[],g=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function p(){s=Math.min(window.devicePixelRatio||1,2),n=window.innerWidth,i=window.innerHeight,r=Math.min(n,i),a=n*.5,o=i*.44,t.width=Math.round(n*s),t.height=Math.round(i*s),e.setTransform(s,0,0,s,0,0)}p(),window.addEventListener("resize",p);let M=()=>rm(r/780,.56,1.22),v=P=>{f.length<d&&f.push(P)},E=P=>m.push({age:0,ellipse:.76,width:2.4,alpha:.8,...P}),L=P=>P*M();function C(P){v({kind:"petal",age:0,mode:"free",g:68,drag:1.25,rot:A(0,Tt),vr:A(-3.4,3.4),glow:11,alpha:.9,...P})}function R(P){v({kind:"spark",age:0,mode:"free",g:16,drag:1.1,glow:12,alpha:.95,...P})}function W(P){v({kind:"flake",age:0,mode:"free",g:28,drag:.6,rot:A(0,Tt),vr:A(-1.4,1.4),glow:12,alpha:.9,...P})}function b(P){v({kind:"streak",age:0,mode:"free",g:22,drag:.9,trail:3.2,glow:14,alpha:.92,...P})}function w(P){v({kind:"heart",age:0,mode:"free",g:-8,drag:.9,rot:A(-.4,.4),vr:A(-.6,.6),glow:18,alpha:.92,...P})}function j(P){v({kind:"bokeh",age:0,mode:"sway",g:-3,drag:.1,sway:A(8,24),freq:A(1,2.2),phase:A(0,Tt),glow:0,alpha:.86,...P})}function J(P){v({kind:"star",age:0,mode:"free",g:24,drag:1,rot:A(0,Tt),vr:A(-4,4),glow:16,alpha:.95,...P})}function fe(){let P=M();if(l==="rose"){let ae=A(5,12)*P;C({x:A(-30,n+30),y:A(-40,-12),vx:A(-18,18),vy:A(26,54),g:8,drag:.05,vr:A(-1.6,1.6),sway:A(12,34),freq:A(.7,1.5),phase:A(0,Tt),size:ae,life:15,col:Dt(Pr),alpha:A(.45,.82),glow:8}),Math.random()<.25&&w({x:A(n*.14,n*.86),y:A(i*.12,i*.8),vx:A(-6,6),vy:A(-15,-4),g:0,drag:.3,size:A(3,6.5)*P,life:A(2,4),col:"#ffacd9",alpha:.45,glow:8})}else if(l==="pine"){let ae=A(2.3,5.2)*P;Math.random()<.7?W({x:A(-24,n+24),y:A(-32,-10),vx:A(-15,15),vy:A(20,46),g:5,drag:.02,vr:A(-1,1),sway:A(12,28),freq:A(.7,1.4),phase:A(0,Tt),size:ae,life:16,col:Dt(ws),alpha:A(.5,.9)}):R({x:A(n*.1,n*.9),y:A(i*.18,i*.72),vx:A(-8,8),vy:A(-22,-8),g:-2,drag:.05,size:A(1.2,2.4)*P,life:A(2.4,4.6),col:Dt(ws),alpha:.72})}else R({x:A(n*.05,n*.95),y:A(i*.12,i*.78),vx:A(-10,10),vy:A(-10,10),g:0,drag:.2,size:A(1,2.3)*P,life:A(1.2,2.8),col:Dt(ls),alpha:A(.35,.85),glow:9}),Math.random()<.14&&b({x:A(n*.15,n*.85),y:A(i*.12,i*.42),vx:A(90,190)*(Math.random()<.5?-1:1),vy:A(45,110),g:8,drag:.5,trail:4.8,size:A(1.2,2.2)*P,life:A(.7,1.3),col:Dt(ls),alpha:.55})}function U(P,ae){let F=M();if(P==="OPEN_PALM"){for(let z=0;z<82;z++){let y=A(0,Tt),oe=A(70,340)*F;C({x:a+A(-10,10),y:o+A(-8,8),vx:Math.cos(y)*oe,vy:Math.sin(y)*oe-46*F,size:A(6.5,15)*F,life:A(1.25,2.3),col:Dt(Pr),alpha:.92})}for(let z=0;z<22;z++){let y=A(0,Tt),oe=A(55,240)*F;w({x:a,y:o,vx:Math.cos(y)*oe,vy:Math.sin(y)*oe-30,size:A(4,9.5)*F,life:A(1.2,2.1),col:Dt(["#ff99d1","#ffc4e4","#ffe5c2"])})}E({x:a,y:o,r0:r*.045,r1:r*.43,life:1.25,col:"#ff8ed2",width:3.2*F,alpha:.82}),E({x:a,y:o,r0:r*.07,r1:r*.3,life:.95,col:"#ffe0aa",width:1.6*F,alpha:.62})}else if(P==="FIST"){for(let z=0;z<74;z++){let y=r*A(.27,.54),oe=A(0,Tt),Q=z%2?1:-1;C({mode:"whirl",cx:a,cy:o,r:y,a:oe,va:A(2.7,5.2)*Q,vr:-y/A(.8,1.12),ellipse:.76,size:A(5,13)*F,life:A(.84,1.12),col:Dt(Pr),shrink:!0,alpha:.94})}for(let z=0;z<16;z++){let y=r*A(.22,.42),oe=A(0,Tt);w({mode:"whirl",cx:a,cy:o,r:y,a:oe,va:A(1.8,3.3),vr:-y/1,ellipse:.76,size:A(4,8)*F,life:1,col:"#ffc0e1",shrink:!0})}E({x:a,y:o,r0:r*.46,r1:r*.035,life:1.02,col:"#ff8ed2",width:2.6*F,alpha:.8})}else if(P==="BACK"){for(let z=0;z<90;z++){let y=r*A(.17,.47),oe=A(0,Tt);C({mode:"whirl",cx:a,cy:o,r:y,a:oe,va:A(2.5,4.8),vr:A(.02,.085)*r,ellipse:.7,vx:0,vy:0,life:A(1.9,2.7),size:A(5,13)*F,col:Dt(Pr),alpha:.93})}for(let z=0;z<26;z++){let y=r*A(.14,.4),oe=A(0,Tt);R({mode:"whirl",cx:a,cy:o,r:y,a:oe,va:A(3.2,5.6),vr:A(.02,.1)*r,ellipse:.7,size:A(1.5,3.4)*F,life:A(1.6,2.5),col:Dt(["#ffd6ec","#ffe5b8","#ffb3db"]),alpha:.9})}E({x:a,y:o,r0:r*.2,r1:r*.5,life:1.9,col:"#ff9bd8",width:1.8*F,alpha:.36})}else if(P==="V"){let z=r*.018,y=o-r*.018;w({x:a,y,vx:0,vy:-16,g:-3,drag:.2,size:r*.082,life:1.9,col:"#ff7fbe",alpha:.72,glow:36});for(let oe=0;oe<118;oe++){let Q=A(0,Tt),ge=16*Math.pow(Math.sin(Q),3),xe=13*Math.cos(Q)-5*Math.cos(2*Q)-2*Math.cos(3*Q)-Math.cos(4*Q);C({x:a+ge*z+A(-4,4),y:y-xe*z*1.02+A(-4,4),vx:A(-18,18),vy:A(-58,-18),g:-8,drag:.9,size:A(4.6,9.5)*F,life:A(1.5,2.6),col:Dt(Pr),alpha:.92})}for(let oe=0;oe<18;oe++){let Q=A(0,Tt),ge=16*Math.pow(Math.sin(Q),3),xe=13*Math.cos(Q)-5*Math.cos(2*Q)-2*Math.cos(3*Q)-Math.cos(4*Q);w({x:a+ge*z,y:y-xe*z*1.02,vx:A(-50,50),vy:A(-90,-20),size:A(4,9)*F,life:A(1.2,2.1),col:"#ffd4e8"})}E({x:a,y,r0:r*.05,r1:r*.39,life:1.2,col:"#ff98d3",width:2.2*F,alpha:.55})}else if(P==="PINCH"){for(let z=0;z<58;z++){let y=A(0,Tt),oe=r*A(.19,.32),Q=r*A(.15,.25),ge=a+Math.cos(y)*oe,xe=o+Math.sin(y)*Q;C({x:ge,y:xe,vx:Math.cos(y)*A(35,160)*F,vy:Math.sin(y)*A(35,150)*F-24,size:A(4.6,10.5)*F,life:A(1.05,1.9),col:Dt(Pr),alpha:.9})}for(let z=0;z<12;z++){let y=A(0,Tt);w({x:a+Math.cos(y)*r*.2,y:o+Math.sin(y)*r*.15,vx:Math.cos(y)*75*F,vy:Math.sin(y)*70*F-26,size:A(4,8)*F,life:A(1,1.7),col:"#ffc1e2"})}E({x:a,y:o,r0:r*.11,r1:r*.36,life:1.05,col:"#ffb6de",width:2.2*F,alpha:.6,ellipse:.69})}else if(P==="SWIPE"){let z=ae.dir<0?-1:1;for(let y=0;y<68;y++){let oe=z>0?A(-n*.26,n*.05):A(n*.95,n*1.26),Q=A(i*.07,i*.9);C({x:oe,y:Q,vx:z*A(n*.34,n*.82),vy:A(-34,25),g:38,drag:.5,size:A(5,13)*F,life:A(1.05,2.1),col:Dt(Pr),alpha:.93})}for(let y=0;y<24;y++){let oe=z>0?A(-n*.22,0):A(n,n*1.22),Q=A(i*.15,i*.8);b({x:oe,y:Q,vx:z*A(n*.5,n*.95),vy:A(-28,20),g:10,drag:.4,trail:2.6,size:A(1.5,3.1)*F,life:A(.75,1.3),col:Dt(["#ffc8e5","#ffe9c9","#ff9bd4"]),alpha:.66})}}else if(P==="THEME"){for(let z=0;z<36;z++){let y=A(0,Tt),oe=A(35,160)*F;C({x:a,y:o,vx:Math.cos(y)*oe,vy:Math.sin(y)*oe-20,size:A(5,10)*F,life:A(1,1.8),col:Dt(Pr)})}E({x:a,y:o,r0:r*.05,r1:r*.31,life:1,col:"#ff9bd6",width:2.2*F,alpha:.65})}}function H(P,ae,F,z,y){for(let oe=0;oe<z;oe++){let Q=A(0,Tt),ge=A(60,310)*y*Math.min(1.25,n/600);b({x:P,y:ae,vx:Math.cos(Q)*ge,vy:Math.sin(Q)*ge-18,g:70,drag:1.18,trail:3.4,size:A(1,2.6)*y,life:A(.85,1.65),col:Dt(F),alpha:.95}),oe%4===0&&R({x:P,y:ae,vx:Math.cos(Q)*ge*.55,vy:Math.sin(Q)*ge*.55,g:30,drag:1,size:A(1.1,2.1)*y,life:A(.7,1.3),col:Dt(F)})}E({x:P,y:ae,r0:r*.015,r1:r*.17,life:1,col:F[0],width:1.4*y,alpha:.52,ellipse:.88})}function ee(P,ae){let F=M(),z=Math.min(1.3,Math.max(.8,n/700));if(P==="OPEN_PALM"){E({x:a,y:o,r0:r*.045,r1:r*.48,life:1.15,col:"#7dffe6",width:3.6*F,alpha:.86}),E({x:a,y:o,r0:r*.035,r1:r*.62,life:1.32,col:"#8dc8ff",width:2.4*F,alpha:.7,ellipse:.7}),E({x:a,y:o,r0:r*.08,r1:r*.76,life:1.55,col:"#c5a6ff",width:1.4*F,alpha:.5,ellipse:.64});for(let y=0;y<90;y++){let oe=A(0,Tt),Q=A(70,370)*F*z;b({x:a,y:o,vx:Math.cos(oe)*Q,vy:Math.sin(oe)*Q,g:14,drag:1.2,trail:3.4,size:A(1,2.8)*F,life:A(.8,1.55),col:Dt(ls),alpha:.92})}for(let y=0;y<26;y++)R({x:a,y:o,vx:A(-60,60)*F,vy:A(-60,60)*F,g:0,drag:1.3,size:A(1,2.4)*F,life:A(.7,1.3),col:Dt(ls)})}else if(P==="FIST"){for(let y=0;y<78;y++){let oe=r*A(.31,.6),Q=A(0,Tt),ge=y%2?1:-1,xe={mode:"whirl",cx:a,cy:o,r:oe,a:Q,va:A(3,6.2)*ge,vr:-oe/A(.78,1.1),ellipse:.77,life:A(.8,1.1),col:Dt(ls),alpha:.9};y%3===0?R({...xe,size:A(1.4,2.8)*F}):b({...xe,prevX:a+Math.cos(Q)*oe,prevY:o+Math.sin(Q)*oe*.77,size:A(1.3,2.8)*F,trail:1.5,glow:12})}E({x:a,y:o,r0:r*.52,r1:r*.03,life:1.04,col:"#9af6ff",width:2.6*F,alpha:.8,ellipse:.78})}else if(P==="BACK"){for(let y=0;y<96;y++){let oe=r*A(.19,.5),Q=A(0,Tt),ge=A(2.8,4.9),xe={mode:"whirl",cx:a,cy:o,r:oe,a:Q,va:ge,vr:A(.02,.08)*r,ellipse:.74,life:A(1.8,2.7),col:Dt(ls),alpha:.93,prevX:a+Math.cos(Q)*oe,prevY:o+Math.sin(Q)*oe*.74};y%5===0?R({...xe,va:ge*1.4,size:A(1.4,3)*F,glow:14}):b({...xe,size:A(1.2,3)*F,trail:2.1,glow:14})}E({x:a,y:o,r0:r*.22,r1:r*.51,life:2.2,col:"#8deaff",width:1.5*F,alpha:.38,ellipse:.73})}else if(P==="V"){H(a-r*.22,o-r*.06,["#7dffe5","#8ce9ff","#c9fff8","#ffffff"],44,F),H(a+r*.22,o-r*.1,["#b7a5ff","#e2d5ff","#8fb8ff","#ffd8a8"],44,F),H(a,o-r*.25,["#e9ffff","#98e9ff","#ffe1a8"],34,F);for(let y=0;y<28;y++)b({x:a+A(-.24,.24)*r,y:o+r*.22,vx:A(-18,18),vy:A(-145,-65)*F,g:18,drag:.4,trail:3.8,size:A(1.1,2.4)*F,life:A(.9,1.7),col:Dt(ls),alpha:.68})}else if(P==="PINCH"){E({x:a,y:o,r0:r*.07,r1:r*.36,life:1.05,col:"#7dffe6",width:2.8*F,alpha:.8,ellipse:.64}),E({x:a,y:o,r0:r*.05,r1:r*.47,life:1.25,col:"#b4a7ff",width:1.8*F,alpha:.6,ellipse:.6});for(let y=0;y<44;y++){let oe=y%3!==0,Q=oe?(Math.random()<.5?0:Math.PI)+A(-.14,.14):A(0,Tt),ge=A(90,370)*F*z;b({x:a,y:o,vx:Math.cos(Q)*ge,vy:Math.sin(Q)*ge,g:5,drag:1.5,trail:3.8,size:A(1.1,2.6)*F,life:A(.7,1.3),col:Dt(ls),alpha:.9})}for(let y=0;y<22;y++)R({x:a+A(-r*.17,r*.17),y:o+A(-r*.13,r*.13),vx:A(-50,50),vy:A(-50,50),g:0,drag:1.1,size:A(1,2.3)*F,life:A(.7,1.3),col:Dt(ls)})}else if(P==="SWIPE"){let y=ae.dir<0?-1:1;_.push({kind:"aurora",age:0,life:.78,dir:y,phase:A(0,Tt)}),_.push({kind:"aurora",age:-.08,life:.72,dir:y,phase:A(0,Tt),alt:!0});for(let oe=0;oe<38;oe++){let Q=y>0?A(-n*.13,n*.08):A(n*.92,n*1.13),ge=A(i*.2,i*.68);b({x:Q,y:ge,vx:y*A(n*.38,n*.78),vy:A(-34,34),g:4,drag:.4,trail:3.2,size:A(1.1,2.7)*F,life:A(.7,1.35),col:Dt(ls),alpha:.86})}}else if(P==="THEME"){E({x:a,y:o,r0:r*.05,r1:r*.38,life:1.15,col:"#7dffe6",width:2.4*F,alpha:.72});for(let y=0;y<24;y++){let oe=A(0,Tt),Q=A(40,170)*F;R({x:a,y:o,vx:Math.cos(oe)*Q,vy:Math.sin(oe)*Q,g:0,drag:1.2,size:A(1,2.4)*F,life:A(.6,1.2),col:Dt(ls)})}}}function re(P,ae){let F=M();if(P==="OPEN_PALM"){for(let z=0;z<62;z++){let y=A(0,Tt),oe=A(45,260)*F;R({x:a,y:o+r*.05,vx:Math.cos(y)*oe,vy:Math.sin(y)*oe-24,g:14,drag:1.25,size:A(1.5,3.6)*F,life:A(1.15,2.2),col:Dt(ws),alpha:.93})}for(let z=0;z<30;z++){let y=A(0,Tt),oe=A(35,185)*F;W({x:a,y:o+r*.04,vx:Math.cos(y)*oe,vy:Math.sin(y)*oe-22,g:24,drag:1,size:A(3.5,8.5)*F,life:A(1.25,2.1),col:Dt(ws),alpha:.9})}for(let z=0;z<9;z++)j({x:a+A(-.1,.1)*r,y:o+A(0,.15)*r,vx:A(-12,12),vy:A(-55,-24)*F,size:A(7,16)*F,life:A(1.4,2.4),col:"#ffd58a",alpha:.48,sway:A(7,18),freq:A(.8,1.4),phase:A(0,Tt)});E({x:a,y:o,r0:r*.05,r1:r*.4,life:1.2,col:"#ffd27c",width:2.6*F,alpha:.68})}else if(P==="FIST"){for(let z=0;z<70;z++){let y=z%3!==0,oe={mode:"sway",x:a+A(-.32,.32)*r,y:o-A(.03,.47)*r,vx:A(-12,12),vy:A(34,116)*F,g:58,sway:A(10,28),freq:A(1.4,2.8),phase:A(0,Tt),life:A(1.35,2.65),col:Dt(ws),alpha:.86};y?W({...oe,size:A(3,7.2)*F}):R({...oe,size:A(1.2,2.8)*F})}E({x:a,y:o,r0:r*.38,r1:r*.04,life:1.35,col:"#ffd27c",width:1.8*F,alpha:.5})}else if(P==="BACK"){for(let z=0;z<92;z++){let y=r*A(.18,.47),oe=A(0,Tt),Q={mode:"whirl",cx:a,cy:o,r:y,a:oe,va:A(2.4,4.5),vr:A(.02,.085)*r,ellipse:.66,life:A(1.9,2.7),col:Dt(ws),alpha:.92};z%3===0?W({...Q,size:A(3,7.5)*F}):z%3===1?J({...Q,size:A(4,8.5)*F}):R({...Q,size:A(1.4,3)*F})}E({x:a,y:o,r0:r*.22,r1:r*.5,life:2.1,col:"#ffdb8d",width:1.7*F,alpha:.4,ellipse:.67})}else if(P==="V"){for(let z=0;z<34;z++)j({x:a+A(-.26,.26)*r,y:o+A(.02,.29)*r,vx:A(-12,12),vy:-A(24,66)*F,g:-4,size:A(10,32)*F,life:A(2.6,3.9),col:Dt(["#ffd58a","#ffe2a1","#ffbf70","#fff0c7"]),alpha:A(.54,.84),sway:A(10,28),freq:A(.7,1.5),phase:A(0,Tt)});for(let z=0;z<42;z++)J({x:a+A(-.27,.27)*r,y:o+A(-.02,.28)*r,vx:A(-16,16),vy:-A(24,78)*F,g:-4,drag:.2,size:A(2.4,5.8)*F,life:A(1.8,3.1),col:Dt(ws),alpha:.88});E({x:a,y:o+r*.06,r0:r*.05,r1:r*.37,life:1.5,col:"#ffd27c",width:1.5*F,alpha:.45,ellipse:.64})}else if(P==="PINCH"){for(let z=0;z<70;z++){let y=A(0,Tt),oe=r*A(.05,.3),Q=r*A(.04,.24),ge=a+Math.cos(y)*oe,xe=o+Math.sin(y)*Q,dt={x:ge,y:xe,vx:Math.cos(y)*A(45,220)*F,vy:Math.sin(y)*A(45,220)*F-22,g:28,drag:1.1,size:A(3.2,7.2)*F,life:A(.95,1.8),col:Dt(ws),alpha:.92};z%2===0?J({...dt,size:A(4.2,8.4)*F}):R({...dt,size:A(1.4,2.9)*F})}for(let z=0;z<10;z++)W({x:a+A(-.25,.25)*r,y:o+A(-.18,.18)*r,vx:A(-55,55)*F,vy:A(-70,20)*F,g:35,size:A(3,6)*F,life:A(1.2,2),col:"#ffe9b0"});E({x:a,y:o,r0:r*.11,r1:r*.34,life:1.05,col:"#ffd88c",width:2*F,alpha:.54,ellipse:.66})}else if(P==="SWIPE"){let z=ae.dir<0?-1:1;_.push({kind:"pine",age:0,life:.95,dir:z,phase:A(0,Tt)});for(let y=0;y<66;y++){let oe=z>0?A(-n*.22,n*.04):A(n*.96,n*1.22),Q=A(i*.08,i*.86),ge={x:oe,y:Q,vx:z*A(n*.32,n*.76),vy:A(-38,18),g:18,drag:.48,size:A(2.2,5.2)*F,life:A(1.05,2),col:Dt(ws),alpha:.9};y%3===0?J({...ge,size:A(4,8)*F}):y%3===1?W({...ge,size:A(3,6.5)*F}):R({...ge,size:A(1.2,2.7)*F})}}else if(P==="THEME"){E({x:a,y:o,r0:r*.05,r1:r*.36,life:1.15,col:"#ffd27c",width:2.2*F,alpha:.65});for(let z=0;z<32;z++){let y=A(0,Tt),oe=A(35,160)*F;R({x:a,y:o,vx:Math.cos(y)*oe,vy:Math.sin(y)*oe,g:-4,drag:1.1,size:A(1.2,2.8)*F,life:A(1,1.9),col:Dt(ws)})}}}function se(P,ae={}){g||(l==="rose"?U(P,ae):l==="pine"?re(P,ae):ee(P,ae))}function ie(P,ae,F){F&&(c=F),P=Math.min(Math.max(P,1e-4),.05),u+=P,g||(h-=P,h<=0&&c!=="intro"&&f.length<d-30&&(fe(),c==="memory"?h=l==="aurora"?A(.25,.45):A(.16,.3):h=l==="rose"?A(.085,.14):l==="pine"?A(.09,.17):A(.11,.23)));for(let z=f.length-1;z>=0;z--){let y=f[z];y.prevX=y.x,y.prevY=y.y,y.age+=P;let oe=Math.exp(-(y.drag||0)*P);y.mode==="whirl"?(y.r+=y.vr*P,y.a+=y.va*P,y.x=y.cx+Math.cos(y.a)*y.r,y.y=y.cy+Math.sin(y.a)*y.r*y.ellipse):(y.vy+=(y.g||0)*P,y.vx*=oe,y.vy*=oe,y.mode==="sway"?y.x+=(y.vx+Math.cos(y.age*y.freq+y.phase)*y.sway)*P:y.x+=y.vx*P,y.y+=y.vy*P),y.vr&&(y.rot=(y.rot||0)+y.vr*P),(y.age>=y.life||y.y>i+70||y.y<-110||y.x<-n*.35||y.x>n*1.35||y.mode==="whirl"&&y.r<=.3&&y.vr<0)&&f.splice(z,1)}for(let z=m.length-1;z>=0;z--){let y=m[z];y.age+=P,y.age>=y.life&&m.splice(z,1)}for(let z=_.length-1;z>=0;z--){let y=_[z];y.age+=P,y.age>=y.life&&_.splice(z,1)}}function de(P,ae,F,z,y,oe,Q){e.save(),e.translate(P,ae),e.rotate(z||0),e.scale(F/10,F/10),e.fillStyle=y,e.globalAlpha=oe,e.shadowColor=y,e.shadowBlur=Q||12,e.beginPath(),e.moveTo(0,4.5),e.bezierCurveTo(-10,-3,-6.5,-9.5,0,-4.5),e.bezierCurveTo(6.5,-9.5,10,-3,0,4.5),e.closePath(),e.fill(),e.restore()}function _e(P,ae,F){e.save(),e.translate(P.x,P.y),e.rotate(P.rot||0),e.scale(1,.72+.22*Math.sin((P.rot||0)*1.4)),e.fillStyle=P.col,e.globalAlpha=F,e.shadowColor=P.col,e.shadowBlur=P.glow||10,e.beginPath(),e.moveTo(0,-ae),e.bezierCurveTo(ae*.95,-ae*.55,ae*.78,ae*.55,0,ae),e.bezierCurveTo(-ae*.78,ae*.55,-ae*.95,-ae*.55,0,-ae),e.fill(),e.globalAlpha=F*.55,e.fillStyle="#ffffff",e.beginPath(),e.ellipse(-ae*.14,-ae*.08,ae*.2,ae*.55,.24,0,Tt),e.fill(),e.restore()}function Ce(P,ae,F,z,y,oe,Q){e.save(),e.translate(P,ae),e.rotate(z||0),e.globalAlpha=oe,e.strokeStyle=y,e.fillStyle=y,e.lineWidth=Math.max(.8,F*.22),e.lineCap="round",e.shadowColor=y,e.shadowBlur=Q||12;for(let ge=0;ge<3;ge++)e.rotate(Math.PI/3),e.beginPath(),e.moveTo(0,-F),e.lineTo(0,F),e.stroke(),e.beginPath(),e.moveTo(0,-F*.58),e.lineTo(-F*.3,-F*.86),e.moveTo(0,-F*.58),e.lineTo(F*.3,-F*.86),e.stroke();e.beginPath(),e.arc(0,0,F*.19,0,Tt),e.fill(),e.restore()}function Y(P,ae,F,z,y,oe,Q){e.save(),e.translate(P,ae),e.rotate(z||0),e.globalAlpha=oe,e.fillStyle=y,e.shadowColor=y,e.shadowBlur=Q||14,e.beginPath();for(let ge=0;ge<8;ge++){let xe=ge%2?F*.27:F,dt=ge*Math.PI/4;e.lineTo(Math.cos(dt)*xe,Math.sin(dt)*xe)}e.closePath(),e.fill(),e.restore()}function ue(){if(e.clearRect(0,0,n,i),!g){e.globalCompositeOperation="lighter";for(let P of m){let ae=rm(P.age/P.life,0,1),F=1-Math.pow(1-ae,2.1),z=P.r0+(P.r1-P.r0)*F,y=Math.sin(Math.min(1,ae*2.8)*Math.PI/2)*Math.pow(1-ae,1.25)*P.alpha;y<=.002||z<=0||(e.save(),e.strokeStyle=_a(P.col,Math.max(0,y)),e.lineWidth=P.width*(.7+.5*(1-ae)),e.shadowColor=P.col,e.shadowBlur=14,e.beginPath(),e.ellipse(P.x,P.y,z,z*P.ellipse,0,0,Tt),e.stroke(),e.restore())}for(let P of _){let ae=rm(P.age/P.life,0,1),F=Math.sin(Math.PI*ae),z=P.dir,y=z>0?-n*.12+ae*n*1.28:n*1.12-ae*n*1.28,oe=y-z*n*.48;if(!(F<=.01)){if(e.save(),e.globalAlpha=F,P.kind==="aurora"){let Q=P.alt?["#b4a7ff","#e7d4ff"]:["#6dffe5","#78dcff","#c4b5ff"];for(let ge=0;ge<Q.length;ge++){let xe=i*(.42+(P.alt?.07:0)+ge*(P.alt?-.018:.017));e.strokeStyle=Q[ge],e.lineCap="round",e.lineWidth=(P.alt?2.2:3.2)*(1-ge*.22)*M(),e.shadowColor=Q[ge],e.shadowBlur=P.alt?14:26,e.globalAlpha=F*(P.alt?.55:.74)*(1-ge*.21),e.beginPath();for(let dt=0;dt<=28;dt++){let it=oe+(y-oe)*dt/28,T=xe+Math.sin(it/n*8.4+P.phase+ge*1.5+ae*5)*(P.alt?16:24)*Math.sin(dt/28*Math.PI);dt===0?e.moveTo(it,T):e.lineTo(it,T)}e.stroke()}}else if(P.kind==="pine")for(let Q=0;Q<3;Q++){let ge=i*(.44+(Q-1)*.055);e.strokeStyle=["#ffe3a1","#ffc970","#fff1cd"][Q],e.lineCap="round",e.lineWidth=(Q===1?5:2.4)*M(),e.shadowColor="#ffd481",e.shadowBlur=Q===1?22:12,e.globalAlpha=F*(Q===1?.26:.48),e.beginPath();for(let xe=0;xe<=30;xe++){let dt=oe+(y-oe)*xe/30,it=ge+Math.sin(dt/n*10+P.phase+Q*2.1+ae*4)*22*Math.sin(xe/30*Math.PI);xe===0?e.moveTo(dt,it):e.lineTo(dt,it)}e.stroke()}e.restore()}}for(let P of f){let ae=P.life-P.age,F=(P.alpha==null?1:P.alpha)*Math.min(1,P.age/.08)*Math.min(1,ae/.35);if(F<=.002)continue;let z=P.size||4;if(P.shrink&&(z*=Math.max(.08,1-P.age/P.life*.86)),P.kind==="petal")e.globalCompositeOperation="source-over",_e(P,z*(P.shrink?1:.88+.1*Math.sin(u*2+(P.rot||0))),F);else if(P.kind==="heart")e.globalCompositeOperation="source-over",de(P.x,P.y,z,P.rot||0,P.col,F,P.glow);else if(P.kind==="spark")e.globalCompositeOperation="lighter",e.save(),e.fillStyle=P.col,e.globalAlpha=F,e.shadowColor=P.col,e.shadowBlur=P.glow||12,e.beginPath(),e.arc(P.x,P.y,z,0,Tt),e.fill(),e.restore();else if(P.kind==="flake")e.globalCompositeOperation="lighter",Ce(P.x,P.y,z,P.rot||0,P.col,F,P.glow);else if(P.kind==="star")e.globalCompositeOperation="lighter",Y(P.x,P.y,z,P.rot||0,P.col,F,P.glow);else if(P.kind==="streak"){e.globalCompositeOperation="lighter";let y=P.x-(P.prevX==null?P.x-(P.vx||0)*.016:P.prevX),oe=P.y-(P.prevY==null?P.y-(P.vy||0)*.016:P.prevY),Q=P.x-y*(P.trail||3),ge=P.y-oe*(P.trail||3),xe=e.createLinearGradient(Q,ge,P.x,P.y);xe.addColorStop(0,_a(P.col,0)),xe.addColorStop(1,_a(P.col,Math.min(1,F))),e.save(),e.globalAlpha=F,e.strokeStyle=xe,e.lineWidth=z,e.lineCap="round",e.shadowColor=P.col,e.shadowBlur=P.glow||14,e.beginPath(),e.moveTo(Q,ge),e.lineTo(P.x,P.y),e.stroke(),e.restore()}else if(P.kind==="bokeh"){e.globalCompositeOperation="lighter";let y=.78+.22*Math.sin(u*7+(P.phase||0)),oe=e.createRadialGradient(P.x,P.y,0,P.x,P.y,z);oe.addColorStop(0,_a(P.col,Math.min(1,F*.95))),oe.addColorStop(.26,_a(P.col,F*.62)),oe.addColorStop(.62,_a(P.col,F*.24)),oe.addColorStop(1,_a(P.col,0)),e.save(),e.globalAlpha=y,e.fillStyle=oe,e.beginPath(),e.arc(P.x,P.y,z,0,Tt),e.fill(),e.restore()}}e.globalAlpha=1,e.shadowBlur=0,e.globalCompositeOperation="source-over"}}function Pe(P){l=P==="rose"||P==="pine"?P:"aurora"}function He(){f.length=0,m.length=0,_.length=0,p()}window.addEventListener("resize",He);function qe(){f.length=0,m.length=0,_.length=0}return{setTheme:Pe,gesture:se,update:ie,render:ue,clear:qe,get theme(){return l},get counts(){return{particles:f.length,rings:m.length,sweeps:_.length}}}}var yt=t=>document.getElementById(t),Wl=(t,e,n)=>Math.max(e,Math.min(n,t)),QT=8.8,eA="noel-xingyuan-christmas-wlx",Ir="photos",Cu=[{en:`Dear wlx, may your Christmas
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
\u79BB\u6240\u671F\u76FC\u7684\u66F4\u8FD1\u4E00\u6B65\u3002`,subZh:"\u6765\u81EA NOEL \xB7 \u661F\u613F\u5723\u8BDE \u7684\u6E29\u6696\u795D\u613F\u3002"}],tA=[{title:"Warm Wishes",cls:"dark",style:{left:"4.2%",top:"17%","--r":"-8deg","--d":"0.05s"}},{title:"Cozy Moments",cls:"light",style:{right:"3.6%",top:"14%","--r":"6deg","--d":"0.18s"}},{title:"Peace & Love",cls:"dark",style:{left:"1.4%",top:"39%","--r":"-6deg","--d":"0.32s"}},{title:"Holiday Cheer",cls:"dark",style:{right:"2%",top:"37.5%","--r":"7deg","--d":"0.46s"}},{title:"Home for Christmas",cls:"dark",style:{right:"7.5%",top:"60%","--r":"-8deg","--d":"0.6s"}},{title:"Winter Stars",cls:"dark",style:{left:"16%",bottom:"11%","--r":"-7deg","--d":"0.74s"}},{title:"Season of Peace",cls:"light",style:{right:"18.5%",bottom:"8%","--r":"8deg","--d":"0.88s"}},{title:"For wlx",cls:"light",style:{left:"6.2%",bottom:"29.5%","--r":"-4deg","--d":"1.02s"}}],B={mode:"intro",introT:0,introStart:0,startedAt:performance.now(),turbo:!1,selected:-1,memoryIndex:0,memoryZoom:1,wishIndex:0,lang:"en",theme:"aurora",camState:"off",modalOpen:!1,welcomed:!1,wishTimer:0,toastTimer:0};function nA(){let t=yt("forest"),e="http://www.w3.org/2000/svg",n=(()=>{let a=20261225;return()=>(a=a*1664525+1013904223>>>0,a/4294967296)})();t.innerHTML="";let i=document.createElementNS(e,"defs");i.innerHTML=`
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`,t.appendChild(i);function s(a,o,l,c,h,u,d){let f="";for(let _=0;_<h;_++){let g=(_+.3+n()*.5)/h*1980-30,p=o+n()*(l-o),M=p*c*(.8+n()*.4),v=a+n()*12;f+=`M${(g-M*.11).toFixed(1)},${v.toFixed(1)} `,f+=`L${(g-M*.3).toFixed(1)},${(v-p*.26).toFixed(1)} L${(g-M*.17).toFixed(1)},${(v-p*.28).toFixed(1)} `,f+=`L${(g-M*.44).toFixed(1)},${(v-p*.54).toFixed(1)} L${(g-M*.25).toFixed(1)},${(v-p*.56).toFixed(1)} `,f+=`L${(g-M*.58).toFixed(1)},${(v-p*.84).toFixed(1)} L${(g-M*.22).toFixed(1)},${(v-p*.79).toFixed(1)} `,f+=`L${g.toFixed(1)},${(v-p).toFixed(1)} `,f+=`L${(g+M*.22).toFixed(1)},${(v-p*.79).toFixed(1)} L${(g+M*.58).toFixed(1)},${(v-p*.84).toFixed(1)} `,f+=`L${(g+M*.25).toFixed(1)},${(v-p*.56).toFixed(1)} L${(g+M*.44).toFixed(1)},${(v-p*.54).toFixed(1)} `,f+=`L${(g+M*.17).toFixed(1)},${(v-p*.28).toFixed(1)} L${(g+M*.3).toFixed(1)},${(v-p*.26).toFixed(1)} `,f+=`L${(g+M*.11).toFixed(1)},${v.toFixed(1)} Z `}let m=document.createElementNS(e,"path");m.setAttribute("d",f),m.setAttribute("fill",u),m.setAttribute("opacity",String(d)),t.appendChild(m)}s(312,60,135,.52,52,"url(#pineFar)",.78);let r=document.createElementNS(e,"rect");r.setAttribute("x","-10"),r.setAttribute("y","270"),r.setAttribute("width","1940"),r.setAttribute("height","95"),r.setAttribute("fill","url(#forestMist)"),t.appendChild(r),s(365,110,250,.56,26,"url(#pineNear)",.95)}function hm(){return new Promise((t,e)=>{if(!("indexedDB"in window)){e(new Error("no-idb"));return}let n=indexedDB.open(eA,1);n.onupgradeneeded=()=>{let i=n.result;i.objectStoreNames.contains(Ir)||i.createObjectStore(Ir,{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}async function iA(){let t=await hm();return await new Promise((e,n)=>{let i=t.transaction(Ir,"readonly"),s=i.objectStore(Ir).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>n(s.error),i.oncomplete=()=>t.close()})}async function sA(t){let e=await hm();return await new Promise((n,i)=>{let s=e.transaction(Ir,"readwrite");s.objectStore(Ir).put(t),s.oncomplete=()=>{e.close(),n()},s.onerror=()=>{e.close(),i(s.error)}})}async function rA(){let t=await hm();return await new Promise((e,n)=>{let i=t.transaction(Ir,"readwrite");i.objectStore(Ir).clear(),i.oncomplete=()=>{t.close(),e()},i.onerror=()=>{t.close(),n(i.error)}})}var aA=yt("scene"),oA=yt("camVideo"),lA=yt("camOverlay"),Wi=yt("cameraCard"),ei=yt("camEnable"),xa=yt("camStatus"),Xi=yt("handStatus"),DC=yt("camProgress"),cA=yt("camProgressFill"),er=yt("gestureChip"),um=yt("scriptTitle"),dm=yt("scriptTitleSpan"),am=yt("introWhisper"),hA=yt("wishOverlay"),uA=yt("wishCards"),Do=yt("wishText"),dA=yt("wishMain"),fA=yt("wishSub"),pA=yt("modeName"),mA=yt("modeSub"),gA=yt("expVal"),_A=yt("expFill"),vA=yt("memCount"),Hl=yt("dock"),om=yt("toast"),Uo=yt("helpModal"),Pu=yt("fileInput"),No=yt("btnSound"),fm=yt("themeSwitch");nA();for(let t of tA){let e=document.createElement("div");e.className=`wc ${t.cls}`,e.textContent=t.title;for(let[n,i]of Object.entries(t.style))e.style.setProperty(n,i);uA.appendChild(e)}var Le=null;try{Le=Pg(aA)}catch(t){throw console.error("[NOEL] WebGL init failed",t),kn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6CA1\u80FD\u5F00\u542F WebGL\uFF0C\u8BF7\u6362\u7528\u6700\u65B0\u7248 Chrome / Edge \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002",8e3),t}var Ci=h2(yt("fxCanvas"));window.__NOEL__={tree:Le,App:B,classifyLandmarks:sm,themeFX:Ci};function d2(){if(!window.__NOEL__)return;let t=_h(pl()),e=gh(t);window.__NOEL__.device=t,window.__NOEL__.framing=e}d2();window.addEventListener("resize",d2);var Rn=new Ru,jn=null;try{jn=new Tu({video:oA,overlay:lA,onLabel:SA,onGesture:(t,e)=>Lr(t,e),onStatus:m2,onHand:wA,onError:TA,onPreload:EA})}catch(t){console.warn("[NOEL] gesture controller unavailable",t)}jn&&(window.__NOEL__.gesture=jn);function kn(t,e=2600){om.textContent=t,om.classList.add("show"),clearTimeout(B.toastTimer),B.toastTimer=setTimeout(()=>om.classList.remove("show"),e)}var pm=(()=>{let t=new Set;return(e,n,i)=>{t.has(e)||(t.add(e),kn(n,i))}})(),va={name:"",sub:"",pct:-1};function f2(){let t="COMPACT MODE",e="";if(B.mode==="galaxy")if(B.turbo)t="TURBO SPIN",e="";else{t="GALAXY MODE";let i=Le.getExpansion();i<.3?e="Energy Charge":i<.985?e="Magic Explosion":e=""}else B.mode==="memory"?t="MEMORY MODE":B.mode==="greeting"&&(t="GREETING MODE",e=B.lang==="zh"?"\u661F\u613F\u795D\u798F":"Warm Wishes");t!==va.name&&(pA.textContent=t,va.name=t),e!==va.sub&&(mA.textContent=e,va.sub=e);let n=Math.round(Wl(Le.getExpansion(),0,1)*100);n!==va.pct&&(va.pct=n,gA.textContent=`${n}%`,_A.style.width=`${n}%`)}function vi(){if(B.mode==="galaxy")Hl.innerHTML=`
      <button type="button" data-dock="gather" class="primary" title="\u63E1\u62F3\u6536\u62E2\u6210\u6811 (2)"><span class="ico">\u270A</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6 (5)"><span class="ico">\u25A7</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="\u624B\u80CC\u7FFB\u8F6C\uFF0C\u8BA9\u6781\u5149\u65CB\u96EA (3)"><span class="ico">\u{1F91A}</span> Stir the snow</button>`;else if(B.mode==="memory"){let t=Le.getPhotoCount(),e=Wl(B.selected+1,1,Math.max(1,t));Hl.innerHTML=`
      <button type="button" data-dock="prev" class="circle-btn" aria-label="\u4E0A\u4E00\u5F20\u8BB0\u5FC6">\u2039</button>
      <span class="counter"><span class="num">${e} / ${t}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="\u4E0B\u4E00\u5F20\u8BB0\u5FC6">\u203A</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="\u7F29\u5C0F\u7167\u7247" title="\u7F29\u5C0F (\u6EDA\u8F6E)">\u2212</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="\u653E\u5927\u7167\u7247" title="\u653E\u5927 (\u6EDA\u8F6E)">\uFF0B</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="\u5173\u95ED\u8BB0\u5FC6" title="\u5173\u95ED\u8BB0\u5FC6 (Esc)">\xD7</button>`}else if(B.mode==="greeting"){let t=B.lang==="en"?"\u4E2D\u6587":"EN";Hl.innerHTML=`
      <span class="hint"><b>V</b> / \u6325\u624B \xB7 \u6362\u4E00\u53E5\u795D\u798F</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="\u4E0A\u4E00\u53E5\u795D\u798F">\u2039</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="\u4E0B\u4E00\u53E5\u795D\u798F">\u203A</button>
      <button type="button" data-dock="lang" class="lang" title="\u5207\u6362\u663E\u793A\u8BED\u8A00">${t}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="\u63E1\u62F3\u6216\u5F20\u5F00\u624B\u638C\u9000\u51FA (Esc)">\u2715 Exit greeting</button>`}else Hl.innerHTML=""}Hl.addEventListener("click",t=>{let e=t.target.closest("button[data-dock]");if(!e)return;let n=e.dataset.dock;n==="gather"?gm():n==="open-memory"?_m():n==="prev"?Vl(-1):n==="next"?Vl(1):n==="zoom-in"?lm(.12):n==="zoom-out"?lm(-.12):n==="close-memory"?Lu("galaxy"):n==="wish-prev"?ya(-1):n==="wish-next"?ya(1):n==="lang"?yA():n==="exit-greeting"?Gl():n==="back"&&p2()});function mm(t=!1){let e=Cu[B.wishIndex%Cu.length];hA.classList.toggle("zh",B.lang==="zh"),dA.textContent=B.lang==="zh"?e.zh:e.en,fA.textContent=B.lang==="zh"?e.subZh:e.subEn,Do.classList.remove("in"),Do.offsetWidth,clearTimeout(B.wishTimer),B.wishTimer=setTimeout(()=>Do.classList.add("in"),t?550:120)}function xA(){B.mode==="intro"||B.mode==="greeting"||(B.turbo=!1,Le&&(Le.state.turbo=!1),B.selected=-1,B.mode="greeting",Le.setSelected(-1),Le.setMode("greeting"),document.body.dataset.mode="greeting",mm(!0),vi(),Le.pulse(.3),Rn.chime("v"),pm("greeting","\u{1F48C} \u795D\u798F\u6A21\u5F0F \xB7 \u518D\u6BD4\u4E00\u6B21 V\u3001\u6325\u6325\u624B\uFF0C\u6216\u70B9 \u2039 \u203A \u6362\u4E00\u53E5\u795D\u798F",3200))}function Gl(){B.mode==="greeting"&&(B.mode="compact",document.body.dataset.mode="compact",Do.classList.remove("in"),clearTimeout(B.wishTimer),Le.setMode("compact"),vi(),Rn.chime("fist"))}function ya(t=1){B.mode==="greeting"&&(B.wishIndex=(B.wishIndex+t+Cu.length)%Cu.length,mm(!1),Rn.chime("swipe"))}function yA(){B.lang=B.lang==="en"?"zh":"en",mm(!1),vi(),Rn.chime("pinch")}function MA(){B.mode==="compact"&&(B.turbo=!1,Le.state.turbo=!1,B.mode="galaxy",document.body.dataset.mode="galaxy",Le.setMode("galaxy"),Le.pulse(.25),vi(),Rn.chime("open"),pm("galaxy","\u2728 \u661F\u6CB3\u76DB\u653E \xB7 \u63E1\u62F3\u6536\u62E2\u6210\u6811\uFF0C\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",3e3))}function gm(){if(B.mode==="greeting"){Gl();return}if(B.mode==="compact"){Le.pulse(.2);return}B.mode==="memory"&&(Le.setSelected(-1),B.selected=-1,B.memoryZoom=1,Le.state.memoryZoom=1),B.turbo=!1,Le.state.turbo=!1,B.mode="compact",document.body.dataset.mode="compact",Le.setMode("compact"),vi(),Le.pulse(.3),Rn.chime("fist")}function p2(){B.mode==="intro"||B.mode==="greeting"||B.mode==="memory"||(B.mode==="compact"&&(B.mode="galaxy",document.body.dataset.mode="galaxy",Le.setMode("galaxy")),B.turbo=!0,Le.state.turbo=!0,vi(),Le.pulse(.45),Rn.chime("back"),pm("turbo","\u2744 \u624B\u80CC\u7FFB\u8F6C \xB7 \u6781\u5149\u65CB\u96EA Turbo Spin\uFF0C\u518D\u5F20\u5F00\u624B\u638C\u5C31\u80FD\u505C\u4E0B",3e3))}function _m(t){if(B.mode==="intro")return;let e=Le.getPhotoCount();if(!e){kn("\u8FD8\u6CA1\u6709\u8BB0\u5FC6\u7167\u7247 \u2014 \u70B9\u53F3\u4E0B\u89D2 Upload photos \u6302\u4E0A\u4F60\u7684\u7B2C\u4E00\u5F20\u7167\u7247\u5427");return}B.mode==="greeting"&&(B.mode="compact",document.body.dataset.mode="compact",Do.classList.remove("in"),clearTimeout(B.wishTimer),Le.setMode("compact"));let n=typeof t=="number"?t:B.memoryIndex%e;n=(n%e+e)%e,B.selected=n,B.mode="memory",B.turbo=!1,Le.state.turbo=!1,B.memoryZoom=1,Le.state.memoryZoom=1,document.body.dataset.mode="memory",Le.setMode("memory"),Le.setSelected(n),B.memoryIndex=(n+1)%e,Le.pulse(.28),vi(),Rn.chime("memory")}function Lu(t="galaxy"){B.mode==="memory"&&(Le.setSelected(-1),B.selected=-1,B.memoryZoom=1,Le.state.memoryZoom=1,B.mode=t,document.body.dataset.mode=t,Le.setMode(t),vi(),Rn.chime("swipe"))}function Vl(t=1){if(B.mode!=="memory")return;let e=Le.getPhotoCount();if(!e)return;let n=((B.selected+t)%e+e)%e;B.selected=n,B.memoryZoom=1,Le.state.memoryZoom=1,Le.setSelected(n),B.memoryIndex=(n+1)%e,Le.pulse(.22),vi(),Rn.chime("swipe")}function lm(t){B.mode==="memory"&&(B.memoryZoom=Wl((B.memoryZoom||1)+t,.72,1.45),Le.state.memoryZoom=B.memoryZoom)}function bA(t=1){B.mode==="intro"||B.modalOpen||(B.mode==="greeting"?ya(t):B.mode==="memory"?Vl(t):(B.mode==="compact"||B.mode==="galaxy")&&_m())}var cm={};function Lr(t,e={}){if(B.mode==="intro"||B.modalOpen)return;let n=performance.now(),i={OPEN_PALM:520,FIST:520,BACK:620,V:620,PINCH:520,SWIPE:420}[t]??450;n-(cm[t]||0)<i||(cm[t]=n,t==="OPEN_PALM"?B.mode==="compact"?MA():B.mode==="memory"?Lu("galaxy"):B.mode==="greeting"?Gl():B.mode==="galaxy"&&(B.turbo?(B.turbo=!1,Le.state.turbo=!1,Le.pulse(.2),vi()):Le.pulse(.18)):t==="FIST"?B.mode==="greeting"?Gl():B.mode==="memory"?(Le.setSelected(-1),B.selected=-1,B.memoryZoom=1,Le.state.memoryZoom=1,B.mode="compact",document.body.dataset.mode="compact",Le.setMode("compact"),vi(),Le.pulse(.3),Rn.chime("fist")):gm():t==="BACK"?p2():t==="V"?B.mode==="greeting"?ya(1):xA():t==="PINCH"?B.mode==="greeting"?ya(1):B.mode==="memory"?Lu("galaxy"):_m():t==="SWIPE"&&bA(e.dir||1),Ci&&Ci.gesture(t,{dir:e.dir||1}),Le&&Le.playThemeGesture&&Le.playThemeGesture(t,{dir:e.dir||1}))}function SA(t,e={}){if(!er)return;let n=wu[t]||"No gesture";t==="SWIPE"&&e.dir&&(n=e.dir>0?"Swipe \u2192":"\u2190 Swipe"),er.textContent!==n&&(er.textContent=n);let i=!["NO_HAND","NONE"].includes(t);er.classList.toggle("hot",i),er.classList.toggle("vdetect",t==="V")}function m2(t,e=""){if(B.camState=t,t==="loading")Wi.classList.add("is-live"),Wi.classList.add("is-loading"),B.preloadInfo||Wi.classList.remove("is-warming"),xa.textContent=e||"\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",Xi.textContent=e.includes("\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F")?"\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026":e.includes("\u6A21\u578B")?"\u6A21\u578B\u52A0\u8F7D\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026":"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u6444\u50CF\u5934",ei.disabled=!0,ei.textContent="\u6B63\u5728\u5F00\u542F\u2026",ei.classList.remove("is-ready");else if(t==="live")Wi.classList.add("is-live"),Wi.classList.remove("is-loading"),Wi.classList.remove("is-warming"),B.preloadInfo=null,xa.textContent="Camera on",Xi.textContent="\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B",ei.disabled=!1,ei.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",ei.classList.remove("is-ready");else if(t==="off"){Wi.classList.remove("is-live","is-loading"),B.preloadInfo||Wi.classList.remove("is-warming"),xa.textContent="Camera off";let n=!!(jn&&jn.preloadState==="ready");Xi.textContent=n?"\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1":"\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",ei.disabled=!1,ei.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",ei.classList.toggle("is-ready",n),er.classList.remove("hot","vdetect"),er.textContent="No gesture"}else t==="error"&&(Wi.classList.remove("is-live","is-loading"),Wi.classList.remove("is-warming"),B.preloadInfo=null,xa.textContent="Camera unavailable",ei.disabled=!1,ei.textContent="\u91CD\u65B0\u5C1D\u8BD5")}function EA(t,e){if(t==="loading"){let n=e&&typeof e.percent=="number"?e.percent:0,i=e&&e.phase==="compile";B.preloadInfo=e||{},Wi.classList.add("is-warming"),cA.style.width=Math.max(4,Math.min(100,n))+"%",B.camState==="off"?(Xi.textContent=i?"\u6A21\u578B\u5DF2\u4E0B\u5B8C \xB7 \u5F15\u64CE\u521D\u59CB\u5316\u4E2D\u2026":`\u672C\u673A\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,ei.classList.remove("is-ready")):B.camState==="loading"&&(i?(xa.textContent="\u6A21\u578B\u5DF2\u4E0B\u5B8C",Xi.textContent="\u6B63\u5728\u7F16\u8BD1\u672C\u673A\u63A8\u7406\u5F15\u64CE\u2026"):n>0&&(xa.textContent=`\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Xi.textContent="\u6B63\u5728\u5E76\u884C\u4E0B\u8F7D\u672C\u673A\u6A21\u578B\u2026"));return}if(B.preloadInfo=null,Wi.classList.remove("is-warming"),B.camState==="loading"&&t==="ready"){xa.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA",Xi.textContent="\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026";return}B.camState==="off"&&(t==="ready"?(Xi.textContent="\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1",ei.classList.add("is-ready")):t==="idle"?(Xi.textContent="\u624B\u52BF\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",ei.classList.remove("is-ready")):(Xi.textContent="\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",ei.classList.remove("is-ready")))}function wA(t){B.camState==="live"&&(Xi.textContent=t?"Hand detected":"\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B")}function TA(t){console.warn("[NOEL] camera error",t);let e="\u6444\u50CF\u5934\u6216\u624B\u52BF\u6A21\u578B\u542F\u52A8\u5931\u8D25\uFF0C\u70B9\u6309\u94AE\u91CD\u8BD5",n=t&&(t.name||t.message||"");n==="insecure-context"||n==="NotSupportedError"?e="\u8BF7\u4F7F\u7528 http://localhost \u6216 https \u6253\u5F00\u672C\u9875":n==="NotAllowedError"||n==="PermissionDeniedError"||n==="SecurityError"?e="\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u53EF\u5728\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\u540E\u91CD\u8BD5":n==="NotFoundError"||n==="DevicesNotFoundError"||n==="OverconstrainedError"?e="\u6CA1\u6709\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934":(n==="NotReadableError"||n==="TrackStartError"||n==="AbortError")&&(e="\u6444\u50CF\u5934\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\uFF0C\u5173\u6389\u5B83\u518D\u91CD\u8BD5"),m2("error"),Xi.textContent=e,er.classList.remove("hot","vdetect"),er.textContent="Off",kn(`\u{1F4F7} ${e}`,4200)}async function g2(){if(!jn){kn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u52A0\u8F7D\u624B\u52BF\u6A21\u5757",3e3);return}B.camState==="live"||B.camState==="loading"?jn.stop():await jn.start()}function AA(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("image-decode")),i.src=t})}function RA(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(i.error),i.readAsDataURL(t)})}async function CA(t,e=1200){let n=await AA(t),i=Math.min(1,e/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height)),s=Math.max(1,Math.round((n.naturalWidth||n.width)*i)),r=Math.max(1,Math.round((n.naturalHeight||n.height)*i)),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d");return o.fillStyle="#0b1a22",o.fillRect(0,0,s,r),o.drawImage(n,0,0,s,r),a.toDataURL("image/jpeg",.86)}function _2(){let t=Le.getPhotoCount();vA.textContent=String(t),B.mode==="memory"&&(B.selected>=t&&(B.selected=t-1),B.selected>=0&&Le.setSelected(B.selected),vi())}async function v2(t){let e=Array.from(t||[]).filter(i=>i.type&&i.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|bmp)$/i.test(i.name||""));if(!e.length){kn("\u8BF7\u9009\u62E9 JPG / PNG / WebP \u56FE\u7247\u6587\u4EF6");return}let n=0;kn(`\u6B63\u5728\u628A ${e.length} \u5F20\u7167\u7247\u6302\u4E0A\u5723\u8BDE\u6811\u2026`,2200);for(let i of e)try{if(i.size>25*1024*1024){kn(`\u300C${i.name}\u300D\u5927\u4E8E 25MB\uFF0C\u5DF2\u8DF3\u8FC7`);continue}let s=await RA(i),r=await CA(s),a=(i.name||"My memory").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,28)||"My memory",o=/[\u3400-\u9fff]/.test(a);Le.addPhoto({src:r,caption:a,cn:a,isCn:o}),n++;let l={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,src:r,caption:a,isCn:o,createdAt:Date.now()};try{await sA(l)}catch(c){console.warn("[NOEL] could not persist photo",c)}_2()}catch(s){console.warn("[NOEL] upload failed for",i&&i.name,s),kn(`\u300C${i&&i.name?i.name:"\u56FE\u7247"}\u300D\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7`,3e3)}Pu.value="",n>0&&(Le.pulse(.4),kn(`\u2728 \u5DF2\u6302\u4E0A ${n} \u5F20\u65B0\u8BB0\u5FC6\uFF0C\u73B0\u5728\u5171\u6709 ${Le.getPhotoCount()} \u5F20 \u2728\uFF08\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF09`,3600),Rn.chime("star"))}async function PA(){try{let t=await iA();if(!t||!t.length)return;t.sort((e,n)=>(e.createdAt||0)-(n.createdAt||0));for(let e of t)try{Le.addPhoto({src:e.src,caption:e.caption||"My memory",cn:e.caption||"",isCn:!!e.isCn})}catch(n){console.warn("[NOEL] restore failed",n)}_2(),t.length&&setTimeout(()=>kn(`\u5DF2\u4ECE\u672C\u673A\u6062\u590D\u4F60\u4E0A\u4F20\u7684 ${t.length} \u5F20\u7167\u7247 \u2728`,2800),600)}catch(t){console.warn("[NOEL] idb load skipped",t)}}function LA(t){let e=(1-Wl(t,0,1))*100;dm.style.clipPath=`inset(-30% ${e.toFixed(2)}% -30% 0)`,um.classList.toggle("visible",!0)}function IA(t){let e=Wl((t-5.65)/1.85,0,1),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;LA(n);let i=t<2.38?"\u2726 \u4E00\u9897\u661F\uFF0C\u5199\u4E0B\u4ECA\u591C\u7684\u613F\u671B":t<5.15?"\u661F\u5C51\u6210\u73AF\uFF0C\u968F\u98CE\u76D8\u65CB\u800C\u843D":"\u677E\u679D\u63A5\u4F4F\u4E86\u661F\u5149";am.textContent!==i&&(am.textContent=i),am.classList.toggle("show",t>.45&&t<6.15)}function x2(){B.mode="intro",B.introT=0,B.introStart=performance.now(),B.turbo=!1,Le.state.turbo=!1,B.selected=-1,B.memoryIndex=0,B.memoryZoom=1,Le.state.memoryZoom=1,B.wishIndex=0,B.lang="en",clearTimeout(B.wishTimer),document.body.dataset.mode="intro",document.body.classList.remove("intro-done"),Le.setTheme(B.theme),Le.resetIntro(),Ci&&Ci.clear(),Le.state.memoryZoom=1,Do.classList.remove("in"),dm.style.clipPath="inset(-30% 100% -30% 0)",um.classList.remove("visible"),va={name:"",sub:"",pct:-1},vi()}function Iu(t=!1){B.mode==="intro"&&(B.mode="compact",B.introT=0,document.body.dataset.mode="compact",document.body.classList.add("intro-done"),Le.setIntroTime(null),Le.skipIntro(),Le.setMode("compact"),um.classList.add("visible"),dm.style.clipPath="inset(-30% 0% -30% 0)",vi(),f2(),B.welcomed||(B.welcomed=!0,setTimeout(()=>{B.mode==="compact"&&kn("\u2728 \u6B22\u8FCE\u6765\u5230 wlx \u7684\u661F\u613F\u5723\u8BDE\u591C \xB7 \u70B9\u5DE6\u4E0B\u89D2\u5F00\u542F\u624B\u52BF\uFF0C\u6216\u76F4\u63A5\u70B9\u5E95\u90E8\u7684\u6307\u5357",4200)},1300)),Rn.chime("star"))}function y2(t){B.theme=t==="rose"||t==="pine"?t:"aurora",document.documentElement.dataset.theme=B.theme,Le.setTheme(B.theme),Ci&&Ci.setTheme(B.theme),fm.querySelectorAll("button").forEach(n=>n.classList.toggle("active",n.dataset.theme===B.theme));let e={rose:{open:"\u73AB\u7470\u76DB\u653E",fist:"\u82B1\u82DE\u6536\u62E2",back:"\u82B1\u74E3\u65CB\u821E",v:"\u5FC3\u613F\u6210\u5FC3",pinch:"\u82B1\u74E3\u8D3A\u5361",swipe:"\u82B1\u74E3\u968F\u98CE"},aurora:{open:"\u661F\u6CB3\u76DB\u653E",fist:"\u6536\u62E2\u6210\u6811",back:"\u6781\u5149\u65CB\u96EA",v:"\u6253\u5F00 / \u5207\u6362\u795D\u798F",pinch:"\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",swipe:"\u5207\u6362\u4E00\u5F20\u7167\u7247"},pine:{open:"\u677E\u679D\u91D1\u7EFD",fist:"\u843D\u96EA\u5F52\u6839",back:"\u91D1\u94C3\u65CB\u821E",v:"\u70DB\u613F\u5347\u7A7A",pinch:"\u661F\u5C51\u793C\u7269",swipe:"\u6D41\u91D1\u96EA\u66B4"}};document.querySelectorAll(".guide-item").forEach(n=>{let i=n.querySelector(".g-text small"),s=e[B.theme][n.dataset.act];i&&s&&i.textContent!==s&&(i.textContent=s)});try{localStorage.setItem("noel-theme-wlx",B.theme)}catch{}}fm.addEventListener("click",t=>{let e=t.target.closest("button[data-theme]");if(!e||e.dataset.theme===B.theme)return;y2(e.dataset.theme),kn({rose:"\u{1F339} \u73AB\u7470\u661F\u6CB3 \xB7 \u82B1\u74E3\u4E0E\u7C89\u6A31\u661F\u6CB3\u5DF2\u6362\u4E0A",pine:"\u{1F31F} \u677E\u96EA\u938F\u91D1 \xB7 \u5B9E\u4F53\u677E\u6811\u62AB\u4E0A\u6696\u91D1\u706F\u706B\u4E0E\u661F\u96EA",aurora:"\u2744 \u6781\u5149\u70DF\u82B1 \xB7 \u5DF2\u6362\u56DE\u51B0\u84DD\u6781\u5149\u4E0E\u7130\u706B"}[B.theme],2200),Ci&&Ci.gesture("THEME",{dir:1}),Le&&Le.playThemeGesture&&Le.playThemeGesture("THEME",{dir:1}),Rn.chime("swipe")});No.setAttribute("aria-pressed","false");No.addEventListener("click",async()=>{let t=await Rn.toggle();No.setAttribute("aria-pressed",t?"true":"false"),t?(No.textContent="\u266A \u97F3\u6548\u5F00",Rn.chime("night"),kn("\u{1F3B5} \u97F3\u6548\u5DF2\u5F00\u542F \xB7 \u96EA\u591C\u94A2\u7434\u3001\u98CE\u94C3\u548C\u624B\u52BF\u63D0\u793A\u97F3",2400)):(No.textContent="\u266A \u97F3\u6548",kn("\u97F3\u6548\u5DF2\u5173\u95ED"))});yt("btnReplay").addEventListener("click",()=>{b2()});yt("btnHelp").addEventListener("click",M2);yt("helpClose").addEventListener("click",Nu);Uo.addEventListener("click",t=>{t.target===Uo&&Nu()});var Xl=document.createElement("button");Xl.type="button";Xl.textContent="\u6E05\u9664\u6211\u4E0A\u4F20\u7684\u7167\u7247";Xl.style.cssText="margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;";Xl.addEventListener("click",async()=>{try{await rA(),kn("\u5DF2\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u4E0A\u4F20\u7167\u7247\uFF0C\u6B63\u5728\u6062\u590D\u9ED8\u8BA4\u7684 8 \u5F20\u793A\u4F8B\u8BB0\u5FC6\u2026"),setTimeout(()=>location.reload(),1100)}catch{kn("\u6E05\u9664\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u672C\u5730\u5B58\u50A8")}});document.querySelector(".modal-foot").appendChild(Xl);function M2(){B.modalOpen=!0,Uo.classList.add("open"),Uo.setAttribute("aria-hidden","false"),setTimeout(()=>{try{yt("helpClose").focus()}catch{}},60)}function Nu(){B.modalOpen=!1,Uo.classList.remove("open"),Uo.setAttribute("aria-hidden","true");try{yt("btnHelp").focus({preventScroll:!0})}catch{}}function b2(){B.modalOpen&&Nu(),x2(),B.camState==="live"||B.camState,Rn.chime("night"),B.welcomed=!0}async function S2(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{kn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6682\u65F6\u4E0D\u652F\u6301\u5168\u5C4F")}}yt("btnFull").addEventListener("click",S2);document.addEventListener("fullscreenchange",()=>{let t=yt("btnFull");t.textContent=document.fullscreenElement?"\u2922":"\u26F6"});document.querySelectorAll(".guide-item").forEach(t=>{t.addEventListener("click",()=>{let e=t.dataset.act,n={open:"OPEN_PALM",fist:"FIST",back:"BACK",v:"V",pinch:"PINCH",swipe:"SWIPE"};t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash");let i=performance.now(),s=n[e];if(B.mode==="intro"){Iu(!0);return}B.modalOpen||(cm[s]=0,Lr(s,{dir:1,manual:!0}))})});(()=>{let t=yt("guide"),e=yt("guideDots");if(!t||!e)return;let n=Array.from(t.querySelectorAll(".guide-item")),i=n.map(()=>{let a=document.createElement("span");return e.appendChild(a),a}),s=0,r=()=>{if(s=0,!t.clientWidth||t.scrollWidth<=t.clientWidth+1){i.forEach((c,h)=>c.classList.toggle("on",h===0));return}let a=t.scrollLeft+t.clientWidth/2,o=0,l=1/0;n.forEach((c,h)=>{let u=c.offsetLeft+c.offsetWidth/2,d=Math.abs(u-a);d<l&&(o=h,l=d)}),i.forEach((c,h)=>c.classList.toggle("on",h===o))};t.addEventListener("scroll",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),window.addEventListener("resize",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),r()})();yt("uploadBtn").addEventListener("click",()=>Pu.click());Pu.addEventListener("change",()=>v2(Pu.files));window.addEventListener("dragover",t=>{t.preventDefault()});window.addEventListener("drop",t=>{t.preventDefault(),t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files.length&&v2(t.dataTransfer.files)});window.addEventListener("pointermove",t=>{if(!Le)return;let e=t.clientX/window.innerWidth*2-1,n=-(t.clientY/window.innerHeight*2-1);Le.setPointer(e,n)},{passive:!0});window.addEventListener("pointerleave",()=>{Le&&Le.setPointer(0,0)});window.addEventListener("wheel",t=>{B.mode!=="memory"||B.modalOpen||(t.preventDefault(),lm(t.deltaY<0?.07:-.07))},{passive:!1});window.addEventListener("keydown",t=>{let e=(t.target&&t.target.tagName||"").toLowerCase();if(e==="input"||e==="textarea")return;let n=t.key;if(n==="Escape"){if(B.modalOpen){Nu();return}if(B.mode==="intro"){Iu(!0);return}if(B.mode==="greeting"){Gl();return}if(B.mode==="memory"){Lu("galaxy");return}if(B.mode==="galaxy"){gm();return}return}if(B.modalOpen)return;if(B.mode==="intro"){(n===" "||n==="Enter")&&(t.preventDefault(),Iu(!0));return}let i=n.toLowerCase();if(i==="m")t.preventDefault(),g2();else if(i==="r")b2();else if(i==="s")No.click();else if(i==="h"||n==="?")M2();else if(i==="f")S2();else if(i==="t"){let s=["rose","aurora","pine"],r=s[(s.indexOf(B.theme)+1)%s.length],a=fm.querySelector(`button[data-theme="${r}"]`);a&&a.click()}else n==="1"?Lr("OPEN_PALM",{manual:!0}):n==="2"?Lr("FIST",{manual:!0}):n==="3"?Lr("BACK",{manual:!0}):n==="4"?Lr("V",{manual:!0}):n==="5"?Lr("PINCH",{manual:!0}):n==="6"?Lr("SWIPE",{dir:1,manual:!0}):n==="ArrowLeft"&&B.mode==="memory"?Vl(-1):n==="ArrowRight"&&B.mode==="memory"?Vl(1):n==="ArrowLeft"&&B.mode==="greeting"?ya(-1):n==="ArrowRight"&&B.mode==="greeting"&&ya(1)});ei.addEventListener("click",g2);yt("camStop").addEventListener("click",()=>{jn&&(B.camState==="live"||B.camState==="loading")&&jn.stop()});document.addEventListener("visibilitychange",()=>{document.hidden&&(B.camState==="live"||B.camState==="loading")&&jn&&jn.stop()});window.addEventListener("beforeunload",()=>{try{jn&&jn.dispose()}catch{}});window.addEventListener("pointerdown",()=>{Rn.ctx&&Rn.ctx.state==="suspended"&&Rn.ctx.resume().catch(()=>{})},{passive:!0});var E2="aurora";try{E2=localStorage.getItem("noel-theme-wlx")||"aurora"}catch{}y2(E2);var u2=performance.now();function w2(t){requestAnimationFrame(w2);let e=Math.min(.05,(t-u2)/1e3);u2=t;let n=t/1e3;B.mode==="intro"&&(B.introT=(t-B.introStart)/1e3,Le.setIntroTime(B.introT),IA(B.introT),B.introT>=QT&&Iu(!1)),Le.update(n,e),f2(),Ci&&Ci.update(e,n,B.mode),Le.render(),Ci&&Ci.render()}PA();x2();requestAnimationFrame(w2);setTimeout(()=>{jn&&jn.preloadState==="idle"&&B.camState==="off"&&jn.preload()},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
