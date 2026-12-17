var Pv=0,Tp=1,Lv=2;var i0=1,Iv=2,is=3,Ns=0,Wn=1,Gn=2;var Bi=0,fa=1,hn=2,Ap=3,Rp=4,Dv=5,lr=100,Nv=101,Uv=102,Cp=103,Pp=104,Fv=200,Ov=201,Bv=202,kv=203,Lu=204,Iu=205,zv=206,Hv=207,Vv=208,Gv=209,Wv=210,Xv=211,$v=212,qv=213,Yv=214,jv=0,Zv=1,Kv=2,Vl=3,Jv=4,Qv=5,ex=6,tx=7,s0=0,nx=1,ix=2,Is=0,Md=1,Sd=2,Ed=3,Ao=4,sx=5,wd=6;var r0=300,ga=301,_a=302,Du=303,Nu=304,xc=306,Uu=1e3,ti=1001,Fu=1002,Nn=1003,Lp=1004;var Zh=1005;var di=1006,rx=1007;var fo=1008;var Ds=1009,ax=1010,ox=1011,Td=1012,a0=1013,Ps=1014,Ls=1015,Ri=1016,o0=1017,l0=1018,ur=1020,lx=1021,Ai=1023,cx=1024,hx=1025,dr=1026,va=1027,ux=1028,c0=1029,dx=1030,h0=1031,u0=1033,Kh=33776,Jh=33777,Qh=33778,eu=33779,Ip=35840,Dp=35841,Np=35842,Up=35843,d0=36196,Fp=37492,Op=37496,Bp=37808,kp=37809,zp=37810,Hp=37811,Vp=37812,Gp=37813,Wp=37814,Xp=37815,$p=37816,qp=37817,Yp=37818,jp=37819,Zp=37820,Kp=37821,tu=36492,Jp=36494,Qp=36495,fx=36283,em=36284,tm=36285,nm=36286;var Gl=2300,Wl=2301,nu=2302,im=2400,sm=2401,rm=2402;var f0=3e3,fr=3001,px=3200,mx=3201,gx=0,_x=1,fi="",Wt="srgb",ls="srgb-linear",Ad="display-p3",yc="display-p3-linear",Xl="linear",Nt="srgb",$l="rec709",ql="p3";var Wr=7680;var am=519,vx=512,xx=513,yx=514,p0=515,bx=516,Mx=517,Sx=518,Ex=519,Ou=35044,bc=35048;var om="300 es",Bu=1035,as=2e3,Yl=2001,Us=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var iu=Math.PI/180,ku=180/Math.PI;function os(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[t&255]+Rn[t>>8&255]+Rn[t>>16&255]+Rn[t>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Pn(t,e,n){return Math.max(e,Math.min(n,t))}function wx(t,e){return(t%e+e)%e}function su(t,e,n){return(1-n)*t+n*e}function lm(t){return(t&t-1)===0&&t!==0}function zu(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function rs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ut(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var pe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],v=s[4],w=s[7],I=s[2],C=s[5],A=s[8];return r[0]=a*_+o*M+l*I,r[3]=a*m+o*v+l*C,r[6]=a*p+o*w+l*A,r[1]=c*_+h*M+d*I,r[4]=c*m+h*v+d*C,r[7]=c*p+h*w+d*A,r[2]=u*_+f*M+g*I,r[5]=u*m+f*v+g*C,r[8]=u*p+f*w+g*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=n*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=f*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ru.makeScale(e,n)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,n){return this.premultiply(ru.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new mt;function m0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function po(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Tx(){let t=po("canvas");return t.style.display="block",t}var cm={};function oo(t){t in cm||(cm[t]=!0,console.warn(t))}var hm=new mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),um=new mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ul={[ls]:{transfer:Xl,primaries:$l,toReference:t=>t,fromReference:t=>t},[Wt]:{transfer:Nt,primaries:$l,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[yc]:{transfer:Xl,primaries:ql,toReference:t=>t.applyMatrix3(um),fromReference:t=>t.applyMatrix3(hm)},[Ad]:{transfer:Nt,primaries:ql,toReference:t=>t.convertSRGBToLinear().applyMatrix3(um),fromReference:t=>t.applyMatrix3(hm).convertLinearToSRGB()}},Ax=new Set([ls,yc]),Tt={enabled:!0,_workingColorSpace:ls,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Ax.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=ul[e].toReference,s=ul[n].fromReference;return s(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ul[t].primaries},getTransfer:function(t){return t===fi?Xl:ul[t].transfer}};function pa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function au(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Xr,jl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=po("canvas")),Xr.width=e.width,Xr.height=e.height;let i=Xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=po("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pa(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(pa(n[i]/255)*255):n[i]=pa(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rx=0,Zl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=os(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ou(s[a].image)):r.push(ou(s[a]))}else r=ou(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function ou(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?jl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cx=0,ni=class t extends Us{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ti,s=ti,r=di,a=fo,o=Ai,l=Ds,c=t.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=os(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===fr?Wt:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==r0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uu:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Fu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uu:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Fu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?fr:f0}set encoding(e){oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===fr?Wt:fi}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=r0;ni.DEFAULT_ANISOTROPY=1;var Sn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,w=(f+1)/2,I=(p+1)/2,C=(h+u)/4,A=(d+_)/4,J=(g+m)/4;return v>w&&v>I?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=C/i,r=A/i):w>I?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=J/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=J/r),this.set(i,s,r,n),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hu=class extends Us{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Sn(0,0,e,n),this.scissorTest=!1,this.viewport=new Sn(0,0,e,n);let s={width:e,height:n,depth:1};i.encoding!==void 0&&(oo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===fr?Wt:fi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ni(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Zl(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Hu{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Kl=class extends ni{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vu=class extends ni{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d;return}if(o===1){e[n+0]=u,e[n+1]=f,e[n+2]=g,e[n+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,p*M);m=Math.sin(m*C)/I,o=Math.sin(o*C)/I}let w=o*M;if(l=l*m+u*w,c=c*m+f*w,h=h*m+g*w,d=d*m+_*w,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[n]=o*g+h*d+l*f-c*u,e[n+1]=l*g+h*u+c*d-o*f,e[n+2]=c*g+h*f+o*u-l*d,e[n+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-n)*h)/c,u=Math.sin(n*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(dm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new P,dm=new Fs,pr=class{constructor(e=new P(1/0,1/0,1/0),n=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ei.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ei.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ei.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),fl.subVectors(this.max,eo),$r.subVectors(e.a,eo),qr.subVectors(e.b,eo),Yr.subVectors(e.c,eo),ws.subVectors(qr,$r),Ts.subVectors(Yr,qr),ir.subVectors($r,Yr);let n=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-ir.z,ir.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,ir.z,0,-ir.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-ir.y,ir.x,0];return!cu(n,$r,qr,Yr,fl)||(n=[1,0,0,0,1,0,0,0,1],!cu(n,$r,qr,Yr,fl))?!1:(pl.crossVectors(ws,Ts),n=[pl.x,pl.y,pl.z],cu(n,$r,qr,Yr,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new P,new P,new P,new P,new P,new P,new P,new P],Ei=new P,dl=new pr,$r=new P,qr=new P,Yr=new P,ws=new P,Ts=new P,ir=new P,eo=new P,fl=new P,pl=new P,sr=new P;function cu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){sr.fromArray(t,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=e.dot(sr),c=n.dot(sr),h=i.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Px=new pr,to=new P,hu=new P,ii=class{constructor(e=new P,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Px.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let n=to.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(hu)),this.expandByPoint(to.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new P,uu=new P,ml=new P,As=new P,du=new P,gl=new P,fu=new P,Jl=class{constructor(e=new P,n=new P(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,n),Qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){uu.copy(e).add(n).multiplyScalar(.5),ml.copy(n).sub(e).normalize(),As.copy(this.origin).sub(uu);let r=e.distanceTo(n)*.5,a=-this.direction.dot(ml),o=As.dot(this.direction),l=-As.dot(ml),c=As.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uu).addScaledVector(ml,u),f}intersectSphere(e,n){Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,n,i,s,r){du.subVectors(n,e),gl.subVectors(i,e),fu.crossVectors(du,gl);let a=this.direction.dot(fu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;As.subVectors(this.origin,e);let l=o*this.direction.dot(gl.crossVectors(As,gl));if(l<0)return null;let c=o*this.direction.dot(du.cross(As));if(c<0||l+c>a)return null;let h=-o*As.dot(fu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class t{constructor(e,n,i,s,r,a,o,l,c,h,d,u,f,g,_,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,d,u,f,g,_,m)}set(e,n,i,s,r,a,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+g*c,n[5]=u-_*c,n[9]=-o*l,n[2]=_-u*c,n[6]=g+f*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;n[0]=u+_*o,n[4]=g*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-g,n[6]=_+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;n[0]=u-_*o,n[4]=-a*d,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*h,n[9]=_-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;n[0]=l*h,n[4]=g*c-f,n[8]=u*c+_,n[1]=l*d,n[5]=_*c+u,n[9]=f*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=_-u*d,n[8]=g*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+g,n[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+_,n[5]=a*h,n[9]=f*d-g,n[2]=g*d-f,n[6]=o*h,n[10]=_*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Ix)}lookAt(e,n,i){let s=this.elements;return Qn.subVectors(e,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Rs.crossVectors(i,Qn),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Rs.crossVectors(i,Qn)),Rs.normalize(),_l.crossVectors(Qn,Rs),s[0]=Rs.x,s[4]=_l.x,s[8]=Qn.x,s[1]=Rs.y,s[5]=_l.y,s[9]=Qn.y,s[2]=Rs.z,s[6]=_l.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],v=i[7],w=i[11],I=i[15],C=s[0],A=s[4],J=s[8],b=s[12],E=s[1],X=s[5],ne=s[9],me=s[13],D=s[2],H=s[6],q=s[10],Q=s[14],Z=s[3],Y=s[7],ie=s[11],ae=s[15];return r[0]=a*C+o*E+l*D+c*Z,r[4]=a*A+o*X+l*H+c*Y,r[8]=a*J+o*ne+l*q+c*ie,r[12]=a*b+o*me+l*Q+c*ae,r[1]=h*C+d*E+u*D+f*Z,r[5]=h*A+d*X+u*H+f*Y,r[9]=h*J+d*ne+u*q+f*ie,r[13]=h*b+d*me+u*Q+f*ae,r[2]=g*C+_*E+m*D+p*Z,r[6]=g*A+_*X+m*H+p*Y,r[10]=g*J+_*ne+m*q+p*ie,r[14]=g*b+_*me+m*Q+p*ae,r[3]=M*C+v*E+w*D+I*Z,r[7]=M*A+v*X+w*H+I*Y,r[11]=M*J+v*ne+w*q+I*ie,r[15]=M*b+v*me+w*Q+I*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+n*l*f-n*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+n*c*d-n*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-n*l*d+n*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,v=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,w=h*_*c-g*d*c+g*o*f-a*_*f-h*o*p+a*d*p,I=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,C=n*M+i*v+s*w+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=M*A,e[1]=(_*u*r-d*m*r-_*s*f+i*m*f+d*s*p-i*u*p)*A,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*A,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*A,e[4]=v*A,e[5]=(h*m*r-g*u*r+g*s*f-n*m*f-h*s*p+n*u*p)*A,e[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*p-n*l*p)*A,e[7]=(a*u*r-h*l*r+h*s*c-n*u*c-a*s*f+n*l*f)*A,e[8]=w*A,e[9]=(g*d*r-h*_*r-g*i*f+n*_*f+h*i*p-n*d*p)*A,e[10]=(a*_*r-g*o*r+g*i*c-n*_*c-a*i*p+n*o*p)*A,e[11]=(h*o*r-a*d*r-h*i*c+n*d*c+a*i*f-n*o*f)*A,e[12]=I*A,e[13]=(h*_*s-g*d*s+g*i*u-n*_*u-h*i*m+n*d*m)*A,e[14]=(g*o*s-a*_*s-g*i*l+n*_*l+a*i*m-n*o*m)*A,e[15]=(a*d*s-h*o*s+h*i*l-n*d*l-a*i*u+n*o*u)*A,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,M=l*c,v=l*h,w=l*d,I=i.x,C=i.y,A=i.z;return s[0]=(1-(_+p))*I,s[1]=(f+w)*I,s[2]=(g-v)*I,s[3]=0,s[4]=(f-w)*C,s[5]=(1-(u+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=jr.set(s[0],s[1],s[2]).length(),a=jr.set(s[4],s[5],s[6]).length(),o=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let c=1/r,h=1/a,d=1/o;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,n.setFromRotationMatrix(wi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=as){let l=this.elements,c=2*r/(n-e),h=2*r/(i-s),d=(n+e)/(n-e),u=(i+s)/(i-s),f,g;if(o===as)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yl)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=as){let l=this.elements,c=1/(n-e),h=1/(i-s),d=1/(a-r),u=(n+e)*c,f=(i+s)*h,g,_;if(o===as)g=(a+r)*d,_=-2*d;else if(o===Yl)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},jr=new P,wi=new cn,Lx=new P(0,0,0),Ix=new P(1,1,1),Rs=new P,_l=new P,Qn=new P,fm=new cn,pm=new Fs,Ql=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return pm.setFromEuler(this),this.setFromQuaternion(pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ql.DEFAULT_ORDER="XYZ";var ec=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dx=0,mm=new P,Zr=new Fs,es=new cn,vl=new P,no=new P,Nx=new P,Ux=new Fs,gm=new P(1,0,0),_m=new P(0,1,0),vm=new P(0,0,1),Fx={type:"added"},Ox={type:"removed"},si=class t extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new P,n=new Ql,i=new Fs,s=new P(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new cn},normalMatrix:{value:new mt}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Zr.setFromAxisAngle(e,n),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,n){return Zr.setFromAxisAngle(e,n),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(gm,e)}rotateY(e){return this.rotateOnAxis(_m,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,n){return mm.copy(e).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(gm,e)}translateY(e){return this.translateOnAxis(_m,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vl.copy(e):vl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(no,vl,this.up):es.lookAt(vl,no,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(es),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Fx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ox)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,Nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};si.DEFAULT_UP=new P(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new P,ts=new P,pu=new P,ns=new P,Kr=new P,Jr=new P,xm=new P,mu=new P,gu=new P,_u=new P,xl=!1,hr=class t{constructor(e=new P,n=new P,i=new P){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Ti.subVectors(e,n),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Ti.subVectors(s,n),ts.subVectors(i,n),pu.subVectors(e,n);let a=Ti.dot(Ti),o=Ti.dot(ts),l=Ti.dot(pu),c=ts.dot(ts),h=ts.dot(pu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getUV(e,n,i,s,r,a,o,l){return xl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),xl=!0),this.getInterpolation(e,n,i,s,r,a,o,l)}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static isFrontFacing(e,n,i,s){return Ti.subVectors(i,n),ts.subVectors(e,n),Ti.cross(ts).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ti.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,s,r){return xl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),xl=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,i),Jr.subVectors(r,i),mu.subVectors(e,i);let l=Kr.dot(mu),c=Jr.dot(mu);if(l<=0&&c<=0)return n.copy(i);gu.subVectors(e,s);let h=Kr.dot(gu),d=Jr.dot(gu);if(h>=0&&d<=h)return n.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Kr,a);_u.subVectors(e,r);let f=Kr.dot(_u),g=Jr.dot(_u);if(g>=0&&f<=g)return n.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Jr,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return xm.subVectors(r,s),o=(d-h)/(d-h+(f-g)),n.copy(s).addScaledVector(xm,o);let p=1/(m+_+u);return a=_*p,o=u*p,n.copy(i).addScaledVector(Kr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},yl={h:0,s:0,l:0};function vu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ge=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Tt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Tt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Tt.workingColorSpace){if(e=wx(e,1),n=Pn(n,0,1),i=Pn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=vu(a,r,e+1/3),this.g=vu(a,r,e),this.b=vu(a,r,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,n=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Wt){let i=g0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=au(e.r),this.g=au(e.g),this.b=au(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Tt.fromWorkingColorSpace(Cn.copy(this),e),Math.round(Pn(Cn.r*255,0,255))*65536+Math.round(Pn(Cn.g*255,0,255))*256+Math.round(Pn(Cn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Cn.copy(this),n);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Wt){Tt.fromWorkingColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,s=Cn.b;return e!==Wt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+n,Cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Cs),e.getHSL(yl);let i=su(Cs.h,yl.h,n),s=su(Cs.s,yl.s,n),r=su(Cs.l,yl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ge;Ge.NAMES=g0;var Bx=0,Os=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=os(),this.name="",this.type="Material",this.blending=fa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Iu,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fa&&(i.blending=this.blending),this.side!==Ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lu&&(i.blendSrc=this.blendSrc),this.blendDst!==Iu&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==am&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xn=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=s0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new P,bl=new pe,ft=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ou,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ls,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bl.fromBufferAttribute(this,n),bl.applyMatrix3(e),this.setXY(n,bl.x,bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix3(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=rs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=rs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=rs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=rs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=rs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ou&&(e.usage=this.usage),e}};var tc=class extends ft{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var nc=class extends ft{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var _n=class extends ft{constructor(e,n,i){super(new Float32Array(e),n,i)}};var kx=0,ui=new cn,xu=new si,Qr=new P,ei=new pr,io=new pr,gn=new P,nn=class t extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?nc:tc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return xu.lookAt(e),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _n(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];io.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(ei.min,io.min),ei.expandByPoint(gn),gn.addVectors(ei.max,io.max),ei.expandByPoint(gn)):(ei.expandByPoint(io.min),ei.expandByPoint(io.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(e,c),gn.add(Qr)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=n.position.array,r=n.normal.array,a=n.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new P,h[E]=new P;let d=new P,u=new P,f=new P,g=new pe,_=new pe,m=new pe,p=new P,M=new P;function v(E,X,ne){d.fromArray(s,E*3),u.fromArray(s,X*3),f.fromArray(s,ne*3),g.fromArray(a,E*2),_.fromArray(a,X*2),m.fromArray(a,ne*2),u.sub(d),f.sub(d),_.sub(g),m.sub(g);let me=1/(_.x*m.y-m.x*_.y);isFinite(me)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(me),M.copy(f).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(me),c[E].add(p),c[X].add(p),c[ne].add(p),h[E].add(M),h[X].add(M),h[ne].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let E=0,X=w.length;E<X;++E){let ne=w[E],me=ne.start,D=ne.count;for(let H=me,q=me+D;H<q;H+=3)v(i[H+0],i[H+1],i[H+2])}let I=new P,C=new P,A=new P,J=new P;function b(E){A.fromArray(r,E*3),J.copy(A);let X=c[E];I.copy(X),I.sub(A.multiplyScalar(A.dot(X))).normalize(),C.crossVectors(J,X);let me=C.dot(h[E])<0?-1:1;l[E*4]=I.x,l[E*4+1]=I.y,l[E*4+2]=I.z,l[E*4+3]=me}for(let E=0,X=w.length;E<X;++E){let ne=w[E],me=ne.start,D=ne.count;for(let H=me,q=me+D;H<q;H+=3)b(i[H+0]),b(i[H+1]),b(i[H+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gn.fromBufferAttribute(e,n),gn.normalize(),e.setXYZ(n,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ft(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ym=new cn,rr=new Jl,Ml=new ii,bm=new P,ea=new P,ta=new P,na=new P,yu=new P,Sl=new P,El=new pe,wl=new pe,Tl=new pe,Mm=new P,Sm=new P,Em=new P,Al=new P,Rl=new P,Yt=class extends si{constructor(e=new nn,n=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(yu.fromBufferAttribute(d,e),a?Sl.addScaledVector(yu,h):Sl.addScaledVector(yu.sub(n),h))}n.add(Sl)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(Ml.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ml,bm)===null||rr.origin.distanceToSquared(bm)>(e.far-e.near)**2))&&(ym.copy(r).invert(),rr.copy(e.ray).applyMatrix4(ym),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,rr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,I=v;w<I;w+=3){let C=o.getX(w),A=o.getX(w+1),J=o.getX(w+2);s=Cl(this,p,e,i,c,h,d,C,A,J),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),v=o.getX(m+1),w=o.getX(m+2);s=Cl(this,a,e,i,c,h,d,M,v,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,I=v;w<I;w+=3){let C=w,A=w+1,J=w+2;s=Cl(this,p,e,i,c,h,d,C,A,J),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,v=m+1,w=m+2;s=Cl(this,a,e,i,c,h,d,M,v,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function zx(t,e,n,i,s,r,a,o){let l;if(e.side===Wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ns,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Rl);return c<n.near||c>n.far?null:{distance:c,point:Rl.clone(),object:t}}function Cl(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,ea),t.getVertexPosition(l,ta),t.getVertexPosition(c,na);let h=zx(t,e,n,i,ea,ta,na,Al);if(h){s&&(El.fromBufferAttribute(s,o),wl.fromBufferAttribute(s,l),Tl.fromBufferAttribute(s,c),h.uv=hr.getInterpolation(Al,ea,ta,na,El,wl,Tl,new pe)),r&&(El.fromBufferAttribute(r,o),wl.fromBufferAttribute(r,l),Tl.fromBufferAttribute(r,c),h.uv1=hr.getInterpolation(Al,ea,ta,na,El,wl,Tl,new pe),h.uv2=h.uv1),a&&(Mm.fromBufferAttribute(a,o),Sm.fromBufferAttribute(a,l),Em.fromBufferAttribute(a,c),h.normal=hr.getInterpolation(Al,ea,ta,na,Mm,Sm,Em,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};hr.getNormal(ea,ta,na,d.normal),h.face=d}return h}var mo=class t extends nn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(d,2));function g(_,m,p,M,v,w,I,C,A,J,b){let E=w/A,X=I/J,ne=w/2,me=I/2,D=C/2,H=A+1,q=J+1,Q=0,Z=0,Y=new P;for(let ie=0;ie<q;ie++){let ae=ie*X-me;for(let we=0;we<H;we++){let $=we*E-ne;Y[_]=$*M,Y[m]=ae*v,Y[p]=D,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=C>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(we/A),d.push(1-ie/J),Q+=1}}for(let ie=0;ie<J;ie++)for(let ae=0;ae<A;ae++){let we=u+ae+H*ie,$=u+ae+H*(ie+1),te=u+(ae+1)+H*(ie+1),be=u+(ae+1)+H*ie;l.push(we,$,be),l.push($,te,be),Z+=6}o.addGroup(f,Z,b),f+=Z,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xa(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function Dn(t){let e={};for(let n=0;n<t.length;n++){let i=xa(t[n]);for(let s in i)e[s]=i[s]}return e}function Hx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function _0(t){return t.getRenderTarget()===null?t.outputColorSpace:Tt.workingColorSpace}var Hs={clone:xa,merge:Dn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},ic=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=as}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=class extends ic{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ku*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(iu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ku*2*Math.atan(Math.tan(iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(iu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ia=-90,sa=1,Gu=class extends si{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(ia,sa,e,n);s.layers=this.layers,this.add(s);let r=new Un(ia,sa,e,n);r.layers=this.layers,this.add(r);let a=new Un(ia,sa,e,n);a.layers=this.layers,this.add(a);let o=new Un(ia,sa,e,n);o.layers=this.layers,this.add(o);let l=new Un(ia,sa,e,n);l.layers=this.layers,this.add(l);let c=new Un(ia,sa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sc=class extends ni{constructor(e,n,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:ga,super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wu=class extends Fn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(oo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===fr?Wt:fi),this.texture=new sc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:di}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mo(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Bi});r.uniforms.tEquirect.value=n;let a=new Yt(s,r),o=n.minFilter;return n.minFilter===fo&&(n.minFilter=di),new Gu(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},bu=new P,Wx=new P,Xx=new mt,ss=class{constructor(e=new P(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=bu.subVectors(i,n).cross(Wx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Xx.getNormalMatrix(e),s=this.coplanarPoint(bu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new ii,Pl=new P,rc=class{constructor(e=new ss,n=new ss,i=new ss,s=new ss,r=new ss,a=new ss){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=as){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],v=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,m-f,w-p).normalize(),i[1].setComponents(l+r,u+c,m+f,w+p).normalize(),i[2].setComponents(l+a,u+h,m+g,w+M).normalize(),i[3].setComponents(l-a,u-h,m-g,w-M).normalize(),i[4].setComponents(l-o,u-d,m-_,w-v).normalize(),n===as)i[5].setComponents(l+o,u+d,m+_,w+v).normalize();else if(n===Yl)i[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function v0(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function $x(t,e){let n=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=t.createBuffer();t.bindBuffer(h,g),t.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(t.bindBuffer(d,c),f.count===-1&&g.length===0&&t.bufferSubData(d,0,u),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];n?t.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):t.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(n?t.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):t.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var Bs=class t extends nn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=n/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let v=0;v<c;v++){let w=v*d-r;g.push(w,-M,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,w=M+c*(p+1),I=M+1+c*(p+1),C=M+1+c*p;f.push(v,w,C),f.push(w,I,C)}this.setIndex(f),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ay=`#ifdef USE_IRIDESCENCE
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
#endif`,oy=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,_y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vy=`vec3 transformedNormal = objectNormal;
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
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,My=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`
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
}`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Uy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,$y=`struct PhysicalMaterial {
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
}`,qy=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ky=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Qy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,e2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i2=`#if defined( USE_POINTS_UV )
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
#endif`,s2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a2=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o2=`#ifdef USE_MORPHNORMALS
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
#endif`,l2=`#ifdef USE_MORPHTARGETS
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
#endif`,c2=`#ifdef USE_MORPHTARGETS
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
#endif`,h2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m2=`#ifdef USE_NORMALMAP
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
#endif`,g2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L2=`float getShadowMask() {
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
}`,I2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D2=`#ifdef USE_SKINNING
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
#endif`,N2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,F2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q2=`uniform sampler2D t2D;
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,eb=`#define DISTANCE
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
}`,tb=`#define DISTANCE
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`uniform float scale;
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
}`,rb=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define LAMBERT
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
}`,hb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,db=`#define NORMAL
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
}`,fb=`#define NORMAL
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
}`,pb=`#define PHONG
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
}`,mb=`#define PHONG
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
}`,gb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,xb=`#define TOON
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
}`,yb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Sb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,wb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:jx,alphamap_pars_fragment:Zx,alphatest_fragment:Kx,alphatest_pars_fragment:Jx,aomap_fragment:Qx,aomap_pars_fragment:ey,batching_pars_vertex:ty,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:ay,bumpmap_pars_fragment:oy,clipping_planes_fragment:ly,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:hy,clipping_planes_vertex:uy,color_fragment:dy,color_pars_fragment:fy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:_y,defaultnormal_vertex:vy,displacementmap_pars_vertex:xy,displacementmap_vertex:yy,emissivemap_fragment:by,emissivemap_pars_fragment:My,colorspace_fragment:Sy,colorspace_pars_fragment:Ey,envmap_fragment:wy,envmap_common_pars_fragment:Ty,envmap_pars_fragment:Ay,envmap_pars_vertex:Ry,envmap_physical_pars_fragment:zy,envmap_vertex:Cy,fog_vertex:Py,fog_pars_vertex:Ly,fog_fragment:Iy,fog_pars_fragment:Dy,gradientmap_pars_fragment:Ny,lightmap_fragment:Uy,lightmap_pars_fragment:Fy,lights_lambert_fragment:Oy,lights_lambert_pars_fragment:By,lights_pars_begin:ky,lights_toon_fragment:Hy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Gy,lights_phong_pars_fragment:Wy,lights_physical_fragment:Xy,lights_physical_pars_fragment:$y,lights_fragment_begin:qy,lights_fragment_maps:Yy,lights_fragment_end:jy,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:Ky,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:Qy,map_fragment:e2,map_pars_fragment:t2,map_particle_fragment:n2,map_particle_pars_fragment:i2,metalnessmap_fragment:s2,metalnessmap_pars_fragment:r2,morphcolor_vertex:a2,morphnormal_vertex:o2,morphtarget_pars_vertex:l2,morphtarget_vertex:c2,normal_fragment_begin:h2,normal_fragment_maps:u2,normal_pars_fragment:d2,normal_pars_vertex:f2,normal_vertex:p2,normalmap_pars_fragment:m2,clearcoat_normal_fragment_begin:g2,clearcoat_normal_fragment_maps:_2,clearcoat_pars_fragment:v2,iridescence_pars_fragment:x2,opaque_fragment:y2,packing:b2,premultiplied_alpha_fragment:M2,project_vertex:S2,dithering_fragment:E2,dithering_pars_fragment:w2,roughnessmap_fragment:T2,roughnessmap_pars_fragment:A2,shadowmap_pars_fragment:R2,shadowmap_pars_vertex:C2,shadowmap_vertex:P2,shadowmask_pars_fragment:L2,skinbase_vertex:I2,skinning_pars_vertex:D2,skinning_vertex:N2,skinnormal_vertex:U2,specularmap_fragment:F2,specularmap_pars_fragment:O2,tonemapping_fragment:B2,tonemapping_pars_fragment:k2,transmission_fragment:z2,transmission_pars_fragment:H2,uv_pars_fragment:V2,uv_pars_vertex:G2,uv_vertex:W2,worldpos_vertex:X2,background_vert:$2,background_frag:q2,backgroundCube_vert:Y2,backgroundCube_frag:j2,cube_vert:Z2,cube_frag:K2,depth_vert:J2,depth_frag:Q2,distanceRGBA_vert:eb,distanceRGBA_frag:tb,equirect_vert:nb,equirect_frag:ib,linedashed_vert:sb,linedashed_frag:rb,meshbasic_vert:ab,meshbasic_frag:ob,meshlambert_vert:lb,meshlambert_frag:cb,meshmatcap_vert:hb,meshmatcap_frag:ub,meshnormal_vert:db,meshnormal_frag:fb,meshphong_vert:pb,meshphong_frag:mb,meshphysical_vert:gb,meshphysical_frag:_b,meshtoon_vert:vb,meshtoon_frag:xb,points_vert:yb,points_frag:bb,shadow_vert:Mb,shadow_frag:Sb,sprite_vert:Eb,sprite_frag:wb},ue={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fi={basic:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Dn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Dn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Dn([ue.points,ue.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Dn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Dn([ue.common,ue.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Dn([ue.sprite,ue.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Dn([ue.common,ue.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Dn([ue.lights,ue.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Fi.physical={uniforms:Dn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ll={r:0,b:0,g:0};function Tb(t,e,n,i,s,r,a){let o=new Ge(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let M=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?n:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),M=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||M)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),v&&(v.isCubeTexture||v.mapping===xc)?(h===void 0&&(h=new Yt(new mo(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:xa(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(v.colorSpace)!==Nt,(d!==v||u!==v.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Yt(new Bs(2,2),new kt({name:"BackgroundMaterial",uniforms:xa(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Ll,_0(t)),i.buffers.color.setClear(Ll.r,Ll.g,Ll.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function Ab(t,e,n,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function d(D,H,q,Q,Z){let Y=!1;if(a){let ie=_(Q,q,H);c!==ie&&(c=ie,f(c.object)),Y=p(D,Q,q,Z),Y&&M(D,Q,q,Z)}else{let ie=H.wireframe===!0;(c.geometry!==Q.id||c.program!==q.id||c.wireframe!==ie)&&(c.geometry=Q.id,c.program=q.id,c.wireframe=ie,Y=!0)}Z!==null&&n.update(Z,t.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,J(D,H,q,Q),Z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer))}function u(){return i.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function f(D){return i.isWebGL2?t.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?t.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,H,q){let Q=q.wireframe===!0,Z=o[D.id];Z===void 0&&(Z={},o[D.id]=Z);let Y=Z[H.id];Y===void 0&&(Y={},Z[H.id]=Y);let ie=Y[Q];return ie===void 0&&(ie=m(u()),Y[Q]=ie),ie}function m(D){let H=[],q=[],Q=[];for(let Z=0;Z<s;Z++)H[Z]=0,q[Z]=0,Q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:Q,object:D,attributes:{},index:null}}function p(D,H,q,Q){let Z=c.attributes,Y=H.attributes,ie=0,ae=q.getAttributes();for(let we in ae)if(ae[we].location>=0){let te=Z[we],be=Y[we];if(be===void 0&&(we==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),we==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;ie++}return c.attributesNum!==ie||c.index!==Q}function M(D,H,q,Q){let Z={},Y=H.attributes,ie=0,ae=q.getAttributes();for(let we in ae)if(ae[we].location>=0){let te=Y[we];te===void 0&&(we==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),we==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let be={};be.attribute=te,te&&te.data&&(be.data=te.data),Z[we]=be,ie++}c.attributes=Z,c.attributesNum=ie,c.index=Q}function v(){let D=c.newAttributes;for(let H=0,q=D.length;H<q;H++)D[H]=0}function w(D){I(D,0)}function I(D,H){let q=c.newAttributes,Q=c.enabledAttributes,Z=c.attributeDivisors;q[D]=1,Q[D]===0&&(t.enableVertexAttribArray(D),Q[D]=1),Z[D]!==H&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),Z[D]=H)}function C(){let D=c.newAttributes,H=c.enabledAttributes;for(let q=0,Q=H.length;q<Q;q++)H[q]!==D[q]&&(t.disableVertexAttribArray(q),H[q]=0)}function A(D,H,q,Q,Z,Y,ie){ie===!0?t.vertexAttribIPointer(D,H,q,Z,Y):t.vertexAttribPointer(D,H,q,Q,Z,Y)}function J(D,H,q,Q){if(i.isWebGL2===!1&&(D.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=Q.attributes,Y=q.getAttributes(),ie=H.defaultAttributeValues;for(let ae in Y){let we=Y[ae];if(we.location>=0){let $=Z[ae];if($===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let te=$.normalized,be=$.itemSize,Me=n.get($);if(Me===void 0)continue;let Oe=Me.buffer,st=Me.type,ot=Me.bytesPerElement,Ze=i.isWebGL2===!0&&(st===t.INT||st===t.UNSIGNED_INT||$.gpuType===a0);if($.isInterleavedBufferAttribute){let vt=$.data,B=vt.stride,yn=$.offset;if(vt.isInstancedInterleavedBuffer){for(let $e=0;$e<we.locationSize;$e++)I(we.location+$e,vt.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let $e=0;$e<we.locationSize;$e++)w(we.location+$e);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let $e=0;$e<we.locationSize;$e++)A(we.location+$e,be/we.locationSize,st,te,B*ot,(yn+be/we.locationSize*$e)*ot,Ze)}else{if($.isInstancedBufferAttribute){for(let vt=0;vt<we.locationSize;vt++)I(we.location+vt,$.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let vt=0;vt<we.locationSize;vt++)w(we.location+vt);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let vt=0;vt<we.locationSize;vt++)A(we.location+vt,be/we.locationSize,st,te,be*ot,be/we.locationSize*vt*ot,Ze)}}else if(ie!==void 0){let te=ie[ae];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(we.location,te);break;case 3:t.vertexAttrib3fv(we.location,te);break;case 4:t.vertexAttrib4fv(we.location,te);break;default:t.vertexAttrib1fv(we.location,te)}}}}C()}function b(){ne();for(let D in o){let H=o[D];for(let q in H){let Q=H[q];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete H[q]}delete o[D]}}function E(D){if(o[D.id]===void 0)return;let H=o[D.id];for(let q in H){let Q=H[q];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete H[q]}delete o[D.id]}function X(D){for(let H in o){let q=o[H];if(q[D.id]===void 0)continue;let Q=q[D.id];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete q[D.id]}}function ne(){me(),h=!0,c!==l&&(c=l,f(c.object))}function me(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:ne,resetDefaultState:me,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:X,initAttributes:v,enableAttribute:w,disableUnusedAttributes:C}}function Rb(t,e,n,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){t.drawArrays(r,h,d),n.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=t,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),n.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_];n.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Cb(t,e,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",o=n.precision!==void 0?n.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),p=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,w=a||e.has("OES_texture_float"),I=v&&w,C=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:w,floatVertexTextures:I,maxSamples:C}}function Pb(t){let e=this,n=null,i=0,s=!1,r=!1,a=new ss,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=t.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,v=M*4,w=p.clippingState||null;l.value=w,w=h(g,u,v,f);for(let I=0;I!==v;++I)w[I]=n[I];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,w=f;v!==_;++v,w+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Lb(t){let e=new WeakMap;function n(a,o){return o===Du?a.mapping=ga:o===Nu&&(a.mapping=_a),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Du||o===Nu)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wu(l.height/2);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var go=class extends ic{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ha=4,wm=[.125,.215,.35,.446,.526,.582],cr=20,Mu=new go,Tm=new Ge,Su=null,Eu=0,wu=0,or=(1+Math.sqrt(5))/2,ra=1/or,Am=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,or,ra),new P(0,or,-ra),new P(ra,0,or),new P(-ra,0,or),new P(or,ra,0),new P(-or,ra,0)],ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){Su=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,Eu,wu),e.scissorTest=!1,Il(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ga||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ri,format:Ai,colorSpace:ls,depthBuffer:!1},s=Rm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rm(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ib(r)),this._blurMaterial=Db(r,e,n)}return s}_compileMaterial(e){let n=new Yt(this._lodPlanes[0],e);this._renderer.compile(n,Mu)}_sceneToCubeUV(e,n,i,s){let o=new Un(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Tm),h.toneMapping=Is,h.autoClear=!1;let f=new Xn({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),g=new Yt(new mo,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Tm),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Il(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===ga||e.mapping===_a;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Il(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Mu)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Am[(s-1)%Am.length];this._blur(e,s-1,s,r,a)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Yt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let p=[],M=0;for(let A=0;A<cr;++A){let J=A/_,b=Math.exp(-J*J/2);p.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let w=this._sizeLods[s],I=3*w*(s>v-ha?s-v+ha:0),C=4*(this._cubeSize-w);Il(n,I,C,3*w,2*w),l.setRenderTarget(n),l.render(d,Mu)}};function Ib(t){let e=[],n=[],i=[],s=t,r=t-ha+1+wm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-ha?l=wm[a-t+ha-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),v=new Float32Array(m*g*f),w=new Float32Array(p*g*f);for(let C=0;C<f;C++){let A=C%3*2/3-1,J=C>2?0:-1,b=[A,J,0,A+2/3,J,0,A+2/3,J+1,0,A,J,0,A+2/3,J+1,0,A,J+1,0];M.set(b,_*g*C),v.set(u,m*g*C);let E=[C,C,C,C,C,C];w.set(E,p*g*C)}let I=new nn;I.setAttribute("position",new ft(M,_)),I.setAttribute("uv",new ft(v,m)),I.setAttribute("faceIndex",new ft(w,p)),e.push(I),s>ha&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Rm(t,e,n){let i=new Fn(t,e,n);return i.texture.mapping=xc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Il(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Db(t,e,n){let i=new Float32Array(cr),s=new P(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Cm(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Pm(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function Nb(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Du||l===Nu,h=l===ga||l===_a;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return n===null&&(n=new ac(t)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){n===null&&(n=new ac(t));let u=c?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Ub(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fb(t,e,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],t.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],t.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,w=M.length;v<w;v+=3){let I=M[v+0],C=M[v+1],A=M[v+2];u.push(I,C,C,A,A,I)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,w=M.length/3-1;v<w;v+=3){let I=v+0,C=v+1,A=v+2;u.push(I,C,C,A,A,I)}}else return;let m=new(m0(u)?nc:tc)(u,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ob(t,e,n,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){t.drawElements(r,g,o,f*l),n.update(g,r,1)}function d(f,g,_){if(_===0)return;let m,p;if(s)m=t,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,_),n.update(g,r,_)}function u(f,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,_);let p=0;for(let M=0;M<_;M++)p+=g[M];n.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Bb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function kb(t,e){return t[0]-e[0]}function zb(t,e){return Math.abs(e[1])-Math.abs(t[1])}function Hb(t,e,n){let i={},s=new Float32Array(8),r=new WeakMap,a=new Sn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let D=function(){ne.dispose(),r.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],J=0;M===!0&&(J=1),v===!0&&(J=2),w===!0&&(J=3);let b=h.attributes.position.count*J,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let X=new Float32Array(b*E*4*g),ne=new Kl(X,b,E,g);ne.type=Ls,ne.needsUpdate=!0;let me=J*4;for(let H=0;H<g;H++){let q=I[H],Q=C[H],Z=A[H],Y=b*E*4*H;for(let ie=0;ie<q.count;ie++){let ae=ie*me;M===!0&&(a.fromBufferAttribute(q,ie),X[Y+ae+0]=a.x,X[Y+ae+1]=a.y,X[Y+ae+2]=a.z,X[Y+ae+3]=0),v===!0&&(a.fromBufferAttribute(Q,ie),X[Y+ae+4]=a.x,X[Y+ae+5]=a.y,X[Y+ae+6]=a.z,X[Y+ae+7]=0),w===!0&&(a.fromBufferAttribute(Z,ie),X[Y+ae+8]=a.x,X[Y+ae+9]=a.y,X[Y+ae+10]=a.z,X[Y+ae+11]=Z.itemSize===4?a.w:1)}}_={count:g,texture:ne,size:new pe(b,E)},r.set(h,_),h.addEventListener("dispose",D)}let m=0;for(let M=0;M<u.length;M++)m+=u[M];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(t,"morphTargetBaseInfluence",p),d.getUniforms().setValue(t,"morphTargetInfluences",u),d.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),d.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[h.id]=g}for(let v=0;v<f;v++){let w=g[v];w[0]=v,w[1]=u[v]}g.sort(zb);for(let v=0;v<8;v++)v<f&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(kb);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let w=o[v],I=w[0],C=w[1];I!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+v)!==_[I]&&h.setAttribute("morphTarget"+v,_[I]),m&&h.getAttribute("morphNormal"+v)!==m[I]&&h.setAttribute("morphNormal"+v,m[I]),s[v]=C,p+=C):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let M=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(t,"morphTargetBaseInfluence",M),d.getUniforms().setValue(t,"morphTargetInfluences",s)}}return{update:l}}function Vb(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var oc=class extends ni{constructor(e,n,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:dr,h!==dr&&h!==va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===dr&&(i=Ps),i===void 0&&h===va&&(i=ur),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},x0=new ni,y0=new oc(1,1);y0.compareFunction=p0;var b0=new Kl,M0=new Vu,S0=new sc,Lm=[],Im=[],Dm=new Float32Array(16),Nm=new Float32Array(9),Um=new Float32Array(4);function Ma(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function un(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function dn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Mc(t,e){let n=Im[e];n===void 0&&(n=new Int32Array(e),Im[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Gb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Wb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2fv(this.addr,e),dn(n,e)}}function Xb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(un(n,e))return;t.uniform3fv(this.addr,e),dn(n,e)}}function $b(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4fv(this.addr,e),dn(n,e)}}function qb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),dn(n,e)}else{if(un(n,i))return;Um.set(i),t.uniformMatrix2fv(this.addr,!1,Um),dn(n,i)}}function Yb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),dn(n,e)}else{if(un(n,i))return;Nm.set(i),t.uniformMatrix3fv(this.addr,!1,Nm),dn(n,i)}}function jb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),dn(n,e)}else{if(un(n,i))return;Dm.set(i),t.uniformMatrix4fv(this.addr,!1,Dm),dn(n,i)}}function Zb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Kb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2iv(this.addr,e),dn(n,e)}}function Jb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(un(n,e))return;t.uniform3iv(this.addr,e),dn(n,e)}}function Qb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4iv(this.addr,e),dn(n,e)}}function eM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2uiv(this.addr,e),dn(n,e)}}function nM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(un(n,e))return;t.uniform3uiv(this.addr,e),dn(n,e)}}function iM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4uiv(this.addr,e),dn(n,e)}}function sM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r=this.type===t.SAMPLER_2D_SHADOW?y0:x0;n.setTexture2D(e||r,s)}function rM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||M0,s)}function aM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||S0,s)}function oM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||b0,s)}function lM(t){switch(t){case 5126:return Gb;case 35664:return Wb;case 35665:return Xb;case 35666:return $b;case 35674:return qb;case 35675:return Yb;case 35676:return jb;case 5124:case 35670:return Zb;case 35667:case 35671:return Kb;case 35668:case 35672:return Jb;case 35669:case 35673:return Qb;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}function cM(t,e){t.uniform1fv(this.addr,e)}function hM(t,e){let n=Ma(e,this.size,2);t.uniform2fv(this.addr,n)}function uM(t,e){let n=Ma(e,this.size,3);t.uniform3fv(this.addr,n)}function dM(t,e){let n=Ma(e,this.size,4);t.uniform4fv(this.addr,n)}function fM(t,e){let n=Ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function pM(t,e){let n=Ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mM(t,e){let n=Ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gM(t,e){t.uniform1iv(this.addr,e)}function _M(t,e){t.uniform2iv(this.addr,e)}function vM(t,e){t.uniform3iv(this.addr,e)}function xM(t,e){t.uniform4iv(this.addr,e)}function yM(t,e){t.uniform1uiv(this.addr,e)}function bM(t,e){t.uniform2uiv(this.addr,e)}function MM(t,e){t.uniform3uiv(this.addr,e)}function SM(t,e){t.uniform4uiv(this.addr,e)}function EM(t,e,n){let i=this.cache,s=e.length,r=Mc(n,s);un(i,r)||(t.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||x0,r[a])}function wM(t,e,n){let i=this.cache,s=e.length,r=Mc(n,s);un(i,r)||(t.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||M0,r[a])}function TM(t,e,n){let i=this.cache,s=e.length,r=Mc(n,s);un(i,r)||(t.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||S0,r[a])}function AM(t,e,n){let i=this.cache,s=e.length,r=Mc(n,s);un(i,r)||(t.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||b0,r[a])}function RM(t){switch(t){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return _M;case 35668:case 35672:return vM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return bM;case 36295:return MM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}var Xu=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=lM(n.type)}},$u=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=RM(n.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Fm(t,e){t.seq.push(e),t.map[e.id]=e}function CM(t,e,n){let i=t.name,s=i.length;for(Tu.lastIndex=0;;){let r=Tu.exec(i),a=Tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fm(n,c===void 0?new Xu(o,t,e):new $u(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new qu(o),Fm(n,d)),n=d}}}var ma=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);CM(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function Om(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var PM=37297,LM=0;function IM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function DM(t){let e=Tt.getPrimaries(Tt.workingColorSpace),n=Tt.getPrimaries(t),i;switch(e===n?i="":e===ql&&n===$l?i="LinearDisplayP3ToLinearSRGB":e===$l&&n===ql&&(i="LinearSRGBToLinearDisplayP3"),t){case ls:case yc:return[i,"LinearTransferOETF"];case Wt:case Ad:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Bm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+IM(t.getShaderSource(e),a)}else return s}function NM(t,e){let n=DM(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function UM(t,e){let n;switch(e){case Md:n="Linear";break;case Sd:n="Reinhard";break;case Ed:n="OptimizedCineon";break;case Ao:n="ACESFilmic";break;case wd:n="AgX";break;case sx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function FM(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ua).join(`
`)}function OM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ua).join(`
`)}function BM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function kM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ua(t){return t!==""}function km(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(t){return t.replace(zM,VM)}var HM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function VM(t,e){let n=dt[e];if(n===void 0){let i=HM.get(e);if(i!==void 0)n=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yu(n)}var GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(t){return t.replace(GM,WM)}function WM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function XM(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===i0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Iv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function $M(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ga:case _a:e="ENVMAP_TYPE_CUBE";break;case xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qM(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===_a&&(e="ENVMAP_MODE_REFRACTION"),e}function YM(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case s0:e="ENVMAP_BLENDING_MULTIPLY";break;case nx:e="ENVMAP_BLENDING_MIX";break;case ix:e="ENVMAP_BLENDING_ADD";break}return e}function jM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ZM(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=XM(n),c=$M(n),h=qM(n),d=YM(n),u=jM(n),f=n.isWebGL2?"":FM(n),g=OM(n),_=BM(r),m=s.createProgram(),p,M,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ua).join(`
`),p.length>0&&(p+=`
`),M=[f,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ua).join(`
`),M.length>0&&(M+=`
`)):(p=[Vm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),M=[f,Vm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Is?"#define TONE_MAPPING":"",n.toneMapping!==Is?dt.tonemapping_pars_fragment:"",n.toneMapping!==Is?UM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,NM("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ua).join(`
`)),a=Yu(a),a=km(a,n),a=zm(a,n),o=Yu(o),o=km(o,n),o=zm(o,n),a=Hm(a),o=Hm(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===om?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=v+p+a,I=v+M+o,C=Om(s,s.VERTEX_SHADER,w),A=Om(s,s.FRAGMENT_SHADER,I);s.attachShader(m,C),s.attachShader(m,A),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function J(ne){if(t.debug.checkShaderErrors){let me=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(A).trim(),q=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,m,C,A);else{let Z=Bm(s,C,"vertex"),Y=Bm(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+me+`
`+Z+`
`+Y)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(D===""||H==="")&&(Q=!1);Q&&(ne.diagnostics={runnable:q,programLog:me,vertexShader:{log:D,prefix:p},fragmentShader:{log:H,prefix:M}})}s.deleteShader(C),s.deleteShader(A),b=new ma(s,m),E=kM(s,m)}let b;this.getUniforms=function(){return b===void 0&&J(this),b};let E;this.getAttributes=function(){return E===void 0&&J(this),E};let X=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(m,PM)),X},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=LM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=A,this}var KM=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Zu(e),n.set(e,i)),i}},Zu=class{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}};function JM(t,e,n,i,s,r,a){let o=new ec,l=new ju,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function m(b,E,X,ne,me){let D=ne.fog,H=me.geometry,q=b.isMeshStandardMaterial?ne.environment:null,Q=(b.isMeshStandardMaterial?n:e).get(b.envMap||q),Z=Q&&Q.mapping===xc?Q.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=ie!==void 0?ie.length:0,we=0;H.morphAttributes.position!==void 0&&(we=1),H.morphAttributes.normal!==void 0&&(we=2),H.morphAttributes.color!==void 0&&(we=3);let $,te,be,Me;if(Y){let bn=Fi[Y];$=bn.vertexShader,te=bn.fragmentShader}else $=b.vertexShader,te=b.fragmentShader,l.update(b),be=l.getVertexShaderID(b),Me=l.getFragmentShaderID(b);let Oe=t.getRenderTarget(),st=me.isInstancedMesh===!0,ot=me.isBatchedMesh===!0,Ze=!!b.map,vt=!!b.matcap,B=!!Q,yn=!!b.aoMap,$e=!!b.lightMap,rt=!!b.bumpMap,Ue=!!b.normalMap,Ft=!!b.displacementMap,ht=!!b.emissiveMap,S=!!b.metalnessMap,x=!!b.roughnessMap,F=b.anisotropy>0,se=b.clearcoat>0,j=b.iridescence>0,K=b.sheen>0,Ae=b.transmission>0,ce=F&&!!b.anisotropyMap,de=se&&!!b.clearcoatMap,qe=se&&!!b.clearcoatNormalMap,at=se&&!!b.clearcoatRoughnessMap,ee=j&&!!b.iridescenceMap,Mt=j&&!!b.iridescenceThicknessMap,Je=K&&!!b.sheenColorMap,tt=K&&!!b.sheenRoughnessMap,He=!!b.specularMap,xe=!!b.specularColorMap,ut=!!b.specularIntensityMap,yt=Ae&&!!b.transmissionMap,Ot=Ae&&!!b.thicknessMap,nt=!!b.gradientMap,re=!!b.alphaMap,R=b.alphaTest>0,_e=!!b.alphaHash,ge=!!b.extensions,Qe=!!H.attributes.uv1,Xe=!!H.attributes.uv2,Rt=!!H.attributes.uv3,Se=Is;return b.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Se=t.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:$,fragmentShader:te,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ot,instancing:st,instancingColor:st&&me.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Oe===null?t.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ls,map:Ze,matcap:vt,envMap:B,envMapMode:B&&Q.mapping,envMapCubeUVHeight:Z,aoMap:yn,lightMap:$e,bumpMap:rt,normalMap:Ue,displacementMap:u&&Ft,emissiveMap:ht,normalMapObjectSpace:Ue&&b.normalMapType===_x,normalMapTangentSpace:Ue&&b.normalMapType===gx,metalnessMap:S,roughnessMap:x,anisotropy:F,anisotropyMap:ce,clearcoat:se,clearcoatMap:de,clearcoatNormalMap:qe,clearcoatRoughnessMap:at,iridescence:j,iridescenceMap:ee,iridescenceThicknessMap:Mt,sheen:K,sheenColorMap:Je,sheenRoughnessMap:tt,specularMap:He,specularColorMap:xe,specularIntensityMap:ut,transmission:Ae,transmissionMap:yt,thicknessMap:Ot,gradientMap:nt,opaque:b.transparent===!1&&b.blending===fa,alphaMap:re,alphaTest:R,alphaHash:_e,combine:b.combine,mapUv:Ze&&_(b.map.channel),aoMapUv:yn&&_(b.aoMap.channel),lightMapUv:$e&&_(b.lightMap.channel),bumpMapUv:rt&&_(b.bumpMap.channel),normalMapUv:Ue&&_(b.normalMap.channel),displacementMapUv:Ft&&_(b.displacementMap.channel),emissiveMapUv:ht&&_(b.emissiveMap.channel),metalnessMapUv:S&&_(b.metalnessMap.channel),roughnessMapUv:x&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:de&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:xe&&_(b.specularColorMap.channel),specularIntensityMapUv:ut&&_(b.specularIntensityMap.channel),transmissionMapUv:yt&&_(b.transmissionMap.channel),thicknessMapUv:Ot&&_(b.thicknessMap.channel),alphaMapUv:re&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ue||F),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Qe,vertexUv2s:Xe,vertexUv3s:Rt,pointsUvs:me.isPoints===!0&&!!H.attributes.uv&&(Ze||re),fog:!!D,useFog:b.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:me.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:we,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&X.length>0,shadowMapType:t.shadowMap.type,toneMapping:Se,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Nt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ge&&b.extensions.derivatives===!0,extensionFragDepth:ge&&b.extensions.fragDepth===!0,extensionDrawBuffers:ge&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let X in b.defines)E.push(X),E.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(M(E,b),v(E,b),E.push(t.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function M(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function w(b){let E=g[b.type],X;if(E){let ne=Fi[E];X=Hs.clone(ne.uniforms)}else X=b.uniforms;return X}function I(b,E){let X;for(let ne=0,me=c.length;ne<me;ne++){let D=c[ne];if(D.cacheKey===E){X=D,++X.usedTimes;break}}return X===void 0&&(X=new ZM(t,E,b,r),c.push(X)),X}function C(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function A(b){l.remove(b)}function J(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:I,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:J}}function QM(){let t=new WeakMap;function e(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function n(r){t.delete(r)}function i(r,a,o){t.get(r)[a]=o}function s(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:s}}function eS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Gm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Wm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d,u,f,g,_,m){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},t[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,u,f,g,_,m){let p=a(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(d,u,f,g,_,m){let p=a(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(d,u){n.length>1&&n.sort(d||eS),i.length>1&&i.sort(u||Gm),s.length>1&&s.sort(u||Gm)}function h(){for(let d=e,u=t.length;d<u;d++){let f=t[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function tS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Wm,t.set(i,[a])):s>=r.length?(a=new Wm,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function nS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new P,color:new Ge};break;case"SpotLight":n={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function iS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var sS=0;function rS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function aS(t,e){let n=new nS,i=iS(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new cn,o=new cn;function l(h,d){let u=0,f=0,g=0;for(let ne=0;ne<9;ne++)s.probe[ne].set(0,0,0);let _=0,m=0,p=0,M=0,v=0,w=0,I=0,C=0,A=0,J=0,b=0;h.sort(rS);let E=d===!0?Math.PI:1;for(let ne=0,me=h.length;ne<me;ne++){let D=h[ne],H=D.color,q=D.intensity,Q=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*q*E,f+=H.g*q*E,g+=H.b*q*E;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(D.sh.coefficients[Y],q);b++}else if(D.isDirectionalLight){let Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let ie=D.shadow,ae=i.get(D);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,s.directionalShadow[_]=ae,s.directionalShadowMap[_]=Z,s.directionalShadowMatrix[_]=D.shadow.matrix,w++}s.directional[_]=Y,_++}else if(D.isSpotLight){let Y=n.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(H).multiplyScalar(q*E),Y.distance=Q,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,s.spot[p]=Y;let ie=D.shadow;if(D.map&&(s.spotLightMap[A]=D.map,A++,ie.updateMatrices(D),D.castShadow&&J++),s.spotLightMatrix[p]=ie.matrix,D.castShadow){let ae=i.get(D);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,s.spotShadow[p]=ae,s.spotShadowMap[p]=Z,C++}p++}else if(D.isRectAreaLight){let Y=n.get(D);Y.color.copy(H).multiplyScalar(q),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),s.rectArea[M]=Y,M++}else if(D.isPointLight){let Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*E),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ie=D.shadow,ae=i.get(D);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,ae.shadowCameraNear=ie.camera.near,ae.shadowCameraFar=ie.camera.far,s.pointShadow[m]=ae,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=D.shadow.matrix,I++}s.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=n.get(D);Y.skyColor.copy(D.color).multiplyScalar(q*E),Y.groundColor.copy(D.groundColor).multiplyScalar(q*E),s.hemi[v]=Y,v++}}M>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let X=s.hash;(X.directionalLength!==_||X.pointLength!==m||X.spotLength!==p||X.rectAreaLength!==M||X.hemiLength!==v||X.numDirectionalShadows!==w||X.numPointShadows!==I||X.numSpotShadows!==C||X.numSpotMaps!==A||X.numLightProbes!==b)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=M,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=C+A-J,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=b,X.directionalLength=_,X.pointLength=m,X.spotLength=p,X.rectAreaLength=M,X.hemiLength=v,X.numDirectionalShadows=w,X.numPointShadows=I,X.numSpotShadows=C,X.numSpotMaps=A,X.numLightProbes=b,s.version=sS++)}function c(h,d){let u=0,f=0,g=0,_=0,m=0,p=d.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let w=h[M];if(w.isDirectionalLight){let I=s.directional[u];I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),u++}else if(w.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let I=s.rectArea[_];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),o.identity(),a.copy(w.matrixWorld),a.premultiply(p),o.extractRotation(a),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let I=s.point[f];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let I=s.hemi[m];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Xm(t,e){let n=new aS(t,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){n.setup(i,d)}function c(d){n.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function oS(t,e){let n=new WeakMap;function i(r,a=0){let o=n.get(r),l;return o===void 0?(l=new Xm(t,e),n.set(r,[l])):a>=o.length?(l=new Xm(t,e),o.push(l)):l=o[a],l}function s(){n=new WeakMap}return{get:i,dispose:s}}var Ku=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=px,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ju=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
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
}`;function hS(t,e,n){let i=new rc,s=new pe,r=new pe,a=new Sn,o=new Ku({depthPacking:mx}),l=new Ju,c={},h=n.maxTextureSize,d={[Ns]:Wn,[Wn]:Ns,[Gn]:Gn},u=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:lS,fragmentShader:cS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i0;let p=this.type;this.render=function(C,A,J){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=t.getRenderTarget(),E=t.getActiveCubeFace(),X=t.getActiveMipmapLevel(),ne=t.state;ne.setBlending(Bi),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let me=p!==is&&this.type===is,D=p===is&&this.type!==is;for(let H=0,q=C.length;H<q;H++){let Q=C[H],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let Y=Z.getFrameExtents();if(s.multiply(Y),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,Z.mapSize.y=r.y)),Z.map===null||me===!0||D===!0){let ae=this.type!==is?{minFilter:Nn,magFilter:Nn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Fn(s.x,s.y,ae),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let ie=Z.getViewportCount();for(let ae=0;ae<ie;ae++){let we=Z.getViewport(ae);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),ne.viewport(a),Z.updateMatrices(Q,ae),i=Z.getFrustum(),w(A,J,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===is&&M(Z,J),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(b,E,X)};function M(C,A){let J=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(A,null,J,u,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(A,null,J,f,_,null)}function v(C,A,J,b){let E=null,X=J.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(X!==void 0)E=X;else if(E=J.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let ne=E.uuid,me=A.uuid,D=c[ne];D===void 0&&(D={},c[ne]=D);let H=D[me];H===void 0&&(H=E.clone(),D[me]=H,A.addEventListener("dispose",I)),E=H}if(E.visible=A.visible,E.wireframe=A.wireframe,b===is?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:d[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,J.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let ne=t.properties.get(E);ne.light=J}return E}function w(C,A,J,b,E){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===is)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld);let me=e.update(C),D=C.material;if(Array.isArray(D)){let H=me.groups;for(let q=0,Q=H.length;q<Q;q++){let Z=H[q],Y=D[Z.materialIndex];if(Y&&Y.visible){let ie=v(C,Y,b,E);C.onBeforeShadow(t,C,A,J,me,ie,Z),t.renderBufferDirect(J,null,me,ie,C,Z),C.onAfterShadow(t,C,A,J,me,ie,Z)}}}else if(D.visible){let H=v(C,D,b,E);C.onBeforeShadow(t,C,A,J,me,H,null),t.renderBufferDirect(J,null,me,H,C,null),C.onAfterShadow(t,C,A,J,me,H,null)}}let ne=C.children;for(let me=0,D=ne.length;me<D;me++)w(ne[me],A,J,b,E)}function I(C){C.target.removeEventListener("dispose",I);for(let J in c){let b=c[J],E=C.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function uS(t,e,n){let i=n.isWebGL2;function s(){let R=!1,_e=new Sn,ge=null,Qe=new Sn(0,0,0,0);return{setMask:function(Xe){ge!==Xe&&!R&&(t.colorMask(Xe,Xe,Xe,Xe),ge=Xe)},setLocked:function(Xe){R=Xe},setClear:function(Xe,Rt,Se,en,bn){bn===!0&&(Xe*=en,Rt*=en,Se*=en),_e.set(Xe,Rt,Se,en),Qe.equals(_e)===!1&&(t.clearColor(Xe,Rt,Se,en),Qe.copy(_e))},reset:function(){R=!1,ge=null,Qe.set(-1,0,0,0)}}}function r(){let R=!1,_e=null,ge=null,Qe=null;return{setTest:function(Xe){Xe?ot(t.DEPTH_TEST):Ze(t.DEPTH_TEST)},setMask:function(Xe){_e!==Xe&&!R&&(t.depthMask(Xe),_e=Xe)},setFunc:function(Xe){if(ge!==Xe){switch(Xe){case jv:t.depthFunc(t.NEVER);break;case Zv:t.depthFunc(t.ALWAYS);break;case Kv:t.depthFunc(t.LESS);break;case Vl:t.depthFunc(t.LEQUAL);break;case Jv:t.depthFunc(t.EQUAL);break;case Qv:t.depthFunc(t.GEQUAL);break;case ex:t.depthFunc(t.GREATER);break;case tx:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ge=Xe}},setLocked:function(Xe){R=Xe},setClear:function(Xe){Qe!==Xe&&(t.clearDepth(Xe),Qe=Xe)},reset:function(){R=!1,_e=null,ge=null,Qe=null}}}function a(){let R=!1,_e=null,ge=null,Qe=null,Xe=null,Rt=null,Se=null,en=null,bn=null;return{setTest:function(Ct){R||(Ct?ot(t.STENCIL_TEST):Ze(t.STENCIL_TEST))},setMask:function(Ct){_e!==Ct&&!R&&(t.stencilMask(Ct),_e=Ct)},setFunc:function(Ct,Mn,ci){(ge!==Ct||Qe!==Mn||Xe!==ci)&&(t.stencilFunc(Ct,Mn,ci),ge=Ct,Qe=Mn,Xe=ci)},setOp:function(Ct,Mn,ci){(Rt!==Ct||Se!==Mn||en!==ci)&&(t.stencilOp(Ct,Mn,ci),Rt=Ct,Se=Mn,en=ci)},setLocked:function(Ct){R=Ct},setClear:function(Ct){bn!==Ct&&(t.clearStencil(Ct),bn=Ct)},reset:function(){R=!1,_e=null,ge=null,Qe=null,Xe=null,Rt=null,Se=null,en=null,bn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,_=[],m=null,p=!1,M=null,v=null,w=null,I=null,C=null,A=null,J=null,b=new Ge(0,0,0),E=0,X=!1,ne=null,me=null,D=null,H=null,q=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Y=0,ie=t.getParameter(t.VERSION);ie.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Z=Y>=1):ie.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Z=Y>=2);let ae=null,we={},$=t.getParameter(t.SCISSOR_BOX),te=t.getParameter(t.VIEWPORT),be=new Sn().fromArray($),Me=new Sn().fromArray(te);function Oe(R,_e,ge,Qe){let Xe=new Uint8Array(4),Rt=t.createTexture();t.bindTexture(R,Rt),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Se=0;Se<ge;Se++)i&&(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)?t.texImage3D(_e,0,t.RGBA,1,1,Qe,0,t.RGBA,t.UNSIGNED_BYTE,Xe):t.texImage2D(_e+Se,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Xe);return Rt}let st={};st[t.TEXTURE_2D]=Oe(t.TEXTURE_2D,t.TEXTURE_2D,1),st[t.TEXTURE_CUBE_MAP]=Oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(st[t.TEXTURE_2D_ARRAY]=Oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),st[t.TEXTURE_3D]=Oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ot(t.DEPTH_TEST),l.setFunc(Vl),ht(!1),S(Tp),ot(t.CULL_FACE),Ue(Bi);function ot(R){u[R]!==!0&&(t.enable(R),u[R]=!0)}function Ze(R){u[R]!==!1&&(t.disable(R),u[R]=!1)}function vt(R,_e){return f[R]!==_e?(t.bindFramebuffer(R,_e),f[R]=_e,i&&(R===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=_e),R===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=_e)),!0):!1}function B(R,_e){let ge=_,Qe=!1;if(R)if(ge=g.get(_e),ge===void 0&&(ge=[],g.set(_e,ge)),R.isWebGLMultipleRenderTargets){let Xe=R.texture;if(ge.length!==Xe.length||ge[0]!==t.COLOR_ATTACHMENT0){for(let Rt=0,Se=Xe.length;Rt<Se;Rt++)ge[Rt]=t.COLOR_ATTACHMENT0+Rt;ge.length=Xe.length,Qe=!0}}else ge[0]!==t.COLOR_ATTACHMENT0&&(ge[0]=t.COLOR_ATTACHMENT0,Qe=!0);else ge[0]!==t.BACK&&(ge[0]=t.BACK,Qe=!0);Qe&&(n.isWebGL2?t.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function yn(R){return m!==R?(t.useProgram(R),m=R,!0):!1}let $e={[lr]:t.FUNC_ADD,[Nv]:t.FUNC_SUBTRACT,[Uv]:t.FUNC_REVERSE_SUBTRACT};if(i)$e[Cp]=t.MIN,$e[Pp]=t.MAX;else{let R=e.get("EXT_blend_minmax");R!==null&&($e[Cp]=R.MIN_EXT,$e[Pp]=R.MAX_EXT)}let rt={[Fv]:t.ZERO,[Ov]:t.ONE,[Bv]:t.SRC_COLOR,[Lu]:t.SRC_ALPHA,[Wv]:t.SRC_ALPHA_SATURATE,[Vv]:t.DST_COLOR,[zv]:t.DST_ALPHA,[kv]:t.ONE_MINUS_SRC_COLOR,[Iu]:t.ONE_MINUS_SRC_ALPHA,[Gv]:t.ONE_MINUS_DST_COLOR,[Hv]:t.ONE_MINUS_DST_ALPHA,[Xv]:t.CONSTANT_COLOR,[$v]:t.ONE_MINUS_CONSTANT_COLOR,[qv]:t.CONSTANT_ALPHA,[Yv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ue(R,_e,ge,Qe,Xe,Rt,Se,en,bn,Ct){if(R===Bi){p===!0&&(Ze(t.BLEND),p=!1);return}if(p===!1&&(ot(t.BLEND),p=!0),R!==Dv){if(R!==M||Ct!==X){if((v!==lr||C!==lr)&&(t.blendEquation(t.FUNC_ADD),v=lr,C=lr),Ct)switch(R){case fa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hn:t.blendFunc(t.ONE,t.ONE);break;case Ap:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Rp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case fa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hn:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Ap:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Rp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}w=null,I=null,A=null,J=null,b.set(0,0,0),E=0,M=R,X=Ct}return}Xe=Xe||_e,Rt=Rt||ge,Se=Se||Qe,(_e!==v||Xe!==C)&&(t.blendEquationSeparate($e[_e],$e[Xe]),v=_e,C=Xe),(ge!==w||Qe!==I||Rt!==A||Se!==J)&&(t.blendFuncSeparate(rt[ge],rt[Qe],rt[Rt],rt[Se]),w=ge,I=Qe,A=Rt,J=Se),(en.equals(b)===!1||bn!==E)&&(t.blendColor(en.r,en.g,en.b,bn),b.copy(en),E=bn),M=R,X=!1}function Ft(R,_e){R.side===Gn?Ze(t.CULL_FACE):ot(t.CULL_FACE);let ge=R.side===Wn;_e&&(ge=!ge),ht(ge),R.blending===fa&&R.transparent===!1?Ue(Bi):Ue(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),l.setFunc(R.depthFunc),l.setTest(R.depthTest),l.setMask(R.depthWrite),o.setMask(R.colorWrite);let Qe=R.stencilWrite;c.setTest(Qe),Qe&&(c.setMask(R.stencilWriteMask),c.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),c.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),F(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ot(t.SAMPLE_ALPHA_TO_COVERAGE):Ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function ht(R){ne!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),ne=R)}function S(R){R!==Pv?(ot(t.CULL_FACE),R!==me&&(R===Tp?t.cullFace(t.BACK):R===Lv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ze(t.CULL_FACE),me=R}function x(R){R!==D&&(Z&&t.lineWidth(R),D=R)}function F(R,_e,ge){R?(ot(t.POLYGON_OFFSET_FILL),(H!==_e||q!==ge)&&(t.polygonOffset(_e,ge),H=_e,q=ge)):Ze(t.POLYGON_OFFSET_FILL)}function se(R){R?ot(t.SCISSOR_TEST):Ze(t.SCISSOR_TEST)}function j(R){R===void 0&&(R=t.TEXTURE0+Q-1),ae!==R&&(t.activeTexture(R),ae=R)}function K(R,_e,ge){ge===void 0&&(ae===null?ge=t.TEXTURE0+Q-1:ge=ae);let Qe=we[ge];Qe===void 0&&(Qe={type:void 0,texture:void 0},we[ge]=Qe),(Qe.type!==R||Qe.texture!==_e)&&(ae!==ge&&(t.activeTexture(ge),ae=ge),t.bindTexture(R,_e||st[R]),Qe.type=R,Qe.texture=_e)}function Ae(){let R=we[ae];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ce(){try{t.compressedTexImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{t.compressedTexImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function qe(){try{t.texSubImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{t.texSubImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Je(){try{t.texStorage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{t.texStorage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function He(){try{t.texImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{t.texImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ut(R){be.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),be.copy(R))}function yt(R){Me.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),Me.copy(R))}function Ot(R,_e){let ge=d.get(_e);ge===void 0&&(ge=new WeakMap,d.set(_e,ge));let Qe=ge.get(R);Qe===void 0&&(Qe=t.getUniformBlockIndex(_e,R.name),ge.set(R,Qe))}function nt(R,_e){let Qe=d.get(_e).get(R);h.get(_e)!==Qe&&(t.uniformBlockBinding(_e,Qe,R.__bindingPointIndex),h.set(_e,Qe))}function re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},ae=null,we={},f={},g=new WeakMap,_=[],m=null,p=!1,M=null,v=null,w=null,I=null,C=null,A=null,J=null,b=new Ge(0,0,0),E=0,X=!1,ne=null,me=null,D=null,H=null,q=null,be.set(0,0,t.canvas.width,t.canvas.height),Me.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ot,disable:Ze,bindFramebuffer:vt,drawBuffers:B,useProgram:yn,setBlending:Ue,setMaterial:Ft,setFlipSided:ht,setCullFace:S,setLineWidth:x,setPolygonOffset:F,setScissorTest:se,activeTexture:j,bindTexture:K,unbindTexture:Ae,compressedTexImage2D:ce,compressedTexImage3D:de,texImage2D:He,texImage3D:xe,updateUBOMapping:Ot,uniformBlockBinding:nt,texStorage2D:Je,texStorage3D:tt,texSubImage2D:qe,texSubImage3D:at,compressedTexSubImage2D:ee,compressedTexSubImage3D:Mt,scissor:ut,viewport:yt,reset:re}}function dS(t,e,n,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return f?new OffscreenCanvas(S,x):po("canvas")}function _(S,x,F,se){let j=1;if((S.width>se||S.height>se)&&(j=se/Math.max(S.width,S.height)),j<1||x===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let K=x?zu:Math.floor,Ae=K(j*S.width),ce=K(j*S.height);d===void 0&&(d=g(Ae,ce));let de=F?g(Ae,ce):d;return de.width=Ae,de.height=ce,de.getContext("2d").drawImage(S,0,0,Ae,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Ae+"x"+ce+")."),de}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function m(S){return lm(S.width)&&lm(S.height)}function p(S){return o?!1:S.wrapS!==ti||S.wrapT!==ti||S.minFilter!==Nn&&S.minFilter!==di}function M(S,x){return S.generateMipmaps&&x&&S.minFilter!==Nn&&S.minFilter!==di}function v(S){t.generateMipmap(S)}function w(S,x,F,se,j=!1){if(o===!1)return x;if(S!==null){if(t[S]!==void 0)return t[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=x;if(x===t.RED&&(F===t.FLOAT&&(K=t.R32F),F===t.HALF_FLOAT&&(K=t.R16F),F===t.UNSIGNED_BYTE&&(K=t.R8)),x===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.R8UI),F===t.UNSIGNED_SHORT&&(K=t.R16UI),F===t.UNSIGNED_INT&&(K=t.R32UI),F===t.BYTE&&(K=t.R8I),F===t.SHORT&&(K=t.R16I),F===t.INT&&(K=t.R32I)),x===t.RG&&(F===t.FLOAT&&(K=t.RG32F),F===t.HALF_FLOAT&&(K=t.RG16F),F===t.UNSIGNED_BYTE&&(K=t.RG8)),x===t.RGBA){let Ae=j?Xl:Tt.getTransfer(se);F===t.FLOAT&&(K=t.RGBA32F),F===t.HALF_FLOAT&&(K=t.RGBA16F),F===t.UNSIGNED_BYTE&&(K=Ae===Nt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function I(S,x,F){return M(S,F)===!0||S.isFramebufferTexture&&S.minFilter!==Nn&&S.minFilter!==di?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function C(S){return S===Nn||S===Lp||S===Zh?t.NEAREST:t.LINEAR}function A(S){let x=S.target;x.removeEventListener("dispose",A),b(x),x.isVideoTexture&&h.delete(x)}function J(S){let x=S.target;x.removeEventListener("dispose",J),X(x)}function b(S){let x=i.get(S);if(x.__webglInit===void 0)return;let F=S.source,se=u.get(F);if(se){let j=se[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(S),Object.keys(se).length===0&&u.delete(F)}i.remove(S)}function E(S){let x=i.get(S);t.deleteTexture(x.__webglTexture);let F=S.source,se=u.get(F);delete se[x.__cacheKey],a.memory.textures--}function X(S){let x=S.texture,F=i.get(S),se=i.get(x);if(se.__webglTexture!==void 0&&(t.deleteTexture(se.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(F.__webglFramebuffer[j]))for(let K=0;K<F.__webglFramebuffer[j].length;K++)t.deleteFramebuffer(F.__webglFramebuffer[j][K]);else t.deleteFramebuffer(F.__webglFramebuffer[j]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[j])}else{if(Array.isArray(F.__webglFramebuffer))for(let j=0;j<F.__webglFramebuffer.length;j++)t.deleteFramebuffer(F.__webglFramebuffer[j]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let j=0;j<F.__webglColorRenderbuffer.length;j++)F.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[j]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let j=0,K=x.length;j<K;j++){let Ae=i.get(x[j]);Ae.__webglTexture&&(t.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(x[j])}i.remove(x),i.remove(S)}let ne=0;function me(){ne=0}function D(){let S=ne;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),ne+=1,S}function H(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function q(S,x){let F=i.get(S);if(S.isVideoTexture&&Ft(S),S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){let se=S.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(F,S,x);return}}n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+x)}function Q(S,x){let F=i.get(S);if(S.version>0&&F.__version!==S.version){be(F,S,x);return}n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+x)}function Z(S,x){let F=i.get(S);if(S.version>0&&F.__version!==S.version){be(F,S,x);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+x)}function Y(S,x){let F=i.get(S);if(S.version>0&&F.__version!==S.version){Me(F,S,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+x)}let ie={[Uu]:t.REPEAT,[ti]:t.CLAMP_TO_EDGE,[Fu]:t.MIRRORED_REPEAT},ae={[Nn]:t.NEAREST,[Lp]:t.NEAREST_MIPMAP_NEAREST,[Zh]:t.NEAREST_MIPMAP_LINEAR,[di]:t.LINEAR,[rx]:t.LINEAR_MIPMAP_NEAREST,[fo]:t.LINEAR_MIPMAP_LINEAR},we={[vx]:t.NEVER,[Ex]:t.ALWAYS,[xx]:t.LESS,[p0]:t.LEQUAL,[yx]:t.EQUAL,[Sx]:t.GEQUAL,[bx]:t.GREATER,[Mx]:t.NOTEQUAL};function $(S,x,F){if(F?(t.texParameteri(S,t.TEXTURE_WRAP_S,ie[x.wrapS]),t.texParameteri(S,t.TEXTURE_WRAP_T,ie[x.wrapT]),(S===t.TEXTURE_3D||S===t.TEXTURE_2D_ARRAY)&&t.texParameteri(S,t.TEXTURE_WRAP_R,ie[x.wrapR]),t.texParameteri(S,t.TEXTURE_MAG_FILTER,ae[x.magFilter]),t.texParameteri(S,t.TEXTURE_MIN_FILTER,ae[x.minFilter])):(t.texParameteri(S,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(S,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(S===t.TEXTURE_3D||S===t.TEXTURE_2D_ARRAY)&&t.texParameteri(S,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(x.wrapS!==ti||x.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(S,t.TEXTURE_MAG_FILTER,C(x.magFilter)),t.texParameteri(S,t.TEXTURE_MIN_FILTER,C(x.minFilter)),x.minFilter!==Nn&&x.minFilter!==di&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(t.texParameteri(S,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(S,t.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===Nn||x.minFilter!==Zh&&x.minFilter!==fo||x.type===Ls&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Ri&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(t.texParameterf(S,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function te(S,x){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",A));let se=x.source,j=u.get(se);j===void 0&&(j={},u.set(se,j));let K=H(x);if(K!==S.__cacheKey){j[K]===void 0&&(j[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[K].usedTimes++;let Ae=j[S.__cacheKey];Ae!==void 0&&(j[S.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(x)),S.__cacheKey=K,S.__webglTexture=j[K].texture}return F}function be(S,x,F){let se=t.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),x.isData3DTexture&&(se=t.TEXTURE_3D);let j=te(S,x),K=x.source;n.bindTexture(se,S.__webglTexture,t.TEXTURE0+F);let Ae=i.get(K);if(K.version!==Ae.__version||j===!0){n.activeTexture(t.TEXTURE0+F);let ce=Tt.getPrimaries(Tt.workingColorSpace),de=x.colorSpace===fi?null:Tt.getPrimaries(x.colorSpace),qe=x.colorSpace===fi||ce===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let at=p(x)&&m(x.image)===!1,ee=_(x.image,at,!1,s.maxTextureSize);ee=ht(x,ee);let Mt=m(ee)||o,Je=r.convert(x.format,x.colorSpace),tt=r.convert(x.type),He=w(x.internalFormat,Je,tt,x.colorSpace,x.isVideoTexture);$(se,x,Mt);let xe,ut=x.mipmaps,yt=o&&x.isVideoTexture!==!0&&He!==d0,Ot=Ae.__version===void 0||j===!0,nt=I(x,ee,Mt);if(x.isDepthTexture)He=t.DEPTH_COMPONENT,o?x.type===Ls?He=t.DEPTH_COMPONENT32F:x.type===Ps?He=t.DEPTH_COMPONENT24:x.type===ur?He=t.DEPTH24_STENCIL8:He=t.DEPTH_COMPONENT16:x.type===Ls&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===dr&&He===t.DEPTH_COMPONENT&&x.type!==Td&&x.type!==Ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=Ps,tt=r.convert(x.type)),x.format===va&&He===t.DEPTH_COMPONENT&&(He=t.DEPTH_STENCIL,x.type!==ur&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=ur,tt=r.convert(x.type))),Ot&&(yt?n.texStorage2D(t.TEXTURE_2D,1,He,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,He,ee.width,ee.height,0,Je,tt,null));else if(x.isDataTexture)if(ut.length>0&&Mt){yt&&Ot&&n.texStorage2D(t.TEXTURE_2D,nt,He,ut[0].width,ut[0].height);for(let re=0,R=ut.length;re<R;re++)xe=ut[re],yt?n.texSubImage2D(t.TEXTURE_2D,re,0,0,xe.width,xe.height,Je,tt,xe.data):n.texImage2D(t.TEXTURE_2D,re,He,xe.width,xe.height,0,Je,tt,xe.data);x.generateMipmaps=!1}else yt?(Ot&&n.texStorage2D(t.TEXTURE_2D,nt,He,ee.width,ee.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ee.width,ee.height,Je,tt,ee.data)):n.texImage2D(t.TEXTURE_2D,0,He,ee.width,ee.height,0,Je,tt,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){yt&&Ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,He,ut[0].width,ut[0].height,ee.depth);for(let re=0,R=ut.length;re<R;re++)xe=ut[re],x.format!==Ai?Je!==null?yt?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ee.depth,Je,xe.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,He,xe.width,xe.height,ee.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?n.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,ee.depth,Je,tt,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,re,He,xe.width,xe.height,ee.depth,0,Je,tt,xe.data)}else{yt&&Ot&&n.texStorage2D(t.TEXTURE_2D,nt,He,ut[0].width,ut[0].height);for(let re=0,R=ut.length;re<R;re++)xe=ut[re],x.format!==Ai?Je!==null?yt?n.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,xe.width,xe.height,Je,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,re,He,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?n.texSubImage2D(t.TEXTURE_2D,re,0,0,xe.width,xe.height,Je,tt,xe.data):n.texImage2D(t.TEXTURE_2D,re,He,xe.width,xe.height,0,Je,tt,xe.data)}else if(x.isDataArrayTexture)yt?(Ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,He,ee.width,ee.height,ee.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Je,tt,ee.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,He,ee.width,ee.height,ee.depth,0,Je,tt,ee.data);else if(x.isData3DTexture)yt?(Ot&&n.texStorage3D(t.TEXTURE_3D,nt,He,ee.width,ee.height,ee.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Je,tt,ee.data)):n.texImage3D(t.TEXTURE_3D,0,He,ee.width,ee.height,ee.depth,0,Je,tt,ee.data);else if(x.isFramebufferTexture){if(Ot)if(yt)n.texStorage2D(t.TEXTURE_2D,nt,He,ee.width,ee.height);else{let re=ee.width,R=ee.height;for(let _e=0;_e<nt;_e++)n.texImage2D(t.TEXTURE_2D,_e,He,re,R,0,Je,tt,null),re>>=1,R>>=1}}else if(ut.length>0&&Mt){yt&&Ot&&n.texStorage2D(t.TEXTURE_2D,nt,He,ut[0].width,ut[0].height);for(let re=0,R=ut.length;re<R;re++)xe=ut[re],yt?n.texSubImage2D(t.TEXTURE_2D,re,0,0,Je,tt,xe):n.texImage2D(t.TEXTURE_2D,re,He,Je,tt,xe);x.generateMipmaps=!1}else yt?(Ot&&n.texStorage2D(t.TEXTURE_2D,nt,He,ee.width,ee.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Je,tt,ee)):n.texImage2D(t.TEXTURE_2D,0,He,Je,tt,ee);M(x,Mt)&&v(se),Ae.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Me(S,x,F){if(x.image.length!==6)return;let se=te(S,x),j=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,S.__webglTexture,t.TEXTURE0+F);let K=i.get(j);if(j.version!==K.__version||se===!0){n.activeTexture(t.TEXTURE0+F);let Ae=Tt.getPrimaries(Tt.workingColorSpace),ce=x.colorSpace===fi?null:Tt.getPrimaries(x.colorSpace),de=x.colorSpace===fi||Ae===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let qe=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,ee=[];for(let re=0;re<6;re++)!qe&&!at?ee[re]=_(x.image[re],!1,!0,s.maxCubemapSize):ee[re]=at?x.image[re].image:x.image[re],ee[re]=ht(x,ee[re]);let Mt=ee[0],Je=m(Mt)||o,tt=r.convert(x.format,x.colorSpace),He=r.convert(x.type),xe=w(x.internalFormat,tt,He,x.colorSpace),ut=o&&x.isVideoTexture!==!0,yt=K.__version===void 0||se===!0,Ot=I(x,Mt,Je);$(t.TEXTURE_CUBE_MAP,x,Je);let nt;if(qe){ut&&yt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ot,xe,Mt.width,Mt.height);for(let re=0;re<6;re++){nt=ee[re].mipmaps;for(let R=0;R<nt.length;R++){let _e=nt[R];x.format!==Ai?tt!==null?ut?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,0,0,_e.width,_e.height,tt,_e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,xe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,0,0,_e.width,_e.height,tt,He,_e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,xe,_e.width,_e.height,0,tt,He,_e.data)}}}else{nt=x.mipmaps,ut&&yt&&(nt.length>0&&Ot++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Ot,xe,ee[0].width,ee[0].height));for(let re=0;re<6;re++)if(at){ut?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ee[re].width,ee[re].height,tt,He,ee[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,xe,ee[re].width,ee[re].height,0,tt,He,ee[re].data);for(let R=0;R<nt.length;R++){let ge=nt[R].image[re].image;ut?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,0,0,ge.width,ge.height,tt,He,ge.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,xe,ge.width,ge.height,0,tt,He,ge.data)}}else{ut?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,tt,He,ee[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,xe,tt,He,ee[re]);for(let R=0;R<nt.length;R++){let _e=nt[R];ut?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,0,0,tt,He,_e.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,xe,tt,He,_e.image[re])}}}M(x,Je)&&v(t.TEXTURE_CUBE_MAP),K.__version=j.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Oe(S,x,F,se,j,K){let Ae=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),de=w(F.internalFormat,Ae,ce,F.colorSpace);if(!i.get(x).__hasExternalTextures){let at=Math.max(1,x.width>>K),ee=Math.max(1,x.height>>K);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,K,de,at,ee,x.depth,0,Ae,ce,null):n.texImage2D(j,K,de,at,ee,0,Ae,ce,null)}n.bindFramebuffer(t.FRAMEBUFFER,S),Ue(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,j,i.get(F).__webglTexture,0,rt(x)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,j,i.get(F).__webglTexture,K),n.bindFramebuffer(t.FRAMEBUFFER,null)}function st(S,x,F){if(t.bindRenderbuffer(t.RENDERBUFFER,S),x.depthBuffer&&!x.stencilBuffer){let se=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(F||Ue(x)){let j=x.depthTexture;j&&j.isDepthTexture&&(j.type===Ls?se=t.DEPTH_COMPONENT32F:j.type===Ps&&(se=t.DEPTH_COMPONENT24));let K=rt(x);Ue(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,K,se,x.width,x.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,K,se,x.width,x.height)}else t.renderbufferStorage(t.RENDERBUFFER,se,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,S)}else if(x.depthBuffer&&x.stencilBuffer){let se=rt(x);F&&Ue(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,se,t.DEPTH24_STENCIL8,x.width,x.height):Ue(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,t.DEPTH24_STENCIL8,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,x.width,x.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,S)}else{let se=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let j=0;j<se.length;j++){let K=se[j],Ae=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),de=w(K.internalFormat,Ae,ce,K.colorSpace),qe=rt(x);F&&Ue(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,de,x.width,x.height):Ue(x)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,qe,de,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,de,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ot(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let se=i.get(x.depthTexture).__webglTexture,j=rt(x);if(x.depthTexture.format===dr)Ue(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0);else if(x.depthTexture.format===va)Ue(x)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ze(S){let x=i.get(S),F=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ot(x.__webglFramebuffer,S)}else if(F){x.__webglDepthbuffer=[];for(let se=0;se<6;se++)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[se]),x.__webglDepthbuffer[se]=t.createRenderbuffer(),st(x.__webglDepthbuffer[se],S,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=t.createRenderbuffer(),st(x.__webglDepthbuffer,S,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function vt(S,x,F){let se=i.get(S);x!==void 0&&Oe(se.__webglFramebuffer,S,S.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Ze(S)}function B(S){let x=S.texture,F=i.get(S),se=i.get(x);S.addEventListener("dispose",J),S.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=x.version,a.memory.textures++);let j=S.isWebGLCubeRenderTarget===!0,K=S.isWebGLMultipleRenderTargets===!0,Ae=m(S)||o;if(j){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(o&&x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let de=0;de<x.mipmaps.length;de++)F.__webglFramebuffer[ce][de]=t.createFramebuffer()}else F.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)F.__webglFramebuffer[ce]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(K)if(s.drawBuffers){let ce=S.texture;for(let de=0,qe=ce.length;de<qe;de++){let at=i.get(ce[de]);at.__webglTexture===void 0&&(at.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Ue(S)===!1){let ce=K?x:[x];F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let de=0;de<ce.length;de++){let qe=ce[de];F.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[de]);let at=r.convert(qe.format,qe.colorSpace),ee=r.convert(qe.type),Mt=w(qe.internalFormat,at,ee,qe.colorSpace,S.isXRRenderTarget===!0),Je=rt(S);t.renderbufferStorageMultisample(t.RENDERBUFFER,Je,Mt,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,F.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),st(F.__webglDepthRenderbuffer,S,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(j){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),$(t.TEXTURE_CUBE_MAP,x,Ae);for(let ce=0;ce<6;ce++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)Oe(F.__webglFramebuffer[ce][de],S,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else Oe(F.__webglFramebuffer[ce],S,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(x,Ae)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(K){let ce=S.texture;for(let de=0,qe=ce.length;de<qe;de++){let at=ce[de],ee=i.get(at);n.bindTexture(t.TEXTURE_2D,ee.__webglTexture),$(t.TEXTURE_2D,at,Ae),Oe(F.__webglFramebuffer,S,at,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),M(at,Ae)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let ce=t.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?ce=S.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(ce,se.__webglTexture),$(ce,x,Ae),o&&x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)Oe(F.__webglFramebuffer[de],S,x,t.COLOR_ATTACHMENT0,ce,de);else Oe(F.__webglFramebuffer,S,x,t.COLOR_ATTACHMENT0,ce,0);M(x,Ae)&&v(ce),n.unbindTexture()}S.depthBuffer&&Ze(S)}function yn(S){let x=m(S)||o,F=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let se=0,j=F.length;se<j;se++){let K=F[se];if(M(K,x)){let Ae=S.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,ce=i.get(K).__webglTexture;n.bindTexture(Ae,ce),v(Ae),n.unbindTexture()}}}function $e(S){if(o&&S.samples>0&&Ue(S)===!1){let x=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],F=S.width,se=S.height,j=t.COLOR_BUFFER_BIT,K=[],Ae=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=i.get(S),de=S.isWebGLMultipleRenderTargets===!0;if(de)for(let qe=0;qe<x.length;qe++)n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+qe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+qe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let qe=0;qe<x.length;qe++){K.push(t.COLOR_ATTACHMENT0+qe),S.depthBuffer&&K.push(Ae);let at=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(at===!1&&(S.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),S.stencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),de&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ce.__webglColorRenderbuffer[qe]),at===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Ae]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Ae])),de){let ee=i.get(x[qe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ee,0)}t.blitFramebuffer(0,0,F,se,0,0,F,se,j,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,K)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let qe=0;qe<x.length;qe++){n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+qe,t.RENDERBUFFER,ce.__webglColorRenderbuffer[qe]);let at=i.get(x[qe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+qe,t.TEXTURE_2D,at,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function rt(S){return Math.min(s.maxSamples,S.samples)}function Ue(S){let x=i.get(S);return o&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ft(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ht(S,x){let F=S.colorSpace,se=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Bu||F!==ls&&F!==fi&&(Tt.getTransfer(F)===Nt?o===!1?e.has("EXT_sRGB")===!0&&se===Ai?(S.format=Bu,S.minFilter=di,S.generateMipmaps=!1):x=jl.sRGBToLinear(x):(se!==Ai||j!==Ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}this.allocateTextureUnit=D,this.resetTextureUnits=me,this.setTexture2D=q,this.setTexture2DArray=Q,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=vt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=yn,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ue}function fS(t,e,n){let i=n.isWebGL2;function s(r,a=fi){let o,l=Tt.getTransfer(a);if(r===Ds)return t.UNSIGNED_BYTE;if(r===o0)return t.UNSIGNED_SHORT_4_4_4_4;if(r===l0)return t.UNSIGNED_SHORT_5_5_5_1;if(r===ax)return t.BYTE;if(r===ox)return t.SHORT;if(r===Td)return t.UNSIGNED_SHORT;if(r===a0)return t.INT;if(r===Ps)return t.UNSIGNED_INT;if(r===Ls)return t.FLOAT;if(r===Ri)return i?t.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===lx)return t.ALPHA;if(r===Ai)return t.RGBA;if(r===cx)return t.LUMINANCE;if(r===hx)return t.LUMINANCE_ALPHA;if(r===dr)return t.DEPTH_COMPONENT;if(r===va)return t.DEPTH_STENCIL;if(r===Bu)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ux)return t.RED;if(r===c0)return t.RED_INTEGER;if(r===dx)return t.RG;if(r===h0)return t.RG_INTEGER;if(r===u0)return t.RGBA_INTEGER;if(r===Kh||r===Jh||r===Qh||r===eu)if(l===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Kh)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Jh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===eu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Kh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Jh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qh)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===eu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ip||r===Dp||r===Np||r===Up)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ip)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dp)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Np)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Up)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===d0)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fp||r===Op)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Fp)return l===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Op)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bp||r===kp||r===zp||r===Hp||r===Vp||r===Gp||r===Wp||r===Xp||r===$p||r===qp||r===Yp||r===jp||r===Zp||r===Kp)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Bp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$p)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kp)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tu||r===Jp||r===Qp)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===tu)return l===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jp)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qp)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fx||r===em||r===tm||r===nm)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===tu)return o.COMPRESSED_RED_RGTC1_EXT;if(r===em)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ur?i?t.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}return{convert:s}}var Qu=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Oi=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},pS={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=n.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},ed=class extends Us{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=n.getContextAttributes(),m=null,p=null,M=[],v=[],w=new pe,I=null,C=new Un;C.layers.enable(1),C.viewport=new Sn;let A=new Un;A.layers.enable(2),A.viewport=new Sn;let J=[C,A],b=new Qu;b.layers.enable(1),b.layers.enable(2);let E=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=M[$];return te===void 0&&(te=new lo,M[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=M[$];return te===void 0&&(te=new lo,M[$]=te),te.getGripSpace()},this.getHand=function($){let te=M[$];return te===void 0&&(te=new lo,M[$]=te),te.getHandSpace()};function ne($){let te=v.indexOf($.inputSource);if(te===-1)return;let be=M[te];be!==void 0&&(be.update($.inputSource,$.frame,c||a),be.dispatchEvent({type:$.type,data:$.inputSource}))}function me(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",me),s.removeEventListener("inputsourceschange",D);for(let $=0;$<M.length;$++){let te=v[$];te!==null&&(v[$]=null,M[$].disconnect(te))}E=null,X=null,e.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",me),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Fn(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Ds,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let te=null,be=null,Me=null;_.depth&&(Me=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,te=_.stencil?va:dr,be=_.stencil?ur:Ps);let Oe={colorFormat:n.RGBA8,depthFormat:Me,scaleFactor:r};d=new XRWebGLBinding(s,n),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Fn(u.textureWidth,u.textureHeight,{format:Ai,type:Ds,depthTexture:new oc(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let st=e.properties.get(p);st.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D($){for(let te=0;te<$.removed.length;te++){let be=$.removed[te],Me=v.indexOf(be);Me>=0&&(v[Me]=null,M[Me].disconnect(be))}for(let te=0;te<$.added.length;te++){let be=$.added[te],Me=v.indexOf(be);if(Me===-1){for(let st=0;st<M.length;st++)if(st>=v.length){v.push(be),Me=st;break}else if(v[st]===null){v[st]=be,Me=st;break}if(Me===-1)break}let Oe=M[Me];Oe&&Oe.connect(be)}}let H=new P,q=new P;function Q($,te,be){H.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(be.matrixWorld);let Me=H.distanceTo(q),Oe=te.projectionMatrix.elements,st=be.projectionMatrix.elements,ot=Oe[14]/(Oe[10]-1),Ze=Oe[14]/(Oe[10]+1),vt=(Oe[9]+1)/Oe[5],B=(Oe[9]-1)/Oe[5],yn=(Oe[8]-1)/Oe[0],$e=(st[8]+1)/st[0],rt=ot*yn,Ue=ot*$e,Ft=Me/(-yn+$e),ht=Ft*-yn;te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ht),$.translateZ(Ft),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let S=ot+Ft,x=Ze+Ft,F=rt-ht,se=Ue+(Me-ht),j=vt*Ze/x*S,K=B*Ze/x*S;$.projectionMatrix.makePerspective(F,se,j,K,S,x),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function Z($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;b.near=A.near=C.near=$.near,b.far=A.far=C.far=$.far,(E!==b.near||X!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,X=b.far);let te=$.parent,be=b.cameras;Z(b,te);for(let Me=0;Me<be.length;Me++)Z(be[Me],te);be.length===2?Q(b,C,A):b.projectionMatrix.copy(C.projectionMatrix),Y($,b,te)};function Y($,te,be){be===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ku*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)};let ie=null;function ae($,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Me=!1;be.length!==b.cameras.length&&(b.cameras.length=0,Me=!0);for(let Oe=0;Oe<be.length;Oe++){let st=be[Oe],ot=null;if(f!==null)ot=f.getViewport(st);else{let vt=d.getViewSubImage(u,st);ot=vt.viewport,Oe===0&&(e.setRenderTargetTextures(p,vt.colorTexture,u.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(p))}let Ze=J[Oe];Ze===void 0&&(Ze=new Un,Ze.layers.enable(Oe),Ze.viewport=new Sn,J[Oe]=Ze),Ze.matrix.fromArray(st.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(st.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ot.x,ot.y,ot.width,ot.height),Oe===0&&(b.matrix.copy(Ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Me===!0&&b.cameras.push(Ze)}}for(let be=0;be<M.length;be++){let Me=v[be],Oe=M[be];Me!==null&&Oe!==void 0&&Oe.update(Me,te,c||a)}ie&&ie($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let we=new v0;we.setAnimationLoop(ae),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}};function mS(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_0(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,n(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gS(t,e,n,i){let s={},r={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let w=v.program;i.uniformBlockBinding(M,w)}function c(M,v){let w=s[M.id];w===void 0&&(g(M),w=h(M),s[M.id]=w,M.addEventListener("dispose",m));let I=v.program;i.updateUBOMapping(M,I);let C=e.render.frame;r[M.id]!==C&&(u(M),r[M.id]=C)}function h(M){let v=d();M.__bindingPointIndex=v;let w=t.createBuffer(),I=M.__size,C=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,I,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],w=M.uniforms,I=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let C=0,A=w.length;C<A;C++){let J=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,E=J.length;b<E;b++){let X=J[b];if(f(X,C,b,I)===!0){let ne=X.__offset,me=Array.isArray(X.value)?X.value:[X.value],D=0;for(let H=0;H<me.length;H++){let q=me[H],Q=_(q);typeof q=="number"||typeof q=="boolean"?(X.__data[0]=q,t.bufferSubData(t.UNIFORM_BUFFER,ne+D,X.__data)):q.isMatrix3?(X.__data[0]=q.elements[0],X.__data[1]=q.elements[1],X.__data[2]=q.elements[2],X.__data[3]=0,X.__data[4]=q.elements[3],X.__data[5]=q.elements[4],X.__data[6]=q.elements[5],X.__data[7]=0,X.__data[8]=q.elements[6],X.__data[9]=q.elements[7],X.__data[10]=q.elements[8],X.__data[11]=0):(q.toArray(X.__data,D),D+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,ne,X.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(M,v,w,I){let C=M.value,A=v+"_"+w;if(I[A]===void 0)return typeof C=="number"||typeof C=="boolean"?I[A]=C:I[A]=C.clone(),!0;{let J=I[A];if(typeof C=="number"||typeof C=="boolean"){if(J!==C)return I[A]=C,!0}else if(J.equals(C)===!1)return J.copy(C),!0}return!1}function g(M){let v=M.uniforms,w=0,I=16;for(let A=0,J=v.length;A<J;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,X=b.length;E<X;E++){let ne=b[E],me=Array.isArray(ne.value)?ne.value:[ne.value];for(let D=0,H=me.length;D<H;D++){let q=me[D],Q=_(q),Z=w%I;Z!==0&&I-Z<Q.boundary&&(w+=I-Z),ne.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=w,w+=Q.storage}}}let C=w%I;return C>0&&(w+=I-C),M.__size=w,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let w=a.indexOf(v.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)t.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _o=class{constructor(e={}){let{canvas:n=Tx(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=Is,this.toneMappingExposure=1;let v=this,w=!1,I=0,C=0,A=null,J=-1,b=null,E=new Sn,X=new Sn,ne=null,me=new Ge(0),D=0,H=n.width,q=n.height,Q=1,Z=null,Y=null,ie=new Sn(0,0,H,q),ae=new Sn(0,0,H,q),we=!1,$=new rc,te=!1,be=!1,Me=null,Oe=new cn,st=new pe,ot=new P,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function vt(){return A===null?Q:1}let B=i;function yn(y,U){for(let k=0;k<y.length;k++){let V=y[k],O=n.getContext(V,U);if(O!==null)return O}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",R,!1),n.addEventListener("webglcontextcreationerror",_e,!1),B===null){let U=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&U.shift(),B=yn(U,y),B===null)throw yn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let $e,rt,Ue,Ft,ht,S,x,F,se,j,K,Ae,ce,de,qe,at,ee,Mt,Je,tt,He,xe,ut,yt;function Ot(){$e=new Ub(B),rt=new Cb(B,$e,e),$e.init(rt),xe=new fS(B,$e,rt),Ue=new uS(B,$e,rt),Ft=new Bb(B),ht=new QM,S=new dS(B,$e,Ue,ht,rt,xe,Ft),x=new Lb(v),F=new Nb(v),se=new $x(B,rt),ut=new Ab(B,$e,se,rt),j=new Fb(B,se,Ft,ut),K=new Vb(B,j,se,Ft),Je=new Hb(B,rt,S),at=new Pb(ht),Ae=new JM(v,x,F,$e,rt,ut,at),ce=new mS(v,ht),de=new tS,qe=new oS($e,rt),Mt=new Tb(v,x,F,Ue,K,u,l),ee=new hS(v,K,rt),yt=new gS(B,Ft,rt,Ue),tt=new Rb(B,$e,Ft,rt),He=new Ob(B,$e,Ft,rt),Ft.programs=Ae.programs,v.capabilities=rt,v.extensions=$e,v.properties=ht,v.renderLists=de,v.shadowMap=ee,v.state=Ue,v.info=Ft}Ot();let nt=new ed(v,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=$e.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=$e.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y!==void 0&&(Q=y,this.setSize(H,q,!1))},this.getSize=function(y){return y.set(H,q)},this.setSize=function(y,U,k=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,q=U,n.width=Math.floor(y*Q),n.height=Math.floor(U*Q),k===!0&&(n.style.width=y+"px",n.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(H*Q,q*Q).floor()},this.setDrawingBufferSize=function(y,U,k){H=y,q=U,Q=k,n.width=Math.floor(y*k),n.height=Math.floor(U*k),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(E)},this.getViewport=function(y){return y.copy(ie)},this.setViewport=function(y,U,k,V){y.isVector4?ie.set(y.x,y.y,y.z,y.w):ie.set(y,U,k,V),Ue.viewport(E.copy(ie).multiplyScalar(Q).floor())},this.getScissor=function(y){return y.copy(ae)},this.setScissor=function(y,U,k,V){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,U,k,V),Ue.scissor(X.copy(ae).multiplyScalar(Q).floor())},this.getScissorTest=function(){return we},this.setScissorTest=function(y){Ue.setScissorTest(we=y)},this.setOpaqueSort=function(y){Z=y},this.setTransparentSort=function(y){Y=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(y=!0,U=!0,k=!0){let V=0;if(y){let O=!1;if(A!==null){let Ee=A.texture.format;O=Ee===u0||Ee===h0||Ee===c0}if(O){let Ee=A.texture.type,Be=Ee===Ds||Ee===Ps||Ee===Td||Ee===ur||Ee===o0||Ee===l0,je=Mt.getClearColor(),L=Mt.getClearAlpha(),z=je.r,T=je.g,G=je.b;Be?(f[0]=z,f[1]=T,f[2]=G,f[3]=L,B.clearBufferuiv(B.COLOR,0,f)):(g[0]=z,g[1]=T,g[2]=G,g[3]=L,B.clearBufferiv(B.COLOR,0,g))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT),k&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",R,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),de.dispose(),qe.dispose(),ht.dispose(),x.dispose(),F.dispose(),K.dispose(),ut.dispose(),yt.dispose(),Ae.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",bn),nt.removeEventListener("sessionend",Ct),Me&&(Me.dispose(),Me=null),Mn.stop()};function re(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let y=Ft.autoReset,U=ee.enabled,k=ee.autoUpdate,V=ee.needsUpdate,O=ee.type;Ot(),Ft.autoReset=y,ee.enabled=U,ee.autoUpdate=k,ee.needsUpdate=V,ee.type=O}function _e(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ge(y){let U=y.target;U.removeEventListener("dispose",ge),Qe(U)}function Qe(y){Xe(y),ht.remove(y)}function Xe(y){let U=ht.get(y).programs;U!==void 0&&(U.forEach(function(k){Ae.releaseProgram(k)}),y.isShaderMaterial&&Ae.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,k,V,O,Ee){U===null&&(U=Ze);let Be=O.isMesh&&O.matrixWorld.determinant()<0,je=qh(y,U,k,V,O);Ue.setMaterial(V,Be);let L=k.index,z=1;if(V.wireframe===!0){if(L=j.getWireframeAttribute(k),L===void 0)return;z=2}let T=k.drawRange,G=k.attributes.position,oe=T.start*z,Ie=(T.start+T.count)*z;Ee!==null&&(oe=Math.max(oe,Ee.start*z),Ie=Math.min(Ie,(Ee.start+Ee.count)*z)),L!==null?(oe=Math.max(oe,0),Ie=Math.min(Ie,L.count)):G!=null&&(oe=Math.max(oe,0),Ie=Math.min(Ie,G.count));let fe=Ie-oe;if(fe<0||fe===1/0)return;ut.setup(O,V,je,k,L);let he,Ce=tt;if(L!==null&&(he=se.get(L),Ce=He,Ce.setIndex(he)),O.isMesh)V.wireframe===!0?(Ue.setLineWidth(V.wireframeLinewidth*vt()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(O.isLine){let ve=V.linewidth;ve===void 0&&(ve=1),Ue.setLineWidth(ve*vt()),O.isLineSegments?Ce.setMode(B.LINES):O.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else O.isPoints?Ce.setMode(B.POINTS):O.isSprite&&Ce.setMode(B.TRIANGLES);if(O.isBatchedMesh)Ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)Ce.renderInstances(oe,fe,O.count);else if(k.isInstancedBufferGeometry){let ve=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ke=Math.min(k.instanceCount,ve);Ce.renderInstances(oe,fe,Ke)}else Ce.render(oe,fe)};function Rt(y,U,k){y.transparent===!0&&y.side===Gn&&y.forceSinglePass===!1?(y.side=Wn,y.needsUpdate=!0,Gr(y,U,k),y.side=Ns,y.needsUpdate=!0,Gr(y,U,k),y.side=Gn):Gr(y,U,k)}this.compile=function(y,U,k=null){k===null&&(k=y),m=qe.get(k),m.init(),M.push(m),k.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),y!==k&&y.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights(v._useLegacyLights);let V=new Set;return y.traverse(function(O){let Ee=O.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let je=Ee[Be];Rt(je,k,O),V.add(je)}else Rt(Ee,k,O),V.add(Ee)}),M.pop(),m=null,V},this.compileAsync=function(y,U,k=null){let V=this.compile(y,U,k);return new Promise(O=>{function Ee(){if(V.forEach(function(Be){ht.get(Be).currentProgram.isReady()&&V.delete(Be)}),V.size===0){O(y);return}setTimeout(Ee,10)}$e.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Se=null;function en(y){Se&&Se(y)}function bn(){Mn.stop()}function Ct(){Mn.start()}let Mn=new v0;Mn.setAnimationLoop(en),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(y){Se=y,nt.setAnimationLoop(y),y===null?Mn.stop():Mn.start()},nt.addEventListener("sessionstart",bn),nt.addEventListener("sessionend",Ct),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,A),m=qe.get(y,M.length),m.init(),M.push(m),Oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Oe),be=this.localClippingEnabled,te=at.init(this.clippingPlanes,be),_=de.get(y,p.length),_.init(),p.push(_),ci(y,U,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Z,Y),this.info.render.frame++,te===!0&&at.beginShadows();let k=m.state.shadowsArray;if(ee.render(k,y,U),te===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),Mt.render(_,y),m.setupLights(v._useLegacyLights),U.isArrayCamera){let V=U.cameras;for(let O=0,Ee=V.length;O<Ee;O++){let Be=V[O];$h(_,y,Be,Be.viewport)}}else $h(_,y,U);A!==null&&(S.updateMultisampleRenderTarget(A),S.updateRenderTargetMipmap(A)),y.isScene===!0&&y.onAfterRender(v,y,U),ut.resetDefaultState(),J=-1,b=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ci(y,U,k,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||$.intersectsSprite(y)){V&&ot.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Oe);let Be=K.update(y),je=y.material;je.visible&&_.push(y,Be,je,k,ot.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||$.intersectsObject(y))){let Be=K.update(y),je=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ot.copy(y.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ot.copy(Be.boundingSphere.center)),ot.applyMatrix4(y.matrixWorld).applyMatrix4(Oe)),Array.isArray(je)){let L=Be.groups;for(let z=0,T=L.length;z<T;z++){let G=L[z],oe=je[G.materialIndex];oe&&oe.visible&&_.push(y,Be,oe,k,ot.z,G)}}else je.visible&&_.push(y,Be,je,k,ot.z,null)}}let Ee=y.children;for(let Be=0,je=Ee.length;Be<je;Be++)ci(Ee[Be],U,k,V)}function $h(y,U,k,V){let O=y.opaque,Ee=y.transmissive,Be=y.transparent;m.setupLightsView(k),te===!0&&at.setGlobalState(v.clippingPlanes,k),Ee.length>0&&Ja(O,Ee,U,k),V&&Ue.viewport(E.copy(V)),O.length>0&&Vr(O,U,k),Ee.length>0&&Vr(Ee,U,k),Be.length>0&&Vr(Be,U,k),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ja(y,U,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;let Ee=rt.isWebGL2;Me===null&&(Me=new Fn(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")?Ri:Ds,minFilter:fo,samples:Ee?4:0})),v.getDrawingBufferSize(st),Ee?Me.setSize(st.x,st.y):Me.setSize(zu(st.x),zu(st.y));let Be=v.getRenderTarget();v.setRenderTarget(Me),v.getClearColor(me),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let je=v.toneMapping;v.toneMapping=Is,Vr(y,k,V),S.updateMultisampleRenderTarget(Me),S.updateRenderTargetMipmap(Me);let L=!1;for(let z=0,T=U.length;z<T;z++){let G=U[z],oe=G.object,Ie=G.geometry,fe=G.material,he=G.group;if(fe.side===Gn&&oe.layers.test(V.layers)){let Ce=fe.side;fe.side=Wn,fe.needsUpdate=!0,ll(oe,k,V,Ie,fe,he),fe.side=Ce,fe.needsUpdate=!0,L=!0}}L===!0&&(S.updateMultisampleRenderTarget(Me),S.updateRenderTargetMipmap(Me)),v.setRenderTarget(Be),v.setClearColor(me,D),v.toneMapping=je}function Vr(y,U,k){let V=U.isScene===!0?U.overrideMaterial:null;for(let O=0,Ee=y.length;O<Ee;O++){let Be=y[O],je=Be.object,L=Be.geometry,z=V===null?Be.material:V,T=Be.group;je.layers.test(k.layers)&&ll(je,U,k,L,z,T)}}function ll(y,U,k,V,O,Ee){y.onBeforeRender(v,U,k,V,O,Ee),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(v,U,k,V,y,Ee),O.transparent===!0&&O.side===Gn&&O.forceSinglePass===!1?(O.side=Wn,O.needsUpdate=!0,v.renderBufferDirect(k,U,V,O,y,Ee),O.side=Ns,O.needsUpdate=!0,v.renderBufferDirect(k,U,V,O,y,Ee),O.side=Gn):v.renderBufferDirect(k,U,V,O,y,Ee),y.onAfterRender(v,U,k,V,O,Ee)}function Gr(y,U,k){U.isScene!==!0&&(U=Ze);let V=ht.get(y),O=m.state.lights,Ee=m.state.shadowsArray,Be=O.state.version,je=Ae.getParameters(y,O.state,Ee,U,k),L=Ae.getProgramCacheKey(je),z=V.programs;V.environment=y.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(y.isMeshStandardMaterial?F:x).get(y.envMap||V.environment),z===void 0&&(y.addEventListener("dispose",ge),z=new Map,V.programs=z);let T=z.get(L);if(T!==void 0){if(V.currentProgram===T&&V.lightsStateVersion===Be)return hl(y,je),T}else je.uniforms=Ae.getUniforms(y),y.onBuild(k,je,v),y.onBeforeCompile(je,v),T=Ae.acquireProgram(je,L),z.set(L,T),V.uniforms=je.uniforms;let G=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(G.clippingPlanes=at.uniform),hl(y,je),V.needsLights=jh(y),V.lightsStateVersion=Be,V.needsLights&&(G.ambientLightColor.value=O.state.ambient,G.lightProbe.value=O.state.probe,G.directionalLights.value=O.state.directional,G.directionalLightShadows.value=O.state.directionalShadow,G.spotLights.value=O.state.spot,G.spotLightShadows.value=O.state.spotShadow,G.rectAreaLights.value=O.state.rectArea,G.ltc_1.value=O.state.rectAreaLTC1,G.ltc_2.value=O.state.rectAreaLTC2,G.pointLights.value=O.state.point,G.pointLightShadows.value=O.state.pointShadow,G.hemisphereLights.value=O.state.hemi,G.directionalShadowMap.value=O.state.directionalShadowMap,G.directionalShadowMatrix.value=O.state.directionalShadowMatrix,G.spotShadowMap.value=O.state.spotShadowMap,G.spotLightMatrix.value=O.state.spotLightMatrix,G.spotLightMap.value=O.state.spotLightMap,G.pointShadowMap.value=O.state.pointShadowMap,G.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=T,V.uniformsList=null,T}function cl(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=ma.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function hl(y,U){let k=ht.get(y);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function qh(y,U,k,V,O){U.isScene!==!0&&(U=Ze),S.resetTextureUnits();let Ee=U.fog,Be=V.isMeshStandardMaterial?U.environment:null,je=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ls,L=(V.isMeshStandardMaterial?F:x).get(V.envMap||Be),z=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,T=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),G=!!k.morphAttributes.position,oe=!!k.morphAttributes.normal,Ie=!!k.morphAttributes.color,fe=Is;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=v.toneMapping);let he=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ce=he!==void 0?he.length:0,ve=ht.get(V),Ke=m.state.lights;if(te===!0&&(be===!0||y!==b)){let Ne=y===b&&V.id===J;at.setState(V,y,Ne)}let ke=!1;V.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Ke.state.version||ve.outputColorSpace!==je||O.isBatchedMesh&&ve.batching===!1||!O.isBatchedMesh&&ve.batching===!0||O.isInstancedMesh&&ve.instancing===!1||!O.isInstancedMesh&&ve.instancing===!0||O.isSkinnedMesh&&ve.skinning===!1||!O.isSkinnedMesh&&ve.skinning===!0||O.isInstancedMesh&&ve.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ve.instancingColor===!1&&O.instanceColor!==null||ve.envMap!==L||V.fog===!0&&ve.fog!==Ee||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==at.numPlanes||ve.numIntersection!==at.numIntersection)||ve.vertexAlphas!==z||ve.vertexTangents!==T||ve.morphTargets!==G||ve.morphNormals!==oe||ve.morphColors!==Ie||ve.toneMapping!==fe||rt.isWebGL2===!0&&ve.morphTargetsCount!==Ce)&&(ke=!0):(ke=!0,ve.__version=V.version);let et=ve.currentProgram;ke===!0&&(et=Gr(V,U,O));let Pt=!1,Bt=!1,It=!1,gt=et.getUniforms(),W=ve.uniforms;if(Ue.useProgram(et.program)&&(Pt=!0,Bt=!0,It=!0),V.id!==J&&(J=V.id,Bt=!0),Pt||b!==y){gt.setValue(B,"projectionMatrix",y.projectionMatrix),gt.setValue(B,"viewMatrix",y.matrixWorldInverse);let Ne=gt.map.cameraPosition;Ne!==void 0&&Ne.setValue(B,ot.setFromMatrixPosition(y.matrixWorld)),rt.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),b!==y&&(b=y,Bt=!0,It=!0)}if(O.isSkinnedMesh){gt.setOptional(B,O,"bindMatrix"),gt.setOptional(B,O,"bindMatrixInverse");let Ne=O.skeleton;Ne&&(rt.floatVertexTextures?(Ne.boneTexture===null&&Ne.computeBoneTexture(),gt.setValue(B,"boneTexture",Ne.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(gt.setOptional(B,O,"batchingTexture"),gt.setValue(B,"batchingTexture",O._matricesTexture,S));let De=k.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0&&rt.isWebGL2===!0)&&Je.update(O,k,et),(Bt||ve.receiveShadow!==O.receiveShadow)&&(ve.receiveShadow=O.receiveShadow,gt.setValue(B,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(W.envMap.value=L,W.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1),Bt&&(gt.setValue(B,"toneMappingExposure",v.toneMappingExposure),ve.needsLights&&Yh(W,It),Ee&&V.fog===!0&&ce.refreshFogUniforms(W,Ee),ce.refreshMaterialUniforms(W,V,Q,q,Me),ma.upload(B,cl(ve),W,S)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ma.upload(B,cl(ve),W,S),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(B,"center",O.center),gt.setValue(B,"modelViewMatrix",O.modelViewMatrix),gt.setValue(B,"normalMatrix",O.normalMatrix),gt.setValue(B,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ne=V.uniformsGroups;for(let Re=0,it=Ne.length;Re<it;Re++)if(rt.isWebGL2){let wt=Ne[Re];yt.update(wt,et),yt.bind(wt,et)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return et}function Yh(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function jh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(y,U,k){ht.get(y.texture).__webglTexture=U,ht.get(y.depthTexture).__webglTexture=k;let V=ht.get(y);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,U){let k=ht.get(y);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,k=0){A=y,I=U,C=k;let V=!0,O=null,Ee=!1,Be=!1;if(y){let L=ht.get(y);L.__useDefaultFramebuffer!==void 0?(Ue.bindFramebuffer(B.FRAMEBUFFER,null),V=!1):L.__webglFramebuffer===void 0?S.setupRenderTarget(y):L.__hasExternalTextures&&S.rebindTextures(y,ht.get(y.texture).__webglTexture,ht.get(y.depthTexture).__webglTexture);let z=y.texture;(z.isData3DTexture||z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Be=!0);let T=ht.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(T[U])?O=T[U][k]:O=T[U],Ee=!0):rt.isWebGL2&&y.samples>0&&S.useMultisampledRTT(y)===!1?O=ht.get(y).__webglMultisampledFramebuffer:Array.isArray(T)?O=T[k]:O=T,E.copy(y.viewport),X.copy(y.scissor),ne=y.scissorTest}else E.copy(ie).multiplyScalar(Q).floor(),X.copy(ae).multiplyScalar(Q).floor(),ne=we;if(Ue.bindFramebuffer(B.FRAMEBUFFER,O)&&rt.drawBuffers&&V&&Ue.drawBuffers(y,O),Ue.viewport(E),Ue.scissor(X),Ue.setScissorTest(ne),Ee){let L=ht.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,L.__webglTexture,k)}else if(Be){let L=ht.get(y.texture),z=U||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,L.__webglTexture,k||0,z)}J=-1},this.readRenderTargetPixels=function(y,U,k,V,O,Ee,Be){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=ht.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Be!==void 0&&(je=je[Be]),je){Ue.bindFramebuffer(B.FRAMEBUFFER,je);try{let L=y.texture,z=L.format,T=L.type;if(z!==Ai&&xe.convert(z)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let G=T===Ri&&($e.has("EXT_color_buffer_half_float")||rt.isWebGL2&&$e.has("EXT_color_buffer_float"));if(T!==Ds&&xe.convert(T)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(T===Ls&&(rt.isWebGL2||$e.has("OES_texture_float")||$e.has("WEBGL_color_buffer_float")))&&!G){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&k>=0&&k<=y.height-O&&B.readPixels(U,k,V,O,xe.convert(z),xe.convert(T),Ee)}finally{let L=A!==null?ht.get(A).__webglFramebuffer:null;Ue.bindFramebuffer(B.FRAMEBUFFER,L)}}},this.copyFramebufferToTexture=function(y,U,k=0){let V=Math.pow(2,-k),O=Math.floor(U.image.width*V),Ee=Math.floor(U.image.height*V);S.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,k,0,0,y.x,y.y,O,Ee),Ue.unbindTexture()},this.copyTextureToTexture=function(y,U,k,V=0){let O=U.image.width,Ee=U.image.height,Be=xe.convert(k.format),je=xe.convert(k.type);S.setTexture2D(k,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment),U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,V,y.x,y.y,O,Ee,Be,je,U.image.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,V,y.x,y.y,U.mipmaps[0].width,U.mipmaps[0].height,Be,U.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,V,y.x,y.y,Be,je,U.image),V===0&&k.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),Ue.unbindTexture()},this.copyTextureToTexture3D=function(y,U,k,V,O=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=y.max.x-y.min.x+1,Be=y.max.y-y.min.y+1,je=y.max.z-y.min.z+1,L=xe.convert(V.format),z=xe.convert(V.type),T;if(V.isData3DTexture)S.setTexture3D(V,0),T=B.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)S.setTexture2DArray(V,0),T=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let G=B.getParameter(B.UNPACK_ROW_LENGTH),oe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ie=B.getParameter(B.UNPACK_SKIP_PIXELS),fe=B.getParameter(B.UNPACK_SKIP_ROWS),he=B.getParameter(B.UNPACK_SKIP_IMAGES),Ce=k.isCompressedTexture?k.mipmaps[O]:k.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,y.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,y.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,y.min.z),k.isDataTexture||k.isData3DTexture?B.texSubImage3D(T,O,U.x,U.y,U.z,Ee,Be,je,L,z,Ce.data):k.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(T,O,U.x,U.y,U.z,Ee,Be,je,L,Ce.data)):B.texSubImage3D(T,O,U.x,U.y,U.z,Ee,Be,je,L,z,Ce),B.pixelStorei(B.UNPACK_ROW_LENGTH,G),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ie),B.pixelStorei(B.UNPACK_SKIP_ROWS,fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,he),O===0&&V.generateMipmaps&&B.generateMipmap(T),Ue.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?S.setTextureCube(y,0):y.isData3DTexture?S.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?S.setTexture2DArray(y,0):S.setTexture2D(y,0),Ue.unbindTexture()},this.resetState=function(){I=0,C=0,A=null,Ue.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===Ad?"display-p3":"srgb",n.unpackColorSpace=Tt.workingColorSpace===yc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?fr:f0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===fr?Wt:ls}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},td=class extends _o{};td.prototype.isWebGL1Renderer=!0;var lc=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},nd=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Ou,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new P,cc=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyMatrix4(e),this.setXYZ(n,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyNormalMatrix(e),this.setXYZ(n,In.x,In.y,In.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.transformDirection(e),this.setXYZ(n,In.x,In.y,In.z);return this}setX(e,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=rs(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=rs(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=rs(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=rs(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new ft(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends Os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa,so=new P,oa=new P,la=new P,ca=new pe,ro=new pe,E0=new cn,Dl=new P,ao=new P,Nl=new P,$m=new pe,Au=new pe,qm=new pe,mr=class extends si{constructor(e=new ks){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new nn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nd(n,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new cc(i,3,0,!1)),aa.setAttribute("uv",new cc(i,2,3,!1))}this.geometry=aa,this.material=e,this.center=new pe(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),E0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),la.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-la.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ul(Dl.set(-.5,-.5,0),la,a,oa,s,r),Ul(ao.set(.5,-.5,0),la,a,oa,s,r),Ul(Nl.set(.5,.5,0),la,a,oa,s,r),$m.set(0,0),Au.set(1,0),qm.set(1,1);let o=e.ray.intersectTriangle(Dl,ao,Nl,!1,so);if(o===null&&(Ul(ao.set(-.5,.5,0),la,a,oa,s,r),Au.set(0,1),o=e.ray.intersectTriangle(Dl,Nl,ao,!1,so),o===null))return;let l=e.ray.origin.distanceTo(so);l<e.near||l>e.far||n.push({distance:l,point:so.clone(),uv:hr.getInterpolation(so,Dl,ao,Nl,$m,Au,qm,new pe),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ul(t,e,n,i,s,r){ca.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(ro.x=r*ca.x-s*ca.y,ro.y=s*ca.x+r*ca.y):ro.copy(ca),t.copy(e),t.x+=ro.x,t.y+=ro.y,t.applyMatrix4(E0)}var id=class extends Os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ym=new cn,sd=new Jl,Fl=new ii,Ol=new P,zs=class extends si{constructor(e=new nn,n=new id){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;Ym.copy(s).invert(),sd.copy(e.ray).applyMatrix4(Ym);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);Ol.fromBufferAttribute(d,m),jm(Ol,m,l,s,e,n,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Ol.fromBufferAttribute(d,g),jm(Ol,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jm(t,e,n,i,s,r,a){let o=sd.distanceSqToPoint(t);if(o<n){let l=new P;sd.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ya=class extends ni{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new pe:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new P,s=[],r=[],a=[],o=new P,l=new cn;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(Pn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vo=class extends $n{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new pe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rd=class extends vo{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Bl=new P,Ru=new Cd,Cu=new Cd,Pu=new Cd,xo=class extends $n{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new P){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bl.subVectors(s[0],s[1]).add(s[0]),c=Bl);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ru.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Cu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),Pu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Cu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Ru.calc(l),Cu.calc(l),Pu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function _S(t,e){let n=1-t;return n*n*e}function vS(t,e){return 2*(1-t)*t*e}function xS(t,e){return t*t*e}function co(t,e,n,i){return _S(t,e)+vS(t,n)+xS(t,i)}function yS(t,e){let n=1-t;return n*n*n*e}function bS(t,e){let n=1-t;return 3*n*n*t*e}function MS(t,e){return 3*(1-t)*t*t*e}function SS(t,e){return t*t*t*e}function ho(t,e,n,i,s){return yS(t,e)+bS(t,n)+MS(t,i)+SS(t,s)}var hc=class extends $n{constructor(e=new pe,n=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new pe){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends $n{constructor(e=new P,n=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new P){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y),ho(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends $n{constructor(e=new pe,n=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new pe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new pe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends $n{constructor(e=new P,n=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new P){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new P){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends $n{constructor(e=new pe,n=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new pe){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends $n{constructor(e=new P,n=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new P){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y),co(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new pe){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Zm(o,l.x,c.x,h.x,d.x),Zm(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new pe().fromArray(s))}return this}},Km=Object.freeze({__proto__:null,ArcCurve:rd,CatmullRomCurve3:xo,CubicBezierCurve:hc,CubicBezierCurve3:ad,EllipseCurve:vo,LineCurve:uc,LineCurve3:od,QuadraticBezierCurve:dc,QuadraticBezierCurve3:ld,SplineCurve:fc}),cd=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Km[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new Km[s.type]().fromJSON(s))}return this}},pc=class extends cd{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new uc(this.currentPoint.clone(),new pe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new dc(this.currentPoint.clone(),new pe(e,n),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new hc(this.currentPoint.clone(),new pe(e,n),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new fc(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new vo(e,n,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var yo=class extends pc{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new pc().fromJSON(s))}return this}},ES={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=w0(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(i&&(r=CS(t,e,r,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let g=n;g<s;g+=n)d=t[g],u=t[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return bo(r,a,n,o,l,f,0),a}};function w0(t,e,n,i,s){let r,a;if(s===zS(t,e,n,i)>0)for(r=e;r<n;r+=i)a=Jm(r,t[r],t[r+1],a);else for(r=n-i;r>=e;r-=i)a=Jm(r,t[r],t[r+1],a);return a&&Sc(a,a.next)&&(So(a),a=a.next),a}function gr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Sc(n,n.next)||$t(n.prev,n,n.next)===0)){if(So(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function bo(t,e,n,i,s,r,a){if(!t)return;!a&&r&&NS(t,i,s,r);let o=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,r?TS(t,i,s,r):wS(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),So(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=AS(gr(t),e,n),bo(t,e,n,i,s,r,2)):a===2&&RS(t,e,n,i,s,r):bo(gr(t),e,n,i,s,r,1);break}}}function wS(t){let e=t.prev,n=t,i=t.next;if($t(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&da(s,o,r,l,a,c,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function TS(t,e,n,i){let s=t.prev,r=t,a=t.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=hd(f,g,e,n,i),M=hd(_,m,e,n,i),v=t.prevZ,w=t.nextZ;for(;v&&v.z>=p&&w&&w.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&da(o,h,l,d,c,u,v.x,v.y)&&$t(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&da(o,h,l,d,c,u,w.x,w.y)&&$t(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&da(o,h,l,d,c,u,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=M;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&da(o,h,l,d,c,u,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function AS(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;!Sc(s,r)&&T0(s,i,i.next,r)&&Mo(s,r)&&Mo(r,s)&&(e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),So(i),So(i.next),i=t=r),i=i.next}while(i!==t);return gr(i)}function RS(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&OS(a,o)){let l=A0(a,o);a=gr(a,a.next),l=gr(l,l.next),bo(a,e,n,i,s,r,0),bo(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function CS(t,e,n,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=w0(t,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(FS(c));for(s.sort(PS),r=0;r<s.length;r++)n=LS(s[r],n);return n}function PS(t,e){return t.x-e.x}function LS(t,e){let n=IS(t,e);if(!n)return e;let i=A0(n,t);return gr(i,i.next),gr(n,n.next)}function IS(t,e){let n=e,i=-1/0,s,r=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){let u=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=r&&u>i&&(i=u,s=n.x<n.next.x?n:n.next,u===r))return s}n=n.next}while(n!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&da(a<c?r:i,a,l,c,a<c?i:r,a,n.x,n.y)&&(d=Math.abs(a-n.y)/(r-n.x),Mo(n,t)&&(d<h||d===h&&(n.x>s.x||n.x===s.x&&DS(s,n)))&&(s=n,h=d)),n=n.next;while(n!==o);return s}function DS(t,e){return $t(t.prev,t,e.prev)<0&&$t(e.next,t,t.next)<0}function NS(t,e,n,i){let s=t;do s.z===0&&(s.z=hd(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,US(s)}function US(t){let e,n,i,s,r,a,o,l,c=1;do{for(n=t,t=null,r=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(a>1);return t}function hd(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function FS(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function da(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function OS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!BS(t,e)&&(Mo(t,e)&&Mo(e,t)&&kS(t,e)&&($t(t.prev,t,e.prev)||$t(t,e.prev,e))||Sc(t,e)&&$t(t.prev,t,t.next)>0&&$t(e.prev,e,e.next)>0)}function $t(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Sc(t,e){return t.x===e.x&&t.y===e.y}function T0(t,e,n,i){let s=zl($t(t,e,n)),r=zl($t(t,e,i)),a=zl($t(n,i,t)),o=zl($t(n,i,e));return!!(s!==r&&a!==o||s===0&&kl(t,n,e)||r===0&&kl(t,i,e)||a===0&&kl(n,t,i)||o===0&&kl(n,e,i))}function kl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function zl(t){return t>0?1:t<0?-1:0}function BS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&T0(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Mo(t,e){return $t(t.prev,t,t.next)<0?$t(t,e,t.next)>=0&&$t(t,t.prev,e)>=0:$t(t,e,t.prev)<0||$t(t,t.next,e)<0}function kS(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function A0(t,e){let n=new ud(t.i,t.x,t.y),i=new ud(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Jm(t,e,n,i){let s=new ud(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function So(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function ud(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zS(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var uo=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];Qm(e),e0(i,e);let a=e.length;n.forEach(Qm);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,e0(i,n[l]);let o=ES.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function e0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var mc=class t extends nn{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(n-e)/s,f=new P,g=new pe;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/n+1)/2,g.y=(f.y/n+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let M=p+m,v=M,w=M+i+1,I=M+i+2,C=M+1;o.push(v,w,C),o.push(w,I,C)}}this.setIndex(o),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(c,3)),this.setAttribute("uv",new _n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eo=class t extends nn{constructor(e=new yo([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new _n(s,3)),this.setAttribute("normal",new _n(r,3)),this.setAttribute("uv",new _n(a,2));function c(h){let d=s.length/3,u=h.extractPoints(n),f=u.shape,g=u.holes;uo.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];uo.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=uo.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){let M=_[m],v=M[0]+d,w=M[1]+d,I=M[2]+d;i.push(v,w,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return HS(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function HS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var gc=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function Hl(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function VS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ba=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dd=class extends ba{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:im,endingEnd:im}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sm:r=e,o=2*n-i;break;case rm:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sm:a=e,l=2*i-n;break;case rm:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-n)/(s-n),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,w=f*m-f*_;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+M*a[c+I]+v*a[l+I]+w*a[d+I];return r}},fd=class extends ba{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},pd=class extends ba{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hl(n,this.TimeBufferType),this.values=Hl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Hl(e.times,Array),values:Hl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Gl:n=this.InterpolantFactoryMethodDiscrete;break;case Wl:n=this.InterpolantFactoryMethodLinear;break;case nu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&VS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=n[d+g];if(_!==n[u+g]||_!==n[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Wl;var _r=class extends Ci{};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Gl;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends Ci{};md.prototype.ValueTypeName="color";var gd=class extends Ci{};gd.prototype.ValueTypeName="number";var _d=class extends ba{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)Fs.slerpFlat(r,0,a,c-o,a,c,l);return r}},wo=class extends Ci{InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.DefaultInterpolation=Wl;wo.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Ci{};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Gl;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends Ci{};vd.prototype.ValueTypeName="vector";var t0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},xd=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},GS=new xd,To=class{constructor(e){this.manager=e!==void 0?e:GS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var yd=class extends To{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=t0.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=po("img");function l(){h(),t0.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var _c=class extends To{constructor(e){super(e)}load(e,n,i,s){let r=new ni,a=new yd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var vc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=n0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=n0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function n0(){return(typeof performance>"u"?Date:performance).now()}var Pd="\\[\\]\\.:\\/",WS=new RegExp("["+Pd+"]","g"),Ld="[^"+Pd+"]",XS="[^"+Pd.replace("\\.","")+"]",$S=/((?:WC+[\/:])*)/.source.replace("WC",Ld),qS=/(WCOD+)?/.source.replace("WCOD",XS),YS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),jS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),ZS=new RegExp("^"+$S+qS+YS+jS+"$"),KS=["material","materials","bones","map"],bd=class{constructor(e,n,i){let s=i||Gt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Gt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(WS,"")}static parseTrackName(e){let n=ZS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);KS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=bd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PT=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},QS=new go(-1,1,1,-1,0,1),Id=class extends nn{constructor(){super(),this.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _n([0,2,0,0,2,0],2))}},e3=new Id,Vs=class{constructor(e){this._mesh=new Yt(e3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wc=class extends ri{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hs.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Vs(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ro=class extends ri{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tc=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ac=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,n=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wc(Ec),this.copyPass.material.blending=Bi,this.clock=new vc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ro!==void 0&&(a instanceof Ro?i=!0:a instanceof Tc&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rc=class extends ri{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var R0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sa=class t extends ri{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(r,a,{type:Ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Fn(r,a,{type:Ri});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Fn(r,a,{type:Ri});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=R0;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ec;this.copyUniforms=Hs.clone(h.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ge,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new Vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sa.BlurDirectionX=new pe(1,0);Sa.BlurDirectionY=new pe(0,1);var C0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cc=class extends ri{constructor(){super();let e=C0;this.uniforms=Hs.clone(e.uniforms),this.material=new gc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Md?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ed?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wd&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Gs=Math.PI*2,Co=-3.3,t3=3.25,Ic=t3-Co,Pc=3.64,n3=4.55,vn=(t,e,n)=>Math.min(n,Math.max(e,t)),cs=(t,e,n)=>t+(e-t)*n,Ea=(t,e,n)=>{let i=vn((n-t)/(e-t),0,1);return i*i*(3-2*i)},i3=t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2);function s3(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Dd(t){t=vn(t,0,1);let e=2.28*Math.pow(1-t,.93)+.13,n=((t*5.15+.08)%1+1)%1,i=.86+.19*Math.pow(n,.72);return e*i}var Lc=`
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
`,r3=`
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
    float h = clamp((position.y - (${Co.toFixed(3)})) / ${Ic.toFixed(3)}, 0.0, 1.0);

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
`,a3=`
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
`,o3=`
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
`,l3=`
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
`,c3=`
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
`,h3=`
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
`,u3=`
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
`,d3=`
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
`;function f3(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.85)"),n.addColorStop(.4,"rgba(255,255,255,.28)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new ya(t);return i.colorSpace=Wt,i}function p3(){let n=document.createElement("canvas");n.width=1024,n.height=772;let i=n.getContext("2d"),s=24;function r(l,c,h,d,u){i.beginPath(),i.moveTo(l+u,c),i.arcTo(l+h,c,l+h,c+d,u),i.arcTo(l+h,c+d,l,c+d,u),i.arcTo(l,c+d,l,c,u),i.arcTo(l,c,l+h,c,u),i.closePath()}r(4,4,1016,764,s);let a=i.createLinearGradient(0,0,1024,772);a.addColorStop(0,"#fbf2dd"),a.addColorStop(.5,"#f4e8cd"),a.addColorStop(1,"#e7d7b6"),i.fillStyle=a,i.fill(),i.lineWidth=5,i.strokeStyle="rgba(132,105,58,.42)",i.stroke(),r(17,17,990,738,s-8),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,.55)",i.stroke();let o=new ya(n);return o.colorSpace=Wt,o.anisotropy=8,o}function m3(t,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=128;let r=s.getContext("2d"),a=e?64:62,o=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;for(r.font=o,r.textAlign="center",r.textBaseline="middle";r.measureText(t).width>940&&a>30;)a-=4,r.font=e?`${a}px "KaiTi","STKaiti","SimSun",serif`:`italic 500 ${a}px Georgia,"Times New Roman",serif`;r.fillStyle="#58482e",r.fillText(t,1024/2,128/2+4);let l=new ya(s);return l.colorSpace=Wt,l.anisotropy=8,l}function P0(t,e={}){let n=new _o({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=Ao,n.toneMappingExposure=1,n.outputColorSpace=Wt;let i=1.55,s=new lc,r=new Un(34,1,.1,90);r.position.set(0,.05,15.2);let a=new Ac(n);a.setPixelRatio(1);let o=new Rc(s,r);a.addPass(o);let l=new Sa(new pe(1280,720),.42,.34,.8);a.addPass(l),a.addPass(new Cc);let c=f3(),h=p3(),d=new _c,u=s3(20251225),f={value:new Ge(1,1,1)},g=new Ge(1,1,1),_=new Ge(1.26,.56,1.08),m=new Ge(1,1,1);function p(){let z=new Float32Array(12600),T=new Float32Array(4200),G=new Float32Array(4200),oe=new Float32Array(4200),Ie=new Float32Array(4200*3),fe=[[.78,.9,1],[1,1,1],[.66,.88,1],[.88,.96,1],[.78,.96,.94]];for(let Ke=0;Ke<4200;Ke++){z[Ke*3]=(u()-.5)*23,z[Ke*3+1]=(u()-.5)*12.4,z[Ke*3+2]=-4+u()*6.2,T[Ke]=.36+Math.pow(u(),2.4)*2.2,G[Ke]=u(),oe[Ke]=u()<.45?.76+u()*.2:0;let ke=fe[Math.floor(u()*fe.length)];Ie[Ke*3]=ke[0],Ie[Ke*3+1]=ke[1],Ie[Ke*3+2]=ke[2]}let he=new nn;he.setAttribute("position",new ft(z,3)),he.setAttribute("aSize",new ft(T,1)),he.setAttribute("aSeed",new ft(G,1)),he.setAttribute("aShape",new ft(oe,1)),he.setAttribute("aCol",new ft(Ie,3)),he.boundingSphere=new ii(new P(0,0,0),50);let Ce=new kt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:f,uSizeMul:{value:1},uSpreadX:{value:1}},vertexShader:c3,fragmentShader:h3,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn}),ve=new zs(he,Ce);return ve.frustumCulled=!1,ve.renderOrder=2,s.add(ve),{pts:ve,mat:Ce}}let M=p();function v(){let z=new Float32Array(5100),T=new Float32Array(1700),G=new Float32Array(1700),oe=new Float32Array(1700*3),Ie=[[.75,.87,1],[1,1,1],[1,.9,.72],[.62,.85,1],[.72,1,.9]];for(let ve=0;ve<1700;ve++){z[ve*3]=(u()-.5)*28,z[ve*3+1]=(u()-.5)*11.5,z[ve*3+2]=-12+u()*9,T[ve]=.35+Math.pow(u(),3)*1.2,G[ve]=u();let Ke=Ie[Math.floor(u()*Ie.length)];oe[ve*3]=Ke[0],oe[ve*3+1]=Ke[1],oe[ve*3+2]=Ke[2]}let fe=new nn;fe.setAttribute("position",new ft(z,3)),fe.setAttribute("aSize",new ft(T,1)),fe.setAttribute("aSeed",new ft(G,1)),fe.setAttribute("aCol",new ft(oe,3)),fe.boundingSphere=new ii(new P(0,0,0),60);let he=new kt({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uTint:f},vertexShader:u3,fragmentShader:Lc,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn}),Ce=new zs(fe,he);return Ce.frustumCulled=!1,Ce.renderOrder=1,s.add(Ce),{pts:Ce,mat:he}}let w=v(),I={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uAssemble:{value:1},uPulse:{value:0},uPixelRatio:{value:1},uTint:f,uTreeDim:{value:1}},C=new kt({uniforms:I,vertexShader:r3,fragmentShader:Lc,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn});function A(){let oe=new Float32Array(76500),Ie=new Float32Array(25500*3),fe=new Float32Array(25500*3),he=new Float32Array(25500*3),Ce=new Float32Array(25500),ve=new Float32Array(25500),Ke=[[.78,.94,1],[.52,.8,1],[.93,.98,1],[.6,.95,.92],[.74,.86,1],[.86,.93,1]],ke=[[1,.86,.62],[1,.78,.48],[1,.93,.78],[1,.66,.52],[1,.76,.84]],et=0;function Pt(W,De,Ne){let Re=.95+(1-De)*4.55+Math.pow(u(),2)*.9,it=Ne+(u()-.5)*.32;Ie[W*3]=Math.cos(it)*Re,Ie[W*3+1]=(De-.52)*1.95+Math.sin(it*3+De*6)*.24+(u()-.5)*.45,Ie[W*3+2]=Math.sin(it)*Re*.55}function Bt(W){he[W*3]=u()*2-1,he[W*3+1]=u()*2-1,he[W*3+2]=u()*2-1}for(let W=0;W<24e3;W++,et++){let De=Math.pow(u(),1.5),Ne=u()*Gs,Re=Dd(De),it=.22+.8*Math.pow(u(),.42),wt=Re*it,Dt=Co+De*Ic+(u()-.5)*.07;oe[et*3]=Math.cos(Ne)*wt,oe[et*3+1]=Dt,oe[et*3+2]=Math.sin(Ne)*wt*.92,Pt(et,De,Ne),Bt(et);let Hn=u()<.09,Vn=(Hn?ke:Ke)[Math.floor(u()*(Hn?ke.length:Ke.length))],Zi=.62+u()*.5;fe[et*3]=Vn[0]*Zi,fe[et*3+1]=Vn[1]*Zi,fe[et*3+2]=Vn[2]*Zi,Ce[et]=.12+Math.pow(u(),2.1)*.32,ve[et]=u()}for(let W=0;W<1500;W++,et++){let De=.05+u()*.86,Ne=u()*Gs,Re=Dd(De)*(.95+u()*.07),it=Co+De*Ic+(u()-.5)*.05;oe[et*3]=Math.cos(Ne)*Re,oe[et*3+1]=it,oe[et*3+2]=Math.sin(Ne)*Re*.92,Pt(et,De,Ne),Bt(et);let wt=ke[Math.floor(u()*ke.length)],Dt=.82+u()*.5;fe[et*3]=wt[0]*Dt,fe[et*3+1]=wt[1]*Dt,fe[et*3+2]=wt[2]*Dt,Ce[et]=.4+Math.pow(u(),1.8)*.78,ve[et]=u()}let It=new nn;It.setAttribute("position",new ft(oe,3)),It.setAttribute("aGal",new ft(Ie,3)),It.setAttribute("aCol",new ft(fe,3)),It.setAttribute("aRand",new ft(he,3)),It.setAttribute("aSize",new ft(Ce,1)),It.setAttribute("aSeed",new ft(ve,1)),It.boundingSphere=new ii(new P(0,0,0),30);let gt=new zs(It,C);return gt.frustumCulled=!1,gt.renderOrder=10,s.add(gt),gt}let J=A(),b={uTime:{value:0},uExpansion:{value:0},uSpin:{value:1},uRibbonAlpha:{value:1},uTint:f},E=new kt({uniforms:b,vertexShader:a3,fragmentShader:o3,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn,side:Gn}),X=[{turns:4.5,dir:1,bottom:-3.24,top:3.12,phase:.5,width:.06,a:[.78,.94,1],b:[.55,.84,1]},{turns:3.25,dir:-1,bottom:-3.28,top:3.1,phase:2.2,width:.046,a:[.72,.94,1],b:[.8,.98,.92]},{turns:5.2,dir:1,bottom:-3.2,top:3.06,phase:4.1,width:.034,a:[1,.86,.62],b:[1,.76,.5]},{turns:2.45,dir:-1,bottom:-3.25,top:3.08,phase:5.2,width:.031,a:[.78,.78,1],b:[.9,.8,1]}];function ne(L){let G=new Float32Array(2646),oe=new Float32Array(882*3),Ie=new Float32Array(882*3),fe=new Float32Array(882*2),he=[];for(let Ke=0;Ke<=440;Ke++){let ke=Ke/440,et=cs(L.bottom,L.top,ke),Pt=vn((et-Co)/Ic,0,1),Bt=Math.max(Dd(Pt)*1.012,.085),It=L.phase+L.dir*ke*L.turns*Gs+.13*Math.sin(ke*11+L.phase*1.7),gt=Math.cos(It)*Bt,W=Math.sin(It)*Bt*.93,De=et+Math.sin(ke*26+L.phase)*.035,Ne=L.width*.5,Re=Ke*2,it=Ke*2+1;G[Re*3]=gt,G[Re*3+1]=De-Ne,G[Re*3+2]=W,G[it*3]=gt,G[it*3+1]=De+Ne,G[it*3+2]=W;let wt=.95+(1-Pt)*4.55,Dt=It*.94+.25;for(let Ui of[Re,it])oe[Ui*3]=Math.cos(Dt)*wt,oe[Ui*3+1]=(Pt-.52)*1.95+Math.sin(Dt*3+Pt*6)*.24,oe[Ui*3+2]=Math.sin(Dt)*wt*.55;let Hn=.5+.5*Math.sin(ke*Gs*2.2+L.phase*2),Vn=L.a,Zi=L.b,Ki=[cs(Vn[0],Zi[0],Hn),cs(Vn[1],Zi[1],Hn),cs(Vn[2],Zi[2],Hn)];for(let Ui of[Re,it])Ie[Ui*3]=Ki[0],Ie[Ui*3+1]=Ki[1],Ie[Ui*3+2]=Ki[2];fe[Re*2]=0,fe[Re*2+1]=ke,fe[it*2]=1,fe[it*2+1]=ke,Ke<440&&he.push(Re,it,Re+2,it,it+2,Re+2)}let Ce=new nn;Ce.setAttribute("position",new ft(G,3)),Ce.setAttribute("aGal",new ft(oe,3)),Ce.setAttribute("aCol",new ft(Ie,3)),Ce.setAttribute("aUv",new ft(fe,2)),Ce.setIndex(he),Ce.boundingSphere=new ii(new P(0,0,0),30);let ve=new Yt(Ce,E);return ve.frustumCulled=!1,ve.renderOrder=11,s.add(ve),ve}let me=X.map(ne),D=new Oi;function H(L,z){let T=new yo;for(let G=0;G<10;G++){let oe=G%2===0?L:z,Ie=Math.PI/2+G*Math.PI/5,fe=Math.cos(Ie)*oe,he=Math.sin(Ie)*oe;G===0?T.moveTo(fe,he):T.lineTo(fe,he)}return T.closePath(),T}{let L=new Eo(H(.55,.225)),z=new Xn({color:new Ge(1.25,1.05,.68),transparent:!0,opacity:.92,side:Gn,depthTest:!1,depthWrite:!1,blending:hn}),T=new Yt(L,z);T.renderOrder=14,D.add(T);let G=new Eo(H(.68,.28)),oe=new Xn({color:new Ge(.48,.42,.28),transparent:!0,opacity:.32,side:Gn,depthTest:!1,depthWrite:!1,blending:hn}),Ie=new Yt(G,oe);Ie.rotation.z=Math.PI/5,Ie.renderOrder=14,D.add(Ie);let fe=new mr(new ks({map:c,color:new Ge(1,.86,.6),transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1,blending:hn}));fe.scale.set(2.7,2.7,1),fe.renderOrder=13,D.add(fe),D.position.set(0,Pc,.12),s.add(D)}let q=[];function Q(L,z,T,G){let oe=new mc(L,L+z,140,1),Ie=new Xn({color:new Ge(G[0],G[1],G[2]),transparent:!0,opacity:T,side:Gn,depthTest:!1,depthWrite:!1,blending:hn}),fe=new Yt(oe,Ie);return fe.rotation.x=-Math.PI/2,fe.position.y=-3.72,fe.renderOrder=3,s.add(fe),fe}let Z=[Q(1.65,.012,.24,[.55,.88,1]),Q(2.25,.01,.13,[.7,.85,1]),Q(2.95,.008,.08,[.8,.78,1])],Y=[1.65,2.25,2.95],ie=1,ae=2/3,we=1.17,$=.882,te=.0475,be=-.36,Me=[],Oe=new Oi;s.add(Oe);let st=[{caption:"Paris in gold",cn:"\u91D1\u8272\u5DF4\u9ECE",src:"assets/photos/photo-1.jpg",x:-2.3,y:.34,rot:.1,s:.86},{caption:"Tulips by the canal",cn:"\u8FD0\u6CB3\u8FB9\u7684\u90C1\u91D1\u9999",src:"assets/photos/photo-2.jpg",x:1.66,y:1.63,rot:-.1,s:.8},{caption:"Painted heavens",cn:"\u7A79\u9876\u4E0A\u7684\u753B",src:"assets/photos/photo-3.jpg",x:2.02,y:-.87,rot:.09,s:.85},{caption:"Under a Roman sky",cn:"\u7F57\u9A6C\u7684\u6674\u7A7A",src:"assets/photos/photo-4.jpg",x:-2.26,y:-1.62,rot:-.11,s:.88},{caption:"A quiet afternoon",cn:"\u5B89\u9759\u7684\u5348\u540E",src:"assets/photos/photo-5.jpg",x:-.3,y:-2.37,rot:.06,s:.83},{caption:"A bouquet of joy",cn:"\u82B1\u4E0E\u597D\u5FC3\u60C5",src:"assets/photos/photo-6.jpg",x:2.2,y:-2.24,rot:-.08,s:.85},{caption:"Autumn by the lake",cn:"\u6E56\u7554\u79CB\u8272",src:"assets/photos/photo-7.jpg",x:-1.52,y:2.13,rot:-.07,s:.76},{caption:"Lamplight & leaves",cn:"\u706F\u706B\u4E0E\u665A\u98CE",src:"assets/photos/photo-8.jpg",x:2.26,y:.42,rot:.11,s:.82}],ot=[[.7,.9,1],[1,.88,.62],[.8,.9,1],[1,.86,.66]];function Ze({src:L,caption:z,cn:T="",compact:G,gal:oe,isCn:Ie=!1}){let fe=Me.length,he=new Oi,Ce=ot[fe%ot.length],ve=new Xn({map:c,color:new Ge(...Ce),transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,blending:hn}),Ke=new Yt(new Bs(2.5,2.5),ve);Ke.position.z=-.035,he.add(Ke);let ke=new Xn({map:h,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),et=new Yt(new Bs(we,$),ke);et.position.z=0,he.add(et);let Pt=new Xn({color:1846324,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),Bt=new Yt(new Bs(ie,ae),Pt);Bt.position.set(0,te,.005),he.add(Bt);let It=m3(z||"A memory to keep",Ie),gt=new Xn({map:It,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}),W=new Yt(new Bs(.92,.115),gt);W.position.set(0,be,.007),he.add(W),he.visible=!1,he.scale.setScalar(G.s),Oe.add(he);let De=!1,Ne=d.load(L,()=>{De=!0,Ne.colorSpace=Wt,Pt.map=Ne,Pt.color.set(16777215),Pt.needsUpdate=!0},void 0,()=>{});Ne.colorSpace=Wt,Ne.repeat.set(1,.8889),Ne.offset.set(0,.0556),Ne.wrapS=Ne.wrapT=ti,Ne.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let Re=100+fe*6;Ke.renderOrder=Re,et.renderOrder=Re+1,Bt.renderOrder=Re+2,W.renderOrder=Re+3;let it={index:fe,group:he,halo:Ke,bg:et,photoMesh:Bt,capMesh:W,haloMat:ve,bgMat:ke,photoMat:Pt,capMat:gt,tex:Ne,meta:{src:L,caption:z,cn:T},compact:G,gal:oe,alpha:0,targetAlpha:0,curPos:new P(G.x,G.y,.55),curScale:G.s,curRot:G.rot,order:Re,isSelected:!1,loaded:!1};return Me.push(it),it}function vt(){st.forEach((L,z)=>{let T={r:2.9+(z*7+3)%5*.4,ang:.75+z*2.399,y:(z%2===0?-1:1)*(.35+z%4*.32),phase:z*1.37};Ze({src:L.src,caption:L.caption,cn:L.cn,compact:{x:L.x,y:L.y,rot:L.rot,s:L.s},gal:T})})}vt();function B(L){let z=L-st.length,T=z*2.399+.35,G=1.05+.44*Math.sqrt(z+1.2),oe=vn(Math.cos(T)*G*1.58,-3.05,3.05),Ie=vn(.05+Math.sin(T)*G*1.08,-2.35,2.35);return{x:oe,y:Ie,rot:(z%3-1)*.085,s:.7+z%3*.035}}function yn({src:L,caption:z,cn:T="",isCn:G=!1}){let oe=Me.length,Ie=B(oe),fe={r:2.8+oe*3%5*.42,ang:oe*2.399+.5,y:(oe*.618%1-.5)*2.2,phase:oe*1.13};return Ze({src:L,caption:z,cn:T,compact:Ie,gal:fe,isCn:G})}let $e=.122,rt=.62;function Ue(L){let z=Math.sin(L),T=Math.cos(L),G=16*z*z*z,oe=13*T-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L);return{x:-G*$e,y:oe*$e+rt}}function Ft(L,z,T){let G=new Float32Array(z*3),oe=new Float32Array(z),Ie=new Float32Array(z),fe=new Float32Array(z*3),he=T.palette;for(let ke=0;ke<z;ke++){let et=u(),Pt=L.getPointAt(et),Bt=L.getPointAt(Math.min(1,et+.004)),It=Bt.x-Pt.x,gt=Bt.y-Pt.y,W=Math.hypot(It,gt)||1,De=-gt/W,Ne=It/W,Re=(u()+u()+u()-1.5)/1.5,it=(u()-.5)*.14;G[ke*3]=Pt.x+De*Re*T.thickness+(u()-.5)*.025,G[ke*3+1]=Pt.y+Ne*Re*T.thickness+(u()-.5)*.025,G[ke*3+2]=it,oe[ke]=vn(et+(u()-.5)*.006,0,1),Ie[ke]=T.size*(.5+Math.pow(u(),2)*1.5);let wt=he[Math.floor(u()*he.length)],Dt=.68+u()*.5;fe[ke*3]=wt[0]*Dt,fe[ke*3+1]=wt[1]*Dt,fe[ke*3+2]=wt[2]*Dt}let Ce=new nn;Ce.setAttribute("position",new ft(G,3)),Ce.setAttribute("aOffset",new ft(oe,1)),Ce.setAttribute("aSize",new ft(Ie,1)),Ce.setAttribute("aCol",new ft(fe,3)),Ce.boundingSphere=new ii(new P(0,0,0),30);let ve=new kt({uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0},uPixelRatio:{value:1},uTint:{value:new Ge(1,1,1)}},vertexShader:l3,fragmentShader:Lc,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn}),Ke=new zs(Ce,ve);return Ke.frustumCulled=!1,Ke.renderOrder=15,s.add(Ke),{pts:Ke,mat:ve}}class ht extends $n{getPoint(z,T=new P){let G=Ue(z*Gs);return T.set(G.x,G.y,.15)}}let S=new ht,F=Ft(S,5600,{thickness:.095,size:.85,palette:[[.72,.92,1],[.92,.98,1],[.58,.8,1],[.8,1,.97],[.85,.82,1]]}),se=new xo([new P(-6.6,2.35,.5),new P(-4.7,2.9,.4),new P(-3.3,2,.3),new P(-2.45,.65,.2),new P(-2.95,-.7,.2),new P(-1.45,-1.05,.25),new P(.3,-.35,.3),new P(1.35,.65,.25),new P(.72,1.38,.2),new P(0,Ue(0).y,.15)],!1,"catmullrom",.5),j=Ft(se,720,{thickness:.03,size:.7,palette:[[.7,.9,1],[1,1,1],[.8,.9,1]]});j.pts.visible=!1;let K=new mr(new ks({map:c,color:new Ge(1.8,1.9,2),transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:hn}));K.scale.set(1.15,1.15,1),K.renderOrder=17,K.visible=!1,s.add(K);let Ae=new mr(new ks({map:c,color:new Ge(3,3,3.2),transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,blending:hn}));Ae.scale.set(.42,.42,1),Ae.renderOrder=18,Ae.visible=!1,K.add(Ae);let ce=new mr(new ks({map:c,color:new Ge(1,1,1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:hn}));ce.scale.set(1,1,1),ce.visible=!1,ce.renderOrder=20,s.add(ce);let de={life:0,max:1,size:5,r:1,g:1,b:1},qe=9e3,at=new Float32Array(qe*3),ee=new Float32Array(qe*3),Mt=new Float32Array(qe),Je=new nn;Je.setAttribute("position",new ft(at,3).setUsage(bc)),Je.setAttribute("aCol",new ft(ee,3).setUsage(bc)),Je.setAttribute("aSize",new ft(Mt,1).setUsage(bc)),Je.boundingSphere=new ii(new P(0,0,0),40);let tt=new kt({uniforms:{uPixelRatio:{value:1},uTint:f},vertexShader:d3,fragmentShader:Lc,transparent:!0,depthWrite:!1,depthTest:!1,blending:hn}),He=new zs(Je,tt);He.frustumCulled=!1,He.renderOrder=16,s.add(He);let xe=[],ut=["#9fe8ff","#ffffff","#ffe2a0","#c6b1ff","#8fdfff"],yt=["#ffe1a4","#ffd07a","#fff3d4","#ffbf86"],Ot=["#ffa7d6","#ffd0e8","#ffe5c2","#c7b2ff"],nt=L=>L.map(z=>new Ge(z)),re={ice:nt(["#9fe8ff","#e8f8ff","#74d8ff","#b8edff"]),white:nt(["#ffffff","#e8f4ff","#d6e6ff"]),gold:nt(yt),rose:nt(Ot),lilac:nt(["#c7b1ff","#e5d0ff","#9fb8ff","#ffffff"]),teal:nt(["#8fffe3","#c9fff4","#6fdfff","#ffffff"])};function R(L){let{x:z=0,y:T=0,z:G=0,count:oe=400,speed:Ie=2.2,colors:fe=re.ice,life:he=1.8,gravity:Ce=.45,drag:ve=1.1,size:Ke=.22,ring:ke=0,spread:et=.3}=L;for(let Pt=0;Pt<oe&&!(xe.length>=qe);Pt++){let Bt,It,gt;if(Math.random()<ke){let it=Math.random()*Gs,wt=Math.random()*.9+.25,Dt=Math.random()*Gs,Hn=Math.cos(it),Vn=Math.sin(it)*wt;Bt=Hn*Math.cos(Dt)-Vn*Math.sin(Dt),It=Hn*Math.sin(Dt)+Vn*Math.cos(Dt),gt=(Math.random()-.5)*.18}else{let it=Math.random()*Gs,wt=Math.acos(2*Math.random()-1),Dt=Math.sin(wt);Bt=Dt*Math.cos(it),It=Math.cos(wt)*.92,gt=Dt*Math.sin(it)*.62}let W=Ie*(.28+Math.pow(Math.random(),.62)*.78),De=fe[Math.floor(Math.random()*fe.length)],Ne=.72+Math.random()*.6,Re=he*(.62+Math.random()*.44);xe.push({x:z+(Math.random()-.5)*et,y:T+(Math.random()-.5)*et,z:G+(Math.random()-.5)*et*.8,vx:Bt*W,vy:It*W,vz:gt*W,life:Re,maxLife:Re,gravity:Ce,drag:ve,r:De.r*Ne,g:De.g*Ne,b:De.b*Ne,size:Ke*(.5+Math.pow(Math.random(),1.5)*1.35)})}}let _e=1.2;function ge(){let L=this.theme==="rose",z=this.mode==="greeting",T=z?re.gold:L?Ot:Math.random()<.5?yt:["#9fe8ff","#d8f2ff","#ffe2a0"],oe=(Math.random()<.5?-1:1)*(2.8+Math.random()*2.2),Ie=1.35+Math.random()*1.85;R({x:oe,y:Ie,z:-.4-Math.random(),count:300+Math.floor(Math.random()*120),speed:1.35+Math.random()*.75,colors:z?T:nt(T),life:1.7+Math.random()*.5,gravity:.32,drag:1.25,size:.17,ring:.18})}function Qe(L){let z=xe.length;for(let T=z-1;T>=0;T--){let G=xe[T];if(G.life-=L,G.life<=0){xe[T]=xe[z-1],xe.pop(),z--;continue}let oe=Math.exp(-G.drag*L);G.vx*=oe,G.vy*=oe,G.vz*=oe,G.vy-=G.gravity*L,G.x+=G.vx*L,G.y+=G.vy*L,G.z+=G.vz*L}z=xe.length;for(let T=0;T<z;T++){let G=xe[T],oe=vn(G.life/G.maxLife,0,1),Ie=Math.pow(oe,.72),fe=.86+.14*Math.sin(G.life*40+T*1.7);at[T*3]=G.x,at[T*3+1]=G.y,at[T*3+2]=G.z,ee[T*3]=G.r*Ie*fe,ee[T*3+1]=G.g*Ie*fe,ee[T*3+2]=G.b*Ie*fe,Mt[T]=G.size*(.45+.55*oe)}Je.setDrawRange(0,z),Je.attributes.position.needsUpdate=!0,Je.attributes.aCol.needsUpdate=!0,Je.attributes.aSize.needsUpdate=!0}function Xe(){xe.length=0,Je.setDrawRange(0,0)}function Rt(L,z,T,G,oe,Ie,fe,he=.6){ce.position.set(L,z,T),de.life=he,de.max=he,de.size=G,de.r=oe,de.g=Ie,de.b=fe,ce.visible=!0}let Se={mode:"intro",introT:null,introPrev:-1,expansion:0,expansionTarget:0,spin:1,spinTarget:1,selected:-1,theme:"aurora",turbo:!1,memoryZoom:1,pointerX:0,pointerY:0,hoverIndex:-1,time:0,greetDim:1,startTime:0,ambientTimer:1.2,introEventIdx:0,distanceScale:1,viewAspect:1.777,width:1280,height:720,dpr:1,phone:!1},en=[{t:3.02,x:0,y:.35,z:0,count:2400,speed:4.3,colors:re.ice.concat(re.white,re.gold,re.lilac),life:2.15,gravity:.55,drag:1.15,size:.22,ring:.25,spread:.6},{t:3.34,x:-3.3,y:1.62,z:-.5,count:820,speed:2.5,colors:re.gold,life:1.75,gravity:.42,drag:1.2,size:.19,ring:.22},{t:3.62,x:3.35,y:1.15,z:-.4,count:820,speed:2.6,colors:re.teal,life:1.8,gravity:.38,drag:1.2,size:.19,ring:.22},{t:4.02,x:-1.95,y:-.85,z:-.4,count:560,speed:2.05,colors:re.gold,life:1.5,gravity:.45,drag:1.25,size:.17,ring:.18},{t:4.32,x:2.02,y:-1.02,z:-.5,count:560,speed:2.15,colors:re.ice,life:1.6,gravity:.4,drag:1.25,size:.17,ring:.18},{t:8.03,x:0,y:Pc,z:.6,count:260,speed:1.25,colors:re.gold.concat(re.white),life:1.35,gravity:.05,drag:1.45,size:.19,ring:0}],bn=[{t:3.02,x:0,y:.35,z:0,size:8.5,r:1,g:.95,b:.8,dur:.7},{t:5.02,x:0,y:.2,z:0,size:12.5,r:.8,g:.95,b:1,dur:.85},{t:8.03,x:0,y:Pc,z:.8,size:3.4,r:1,g:.88,b:.65,dur:.65}];function Ct(){Se.introT=0,Se.introPrev=-1,Se.introEventIdx=0,Se.expansion=0,Se.expansionTarget=0,Se.spin=1,Se.spinTarget=1,Se.selected=-1,Se.mode="intro",Se.ambientTimer=1.2,Xe(),de.life=0,ce.visible=!1,F.mat.uniforms.uProgress.value=0,F.mat.uniforms.uFade.value=0,j.mat.uniforms.uProgress.value=0,j.mat.uniforms.uFade.value=0,j.pts.visible=!1,K.visible=!1,Ae.visible=!1,I.uAssemble.value=-1,b.uRibbonAlpha.value=0,Z.forEach(L=>{L.visible=!1}),Me.forEach(L=>{L.alpha=0,L.targetAlpha=0,L.group.visible=!1})}function Mn(L){Se.mode=L,L==="memory"&&Se.selected<0&&(Se.selected=Me.length?0:-1),L!=="memory"&&L!=="greeting"&&L!=="galaxy"&&(Se.selected=-1)}function ci(L){if(L===Se.selected)return;if(Se.selected=L,L<0){Me.forEach(T=>{T.isSelected=!1});return}Me.forEach(T=>{T.isSelected=T.index===L});let z=Me[L];z&&(z.halo.renderOrder=2e3,z.bg.renderOrder=2001,z.photoMesh.renderOrder=2002,z.capMesh.renderOrder=2003)}function $h(L){if(L===Me[Se.selected])return;let z=L.order;L.halo.renderOrder=z,L.bg.renderOrder=z+1,L.photoMesh.renderOrder=z+2,L.capMesh.renderOrder=z+3}function Ja(){let L=window.innerWidth,z=window.innerHeight,T=Math.min(window.devicePixelRatio||1,i);Se.width=L,Se.height=z,Se.dpr=T,Se.viewAspect=L/z,Se.phone=L<=560&&z>L*1.2,Se.distanceScale=Math.max(1,1.58/Se.viewAspect),n.setPixelRatio(T),n.setSize(L,z,!1),a.setPixelRatio(T),a.setSize(L,z),r.aspect=L/z,r.updateProjectionMatrix(),[C,E].forEach(G=>{G.uniforms.uPixelRatio&&(G.uniforms.uPixelRatio.value=T)}),M.mat.uniforms.uPixelRatio.value=T,w.mat.uniforms.uPixelRatio.value=T,tt.uniforms.uPixelRatio.value=T,F.mat.uniforms.uPixelRatio.value=T,j.mat.uniforms.uPixelRatio.value=T,l.strength=Se.viewAspect<1?.34:.42}window.addEventListener("resize",Ja),Ja();function Vr(L){Se.theme=L,g.copy(L==="rose"?_:m)}function ll(L,z){Se.pointerX=L,Se.pointerY=z}function Gr(L){Se.introT=L}function cl(){Se.introT=null,Se.mode="compact",F.mat.uniforms.uFade.value=0,F.pts.visible=!1,j.pts.visible=!1,j.mat.uniforms.uFade.value=0,K.visible=!1,Ae.visible=!1,I.uAssemble.value=1,b.uRibbonAlpha.value=1,Se.expansion=0,Se.expansionTarget=0,Xe()}function hl(L){Se.expansionTarget=vn(L,0,1)}function qh(L){Se.expansion=vn(L,0,1),Se.expansionTarget=Se.expansion}function Yh(L){Se.spinTarget=L}function jh(){return Se.expansion}function y(L=.25){Se.pulse=Math.max(Se.pulse||0,L)}function U(){return Me.length}function k(L){return Me[L]?Me[L].meta:null}function V(){return Me.map(L=>({index:L.index,caption:L.meta.caption,cn:L.meta.cn,src:L.meta.src}))}let O=new P,Ee=new P(0,.05,15.2);function Be(L,z){let T=Se;T.time=L,z=Math.min(Math.max(z,1e-4),.05);let G=T.expansionTarget,oe=T.spinTarget;T.mode==="intro"?(G=0,oe=1):T.mode==="galaxy"?(G=1,oe=T.turbo?3.9:1):T.mode==="memory"?(G=1,oe=.55):T.mode==="greeting"?(G=0,oe=.35):(G=0,oe=1),T.expansionTarget=G,T.spinTarget=oe;let Ie=T.mode==="greeting"?4.5:T.mode==="memory"||T.mode==="galaxy"?4.4:4.8;T.expansion+=(G-T.expansion)*(1-Math.exp(-z*Ie)),Math.abs(G-T.expansion)<6e-4&&(T.expansion=G),T.spin+=(oe-T.spin)*(1-Math.exp(-z*3.2)),f.value.lerp(g,1-Math.exp(-z*3.6));let fe=T.mode==="greeting"?.28:1;T.greetDim+=(fe-T.greetDim)*(1-Math.exp(-z*3));let he=T.introT,Ce=1,ve=1;if(he!=null){Ce=he<4.95?-1:vn((he-4.95)/2.75,0,1),Ce=Ce<0?-1:Ce*Ce*(3-2*Ce),ve=Ea(6.5,8.5,he),T.introPrev<0&&(T.introPrev=-.001);for(let Re of en)T.introPrev<Re.t&&he>=Re.t&&R(Re);for(let Re of bn)T.introPrev<Re.t&&he>=Re.t&&Rt(Re.x,Re.y,Re.z,Re.size,Re.r,Re.g,Re.b,Re.dur);T.introPrev=he;let W=vn((he-.92)/1.6,0,1),De=he>3;F.mat.uniforms.uProgress.value=De?1:W,F.mat.uniforms.uFade.value=De?1-Ea(3,3.32,he):W>0?1:0,F.pts.visible=he>=.92&&he<3.35;let Ne=vn((he-.1)/.85,0,1);if(j.mat.uniforms.uProgress.value=Ne,j.mat.uniforms.uFade.value=he<3?1-Ea(2.65,3,he):0,j.pts.visible=he>=.02&&he<3,Ne>.01&&he<3){let Re=se.getPointAt(Ne);K.position.copy(Re),K.visible=!0,Ae.visible=!0;let it=.9+.25*Math.sin(L*12);K.scale.setScalar(1+.35*Ne+.1*it)}else if(he>=.92&&he<3){let Re=S.getPointAt(W);K.position.copy(Re),K.visible=he<3,Ae.visible=he<3,K.scale.setScalar(.95+.2*Math.sin(L*8))}else K.visible=!1,Ae.visible=!1}else F.pts.visible&&(F.pts.visible=!1,F.mat.uniforms.uFade.value=0),j.pts.visible&&(j.pts.visible=!1,j.mat.uniforms.uFade.value=0),K.visible&&(K.visible=!1,Ae.visible=!1);if(I.uAssemble.value=he==null?1:Ce<0?-1:Ce,b.uRibbonAlpha.value=ve,he==null&&T.mode!=="memory"&&(T.ambientTimer-=z,T.ambientTimer<=0)){let W=T.mode==="galaxy"?1.9:T.mode==="greeting"?2.5:3.2;T.ambientTimer=W+Math.random()*2.3,xe.length<3500&&ge.call(T)}T.pulse=Math.max(0,(T.pulse||0)-z*3);let Ke;if(T.phone){let W=vn(10.5/T.viewAspect,21.8,24.5);if(T.mode==="intro"){let De=15.2*T.distanceScale,Ne=Ea(4.95,6.7,T.introT==null?99:T.introT);Ke=cs(De,W,Ne)}else T.mode==="galaxy"?Ke=18.6/T.viewAspect:T.mode==="memory"?Ke=11.6/T.viewAspect:T.mode==="greeting"?Ke=13.6/T.viewAspect:Ke=W}else{let W=T.distanceScale,De=0;T.mode==="galaxy"?De=.75:T.mode==="memory"?De=.32:T.mode==="greeting"&&(De=.05),Ke=(15.2+De)*W}r.position.z+=(Ke-r.position.z)*(1-Math.exp(-z*2.6));let ke=T.pointerX*.34,et=T.pointerY*.22;if(r.position.x+=(ke-r.position.x)*(1-Math.exp(-z*2)),r.position.y+=(.05+et-r.position.y)*(1-Math.exp(-z*2)),Ee.set(0,.05,0),r.lookAt(Ee),I.uTime.value=L,I.uExpansion.value=T.expansion,I.uSpin.value=T.spin,I.uPulse.value=T.pulse||0,I.uTreeDim.value=T.greetDim,b.uTime.value=L,b.uExpansion.value=T.expansion,b.uSpin.value=T.spin,M.mat.uniforms.uTime.value=L,T.phone){let W=2*Math.tan(Math.PI/180*17)*T.viewAspect*r.position.z,De=vn(10.5/T.viewAspect,21.8,24.5);M.mat.uniforms.uSpreadX.value=vn(W/23*1.04,.2,.78),M.mat.uniforms.uSizeMul.value=.36*(r.position.z/De)}else M.mat.uniforms.uSpreadX.value=1,M.mat.uniforms.uSizeMul.value=1;w.mat.uniforms.uTime.value=L,F.mat.uniforms.uTime.value=L,j.mat.uniforms.uTime.value=L,F.mat.uniforms.uTint.value.copy(f.value),j.mat.uniforms.uTint.value.copy(f.value);let Pt;if(he!=null){let W=vn((he-7.82)/.95,0,1);Pt=W<=0?0:i3(W)}else Pt=1+.045*Math.sin(L*1.9);D.visible=Pt>.002,D.scale.setScalar(Math.max(1e-4,Pt)),D.rotation.z=.04*Math.sin(L*.55)+(he!=null?(1-vn((he-7.82)/.95,0,1))*1.5:0),D.position.y=Pc+.025*Math.sin(L*.9),Z.forEach((W,De)=>{let Ne=Y[De],Re=Ne*(1+1.25*T.expansion)*(.95+.04*Math.sin(L*.7+De));W.scale.setScalar(Re/Ne);let it=he!=null?Ea(6.8,8.4,he):1;W.visible=it>.01,W.material.opacity=(De===0?.22:De===1?.12:.07)*it*(1-.45*T.expansion),W.rotation.z=L*(.05+De*.02)});let Bt=T.mode==="greeting",It=he!=null?Ea(6.9,8.3,he):Bt?0:1;for(let W of Me){let De=W.index,Ne,Re,it,wt,Dt,Hn=It,Vn=T.hoverIndex===De&&(T.mode==="compact"||T.mode==="galaxy");if(T.mode==="memory"&&De===T.selected)Ne=0,Re=.06,it=1.6,wt=n3*(T.memoryZoom||1),Dt=0,Hn=1;else if(T.mode==="memory"){let hi=W.gal.r,Es=W.gal.ang+L*(.055+.06*hi)*T.spin;Ne=Math.cos(Es)*hi,Re=W.gal.y+Math.sin(L*.7+Es*3+W.gal.phase)*.2,it=Math.sin(Es)*hi*.55,wt=.8+.07*Math.sin(L*.8+De),Dt=W.compact.rot*.6,Hn=1}else if(T.expansion>.02&&T.mode!=="greeting"){let hi=W.gal.r,Es=W.gal.ang+L*(.055+.06*hi)*T.spin,Av=Math.cos(Es)*hi,Rv=W.gal.y+Math.sin(L*.7+Es*3+W.gal.phase)*.2,Cv=Math.sin(Es)*hi*.55,Qa=T.expansion;Ne=cs(W.compact.x,Av,Qa),Re=cs(W.compact.y,Rv,Qa),it=cs(.55,Cv,Qa),wt=cs(W.compact.s,.84+.07*Math.sin(L*.8+De),Qa)*(Vn?1.07:1),Dt=W.compact.rot*(1-Qa)}else Ne=W.compact.x,Re=W.compact.y+Math.sin(L*.8+De*1.7)*.028,it=.55,wt=W.compact.s*(Vn?1.09:1)+.006*Math.sin(L*.9+De),Dt=W.compact.rot+.012*Math.sin(L*.7+De*1.1);let Zi=1-Math.exp(-z*(Hn>W.alpha?2.6:3.8));W.alpha+=(Hn-W.alpha)*Zi;let Ki=T.mode==="memory"&&De===T.selected?1-Math.exp(-z*5.2):1-Math.exp(-z*4.2);W.curPos.x+=(Ne-W.curPos.x)*Ki,W.curPos.y+=(Re-W.curPos.y)*Ki,W.curPos.z+=(it-W.curPos.z)*Ki,W.curScale+=(wt-W.curScale)*Ki,W.curRot+=(Dt-W.curRot)*Ki,W.group.position.copy(W.curPos),W.group.scale.setScalar(W.curScale),W.group.rotation.z=W.curRot;let Ui=W.alpha>.006;if(W.group.visible=Ui,Ui){W.bgMat.opacity=W.alpha,W.photoMat.opacity=W.alpha,W.capMat.opacity=W.alpha;let hi=T.mode==="memory"&&De===T.selected;W.haloMat.opacity=W.alpha*(hi?.16:Vn?.62:.44)*(.85+.15*Math.sin(L*1.7+De)),!hi&&W.halo.renderOrder>=2e3?(W.halo.renderOrder=W.order,W.bg.renderOrder=W.order+1,W.photoMesh.renderOrder=W.order+2,W.capMesh.renderOrder=W.order+3):hi&&W.halo.renderOrder<2e3&&(W.halo.renderOrder=2e3,W.bg.renderOrder=2001,W.photoMesh.renderOrder=2002,W.capMesh.renderOrder=2003),W.bgMat.color.setRGB(1,1,1),W.photoMat.color.setRGB(1,1,1),W.capMat.color.setRGB(1,1,1)}}if(he==null&&(T.mode==="compact"||T.mode==="galaxy")){let W=-1,De=.055*.055*(16/9)/T.viewAspect;for(let Ne of Me){if(Ne.alpha<.4)continue;O.copy(Ne.group.position).project(r);let Re=O.x-T.pointerX,it=O.y-T.pointerY,wt=Re*Re+it*it*.56;wt<De&&(De=wt,W=Ne.index)}T.hoverIndex=W}else T.hoverIndex=-1;if(de.life>0){de.life-=z;let W=vn(de.life/de.max,0,1);ce.visible=de.life>0;let De=de.size*(1.15-.55*W+.08*Math.sin((1-W)*10));ce.scale.set(De,De,1),ce.material.color.setRGB(de.r,de.g,de.b),ce.material.opacity=.62*Math.pow(W,1.2)*(.85+.15*Math.sin(L*30))}else ce.visible=!1;Qe(z);let gt=T.mode==="greeting"?.5:T.mode==="galaxy"?.46:.42;l.strength+=(gt-l.strength)*(1-Math.exp(-z*2))}function je(){a.render()}return Ct(),{scene:s,camera:r,renderer:n,composer:a,bloomPass:l,state:Se,treeUniforms:I,ribbonUniforms:b,resetIntro:Ct,setMode:Mn,setSelected:ci,setIntroTime:Gr,skipIntro:cl,setExpansionTarget:hl,snapExpansion:qh,setSpin:Yh,getExpansion:jh,setTheme:Vr,setPointer:ll,pulse:y,addPhoto:yn,getPhotoCount:U,getPhotoMeta:k,getPhotos:V,update:Be,render:je,resize:Ja,spawnBurst:R,spawnFlash:Rt,photos:Me,_clearFireworks:Xe}}var La=typeof self<"u"?self:{};function $g(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=La,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Ht(t,e){t=t.split(".");for(var n,i=La;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function xr(){throw Error("Invalid UTF8")}function L0(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Nd,g3,Dc=void 0,_3=typeof TextDecoder<"u",v3=typeof TextEncoder<"u";function qg(t){if(v3)t=(g3||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var I0=$g(748402147,!0),x3=$g(1904398745,!1);function D0(){var t=La.navigator;return t&&(t=t.userAgent)?t:""}function dh(t){return dh[" "](t),t}dh[" "]=function(){};var Yg={},Oo=null;function y3(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),d=Oo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}jg();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function jg(){if(!Oo){Oo={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));Yg[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Oo[r]===void 0&&(Oo[r]=s)}}}}var b3=typeof Uint8Array<"u",Zg=!(D0().indexOf("Trident")!=-1||D0().indexOf("MSIE")!=-1)&&typeof btoa=="function",N0=/[-_.]/g,M3={"-":"+",_:"/",".":"="};function S3(t){return M3[t]||""}function Kg(t){if(!Zg)return y3(t);t=N0.test(t)?t.replace(N0,S3):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function gf(t){return b3&&t!=null&&t instanceof Uint8Array}var Ia={};function _f(t){Jg(Ia);var e=t.h;return(e=e==null||gf(e)?e:typeof e=="string"?Kg(e):null)==null?e:t.h=e}var E3,Hi=class{i(){return new Uint8Array(_f(this)||0)}constructor(t,e){if(Jg(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Ar(){return E3||=new Hi(null,Ia)}function Jg(t){if(t!==Ia)throw Error("illegal external caller")}function Qg(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var w3=void 0;function Vo(t){return Qg(t=Error(t),"warning"),t}function Da(t,e){if(t!=null){var n=w3??={},i=n[t]||0;i>=e||(n[t]=i+1,Qg(t=Error(),"incident"),(function(s){La.setTimeout(()=>{throw s},0)})(t))}}function Pr(){return typeof BigInt=="function"}var za=typeof Symbol=="function"&&typeof Symbol()=="symbol";function xs(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var js,T3=xs("jas",void 0,!0),U0=xs(void 0,"0di"),Po=xs(void 0,"1oa"),Vi=xs(void 0,Symbol()),A3=xs(void 0,"0ub"),R3=xs(void 0,"0ubs"),Wd=xs(void 0,"0ubsb"),C3=xs(void 0,"0actk"),e1=xs("m_m","Ka",!0),t1={Ba:{value:0,configurable:!0,writable:!0,enumerable:!1}},n1=Object.defineProperties,Le=za?T3:"Ba",F0=[];function qo(t,e){za||Le in t||n1(t,t1),t[Le]|=e}function an(t,e){za||Le in t||n1(t,t1),t[Le]=e}function Ha(t){return qo(t,34),t}function Go(t){return qo(t,8192),t}function vf(t,e){return 2&e&&(t|=2),1|t}an(F0,7),js=Object.freeze(F0);var i1={};function Na(t){return t!=null&&t[e1]===i1}function Bn(t,e){return e===void 0?t.i!==Rr&&!!(2&t.B[Le]):!!(2&e)&&t.i!==Rr}var Rr={};function fh(t,e){if(t!=null){if(typeof t=="string")t=t?new Hi(t,Ia):Ar();else if(!(t instanceof Hi))if(gf(t))t=t.length?new Hi(new Uint8Array(t),Ia):Ar();else{if(!e)throw Error();t=void 0}}return t}var Xc=class{constructor(e,n,i){this.h=e,this.i=n,this.m=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.m,e.value)),e}[Symbol.iterator](){return this}};function s1(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var P3={};function Zs(t){return 128&t?P3:void 0}function ph(t){return t.Ja=!0,t}var L3=ph(t=>typeof t=="number"),O0=ph(t=>typeof t=="string"),I3=ph(t=>typeof t=="boolean"),mh=typeof La.BigInt=="function"&&typeof La.BigInt(0)=="bigint";function jt(t){var e=t;if(O0(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(L3(e)&&!Number.isSafeInteger(e))throw Error(String(e));return mh?BigInt(t):t=I3(t)?t?"1":"0":O0(t)?t.trim()||"0":String(t)}var Xd=ph(t=>mh?t>=N3&&t<=F3:t[0]==="-"?B0(t,D3):B0(t,U3)),D3=Number.MIN_SAFE_INTEGER.toString(),N3=mh?BigInt(Number.MIN_SAFE_INTEGER):void 0,U3=Number.MAX_SAFE_INTEGER.toString(),F3=mh?BigInt(Number.MAX_SAFE_INTEGER):void 0;function B0(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var r1,O3=typeof Uint8Array.prototype.slice=="function";function Lr(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?yf(s,t,e,n):e.call(n,s,t)}function xf(t){var e=r1||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function a1(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Cr(t,e)}function B3(t,e){return jt(Pr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Cr(t,e))}function k3(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=a1(t,e))=="number"?n?-t:t:n?"-"+t:t}function o1(t,e){return Pr()?jt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):jt(gh(t,e))}function Cr(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Pr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+k0(n)+k0(t));return n}function k0(t){return t=String(t),"0000000".slice(t.length)+t}function gh(t,e){return 2147483648&e?Pr()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+yf(t,e,Cr):Cr(t,e)}function Ir(t,e,n){if(t.length<16)return Lr(Number(t),e,n);if(Pr())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?yf(s,r,e,n):e.call(n,s,r)}function yf(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Pi(t){return Array.prototype.slice.call(t)}var Mr=typeof BigInt=="function"?BigInt.asIntN:void 0,$d=typeof BigInt=="function"?BigInt.asUintN:void 0,Li=Number.isSafeInteger,Yo=Number.isFinite,$s=Math.trunc,z3=jt(0);function qd(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function oi(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function $c(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var H3=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Va(t){switch(typeof t){case"bigint":return!0;case"number":return Yo(t);case"string":return H3.test(t);default:return!1}}function gs(t){if(t!=null){if(!Yo(t))throw Vo("enum");t|=0}return t}function Dr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Yo(t)?0|t:void 0}function l1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Yo(t)?t>>>0:void 0}function c1(t,e){if(e??=1024,!Va(t))throw Vo("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return qc(t);case"bigint":return String(Mr(64,t));default:return Yd(t)}case 1024:switch(n){case"string":return d1(t);case"bigint":return jt(Mr(64,t));default:return jt(Li(t)?t:Yd(t))}case 0:switch(n){case"string":return qc(t);case"bigint":return jt(Mr(64,t));default:return bf(t)}default:return(function(i,s=`unexpected value ${i}!`){throw Error(s)})(e,"Unknown format requested type for int64")}}function h1(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function u1(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function bf(t){return t=$s(t),Li(t)?t:Lr(t,k3)}function Yd(t){return t=$s(t),Li(t)?String(t):Lr(t,gh)}function qc(t){var e=$s(Number(t));return Li(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),u1(t)?t:Ir(t,gh))}function d1(t){var e=$s(Number(t));return Li(e)?jt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Pr()?jt(Mr(64,BigInt(t))):jt(u1(t)?t:Ir(t,gh)))}function Yc(t){var e=typeof t;return t==null?t:e==="bigint"?jt(Mr(64,t)):Va(t)?e==="string"?d1(t):jt(Li(t)?t:Yd(t)):void 0}function Mf(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return jt(Mr(64,t));if(Va(t)){if(e==="string")return qc(t);if(e==="number")return bf(t)}}function V3(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return jt($d(64,t));if(Va(t)){if(e==="string")return e=$s(Number(t)),Li(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=h1(t)?t:Ir(t,Cr)),t;if(e==="number")return(function(n){return(n=$s(n))>=0&&Li(n)?n:Lr(n,a1)})(t)}}function f1(t){if(t==null||typeof t=="string"||t instanceof Hi)return t}function p1(t){if(typeof t!="string")throw Error();return t}function fs(t){if(t!=null&&typeof t!="string")throw Error();return t}function Tn(t){return t==null||typeof t=="string"?t:void 0}function Sf(t,e,n,i){return Na(t)?t:Array.isArray(t)?((i=(n=0|t[Le])|32&i|2&i)!==n&&an(t,i),new e(t)):(n?2&i?((t=e[U0])||(Ha((t=new e).B),t=e[U0]=t),e=t):e=new e:e=void 0,e)}function G3(t,e,n){return e?c1(t,1024):Yc(t)??(n?z3:void 0)}function W3(t){return t}var X3={},$3=(function(){try{return dh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ko=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},q3=$3?(Object.setPrototypeOf(ko.prototype,Map.prototype),Object.defineProperties(ko.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ko):class extends Map{constructor(){super()}};function z0(t){return t}function Ud(t){if(2&t.M)throw Error("Cannot mutate an immutable Map")}var Y3,_s=class extends q3{constructor(t,e,n=z0,i=z0){super(),this.M=0|t[Le],this.N=e,this.Y=n,this.ga=this.N?j3:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.M),super.set(a,o)}}ba(t){return Go(Array.from(super.entries(),t))}clear(){Ud(this),super.clear()}delete(t){return Ud(this),super.delete(this.Y(t,!0,!1))}entries(){if(this.N){var t=super.keys();t=new Xc(t,Z3,this)}else t=super.entries();return t}values(){if(this.N){var t=super.keys();t=new Xc(t,_s.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.N?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return Ud(this),(t=this.Y(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ga(e,!0,!0,this.N,!1,this.M))}Ga(t){var e=this.Y(t[0],!1,!0);t=t[1],t=this.N?t===void 0?null:t:this.ga(t,!1,!0,void 0,!1,this.M),super.set(e,t)}has(t){return super.has(this.Y(t,!1,!1))}get(t){t=this.Y(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.N;return n?((n=this.ga(e,!1,!0,n,this.ya,this.M))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function j3(t,e,n,i,s,r){return t=Sf(t,i,n,r),s&&(t=wf(t)),t}function Z3(t){return[t,this.get(t)]}function H0(){return Y3||=new _s(Ha([]),void 0,void 0,void 0,X3)}function _h(t){return Vi?t[Vi]:void 0}function jc(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}_s.prototype.toJSON=void 0;var K3,J3,Q3,jd=class{};function eE(t,e){e<100||Da(R3,1)}function vh(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=Vi;!s&&za&&a&&(r=t[a])&&jc(r,eE),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=o&&t[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--o:d=void 0,!c||128&e||s||(l=!0,r=(K3??W3)(r-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<o;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let g=u-h;(e??={})[g]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let g;u=+f,c&&!Number.isNaN(u)&&(g=u+h)<r?a[g]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=Vi)&&(t=_h(t))&&t instanceof jd&&(a[n]=(function(f){var g=new jd;return jc(f,(_,m,p)=>{g[m]=Pi(p)}),g.h=f.h,g})(t)),a}function tE(t){return t[0]=Wo(t[0]),t[1]=Wo(t[1]),t}function Wo(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Xd(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Le];return t.length===0&&1&e?void 0:vh(t,e,Wo)}if(Na(t))return m1(t);if(t instanceof Hi){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(Zg){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),jg(),n=Yg[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof _s?t=t.size!==0?t.ba(tE):void 0:void 0}return t}function m1(t){return vh(t=t.B,0|t[Le],Wo)}function Sr(t,e){return g1(t,e[0],e[1])}function g1(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Le],I0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(I0)throw Error("carr");Da(C3,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&an(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return an(t,64|s|i),t}function nE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Le];return t.length===0&&1&n?void 0:V0(t,n,e)}if(Na(t))return G0(t);if(t instanceof _s){if(2&(e=t.M))return t;if(!t.size)return;if(n=Ha(t.ba()),t.N)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:Na(s)?G0(s):Array.isArray(s)?V0(s,0|s[Le],!!(32&e)):void 0,i[1]=s}return n}return t instanceof Hi?t:void 0}function V0(t,e,n){return 2&e||(!n||4096&e||16&e?t=Ga(t,e,!1,n&&!(16&e)):(qo(t,34),4&e&&Object.freeze(t))),t}function Ef(t,e,n){return t=new t.constructor(e),n&&(t.i=Rr),t.u=Rr,t}function G0(t){var e=t.B,n=0|e[Le];return Bn(t,n)?t:Tf(t,e,n)?Ef(t,e):Ga(e,n)}function _1(t){var e=t.B,n=0|e[Le];return Tf(t,e,n)?Ef(t,e,!0):new t.constructor(Ga(e,n,!1))}function Ga(t,e,n,i){return i??=!!(34&e),t=vh(t,e,nE,i),i=32,n&&(i|=2),an(t,e=16769217&e|i),t}function wf(t){var e=t.B,n=0|e[Le];return Bn(t,n)?Tf(t,e,n)?Ef(t,e,!0):new t.constructor(Ga(e,n,!1)):t}function Wa(t){if(t.i!==Rr)return!1;var e=t.B;return qo(e=Ga(e,0|e[Le]),2048),t.B=e,t.i=void 0,t.u=void 0,!0}function Nr(t){if(!Wa(t)&&Bn(t,0|t.B[Le]))throw Error()}function Ks(t,e){e===void 0&&(e=0|t[Le]),32&e&&!(4096&e)&&an(t,4096|e)}function Tf(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(an(e,2|n),t.i=Rr,!0)}var v1=jt(0),Ws={};function Xt(t,e,n,i){if((e=Gi(t.B,e,void 0,i))!==null||n&&t.u!==Rr)return e}function Gi(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function lt(t,e,n,i){Nr(t);var s=t.B;return rn(s,0|s[Le],e,n,i),t}function rn(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Le])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function x1(t,e){return Na(t=Gi(t.B,e))||Array.isArray(t)}function y1(t,e,n){return x1(t,e=E1(t,n)===e?e:-1)}function yr(t,e,n,i,s){var r=t.B,a=0|r[Le];i=i&&i!==4?i!==1&&(t?Bn(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Wa(t)&&(a=0|(r=t.B)[Le]);var o=(t=Af(r,e))===js?7:0|t[Le],l=vf(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(an(t,l),2&l&&Object.freeze(t)),b1(t,l,r,a,e,i,c,s)}function b1(t,e,n,i,s,r,a,o){var l=e,c=Ua(e);return c&&r===2&&(t=Pi(t),l=0,e=Er(e,i),i=rn(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&an(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&an(t,e))),2&e||!(4096&e||16&e)||Ks(n,i),t}function Af(t,e,n){return t=Gi(t,e,n),Array.isArray(t)?t:js}function Ua(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function M1(t){return fh(t,!0)}function S1(t){t=Pi(t);for(let e=0;e<t.length;e++){let n=t[e]=Pi(t[e]);Array.isArray(n[1])&&(n[1]=Ha(n[1]))}return Go(t)}function Aa(t,e,n,i){Nr(t),rn(t=t.B,0|t[Le],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Js(t,e,n){if(2&e)throw Error();var i=Zs(e),s=Af(t,n,i),r=s===js?7:0|s[Le],a=vf(r,e);return(2&a||Ua(a)||16&a)&&(a===r||Ua(a)||an(s,a),s=Pi(s),r=0,a=Er(a,e),rn(t,e,n,s,i)),(a&=-13)!==r&&an(s,a),s}function E1(t,e){return Cf(Rf(t=t.B),t,void 0,e)}function Rf(t){if(za)return t[Po]??(t[Po]=new Map);if(Po in t)return t[Po];var e=new Map;return Object.defineProperty(t,Po,{value:e}),e}function w1(t,e,n,i,s){var r=Rf(t),a=Cf(r,t,e,n,s);return a!==i&&(a&&(e=rn(t,e,a,void 0,s)),r.set(n,i)),e}function Cf(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Gi(e,o,s)!=null&&(r!==0&&(n=rn(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function Pf(t,e,n){var i=0|t[Le],s=Zs(i),r=Gi(t,n,s);if(Na(r)){if(!Bn(r))return Wa(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Ha(a));if(a){let o=0|a[Le];2&o&&(a=Ga(a,o))}return(a=Sr(a,e))!==r&&rn(t,i,n,a,s),a}function iE(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Gi(a,o,l,c)})(t,i,s,a=>{var o=Sf(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!Bn(i)&&Ks(t,e),i}function Et(t,e,n,i){var s=t.B,r=0|s[Le];if((e=iE(s,r,e,n,i))==null)return e;if(!Bn(t,r=0|s[Le])){let a=wf(e);a!==e&&(Wa(t)&&(r=0|(s=t.B)[Le]),Ks(s,r=rn(s,r,n,e=a,i)))}return e}function T1(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?Bn(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?Bn(t,n):2&n);(r===2||l)&&t&&Wa(t)&&(n=0|(e=t.B)[Le]);var c=(t=Af(e,s))===js?7:0|t[Le],h=vf(c,n);if(o=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let g=!f,_=!0,m=0,p=0;for(;m<d.length;m++){let M=Sf(d[m],i,!1,u);if(M instanceof i){if(!f){let v=Bn(M);g&&=!v,_&&=v}d[p++]=M}}p<m&&(d.length=p),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(an(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ua(h)&&(t=Pi(t),h=Er(h,n),n=rn(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=wf(d))&&(i[c]=h);l|=8,an(t,h=l=i.length?4096|l:-4097&l)}return b1(t,h,e,n,s,r,o,a)}function Ur(t,e,n){var i=t.B;return T1(t,i,0|i[Le],e,n,void 0,!1,!0)}function A1(t){return t==null&&(t=void 0),t}function We(t,e,n,i,s){return lt(t,n,i=A1(i),s),i&&!Bn(i)&&Ks(t.B),t}function ps(t,e,n,i){e:{var s=i=A1(i);Nr(t);let r=t.B,a=0|r[Le];if(s==null){let o=Rf(r);if(Cf(o,r,a,n)!==e)break e;o.set(n,0)}else a=w1(r,a,n,e);rn(r,a,e,s)}return i&&!Bn(i)&&Ks(t.B),t}function Zd(t,e,n){Nr(t);var i=t.B,s=0|i[Le];if(n==null)rn(i,s,e);else{var r=n===js?7:0|n[Le],a=r,o=Ua(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=Bn(d),c&&=!d,h&&=d)}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=Pi(n),a=0,r=Er(r,s)),r!==a&&an(n,r),s=rn(i,s,e,n),2&r||!(4096&r||16&r)||Ks(i,s)}return t}function Er(t,e){return-273&(2&e?2|t:-3&t)}function Zc(t,e,n,i){Nr(t);var s=t.B;t=T1(t,s,0|s[Le],n,e,2,!0),i=i??new n,t.push(i),e=n=t===js?7:0|t[Le],(i=Bn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&an(t,n),i||Ks(s)}function _i(t,e,n){return Dr(Xt(t,e,n))}function On(t,e){return Xt(t,e,void 0,oi)??0}function Kd(t,e,n,i){return Et(t,e,n=E1(t,i)===n?n:-1,void 0)}function Wi(t,e,n){if(n!=null){if(typeof n!="number"||!Yo(n))throw Vo("int32");n|=0}lt(t,e,n)}function Fd(t,e,n){return lt(t,e,n==null?n:c1(n))}function Oc(t,e,n){return lt(t,e,n==null?n:(function(i){if(!Va(i))throw Vo("uint64");switch(typeof i){case"string":var s=$s(Number(i));return Li(s)&&s>=0?i=jt(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Pr()?jt($d(64,BigInt(i))):jt(h1(i)?i:Ir(i,Cr))),i;case"bigint":return jt($d(64,i));default:return i>=0&&Li(i)||(i=(i=$s(i))>=0&&Li(i)?String(i):Lr(i,Cr)),jt(i)}})(n))}function Ve(t,e,n){lt(t,e,n==null?n:qd(n))}function vi(t,e,n){Aa(t,e,fs(n),"")}function Kc(t,e,n){{Nr(t);let a=t.B,o=0|a[Le];if(n==null)rn(a,o,e);else{var i=t=n===js?7:0|n[Le],s=Ua(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Pi(n),i=0,t=Er(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=p1(l);Object.is(l,c)||(r&&(n=Pi(n),i=0,t=Er(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=Pi(n),t=Er(t,o)),an(n,t)),rn(a,o,e,n)}}}function xh(t,e,n){Nr(t),yr(t,e,Tn,2,!0).push(p1(n))}var wa=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function yh(t,e){if(typeof t=="string")return new wa(Kg(t),e);if(Array.isArray(t))return new wa(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new wa(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new wa(t,!1);if(t.constructor===Hi)return e=_f(t)||new Uint8Array(0),new wa(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new wa(t,!1);throw Error()}function Lf(t,e){var n=0,i=0,s=0,r=t.i,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(wr(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function If(t){for(var e=0,n=t.h,i=n+10,s=t.i;n<i;){let r=s[n++];if(e|=r,!(128&r))return wr(t,n),!!(127&e)}throw Error()}function vs(t){return R1(t,!1)}function R1(t,e){var n=t.i,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return wr(t,i),r}function Xi(t){return vs(t)>>>0}function Jc(t){return Lf(t,o1)}function Jd(t){var e=t.i,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],wr(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function Qc(t){var e=Jd(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function sE(t){return vs(t)}function wr(t,e){if(t.h=e,e>t.m)throw Error()}function C1(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.m)throw Error();return t.h=e,n}function P1(t,e){if(e==0)return Ar();var n=C1(t,e);return t.ca&&t.v?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):O3?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Ar():new Hi(n,Ia)}var rE=class{constructor(t,e,n,i){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.init(t,e,n,i)}init(t,e,n,{ca:i=!1,fa:s=!1}={}){this.ca=i,this.fa=s,t&&(t=yh(t,this.fa),this.i=t.buffer,this.v=t.h,this.u=e||0,this.m=n!==void 0?this.u+n:this.i.length,this.h=this.u)}clear(){this.i=null,this.v=!1,this.h=this.m=this.u=0,this.ca=!1}},W0=[],Fa=0;function L1(t,e,n,i){if(eh.length){let s=eh.pop();return s.C(i),s.h.init(t,e,n,i),s}return new aE(t,e,n,i)}function I1(t){t.h.clear(),t.m=-1,t.i=-1,eh.length<100&&eh.push(t)}function D1(t){var e=t.h;if(e.h==e.m)return!1;t.u=t.h.h;var n=x3?R1(t.h,!0)>>>0:Xi(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.m=e,t.i=n,!0}function Bc(t){try{switch(t.i){case 0:t.i!=0?Bc(t):If(t.h);break;case 1:var e=t.h;wr(e,e.h+8);break;case 2:if(t.i!=2)Bc(t);else{var n=Xi(t.h),i=t.h;wr(i,i.h+n)}break;case 5:var s=t.h;wr(s,s.h+4);break;case 3:N1();let r=t.m;try{for(;;){if(!D1(t))throw Error();if(t.i==4){if(t.m!=r)throw Error();break}Bc(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Fa>0&&Fa--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function N1(){if(Fa>=100)throw new SyntaxError;Fa++}function jo(t,e,n){var i=t.h.m,s=Xi(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.m=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.m=i,e}function Df(t){var e=Xi(t.h),n=C1(t=t.h,e);if(t=t.i,_3){var i,s=t;(i=Nd)||(i=Nd=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(Dc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Dc=!0}catch{Dc=!1}}throw!Dc&&(Nd=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?xr():(o=t[r++],a<194||(192&o)!=128?(r--,xr()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?xr():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,xr()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?xr():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,xr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):xr(),n.length>=8192&&(l=L0(l,n),n.length=0)}r=L0(l,n)}return r}function Nf(t){var e=Xi(t.h);return P1(t.h,e)}function Zo(t,e,n){var i=Xi(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var aE=class{constructor(t,e,n,i){if(W0.length){let s=W0.pop();s.init(t,e,n,i),t=s}else t=new rE(t,e,n,i);this.h=t,this.u=this.h.h,this.i=this.m=-1,this.C(i)}C({ma:t=!1}={}){this.ma=t}},eh=[];function oE(t,e){return new th(t,e)}function lE(t,e){return new nh(t,e)}function cE(t){return new th(4294967295&t,Math.floor(t/4294967296))}var hE,th=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function uE(t){return new nh(4294967295&t,Math.floor(t/4294967296))}var dE,X0,$0,q0,Od,Y0,Lo,Nc,nh=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function U1(t,e,n){return typeof BigInt64Array<"u"?(Lo||(Lo=new BigInt64Array(1),Nc=new Uint32Array(Lo.buffer),Lo[0]=BigInt(1),Y0=Nc[0]===1),Lo[0]=t,new e(Nc[t=Y0?0:1],Nc[1-t])):(Od||(X0=BigInt(Number.MIN_SAFE_INTEGER),$0=BigInt(Number.MAX_SAFE_INTEGER),q0=BigInt(4294967295),Od=BigInt(32)),t>=X0&&t<=$0?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&q0),Number(t>>Od))))}function qs(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Xo(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Xa(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Ko(t,e){if(e>=0)Xa(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var fE=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function F1(t,e){qs(this,t,e)}function pE(t,e){var n=e>>31;qs(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Oa(t,e){e.length!==0&&(t.m.push(e),t.i+=e.length)}function zn(t,e,n){Xa(t.h,8*e+n)}function Uf(t,e){return zn(t,e,2),e=t.h.end(),Oa(t,e),e.push(t.i),e}function Ff(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function O1(t,e,n){if(n!=null)switch(zn(t,e,0),typeof n){case"number":Lr(n,F1,t.h);break;case"bigint":e=U1(n,nh,uE),qs(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?Ir(n,lE):null:dE||=new nh(0,0),qs(t.h,e.i,e.h)}}function Jo(t,e,n){zn(t,e,2),Xa(t.h,n.length),Oa(t,t.h.end()),Oa(t,n)}function ih(t,e,n,i){n!=null&&(e=Uf(t,e),i(n,t),Ff(t,e))}var mE=class{constructor(){this.m=[],this.i=0,this.h=new fE}};function yi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Of=yi(),B1=yi(),Bf=yi(),bh=yi(),kf=yi(),Mh=yi(),gE=yi(),_E=yi(),Sh=yi(),vE=yi(),Eh=yi(),zf=yi();function ys(t,e,n){var i=t.B;Vi&&Vi in i&&(i=i[Vi])&&delete i[e.h],i=Zs(0|t.B[Le]),e.i?e.u(t,e.i,e.h,n,i):e.u(t,e.h,n,i)}var ye=class{constructor(t,e){this.B=g1(t,e,void 0,2048)}toJSON(){return m1(this)}v(){var t=hw,e=this.B,n=t.h,i=Vi;return za&&i&&e[i]?.[n]!=null&&Da(A3,3),e=Zs(0|this.B[Le]),t.i?t.m(this,t.i,t.h,e):t.m(this,t.h,t.defaultValue,e)}};ye.prototype[e1]=i1,ye.prototype.toString=function(){return this.B.toString()};var $a=class{constructor(t,e,n){this.h=t,this.i=e,t=Of,this.m=!!t&&n===t||!1}};function wh(t,e){return new $a(t,e,Of)}function k1(t,e,n,i,s){ih(t,n,G1(e,i),s)}var z1,H1,xE=wh(function(t,e,n,i,s){return t.i===2&&(jo(t,Pf(e,i,n),s),!0)},k1),yE=wh(function(t,e,n,i,s){return t.i===2&&(jo(t,Pf(e,i,n),s),!0)},k1),Th=Symbol(),Ah=Symbol(),Qd=Symbol(),j0=Symbol(),Z0=Symbol();function Fr(t,e,n,i){var s=i[t];if(s)return s;(s={}).xa=i,s.Z=(function(d){switch(typeof d){case"boolean":return J3||=[0,void 0,!0];case"number":return d>0?void 0:d===0?Q3||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.na=!0,z1??=r,H1??=i[a+1],r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof $a?d=r:(d=xE,a--),d?.m){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let u=o[l];c?n(s,l,d,c,u):e(s,l,d,u)}}return i[t]=s}function V1(t){return Array.isArray(t)?t[0]instanceof $a?t:[yE,t]:[t,void 0]}function G1(t,e){return t instanceof ye?t.B:Array.isArray(t)?Sr(t,e):void 0}function Hf(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Vf(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=Fr(Ah,Hf,Vf,i).Z,r||=Gf(i),s)}function Gf(t){var e=t[Qd];if(e!=null)return e;var n=Fr(Ah,Hf,Vf,t);return e=n.na?(i,s)=>z1(i,s,n):(i,s)=>{e:{N1();try{for(;D1(s)&&s.i!=4;){let u=s.m,f=n[u];if(f==null){let g=n.extensions;if(g){let _=g[u];if(_){let m=ME(_);m!=null&&(f=n[u]=m)}}}if(f==null||!f(s,i,u)){var r=s;let g=r.u;if(Bc(r),r.ma)var a=void 0;else{let _=r.h.h-g;r.h.h=g,a=P1(r.h,_)}r=void 0;var o=i,l=u,c=a;c&&((r=o[Vi]??(o[Vi]=new jd))[l]??(r[l]=[])).push(c)}}let d=_h(i);d&&(d.h=n.xa[Z0]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{Fa>0&&Fa--}h=void 0}return h},t[Qd]=e,t[Z0]=bE.bind(t),e}function bE(t,e,n,i){var s=this[Ah],r=this[Qd],a=Sr(void 0,s.Z),o=_h(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=L1(f);try{l=!0,r(a,h)}finally{I1(h)}}else i?.(t,d,u)},e==null)jc(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[Le];if(2&h&&2048&h&&!n?.Ma)throw Error();let d=Zs(h),u=(f,g)=>{if(Gi(t,f,d)!=null){if(n?.La===1)return;throw Error()}g!=null&&(h=rn(t,h,f,g,d)),delete o[f]};e==null?s1(a,0|a[Le],(f,g)=>{u(f,g)}):u(e,Gi(a,e,d))}}}}function ME(t){var e=(t=V1(t))[0].h;if(t=t[1]){let n=Gf(t),i=Fr(Ah,Hf,Vf,t).Z;return(s,r,a)=>e(s,r,a,i,n)}return e}function Rh(t,e,n){t[e]=n.i}function Ch(t,e,n,i){var s,r,a=n.i;t[e]=(o,l,c)=>a(o,l,c,r||=Fr(Th,Rh,Ch,i).Z,s||=W1(i))}function W1(t){var e=t[j0];if(!e){let n=Fr(Th,Rh,Ch,t);e=(i,s)=>X1(i,s,n),t[j0]=e}return e}function X1(t,e,n){s1(t,0|t[Le],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=V1(l))[0].i;if(l=l[1]){let h=W1(l),d=Fr(Th,Rh,Ch,l).Z;l=a.na?H1(d,h):(u,f,g)=>c(u,f,g,d,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||Da(Wd,3)}}),(t=_h(t))&&jc(t,(i,s,r)=>{for(Oa(e,e.h.end()),i=0;i<r.length;i++)Oa(e,_f(r[i])||new Uint8Array(0))})}var SE=jt(0);function bs(t,e,n){if(Array.isArray(e)){var i=0|e[Le];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&an(e,t),n&&2&t&&Object.freeze(e),e}}var $1=(t,e)=>{var n=new mE;X1(t.B,n,Fr(Th,Rh,Ch,e)),Oa(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.m).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.m=[t],t};function Qt(t,e,n){return new $a(t,e,n)}function Ms(t,e,n){return new $a(t,e,n)}function mn(t,e,n){rn(t,0|t[Le],e,n,Zs(0|t[Le]))}var EE=wh(function(t,e,n,i,s){if(t.i!==2)return!1;if(t=Pi(t=jo(t,Sr([void 0,void 0],i),s)),s=Zs(i=0|e[Le]),2&i)throw Error();var r=Gi(e,n,s);if(r instanceof _s)2&r.M?((r=r.ba()).push(t),rn(e,i,n,r,s)):r.Ga(t);else if(Array.isArray(r)){var a=0|r[Le];8192&a||an(r,a|=8192),2&a&&rn(e,i,n,r=S1(r),s),r.push(t)}else rn(e,i,n,Go([t]),s);return!0},function(t,e,n,i,s){if(e instanceof _s)e.forEach((r,a)=>{ih(t,n,Sr([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&ih(t,n,Sr(a,i),s)}Go(e)}});function q1(t,e,n){(e=oi(e))!=null&&(zn(t,n,5),Xo(t.h,xf(e)))}function Wf(t,e,n){(e=Mf(e))!=null&&O1(t,n,e)}function Y1(t,e,n){(e=Dr(e))!=null&&e!=null&&(zn(t,n,0),Ko(t.h,e))}function j1(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(zn(t,n,0),t.h.h.push(e?1:0))}function Z1(t,e,n){(e=Tn(e))!=null&&Jo(t,n,qg(e))}function K1(t,e,n,i,s){ih(t,n,G1(e,i),s)}function Xf(t,e,n){(e=f1(e))!=null&&Jo(t,n,yh(e,!0).buffer)}function J1(t,e,n){(e=l1(e))!=null&&e!=null&&(zn(t,n,0),Xa(t.h,e))}function Q1(t,e,n){(e=Dr(e))!=null&&(e=parseInt(e,10),zn(t,n,0),Ko(t.h,e))}function e_(t,e,n){return(t.i===5||t.i===2)&&(e=Js(e,0|e[Le],n),t.i==2?Zo(t,Qc,e):e.push(Qc(t.h)),!0)}function t_(t,e,n){return t.i===0&&(mn(e,n,Jc(t.h)),!0)}function n_(t,e,n){return(t.i===0||t.i===2)&&(e=Js(e,0|e[Le],n),t.i==2?Zo(t,vs,e):e.push(vs(t.h)),!0)}function i_(t,e,n){return t.i===2&&(mn(e,n,(t=Nf(t))===Ar()?void 0:t),!0)}var K0=Qt(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=Jd(i);var s=Jd(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,mn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=oi(e))!=null&&(zn(t,n,1),t=t.h,(n=r1||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Xo(t,e),Xo(t,n))},vE),qt=Qt(function(t,e,n){return t.i===5&&(mn(e,n,Qc(t.h)),!0)},q1,Sh),wE=Ms(e_,function(t,e,n){if((e=bs(oi,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(zn(i,s,5),Xo(i.h,xf(r)))}},Sh),$f=Ms(e_,function(t,e,n){if((e=bs(oi,e,!0))!=null&&e.length)for(zn(t,n,2),Xa(t.h,4*e.length),n=0;n<e.length;n++)Xo(t.h,xf(e[n]))},Sh),TE=Qt(function(t,e,n){return t.i===5&&(mn(e,n,(t=Qc(t.h))===0?void 0:t),!0)},q1,Sh),Io=Qt(function(t,e,n){return t_(t,e,n)},Wf,Mh),zt=Qt(function(t,e,n){return t_(t,e,n)},Wf,Mh),AE=Ms(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=Js(e,0|e[Le],n),t.i==2?Zo(t,Jc,e):e.push(Jc(t.h)),t=!0),t},function(t,e,n){if((e=bs(Mf,e,!1))!=null)for(let i=0;i<e.length;i++)O1(t,n,e[i])},Mh),kc=Qt(function(t,e,n){return t.i!==0?e=!1:(mn(e,n,(t=Jc(t.h))===SE?void 0:t),e=!0),e},Wf,Mh),sh=Qt(function(t,e,n){return t.i!==0?t=!1:(mn(e,n,Lf(t.h,B3)),t=!0),t},function(t,e,n){if((e=V3(e))!=null&&e!=null)switch(zn(t,n,0),typeof e){case"number":Lr(e,F1,t.h);break;case"bigint":n=U1(e,th,cE),qs(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?Ir(e,oE):null:hE||=new th(0,0),qs(t.h,n.i,n.h)}},gE),pt=Qt(function(t,e,n){return t.i===0&&(mn(e,n,vs(t.h)),!0)},Y1,bh),J0=Ms(n_,function(t,e,n){if((e=bs(Dr,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(zn(i,s,0),Ko(i.h,r))}},bh),qa=Ms(n_,function(t,e,n){if((e=bs(Dr,e,!0))!=null&&e.length){n=Uf(t,n);for(let i=0;i<e.length;i++)Ko(t.h,e[i]);Ff(t,n)}},bh),br=Qt(function(t,e,n){return t.i===0&&(mn(e,n,(t=vs(t.h))===0?void 0:t),!0)},Y1,bh),Ye=Qt(function(t,e,n){return t.i===0&&(mn(e,n,If(t.h)),!0)},j1,B1),Tr=Qt(function(t,e,n){return t.i===0&&(mn(e,n,(t=If(t.h))===!1?void 0:t),!0)},j1,B1),fn=Ms(function(t,e,n){return t.i===2&&(t=Df(t),Js(e,0|e[Le],n).push(t),!0)},function(t,e,n){if((e=bs(Tn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Jo(i,s,qg(r))}},Bf),us=Qt(function(t,e,n){return t.i===2&&(mn(e,n,(t=Df(t))===""?void 0:t),!0)},Z1,Bf),le=Qt(function(t,e,n){return t.i===2&&(mn(e,n,Df(t)),!0)},Z1,Bf),Vt=(function(t,e,n=Of){return new $a(t,e,n)})(function(t,e,n,i,s){return t.i===2&&(i=Sr(void 0,i),Js(e,0|e[Le],n).push(i),jo(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)K1(t,e[r],n,i,s);1&(t=0|e[Le])||an(e,1|t)}}),xt=wh(function(t,e,n,i,s,r){if(t.i!==2)return!1;var a=0|e[Le];return w1(e,a,r,n,Zs(a)),jo(t,e=Pf(e,i,n),s),!0},K1),Ra=Qt(function(t,e,n){return t.i===2&&(mn(e,n,Nf(t)),!0)},Xf,Eh),s_=Ms(function(t,e,n){return t.i===2&&(t=Nf(t),Js(e,0|e[Le],n).push(t),!0)},function(t,e,n){if((e=bs(f1,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Jo(i,s,yh(r,!0).buffer)}},Eh),r_=Qt(function(t,e,n){return t.i===0&&(mn(e,n,Xi(t.h)),!0)},J1,kf),RE=Ms(function(t,e,n){return(t.i===0||t.i===2)&&(e=Js(e,0|e[Le],n),t.i==2?Zo(t,Xi,e):e.push(Xi(t.h)),!0)},function(t,e,n){if((e=bs(l1,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(zn(i,s,0),Xa(i.h,r))}},kf),CE=Qt(function(t,e,n){return t.i===0&&(mn(e,n,(t=Xi(t.h))===0?void 0:t),!0)},J1,kf),Pe=Qt(function(t,e,n){return t.i===0&&(mn(e,n,vs(t.h)),!0)},Q1,zf),zc=Qt(function(t,e,n){return t.i===0&&(mn(e,n,(t=vs(t.h))===0?void 0:t),!0)},Q1,zf),PE=Qt(function(t,e,n){return t.i!==0?t=!1:(mn(e,n,(function(i){return Lf(i,(s,r)=>{var a=-(1&s);return o1(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Mf(e))!=null&&e!=null)switch(zn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),qs(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),qs(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:Ir(e,pE,t.h)}},_E),ef=class{constructor(e,n){this.h=e,this.i=n,this.m=Et,this.u=We,this.defaultValue=void 0}register(){dh(this)}};function $i(t,e){return new ef(t,e)}function Qs(t,e){return(n,i)=>{e:{let r={fa:!0};i&&Object.assign(r,i),n=L1(n,void 0,void 0,r);try{let a=new t,o=a.B;Gf(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{I1(n)}s=void 0}return s}}function qf(t){return e=>$1(e,t)}function Ph(t){return function(){return $1(this,t)}}var LE=[0,Ra,s_,Ye,le],IE=[0,us,[0,zc,[0,kc,br],zc,-1,[0,Pe],zc,-1],Qt(i_,Xf,Eh)],Bd,Q0=class extends ye{constructor(t){super(t)}},eg=[0,us,Qt(i_,function(t,e,n){if(e!=null){if(e instanceof ye){let i=e.Na;return void(i?(e=i(e),e!=null&&Jo(t,n,yh(e,!0).buffer)):Da(Wd,3))}if(Array.isArray(e))return void Da(Wd,3)}Xf(t,e,n)},Eh)],DE=[0,1,[0,12,pt,10,Ye],[0,7,[0,pt,-1]]],tg=globalThis.trustedTypes,NE=class{constructor(t){this.h=t}toString(){return this.h+""}};function ng(t){var e;return Bd===void 0&&(Bd=(function(){var n=null;if(!tg)return n;try{let i=s=>s;n=tg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Bd)?e.createScriptURL(t):t,new NE(t)}function Do(t,...e){if(e.length===0)return ng(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return ng(n)}var a_=[0,pt,Pe,Ye,-1,qa,Pe,-1,Ye,-1],o_=[0,Pe,-1,Ye],l_=class extends ye{constructor(t){super(t)}},c_=[0,Ye,le,Ye,Pe,-1,Ms(function(t,e,n){return(t.i===0||t.i===2)&&(e=Js(e,0|e[Le],n),t.i==2?Zo(t,sE,e):e.push(vs(t.h)),!0)},function(t,e,n){if((e=bs(Dr,e,!0))!=null&&e.length){n=Uf(t,n);for(let i=0;i<e.length;i++)Ko(t.h,e[i]);Ff(t,n)}},zf),le,-1,[0,Ye,-1],Pe,Ye,-1,o_],UE=class extends ye{constructor(t){super(t)}},FE=class extends ye{constructor(t){super(t)}},h_=class extends ye{constructor(t){super(t)}h(){return x1(this,9)}},u_=[0,3,Ye,-1,2,[0,[2],pt,xt,[0,r_]],[0,Pe,Ye,Pe,Ye,Pe,4,[0,Ye,le,-1,Ye,pt,-1,Ye],Pe,Ye,-4,Pe,fn,Ye,fn,Ye,-1,pt,Ye,-3,[0,Ye,pt],[0,le,pt,-1],[0,Ye],[0,Ye,-1],[0,Ye,pt,-1]],[0,[3,4],le,-1,xt,[0,pt],xt,[0,Pe,-2]],[0],le,Ye],d_=[0,le,-2],ig=class extends ye{constructor(t){super(t)}},f_=[0],OE=class extends ye{constructor(t){super(t)}},p_=[0,pt,Ye,1,Ye,-4],Ii=class extends ye{constructor(t){super(t,2)}},pn={};pn[336783863]=[0,le,Ye,-1,pt,[0,[1,2,3,4,5,6,7,8,9],xt,f_,xt,c_,xt,d_,xt,p_,xt,a_,xt,[0,le,-2],xt,[0,le,Pe],xt,u_,xt,o_],[0,le],Ye,[0,[1,3],[2,4],xt,[0,qa],-1,xt,[0,fn],-1,Vt,[0,le,-1]],le];var sg=[0,kc,-1,Tr,-3,kc,qa,us,br,kc,-1,Tr,br,Tr,-2,us];function Zt(t,e){xh(t,3,e)}function St(t,e){xh(t,4,e)}var li=class extends ye{constructor(t){super(t,500)}C(t){return We(this,0,7,t)}},zo=[-1,{}],rg=[0,le,1,zo],ag=[0,le,fn,zo];function Di(t,e){Zc(t,1,li,e)}function on(t,e){xh(t,10,e)}function Lt(t,e){xh(t,15,e)}var bi=class extends ye{constructor(t){super(t,500)}C(t){return We(this,0,1001,t)}},m_=[-500,Vt,[-500,us,-1,fn,-3,[-2,pn,Ye],Vt,eg,br,-1,rg,ag,Vt,[0,us,Tr],us,sg,br,fn,987,fn],4,Vt,[-500,le,-1,[-1,{}],998,le],Vt,[-500,le,fn,-1,[-2,{},Ye],997,fn,-1],br,Vt,[-500,le,fn,zo,998,fn],fn,br,rg,ag,Vt,[0,us,-1,zo],fn,-2,sg,us,-1,Tr,[0,Tr,CE],978,zo,Vt,eg];bi.prototype.h=Ph(m_);var BE=Qs(bi,m_),kE=class extends ye{constructor(t){super(t)}},g_=class extends ye{constructor(t){super(t)}h(){return Ur(this,kE,1)}},__=[0,Vt,[0,pt,qt,le,-1]],Lh=Qs(g_,__),zE=class extends ye{constructor(t){super(t)}},HE=class extends ye{constructor(t){super(t)}},kd=class extends ye{constructor(t){super(t)}m(){return Et(this,zE,2)}h(){return Ur(this,HE,5)}},v_=Qs(class extends ye{constructor(t){super(t)}},[0,fn,qa,$f,[0,Pe,[0,pt,-3],[0,qt,-3],[0,pt,-1,[0,Vt,[0,pt,-2]]],Vt,[0,qt,-1,le,qt]],le,-1,zt,Vt,[0,pt,qt],fn,zt]),VE=class extends ye{constructor(t){super(t)}},Ca=Qs(class extends ye{constructor(t){super(t)}},[0,Vt,[0,qt,-4]]),GE=class extends ye{constructor(t){super(t)}},Qo=Qs(class extends ye{constructor(t){super(t)}},[0,Vt,[0,qt,-4]]),WE=class extends ye{constructor(t){super(t)}},XE=[0,pt,-1,$f,Pe],x_=class extends ye{constructor(t){super(t)}};x_.prototype.h=Ph([0,qt,-4,zt]);var $E=class extends ye{constructor(t){super(t)}},qE=Qs(class extends ye{constructor(t){super(t)}},[0,Vt,[0,1,pt,le,__],zt]),YE=class extends ye{constructor(t){super(t)}},jE=class extends ye{constructor(t){super(t)}h(){var t=Xt(this,1,void 0,M1);return t??Ar()}},ZE=class extends ye{constructor(t){super(t)}},Hc=[1,2],KE=Qs(class extends ye{constructor(t){super(t)}},[0,Vt,[0,Hc,xt,[0,$f],xt,[0,Ra],pt,le],zt]),Yf=class extends ye{constructor(t){super(t)}},y_=[0,le,pt,qt,fn,-1],og=class extends ye{constructor(t){super(t)}},JE=[0,Ye,-1],rh=class extends ye{constructor(t){super(t)}h(){return y1(this,2,ms)}m(){return Kd(this,h_,6,ms)}},ms=[1,2,3,4,5,6],ah=class extends ye{constructor(t){super(t)}h(){return Xt(this,1,void 0,M1)!=null}m(){return Tn(Xt(this,2))!=null}},Kt=class extends ye{constructor(t){super(t)}},b_=[0,Ra,le,[0,pt,zt,-1],[0,sh,zt]],Jt=[0,b_,Ye,[0,ms,xt,p_,xt,c_,xt,a_,xt,f_,xt,d_,xt,u_],Pe],QE=qf(Jt),Ih=class extends ye{constructor(t){super(t)}},jf=[0,Jt,qt,-1,pt],ew=$i(502141897,Ih);pn[502141897]=jf;var tw=Qs(class extends ye{constructor(t){super(t)}},[0,[0,Pe,-1,wE,RE],XE]),M_=class extends ye{constructor(t){super(t)}},S_=class extends ye{constructor(t){super(t)}},tf=[0,Jt,qt,[0,Jt],Ye],nw=$i(508968150,S_);pn[508968150]=[0,Jt,jf,tf,qt,[0,[0,b_]]],pn[508968149]=tf;var Ta=class extends ye{constructor(t){super(t)}m(){return Et(this,Yf,2)}h(){lt(this,2)}},E_=[0,Jt,y_];pn[478825465]=E_;var iw=class extends ye{constructor(t){super(t)}},w_=class extends ye{constructor(t){super(t)}},Zf=class extends ye{constructor(t){super(t)}},Kf=class extends ye{constructor(t){super(t)}},T_=class extends ye{constructor(t){super(t)}},lg=[0,Jt,[0,Jt],E_,-1],A_=[0,Jt,qt,pt],Jf=[0,Jt,qt],R_=[0,Jt,A_,Jf,qt],sw=$i(479097054,T_);pn[479097054]=[0,Jt,R_,lg],pn[463370452]=lg,pn[464864288]=A_;var rw=$i(462713202,Kf);pn[462713202]=R_,pn[474472470]=Jf;var aw=class extends ye{constructor(t){super(t)}},C_=class extends ye{constructor(t){super(t)}},P_=class extends ye{constructor(t){super(t)}},L_=class extends ye{constructor(t){super(t)}},Qf=[0,Jt,qt,-1,pt],nf=[0,Jt,qt,Ye];L_.prototype.h=Ph([0,Jt,Jf,[0,Jt],jf,tf,Qf,nf]);var I_=class extends ye{constructor(t){super(t)}},ow=$i(456383383,I_);pn[456383383]=[0,Jt,y_];var D_=class extends ye{constructor(t){super(t)}},lw=$i(476348187,D_);pn[476348187]=[0,Jt,JE];var cw=class extends ye{constructor(t){super(t)}},cg=class extends ye{constructor(t){super(t)}},N_=[0,Pe,-1],hw=$i(458105876,class extends ye{constructor(t){super(t)}h(){var t=this.B,e=0|t[Le],n=Bn(this,e);return t=(function(i,s,r,a){var o=cg;!a&&Wa(i)&&(r=0|(s=i.B)[Le]);var l=Gi(s,2);if(i=!1,l==null){if(a)return H0();l=[]}else if(l.constructor===_s){if(!(2&l.M)||a)return l;l=l.ba()}else Array.isArray(l)?i=!!(2&l[Le]):l=[];if(a){if(!l.length)return H0();i||(i=!0,Ha(l))}else i&&(i=!1,Go(l),l=S1(l));return!i&&32&r&&qo(l,32),r=rn(s,r,2,a=new _s(l,o,G3,void 0)),i||Ks(s,r),a})(this,t,e,n),!n&&cg&&(t.ya=!0),t}});pn[458105876]=[0,N_,EE,[!0,zt,[0,le,-1,fn]],[0,qa,Ye,Pe],Ye];var U_=class extends ye{constructor(t){super(t)}},uw=$i(458105758,U_);pn[458105758]=[0,Jt,le,N_];var dw=class extends ye{constructor(t){super(t)}},fw=class extends ye{constructor(t){super(t)}},pw=class extends ye{constructor(t){super(t)}},mw=qf([0,Vt,[0,zc,Vt,[0,TE,-1],Tr]]),F_=class extends ye{constructor(t){super(t)}},gw=$i(443442058,F_);pn[443442058]=[0,Jt,le,pt,qt,fn,-1,Ye,qt],pn[514774813]=Qf;var O_=class extends ye{constructor(t){super(t)}},_w=$i(516587230,O_);function sf(t,e){return e=e?_1(e):new Yf,t.displayNamesLocale!==void 0?lt(e,1,fs(t.displayNamesLocale)):t.displayNamesLocale===void 0&&lt(e,1),t.maxResults!==void 0?Wi(e,2,t.maxResults):"maxResults"in t&&lt(e,2),t.scoreThreshold!==void 0?Ve(e,3,t.scoreThreshold):"scoreThreshold"in t&&lt(e,3),t.categoryAllowlist!==void 0?Kc(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&lt(e,4),t.categoryDenylist!==void 0?Kc(e,5,t.categoryDenylist):"categoryDenylist"in t&&lt(e,5),e}function B_(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function ep(t,e=-1,n=""){return{categories:t.map(i=>({index:_i(i,1)??0??-1,score:On(i,2)??0,categoryName:Tn(Xt(i,3))??""??"",displayName:Tn(Xt(i,4))??""??""})),headIndex:e,headName:n}}function vw(t){var e={classifications:Ur(t,$E,1).map(n=>ep(Et(n,g_,4)?.h()??[],_i(n,2)??0,Tn(Xt(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Xd(n)?n=Number(n):(n=Mr(64,n),n=Xd(n)?Number(n):String(n)),n):Va(n)?typeof n=="number"?bf(n):qc(n):void 0})(Xt(t,2,void 0,Yc))!=null&&(e.timestampMs=B_(Xt(t,2,void 0,Yc)??v1)),e}function k_(t){var e=yr(t,3,oi),n=yr(t,2,Dr),i=yr(t,1,Tn),s=yr(t,9,Tn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=Et(t,kd,4)?.m())&&(r.boundingBox={originX:_i(e,1,Ws)??0,originY:_i(e,2,Ws)??0,width:_i(e,3,Ws)??0,height:_i(e,4,Ws)??0,angle:0}),Et(t,kd,4)?.h().length)for(let a of Et(t,kd,4).h())r.keypoints.push({x:Xt(a,1,Ws,oi)??0,y:Xt(a,2,Ws,oi)??0,score:Xt(a,4,Ws,oi)??0,label:Tn(Xt(a,3,Ws))??""});return r}function el(t){var e=[];for(let n of Ur(t,GE,1))t={x:On(n,1)??0,y:On(n,2)??0,z:On(n,3)??0,visibility:On(n,4)??0},Xt(n,5,void 0,oi)!=null&&(t.presence=On(n,5)??0),e.push(t);return e}function Pa(t){var e=[];for(let n of Ur(t,VE,1))t={x:On(n,1)??0,y:On(n,2)??0,z:On(n,3)??0,visibility:On(n,4)??0},Xt(n,5,void 0,oi)!=null&&(t.presence=On(n,5)??0),e.push(t);return e}function hg(t){return Array.from(t,e=>e>127?e-256:e)}function ug(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function No(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}pn[516587230]=[0,Jt,Qf,nf,qt],pn[518928384]=nf;var Uo=class{};function dg(t){return lt(new rf,1,gs(t))}Uo.forVisionTasks=function(t,e=!1){return No("vision",t??Do``,e)},Uo.forTextTasks=function(t,e=!1){return No("text",t??Do``,e)},Uo.forRetrievalTasks=function(t,e=!1){return No("retrieval",t??Do``,e)},Uo.forDecisionTasks=function(t,e=!1){return No("decision",t??Do``,e)},Uo.forAudioTasks=function(t,e=!1){return No("audio",t??Do``,e)};var rf=class extends ye{constructor(t){super(t)}},xw=class extends ye{constructor(t){super(t)}},fg=[0,Pe,2,sh,-2,zt,Vt,[0,Pe,zt]],yw=class extends ye{constructor(t){super(t)}},bw=class extends ye{constructor(t){super(t)}};function af(t,e){return lt(t,1,gs(e))}function of(t,e){return lt(t,2,gs(e))}var lf=class extends ye{constructor(t){super(t)}},oh=[3,4,5,6,7],Mw=class extends ye{constructor(t){super(t)}},z_=class extends ye{constructor(t){super(t)}};z_.prototype.h=Ph([0,[0,Pe,le,-3,Pe],[0,oh,Pe,-1,xt,[0,Pe,le,sh],xt,fg,xt,[0,1,fg],xt,[0,Pe],xt,[0,Pe,le,sh]]]);var Sw=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.ea>0?setTimeout(()=>{s.abort()},t.ea):void 0;try{let a=await fetch(t.url,{method:t.Fa,headers:{...t.Ea},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ea&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},Ew=class extends ye{constructor(t){super(t,37)}},pg=[-4,{},DE,Pe,IE],mg=[0,le,Pe,1,le,-1,Pe,1,Pe,1,zt],gg=[0,Pe,le,-2],_g=[0,le,Pe],vg=[0,le,Pe],xg=[0,Ye,-3],yg=[0,Pe,le,-1,zt,pt,-1,le,-5,Vt,[0,le,-4],-1,Ye,[0,Ye,-3],Pe],ww=class extends ye{constructor(t){super(t,19)}},Tw=qf([-19,{},[0,Pe,1,[0,le,-6,zt,pt,le,-1,zt],1,[0,le,1,le,-5],le,-1,[0,Pe,le,-8],[0,le,-3],[0,le,Pe,le,-2],[0,le,-1,Pe,le,-1,Pe,le,-1,[0,Vt,[0,le,-1],Ye,le,-5],[0,Pe,Ye,pt,-2]],zt,[0,le,-3,zt,pt,le,-1],[0,Pe,le,-1],[0,le,-9],[0,le,-6,Pe,le,1,le,Ye,Pe,-1,Ye,le,-2,Pe,le,Pe,le,pt,-1],1,[0,Pe],1,[0,le,-4],1,mg,[0,[1,2,3,4,5,6],xt,mg,xt,_g,xt,vg,xt,[0,Pe],xt,yg,xt,gg],_g,vg,yg,[0,[0,Pe,le,-1,zt,pt,-1,le,-4,Vt,[0,le,-4],-1,1,xg],[0,Pe,le,-1,zt,pt,-1,le,-4,xg]],gg,[0,le,[0,pt,-3,Pe],Pe,-2,[0,pt,-1],Ye],4,[0,le,Pe,le,-1,zt,Pe,le,-1,Pe,pt,-1]],Pe,Vt,[-37,{},Io,le,Vt,[0,le,-1],Ra,1,Ra,[0,fn,-1,J0,AE,-1],le,[0,pt,le,-1],Ye,pt,zt,le,-1,PE,LE,Io,Ra,Pe,J0,zt,-1,[0,Pe,-1],le,Ye,le,qa,le,-1,K0,1,K0,pg,Ye,[0,Pe,[0,qt,pt,-2],[0,qt]],[0,Pe,zt]],Io,s_,le,-1,Io,Pe,-1,[0,Ye,-1,Pe,Ye],[0,zt,-1,le],[0,Io,Ye,zt],zt,1,r_,1,pg]),Aw=class{constructor(t){this.i=[],this.u=new Sw,this.m=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var s=new ww;return Zd(s=lt(s,2,gs(1786)),3,i)})(n),n=Tw(n),this.u.send({url:"https://odml.pa.googleapis.com/v1/log",Fa:"POST",ea:1e4,body:n,Ia:2,Ea:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.m},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},lh=class{constructor(){this.X=this.T=this.V=this.R=this.U=this.S=this.P=0}};function cf(t,e){var n=new z_;n=We(n,0,1,t.A),n=We(n,0,2,e),e=lt(e=new Ew,6,fh(n=n.h(),!1)),(t=t.l).error||t.i.push(e)}function bg(t,e){var n={P:e.P-t.m.P,S:e.S-t.m.S,U:e.U-t.m.U,R:e.R-t.m.R,V:e.V-t.m.V,T:e.T,X:e.X},i=of(af(new lf,t.D),1);n=H_(t,n),cf(t,i=ps(i,4,oh,n)),t.m=e}function H_(t,e){var n=new xw;return t=Oc(t=Fd(t=lt(n,1,gs(t.F)),7,e.R),5,e.T),t=Oc(t,6,e.X),e.U>0&&Oc(t,4,e.V/e.U),e.P!==0&&(n=Fd(n=dg(3),2,e.P),Zc(t,8,rf,n)),e.S!==0&&(e=Fd(n=dg(4),2,e.S),Zc(t,8,rf,e)),t}var Rw=class{constructor(t,e,n){this.o=performance.now(),this.u=performance.now(),this.i=new Map,this.v=0,this.h=new lh,this.m=new lh,this.l=new Aw(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new Mw,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=lt(t,1,gs(e)),t=lt(t,2,fs("")),t=lt(t,3,fs("")),t=lt(t,4,fs("1.4.0")),t=lt(t,5,fs("")),this.A=lt(t,6,gs((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}pa(){var t=new bw;t=Oc(t=lt(t,1,gs(this.F)),3,performance.now()-this.o),cf(this,t=ps(of(af(new lf,this.D),0),3,oh,t)),this.u=performance.now()}qa(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.U,this.h.V+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.u+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.R++,this.i.delete(t));e={...this.h,X:performance.now()-this.u},this.h.T=0,this.u=performance.now(),bg(this,e)}}oa(){var t={...this.h,R:this.h.R+this.i.size,T:this.v,X:performance.now()-this.o};bg(this,t);var e=new yw;e=We(e,0,2,t=H_(this,t)),cf(this,e=ps(t=of(af(new lf,this.D),2),5,oh,e))}close(){var t=this.l;typeof t.close=="function"?t.close():t.flush()}};function V_(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function Ho(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function G_(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function zd(t){var e=await fetch(t);if(!e.ok)throw Error(`Failed to fetch Wasm binary: ${t} (${e.status})`);return new Uint8Array(await e.arrayBuffer())}async function Cw(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=Ho(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){Ho(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(G_(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=Ho(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function Pw(t,e,n){e=e.toLowerCase();var i=V_();if(!i)return zd(t);var s=await(async function(r,a){try{var o=await r.getFileHandle({algorithm:"SHA-256",value:a})}catch(l){if((r=Ho(l))==="NotFoundError")return{status:"miss"};if(r==="TypeError"||r==="SyntaxError")throw l;return r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(l){return(r=Ho(l))==="NotFoundError"?{status:"miss"}:(r==="SecurityError"||r==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${a}; falling back to network:`,l),{status:"unavailable"})}})(i,e);return s.status==="unavailable"?zd(t):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(s=await zd(t),await Cw(i,t,e,n,s),s)}function tp(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function Mg(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function np(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function ze(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function W_(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=np(e);return!t.m||i===t.j.canvas.width&&s===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=s),[i,s]}function Sg(t,e,n){t.u||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.j.stringToNewUTF8(e[s]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.j._free(s);t.j._free(e)}function ki(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Xs(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var X_=class{constructor(t,e){this.m=!0,this.j=t,this.h=null,this.i=0,this.u=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:tp()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,s){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),ze(this,i||"input_audio",r=>{ze(this,s=s||"audio_header",a=>{this.j._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.m=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}da(t){ki(this,"__graph_config__",e=>{t(e)}),ze(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.i!==r&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(r),this.i=r),this.j.HEAPF32.set(t,this.h/4),ze(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){ze(this,e,i=>{var[s,r]=W_(this,t,i);this.j._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){ze(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){ze(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){ze(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){ze(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){ze(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){ze(this,e,i=>{ze(this,t,s=>{this.j._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){ze(this,e,i=>{Sg(this,Object.keys(t),s=>{Sg(this,Object.values(t),r=>{this.j._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){ze(this,n,s=>{ze(this,e,r=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,r,s,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){ze(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(s,r);this.j._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(s,r);this.j._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(s,r);this.j._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(s,r);this.j._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(s,r);this.j._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){ze(this,e,i=>{var s=this.j._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)ze(this,r,a=>{this.j._addStringVectorEntry(s,a)});this.j._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){ze(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){ze(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){ze(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){ze(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){ze(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){ze(this,e,n=>{ze(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){ze(this,n,i=>{ze(this,e,s=>{var r=this.j._malloc(t.length);this.j.HEAPU8.set(t,r),this.j._addProtoToInputSidePacket(r,t.length,s,i),this.j._free(r)})})}addBoolVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(i,s);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(i,s);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(i,s);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(i,s);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(i,s);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){ze(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)ze(this,s,r=>{this.j._addStringVectorEntry(i,r)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){ki(this,t,e),ze(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Xs(this,t,e),ze(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){ki(this,t,e),ze(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Xs(this,t,e),ze(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ki(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),ze(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}},Lw=async(t,e,n,i,s)=>{if(e&&await Mg(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await Mg(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let d=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let f=s,g=typeof f.locateFile=="function"?_=>f.locateFile(_):void 0;(r=await(async function(_){var m=_.scope===!1?void 0:_.scope;if(m!==void 0&&V_()){if(_.wasmHash){var p=(function(I,C){var A=I?.split(/[?#]/)[0],J=A?.slice(A.lastIndexOf("/")+1),b=J&&/\.m?js$/.test(J)?J.replace(/\.m?js$/,".wasm"):"module.wasm";return C?C(b):I&&A!==void 0?(I=I.slice(A.length),J&&/\.m?js$/.test(J)?`${A.replace(/\.m?js$/,".wasm")}${I}`:`${A.slice(0,A.lastIndexOf("/")+1)}${b}${I}`):b})(_.Ha,_.locateFile);_=await Pw(p,_.wasmHash,m);var M,v=await WebAssembly.compile(G_(_)),w=!1;return(_=new Promise((I,C)=>{M=C})).catch(()=>{}),{instantiateWasm:(I,C)=>{var A=v;return w||!A||(async()=>{try{let J=await WebAssembly.instantiate(A,I);w||C(J,A)}catch(J){w||M?.(J)}finally{v=M=void 0}})(),{}},za:_,cancel(){w=!0,v=M=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,Ha:e?.toString(),locateFile:g}))&&(s={...f,...g?{locateFile:g}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let u=d(l??s);var c=r?await Promise.race([u,r.za]):await u}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function $_(t){return class extends t{get ia(){return this.j}Aa(){if(typeof this.ia._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ia._mediapipeLoggerGetEncodedApiKey();return this.ia._decodeBase64(e)}}}}function q_(t){return class extends t{Da(){this.j._registerModelResourcesGraphService()}}}var Iw=$_(q_(X_)),Dw=class extends Iw{};async function Nw(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.Aa();s.m=new Rw(s.D(),r,a)})(t=await Lw(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Vc(t,e,n,i){return Nw(t,e,n,i)}function Hd(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),hf(t,`/${n}`)}function hf(t,e){var n=Et(t.baseOptions,ah,1)||new ah;typeof e=="string"?(lt(n,2,fs(e)),lt(n,1)):e instanceof Uint8Array&&(lt(n,1,fh(e,!1)),lt(n,2)),We(t.baseOptions,0,1,n)}function Eg(t){try{let e=t.J.length;if(e===1)throw Error(t.J[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.J.map(n=>n.message).join(", "))}finally{t.J=[]}}function Fe(t,e){t.I=Math.max(t.I,e)}function ip(t,e){t.F=new li,vi(t.F,2,"PassThroughCalculator"),Zt(t.F,"free_memory"),St(t.F,"free_memory_unused_out"),on(e,"free_memory"),Di(e,t.F)}function ch(t,e){Zt(t.F,e),St(t.F,e+"_unused_out")}function sp(t){t.h.addBoolToStream(!0,"free_memory",t.I)}var hh=class{constructor(t){this.h=t,this.J=[],this.I=0,this.h.setAutoRenderToScreen(!1)}u(t,e=!0,n=!1,i=!1){if(e){let s=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Et(this.baseOptions,ah,1)?.h()||Et(this.baseOptions,ah,1)?.m()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Et(a.baseOptions,rh,3);if(!c){var h=c=new rh,d=new ig;ps(h,4,ms,d)}"delegate"in o&&(o.delegate==="GPU"?(o=c,h=new l_,ps(o,2,ms,h)):(o=c,h=new ig,ps(o,4,ms,h))),l&&(l=c.m(),o=c.h()||l?.h()===!0,l=new h_,o?We(l,0,9,o=new FE):We(l,0,8,o=new UE),ps(c,6,ms,l)),We(a.baseOptions,0,3,c)})(this,s,i);let r=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return fetch(s.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${a.status})`)}).then(a=>{Hd(this,new Uint8Array(a),r),this.v(),this.L()});if(s.modelAssetBuffer instanceof Uint8Array)n?Hd(this,s.modelAssetBuffer,r):hf(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:h}=await a.read();if(c)break;o.push(h),l+=h.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(s.modelAssetBuffer).then(a=>{n?Hd(this,a,r):hf(this,a),this.v(),this.L()})}return this.v(),this.L(),Promise.resolve()}L(){}da(){var t;if(this.h.da(e=>{t=BE(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.J.push(Error(i))}),this.h.Da(),this.h.setGraph(t,e),this.m?.pa(),this.F=void 0,this.I=0,Eg(this)}finishProcessing(t){this.h.finishProcessing(),Eg(this),this.m&&t!==void 0&&this.m.qa(t)}close(){this.F=void 0,this.m?.oa(),this.m?.close(),this.h.closeGraph()}};function kn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}hh.prototype.close=hh.prototype.close;var uf=class{constructor(e,n,i,s){this.h=e,this.i=n,this.u=i,this.m=s}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.u),this.h.deleteBuffer(this.m)}};function wg(t,e,n){var i=t.h;if(n=kn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function Tg(t,e){var n=t.h,i=kn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=kn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=kn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new uf(n,i,s,r)}function rp(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function tl(t,e,n,i){return rp(t,e),t.i||(t.u(),t.I()),n?(t.l||(t.l=Tg(t,!0)),n=t.l):(t.F||(t.F=Tg(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.m(),t=i(),n.h.bindVertexArray(null),t}function Ys(t,e,n){return rp(t,e),t=kn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Dh(t,e,n){rp(t,e),t.D||(t.D=kn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function ap(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Or=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}u(){var t=this.h;if(this.i=kn(t.createProgram(),"Failed to create WebGL program"),this.aa=wg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=wg(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.J=t.getAttribLocation(this.i,"aTex")}I(){}m(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.aa),t.deleteShader(this.W)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.l&&this.l.close()}},Uw=class extends Or{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.o=Ys(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Ys(this,t,t.NEAREST)}u(){super.u();var t=this.h;this.H=kn(t.getUniformLocation(this.i,"backgroundTexture"),"Uniform location"),this.O=kn(t.getUniformLocation(this.i,"colorMappingTexture"),"Uniform location"),this.L=kn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.H,1),t.uniform1i(this.O,2)}close(){this.o&&this.h.deleteTexture(this.o),this.v&&this.h.deleteTexture(this.v),super.close()}},Fw=class extends Or{A(){return`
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
 `}I(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Ys(this,t),t.activeTexture(t.TEXTURE2),this.o=Ys(this,t)}u(){super.u();var t=this.h;this.L=kn(t.getUniformLocation(this.i,"defaultTexture"),"Uniform location"),this.H=kn(t.getUniformLocation(this.i,"overlayTexture"),"Uniform location"),this.K=kn(t.getUniformLocation(this.i,"maskTexture"),"Uniform location")}m(){super.m();var t=this.h;t.uniform1i(this.K,0),t.uniform1i(this.L,1),t.uniform1i(this.H,2)}close(){this.v&&this.h.deleteTexture(this.v),this.o&&this.h.deleteTexture(this.o),super.close()}};function ds(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function df(t){var e=ds(t,1);if(!e){if(e=ds(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Ba(t);var n=op(t);if(Dh(n,i,Y_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Y_(t){var e=ds(t,2);if(!e){let n=Ba(t);e=Z_(t);let i=df(t),s=j_(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),ff(t)}return e}function Ba(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.m||(t.m=kn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.m}function j_(t){if(t=Ba(t),!Uc)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Uc=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Uc=t.R16F}return Uc}function op(t){return t.u||(t.u=new Or),t.u}function Z_(t){var e=Ba(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=ds(t,2);return n||(n=Ys(op(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.l=!0),e.bindTexture(e.TEXTURE_2D,n),n}function ff(t){t.m.bindTexture(t.m.TEXTURE_2D,null)}var Uc,sn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.l=n,this.canvas=i,this.u=s,this.width=r,this.height=a,this.l&&--Ag===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!ds(this,0)}I(){return!!ds(this,1)}D(){return!!ds(this,2)}A(){return(e=ds(t=this,0))||(e=df(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}o(){return df(this)}i(){return Y_(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Ba(this),s=op(this);i.activeTexture(i.TEXTURE1),n=Ys(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=j_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Dh(s,i,n),tl(s,i,!1,()=>{Z_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ff(this)}),ap(s),ff(this)}}t.push(n)}return new sn(t,this.v,this.D(),this.canvas,this.u,this.width,this.height)}close(){this.l&&Ba(this).deleteTexture(ds(this,2)),Ag=-1}};sn.prototype.close=sn.prototype.close,sn.prototype.clone=sn.prototype.F,sn.prototype.getAsWebGLTexture=sn.prototype.i,sn.prototype.getAsFloat32Array=sn.prototype.o,sn.prototype.getAsUint8Array=sn.prototype.A,sn.prototype.hasWebGLTexture=sn.prototype.D,sn.prototype.hasFloat32Array=sn.prototype.I,sn.prototype.hasUint8Array=sn.prototype.J;var Ag=250,Ow={color:"white",lineWidth:4,radius:6};function Vd(t){return{...Ow,fillColor:(t=t||{}).color,...t}}function hs(t,e){return t instanceof Function?t(e):t}function Rg(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Fo(t){if(!t.m)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.m}function $o(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function Cg(t,e,n){if(e.D())n(e.i());else{let i=e.I()?e.o():e.A();t.u=t.u??new Or;let s=$o(t);n((t=new sn([i],e.v,!1,s.canvas,t.u,e.width,e.height)).i()),t.close()}}function Pg(t,e,n,i){var s=(function(o){return o.h||(o.h=new Uw),o.h})(t),r=$o(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;tl(s,r,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.o),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.K&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[_,m]of f){f=_;let p=m,M=g.next();if(M.done)return!1;let[v,w]=M.value;if(f!==v||p[0]!==w[0]||p[1]!==w[1]||p[2]!==w[2]||p[3]!==w[3])return!1}return!!g.next().done})(l.K,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v);else{l.K=d;let f=Array(1024).fill(0);d.forEach((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=g[0],f[4*_+1]=g[1],f[4*_+2]=g[2],f[4*_+3]=g[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function Lg(t,e,n,i){var s=$o(t),r=(function(l){return l.i||(l.i=new Fw),l.i})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;tl(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.o),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var qn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.m=t,this.v=e):this.v=t}A(t,e){if(t){var n=Fo(this);e=Vd(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=hs(e.fillColor,{index:s,from:r}),n.strokeStyle=hs(e.color,{index:s,from:r}),n.lineWidth=hs(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,hs(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}o(t,e,n){if(t&&e){var i=Fo(this);n=Vd(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=hs(n.color,{index:r,from:e,to:o}),i.lineWidth=hs(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=Fo(this);e=Vd(e),n.save(),n.beginPath(),n.lineWidth=hs(e.lineWidth,{}),n.strokeStyle=hs(e.color,{}),n.fillStyle=hs(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}l(t,e,n=[0,0,0,255]){this.m?(function(i,s,r,a){var o=$o(i);Cg(i,s,l=>{Pg(i,l,r,a),(l=Fo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):Pg(this,t.i(),n,e)}F(t,e,n){this.m?(function(i,s,r,a){var o=$o(i);Cg(i,s,l=>{Lg(i,l,r,a),(l=Fo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):Lg(this,t.i(),e,n)}close(){this.h?.close(),this.h=void 0,this.i?.close(),this.i=void 0,this.u?.close(),this.u=void 0}};function zi(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function K_(t){var e=zi(t,0);if(!e){e=ka(t);let n=Nh(t),i=new Uint8Array(t.width*t.height*4);Dh(n,e,Gc(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),ap(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Gc(t){var e=zi(t,2);if(!e){let n=ka(t);e=Wc(t);let i=zi(t,1)||K_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Bo(t)}return e}function ka(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=kn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Nh(t){return t.m||(t.m=new Or),t.m}function Wc(t){var e=ka(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=zi(t,2);return n||(n=Ys(Nh(t),e),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Bo(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function Ig(t){var e=ka(t);return tl(Nh(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}qn.prototype.close=qn.prototype.close,qn.prototype.drawConfidenceMask=qn.prototype.F,qn.prototype.drawCategoryMask=qn.prototype.l,qn.prototype.drawBoundingBox=qn.prototype.D,qn.prototype.drawConnectors=qn.prototype.o,qn.prototype.drawLandmarks=qn.prototype.A,qn.lerp=function(t,e,n,i,s){return Rg(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},qn.clamp=Rg;var En=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.u=n,this.canvas=i,this.m=s,this.width=r,this.height=a,(this.v||this.u)&&--Dg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!zi(this,0)}l(){return!!zi(this,1)}D(){return!!zi(this,2)}I(){return K_(this)}A(){var t=zi(this,1);return t||(Gc(this),Wc(this),t=Ig(this),Bo(this),this.h.push(t),this.v=!0),t}o(){return Gc(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=ka(this),s=Nh(this);i.activeTexture(i.TEXTURE1),n=Ys(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Dh(s,i,n),tl(s,i,!1,()=>{Wc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Bo(this)}),ap(s),Bo(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Gc(this),Wc(this),n=Ig(this),Bo(this)}t.push(n)}return new En(t,this.l(),this.D(),this.canvas,this.m,this.width,this.height)}close(){this.v&&zi(this,1).close(),this.u&&ka(this).deleteTexture(zi(this,2)),Dg=-1}};En.prototype.close=En.prototype.close,En.prototype.clone=En.prototype.F,En.prototype.getAsWebGLTexture=En.prototype.o,En.prototype.getAsImageBitmap=En.prototype.A,En.prototype.getAsImageData=En.prototype.I,En.prototype.hasWebGLTexture=En.prototype.D,En.prototype.hasImageBitmap=En.prototype.l,En.prototype.hasImageData=En.prototype.J;var Dg=250;function Ni(...t){return t.map(([e,n])=>({start:e,end:n}))}var Ng,Bw=q_((Ng=$_(X_),class extends Ng{get ha(){return this.j}wa(t,e,n){ze(this,e,i=>{var[s,r]=W_(this,t,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)})}ka(t,e){ki(this,t,e),ze(this,t,n=>{this.ha._attachImageListener(n)})}la(t,e){Xs(this,t,e),ze(this,t,n=>{this.ha._attachImageVectorListener(n)})}})),qi=class extends Bw{};async function At(t,e,n){return Vc(t,n.canvas??(tp()?void 0:document.createElement("canvas")),e,n)}function J_(t,e,n,i){if(t.m&&i!==void 0){var s=Et(t.baseOptions,rh,3);s?.h()||s?.m()?.h()?(++(s=t.m).h.S,s.i.set(i,performance.now())):(++(s=t.m).h.P,s.i.set(i,performance.now()))}if(t.ja){if(s=new x_,n?.regionOfInterest){if(!t.va)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ve(s,1,(r.left+r.right)/2),Ve(s,2,(r.top+r.bottom)/2),Ve(s,4,r.right-r.left),Ve(s,3,r.bottom-r.top)}else Ve(s,1,.5),Ve(s,2,.5),Ve(s,4,1),Ve(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ve(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=np(e);n=On(s,4)*r/a,Ve(s,4,On(s,3)*a/r),Ve(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ja,i)}t.h.wa(e,t.ua,i??performance.now()),t.finishProcessing(i)}function Yi(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");J_(t,e,n,t.I+1)}function ji(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");J_(t,e,n,i)}function uh(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new sn([s],n,!1,t.h.j.canvas,t.aa,r,e),i?t.F():t}var xi=class extends hh{constructor(t,e,n,i){super(t),this.h=t,this.ua=e,this.ja=n,this.va=i,this.aa=new Or,this.K=!1}u(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.K=!!t.runningMode&&t.runningMode!=="IMAGE",lt(this.baseOptions,2,$c(this.K))),t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.u(t,e,n,i)}close(){this.aa.close(),super.close()}};xi.prototype.close=xi.prototype.close;var pi=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect_in",!1),this.l={detections:[]},We(t=this.i=new Ih,0,1,e=new Kt),Ve(this.i,2,.5),Ve(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Ve(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ve(this.i,3,t.minSuppressionThreshold??.3),this.u(t)}o(t,e){return this.l={detections:[]},Yi(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},ji(this,t,n,e),this.l}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect_in"),Lt(t,"detections");var e=new Ii;ys(e,ew,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect_in"),St(n,"DETECTIONS:detections"),n.C(e),Di(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=v_(r),this.l.detections.push(k_(i));Fe(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};pi.prototype.detectForVideo=pi.prototype.A,pi.prototype.detect=pi.prototype.o,pi.prototype.setOptions=pi.prototype.C,pi.createFromModelPath=async function(t,e){return At(pi,t,{baseOptions:{modelAssetPath:e}})},pi.createFromModelBuffer=function(t,e){return At(pi,t,{baseOptions:{modelAssetBuffer:e}})},pi.createFromOptions=function(t,e){return At(pi,t,e)};var lp=Ni([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),cp=Ni([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),hp=Ni([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Q_=Ni([474,475],[475,476],[476,477],[477,474]),up=Ni([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),dp=Ni([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),ev=Ni([469,470],[470,471],[471,472],[472,469]),fp=Ni([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),tv=[...lp,...cp,...hp,...up,...dp,...fp],nv=Ni([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Ug(t){t.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var bt=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!1),this.l={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,We(t=this.i=new S_,0,1,e=new Kt),this.A=new M_,We(this.i,0,3,this.A),this.o=new Ih,We(this.i,0,2,this.o),Wi(this.o,4,1),Ve(this.o,2,.5),Ve(this.A,2,.5),Ve(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return"numFaces"in t&&Wi(this.o,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ve(this.o,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ve(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.u(t)}G(t,e){return Ug(this),Yi(this,t,e),this.l}H(t,e,n){return Ug(this),ji(this,t,n,e),this.l}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect"),Lt(t,"face_landmarks");var e=new Ii;ys(e,nw,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),St(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Di(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Qo(r),this.l.faceLandmarks.push(el(i));Fe(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Fe(this,i)}),this.outputFaceBlendshapes&&(Lt(t,"blendshapes"),St(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Lh(r),this.l.faceBlendshapes.push(ep(i.h()??[]));Fe(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Fe(this,i)})),this.outputFacialTransformationMatrixes&&(Lt(t,"face_geometry"),St(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Et(i=tw(r),WE,2))&&this.l.facialTransformationMatrixes.push({rows:_i(i,1)??0??0,columns:_i(i,2)??0??0,data:yr(i,3,oi).slice()??[]});Fe(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Fe(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};bt.prototype.detectForVideo=bt.prototype.H,bt.prototype.detect=bt.prototype.G,bt.prototype.setOptions=bt.prototype.C,bt.createFromModelPath=function(t,e){return At(bt,t,{baseOptions:{modelAssetPath:e}})},bt.createFromModelBuffer=function(t,e){return At(bt,t,{baseOptions:{modelAssetBuffer:e}})},bt.createFromOptions=function(t,e){return At(bt,t,e)},bt.FACE_LANDMARKS_LIPS=lp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",bt.FACE_LANDMARKS_LIPS),bt.FACE_LANDMARKS_LEFT_EYE=cp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",bt.FACE_LANDMARKS_LEFT_EYE),bt.FACE_LANDMARKS_LEFT_EYEBROW=hp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",bt.FACE_LANDMARKS_LEFT_EYEBROW),bt.FACE_LANDMARKS_LEFT_IRIS=Q_,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",bt.FACE_LANDMARKS_LEFT_IRIS),bt.FACE_LANDMARKS_RIGHT_EYE=up,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",bt.FACE_LANDMARKS_RIGHT_EYE),bt.FACE_LANDMARKS_RIGHT_EYEBROW=dp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",bt.FACE_LANDMARKS_RIGHT_EYEBROW),bt.FACE_LANDMARKS_RIGHT_IRIS=ev,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",bt.FACE_LANDMARKS_RIGHT_IRIS),bt.FACE_LANDMARKS_FACE_OVAL=fp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",bt.FACE_LANDMARKS_FACE_OVAL),bt.FACE_LANDMARKS_CONTOURS=tv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",bt.FACE_LANDMARKS_CONTOURS),bt.FACE_LANDMARKS_TESSELATION=nv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",bt.FACE_LANDMARKS_TESSELATION);var pp=Ni([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Fg(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Og(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Bg(t,e=!0){var n=[];for(let s of t){var i=Lh(s);t=[];for(let r of i.h())i=e&&_i(r,1)!=null?_i(r,1)??0:-1,t.push({score:On(r,2)??0,index:i,categoryName:Tn(Xt(r,3))??""??"",displayName:Tn(Xt(r,4))??""??""});n.push(t)}return n}var Yn=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],We(t=this.l=new T_,0,1,e=new Kt),this.o=new Kf,We(this.l,0,2,this.o),this.G=new Zf,We(this.o,0,3,this.G),this.A=new w_,We(this.o,0,2,this.A),this.i=new iw,We(this.l,0,3,this.i),Ve(this.A,2,.5),Ve(this.o,4,.5),Ve(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Et(this.l,Kt,1)}set baseOptions(t){We(this.l,0,1,t)}C(t){if(Wi(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.o,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ta,n=e,i=sf(t.cannedGesturesClassifierOptions,Et(this.i,Ta,3)?.m());We(n,0,2,i),We(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Et(this.i,Ta,3)?.h();return t.customGesturesClassifierOptions?(We(n=e=new Ta,0,2,i=sf(t.customGesturesClassifierOptions,Et(this.i,Ta,4)?.m())),We(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Et(this.i,Ta,4)?.h(),this.u(t)}H(t,e){return Fg(this),Yi(this,t,e),Og(this)}O(t,e,n){return Fg(this),ji(this,t,n,e),Og(this)}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect"),Lt(t,"hand_gestures"),Lt(t,"hand_landmarks"),Lt(t,"world_hand_landmarks"),Lt(t,"handedness");var e=new Ii;ys(e,sw,this.l);var n=new li;vi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),St(n,"HAND_GESTURES:hand_gestures"),St(n,"LANDMARKS:hand_landmarks"),St(n,"WORLD_LANDMARKS:world_hand_landmarks"),St(n,"HANDEDNESS:handedness"),n.C(e),Di(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Qo(r),this.landmarks.push(el(i));Fe(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ca(r),this.worldLandmarks.push(Pa(i));Fe(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...Bg(i,!1)),Fe(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...Bg(i)),Fe(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function kg(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Yn.prototype.recognizeForVideo=Yn.prototype.O,Yn.prototype.recognize=Yn.prototype.H,Yn.prototype.setOptions=Yn.prototype.C,Yn.createFromModelPath=function(t,e){return At(Yn,t,{baseOptions:{modelAssetPath:e}})},Yn.createFromModelBuffer=function(t,e){return At(Yn,t,{baseOptions:{modelAssetBuffer:e}})},Yn.createFromOptions=function(t,e){return At(Yn,t,e)},Yn.HAND_CONNECTIONS=pp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Yn.HAND_CONNECTIONS);var wn=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],We(t=this.i=new Kf,0,1,e=new Kt),this.o=new Zf,We(this.i,0,3,this.o),this.l=new w_,We(this.i,0,2,this.l),Wi(this.l,3,1),Ve(this.l,2,.5),Ve(this.o,2,.5),Ve(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return"numHands"in t&&Wi(this.l,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.l,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.o,2,t.minHandPresenceConfidence??.5),this.u(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yi(this,t,e),kg(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ji(this,t,n,e),kg(this)}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect"),Lt(t,"hand_landmarks"),Lt(t,"world_hand_landmarks"),Lt(t,"handedness");var e=new Ii;ys(e,rw,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),St(n,"LANDMARKS:hand_landmarks"),St(n,"WORLD_LANDMARKS:world_hand_landmarks"),St(n,"HANDEDNESS:handedness"),n.C(e),Di(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Qo(r),this.landmarks.push(el(i));Fe(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Ca(r),this.worldLandmarks.push(Pa(i));Fe(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Fe(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=Lh(l);let c=[];for(let h of i.h())c.push({score:On(h,2)??0,index:_i(h,1)??0??-1,categoryName:Tn(Xt(h,3))??""??"",displayName:Tn(Xt(h,4))??""??""});o.push(c)}a.call(r,...o),Fe(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};wn.prototype.detectForVideo=wn.prototype.G,wn.prototype.detect=wn.prototype.A,wn.prototype.setOptions=wn.prototype.C,wn.createFromModelPath=function(t,e){return At(wn,t,{baseOptions:{modelAssetPath:e}})},wn.createFromModelBuffer=function(t,e){return At(wn,t,{baseOptions:{modelAssetBuffer:e}})},wn.createFromOptions=function(t,e){return At(wn,t,e)},wn.HAND_CONNECTIONS=pp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",wn.HAND_CONNECTIONS);var iv=Ni([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function zg(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Hg(t){try{if(!t.G)return t.i;t.G(t.i)}finally{sp(t)}}function Fc(t,e){t=Qo(t),e.push(el(t))}var _t=class extends xi{constructor(t,e){super(new qi(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,We(t=this.l=new L_,0,1,e=new Kt),this.O=new Zf,We(this.l,0,2,this.O),this.ta=new aw,We(this.l,0,3,this.ta),this.o=new Ih,We(this.l,0,4,this.o),this.H=new M_,We(this.l,0,5,this.H),this.A=new C_,We(this.l,0,6,this.A),this.W=new P_,We(this.l,0,7,this.W),Ve(this.o,2,.5),Ve(this.o,3,.3),Ve(this.H,2,.5),Ve(this.A,2,.5),Ve(this.A,3,.3),Ve(this.W,2,.5),Ve(this.O,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Et(this.l,Kt,1)}set baseOptions(t){We(this.l,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Ve(this.o,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ve(this.o,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ve(this.H,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ve(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ve(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ve(this.W,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ve(this.O,2,t.minHandLandmarksConfidence??.5),this.u(t)}ra(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,zg(this),Yi(this,t,i),Hg(this)}sa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,zg(this),ji(this,t,s,e),Hg(this)}v(){var t=new bi;on(t,"input_frames_image"),Lt(t,"pose_landmarks"),Lt(t,"pose_world_landmarks"),Lt(t,"face_landmarks"),Lt(t,"left_hand_landmarks"),Lt(t,"left_hand_world_landmarks"),Lt(t,"right_hand_landmarks"),Lt(t,"right_hand_world_landmarks");var e=new Ii,n=new Q0;vi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))lt(s,2,vh(r,0,Wo));else{if(!(typeof r=="string"||r instanceof Hi||gf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Aa(s,2,fh(r,!1),Ar())}})(n,this.l.h());var i=new li;vi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Zc(i,8,Q0,n),Zt(i,"IMAGE:input_frames_image"),St(i,"POSE_LANDMARKS:pose_landmarks"),St(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),St(i,"FACE_LANDMARKS:face_landmarks"),St(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),St(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),St(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),St(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Di(t,i),ip(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Fc(s,this.i.poseLandmarks),Fe(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Fe(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=Ca(s),a.push(Pa(s)),Fe(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Fe(this,s)}),this.outputPoseSegmentationMasks&&(St(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ch(this,"pose_segmentation_mask"),this.h.ka("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[uh(this,s,!0,!this.G)],Fe(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Fe(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Fc(s,this.i.faceLandmarks),Fe(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Fe(this,s)}),this.outputFaceBlendshapes&&(Lt(t,"extra_blendshapes"),St(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Lh(s),a.push(ep(s.h()??[]))),Fe(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Fe(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Fc(s,this.i.leftHandLandmarks),Fe(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Fe(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=Ca(s),a.push(Pa(s)),Fe(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Fe(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Fc(s,this.i.rightHandLandmarks),Fe(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Fe(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=Ca(s),a.push(Pa(s)),Fe(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Fe(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};_t.prototype.detectForVideo=_t.prototype.sa,_t.prototype.detect=_t.prototype.ra,_t.prototype.setOptions=_t.prototype.C,_t.createFromModelPath=function(t,e){return At(_t,t,{baseOptions:{modelAssetPath:e}})},_t.createFromModelBuffer=function(t,e){return At(_t,t,{baseOptions:{modelAssetBuffer:e}})},_t.createFromOptions=function(t,e){return At(_t,t,e)},_t.HAND_CONNECTIONS=pp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",_t.HAND_CONNECTIONS),_t.POSE_CONNECTIONS=iv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",_t.POSE_CONNECTIONS),_t.FACE_LANDMARKS_LIPS=lp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",_t.FACE_LANDMARKS_LIPS),_t.FACE_LANDMARKS_LEFT_EYE=cp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",_t.FACE_LANDMARKS_LEFT_EYE),_t.FACE_LANDMARKS_LEFT_EYEBROW=hp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",_t.FACE_LANDMARKS_LEFT_EYEBROW),_t.FACE_LANDMARKS_LEFT_IRIS=Q_,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",_t.FACE_LANDMARKS_LEFT_IRIS),_t.FACE_LANDMARKS_RIGHT_EYE=up,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",_t.FACE_LANDMARKS_RIGHT_EYE),_t.FACE_LANDMARKS_RIGHT_EYEBROW=dp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",_t.FACE_LANDMARKS_RIGHT_EYEBROW),_t.FACE_LANDMARKS_RIGHT_IRIS=ev,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",_t.FACE_LANDMARKS_RIGHT_IRIS),_t.FACE_LANDMARKS_FACE_OVAL=fp,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",_t.FACE_LANDMARKS_FACE_OVAL),_t.FACE_LANDMARKS_CONTOURS=tv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",_t.FACE_LANDMARKS_CONTOURS),_t.FACE_LANDMARKS_TESSELATION=nv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",_t.FACE_LANDMARKS_TESSELATION);var mi=class extends xi{constructor(t,e){super(new qi(t,e),"input_image","norm_rect",!0),this.l={classifications:[]},We(t=this.i=new I_,0,1,e=new Kt)}D(){return"ImageClassifier"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return We(this.i,0,2,sf(t,Et(this.i,Yf,2))),this.u(t)}o(t,e){return this.l={classifications:[]},Yi(this,t,e),this.l}A(t,e,n){return this.l={classifications:[]},ji(this,t,n,e),this.l}v(){var t=new bi;on(t,"input_image"),on(t,"norm_rect"),Lt(t,"classifications");var e=new Ii;ys(e,ow,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Zt(n,"IMAGE:input_image"),Zt(n,"NORM_RECT:norm_rect"),St(n,"CLASSIFICATIONS:classifications"),n.C(e),Di(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.l=vw(qE(i)),Fe(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};mi.prototype.classifyForVideo=mi.prototype.A,mi.prototype.classify=mi.prototype.o,mi.prototype.setOptions=mi.prototype.C,mi.createFromModelPath=function(t,e){return At(mi,t,{baseOptions:{modelAssetPath:e}})},mi.createFromModelBuffer=function(t,e){return At(mi,t,{baseOptions:{modelAssetBuffer:e}})},mi.createFromOptions=function(t,e){return At(mi,t,e)};var ai=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!0),this.i=new D_,this.embeddings={embeddings:[]},We(t=this.i,0,1,e=new Kt)}D(){return"ImageEmbedder"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){var e=this.i,n=Et(this.i,og,2);return n=n?_1(n):new og,t.l2Normalize!==void 0?lt(n,1,$c(t.l2Normalize)):"l2Normalize"in t&&lt(n,1),t.quantize!==void 0?lt(n,2,$c(t.quantize)):"quantize"in t&&lt(n,2),We(e,0,2,n),this.u(t)}l(t,e){return Yi(this,t,e),this.embeddings}o(t,e,n){return ji(this,t,n,e),this.embeddings}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect"),Lt(t,"embeddings_out");var e=new Ii;ys(e,lw,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),St(n,"EMBEDDINGS:embeddings_out"),n.C(e),Di(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=KE(i),this.embeddings=(function(r){return{embeddings:Ur(r,ZE,1).map(a=>{var o={headIndex:_i(a,3)??0??-1,headName:Tn(Xt(a,4))??""??""};if(y1(a,1,Hc))a=yr(a=Kd(a,YE,1,Hc),1,oi),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Kd(a,jE,2,Hc)?.h()?.i()??l}return o}),timestampMs:B_(Xt(r,2,void 0,Yc)??v1)}})(i),Fe(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ai.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=ug(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=ug(hg(t.quantizedEmbedding),hg(e.quantizedEmbedding))}return t},ai.prototype.embedForVideo=ai.prototype.o,ai.prototype.embed=ai.prototype.l,ai.prototype.setOptions=ai.prototype.C,ai.createFromModelPath=function(t,e){return At(ai,t,{baseOptions:{modelAssetPath:e}})},ai.createFromModelBuffer=function(t,e){return At(ai,t,{baseOptions:{modelAssetBuffer:e}})},ai.createFromOptions=function(t,e){return At(ai,t,e)};var pf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function kw(t){var e=(function(n){return Ur(n,li,1)})(t.da()).filter(n=>(Tn(Xt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.o=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Et(e[0],Ii,7)?.v()?.h()??new Map).forEach((n,i)=>{t.o[Number(i)]=Tn(Xt(n,1))??""})}function Vg(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Gg(t){try{let e=new pf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.l)return e;t.l(e)}finally{sp(t)}}pf.prototype.close=pf.prototype.close;var jn=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!1),this.o=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new U_,this.H=new cw,We(this.i,0,3,this.H),We(t=this.i,0,1,e=new Kt)}D(){return"ImageSegmenter"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?lt(this.i,2,fs(t.displayNamesLocale)):"displayNamesLocale"in t&&lt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.u(t)}L(){kw(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.l=typeof e=="function"?e:n,Vg(this),Yi(this,t,i),Gg(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.l=typeof n=="function"?n:i,Vg(this),ji(this,t,s,e),Gg(this)}A(){return this.o}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect");var e=new Ii;ys(e,uw,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),n.C(e),Di(t,n),ip(this,t),this.outputConfidenceMasks&&(Lt(t,"confidence_masks"),St(n,"CONFIDENCE_MASKS:confidence_masks"),ch(this,"confidence_masks"),this.h.la("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>uh(this,r,!0,!this.l)),Fe(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Fe(this,i)})),this.outputCategoryMask&&(Lt(t,"category_mask"),St(n,"CATEGORY_MASK:category_mask"),ch(this,"category_mask"),this.h.ka("category_mask",(i,s)=>{this.categoryMask=uh(this,i,!1,!this.l),Fe(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Fe(this,i)})),Lt(t,"quality_scores"),St(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Fe(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};jn.prototype.getLabels=jn.prototype.A,jn.prototype.segmentForVideo=jn.prototype.G,jn.prototype.segment=jn.prototype.segment,jn.prototype.setOptions=jn.prototype.C,jn.createFromModelPath=function(t,e){return At(jn,t,{baseOptions:{modelAssetPath:e}})},jn.createFromModelBuffer=function(t,e){return At(jn,t,{baseOptions:{modelAssetBuffer:e}})},jn.createFromOptions=function(t,e){return At(jn,t,e)};var zw={0:0,1:1,2:2,3:3};function Gd(){return tp()?void 0:document.createElement("canvas")}var Zn=class extends hh{constructor(t,e){super(new Dw(t,e)),this.o=new Or,this.delegate="CPU",this.i=0,this.baseOptions=new Kt,this.A=this.l=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.u(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.l!==0&&(this.j._free(this.l),this.l=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=np(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ca:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ca:t.length,width:e,height:n});var s=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,s),this.l=s,!this.j._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:d,brushMode:u,point:f})=>{u=zw[u]??0,f=f.map(({x:_,y:m})=>{var p=new dw;return Aa(p,1,_==null?_:qd(_),0),Aa(p,2,m==null?m:qd(m),0),p});var g=new fw;return Aa(g,3,$c(d),!1),Aa(g,1,gs(u),0),Zd(g,2,f),g});var h=new pw;return Zd(h,1,c),mw(h)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.m)if(this.delegate==="GPU"){var o=this.m;++o.h.S,o.i.set(a,performance.now())}else{var l=this.m;++l.h.P,l.i.set(a,performance.now())}if((r=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.m?.qa(a);let c=this.j.HEAPU32[n/4],h=this.j.HEAPU32[i/4],d=new Float32Array(this.j.HEAPU8.buffer,r,this.j.HEAPU32[s/4]/4),u=new Float32Array(d);if(o=c*h,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==o)throw Error("Unsupported channel count: "+u.length/o);return new sn([u],!0,!1,this.h.j.canvas??void 0,this.o,c,h)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),r!==0&&this.j._free(r)}}v(){this.i!==0&&(this.m?.oa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0);var t=new rh;if(this.delegate==="GPU"){var e=new l_;ps(t,2,ms,e)}else Wi(e=new OE,1,4),ps(t,1,ms,e);if(We(this.baseOptions,0,3,t),t=QE(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.m?.pa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.l!==0&&(this.j._free(this.l),this.l=0),this.o.close(),super.close()}};Zn.prototype.close=Zn.prototype.close,Zn.prototype.segment=Zn.prototype.segment,Zn.prototype.setImage=Zn.prototype.G,Zn.prototype.setOptions=Zn.prototype.C,Zn.createFromModelPath=function(t,e){return Vc(Zn,Gd(),t,{baseOptions:{modelAssetPath:e}})},Zn.createFromModelBuffer=function(t,e){return Vc(Zn,Gd(),t,{baseOptions:{modelAssetBuffer:e}})},Zn.createFromOptions=function(t,e){var n=e.canvas??Gd();return Vc(Zn,n,t,e)};var gi=class extends xi{constructor(t,e){super(new qi(t,e),"input_frame_gpu","norm_rect",!1),this.l={detections:[]},We(t=this.i=new F_,0,1,e=new Kt)}D(){return"ObjectDetector"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?lt(this.i,2,fs(t.displayNamesLocale)):"displayNamesLocale"in t&&lt(this.i,2),t.maxResults!==void 0?Wi(this.i,3,t.maxResults):"maxResults"in t&&lt(this.i,3),t.scoreThreshold!==void 0?Ve(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&lt(this.i,4),t.categoryAllowlist!==void 0?Kc(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&lt(this.i,5),t.categoryDenylist!==void 0?Kc(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&lt(this.i,6),this.u(t)}o(t,e){return this.l={detections:[]},Yi(this,t,e),this.l}A(t,e,n){return this.l={detections:[]},ji(this,t,n,e),this.l}v(){var t=new bi;on(t,"input_frame_gpu"),on(t,"norm_rect"),Lt(t,"detections");var e=new Ii;ys(e,gw,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Zt(n,"IMAGE:input_frame_gpu"),Zt(n,"NORM_RECT:norm_rect"),St(n,"DETECTIONS:detections"),n.C(e),Di(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=v_(r),this.l.detections.push(k_(i));Fe(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Fe(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};gi.prototype.detectForVideo=gi.prototype.A,gi.prototype.detect=gi.prototype.o,gi.prototype.setOptions=gi.prototype.C,gi.createFromModelPath=async function(t,e){return At(gi,t,{baseOptions:{modelAssetPath:e}})},gi.createFromModelBuffer=function(t,e){return At(gi,t,{baseOptions:{modelAssetBuffer:e}})},gi.createFromOptions=function(t,e){return At(gi,t,e)};var mf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function Wg(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Xg(t){try{let e=new mf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.o)return e;t.o(e)}finally{sp(t)}}mf.prototype.close=mf.prototype.close;var Kn=class extends xi{constructor(t,e){super(new qi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,We(t=this.i=new O_,0,1,e=new Kt),this.A=new P_,We(this.i,0,3,this.A),this.l=new C_,We(this.i,0,2,this.l),Wi(this.l,4,1),Ve(this.l,2,.5),Ve(this.A,2,.5),Ve(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Et(this.i,Kt,1)}set baseOptions(t){We(this.i,0,1,t)}C(t){return"numPoses"in t&&Wi(this.l,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ve(this.l,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ve(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.u(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.o=typeof e=="function"?e:n,Wg(this),Yi(this,t,i),Xg(this)}H(t,e,n,i){var s=typeof n!="function"?n:{};return this.o=typeof n=="function"?n:i,Wg(this),ji(this,t,s,e),Xg(this)}v(){var t=new bi;on(t,"image_in"),on(t,"norm_rect"),Lt(t,"normalized_landmarks"),Lt(t,"world_landmarks"),Lt(t,"segmentation_masks");var e=new Ii;ys(e,_w,this.i);var n=new li;vi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Zt(n,"IMAGE:image_in"),Zt(n,"NORM_RECT:norm_rect"),St(n,"NORM_LANDMARKS:normalized_landmarks"),St(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Di(t,n),ip(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Qo(r),this.landmarks.push(el(i));Fe(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Fe(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ca(r),this.worldLandmarks.push(Pa(i));Fe(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Fe(this,i)}),this.outputSegmentationMasks&&(St(n,"SEGMENTATION_MASK:segmentation_masks"),ch(this,"segmentation_masks"),this.h.la("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>uh(this,r,!0,!this.o)),Fe(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Fe(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Kn.prototype.detectForVideo=Kn.prototype.H,Kn.prototype.detect=Kn.prototype.G,Kn.prototype.setOptions=Kn.prototype.C,Kn.createFromModelPath=function(t,e){return At(Kn,t,{baseOptions:{modelAssetPath:e}})},Kn.createFromModelBuffer=function(t,e){return At(Kn,t,{baseOptions:{modelAssetBuffer:e}})},Kn.createFromOptions=function(t,e){return At(Kn,t,e)},Kn.POSE_CONNECTIONS=iv,Ht("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",Kn.POSE_CONNECTIONS);var Hw="ptmaker-vision-models@1.1.0/hand_landmarker.task",Vw="@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm",av=["https://jsd.onmicrosoft.cn/npm/","https://gcore.jsdelivr.net/npm/","https://fastly.jsdelivr.net/npm/","https://cdn.jsdelivr.net/npm/"],Gw=[...av.map(t=>t+Hw),new URL("../vendor/hand_landmarker.task",import.meta.url).href],Ww=[...av.map(t=>t+Vw),new URL("../vendor/mediapipe/wasm/vision_wasm_internal.wasm",import.meta.url).href],Xw=new URL("../vendor/mediapipe/wasm/vision_wasm_internal.js",import.meta.url).href,Fh={model:7819105,wasm:14754812},sv={model:"fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1",wasm:"f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3"},Uh=Fh.model+Fh.wasm;async function $w(t,e){if(!e)return;let n=globalThis.crypto&&globalThis.crypto.subtle;if(!n)return;let i=new Uint8Array(await n.digest("SHA-256",t)),s="";for(let r=0;r<i.length;r++)s+=i[r].toString(16).padStart(2,"0");if(s!==e)throw new Error("sha256-mismatch")}async function rv(t,e,n,i){let s;for(let r of t){let a=new AbortController,o=0,l=(c,h)=>{clearTimeout(o),o=setTimeout(()=>{try{a.abort(new Error(h))}catch{}},c)};try{l(6e3,"connect-timeout"),i(0,r);let c=await fetch(r,{signal:a.signal,priority:"high"});if(!c.ok)throw new Error("HTTP "+c.status);let h=0,d=[];if(c.body&&c.body.getReader){let g=c.body.getReader();for(;;){l(9e3,"transfer-timeout");let{done:_,value:m}=await g.read();if(_)break;m&&m.length&&(d.push(m),h+=m.length,i(h,r))}}else{let g=await c.arrayBuffer();d.push(new Uint8Array(g)),h=g.byteLength,i(h,r)}if(clearTimeout(o),e&&h!==e)throw new Error("bad-size "+h+"/"+e);let u=new Uint8Array(h),f=0;for(let g of d)u.set(g,f),f+=g.length;return await $w(u,n),{data:u,url:r}}catch(c){clearTimeout(o),s=c,console.warn("[gesture] asset source failed, trying fallback:",r,c&&c.message)}}throw s||new Error("no gesture asset source available")}var Oh={OPEN_PALM:"Open palm",FIST:"Fist",BACK:"Back of hand",V:"V SIGN DETECTED",PINCH:"Pinch",SWIPE:"Swipe",NONE:"No gesture",NO_HAND:"No hand"},qw=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Ya=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,(t.z||0)-(e.z||0));function mp(t,e,n={}){let i=t[0],s=Math.max(.02,Ya(t[0],t[9])),a=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(([M,v,w,I])=>{let C=Ya(t[I],i)>Ya(t[v],i)*1.08,A=Ya(t[I],i)>Ya(t[w],i)*1.035;return C&&A}),o=a.filter(Boolean).length,l=t[5].x-t[0].x,c=t[5].y-t[0].y,h=t[17].x-t[0].x,d=t[17].y-t[0].y,u=l*d-c*h,f=e==="Left"?"Right":"Left",g=f==="Right"?u>0:u<0,_=Ya(t[4],t[8]),m=_<s*.42,p="NONE";return o===0?p="FIST":m&&o>=1?p="PINCH":a[0]&&a[1]&&!a[2]&&!a[3]?p=Math.abs(t[8].x-t[12].x)+Math.abs(t[8].y-t[12].y)>s*.16||o===2?"V":"NONE":o>=3||o===2&&!a[0]&&a[1]?p=g?"OPEN_PALM":"BACK":(o<=1,p="NONE"),{gesture:p,ext:a,extCount:o,pinch:m,palmFacing:g,anatomical:f,pinchDist:_,handScale:s}}var Bh=class{constructor({video:e,overlay:n,onLabel:i,onGesture:s,onStatus:r,onHand:a,onError:o,onPreload:l}={}){this.video=e,this.overlay=n,this.ctx=n?n.getContext("2d"):null,this.onLabel=i||(()=>{}),this.onGesture=s||(()=>{}),this.onStatus=r||(()=>{}),this.onHand=a||(()=>{}),this.onError=o||(()=>{}),this.onPreload=l||(()=>{}),this.stream=null,this.detector=null,this._detectorPromise=null,this.preloadState="idle",this.running=!1,this.loading=!1,this.raf=0,this.lastDetect=0,this.lastVideoTime=-1,this.stable="NO_HAND",this.displayed="NO_HAND",this.candidate="NONE",this.candidateFrames=0,this.lastSeen=0,this.handPresent=!1,this.track=[],this.lastSwipeAt=0,this.swipeLabelUntil=0,this.swipeDir=1,this.stats={frames:0,detections:0,gestures:0},this.lastResult=null,this._errCount=0,this._loop=this._loop.bind(this)}setLabel(e,n={}){this.displayed===e&&!n.force||(this.displayed=e,this.onLabel(e,n))}async _ensureDetector(){if(this.detector)return this.detector;if(this._detectorPromise)return this._detectorPromise;this._detectorPromise=(async()=>{let e={model:0,wasm:0},n=-1,i=c=>(h,d)=>{e[c]=h;let u=Math.floor(Math.min(1,(e.model+e.wasm)/Uh)*100),f=Math.max(n,u);f!==n&&(n=f,this._assetInfo={phase:"assets",percent:f,loaded:e.model+e.wasm,total:Uh,source:d},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo))},[s,r]=await Promise.all([rv(Gw,Fh.model,sv.model,i("model")),rv(Ww,Fh.wasm,sv.wasm,i("wasm"))]);this.assetSource={model:s.url,wasm:r.url},this._assetInfo={phase:"compile",percent:100,loaded:Uh,total:Uh},this.preloadState==="loading"&&this.onPreload("loading",this._assetInfo);let a=URL.createObjectURL(new Blob([r.data],{type:"application/wasm"})),o={wasmLoaderPath:Xw,wasmBinaryPath:a},l=c=>({baseOptions:{modelAssetBuffer:s.data.slice(),delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{try{this.detector=await wn.createFromOptions(o,l("GPU")),this.delegateUsed="GPU"}catch{this.detector=await wn.createFromOptions(o,l("CPU")),this.delegateUsed="CPU"}}finally{try{URL.revokeObjectURL(a)}catch{}}return this.detector})();try{return await this._detectorPromise}catch(e){throw this._detectorPromise=null,e}}preload(){return this.detector?(this.preloadState!=="ready"&&(this.preloadState="ready",this.onPreload("ready")),Promise.resolve(this.detector)):this.preloadState==="loading"?this._detectorPromise||Promise.resolve(null):(this.preloadState="loading",this.onPreload("loading"),this._ensureDetector().then(()=>(this.preloadState="ready",this.onPreload("ready"),this.detector)).catch(e=>(this.preloadState="idle",this.onPreload("idle"),console.warn("[gesture] background model warm-up failed (will retry on click)",e),null)))}async start(){if(!(this.running||this.loading)){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){let e=new Error("insecure-context");this.onError(e);return}this.loading=!0,this.onStatus("loading","\u8BF7\u6C42\u6444\u50CF\u5934\u2026"),this.setLabel("NO_HAND",{force:!0});try{if(this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0,await this.video.play().catch(()=>{}),this.detector)this.onStatus("loading","\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026");else{this.onStatus("loading",this.preloadState==="loading"?"\u672C\u673A\u624B\u52BF\u6A21\u578B\u5373\u5C06\u5C31\u7EEA\uFF0C\u9A6C\u4E0A\u5F00\u542F\u2026":"\u6B63\u5728\u52A0\u8F7D\u672C\u673A\u624B\u52BF\u6A21\u578B\u2026"),this.preloadState!=="loading"&&(this.preloadState="loading",this.onPreload("loading"));try{await this._ensureDetector()}finally{this.detector?(this.preloadState="ready",this.onPreload("ready")):this.preloadState==="loading"&&(this.preloadState="idle",this.onPreload("idle"))}}this.running=!0,this.loading=!1,this.lastSeen=0,this.stable="NO_HAND",this.track=[],this.onStatus("live",""),this.raf=requestAnimationFrame(this._loop)}catch(e){this.loading=!1,this.running=!1,this._releaseStream(),this.onStatus("error",""),this.onError(e)}}}stop(){this.running=!1,this.loading=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this._releaseStream(),this.handPresent=!1,this.stable="NO_HAND",this.track=[],this._clearOverlay(),this.setLabel("NO_HAND",{force:!0}),this.onHand(!1),this.onStatus("off","")}_releaseStream(){this.stream&&(this.stream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this.stream=null);try{this.video.pause()}catch{}this.video.srcObject&&(this.video.srcObject=null)}dispose(){if(this.stop(),this.detector){try{this.detector.close()}catch{}this.detector=null}}_loop(e){if(this.running&&(this.raf=requestAnimationFrame(this._loop),!(!this.video||!this.video.videoWidth)&&(this.video.currentTime===this.lastVideoTime&&e-this.lastDetect<120,!(e-this.lastDetect<30)))){this.lastDetect=e,this.stats.frames++;try{let n=this.detector.detectForVideo(this.video,e);this.lastResult=n,this.stats.detections++,this._handle(n,e)}catch(n){this._errCount++,this._errCount<3&&console.warn("[gesture] detect error",n)}}}_handle(e,n){let i=e&&e.landmarks&&e.landmarks[0];if(!i){this.handPresent&&(this.handPresent=!1,this.onHand(!1)),n-this.lastSeen>260&&(this.track=[],this.candidate="NONE",this.candidateFrames=0,this.stable!=="NO_HAND"&&(this.stable="NO_HAND",this.onLabel),n>this.swipeLabelUntil&&this.setLabel("NO_HAND")),this._clearOverlay();return}this.handPresent||(this.handPresent=!0,this.onHand(!0),this.lastSwipeAt=0,this.track=[]),this.lastSeen=n;let s=e.handedness&&e.handedness[0]&&e.handedness[0][0]&&e.handedness[0][0].categoryName||"Right",r=mp(i,s),a=i[9];for(this.track.push({t:n,x:a.x,y:a.y});this.track.length&&n-this.track[0].t>420;)this.track.shift();let o=!1;if(this.track.length>3&&n-this.lastSwipeAt>850){let c=this.track[0],h=this.track[this.track.length-1],d=h.x-c.x,u=h.y-c.y,f=(h.t-c.t)/1e3;Math.abs(d)>.18&&Math.abs(d)>Math.abs(u)*1.35&&f<.44&&(this.lastSwipeAt=n,this.swipeLabelUntil=n+700,this.swipeDir=d>0?1:-1,this.track=[],o=!0,this.onGesture("SWIPE",{dir:this.swipeDir}))}let l=r.gesture==="V"||r.gesture==="PINCH"?2:3;if(r.gesture===this.candidate?this.candidateFrames++:(this.candidate=r.gesture,this.candidateFrames=1),this.candidateFrames>=l){let c=this.candidate;if(c!==this.stable){let h=this.stable;this.stable=c,c!=="NONE"&&(this.stats.gestures++,this.onGesture(c,{prev:h,anatomical:r.anatomical,palmFacing:r.palmFacing}))}}if(n<this.swipeLabelUntil)this.displayed!=="SWIPE"?this.setLabel("SWIPE",{dir:this.swipeDir,force:!0}):this.onLabel("SWIPE",{dir:this.swipeDir,silent:!0});else{let c=this.stable;(c==="NONE"||c==="NO_HAND")&&(c=this.handPresent?"NONE":"NO_HAND"),this.displayed!==c&&this.setLabel(c,{force:!0})}this._drawOverlay(i,r.gesture,n)}_clearOverlay(){!this.ctx||!this.overlay||this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}_drawOverlay(e,n,i){let s=this.overlay,r=this.ctx;if(!r)return;let a=this.video.videoWidth||640,o=this.video.videoHeight||480;(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),r.clearRect(0,0,a,o);let l=e.map(f=>({x:f.x*a,y:f.y*o})),c=n==="V"?"rgba(255,225,155,1)":n==="PINCH"?"rgba(255,214,170,1)":"rgba(150,235,255,1)";r.save(),r.lineCap="round",r.lineJoin="round",r.shadowColor="rgba(90,220,255,.75)",r.shadowBlur=10,r.strokeStyle="rgba(200,245,255,.86)",r.lineWidth=Math.max(2,a*.0042),r.beginPath();for(let[f,g]of qw)r.moveTo(l[f].x,l[f].y),r.lineTo(l[g].x,l[g].y);r.stroke(),r.shadowBlur=0;for(let f=0;f<l.length;f++){let g=[4,8,12,16,20].includes(f);r.beginPath(),r.fillStyle=g?c:"rgba(230,250,255,.9)",r.arc(l[f].x,l[f].y,g?a*.0075:a*.0048,0,Math.PI*2),r.fill()}if(n==="PINCH"){let f=(l[4].x+l[8].x)/2,g=(l[4].y+l[8].y)/2;r.beginPath(),r.strokeStyle="rgba(255,224,168,.95)",r.lineWidth=a*.008,r.arc(f,g,a*.035,0,Math.PI*2),r.stroke()}r.fillStyle="rgba(4,16,22,.55)";let h=Math.min(a*.44,178),d=Math.max(26,o*.085);r.beginPath(),r.roundRect(a-h-14,14,h,d,10),r.fill(),r.font=`${Math.max(13,Math.round(o*.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle=c;let u=Oh[this.displayed]||Oh.NONE;u.length>18&&(u="V SIGN DETECTED"),r.fillText(u,a-h/2-14,14+d/2+1),r.restore()}};var ov=[[146.83,220,329.63,369.99,440],[123.47,185,246.94,293.66,369.99],[98,146.83,196,246.94,369.99],[110,164.81,220,293.66,329.63]],lv=[587.33,659.25,739.99,880,987.77,1174.66,1479.98],kh=10.5,zh=class{constructor(){this.ctx=null,this.master=null,this.convolver=null,this.wet=null,this.enabled=!1,this.timer=null,this.nextChord=0,this.nextBell=0,this.chordIndex=0,this.volume=.55}async enable(){if(this.enabled&&this.ctx)return await this.ctx.resume(),!0;try{this.ctx||this._build(),await this.ctx.resume(),this.enabled=!0;let e=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(this.volume,e+2.4),this.nextChord=e+.15,this.nextBell=e+1.8,this.chordIndex=0,this.timer&&clearInterval(this.timer),this.timer=setInterval(()=>this._schedule(),130),this._schedule(),!0}catch(e){return console.warn("[sound] could not enable",e),!1}}disable(){if(this.enabled=!1,this.timer&&(clearInterval(this.timer),this.timer=null),this.ctx&&this.master){let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.exponentialRampToValueAtTime(1e-4,e+.45)}}async toggle(){return this.enabled?(this.disable(),!1):await this.enable()}_build(){let e=window.AudioContext||window.webkitAudioContext,n=new e;this.ctx=n;let i=n.createGain();i.gain.value=1e-4,i.connect(n.destination),this.master=i;let s=Math.floor(n.sampleRate*3.4),r=n.createBuffer(2,s,n.sampleRate);for(let _=0;_<2;_++){let m=r.getChannelData(_);for(let p=0;p<s;p++){let M=p/s;m[p]=(Math.random()*2-1)*Math.pow(1-M,2.8)*(1-Math.exp(-p/140))}}let a=n.createConvolver();a.buffer=r;let o=n.createGain();o.gain.value=.42,a.connect(o),o.connect(i),this.convolver=a,this.wet=o;let l=n.sampleRate*4,c=n.createBuffer(1,l,n.sampleRate),h=c.getChannelData(0),d=0;for(let _=0;_<l;_++){let m=Math.random()*2-1;d=(d+.02*m)/1.02,h[_]=d*3.2}let u=n.createBufferSource();u.buffer=c,u.loop=!0;let f=n.createBiquadFilter();f.type="lowpass",f.frequency.value=640,f.Q.value=.3;let g=n.createGain();g.gain.value=.08,u.connect(f),f.connect(g),g.connect(i),g.connect(a),u.start(),this.noiseGain=g}_tone(e,n,{type:i="sine",gain:s=.08,dur:r=3,attack:a=.012,detune:o=0,wet:l=!0,pan:c=0}={}){let h=this.ctx,d=h.createOscillator();d.type=i,d.frequency.value=e,d.detune.value=o;let u=h.createGain(),f=h.createStereoPanner?h.createStereoPanner():null;u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(s,n+a),u.gain.exponentialRampToValueAtTime(1e-4,n+r),f?(f.pan.value=c,d.connect(u),u.connect(f),f.connect(this.master),l&&f.connect(this.convolver)):(d.connect(u),u.connect(this.master),l&&u.connect(this.convolver)),d.start(n),d.stop(n+r+.1)}_bell(e,n,i=.12,s=3.4,r=0){this._tone(e,n,{type:"sine",gain:i,dur:s,attack:.008,wet:!0,pan:r}),this._tone(e*2.001,n,{type:"sine",gain:i*.26,dur:s*.62,attack:.004,wet:!0,pan:r}),this._tone(e*3.012,n,{type:"sine",gain:i*.07,dur:s*.36,attack:.002,wet:!0,pan:r})}_padChord(e,n){let i=this.ctx,s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=540,s.Q.value=.35;let r=i.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+3),r.gain.setValueAtTime(.14,e+kh-3),r.gain.linearRampToValueAtTime(1e-4,e+kh+.2),s.connect(r),r.connect(this.master),r.connect(this.convolver),n.forEach((a,o)=>{for(let l=0;l<2;l++){let c=i.createOscillator();c.type=l===0?"triangle":"sine",c.frequency.value=a,c.detune.value=(l===0?-4:4)+o*1.2;let h=i.createGain();h.gain.value=l===0?.35:.24,c.connect(h),h.connect(s),c.start(e),c.stop(e+kh+.4)}})}_schedule(){if(!this.enabled||!this.ctx)return;let e=this.ctx,n=e.currentTime;for(;this.nextChord<n+1.2;)this._padChord(this.nextChord,ov[this.chordIndex%ov.length]),this.chordIndex++,this.nextChord+=kh-1.4;for(;this.nextBell<n+.8;){let i=this.nextBell;if(Math.random()<.86){let r=Math.floor(Math.random()*lv.length),a=lv[r],o=.045+Math.random()*.05;this._bell(a,i,o,3+Math.random()*1.8,(Math.random()*2-1)*.55),Math.random()<.24&&this._bell(a*1.5,i+.16,o*.55,2.6,(Math.random()*2-1)*.4)}let s=[.55,.7,.85,1,1.2,1.5,1.9,2.4];this.nextBell+=s[Math.floor(Math.random()*s.length)]}}chime(e="pinch"){if(!this.enabled||!this.ctx)return;let n=this.ctx.currentTime+.03;e==="open"?[587.33,739.99,880,1174.66,1479.98].forEach((i,s)=>this._bell(i,n+s*.075,.095-s*.006,3.6,-.25+s*.12)):e==="fist"?[440,369.99,293.66,220].forEach((i,s)=>this._bell(i,n+s*.07,.065,2.2,.2-s*.1)):e==="back"?[440,587.33,739.99,880].forEach((i,s)=>this._bell(i*1.5,n+s*.055,.05,1.8,s%2?.4:-.4)):e==="v"?([880,1108.73,1318.51,1760].forEach((i,s)=>this._bell(i,n+s*.06,.08,3.8,-.2+s*.13)),this._tone(293.66,n,{type:"sine",gain:.06,dur:2.8,attack:.2,wet:!0})):e==="pinch"?(this._bell(1174.66,n,.11,3.4,.15),this._bell(1760,n+.08,.055,2.6,-.15)):e==="swipe"?(this._bell(987.77,n,.085,1.7,-.3),this._bell(1318.51,n+.075,.075,1.8,.3)):e==="memory"?[739.99,1108.73,1479.98].forEach((i,s)=>this._bell(i,n+s*.08,.075,3.8,0)):e==="star"?[1174.66,1479.98,1760,2349.32].forEach((i,s)=>this._bell(i,n+s*.045,.045,2.3,-.25+s*.16)):e==="night"&&(this._bell(587.33,n,.05,4.6,0),this._bell(739.99,n+.25,.045,4.4,.3),this._bell(880,n+.52,.04,4,-.3))}};var ct=t=>document.getElementById(t),al=(t,e,n)=>Math.max(e,Math.min(n,t)),Yw=8.8,jw="noel-xingyuan-christmas-wlx",tr="photos",Hh=[{en:`Dear wlx, may your Christmas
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
\u79BB\u6240\u671F\u76FC\u7684\u66F4\u8FD1\u4E00\u6B65\u3002`,subZh:"\u6765\u81EA NOEL \xB7 \u661F\u613F\u5723\u8BDE \u7684\u6E29\u6696\u795D\u613F\u3002"}],Zw=[{title:"Warm Wishes",cls:"dark",style:{left:"4.2%",top:"17%","--r":"-8deg","--d":"0.05s"}},{title:"Cozy Moments",cls:"light",style:{right:"3.6%",top:"14%","--r":"6deg","--d":"0.18s"}},{title:"Peace & Love",cls:"dark",style:{left:"1.4%",top:"39%","--r":"-6deg","--d":"0.32s"}},{title:"Holiday Cheer",cls:"dark",style:{right:"2%",top:"37.5%","--r":"7deg","--d":"0.46s"}},{title:"Home for Christmas",cls:"dark",style:{right:"7.5%",top:"60%","--r":"-8deg","--d":"0.6s"}},{title:"Winter Stars",cls:"dark",style:{left:"16%",bottom:"11%","--r":"-7deg","--d":"0.74s"}},{title:"Season of Peace",cls:"light",style:{right:"18.5%",bottom:"8%","--r":"8deg","--d":"0.88s"}},{title:"For wlx",cls:"light",style:{left:"6.2%",bottom:"29.5%","--r":"-4deg","--d":"1.02s"}}],Kw=['<span class="c-comment">// Aurora on ice</span>',"const tree = new Pine();","","const light = ice.spark();","await light.traceLove();","const dust = light.burst();","dust.unfold(aurora);","tree.gather(dust);","await tree.weave();","","tree.tip = star(dust);","sky.bloom(tree.tip);",'write(<span class="c-str">"Merry Christmas"</span>);'],cv=[.3,.58,.86,1.3,1.62,1.98,2.38,2.78,3.18,3.64,4.1,4.62,5.42],N={mode:"intro",introT:0,introStart:0,startedAt:performance.now(),turbo:!1,selected:-1,memoryIndex:0,memoryZoom:1,wishIndex:0,lang:"en",theme:"aurora",camState:"off",modalOpen:!1,welcomed:!1,codePinned:!1,codeTimer:0,wishTimer:0,toastTimer:0};function Jw(){let t=ct("forest"),e="http://www.w3.org/2000/svg",n=(()=>{let a=20261225;return()=>(a=a*1664525+1013904223>>>0,a/4294967296)})();t.innerHTML="";let i=document.createElementNS(e,"defs");i.innerHTML=`
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`,t.appendChild(i);function s(a,o,l,c,h,d,u){let f="";for(let _=0;_<h;_++){let m=(_+.3+n()*.5)/h*1980-30,p=o+n()*(l-o),M=p*c*(.8+n()*.4),v=a+n()*12;f+=`M${(m-M*.11).toFixed(1)},${v.toFixed(1)} `,f+=`L${(m-M*.3).toFixed(1)},${(v-p*.26).toFixed(1)} L${(m-M*.17).toFixed(1)},${(v-p*.28).toFixed(1)} `,f+=`L${(m-M*.44).toFixed(1)},${(v-p*.54).toFixed(1)} L${(m-M*.25).toFixed(1)},${(v-p*.56).toFixed(1)} `,f+=`L${(m-M*.58).toFixed(1)},${(v-p*.84).toFixed(1)} L${(m-M*.22).toFixed(1)},${(v-p*.79).toFixed(1)} `,f+=`L${m.toFixed(1)},${(v-p).toFixed(1)} `,f+=`L${(m+M*.22).toFixed(1)},${(v-p*.79).toFixed(1)} L${(m+M*.58).toFixed(1)},${(v-p*.84).toFixed(1)} `,f+=`L${(m+M*.25).toFixed(1)},${(v-p*.56).toFixed(1)} L${(m+M*.44).toFixed(1)},${(v-p*.54).toFixed(1)} `,f+=`L${(m+M*.17).toFixed(1)},${(v-p*.28).toFixed(1)} L${(m+M*.3).toFixed(1)},${(v-p*.26).toFixed(1)} `,f+=`L${(m+M*.11).toFixed(1)},${v.toFixed(1)} Z `}let g=document.createElementNS(e,"path");g.setAttribute("d",f),g.setAttribute("fill",d),g.setAttribute("opacity",String(u)),t.appendChild(g)}s(312,60,135,.52,52,"url(#pineFar)",.78);let r=document.createElementNS(e,"rect");r.setAttribute("x","-10"),r.setAttribute("y","270"),r.setAttribute("width","1940"),r.setAttribute("height","95"),r.setAttribute("fill","url(#forestMist)"),t.appendChild(r),s(365,110,250,.56,26,"url(#pineNear)",.95)}function xp(){return new Promise((t,e)=>{if(!("indexedDB"in window)){e(new Error("no-idb"));return}let n=indexedDB.open(jw,1);n.onupgradeneeded=()=>{let i=n.result;i.objectStoreNames.contains(tr)||i.createObjectStore(tr,{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}async function Qw(){let t=await xp();return await new Promise((e,n)=>{let i=t.transaction(tr,"readonly"),s=i.objectStore(tr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>n(s.error),i.oncomplete=()=>t.close()})}async function eT(t){let e=await xp();return await new Promise((n,i)=>{let s=e.transaction(tr,"readwrite");s.objectStore(tr).put(t),s.oncomplete=()=>{e.close(),n()},s.onerror=()=>{e.close(),i(s.error)}})}async function tT(){let t=await xp();return await new Promise((e,n)=>{let i=t.transaction(tr,"readwrite");i.objectStore(tr).clear(),i.oncomplete=()=>{t.close(),e()},i.onerror=()=>{t.close(),n(i.error)}})}var nT=ct("scene"),iT=ct("camVideo"),sT=ct("camOverlay"),Mi=ct("cameraCard"),Ln=ct("camEnable"),kr=ct("camStatus"),Si=ct("handStatus"),ER=ct("camProgress"),rT=ct("camProgressFill"),Ss=ct("gestureChip"),uv=ct("codeLines"),il=ct("codePanel"),yp=ct("scriptTitle"),bp=ct("scriptTitleSpan"),aT=ct("wishOverlay"),oT=ct("wishCards"),Za=ct("wishText"),lT=ct("wishMain"),cT=ct("wishSub"),hT=ct("modeName"),uT=ct("modeSub"),dT=ct("expVal"),fT=ct("expFill"),pT=ct("memCount"),nl=ct("dock"),gp=ct("toast"),Ka=ct("helpModal"),Vh=ct("fileInput"),ja=ct("btnSound"),nr=ct("btnCode"),dv=ct("themeSwitch");Jw();for(let t of Kw){let e=document.createElement("li");e.innerHTML=t||"&nbsp;",uv.appendChild(e)}var zr=Array.from(uv.children);for(let t of Zw){let e=document.createElement("div");e.className=`wc ${t.cls}`,e.textContent=t.title;for(let[n,i]of Object.entries(t.style))e.style.setProperty(n,i);oT.appendChild(e)}var Te=null;try{Te=P0(nT)}catch(t){throw console.error("[NOEL] WebGL init failed",t),xn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6CA1\u80FD\u5F00\u542F WebGL\uFF0C\u8BF7\u6362\u7528\u6700\u65B0\u7248 Chrome / Edge \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002",8e3),t}window.__NOEL__={tree:Te,App:N,classifyLandmarks:mp};var ln=new zh,An=null;try{An=new Bh({video:iT,overlay:sT,onLabel:xT,onGesture:(t,e)=>er(t,e),onStatus:mv,onHand:bT,onError:MT,onPreload:yT})}catch(t){console.warn("[NOEL] gesture controller unavailable",t)}An&&(window.__NOEL__.gesture=An);function xn(t,e=2600){gp.textContent=t,gp.classList.add("show"),clearTimeout(N.toastTimer),N.toastTimer=setTimeout(()=>gp.classList.remove("show"),e)}var Mp=(()=>{let t=new Set;return(e,n,i)=>{t.has(e)||(t.add(e),xn(n,i))}})(),Br={name:"",sub:"",pct:-1};function fv(){let t="COMPACT MODE",e="";if(N.mode==="galaxy")if(N.turbo)t="TURBO SPIN",e="";else{t="GALAXY MODE";let i=Te.getExpansion();i<.3?e="Energy Charge":i<.985?e="Magic Explosion":e=""}else N.mode==="memory"?t="MEMORY MODE":N.mode==="greeting"&&(t="GREETING MODE",e=N.lang==="zh"?"\u661F\u613F\u795D\u798F":"Warm Wishes");t!==Br.name&&(hT.textContent=t,Br.name=t),e!==Br.sub&&(uT.textContent=e,Br.sub=e);let n=Math.round(al(Te.getExpansion(),0,1)*100);n!==Br.pct&&(Br.pct=n,dT.textContent=`${n}%`,fT.style.width=`${n}%`)}function Jn(){if(N.mode==="galaxy")nl.innerHTML=`
      <button type="button" data-dock="gather" class="primary" title="\u63E1\u62F3\u6536\u62E2\u6210\u6811 (2)"><span class="ico">\u270A</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6 (5)"><span class="ico">\u25A7</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="\u624B\u80CC\u7FFB\u8F6C\uFF0C\u8BA9\u6781\u5149\u65CB\u96EA (3)"><span class="ico">\u{1F91A}</span> Stir the snow</button>`;else if(N.mode==="memory"){let t=Te.getPhotoCount(),e=al(N.selected+1,1,Math.max(1,t));nl.innerHTML=`
      <button type="button" data-dock="prev" class="circle-btn" aria-label="\u4E0A\u4E00\u5F20\u8BB0\u5FC6">\u2039</button>
      <span class="counter"><span class="num">${e} / ${t}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="\u4E0B\u4E00\u5F20\u8BB0\u5FC6">\u203A</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="\u7F29\u5C0F\u7167\u7247" title="\u7F29\u5C0F (\u6EDA\u8F6E)">\u2212</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="\u653E\u5927\u7167\u7247" title="\u653E\u5927 (\u6EDA\u8F6E)">\uFF0B</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="\u5173\u95ED\u8BB0\u5FC6" title="\u5173\u95ED\u8BB0\u5FC6 (Esc)">\xD7</button>`}else if(N.mode==="greeting"){let t=N.lang==="en"?"\u4E2D\u6587":"EN";nl.innerHTML=`
      <span class="hint"><b>V</b> / \u6325\u624B \xB7 \u6362\u4E00\u53E5\u795D\u798F</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="\u4E0A\u4E00\u53E5\u795D\u798F">\u2039</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="\u4E0B\u4E00\u53E5\u795D\u798F">\u203A</button>
      <button type="button" data-dock="lang" class="lang" title="\u5207\u6362\u663E\u793A\u8BED\u8A00">${t}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="\u63E1\u62F3\u6216\u5F20\u5F00\u624B\u638C\u9000\u51FA (Esc)">\u2715 Exit greeting</button>`}else nl.innerHTML=""}nl.addEventListener("click",t=>{let e=t.target.closest("button[data-dock]");if(!e)return;let n=e.dataset.dock;n==="gather"?Ep():n==="open-memory"?wp():n==="prev"?rl(-1):n==="next"?rl(1):n==="zoom-in"?_p(.12):n==="zoom-out"?_p(-.12):n==="close-memory"?Gh("galaxy"):n==="wish-prev"?Hr(-1):n==="wish-next"?Hr(1):n==="lang"?gT():n==="exit-greeting"?sl():n==="back"&&pv()});function Sp(t=!1){let e=Hh[N.wishIndex%Hh.length];aT.classList.toggle("zh",N.lang==="zh"),lT.textContent=N.lang==="zh"?e.zh:e.en,cT.textContent=N.lang==="zh"?e.subZh:e.subEn,Za.classList.remove("in"),Za.offsetWidth,clearTimeout(N.wishTimer),N.wishTimer=setTimeout(()=>Za.classList.add("in"),t?550:120)}function mT(){N.mode==="intro"||N.mode==="greeting"||(N.turbo=!1,Te&&(Te.state.turbo=!1),N.selected=-1,N.mode="greeting",Te.setSelected(-1),Te.setMode("greeting"),document.body.dataset.mode="greeting",Sp(!0),Jn(),Te.pulse(.3),ln.chime("v"),Mp("greeting","\u{1F48C} \u795D\u798F\u6A21\u5F0F \xB7 \u518D\u6BD4\u4E00\u6B21 V\u3001\u6325\u6325\u624B\uFF0C\u6216\u70B9 \u2039 \u203A \u6362\u4E00\u53E5\u795D\u798F",3200))}function sl(){N.mode==="greeting"&&(N.mode="compact",document.body.dataset.mode="compact",Za.classList.remove("in"),clearTimeout(N.wishTimer),Te.setMode("compact"),Jn(),ln.chime("fist"))}function Hr(t=1){N.mode==="greeting"&&(N.wishIndex=(N.wishIndex+t+Hh.length)%Hh.length,Sp(!1),ln.chime("swipe"))}function gT(){N.lang=N.lang==="en"?"zh":"en",Sp(!1),Jn(),ln.chime("pinch")}function _T(){N.mode==="compact"&&(N.turbo=!1,Te.state.turbo=!1,N.mode="galaxy",document.body.dataset.mode="galaxy",Te.setMode("galaxy"),Te.pulse(.25),Jn(),ln.chime("open"),Mp("galaxy","\u2728 \u661F\u6CB3\u76DB\u653E \xB7 \u63E1\u62F3\u6536\u62E2\u6210\u6811\uFF0C\u634F\u5408\u63D0\u53D6\u4E00\u5F20\u8BB0\u5FC6",3e3))}function Ep(){if(N.mode==="greeting"){sl();return}if(N.mode==="compact"){Te.pulse(.2);return}N.mode==="memory"&&(Te.setSelected(-1),N.selected=-1,N.memoryZoom=1,Te.state.memoryZoom=1),N.turbo=!1,Te.state.turbo=!1,N.mode="compact",document.body.dataset.mode="compact",Te.setMode("compact"),Jn(),Te.pulse(.3),ln.chime("fist")}function pv(){N.mode==="intro"||N.mode==="greeting"||N.mode==="memory"||(N.mode==="compact"&&(N.mode="galaxy",document.body.dataset.mode="galaxy",Te.setMode("galaxy")),N.turbo=!0,Te.state.turbo=!0,Jn(),Te.pulse(.45),ln.chime("back"),Mp("turbo","\u2744 \u624B\u80CC\u7FFB\u8F6C \xB7 \u6781\u5149\u65CB\u96EA Turbo Spin\uFF0C\u518D\u5F20\u5F00\u624B\u638C\u5C31\u80FD\u505C\u4E0B",3e3))}function wp(t){if(N.mode==="intro")return;let e=Te.getPhotoCount();if(!e){xn("\u8FD8\u6CA1\u6709\u8BB0\u5FC6\u7167\u7247 \u2014 \u70B9\u53F3\u4E0B\u89D2 Upload photos \u6302\u4E0A\u4F60\u7684\u7B2C\u4E00\u5F20\u7167\u7247\u5427");return}N.mode==="greeting"&&(N.mode="compact",document.body.dataset.mode="compact",Za.classList.remove("in"),clearTimeout(N.wishTimer),Te.setMode("compact"));let n=typeof t=="number"?t:N.memoryIndex%e;n=(n%e+e)%e,N.selected=n,N.mode="memory",N.turbo=!1,Te.state.turbo=!1,N.memoryZoom=1,Te.state.memoryZoom=1,document.body.dataset.mode="memory",Te.setMode("memory"),Te.setSelected(n),N.memoryIndex=(n+1)%e,Te.pulse(.28),Jn(),ln.chime("memory")}function Gh(t="galaxy"){N.mode==="memory"&&(Te.setSelected(-1),N.selected=-1,N.memoryZoom=1,Te.state.memoryZoom=1,N.mode=t,document.body.dataset.mode=t,Te.setMode(t),Jn(),ln.chime("swipe"))}function rl(t=1){if(N.mode!=="memory")return;let e=Te.getPhotoCount();if(!e)return;let n=((N.selected+t)%e+e)%e;N.selected=n,N.memoryZoom=1,Te.state.memoryZoom=1,Te.setSelected(n),N.memoryIndex=(n+1)%e,Te.pulse(.22),Jn(),ln.chime("swipe")}function _p(t){N.mode==="memory"&&(N.memoryZoom=al((N.memoryZoom||1)+t,.72,1.45),Te.state.memoryZoom=N.memoryZoom)}function vT(t=1){N.mode==="intro"||N.modalOpen||(N.mode==="greeting"?Hr(t):N.mode==="memory"?rl(t):(N.mode==="compact"||N.mode==="galaxy")&&wp())}var vp={};function er(t,e={}){if(N.mode==="intro"||N.modalOpen)return;let n=performance.now(),i={OPEN_PALM:520,FIST:520,BACK:620,V:620,PINCH:520,SWIPE:420}[t]??450;n-(vp[t]||0)<i||(vp[t]=n,t==="OPEN_PALM"?N.mode==="compact"?_T():N.mode==="memory"?Gh("galaxy"):N.mode==="greeting"?sl():N.mode==="galaxy"&&(N.turbo?(N.turbo=!1,Te.state.turbo=!1,Te.pulse(.2),Jn()):Te.pulse(.18)):t==="FIST"?N.mode==="greeting"?sl():N.mode==="memory"?(Te.setSelected(-1),N.selected=-1,N.memoryZoom=1,Te.state.memoryZoom=1,N.mode="compact",document.body.dataset.mode="compact",Te.setMode("compact"),Jn(),Te.pulse(.3),ln.chime("fist")):Ep():t==="BACK"?pv():t==="V"?N.mode==="greeting"?Hr(1):mT():t==="PINCH"?N.mode==="greeting"?Hr(1):N.mode==="memory"?Gh("galaxy"):wp():t==="SWIPE"&&vT(e.dir||1))}function xT(t,e={}){if(!Ss)return;let n=Oh[t]||"No gesture";t==="SWIPE"&&e.dir&&(n=e.dir>0?"Swipe \u2192":"\u2190 Swipe"),Ss.textContent!==n&&(Ss.textContent=n);let i=!["NO_HAND","NONE"].includes(t);Ss.classList.toggle("hot",i),Ss.classList.toggle("vdetect",t==="V")}function mv(t,e=""){if(N.camState=t,t==="loading")Mi.classList.add("is-live"),Mi.classList.add("is-loading"),N.preloadInfo||Mi.classList.remove("is-warming"),kr.textContent=e||"\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",Si.textContent=e.includes("\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F")?"\u6A21\u578B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026":e.includes("\u6A21\u578B")?"\u6A21\u578B\u52A0\u8F7D\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u2026":"\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u6444\u50CF\u5934",Ln.disabled=!0,Ln.textContent="\u6B63\u5728\u5F00\u542F\u2026",Ln.classList.remove("is-ready");else if(t==="live")Mi.classList.add("is-live"),Mi.classList.remove("is-loading"),Mi.classList.remove("is-warming"),N.preloadInfo=null,kr.textContent="Camera on",Si.textContent="\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B",Ln.disabled=!1,Ln.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",Ln.classList.remove("is-ready");else if(t==="off"){Mi.classList.remove("is-live","is-loading"),N.preloadInfo||Mi.classList.remove("is-warming"),kr.textContent="Camera off";let n=!!(An&&An.preloadState==="ready");Si.textContent=n?"\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1":"\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",Ln.disabled=!1,Ln.textContent="\u5F00\u542F\u624B\u52BF\u6444\u50CF\u5934",Ln.classList.toggle("is-ready",n),Ss.classList.remove("hot","vdetect"),Ss.textContent="No gesture"}else t==="error"&&(Mi.classList.remove("is-live","is-loading"),Mi.classList.remove("is-warming"),N.preloadInfo=null,kr.textContent="Camera unavailable",Ln.disabled=!1,Ln.textContent="\u91CD\u65B0\u5C1D\u8BD5")}function yT(t,e){if(t==="loading"){let n=e&&typeof e.percent=="number"?e.percent:0,i=e&&e.phase==="compile";N.preloadInfo=e||{},Mi.classList.add("is-warming"),rT.style.width=Math.max(4,Math.min(100,n))+"%",N.camState==="off"?(Si.textContent=i?"\u6A21\u578B\u5DF2\u4E0B\u5B8C \xB7 \u5F15\u64CE\u521D\u59CB\u5316\u4E2D\u2026":`\u672C\u673A\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Ln.classList.remove("is-ready")):N.camState==="loading"&&(i?(kr.textContent="\u6A21\u578B\u5DF2\u4E0B\u5B8C",Si.textContent="\u6B63\u5728\u7F16\u8BD1\u672C\u673A\u63A8\u7406\u5F15\u64CE\u2026"):n>0&&(kr.textContent=`\u6A21\u578B\u4E0B\u8F7D\u4E2D ${n}%`,Si.textContent="\u6B63\u5728\u5E76\u884C\u4E0B\u8F7D\u672C\u673A\u6A21\u578B\u2026"));return}if(N.preloadInfo=null,Mi.classList.remove("is-warming"),N.camState==="loading"&&t==="ready"){kr.textContent="\u6A21\u578B\u5DF2\u5C31\u7EEA",Si.textContent="\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026";return}N.camState==="off"&&(t==="ready"?(Si.textContent="\u624B\u52BF\u6A21\u578B\u5DF2\u5C31\u7EEA \u26A1",Ln.classList.add("is-ready")):t==="idle"?(Si.textContent="\u624B\u52BF\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",Ln.classList.remove("is-ready")):(Si.textContent="\u5F00\u542F\u540E\u5373\u53EF\u9694\u7A7A\u63A7\u6811",Ln.classList.remove("is-ready")))}function bT(t){N.camState==="live"&&(Si.textContent=t?"Hand detected":"\u628A\u624B\u4E3E\u5230\u955C\u5934\u524D \u270B")}function MT(t){console.warn("[NOEL] camera error",t);let e="\u6444\u50CF\u5934\u6216\u624B\u52BF\u6A21\u578B\u542F\u52A8\u5931\u8D25\uFF0C\u70B9\u6309\u94AE\u91CD\u8BD5",n=t&&(t.name||t.message||"");n==="insecure-context"||n==="NotSupportedError"?e="\u8BF7\u4F7F\u7528 http://localhost \u6216 https \u6253\u5F00\u672C\u9875":n==="NotAllowedError"||n==="PermissionDeniedError"||n==="SecurityError"?e="\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u53EF\u5728\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\u540E\u91CD\u8BD5":n==="NotFoundError"||n==="DevicesNotFoundError"||n==="OverconstrainedError"?e="\u6CA1\u6709\u68C0\u6D4B\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934":(n==="NotReadableError"||n==="TrackStartError"||n==="AbortError")&&(e="\u6444\u50CF\u5934\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\uFF0C\u5173\u6389\u5B83\u518D\u91CD\u8BD5"),mv("error"),Si.textContent=e,Ss.classList.remove("hot","vdetect"),Ss.textContent="Off",xn(`\u{1F4F7} ${e}`,4200)}async function gv(){if(!An){xn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u52A0\u8F7D\u624B\u52BF\u6A21\u5757",3e3);return}N.camState==="live"||N.camState==="loading"?An.stop():await An.start()}function ST(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("image-decode")),i.src=t})}function ET(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(i.error),i.readAsDataURL(t)})}async function wT(t,e=1200){let n=await ST(t),i=Math.min(1,e/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height)),s=Math.max(1,Math.round((n.naturalWidth||n.width)*i)),r=Math.max(1,Math.round((n.naturalHeight||n.height)*i)),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d");return o.fillStyle="#0b1a22",o.fillRect(0,0,s,r),o.drawImage(n,0,0,s,r),a.toDataURL("image/jpeg",.86)}function _v(){let t=Te.getPhotoCount();pT.textContent=String(t),N.mode==="memory"&&(N.selected>=t&&(N.selected=t-1),N.selected>=0&&Te.setSelected(N.selected),Jn())}async function vv(t){let e=Array.from(t||[]).filter(i=>i.type&&i.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|bmp)$/i.test(i.name||""));if(!e.length){xn("\u8BF7\u9009\u62E9 JPG / PNG / WebP \u56FE\u7247\u6587\u4EF6");return}let n=0;xn(`\u6B63\u5728\u628A ${e.length} \u5F20\u7167\u7247\u6302\u4E0A\u5723\u8BDE\u6811\u2026`,2200);for(let i of e)try{if(i.size>25*1024*1024){xn(`\u300C${i.name}\u300D\u5927\u4E8E 25MB\uFF0C\u5DF2\u8DF3\u8FC7`);continue}let s=await ET(i),r=await wT(s),a=(i.name||"My memory").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,28)||"My memory",o=/[\u3400-\u9fff]/.test(a);Te.addPhoto({src:r,caption:a,cn:a,isCn:o}),n++;let l={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,src:r,caption:a,isCn:o,createdAt:Date.now()};try{await eT(l)}catch(c){console.warn("[NOEL] could not persist photo",c)}_v()}catch(s){console.warn("[NOEL] upload failed for",i&&i.name,s),xn(`\u300C${i&&i.name?i.name:"\u56FE\u7247"}\u300D\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7`,3e3)}Vh.value="",n>0&&(Te.pulse(.4),xn(`\u2728 \u5DF2\u6302\u4E0A ${n} \u5F20\u65B0\u8BB0\u5FC6\uFF0C\u73B0\u5728\u5171\u6709 ${Te.getPhotoCount()} \u5F20 \u2728\uFF08\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF09`,3600),ln.chime("star"))}async function TT(){try{let t=await Qw();if(!t||!t.length)return;t.sort((e,n)=>(e.createdAt||0)-(n.createdAt||0));for(let e of t)try{Te.addPhoto({src:e.src,caption:e.caption||"My memory",cn:e.caption||"",isCn:!!e.isCn})}catch(n){console.warn("[NOEL] restore failed",n)}_v(),t.length&&setTimeout(()=>xn(`\u5DF2\u4ECE\u672C\u673A\u6062\u590D\u4F60\u4E0A\u4F20\u7684 ${t.length} \u5F20\u7167\u7247 \u2728`,2800),600)}catch(t){console.warn("[NOEL] idb load skipped",t)}}function AT(t){for(let e=0;e<zr.length;e++)zr[e].classList.toggle("show",e<t);zr.forEach((e,n)=>{n===t-1?e.classList.add("activeLine"):e.classList.remove("activeLine")})}function RT(t){let e=(1-al(t,0,1))*100;bp.style.clipPath=`inset(-30% ${e.toFixed(2)}% -30% 0)`,yp.classList.toggle("visible",!0)}function xv(){return window.innerWidth<=560&&window.innerHeight>window.innerWidth*1.2}function CT(t){let e=0;for(let s=0;s<cv.length;s++)t>=cv[s]&&(e=s+1);AT(e);let n=al((t-5.35)/1.95,0,1),i=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;RT(i),xv()&&t>6.15&&!N.codePinned&&(il.classList.remove("open"),nr.setAttribute("aria-pressed","false"))}function yv(){N.mode="intro",N.introT=0,N.introStart=performance.now(),N.turbo=!1,Te.state.turbo=!1,N.selected=-1,N.memoryIndex=0,N.memoryZoom=1,Te.state.memoryZoom=1,N.wishIndex=0,N.lang="en",N.codePinned=!1,clearTimeout(N.codeTimer),clearTimeout(N.wishTimer),document.body.dataset.mode="intro",document.body.classList.remove("intro-done"),Te.setTheme(N.theme),Te.resetIntro(),Te.state.memoryZoom=1,Za.classList.remove("in"),il.classList.add("open"),nr.setAttribute("aria-pressed","true"),zr.forEach(t=>{t.classList.remove("show","activeLine")}),bp.style.clipPath="inset(-30% 100% -30% 0)",yp.classList.remove("visible"),Br={name:"",sub:"",pct:-1},Jn()}function Wh(t=!1){if(N.mode!=="intro")return;N.mode="compact",N.introT=0,document.body.dataset.mode="compact",document.body.classList.add("intro-done"),Te.setIntroTime(null),Te.skipIntro(),Te.setMode("compact"),zr.forEach(n=>n.classList.add("show")),zr.forEach(n=>n.classList.remove("activeLine")),yp.classList.add("visible"),bp.style.clipPath="inset(-30% 0% -30% 0)";let e=xv();il.classList.toggle("open",!e),nr.setAttribute("aria-pressed",String(!e)),Jn(),fv(),clearTimeout(N.codeTimer),N.codeTimer=setTimeout(()=>{N.mode!=="intro"&&!N.codePinned&&(il.classList.remove("open"),nr.setAttribute("aria-pressed","false"))},3200),N.welcomed||(N.welcomed=!0,setTimeout(()=>{N.mode==="compact"&&xn("\u2728 \u6B22\u8FCE\u6765\u5230 wlx \u7684\u661F\u613F\u5723\u8BDE\u591C \xB7 \u70B9\u5DE6\u4E0B\u89D2\u5F00\u542F\u624B\u52BF\uFF0C\u6216\u76F4\u63A5\u70B9\u5E95\u90E8\u7684\u6307\u5357",4200)},1300)),ln.chime("star")}function bv(t){N.theme=t==="rose"?"rose":"aurora",document.documentElement.dataset.theme=N.theme,Te.setTheme(N.theme),dv.querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.theme===N.theme));try{localStorage.setItem("noel-theme-wlx",N.theme)}catch{}}dv.addEventListener("click",t=>{let e=t.target.closest("button[data-theme]");!e||e.dataset.theme===N.theme||(bv(e.dataset.theme),xn(e.dataset.theme==="rose"?"\u{1F339} \u73AB\u7470\u661F\u6CB3 \xB7 \u5DF2\u6362\u4E0A\u7C89\u8272\u6781\u5149":"\u2744 \u6781\u5149\u70DF\u82B1 \xB7 \u5DF2\u6362\u56DE\u51B0\u84DD\u6781\u5149",1800),ln.chime("swipe"))});ja.setAttribute("aria-pressed","false");ja.addEventListener("click",async()=>{let t=await ln.toggle();ja.setAttribute("aria-pressed",t?"true":"false"),t?(ja.textContent="\u266A \u97F3\u6548\u5F00",ln.chime("night"),xn("\u{1F3B5} \u97F3\u6548\u5DF2\u5F00\u542F \xB7 \u96EA\u591C\u94A2\u7434\u3001\u98CE\u94C3\u548C\u624B\u52BF\u63D0\u793A\u97F3",2400)):(ja.textContent="\u266A \u97F3\u6548",xn("\u97F3\u6548\u5DF2\u5173\u95ED"))});nr.addEventListener("click",()=>{let t=il.classList.toggle("open");N.codePinned=t,nr.setAttribute("aria-pressed",t?"true":"false"),t&&(zr.forEach(e=>e.classList.add("show")),clearTimeout(N.codeTimer))});ct("btnReplay").addEventListener("click",()=>{Sv()});ct("btnHelp").addEventListener("click",Mv);ct("helpClose").addEventListener("click",Xh);Ka.addEventListener("click",t=>{t.target===Ka&&Xh()});var ol=document.createElement("button");ol.type="button";ol.textContent="\u6E05\u9664\u6211\u4E0A\u4F20\u7684\u7167\u7247";ol.style.cssText="margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;";ol.addEventListener("click",async()=>{try{await tT(),xn("\u5DF2\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u4E0A\u4F20\u7167\u7247\uFF0C\u6B63\u5728\u6062\u590D\u9ED8\u8BA4\u7684 8 \u5F20\u793A\u4F8B\u8BB0\u5FC6\u2026"),setTimeout(()=>location.reload(),1100)}catch{xn("\u6E05\u9664\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u672C\u5730\u5B58\u50A8")}});document.querySelector(".modal-foot").appendChild(ol);function Mv(){N.modalOpen=!0,Ka.classList.add("open"),Ka.setAttribute("aria-hidden","false"),clearTimeout(N.codeTimer),setTimeout(()=>{try{ct("helpClose").focus()}catch{}},60)}function Xh(){N.modalOpen=!1,Ka.classList.remove("open"),Ka.setAttribute("aria-hidden","true");try{ct("btnHelp").focus({preventScroll:!0})}catch{}}function Sv(){N.modalOpen&&Xh(),clearTimeout(N.codeTimer),N.codePinned=!1,yv(),nr.setAttribute("aria-pressed","true"),N.camState==="live"||N.camState,ln.chime("night"),N.welcomed=!0}async function Ev(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{xn("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6682\u65F6\u4E0D\u652F\u6301\u5168\u5C4F")}}ct("btnFull").addEventListener("click",Ev);document.addEventListener("fullscreenchange",()=>{let t=ct("btnFull");t.textContent=document.fullscreenElement?"\u2922":"\u26F6"});document.querySelectorAll(".guide-item").forEach(t=>{t.addEventListener("click",()=>{let e=t.dataset.act,n={open:"OPEN_PALM",fist:"FIST",back:"BACK",v:"V",pinch:"PINCH",swipe:"SWIPE"};t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash");let i=performance.now(),s=n[e];if(N.mode==="intro"){Wh(!0);return}N.modalOpen||(vp[s]=0,er(s,{dir:1,manual:!0}))})});(()=>{let t=ct("guide"),e=ct("guideDots");if(!t||!e)return;let n=Array.from(t.querySelectorAll(".guide-item")),i=n.map(()=>{let a=document.createElement("span");return e.appendChild(a),a}),s=0,r=()=>{if(s=0,!t.clientWidth||t.scrollWidth<=t.clientWidth+1){i.forEach((c,h)=>c.classList.toggle("on",h===0));return}let a=t.scrollLeft+t.clientWidth/2,o=0,l=1/0;n.forEach((c,h)=>{let d=c.offsetLeft+c.offsetWidth/2,u=Math.abs(d-a);u<l&&(o=h,l=u)}),i.forEach((c,h)=>c.classList.toggle("on",h===o))};t.addEventListener("scroll",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),window.addEventListener("resize",()=>{s||(s=requestAnimationFrame(r))},{passive:!0}),r()})();ct("uploadBtn").addEventListener("click",()=>Vh.click());Vh.addEventListener("change",()=>vv(Vh.files));window.addEventListener("dragover",t=>{t.preventDefault()});window.addEventListener("drop",t=>{t.preventDefault(),t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files.length&&vv(t.dataTransfer.files)});window.addEventListener("pointermove",t=>{if(!Te)return;let e=t.clientX/window.innerWidth*2-1,n=-(t.clientY/window.innerHeight*2-1);Te.setPointer(e,n)},{passive:!0});window.addEventListener("pointerleave",()=>{Te&&Te.setPointer(0,0)});window.addEventListener("wheel",t=>{N.mode!=="memory"||N.modalOpen||(t.preventDefault(),_p(t.deltaY<0?.07:-.07))},{passive:!1});window.addEventListener("keydown",t=>{let e=(t.target&&t.target.tagName||"").toLowerCase();if(e==="input"||e==="textarea")return;let n=t.key;if(n==="Escape"){if(N.modalOpen){Xh();return}if(N.mode==="intro"){Wh(!0);return}if(N.mode==="greeting"){sl();return}if(N.mode==="memory"){Gh("galaxy");return}if(N.mode==="galaxy"){Ep();return}return}if(N.modalOpen)return;if(N.mode==="intro"){(n===" "||n==="Enter")&&(t.preventDefault(),Wh(!0));return}let i=n.toLowerCase();i==="m"?(t.preventDefault(),gv()):i==="r"?Sv():i==="s"?ja.click():i==="c"?nr.click():i==="h"||n==="?"?Mv():i==="f"?Ev():n==="1"?er("OPEN_PALM",{manual:!0}):n==="2"?er("FIST",{manual:!0}):n==="3"?er("BACK",{manual:!0}):n==="4"?er("V",{manual:!0}):n==="5"?er("PINCH",{manual:!0}):n==="6"?er("SWIPE",{dir:1,manual:!0}):n==="ArrowLeft"&&N.mode==="memory"?rl(-1):n==="ArrowRight"&&N.mode==="memory"?rl(1):n==="ArrowLeft"&&N.mode==="greeting"?Hr(-1):n==="ArrowRight"&&N.mode==="greeting"&&Hr(1)});Ln.addEventListener("click",gv);ct("camStop").addEventListener("click",()=>{An&&(N.camState==="live"||N.camState==="loading")&&An.stop()});document.addEventListener("visibilitychange",()=>{document.hidden&&(N.camState==="live"||N.camState==="loading")&&An&&An.stop()});window.addEventListener("beforeunload",()=>{try{An&&An.dispose()}catch{}});window.addEventListener("pointerdown",()=>{ln.ctx&&ln.ctx.state==="suspended"&&ln.ctx.resume().catch(()=>{})},{passive:!0});var wv="aurora";try{wv=localStorage.getItem("noel-theme-wlx")||"aurora"}catch{}bv(wv);var hv=performance.now();function Tv(t){requestAnimationFrame(Tv);let e=Math.min(.05,(t-hv)/1e3);hv=t;let n=t/1e3;N.mode==="intro"&&(N.introT=(t-N.introStart)/1e3,Te.setIntroTime(N.introT),CT(N.introT),N.introT>=Yw&&Wh(!1)),Te.update(n,e),fv(),Te.render()}TT();yv();requestAnimationFrame(Tv);setTimeout(()=>{An&&An.preloadState==="idle"&&N.camState==="off"&&An.preload()},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
