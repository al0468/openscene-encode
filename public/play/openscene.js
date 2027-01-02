(()=>{var xg=Object.create;var Kc=Object.defineProperty;var vg=Object.getOwnPropertyDescriptor;var yg=Object.getOwnPropertyNames;var _g=Object.getPrototypeOf,bg=Object.prototype.hasOwnProperty;var Mg=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Qc=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Cf=(i,t)=>{for(var e in t)Kc(i,e,{get:t[e],enumerable:!0})},Sg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of yg(t))!bg.call(i,r)&&r!==e&&Kc(i,r,{get:()=>t[r],enumerable:!(n=vg(t,r))||n.enumerable});return i};var wg=(i,t,e)=>(e=i!=null?xg(_g(i)):{},Sg(t||!i||!i.__esModule?Kc(e,"default",{value:i,enumerable:!0}):e,i));var If=Qc(La=>{"use strict";W();La.byteLength=Tg;La.toByteArray=Cg;La.fromByteArray=Ig;var ci=[],Bn=[],Eg=typeof Uint8Array<"u"?Uint8Array:Array,th="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Tr=0,Rf=th.length;Tr<Rf;++Tr)ci[Tr]=th[Tr],Bn[th.charCodeAt(Tr)]=Tr;var Tr,Rf;Bn[45]=62;Bn[95]=63;function Pf(i){var t=i.length;if(t%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var e=i.indexOf("=");e===-1&&(e=t);var n=e===t?0:4-e%4;return[e,n]}function Tg(i){var t=Pf(i),e=t[0],n=t[1];return(e+n)*3/4-n}function Ag(i,t,e){return(t+e)*3/4-e}function Cg(i){var t,e=Pf(i),n=e[0],r=e[1],s=new Eg(Ag(i,n,r)),o=0,a=r>0?n-4:n,l;for(l=0;l<a;l+=4)t=Bn[i.charCodeAt(l)]<<18|Bn[i.charCodeAt(l+1)]<<12|Bn[i.charCodeAt(l+2)]<<6|Bn[i.charCodeAt(l+3)],s[o++]=t>>16&255,s[o++]=t>>8&255,s[o++]=t&255;return r===2&&(t=Bn[i.charCodeAt(l)]<<2|Bn[i.charCodeAt(l+1)]>>4,s[o++]=t&255),r===1&&(t=Bn[i.charCodeAt(l)]<<10|Bn[i.charCodeAt(l+1)]<<4|Bn[i.charCodeAt(l+2)]>>2,s[o++]=t>>8&255,s[o++]=t&255),s}function Rg(i){return ci[i>>18&63]+ci[i>>12&63]+ci[i>>6&63]+ci[i&63]}function Pg(i,t,e){for(var n,r=[],s=t;s<e;s+=3)n=(i[s]<<16&16711680)+(i[s+1]<<8&65280)+(i[s+2]&255),r.push(Rg(n));return r.join("")}function Ig(i){for(var t,e=i.length,n=e%3,r=[],s=16383,o=0,a=e-n;o<a;o+=s)r.push(Pg(i,o,o+s>a?a:o+s));return n===1?(t=i[e-1],r.push(ci[t>>2]+ci[t<<4&63]+"==")):n===2&&(t=(i[e-2]<<8)+i[e-1],r.push(ci[t>>10]+ci[t>>4&63]+ci[t<<2&63]+"=")),r.join("")}});var Lf=Qc(eh=>{W();eh.read=function(i,t,e,n,r){var s,o,a=r*8-n-1,l=(1<<a)-1,c=l>>1,h=-7,u=e?r-1:0,f=e?-1:1,p=i[t+u];for(u+=f,s=p&(1<<-h)-1,p>>=-h,h+=a;h>0;s=s*256+i[t+u],u+=f,h-=8);for(o=s&(1<<-h)-1,s>>=-h,h+=n;h>0;o=o*256+i[t+u],u+=f,h-=8);if(s===0)s=1-c;else{if(s===l)return o?NaN:(p?-1:1)*(1/0);o=o+Math.pow(2,n),s=s-c}return(p?-1:1)*o*Math.pow(2,s-n)};eh.write=function(i,t,e,n,r,s){var o,a,l,c=s*8-r-1,h=(1<<c)-1,u=h>>1,f=r===23?Math.pow(2,-24)-Math.pow(2,-77):0,p=n?0:s-1,d=n?1:-1,x=t<0||t===0&&1/t<0?1:0;for(t=Math.abs(t),isNaN(t)||t===1/0?(a=isNaN(t)?1:0,o=h):(o=Math.floor(Math.log(t)/Math.LN2),t*(l=Math.pow(2,-o))<1&&(o--,l*=2),o+u>=1?t+=f/l:t+=f*Math.pow(2,1-u),t*l>=2&&(o++,l/=2),o+u>=h?(a=0,o=h):o+u>=1?(a=(t*l-1)*Math.pow(2,r),o=o+u):(a=t*Math.pow(2,u-1)*Math.pow(2,r),o=0));r>=8;i[e+p]=a&255,p+=d,a/=256,r-=8);for(o=o<<r|a,c+=r;c>0;i[e+p]=o&255,p+=d,o/=256,c-=8);i[e+p-d]|=x*128}});var Zf=Qc(ns=>{"use strict";W();var nh=If(),ts=Lf(),Df=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;ns.Buffer=j;ns.SlowBuffer=Og;ns.INSPECT_MAX_BYTES=50;var Da=2147483647;ns.kMaxLength=Da;j.TYPED_ARRAY_SUPPORT=Lg();!j.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function Lg(){try{let i=new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(i,t),i.foo()===42}catch{return!1}}Object.defineProperty(j.prototype,"parent",{enumerable:!0,get:function(){if(j.isBuffer(this))return this.buffer}});Object.defineProperty(j.prototype,"offset",{enumerable:!0,get:function(){if(j.isBuffer(this))return this.byteOffset}});function Ci(i){if(i>Da)throw new RangeError('The value "'+i+'" is invalid for option "size"');let t=new Uint8Array(i);return Object.setPrototypeOf(t,j.prototype),t}function j(i,t,e){if(typeof i=="number"){if(typeof t=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return oh(i)}return Of(i,t,e)}j.poolSize=8192;function Of(i,t,e){if(typeof i=="string")return Ng(i,t);if(ArrayBuffer.isView(i))return Ug(i);if(i==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof i);if(hi(i,ArrayBuffer)||i&&hi(i.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(hi(i,SharedArrayBuffer)||i&&hi(i.buffer,SharedArrayBuffer)))return rh(i,t,e);if(typeof i=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=i.valueOf&&i.valueOf();if(n!=null&&n!==i)return j.from(n,t,e);let r=Fg(i);if(r)return r;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof i[Symbol.toPrimitive]=="function")return j.from(i[Symbol.toPrimitive]("string"),t,e);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof i)}j.from=function(i,t,e){return Of(i,t,e)};Object.setPrototypeOf(j.prototype,Uint8Array.prototype);Object.setPrototypeOf(j,Uint8Array);function Bf(i){if(typeof i!="number")throw new TypeError('"size" argument must be of type number');if(i<0)throw new RangeError('The value "'+i+'" is invalid for option "size"')}function Dg(i,t,e){return Bf(i),i<=0?Ci(i):t!==void 0?typeof e=="string"?Ci(i).fill(t,e):Ci(i).fill(t):Ci(i)}j.alloc=function(i,t,e){return Dg(i,t,e)};function oh(i){return Bf(i),Ci(i<0?0:ah(i)|0)}j.allocUnsafe=function(i){return oh(i)};j.allocUnsafeSlow=function(i){return oh(i)};function Ng(i,t){if((typeof t!="string"||t==="")&&(t="utf8"),!j.isEncoding(t))throw new TypeError("Unknown encoding: "+t);let e=zf(i,t)|0,n=Ci(e),r=n.write(i,t);return r!==e&&(n=n.slice(0,r)),n}function ih(i){let t=i.length<0?0:ah(i.length)|0,e=Ci(t);for(let n=0;n<t;n+=1)e[n]=i[n]&255;return e}function Ug(i){if(hi(i,Uint8Array)){let t=new Uint8Array(i);return rh(t.buffer,t.byteOffset,t.byteLength)}return ih(i)}function rh(i,t,e){if(t<0||i.byteLength<t)throw new RangeError('"offset" is outside of buffer bounds');if(i.byteLength<t+(e||0))throw new RangeError('"length" is outside of buffer bounds');let n;return t===void 0&&e===void 0?n=new Uint8Array(i):e===void 0?n=new Uint8Array(i,t):n=new Uint8Array(i,t,e),Object.setPrototypeOf(n,j.prototype),n}function Fg(i){if(j.isBuffer(i)){let t=ah(i.length)|0,e=Ci(t);return e.length===0||i.copy(e,0,0,t),e}if(i.length!==void 0)return typeof i.length!="number"||ch(i.length)?Ci(0):ih(i);if(i.type==="Buffer"&&Array.isArray(i.data))return ih(i.data)}function ah(i){if(i>=Da)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Da.toString(16)+" bytes");return i|0}function Og(i){return+i!=i&&(i=0),j.alloc(+i)}j.isBuffer=function(t){return t!=null&&t._isBuffer===!0&&t!==j.prototype};j.compare=function(t,e){if(hi(t,Uint8Array)&&(t=j.from(t,t.offset,t.byteLength)),hi(e,Uint8Array)&&(e=j.from(e,e.offset,e.byteLength)),!j.isBuffer(t)||!j.isBuffer(e))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(t===e)return 0;let n=t.length,r=e.length;for(let s=0,o=Math.min(n,r);s<o;++s)if(t[s]!==e[s]){n=t[s],r=e[s];break}return n<r?-1:r<n?1:0};j.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};j.concat=function(t,e){if(!Array.isArray(t))throw new TypeError('"list" argument must be an Array of Buffers');if(t.length===0)return j.alloc(0);let n;if(e===void 0)for(e=0,n=0;n<t.length;++n)e+=t[n].length;let r=j.allocUnsafe(e),s=0;for(n=0;n<t.length;++n){let o=t[n];if(hi(o,Uint8Array))s+o.length>r.length?(j.isBuffer(o)||(o=j.from(o)),o.copy(r,s)):Uint8Array.prototype.set.call(r,o,s);else if(j.isBuffer(o))o.copy(r,s);else throw new TypeError('"list" argument must be an Array of Buffers');s+=o.length}return r};function zf(i,t){if(j.isBuffer(i))return i.length;if(ArrayBuffer.isView(i)||hi(i,ArrayBuffer))return i.byteLength;if(typeof i!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof i);let e=i.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&e===0)return 0;let r=!1;for(;;)switch(t){case"ascii":case"latin1":case"binary":return e;case"utf8":case"utf-8":return sh(i).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return e*2;case"hex":return e>>>1;case"base64":return Yf(i).length;default:if(r)return n?-1:sh(i).length;t=(""+t).toLowerCase(),r=!0}}j.byteLength=zf;function Bg(i,t,e){let n=!1;if((t===void 0||t<0)&&(t=0),t>this.length||((e===void 0||e>this.length)&&(e=this.length),e<=0)||(e>>>=0,t>>>=0,e<=t))return"";for(i||(i="utf8");;)switch(i){case"hex":return Yg(this,t,e);case"utf8":case"utf-8":return Vf(this,t,e);case"ascii":return qg(this,t,e);case"latin1":case"binary":return $g(this,t,e);case"base64":return Wg(this,t,e);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Zg(this,t,e);default:if(n)throw new TypeError("Unknown encoding: "+i);i=(i+"").toLowerCase(),n=!0}}j.prototype._isBuffer=!0;function Ar(i,t,e){let n=i[t];i[t]=i[e],i[e]=n}j.prototype.swap16=function(){let t=this.length;if(t%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let e=0;e<t;e+=2)Ar(this,e,e+1);return this};j.prototype.swap32=function(){let t=this.length;if(t%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let e=0;e<t;e+=4)Ar(this,e,e+3),Ar(this,e+1,e+2);return this};j.prototype.swap64=function(){let t=this.length;if(t%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let e=0;e<t;e+=8)Ar(this,e,e+7),Ar(this,e+1,e+6),Ar(this,e+2,e+5),Ar(this,e+3,e+4);return this};j.prototype.toString=function(){let t=this.length;return t===0?"":arguments.length===0?Vf(this,0,t):Bg.apply(this,arguments)};j.prototype.toLocaleString=j.prototype.toString;j.prototype.equals=function(t){if(!j.isBuffer(t))throw new TypeError("Argument must be a Buffer");return this===t?!0:j.compare(this,t)===0};j.prototype.inspect=function(){let t="",e=ns.INSPECT_MAX_BYTES;return t=this.toString("hex",0,e).replace(/(.{2})/g,"$1 ").trim(),this.length>e&&(t+=" ... "),"<Buffer "+t+">"};Df&&(j.prototype[Df]=j.prototype.inspect);j.prototype.compare=function(t,e,n,r,s){if(hi(t,Uint8Array)&&(t=j.from(t,t.offset,t.byteLength)),!j.isBuffer(t))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof t);if(e===void 0&&(e=0),n===void 0&&(n=t?t.length:0),r===void 0&&(r=0),s===void 0&&(s=this.length),e<0||n>t.length||r<0||s>this.length)throw new RangeError("out of range index");if(r>=s&&e>=n)return 0;if(r>=s)return-1;if(e>=n)return 1;if(e>>>=0,n>>>=0,r>>>=0,s>>>=0,this===t)return 0;let o=s-r,a=n-e,l=Math.min(o,a),c=this.slice(r,s),h=t.slice(e,n);for(let u=0;u<l;++u)if(c[u]!==h[u]){o=c[u],a=h[u];break}return o<a?-1:a<o?1:0};function kf(i,t,e,n,r){if(i.length===0)return-1;if(typeof e=="string"?(n=e,e=0):e>2147483647?e=2147483647:e<-2147483648&&(e=-2147483648),e=+e,ch(e)&&(e=r?0:i.length-1),e<0&&(e=i.length+e),e>=i.length){if(r)return-1;e=i.length-1}else if(e<0)if(r)e=0;else return-1;if(typeof t=="string"&&(t=j.from(t,n)),j.isBuffer(t))return t.length===0?-1:Nf(i,t,e,n,r);if(typeof t=="number")return t=t&255,typeof Uint8Array.prototype.indexOf=="function"?r?Uint8Array.prototype.indexOf.call(i,t,e):Uint8Array.prototype.lastIndexOf.call(i,t,e):Nf(i,[t],e,n,r);throw new TypeError("val must be string, number or Buffer")}function Nf(i,t,e,n,r){let s=1,o=i.length,a=t.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(i.length<2||t.length<2)return-1;s=2,o/=2,a/=2,e/=2}function l(h,u){return s===1?h[u]:h.readUInt16BE(u*s)}let c;if(r){let h=-1;for(c=e;c<o;c++)if(l(i,c)===l(t,h===-1?0:c-h)){if(h===-1&&(h=c),c-h+1===a)return h*s}else h!==-1&&(c-=c-h),h=-1}else for(e+a>o&&(e=o-a),c=e;c>=0;c--){let h=!0;for(let u=0;u<a;u++)if(l(i,c+u)!==l(t,u)){h=!1;break}if(h)return c}return-1}j.prototype.includes=function(t,e,n){return this.indexOf(t,e,n)!==-1};j.prototype.indexOf=function(t,e,n){return kf(this,t,e,n,!0)};j.prototype.lastIndexOf=function(t,e,n){return kf(this,t,e,n,!1)};function zg(i,t,e,n){e=Number(e)||0;let r=i.length-e;n?(n=Number(n),n>r&&(n=r)):n=r;let s=t.length;n>s/2&&(n=s/2);let o;for(o=0;o<n;++o){let a=parseInt(t.substr(o*2,2),16);if(ch(a))return o;i[e+o]=a}return o}function kg(i,t,e,n){return Na(sh(t,i.length-e),i,e,n)}function Vg(i,t,e,n){return Na(Qg(t),i,e,n)}function Hg(i,t,e,n){return Na(Yf(t),i,e,n)}function Gg(i,t,e,n){return Na(tx(t,i.length-e),i,e,n)}j.prototype.write=function(t,e,n,r){if(e===void 0)r="utf8",n=this.length,e=0;else if(n===void 0&&typeof e=="string")r=e,n=this.length,e=0;else if(isFinite(e))e=e>>>0,isFinite(n)?(n=n>>>0,r===void 0&&(r="utf8")):(r=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let s=this.length-e;if((n===void 0||n>s)&&(n=s),t.length>0&&(n<0||e<0)||e>this.length)throw new RangeError("Attempt to write outside buffer bounds");r||(r="utf8");let o=!1;for(;;)switch(r){case"hex":return zg(this,t,e,n);case"utf8":case"utf-8":return kg(this,t,e,n);case"ascii":case"latin1":case"binary":return Vg(this,t,e,n);case"base64":return Hg(this,t,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Gg(this,t,e,n);default:if(o)throw new TypeError("Unknown encoding: "+r);r=(""+r).toLowerCase(),o=!0}};j.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Wg(i,t,e){return t===0&&e===i.length?nh.fromByteArray(i):nh.fromByteArray(i.slice(t,e))}function Vf(i,t,e){e=Math.min(i.length,e);let n=[],r=t;for(;r<e;){let s=i[r],o=null,a=s>239?4:s>223?3:s>191?2:1;if(r+a<=e){let l,c,h,u;switch(a){case 1:s<128&&(o=s);break;case 2:l=i[r+1],(l&192)===128&&(u=(s&31)<<6|l&63,u>127&&(o=u));break;case 3:l=i[r+1],c=i[r+2],(l&192)===128&&(c&192)===128&&(u=(s&15)<<12|(l&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(o=u));break;case 4:l=i[r+1],c=i[r+2],h=i[r+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(u=(s&15)<<18|(l&63)<<12|(c&63)<<6|h&63,u>65535&&u<1114112&&(o=u))}}o===null?(o=65533,a=1):o>65535&&(o-=65536,n.push(o>>>10&1023|55296),o=56320|o&1023),n.push(o),r+=a}return Xg(n)}var Uf=4096;function Xg(i){let t=i.length;if(t<=Uf)return String.fromCharCode.apply(String,i);let e="",n=0;for(;n<t;)e+=String.fromCharCode.apply(String,i.slice(n,n+=Uf));return e}function qg(i,t,e){let n="";e=Math.min(i.length,e);for(let r=t;r<e;++r)n+=String.fromCharCode(i[r]&127);return n}function $g(i,t,e){let n="";e=Math.min(i.length,e);for(let r=t;r<e;++r)n+=String.fromCharCode(i[r]);return n}function Yg(i,t,e){let n=i.length;(!t||t<0)&&(t=0),(!e||e<0||e>n)&&(e=n);let r="";for(let s=t;s<e;++s)r+=ex[i[s]];return r}function Zg(i,t,e){let n=i.slice(t,e),r="";for(let s=0;s<n.length-1;s+=2)r+=String.fromCharCode(n[s]+n[s+1]*256);return r}j.prototype.slice=function(t,e){let n=this.length;t=~~t,e=e===void 0?n:~~e,t<0?(t+=n,t<0&&(t=0)):t>n&&(t=n),e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),e<t&&(e=t);let r=this.subarray(t,e);return Object.setPrototypeOf(r,j.prototype),r};function Ke(i,t,e){if(i%1!==0||i<0)throw new RangeError("offset is not uint");if(i+t>e)throw new RangeError("Trying to access beyond buffer length")}j.prototype.readUintLE=j.prototype.readUIntLE=function(t,e,n){t=t>>>0,e=e>>>0,n||Ke(t,e,this.length);let r=this[t],s=1,o=0;for(;++o<e&&(s*=256);)r+=this[t+o]*s;return r};j.prototype.readUintBE=j.prototype.readUIntBE=function(t,e,n){t=t>>>0,e=e>>>0,n||Ke(t,e,this.length);let r=this[t+--e],s=1;for(;e>0&&(s*=256);)r+=this[t+--e]*s;return r};j.prototype.readUint8=j.prototype.readUInt8=function(t,e){return t=t>>>0,e||Ke(t,1,this.length),this[t]};j.prototype.readUint16LE=j.prototype.readUInt16LE=function(t,e){return t=t>>>0,e||Ke(t,2,this.length),this[t]|this[t+1]<<8};j.prototype.readUint16BE=j.prototype.readUInt16BE=function(t,e){return t=t>>>0,e||Ke(t,2,this.length),this[t]<<8|this[t+1]};j.prototype.readUint32LE=j.prototype.readUInt32LE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),(this[t]|this[t+1]<<8|this[t+2]<<16)+this[t+3]*16777216};j.prototype.readUint32BE=j.prototype.readUInt32BE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),this[t]*16777216+(this[t+1]<<16|this[t+2]<<8|this[t+3])};j.prototype.readBigUInt64LE=er(function(t){t=t>>>0,es(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&Qs(t,this.length-8);let r=e+this[++t]*2**8+this[++t]*2**16+this[++t]*2**24,s=this[++t]+this[++t]*2**8+this[++t]*2**16+n*2**24;return BigInt(r)+(BigInt(s)<<BigInt(32))});j.prototype.readBigUInt64BE=er(function(t){t=t>>>0,es(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&Qs(t,this.length-8);let r=e*2**24+this[++t]*2**16+this[++t]*2**8+this[++t],s=this[++t]*2**24+this[++t]*2**16+this[++t]*2**8+n;return(BigInt(r)<<BigInt(32))+BigInt(s)});j.prototype.readIntLE=function(t,e,n){t=t>>>0,e=e>>>0,n||Ke(t,e,this.length);let r=this[t],s=1,o=0;for(;++o<e&&(s*=256);)r+=this[t+o]*s;return s*=128,r>=s&&(r-=Math.pow(2,8*e)),r};j.prototype.readIntBE=function(t,e,n){t=t>>>0,e=e>>>0,n||Ke(t,e,this.length);let r=e,s=1,o=this[t+--r];for(;r>0&&(s*=256);)o+=this[t+--r]*s;return s*=128,o>=s&&(o-=Math.pow(2,8*e)),o};j.prototype.readInt8=function(t,e){return t=t>>>0,e||Ke(t,1,this.length),this[t]&128?(255-this[t]+1)*-1:this[t]};j.prototype.readInt16LE=function(t,e){t=t>>>0,e||Ke(t,2,this.length);let n=this[t]|this[t+1]<<8;return n&32768?n|4294901760:n};j.prototype.readInt16BE=function(t,e){t=t>>>0,e||Ke(t,2,this.length);let n=this[t+1]|this[t]<<8;return n&32768?n|4294901760:n};j.prototype.readInt32LE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),this[t]|this[t+1]<<8|this[t+2]<<16|this[t+3]<<24};j.prototype.readInt32BE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),this[t]<<24|this[t+1]<<16|this[t+2]<<8|this[t+3]};j.prototype.readBigInt64LE=er(function(t){t=t>>>0,es(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&Qs(t,this.length-8);let r=this[t+4]+this[t+5]*2**8+this[t+6]*2**16+(n<<24);return(BigInt(r)<<BigInt(32))+BigInt(e+this[++t]*2**8+this[++t]*2**16+this[++t]*2**24)});j.prototype.readBigInt64BE=er(function(t){t=t>>>0,es(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&Qs(t,this.length-8);let r=(e<<24)+this[++t]*2**16+this[++t]*2**8+this[++t];return(BigInt(r)<<BigInt(32))+BigInt(this[++t]*2**24+this[++t]*2**16+this[++t]*2**8+n)});j.prototype.readFloatLE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),ts.read(this,t,!0,23,4)};j.prototype.readFloatBE=function(t,e){return t=t>>>0,e||Ke(t,4,this.length),ts.read(this,t,!1,23,4)};j.prototype.readDoubleLE=function(t,e){return t=t>>>0,e||Ke(t,8,this.length),ts.read(this,t,!0,52,8)};j.prototype.readDoubleBE=function(t,e){return t=t>>>0,e||Ke(t,8,this.length),ts.read(this,t,!1,52,8)};function Mn(i,t,e,n,r,s){if(!j.isBuffer(i))throw new TypeError('"buffer" argument must be a Buffer instance');if(t>r||t<s)throw new RangeError('"value" argument is out of bounds');if(e+n>i.length)throw new RangeError("Index out of range")}j.prototype.writeUintLE=j.prototype.writeUIntLE=function(t,e,n,r){if(t=+t,e=e>>>0,n=n>>>0,!r){let a=Math.pow(2,8*n)-1;Mn(this,t,e,n,a,0)}let s=1,o=0;for(this[e]=t&255;++o<n&&(s*=256);)this[e+o]=t/s&255;return e+n};j.prototype.writeUintBE=j.prototype.writeUIntBE=function(t,e,n,r){if(t=+t,e=e>>>0,n=n>>>0,!r){let a=Math.pow(2,8*n)-1;Mn(this,t,e,n,a,0)}let s=n-1,o=1;for(this[e+s]=t&255;--s>=0&&(o*=256);)this[e+s]=t/o&255;return e+n};j.prototype.writeUint8=j.prototype.writeUInt8=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,1,255,0),this[e]=t&255,e+1};j.prototype.writeUint16LE=j.prototype.writeUInt16LE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,2,65535,0),this[e]=t&255,this[e+1]=t>>>8,e+2};j.prototype.writeUint16BE=j.prototype.writeUInt16BE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,2,65535,0),this[e]=t>>>8,this[e+1]=t&255,e+2};j.prototype.writeUint32LE=j.prototype.writeUInt32LE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,4,4294967295,0),this[e+3]=t>>>24,this[e+2]=t>>>16,this[e+1]=t>>>8,this[e]=t&255,e+4};j.prototype.writeUint32BE=j.prototype.writeUInt32BE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,4,4294967295,0),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=t&255,e+4};function Hf(i,t,e,n,r){$f(t,n,r,i,e,7);let s=Number(t&BigInt(4294967295));i[e++]=s,s=s>>8,i[e++]=s,s=s>>8,i[e++]=s,s=s>>8,i[e++]=s;let o=Number(t>>BigInt(32)&BigInt(4294967295));return i[e++]=o,o=o>>8,i[e++]=o,o=o>>8,i[e++]=o,o=o>>8,i[e++]=o,e}function Gf(i,t,e,n,r){$f(t,n,r,i,e,7);let s=Number(t&BigInt(4294967295));i[e+7]=s,s=s>>8,i[e+6]=s,s=s>>8,i[e+5]=s,s=s>>8,i[e+4]=s;let o=Number(t>>BigInt(32)&BigInt(4294967295));return i[e+3]=o,o=o>>8,i[e+2]=o,o=o>>8,i[e+1]=o,o=o>>8,i[e]=o,e+8}j.prototype.writeBigUInt64LE=er(function(t,e=0){return Hf(this,t,e,BigInt(0),BigInt("0xffffffffffffffff"))});j.prototype.writeBigUInt64BE=er(function(t,e=0){return Gf(this,t,e,BigInt(0),BigInt("0xffffffffffffffff"))});j.prototype.writeIntLE=function(t,e,n,r){if(t=+t,e=e>>>0,!r){let l=Math.pow(2,8*n-1);Mn(this,t,e,n,l-1,-l)}let s=0,o=1,a=0;for(this[e]=t&255;++s<n&&(o*=256);)t<0&&a===0&&this[e+s-1]!==0&&(a=1),this[e+s]=(t/o>>0)-a&255;return e+n};j.prototype.writeIntBE=function(t,e,n,r){if(t=+t,e=e>>>0,!r){let l=Math.pow(2,8*n-1);Mn(this,t,e,n,l-1,-l)}let s=n-1,o=1,a=0;for(this[e+s]=t&255;--s>=0&&(o*=256);)t<0&&a===0&&this[e+s+1]!==0&&(a=1),this[e+s]=(t/o>>0)-a&255;return e+n};j.prototype.writeInt8=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,1,127,-128),t<0&&(t=255+t+1),this[e]=t&255,e+1};j.prototype.writeInt16LE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,2,32767,-32768),this[e]=t&255,this[e+1]=t>>>8,e+2};j.prototype.writeInt16BE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,2,32767,-32768),this[e]=t>>>8,this[e+1]=t&255,e+2};j.prototype.writeInt32LE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,4,2147483647,-2147483648),this[e]=t&255,this[e+1]=t>>>8,this[e+2]=t>>>16,this[e+3]=t>>>24,e+4};j.prototype.writeInt32BE=function(t,e,n){return t=+t,e=e>>>0,n||Mn(this,t,e,4,2147483647,-2147483648),t<0&&(t=4294967295+t+1),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=t&255,e+4};j.prototype.writeBigInt64LE=er(function(t,e=0){return Hf(this,t,e,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});j.prototype.writeBigInt64BE=er(function(t,e=0){return Gf(this,t,e,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function Wf(i,t,e,n,r,s){if(e+n>i.length)throw new RangeError("Index out of range");if(e<0)throw new RangeError("Index out of range")}function Xf(i,t,e,n,r){return t=+t,e=e>>>0,r||Wf(i,t,e,4,34028234663852886e22,-34028234663852886e22),ts.write(i,t,e,n,23,4),e+4}j.prototype.writeFloatLE=function(t,e,n){return Xf(this,t,e,!0,n)};j.prototype.writeFloatBE=function(t,e,n){return Xf(this,t,e,!1,n)};function qf(i,t,e,n,r){return t=+t,e=e>>>0,r||Wf(i,t,e,8,17976931348623157e292,-17976931348623157e292),ts.write(i,t,e,n,52,8),e+8}j.prototype.writeDoubleLE=function(t,e,n){return qf(this,t,e,!0,n)};j.prototype.writeDoubleBE=function(t,e,n){return qf(this,t,e,!1,n)};j.prototype.copy=function(t,e,n,r){if(!j.isBuffer(t))throw new TypeError("argument should be a Buffer");if(n||(n=0),!r&&r!==0&&(r=this.length),e>=t.length&&(e=t.length),e||(e=0),r>0&&r<n&&(r=n),r===n||t.length===0||this.length===0)return 0;if(e<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("sourceEnd out of bounds");r>this.length&&(r=this.length),t.length-e<r-n&&(r=t.length-e+n);let s=r-n;return this===t&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(e,n,r):Uint8Array.prototype.set.call(t,this.subarray(n,r),e),s};j.prototype.fill=function(t,e,n,r){if(typeof t=="string"){if(typeof e=="string"?(r=e,e=0,n=this.length):typeof n=="string"&&(r=n,n=this.length),r!==void 0&&typeof r!="string")throw new TypeError("encoding must be a string");if(typeof r=="string"&&!j.isEncoding(r))throw new TypeError("Unknown encoding: "+r);if(t.length===1){let o=t.charCodeAt(0);(r==="utf8"&&o<128||r==="latin1")&&(t=o)}}else typeof t=="number"?t=t&255:typeof t=="boolean"&&(t=Number(t));if(e<0||this.length<e||this.length<n)throw new RangeError("Out of range index");if(n<=e)return this;e=e>>>0,n=n===void 0?this.length:n>>>0,t||(t=0);let s;if(typeof t=="number")for(s=e;s<n;++s)this[s]=t;else{let o=j.isBuffer(t)?t:j.from(t,r),a=o.length;if(a===0)throw new TypeError('The value "'+t+'" is invalid for argument "value"');for(s=0;s<n-e;++s)this[s+e]=o[s%a]}return this};var Qr={};function lh(i,t,e){Qr[i]=class extends e{constructor(){super(),Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${i}]`,this.stack,delete this.name}get code(){return i}set code(r){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:r,writable:!0})}toString(){return`${this.name} [${i}]: ${this.message}`}}}lh("ERR_BUFFER_OUT_OF_BOUNDS",function(i){return i?`${i} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);lh("ERR_INVALID_ARG_TYPE",function(i,t){return`The "${i}" argument must be of type number. Received type ${typeof t}`},TypeError);lh("ERR_OUT_OF_RANGE",function(i,t,e){let n=`The value of "${i}" is out of range.`,r=e;return Number.isInteger(e)&&Math.abs(e)>2**32?r=Ff(String(e)):typeof e=="bigint"&&(r=String(e),(e>BigInt(2)**BigInt(32)||e<-(BigInt(2)**BigInt(32)))&&(r=Ff(r)),r+="n"),n+=` It must be ${t}. Received ${r}`,n},RangeError);function Ff(i){let t="",e=i.length,n=i[0]==="-"?1:0;for(;e>=n+4;e-=3)t=`_${i.slice(e-3,e)}${t}`;return`${i.slice(0,e)}${t}`}function Jg(i,t,e){es(t,"offset"),(i[t]===void 0||i[t+e]===void 0)&&Qs(t,i.length-(e+1))}function $f(i,t,e,n,r,s){if(i>e||i<t){let o=typeof t=="bigint"?"n":"",a;throw s>3?t===0||t===BigInt(0)?a=`>= 0${o} and < 2${o} ** ${(s+1)*8}${o}`:a=`>= -(2${o} ** ${(s+1)*8-1}${o}) and < 2 ** ${(s+1)*8-1}${o}`:a=`>= ${t}${o} and <= ${e}${o}`,new Qr.ERR_OUT_OF_RANGE("value",a,i)}Jg(n,r,s)}function es(i,t){if(typeof i!="number")throw new Qr.ERR_INVALID_ARG_TYPE(t,"number",i)}function Qs(i,t,e){throw Math.floor(i)!==i?(es(i,e),new Qr.ERR_OUT_OF_RANGE(e||"offset","an integer",i)):t<0?new Qr.ERR_BUFFER_OUT_OF_BOUNDS:new Qr.ERR_OUT_OF_RANGE(e||"offset",`>= ${e?1:0} and <= ${t}`,i)}var jg=/[^+/0-9A-Za-z-_]/g;function Kg(i){if(i=i.split("=")[0],i=i.trim().replace(jg,""),i.length<2)return"";for(;i.length%4!==0;)i=i+"=";return i}function sh(i,t){t=t||1/0;let e,n=i.length,r=null,s=[];for(let o=0;o<n;++o){if(e=i.charCodeAt(o),e>55295&&e<57344){if(!r){if(e>56319){(t-=3)>-1&&s.push(239,191,189);continue}else if(o+1===n){(t-=3)>-1&&s.push(239,191,189);continue}r=e;continue}if(e<56320){(t-=3)>-1&&s.push(239,191,189),r=e;continue}e=(r-55296<<10|e-56320)+65536}else r&&(t-=3)>-1&&s.push(239,191,189);if(r=null,e<128){if((t-=1)<0)break;s.push(e)}else if(e<2048){if((t-=2)<0)break;s.push(e>>6|192,e&63|128)}else if(e<65536){if((t-=3)<0)break;s.push(e>>12|224,e>>6&63|128,e&63|128)}else if(e<1114112){if((t-=4)<0)break;s.push(e>>18|240,e>>12&63|128,e>>6&63|128,e&63|128)}else throw new Error("Invalid code point")}return s}function Qg(i){let t=[];for(let e=0;e<i.length;++e)t.push(i.charCodeAt(e)&255);return t}function tx(i,t){let e,n,r,s=[];for(let o=0;o<i.length&&!((t-=2)<0);++o)e=i.charCodeAt(o),n=e>>8,r=e%256,s.push(r),s.push(n);return s}function Yf(i){return nh.toByteArray(Kg(i))}function Na(i,t,e,n){let r;for(r=0;r<n&&!(r+e>=t.length||r>=i.length);++r)t[r+e]=i[r];return r}function hi(i,t){return i instanceof t||i!=null&&i.constructor!=null&&i.constructor.name!=null&&i.constructor.name===t.name}function ch(i){return i!==i}var ex=(function(){let i="0123456789abcdef",t=new Array(256);for(let e=0;e<16;++e){let n=e*16;for(let r=0;r<16;++r)t[n+r]=i[e]+i[r]}return t})();function er(i){return typeof BigInt>"u"?nx:i}function nx(){throw new Error("BigInt not supported")}});var ut,W=Mg(()=>{ut=wg(Zf(),1)});W();var Fu={};Cf(Fu,{BLOCK_NAMES:()=>Xp,Camera:()=>gr,Dynamic:()=>ce,Layer:()=>Ic,Rig:()=>aa,SAMPLE_RATE:()=>ra,SOUND_NAMES:()=>yr,Scene:()=>sa,SceneObject:()=>De,Solid:()=>Yi,Sphere:()=>Pc,TextureImage:()=>ei,View:()=>oa,add:()=>Bt,animateParam:()=>Ru,arrow:()=>tS,atDepth:()=>H1,averageShot:()=>um,axes:()=>aS,between:()=>rm,box:()=>tm,cameraPath:()=>cm,cameraTrack:()=>dm,clamp01:()=>he,cone:()=>dS,create:()=>Au,cross:()=>tn,cube:()=>lS,curve:()=>iS,cylinder:()=>fS,defocus:()=>K1,dimension:()=>sS,dolly:()=>om,dot:()=>qi,fadeIn:()=>W1,fadeOut:()=>Cu,fitShot:()=>hm,focus:()=>Q1,label:()=>nS,latLon:()=>oS,len:()=>mr,lens:()=>Z1,lerp:()=>$i,mid:()=>Eu,moveBy:()=>X1,mul:()=>jt,norm:()=>Fe,orbit:()=>$1,point:()=>eS,polygon:()=>rS,prism:()=>uS,roll:()=>J1,rotate:()=>q1,rotateZ:()=>Tu,schedule:()=>im,segment:()=>QM,setCamera:()=>ia,setShot:()=>am,shakeCamera:()=>Uu,shotAt:()=>Nu,show:()=>lm,smooth:()=>ae,sphere:()=>pS,squarePyramid:()=>cS,sub:()=>Ye,synthesize:()=>Ws,tetrahedron:()=>hS,themed:()=>En,timeWarp:()=>fm,timeline:()=>Du,tween:()=>sm,typeIn:()=>j1,v:()=>V1,view:()=>nm,withSound:()=>G1,zoom:()=>Y1});W();W();W();W();var Ed=0,kh=1,Td=2;var Fr=1,Ad=2,Fs=3,gi=0,sn=1,vn=2,jn=0,ki=1,Vi=2,Vh=3,Hh=4,Cd=5;var Or=100,Rd=101,Pd=102,Id=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,Gh=204,Wh=205,Od=206,Bd=207,zd=208,kd=209,Vd=210,Hd=211,Gd=212,Wd=213,Xd=214,hl=0,ul=1,fl=2,ws=3,dl=4,pl=5,Lr=6,ml=7,Xh=0,qd=1,$d=2,xi=0,Oo=1,Bo=2,zo=3,ko=4,Vo=5,Ho=6,Go=7;var qh=300,Br=301,Os=302,Bs=303,Ol=304,Ui=1e3,di=1001,gl=1002,Ae=1003,Yd=1004;var Wo=1005;var xn=1006,Bl=1007;var Hi=1008;var Sn=1009,$h=1010,Yh=1011,zs=1012,zl=1013,Kn=1014,Qn=1015,ze=1016,kl=1017,Vl=1018,zr=1020,Zh=35902,Jh=35899,jh=1021,Kh=1022,ti=1023,Fi=1026,Gi=1027,Qh=1028,Hl=1029,dr=1030,Gl=1031;var Wl=1033,Xo=33776,qo=33777,$o=33778,Yo=33779,Xl=35840,ql=35841,$l=35842,Yl=35843,Zl=36196,Jl=37492,jl=37496,Kl=37488,Ql=37489,Zo=37490,tc=37491,ec=37808,nc=37809,ic=37810,rc=37811,sc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,yc=36284,Jo=36285,_c=36286;var co=2300,xl=2301,ll=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402;var Zd=3200,tu=3201;var bc=0,Jd=1,Wi="",Ue="srgb",ho="srgb-linear",uo="linear",ue="srgb";var cl=7680;var jd=519,Kd=512,Qd=513,tp=514,eu=515,ep=516,np=517,nu=518,iu=519,ru=35044;var su="300 es",kn=2e3,Es=2001;function ix(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=fo("canvas");return i.style.display="block",i}var Jf={},Ts=null;function po(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=rp(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=rp(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ao(...i){let t=i.join(" ");t in Jf||(Jf[t]=!0,Wt(...i))}function sp(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var op={[hl]:hl,[fl]:Lr,[dl]:dl,[ws]:pl,[ul]:ul,[Lr]:fl,[ml]:ml,[pl]:ws},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Ms=Math.PI/180,As=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function ou(i,t){return(i%t+t)%t}function sx(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function ox(i,t,e){return i!==t?(e-i)/(t-i):0}function lo(i,t,e){return(1-e)*i+e*t}function ax(i,t,e,n){return lo(i,t,1-Math.exp(-e*n))}function lx(i,t=1){return t-Math.abs(ou(i,t*2)-t)}function cx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ux(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fx(i,t){return i+Math.random()*(t-i)}function dx(i){return i*(.5-Math.random())}function px(i){i!==void 0&&(jf=i);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mx(i){return i*Ms}function gx(i){return i*As}function xx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yx(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),p=s((n-t)/2),d=o((n-t)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,t){if(t.constructor===Float32Array)return i;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cu(i,t){if(t.constructor===Float32Array)return i;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xi={DEG2RAD:Ms,RAD2DEG:As,generateUUID:pr,clamp:Kt,euclideanModulo:ou,mapLinear:sx,inverseLerp:ox,lerp:lo,damp:ax,pingpong:lx,smoothstep:cx,smootherstep:hx,randInt:ux,randFloat:fx,randFloatSpread:dx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:xx,ceilPowerOfTwo:vx,floorPowerOfTwo:au,setQuaternionFromProperEuler:yx,normalize:cu,denormalize:lu},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],p=s[o+1],d=s[o+2],x=s[o+3];if(u!==x||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*x;g<0&&(f=-f,p=-p,d=-d,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,a=Math.sin(a*v)/b,l=l*m+f*a,c=c*m+p*a,h=h*m+d*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+d*a,u=u*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],p=s[o+2],d=s[o+3];return t[e]=a*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-a*p,t[e+2]=c*d+h*p+a*f-l*u,t[e+3]=h*d-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new P,Kf=new Hn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=r[0],g=r[3],m=r[6],v=r[1],b=r[4],_=r[7],w=r[2],T=r[5],y=r[8];return s[0]=o*x+a*v+l*w,s[3]=o*g+a*b+l*T,s[6]=o*m+a*_+l*y,s[1]=c*x+h*v+u*w,s[4]=c*g+h*b+u*T,s[7]=c*m+h*_+u*y,s[2]=f*x+p*v+d*w,s[5]=f*g+p*b+d*T,s[8]=f*m+p*_+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,d=e*u+n*f+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(r*c-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new Yt,Qf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wi?uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ho]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var ie=_x();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=fo("canvas")),is.width=t.width,is.height=t.height;let r=is.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bx=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fh(r[o].image)):s.push(fh(r[o]))}else s=fh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Mx=0,dh=new P,rn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,r=di,s=xn,o=Hi,a=ti,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=pr(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=qh;rn.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,w=(m+1)/2,T=(h+f)/4,y=(u+x)/4,M=(d+g)/4;return b>_&&b>w?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=y/n):_>w?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=M/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=y/s,r=M/s),this.set(n,r,s,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new rn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mo=class extends rn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends rn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,l,c,h,u,f,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,p,d,x,g)}set(t,e,n,r,s,o,a,l,c,h,u,f,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/rs.setFromMatrixColumn(t,0).length(),s=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sx,t,wx)}lookAt(t,e,n){let r=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),nr.crossVectors(n,An),nr.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),nr.crossVectors(n,An)),nr.normalize(),Ua.crossVectors(An,nr),r[0]=nr.x,r[4]=Ua.x,r[8]=An.x,r[1]=nr.y,r[5]=Ua.y,r[9]=An.y,r[2]=nr.z,r[6]=Ua.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],g=n[10],m=n[14],v=n[3],b=n[7],_=n[11],w=n[15],T=r[0],y=r[4],M=r[8],D=r[12],A=r[1],L=r[5],U=r[9],H=r[13],R=r[2],G=r[6],X=r[10],B=r[14],et=r[3],O=r[7],Y=r[11],K=r[15];return s[0]=o*T+a*A+l*R+c*et,s[4]=o*y+a*L+l*G+c*O,s[8]=o*M+a*U+l*X+c*Y,s[12]=o*D+a*H+l*B+c*K,s[1]=h*T+u*A+f*R+p*et,s[5]=h*y+u*L+f*G+p*O,s[9]=h*M+u*U+f*X+p*Y,s[13]=h*D+u*H+f*B+p*K,s[2]=d*T+x*A+g*R+m*et,s[6]=d*y+x*L+g*G+m*O,s[10]=d*M+x*U+g*X+m*Y,s[14]=d*D+x*H+g*B+m*K,s[3]=v*T+b*A+_*R+w*et,s[7]=v*y+b*L+_*G+w*O,s[11]=v*M+b*U+_*X+w*Y,s[15]=v*D+b*H+_*B+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],v=l*p-c*f,b=a*p-c*u,_=a*f-l*u,w=o*p-c*h,T=o*f-l*h,y=o*u-a*h;return e*(x*v-g*b+m*_)-n*(d*v-g*w+m*T)+r*(d*b-x*w+m*y)-s*(d*_-x*T+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],v=e*a-n*o,b=e*l-r*o,_=e*c-s*o,w=n*l-r*a,T=n*c-s*a,y=r*c-s*l,M=h*x-u*d,D=h*g-f*d,A=h*m-p*d,L=u*g-f*x,U=u*m-p*x,H=f*m-p*g,R=v*H-b*U+_*L+w*A-T*D+y*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return t[0]=(a*H-l*U+c*L)*G,t[1]=(r*U-n*H-s*L)*G,t[2]=(x*y-g*T+m*w)*G,t[3]=(f*T-u*y-p*w)*G,t[4]=(l*A-o*H-c*D)*G,t[5]=(e*H-r*A+s*D)*G,t[6]=(g*_-d*y-m*b)*G,t[7]=(h*y-f*_+p*b)*G,t[8]=(o*U-a*A+c*M)*G,t[9]=(n*A-e*U-s*M)*G,t[10]=(d*T-x*_+m*v)*G,t[11]=(u*_-h*T-p*v)*G,t[12]=(a*D-o*L-l*M)*G,t[13]=(e*L-n*D+r*M)*G,t[14]=(x*b-d*w-g*v)*G,t[15]=(h*w-u*b+f*v)*G,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,d=s*u,x=o*h,g=o*u,m=a*u,v=l*c,b=l*h,_=l*u,w=n.x,T=n.y,y=n.z;return r[0]=(1-(x+m))*w,r[1]=(p+_)*w,r[2]=(d-b)*w,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(f+m))*T,r[6]=(g+v)*T,r[7]=0,r[8]=(d+b)*y,r[9]=(g-v)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=rs.set(r[0],r[1],r[2]).length(),a=rs.set(r[4],r[5],r[6]).length(),l=rs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qn.copy(this);let c=1/o,h=1/a,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,r,s,o,a=kn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r),d,x;if(l)d=s/(o-s),x=o*s/(o-s);else if(a===kn)d=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Es)d=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),p=-(n+r)/(n-r),d,x;if(l)d=1/(o-s),x=o/(o-s);else if(a===kn)d=-2/(o-s),x=-(o+s)/(o-s);else if(a===Es)d=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new P,qn=new ye,Sx=new P(0,0,0),wx=new P(1,1,1),nr=new P,Ua=new P,An=new P,ed=new ye,nd=new Hn,Oi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ex=0,id=new P,ss=new Hn,Ri=new ye,Fa=new P,to=new P,Tx=new P,Ax=new Hn,rd=new P(1,0,0),sd=new P(0,1,0),od=new P(0,0,1),ad={type:"added"},Cx={type:"removed"},os={type:"childadded",child:null},ph={type:"childremoved",child:null},dn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Oi,n=new Hn,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(rd,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(od,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rd,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(to,Fa,this.up):Ri.lookAt(Fa,to,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(Ri),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),os.child=t,this.dispatchEvent(os),os.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cx),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,Tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Ax,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new P(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ie.workingColorSpace){if(t=ou(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=mh(o,s,t+1/3),this.g=mh(o,s,t),this.b=mh(o,s,t-1/3)}return ie.colorSpaceToWorking(this,r),this}setStyle(t,e=Ue){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ie.workingToColorSpace(fn.copy(this),t),Math.round(Kt(fn.r*255,0,255))*65536+Math.round(Kt(fn.g*255,0,255))*256+Math.round(Kt(fn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(fn.copy(this),e);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ue){ie.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,r=fn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(Oa);let n=lo(ir.h,Oa.h,e),r=lo(ir.s,Oa.s,e),s=lo(ir.l,Oa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ft;Ft.NAMES=ap;var xo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vo=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new P,Pi=new P,gh=new P,Ii=new P,as=new P,ls=new P,ld=new P,xh=new P,vh=new P,yh=new P,_h=new ge,bh=new ge,Mh=new ge,fi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$n.subVectors(t,e),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$n.subVectors(r,e),Pi.subVectors(n,e),gh.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Pi),l=$n.dot(gh),c=Pi.dot(Pi),h=Pi.dot(gh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return s.set(1-p-d,d,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return _h.setScalar(0),bh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),Mh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(_h,s.x),o.addScaledVector(bh,s.y),o.addScaledVector(Mh,s.z),o}static isFrontFacing(t,e,n,r){return $n.subVectors(n,e),Pi.subVectors(t,e),$n.cross(Pi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),$n.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;as.subVectors(r,n),ls.subVectors(s,n),xh.subVectors(t,n);let l=as.dot(xh),c=ls.dot(xh);if(l<=0&&c<=0)return e.copy(n);vh.subVectors(t,r);let h=as.dot(vh),u=ls.dot(vh);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(as,o);yh.subVectors(t,s);let p=as.dot(yh),d=ls.dot(yh);if(d>=0&&p<=d)return e.copy(s);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ls,a);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return ld.subVectors(s,r),a=(u-h)/(u-h+(p-d)),e.copy(r).addScaledVector(ld,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),za.subVectors(this.max,eo),cs.subVectors(t.a,eo),hs.subVectors(t.b,eo),us.subVectors(t.c,eo),rr.subVectors(hs,cs),sr.subVectors(us,hs),Cr.subVectors(cs,us);let e=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Cr.z,Cr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Cr.z,0,-Cr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Cr.y,Cr.x,0];return!Sh(e,cs,hs,us,za)||(e=[1,0,0,0,1,0,0,0,1],!Sh(e,cs,hs,us,za))?!1:(ka.crossVectors(rr,sr),e=[ka.x,ka.y,ka.z],Sh(e,cs,hs,us,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,Ba=new Rn,cs=new P,hs=new P,us=new P,rr=new P,sr=new P,Cr=new P,eo=new P,za=new P,ka=new P,Rr=new P;function Sh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Rr.fromArray(i,s);let a=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),h=n.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new P,Va=new Pt,Px=0,nn=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Px++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.array)}};var yo=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ix=new Rn,no=new P,wh=new P,mi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ix.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(wh)),this.expandByPoint(no.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lx=0,zn=new ye,Eh=new dn,fs=new P,Cn=new Rn,io=new Rn,Qe=new P,Ce=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ix(t)?_o:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Cn.min,io.min),Cn.expandByPoint(Qe),Qe.addVectors(Cn.max,io.max),Cn.expandByPoint(Qe)):(Cn.expandByPoint(io.min),Cn.expandByPoint(io.max))}Cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Qe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),Qe.add(fs)),r=Math.max(r,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;let h=new P,u=new P,f=new P,p=new Pt,d=new Pt,x=new Pt,g=new P,m=new P;function v(D,A,L){c[D]=c[A]=c[L]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),p.fromBufferAttribute(s,D),d.fromBufferAttribute(s,A),x.fromBufferAttribute(s,L),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let U=1/(d.x*x.y-x.x*d.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(U),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(U),a[D].add(g),a[A].add(g),a[L].add(g),l[D].add(m),l[A].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,A=b.length;D<A;++D){let L=b[D],U=L.start,H=L.count;for(let R=U,G=U+H;R<G;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new P,w=new P,T=new P,y=new P;function M(D){T.fromBufferAttribute(r,D),y.copy(T);let A=a[D];_.copy(A),_.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(y,A);let U=w.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,U)}for(let D=0,A=n.count;D<A;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new nn(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ru,this.updateRanges=[],this.version=0,this.uuid=pr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new P,Pn=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?Mc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.data.array)}},Th=new P,Dx=new P,Nx=new Yt,Zn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Th.subVectors(n,e).cross(Dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Th),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nx.getNormalMatrix(t),r=this.coplanarPoint(Th).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ux=0,Bi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=ki,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Wh,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dr=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ds,ro=new P,ps=new P,ms=new P,gs=new Pt,so=new Pt,lp=new ye,Ha=new P,oo=new P,Ga=new P,hd=new Pt,Ah=new Pt,ud=new Pt,Mo=class extends dn{constructor(t=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Pn(n,3,0,!1)),ds.setAttribute("uv",new Pn(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new Pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Wa(Ha.set(-.5,-.5,0),ms,o,ps,r,s),Wa(oo.set(.5,-.5,0),ms,o,ps,r,s),Wa(Ga.set(.5,.5,0),ms,o,ps,r,s),hd.set(0,0),Ah.set(1,0),ud.set(1,1);let a=t.ray.intersectTriangle(Ha,oo,Ga,!1,ro);if(a===null&&(Wa(oo.set(-.5,.5,0),ms,o,ps,r,s),Ah.set(0,1),a=t.ray.intersectTriangle(Ha,Ga,oo,!1,ro),a===null))return;let l=t.ray.origin.distanceTo(ro);l<t.near||l>t.far||e.push({distance:l,point:ro.clone(),uv:fi.getInterpolation(ro,Ha,oo,Ga,hd,Ah,ud,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wa(i,t,e,n,r,s){gs.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(so.x=s*gs.x-r*gs.y,so.y=r*gs.x+s*gs.y):so.copy(gs),i.copy(t),i.x+=so.x,i.y+=so.y,i.applyMatrix4(lp)}var Di=new P,Ch=new P,Xa=new P,qa=new P,bl=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ch.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Ch);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=s*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ch).addScaledVector(Xa,f),p}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),r=Di.dot(Di)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,b=n.z-o.z,_=Math.abs(l),w=Math.abs(c),T=Math.abs(h),y,M,D,A,L,U,H,R,G,X,B,et;if(_>=w&&_>=T?(D=l,U=u,G=d,et=m,l>=0?(y=c,M=h,A=f,L=p,H=x,R=g,X=v,B=b):(y=h,M=c,A=p,L=f,H=g,R=x,X=b,B=v)):w>=T?(D=c,U=f,G=x,et=v,c>=0?(y=h,M=l,A=p,L=u,H=g,R=d,X=b,B=m):(y=l,M=h,A=u,L=p,H=d,R=g,X=m,B=b)):(D=h,U=p,G=g,et=b,h>=0?(y=l,M=c,A=u,L=f,H=d,R=x,X=m,B=v):(y=c,M=l,A=f,L=u,H=x,R=d,X=v,B=m)),D===0)return null;let O=y/D,Y=M/D,K=1/D,bt=A-O*U,It=L-Y*U,$=H-O*G,it=R-Y*G,yt=X-O*et,Lt=B-Y*et,lt=yt*it-Lt*$,ot=bt*Lt-It*yt,Gt=$*It-it*bt;if(r){if(lt<0||ot<0||Gt<0)return null}else if((lt<0||ot<0||Gt<0)&&(lt>0||ot>0||Gt>0))return null;let xt=lt+ot+Gt;if(xt===0)return null;let kt=K*(lt*U+ot*G+Gt*et);return(xt>0?kt<0:kt>0)?null:this.at(kt/xt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new ye,Pr=new bl,$a=new mi,dd=new P,Ya=new P,Za=new P,Ja=new P,Rh=new P,ja=new P,pd=new P,Ka=new P,Be=class extends dn{constructor(t=new Ce,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Rh.fromBufferAttribute(u,t),o?ja.addScaledVector(Rh,h):ja.addScaledVector(Rh.sub(e),h))}e.add(ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),!($a.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere($a,dd)===null||Pr.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=b;_<w;_+=3){let T=a.getX(_),y=a.getX(_+1),M=a.getX(_+2);r=Qa(this,m,t,n,c,h,u,T,y,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let d=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);r=Qa(this,o,t,n,c,h,u,v,b,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=b;_<w;_+=3){let T=_,y=_+1,M=_+2;r=Qa(this,m,t,n,c,h,u,T,y,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=g,b=g+1,_=g+2;r=Qa(this,o,t,n,c,h,u,v,b,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Fx(i,t,e,n,r,s,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===gi,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function Qa(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Ya),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ja);let h=Fx(i,t,e,n,Ya,Za,Ja,pd);if(h){let u=new P;fi.getBarycoord(pd,Ya,Za,Ja,u),r&&(h.uv=fi.getInterpolatedAttribute(r,a,l,c,u,new Pt)),s&&(h.uv1=fi.getInterpolatedAttribute(s,a,l,c,u,new Pt)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};fi.getNormal(Ya,Za,Ja,f.normal),h.face=f,h.barycoord=u}return h}var Ml=class extends rn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Ae,h=Ae,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=new mi,Ox=new Pt(.5,.5),tl=new P,ar=class{constructor(t=new Zn,e=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],d=s[8],x=s[9],g=s[10],m=s[11],v=s[12],b=s[13],_=s[14],w=s[15];if(r[0].setComponents(c-o,p-h,m-d,w-v).normalize(),r[1].setComponents(c+o,p+h,m+d,w+v).normalize(),r[2].setComponents(c+a,p+u,m+x,w+b).normalize(),r[3].setComponents(c-a,p-u,m-x,w-b).normalize(),n)r[4].setComponents(l,f,g,_).normalize(),r[5].setComponents(c-l,p-f,m-g,w-_).normalize();else if(r[4].setComponents(c-l,p-f,m-g,w-_).normalize(),e===kn)r[5].setComponents(c+l,p+f,m+g,w+_).normalize();else if(e===Es)r[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=Ox.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(tl.x=r.normal.x>0?t.max.x:t.min.x,tl.y=r.normal.y>0?t.max.y:t.min.y,tl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new ye,Sl=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];md.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ar),n[r].setFromProjectionMatrix(md,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ar),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var So=class extends rn{constructor(t=[],e=Br,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends rn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends rn{constructor(t,e,n=Kn,r,s,o,a=Ae,l=Ae,c,h=Fi,u=1){if(h!==Fi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wo=class extends zi{constructor(t,e=Kn,n=Br,r,s,o=Ae,a=Ae,l,c=Fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Eo=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},lr=class i extends Ce{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,s,0),d("z","y","x",1,-1,n,e,-t,o,s,1),d("x","z","y",1,1,t,n,e,r,o,2),d("x","z","y",1,-1,t,n,-e,r,o,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function d(x,g,m,v,b,_,w,T,y,M,D){let A=_/y,L=w/M,U=_/2,H=w/2,R=T/2,G=y+1,X=M+1,B=0,et=0,O=new P;for(let Y=0;Y<X;Y++){let K=Y*L-H;for(let bt=0;bt<G;bt++){let It=bt*A-U;O[x]=It*v,O[g]=K*b,O[m]=R,c.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=T>0?1:-1,h.push(O.x,O.y,O.z),u.push(bt/y),u.push(1-Y/M),B+=1}}for(let Y=0;Y<M;Y++)for(let K=0;K<y;K++){let bt=f+K+G*Y,It=f+K+G*(Y+1),$=f+(K+1)+G*(Y+1),it=f+(K+1)+G*Y;l.push(bt,It,it),l.push(It,$,it),et+=6}a.addGroup(p,et,D),p+=et,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ps=class i extends Ce{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],d=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(p,2));function v(){let _=new P,w=new P,T=0,y=(e-t)/n;for(let M=0;M<=s;M++){let D=[],A=M/s,L=A*(e-t)+t;for(let U=0;U<=r;U++){let H=U/r,R=H*l+a,G=Math.sin(R),X=Math.cos(R);w.x=L*G,w.y=-A*n+g,w.z=L*X,u.push(w.x,w.y,w.z),_.set(G,y,X).normalize(),f.push(_.x,_.y,_.z),p.push(H,1-A),D.push(d++)}x.push(D)}for(let M=0;M<r;M++)for(let D=0;D<s;D++){let A=x[D][M],L=x[D+1][M],U=x[D+1][M+1],H=x[D][M+1];(t>0||D!==0)&&(h.push(A,L,H),T+=3),(e>0||D!==s-1)&&(h.push(L,U,H),T+=3)}c.addGroup(m,T,0),m+=T}function b(_){let w=d,T=new Pt,y=new P,M=0,D=_===!0?t:e,A=_===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,g*A,0),f.push(0,A,0),p.push(.5,.5),d++;let L=d;for(let U=0;U<=r;U++){let R=U/r*l+a,G=Math.cos(R),X=Math.sin(R);y.x=D*X,y.y=g*A,y.z=D*G,u.push(y.x,y.y,y.z),f.push(0,A,0),T.x=G*.5+.5,T.y=X*.5*A+.5,p.push(T.x,T.y),d++}for(let U=0;U<r;U++){let H=w+U,R=L+U;_===!0?h.push(R,R+1,H):h.push(R+1,R,H),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends Ps{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var el=new P,nl=new P,Ph=new P,il=new fi,Ao=class extends Ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Ms*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:x,b:g,c:m}=il;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),il.getNormal(Ph),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let b=(v+1)%3,_=u[v],w=u[b],T=il[h[v]],y=il[h[b]],M=`${_}_${w}`,D=`${w}_${_}`,A=f.get(D);A?(Ph.dot(A.normal)<=s&&(p.push(T.x,T.y,T.z),p.push(y.x,y.y,y.z)),f.set(D,null)):f.has(M)||f.set(M,{index0:c[v],index1:c[b],normal:Ph.clone()})}}for(let d of f.values())if(d){let{index0:x,index1:g}=d;el.fromBufferAttribute(a,x),nl.fromBufferAttribute(a,g),p.push(el.x,el.y,el.z),p.push(nl.x,nl.y,nl.z)}this.setAttribute("position",new oe(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Nr=class i extends Ce{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let b=0;b<c;b++){let _=b*u-s;d.push(_,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,_=v+c*(m+1),w=v+1+c*(m+1),T=v+1+c*m;p.push(b,_,T),p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Is=class i extends Ce{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,_=o+b*a,w=t*Math.cos(_),T=Math.sqrt(t*t-w*w),y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let D=M/e,A=r+D*s;u.x=-T*Math.cos(A),u.y=w,u.z=T*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(D+y,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=h[m][v+1],_=h[m][v],w=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&p.push(b,_,T),(m!==n-1||l<Math.PI)&&p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Co=class i extends Ce{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=r;m++){let v=m/r*s;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=r;g++){let m=(r+1)*x+g-1,v=(r+1)*(x-1)+g-1,b=(r+1)*(x-1)+g,_=(r+1)*x+g;l.push(m,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ro=class extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new P,s=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,x=f+p;d<x;d+=3)for(let g=0;g<3;g++){let m=a.getX(d+g),v=a.getX(d+(g+1)%3);r.fromBufferAttribute(o,m),s.fromBufferAttribute(o,v),gd(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),gd(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function gd(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(r)===!0?!1:(e.add(n),e.add(r),!0)}function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(xd(r))r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(xd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let r in n)t[r]=n[r]}return t}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var wn={clone:kr,merge:pn},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Bx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ls=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ur=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ds=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends cr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:s=t,a=2*e-n;break;case Fh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,l=2*n-e;break;case Fh:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(r-e),x=d*d,g=x*d,m=-f*g+2*f*x-f*d,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,b=(-1-p)*g+(1.5+p)*x+.5*d,_=p*g-p*x;for(let w=0;w!==a;++w)s[w]=m*o[h+w]+v*o[c+w]+b*o[l+w]+_*o[u+w];return s}},Tl=class extends cr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Al=class extends cr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends cr{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(r-e),x=1-d;for(let g=0;g!==a;++g)s[g]=o[c+g]*x+o[l+g]*d;return s}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let x=o[c+d],g=o[l+d],m=p*f+d*2,v=u[m],b=u[m+1],_=t*f+d*2,w=h[_],T=h[_+1],y=Hx(n,e,v,w,r);s[d]=cp(y,x,b,T,g)}return s}};function cp(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Vx(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Hx(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=cp(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let l=Vx(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var In=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),rl(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case Dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;rl(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;rl(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&rx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ll,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,rl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=xl;var hr=class extends In{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=co;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends In{constructor(t,e,n,r){super(t,e,n,r)}};Rl.prototype.ValueTypeName="color";var Pl=class extends In{constructor(t,e,n,r){super(t,e,n,r)}};Pl.prototype.ValueTypeName="number";var Il=class extends cr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Po=class extends In{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends In{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=co;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends In{constructor(t,e,n,r){super(t,e,n,r)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ih=new ye,_d=new P,bd=new P,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_d.setFromMatrixPosition(t.matrixWorld),e.position.copy(_d),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sl=new P,ol=new Hn,ui=new P,Lo=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sl,ol,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,ol,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(sl,ol,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,ol,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new P,Md=new Pt,Sd=new Pt,Xe=class extends Lo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,Md,Sd),e.subVectors(Sd,Md)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wn=class extends Lo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oh=class extends Ul{constructor(){super(new Wn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Do=class extends Io{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var No=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vs=-90,ys=1,Us=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xe(vs,ys,t,e);r.layers=this.layers,this.add(r);let s=new Xe(vs,ys,t,e);s.layers=this.layers,this.add(s);let o=new Xe(vs,ys,t,e);o.layers=this.layers,this.add(o);let a=new Xe(vs,ys,t,e);a.layers=this.layers,this.add(a);let l=new Xe(vs,ys,t,e);l.layers=this.layers,this.add(l);let c=new Xe(vs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Fl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Gx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gx(){this._document.hidden===!1&&this.reset()}var uu="\\[\\]\\.:\\/",Wx=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",Xx="[^"+uu.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",fu),$x=/(WCOD+)?/.source.replace("WCOD",Xx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),Jx=new RegExp("^"+qx+$x+Yx+Zx+"$"),jx=["material","materials","bones","map"],Bh=class{constructor(t,e,n){let r=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Bh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=new Float32Array(1);var fr=class extends bo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var zh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var wd=new P,al=new P,_s=new P,bs=new P,Lh=new P,Kx=new P,Qx=new P,Fo=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){wd.subVectors(t,this.start),al.subVectors(this.end,this.start);let n=al.dot(al);if(n===0)return 0;let s=al.dot(wd)/n;return e&&(s=Kt(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=Kx,n=Qx){let r=10000000000000001e-32,s,o,a=this.start,l=t.start,c=this.end,h=t.end;_s.subVectors(c,a),bs.subVectors(h,l),Lh.subVectors(a,l);let u=_s.dot(_s),f=bs.dot(bs),p=bs.dot(Lh);if(u<=r&&f<=r)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=r)s=0,o=p/f,o=Kt(o,0,1);else{let d=_s.dot(Lh);if(f<=r)o=0,s=Kt(-d/u,0,1);else{let x=_s.dot(bs),g=u*f-x*x;g!==0?s=Kt((x*p-d*f)/g,0,1):s=0,o=(x*s+p)/f,o<0?(o=0,s=Kt(-d/u,0,1)):o>1&&(o=1,s=Kt((x-d)/u,0,1))}}return e.copy(a).addScaledVector(_s,s),n.copy(l).addScaledVector(bs,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function du(i,t,e,n){let r=tv(n);switch(e){case jh:return i*t;case Qh:return i*t/r.components*r.byteLength;case Hl:return i*t/r.components*r.byteLength;case dr:return i*t*2/r.components*r.byteLength;case Gl:return i*t*2/r.components*r.byteLength;case Kh:return i*t*3/r.components*r.byteLength;case ti:return i*t*4/r.components*r.byteLength;case Wl:return i*t*4/r.components*r.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case $l:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Jl:case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:case Zo:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jo:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tv(i){switch(i){case Sn:case $h:return{byteLength:1,components:1};case zs:case Yh:case ze:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case Kn:case zl:case Qn:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lp(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function nv(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],x=u[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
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
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uv=`#ifdef USE_BATCHING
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
#endif`,fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tv=`#define PI 3.141592653589793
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
} // validated`,Av=`vec3 transformedNormal = objectNormal;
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
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gv=`#ifdef USE_GRADIENTMAP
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
}`,Wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ey=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fy=`#if defined( USE_POINTS_UV )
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
#endif`,dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,R_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,N_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:iv,alphahash_pars_fragment:rv,alphamap_fragment:sv,alphamap_pars_fragment:ov,alphatest_fragment:av,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:hv,batching_pars_vertex:uv,batching_vertex:fv,begin_vertex:dv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:xv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:_v,clipping_planes_vertex:bv,color_fragment:Mv,color_pars_fragment:Sv,color_pars_vertex:wv,color_vertex:Ev,common:Tv,defaultnormal_vertex:Av,displacementmap_pars_vertex:Cv,displacementmap_vertex:Rv,emissivemap_fragment:Pv,emissivemap_pars_fragment:Iv,colorspace_fragment:Lv,colorspace_pars_fragment:Dv,envmap_fragment:Nv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Fv,envmap_pars_vertex:Ov,envmap_physical_pars_fragment:Yv,envmap_vertex:Bv,fog_vertex:zv,fog_pars_vertex:kv,fog_fragment:Vv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Gv,lightmap_pars_fragment:Wv,lights_lambert_fragment:Xv,lights_lambert_pars_fragment:qv,lights_pars_begin:$v,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:jv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Qv,lights_physical_pars_fragment:ty,lights_fragment_begin:ey,lights_fragment_maps:ny,lights_fragment_end:iy,lightprobes_pars_fragment:ry,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:fy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:xy,morphtarget_pars_vertex:vy,morphtarget_vertex:yy,normal_fragment_begin:_y,normal_fragment_maps:by,normal_pars_fragment:My,normal_pars_vertex:Sy,normal_vertex:wy,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Ry,opaque_fragment:Py,packing:Iy,premultiplied_alpha_fragment:Ly,project_vertex:Dy,dithering_fragment:Ny,dithering_pars_fragment:Uy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Oy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:zy,shadowmap_vertex:ky,shadowmask_pars_fragment:Vy,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:qy,specularmap_pars_fragment:$y,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:Jy,transmission_pars_fragment:jy,uv_pars_fragment:Ky,uv_pars_vertex:Qy,uv_vertex:t_,worldpos_vertex:e_,background_vert:n_,background_frag:i_,backgroundCube_vert:r_,backgroundCube_frag:s_,cube_vert:o_,cube_frag:a_,depth_vert:l_,depth_frag:c_,distance_vert:h_,distance_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:x_,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:__,meshmatcap_frag:b_,meshnormal_vert:M_,meshnormal_frag:S_,meshphong_vert:w_,meshphong_frag:E_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:C_,meshtoon_frag:R_,points_vert:P_,points_frag:I_,shadow_vert:L_,shadow_frag:D_,sprite_vert:N_,sprite_frag:U_},vt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},yn={basic:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:pn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:pn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:pn([vt.points,vt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:pn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:pn([vt.common,vt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:pn([vt.sprite,vt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:pn([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:pn([vt.lights,vt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};yn.physical={uniforms:pn([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Sc={r:0,b:0,g:0},F_=new ye,Dp=new Yt;Dp.set(-1,0,0,0,1,0,0,0,1);function O_(i,t,e,n,r,s){let o=new Ft(0),a=r===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function d(v){let b=!1,_=p(v);_===null?g(o,a):_&&_.isColor&&(g(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){let _=p(b);_&&_.isCubeTexture?(c===void 0&&(c=new Be(new lr(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:kr(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Be(new Nr(2,2),new Se({name:"BackgroundMaterial",uniforms:kr(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(Sc,hu(i)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:d,addToRenderList:x,dispose:m}}function B_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(L,U,H,R,G){let X=!1,B=u(L,R,H,U);s!==B&&(s=B,c(s.object)),X=p(L,R,H,G),X&&d(L,R,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(L,U,H,R),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,H,R){let G=R.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let B=L.isInstancedMesh===!0?L.id:0,et=X[B];et===void 0&&(et={},X[B]=et);let O=et[H.id];O===void 0&&(O={},et[H.id]=O);let Y=O[G];return Y===void 0&&(Y=f(l()),O[G]=Y),Y}function f(L){let U=[],H=[],R=[];for(let G=0;G<e;G++)U[G]=0,H[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:R,object:L,attributes:{},index:null}}function p(L,U,H,R){let G=s.attributes,X=U.attributes,B=0,et=H.getAttributes();for(let O in et)if(et[O].location>=0){let K=G[O],bt=X[O];if(bt===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),K===void 0||K.attribute!==bt||bt&&K.data!==bt.data)return!0;B++}return s.attributesNum!==B||s.index!==R}function d(L,U,H,R){let G={},X=U.attributes,B=0,et=H.getAttributes();for(let O in et)if(et[O].location>=0){let K=X[O];K===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let bt={};bt.attribute=K,K&&K.data&&(bt.data=K.data),G[O]=bt,B++}s.attributes=G,s.attributesNum=B,s.index=R}function x(){let L=s.newAttributes;for(let U=0,H=L.length;U<H;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let H=s.newAttributes,R=s.enabledAttributes,G=s.attributeDivisors;H[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),G[L]!==U&&(i.vertexAttribDivisor(L,U),G[L]=U)}function v(){let L=s.newAttributes,U=s.enabledAttributes;for(let H=0,R=U.length;H<R;H++)U[H]!==L[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function b(L,U,H,R,G,X,B){B===!0?i.vertexAttribIPointer(L,U,H,G,X):i.vertexAttribPointer(L,U,H,R,G,X)}function _(L,U,H,R){x();let G=R.attributes,X=H.getAttributes(),B=U.defaultAttributeValues;for(let et in X){let O=X[et];if(O.location>=0){let Y=G[et];if(Y===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let K=Y.normalized,bt=Y.itemSize,It=t.get(Y);if(It===void 0)continue;let $=It.buffer,it=It.type,yt=It.bytesPerElement,Lt=it===i.INT||it===i.UNSIGNED_INT||Y.gpuType===zl;if(Y.isInterleavedBufferAttribute){let lt=Y.data,ot=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Gt=Y.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let xt=0;xt<O.locationSize;xt++)m(O.location+xt,lt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let xt=0;xt<O.locationSize;xt++)g(O.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<O.locationSize;xt++)b(O.location+xt,bt/O.locationSize,it,K,ot*yt,(Gt+bt/O.locationSize*xt)*yt,Lt)}else{if(Y.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt,Y.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let lt=0;lt<O.locationSize;lt++)b(O.location+lt,bt/O.locationSize,it,K,bt*yt,bt/O.locationSize*lt*yt,Lt)}}else if(B!==void 0){let K=B[et];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}v()}function w(){D();for(let L in n){let U=n[L];for(let H in U){let R=U[H];for(let G in R){let X=R[G];for(let B in X)h(X[B].object),delete X[B];delete R[G]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let H in U){let R=U[H];for(let G in R){let X=R[G];for(let B in X)h(X[B].object),delete X[B];delete R[G]}}delete n[L.id]}function y(L){for(let U in n){let H=n[U];for(let R in H){let G=H[R];if(G[L.id]===void 0)continue;let X=G[L.id];for(let B in X)h(X[B].object),delete X[B];delete G[L.id]}}}function M(L){for(let U in n){let H=n[U],R=L.isInstancedMesh===!0?L.id:0,G=H[R];if(G!==void 0){for(let X in G){let B=G[X];for(let et in B)h(B[et].object),delete B[et];delete G[X]}delete H[R],Object.keys(H).length===0&&delete n[U]}}}function D(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function z_(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function k_(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==ti&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Sn&&y!==Qn&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:T}}function V_(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Zn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||d===null||d.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,b=v*4,_=m.clippingState||null;l.value=_,_=h(d,f,b,p);for(let w=0;w!==b;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Qo=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new So(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lr(5,5,5),s=new Se({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:jn});s.uniforms.tEquirect.value=e;let o=new Be(r,s),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=xn),new Us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},up=256,H_=3,G_=20,Np=256,Up=16,W_=3,X_=new P,q_=new Ft,Ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Be(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=X_}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(q_));let g=new Us(n,r,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(up,au(t))}_fromTexture(t,e){t.mapping===Br||t.mapping===Os?this._setSize(t.image.length===0?up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fp(t,!1,!1),n=Math.log2(t)-H_;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Br||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=Y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-W_)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z_());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function fp(i,t,e){return new Qo(i,{minFilter:Hi,generateMipmaps:t,type:ze,colorSpace:ho,depthBuffer:e})}function ta(i,t,e){return new Se({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:sn,blending:jn,depthTest:!1,depthWrite:!1})}function $_(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function Y_(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function Z_(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G_}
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
	`)}function dp(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Bs||p===Ol)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Qo(d.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Bs||p===Ol,x=p===Br||p===Os;if(d||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ec(i)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ec(i)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,p){return p===Bs?f.mapping=Br:p===Ol&&(f.mapping=Os),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function j_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ao("WebGLRenderer: "+n+" extension not supported."),r}}}function K_(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(d=>delete r[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id],o.unregister(d);let x=s.get(d);x&&(t.remove(x),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?_o:yo,_=new b(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let y=x.array;m=x.version;for(let M=0,D=0;M<v;M+=3){let A=y[M+0],L=y[M+1],U=y[M+2];w[D++]=A,w[D++]=L,w[D++]=L,w[D++]=U,w[D++]=U,w[D++]=A}}else{m=g.version;for(let y=0,M=0;y<v;y+=3){let D=y+0,A=y+1,L=y+2;w[M++]=D,w[M++]=A,w[M++]=A,w[M++]=L,w[M++]=L,w[M++]=D}}_.version=m;let T=s.get(d);T&&t.remove(T),s.set(d,_)}function f(d){let x=s.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&u(d)}else u(d);return s.get(d)}function p(){for(let d in r){let x=r[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Q_(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function eb(i,t,e){let n=new WeakMap,r=new ge;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let D=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*u),y=new mo(T,_,w,u);y.type=Qn,y.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let L=g[A],U=m[A],H=v[A],R=_*w*4*A;for(let G=0;G<L.count;G++){let X=G*M;p===!0&&(r.fromBufferAttribute(L,G),T[R+X+0]=r.x,T[R+X+1]=r.y,T[R+X+2]=r.z,T[R+X+3]=0),d===!0&&(r.fromBufferAttribute(U,G),T[R+X+4]=r.x,T[R+X+5]=r.y,T[R+X+6]=r.z,T[R+X+7]=0),x===!0&&(r.fromBufferAttribute(H,G),T[R+X+8]=r.x,T[R+X+9]=r.y,T[R+X+10]=r.z,T[R+X+11]=H.itemSize===4?r.w:1)}}f={count:u,texture:y,size:new Pt(_,w)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function nb(i,t,e,n,r){let s=new WeakMap;function o(c){let h=r.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ib={[Oo]:"LINEAR_TONE_MAPPING",[Bo]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};function rb(i,t,e,n,r,s){let o=new Le(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ce;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),p=new Wn(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,v=null,b=[],_=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let y=0;y<b.length;y++){let M=b[y];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let T=o.width,y=o.height;b.length>0&&a===null&&(a=new Le(T,y,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new Le(T,y,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&b.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new zi(T,y),s===!0&&(c.format=Gi,c.type=zr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<b.length;D++){let A=b[D];A.setSize&&A.setSize(T,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,T){if(g||w.toneMapping===xi&&b.length===0)return!1;if(v=T,T!==null){let y=T.width,M=T.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return _===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(w,T){w.toneMapping=m,g=!0;let y=o,M=a;for(let D=0;D<b.length;D++){let A=b[D];A.enabled!==!1&&(A.render(w,M,y,T),A.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,u.defines={},ie.getTransfer(d)===ue&&(u.defines.SRGB_TRANSFER="");let D=ib[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fp=new rn,Op=new zi(1,1),Bp=new wo(1),zp=new mo,kp=new _l,Vp=new So,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=mp[r];if(s===void 0&&(s=new Float32Array(r),mp[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function cb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),$e(e,n)}}function hb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;vp.set(n),i.uniformMatrix3fv(this.addr,!1,vp),$e(e,n)}}function ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),$e(e,n)}}function fb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function gb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Cc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function _b(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Cc(Op):s=Fp,e.setTexture2D(t||s,r)}function bb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||kp,r)}function Mb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Cc(Bp):s=Vp,e.setTextureCube(t||s,r)}function Sb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||zp,r)}function wb(i){switch(i){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return xb;case 36295:return vb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}function Eb(i,t){i.uniform1fv(this.addr,t)}function Tb(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ab(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Cb(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Rb(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pb(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ib(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lb(i,t){i.uniform1iv(this.addr,t)}function Db(i,t){i.uniform2iv(this.addr,t)}function Nb(i,t){i.uniform3iv(this.addr,t)}function Ub(i,t){i.uniform4iv(this.addr,t)}function Fb(i,t){i.uniform1uiv(this.addr,t)}function Ob(i,t){i.uniform2uiv(this.addr,t)}function Bb(i,t){i.uniform3uiv(this.addr,t)}function zb(i,t){i.uniform4uiv(this.addr,t)}function kb(i,t,e){let n=this.cache,r=t.length,s=Ac(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(Op):o=Fp;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Vb(i,t,e){let n=this.cache,r=t.length,s=Ac(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||kp,s[o])}function Hb(i,t,e){let n=this.cache,r=t.length,s=Ac(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(Bp):o=Vp;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Gb(i,t,e){let n=this.cache,r=t.length,s=Ac(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||zp,s[o])}function Wb(i){switch(i){case 5126:return Eb;case 35664:return Tb;case 35665:return Ab;case 35666:return Cb;case 35674:return Rb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return Fb;case 36294:return Ob;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Gb}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wb(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wb(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function _p(i,t){i.seq.push(t),i.map[t.id]=t}function Xb(i,t,e){let n=i.name,r=n.length;for(pu.lastIndex=0;;){let s=pu.exec(n),o=pu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_p(e,c===void 0?new gu(a,i,t):new xu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vu(a),_p(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qb=37297,$b=0;function Yb(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mp=new Yt;function Zb(i){ie._getMatrix(Mp,ie.workingColorSpace,i);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Yb(i.getShaderSource(t),a)}else return s}function Jb(i,t){let e=Zb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jb={[Oo]:"Linear",[Bo]:"Reinhard",[zo]:"Cineon",[ko]:"ACESFilmic",[Ho]:"AgX",[Go]:"Neutral",[Vo]:"Custom"};function Kb(i,t){let e=jb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new P;function Qb(){ie.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function e1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ko(i){return i!==""}function wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(i1,r1)}function r1(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(s1,o1)}function o1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ap(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a1={[Fr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function l1(i){return a1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c1={[Os]:"ENVMAP_MODE_REFRACTION"};function h1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u1={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u1[i.combine]||"ENVMAP_BLENDING_NONE"}function d1(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h1(e),u=f1(e),f=t1(e),p=e1(s),d=r.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ko).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(x=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ne.tonemapping_pars_fragment:"",e.toneMapping!==xi?Kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Jb("linearToOutputTexel",e.outputColorSpace),Qb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=yu(o),o=wp(o,e),o=Ep(o,e),a=yu(a),a=wp(a,e),a=Ep(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,b=m+g+a,_=bp(r,r.VERTEX_SHADER,v),w=bp(r,r.FRAGMENT_SHADER,b);r.attachShader(d,_),r.attachShader(d,w),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function T(A){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(d)||"",U=r.getShaderInfoLog(_)||"",H=r.getShaderInfoLog(w)||"",R=L.trim(),G=U.trim(),X=H.trim(),B=!0,et=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,_,w);else{let O=Sp(r,_,"vertex"),Y=Sp(r,w,"fragment");Xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+O+`
`+Y)}else R!==""?Wt("WebGLProgram: Program Info Log:",R):(G===""||X==="")&&(et=!1);et&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:g}})}r.deleteShader(_),r.deleteShader(w),y=new ks(r,d),M=n1(r,d)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,qb)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$b++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=w,this}var p1=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}};function m1(i){return i===dr||i===Zo||i===Jo}function g1(i,t,e,n,r,s){let o=new go,a=new _u,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,M,D,A,L,U){let H=A.fog,R=L.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||G,X),et=f[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=Y!==void 0?Y.length:0,bt=0;R.morphAttributes.position!==void 0&&(bt=1),R.morphAttributes.normal!==void 0&&(bt=2),R.morphAttributes.color!==void 0&&(bt=3);let It,$,it,yt;if(et){let St=yn[et];It=St.vertexShader,$=St.fragmentShader}else{It=y.vertexShader,$=y.fragmentShader;let St=a.getVertexShaderStage(y),xe=a.getFragmentShaderStage(y);a.update(y,St,xe),it=St.id,yt=xe.id}let Lt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),ot=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,xt=!!y.map,kt=!!y.matcap,qt=!!B,Ut=qt&&B.isPMREMTexture===!0,Oe=!!y.aoMap,Ge=!!y.lightMap,bn=!!y.bumpMap&&y.wireframe===!1,Pe=!!y.normalMap,li=!!y.displacementMap,Ze=!!y.emissiveMap,Nn=!!y.metalnessMap,Un=!!y.roughnessMap,Fn=y.anisotropy>0,F=y.clearcoat>0,On=y.diffuseRoughness>0,Ee=y.dispersion>0,Te=y.retroreflectivity>0,_t=y.iridescence>0,We=y.sheen>0,Vt=y.transmission>0,Zt=Fn&&!!y.anisotropyMap,C=F&&!!y.clearcoatMap,S=F&&!!y.clearcoatNormalMap,k=F&&!!y.clearcoatRoughnessMap,rt=On&&!!y.diffuseRoughnessMap,nt=_t&&!!y.iridescenceMap,ct=_t&&!!y.iridescenceThicknessMap,mt=We&&!!y.sheenColorMap,J=We&&!!y.sheenRoughnessMap,Q=!!y.specularMap,ft=!!y.specularColorMap,I=!!y.specularIntensityMap,tt=Vt&&!!y.transmissionMap,Z=Vt&&!!y.thicknessMap,dt=!!y.gradientMap,at=!!y.alphaMap,ht=y.alphaTest>0,Nt=!!y.alphaHash,ee=!!y.extensions,st=xi;y.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Ot=Ut?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qt={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:$,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:ot,instancingColor:ot&&L.instanceColor!==null,instancingMorph:ot&&L.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:kt,envMap:qt,envMapMode:qt&&B.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Ot.length-1:null,envMapSize:Ut?Ot[0].width:null,aoMap:Oe,lightMap:Ge,bumpMap:bn,normalMap:Pe,displacementMap:li,emissiveMap:Ze,normalMapObjectSpace:Pe&&y.normalMapType===Jd,normalMapTangentSpace:Pe&&y.normalMapType===bc,packedNormalMap:Pe&&y.normalMapType===bc&&m1(y.normalMap.format),metalnessMap:Nn,roughnessMap:Un,anisotropy:Fn,anisotropyMap:Zt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:On,diffuseRoughnessMap:rt,dispersion:Ee,retroreflection:Te,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:ct,sheen:We,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ft,specularIntensityMap:I,transmission:Vt,transmissionMap:tt,thicknessMap:Z,gradientMap:dt,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:at,alphaTest:ht,alphaHash:Nt,combine:y.combine,mapUv:xt&&p(y.map.channel),aoMapUv:Oe&&p(y.aoMap.channel),lightMapUv:Ge&&p(y.lightMap.channel),bumpMapUv:bn&&p(y.bumpMap.channel),normalMapUv:Pe&&p(y.normalMap.channel),displacementMapUv:li&&p(y.displacementMap.channel),emissiveMapUv:Ze&&p(y.emissiveMap.channel),metalnessMapUv:Nn&&p(y.metalnessMap.channel),roughnessMapUv:Un&&p(y.roughnessMap.channel),anisotropyMapUv:Zt&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(y.sheenRoughnessMap.channel),specularMapUv:Q&&p(y.specularMap.channel),specularColorMapUv:ft&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:tt&&p(y.transmissionMap.channel),thicknessMapUv:Z&&p(y.thicknessMap.channel),alphaMapUv:at&&p(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||Fn),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(xt||at),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:Ze&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(g(M,y),m(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let M=f[y.type],D;if(M){let A=yn[M];D=wn.clone(A.uniforms)}else D=y.uniforms;return D}function b(y,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new d1(i,M,y,r),c.push(D),h.set(M,D)),D}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:T}}function x1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rp(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,x,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,p,d,x,g,m,v){v.reversedDepth===!0&&(g=-g);let b=a(f,p,d,x,g,m);d.transmission>0?n.push(b):d.transparent===!0?r.push(b):e.push(b)}function c(f,p,d,x,g,m){let v=a(f,p,d,x,g,m);d.transmission>0?n.unshift(v):d.transparent===!0?r.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||v1),n.length>1&&n.sort(p||Cp),r.length>1&&r.sort(p||Cp)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function y1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Rp,i.set(n,[o])):r>=s.length?(o=new Rp,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M1=0;function S1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new _1,e=b1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,s=new ye,o=new ye;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,d=0,x=0,g=0,m=0,v=0,b=0,_=0,w=0,T=0,y=0,M=0,D=0,A=0;c.sort(S1);for(let U=0,H=c.length;U<H;U++){let R=c[U],G=R.color,X=R.intensity,B=R.distance,et=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===dr?et=R.shadow.map.texture:et=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],X);A++}else if(R.isSunLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,K=e.get(R);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=et;let bt=Y.getViewportCount();for(let It=0;It<bt;It++)n.sunShadowMatrix[x+It]=Y.getMatrix(It),n.sunShadowCascade[x+It]=Y._cascadeData[It];x+=bt,d++}n.sun[p]=O,p++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,K=e.get(R);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=et,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=O,g++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(G).multiplyScalar(X),O.distance=B,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;let Y=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,Y.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[v]=Y.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=et,y++}v++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(G).multiplyScalar(X),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=O,b++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let Y=R.shadow,K=e.get(R);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=R.shadow.matrix,T++}n.point[m]=O,m++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(X),O.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[_]=O,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==_||L.numSunShadows!==d||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=A,L.sunLength=p,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=_,L.numSunShadows=d,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=A,n.version=M1++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(_.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Pp(i){let t=new w1(i),e=[],n=[],r=[];function s(u){h.camera=u,e.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function E1(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Pp(i),t.set(r,[a])):s>=o.length?(a=new Pp(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],R1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ip=new ye,jo=new P,mu=new P;function P1(i,t,e){let n=new ar,r=new Pt,s=new Pt,o=new ge,a=new Ds,l=new wl,c={},h=e.maxTextureSize,u={[gi]:sn,[sn]:gi,[vn]:vn},f=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ce;d.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let m=this.type;this.render=function(T,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Ad&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=m!==this.type;H&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=T.length;R<G;R++){let X=T[R],B=X.shadow;if(B===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let et=B.getFrameExtents();r.multiply(et),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,B.mapSize.y=s.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Fs){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Le(r.x,r.y,{format:dr,type:ze,minFilter:xn,magFilter:xn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new zi(r.x,r.y,Qn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Fi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae}else X.isPointLight?(B.map=new Qo(r.x),B.map.depthTexture=new wo(r.x,Kn)):(B.map=new Le(r.x,r.y),B.map.depthTexture=new zi(r.x,r.y,Kn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Fi,this.type===Fr?(B.map.depthTexture.compareFunction=O?nu:eu,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,M);let K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let bt=0;bt<Y;bt++){let It=B.getCamera(bt);if(X.isPointLight){let $=B.camera,it=B.matrix,yt=X.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),jo.setFromMatrixPosition(X.matrixWorld),$.position.copy(jo),mu.copy($.position),mu.add(C1[bt]),$.up.copy(R1[bt]),$.lookAt(mu),$.updateMatrixWorld(),it.makeTranslation(-jo.x,-jo.y,-jo.z),Ip.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ip,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(bt);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),U.viewport(o)}n=B.getFrustum(bt),_(y,M,It,X,K,this.type)}B.isPointLightShadow!==!0&&this.type===Fs&&v(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,A,L)};function v(T,y){let M=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Le(r.x,r.y,{format:dr,type:ze}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,M,p,x,null)}function b(T,y,M,D){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let G=R[H];G===void 0&&(G=A.clone(),R[H]=G,y.addEventListener("dispose",w)),A=G}if(A.visible=y.visible,A.wireframe=y.wireframe,D===Fs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function _(T,y,M,D,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Fs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let R=t.update(T),G=T.material;if(Array.isArray(G)){let X=R.groups;for(let B=0,et=X.length;B<et;B++){let O=X[B],Y=G[O.materialIndex];if(Y&&Y.visible){let K=b(T,Y,D,L);T.onBeforeShadow(i,T,y,M,R,K,O),i.renderBufferDirect(M,null,R,K,T,O),T.onAfterShadow(i,T,y,M,R,K,O)}}}else if(G.visible){let X=b(T,G,D,L);T.onBeforeShadow(i,T,y,M,R,X,null),i.renderBufferDirect(M,null,R,X,T,null),T.onAfterShadow(i,T,y,M,R,X,null)}}let H=T.children;for(let R=0,G=H.length;R<G;R++)_(H[R],y,M,D,A,L)}function w(T){T.target.removeEventListener("dispose",w);for(let M in c){let D=c[M],A=T.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function I1(i,t){function e(){let I=!1,tt=new ge,Z=null,dt=new ge(0,0,0,0);return{setMask:function(at){Z!==at&&!I&&(i.colorMask(at,at,at,at),Z=at)},setLocked:function(at){I=at},setClear:function(at,ht,Nt,ee,st){st===!0&&(at*=ee,ht*=ee,Nt*=ee),tt.set(at,ht,Nt,ee),dt.equals(tt)===!1&&(i.clearColor(at,ht,Nt,ee),dt.copy(tt))},reset:function(){I=!1,Z=null,dt.set(-1,0,0,0)}}}function n(){let I=!1,tt=!1,Z=null,dt=null,at=null;return{setReversed:function(ht){if(tt!==ht){let Nt=t.get("EXT_clip_control");ht?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let ee=at;at=null,this.setClear(ee)}},getReversed:function(){return tt},setTest:function(ht){ht?lt(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(ht){Z!==ht&&!I&&(i.depthMask(ht),Z=ht)},setFunc:function(ht){if(tt&&(ht=op[ht]),dt!==ht){switch(ht){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case Lr:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ht}},setLocked:function(ht){I=ht},setClear:function(ht){at!==ht&&(at=ht,tt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){I=!1,Z=null,dt=null,at=null,tt=!1}}}function r(){let I=!1,tt=null,Z=null,dt=null,at=null,ht=null,Nt=null,ee=null,st=null;return{setTest:function(Ot){I||(Ot?lt(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Ot){tt!==Ot&&!I&&(i.stencilMask(Ot),tt=Ot)},setFunc:function(Ot,Qt,St){(Z!==Ot||dt!==Qt||at!==St)&&(i.stencilFunc(Ot,Qt,St),Z=Ot,dt=Qt,at=St)},setOp:function(Ot,Qt,St){(ht!==Ot||Nt!==Qt||ee!==St)&&(i.stencilOp(Ot,Qt,St),ht=Ot,Nt=Qt,ee=St)},setLocked:function(Ot){I=Ot},setClear:function(Ot){st!==Ot&&(i.clearStencil(Ot),st=Ot)},reset:function(){I=!1,tt=null,Z=null,dt=null,at=null,ht=null,Nt=null,ee=null,st=null}}}let s=new e,o=new n,a=new r,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,b=null,_=null,w=null,T=null,y=null,M=new Ft(0,0,0),D=0,A=!1,L=null,U=null,H=null,R=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,et=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=et>=1):O.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=et>=2);let Y=null,K={},bt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),$=new ge().fromArray(bt),it=new ge().fromArray(It);function yt(I,tt,Z,dt){let at=new Uint8Array(4),ht=i.createTexture();i.bindTexture(I,ht),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Z;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(tt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ht}let Lt={};Lt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(ws),bn(!1),Pe(kh),lt(i.CULL_FACE),Oe(jn);function lt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ot(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Gt(I,tt){return f[I]!==tt?(i.bindFramebuffer(I,tt),f[I]=tt,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function xt(I,tt){let Z=d,dt=!1;if(I){Z=p.get(tt),Z===void 0&&(Z=[],p.set(tt,Z));let at=I.textures;if(Z.length!==at.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Nt=at.length;ht<Nt;ht++)Z[ht]=i.COLOR_ATTACHMENT0+ht;Z.length=at.length,dt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Z)}function kt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let qt={[Or]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};qt[Id]=i.MIN,qt[Ld]=i.MAX;let Ut={[Dd]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(I,tt,Z,dt,at,ht,Nt,ee,st,Ot){if(I===jn){g===!0&&(ot(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),I!==Cd){if(I!==m||Ot!==A){if((v!==Or||w!==Or)&&(i.blendEquation(i.FUNC_ADD),v=Or,w=Or),Ot)switch(I){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",I);break}else switch(I){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",I);break}b=null,_=null,T=null,y=null,M.set(0,0,0),D=0,m=I,A=Ot}return}at=at||tt,ht=ht||Z,Nt=Nt||dt,(tt!==v||at!==w)&&(i.blendEquationSeparate(qt[tt],qt[at]),v=tt,w=at),(Z!==b||dt!==_||ht!==T||Nt!==y)&&(i.blendFuncSeparate(Ut[Z],Ut[dt],Ut[ht],Ut[Nt]),b=Z,_=dt,T=ht,y=Nt),(ee.equals(M)===!1||st!==D)&&(i.blendColor(ee.r,ee.g,ee.b,st),M.copy(ee),D=st),m=I,A=!1}function Ge(I,tt){I.side===vn?ot(i.CULL_FACE):lt(i.CULL_FACE);let Z=I.side===sn;tt&&(Z=!Z),bn(Z),I.blending===ki&&I.transparent===!1?Oe(jn):Oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let dt=I.stencilWrite;a.setTest(dt),dt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ze(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function bn(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Pe(I){I!==Ed?(lt(i.CULL_FACE),I!==U&&(I===kh?i.cullFace(i.BACK):I===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),U=I}function li(I){I!==H&&(B&&i.lineWidth(I),H=I)}function Ze(I,tt,Z){I?(lt(i.POLYGON_OFFSET_FILL),(R!==tt||G!==Z)&&(R=tt,G=Z,o.getReversed()&&(tt=-tt,Z=-Z),i.polygonOffset(tt,Z))):ot(i.POLYGON_OFFSET_FILL)}function Nn(I){I?lt(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Un(I){I===void 0&&(I=i.TEXTURE0+X-1),Y!==I&&(i.activeTexture(I),Y=I)}function Fn(I,tt,Z){Z===void 0&&(Y===null?Z=i.TEXTURE0+X-1:Z=Y);let dt=K[Z];dt===void 0&&(dt={type:void 0,texture:void 0},K[Z]=dt),(dt.type!==I||dt.texture!==tt)&&(Y!==Z&&(i.activeTexture(Z),Y=Z),i.bindTexture(I,tt||Lt[I]),dt.type=I,dt.texture=tt)}function F(){let I=K[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Te(){try{i.texSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function _t(){try{i.texSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Zt(){try{i.texStorage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function C(){try{i.texStorage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function S(){try{i.texImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function k(){try{i.texImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function rt(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function nt(I,tt){u[I]!==tt&&(i.pixelStorei(I,tt),u[I]=tt)}function ct(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function mt(I){it.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function J(I,tt){let Z=c.get(tt);Z===void 0&&(Z=new WeakMap,c.set(tt,Z));let dt=Z.get(I);dt===void 0&&(dt=i.getUniformBlockIndex(tt,I.name),i.uniformBlockBinding(tt,dt,dt),Z.set(I,dt))}function Q(I,tt,Z){let at=c.get(tt).get(I);l[at]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Z),l[at]=Z)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,K={},f={},l={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,b=null,_=null,w=null,T=null,y=null,M=new Ft(0,0,0),D=0,A=!1,L=null,U=null,H=null,R=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:ot,bindFramebuffer:Gt,drawBuffers:xt,useProgram:kt,setBlending:Oe,setMaterial:Ge,setFlipSided:bn,setCullFace:Pe,setLineWidth:li,setPolygonOffset:Ze,setScissorTest:Nn,activeTexture:Un,bindTexture:Fn,unbindTexture:F,compressedTexImage2D:On,compressedTexImage3D:Ee,texImage2D:S,texImage3D:k,pixelStorei:nt,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Zt,texStorage3D:C,texSubImage2D:Te,texSubImage3D:_t,compressedTexSubImage2D:We,compressedTexSubImage3D:Vt,scissor:ct,viewport:mt,reset:ft}}function L1(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return g?new OffscreenCanvas(C,S):fo("canvas")}function v(C,S,k){let rt=1,nt=Zt(C);if((nt.width>k||nt.height>k)&&(rt=k/Math.max(nt.width,nt.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(rt*nt.width),mt=Math.floor(rt*nt.height);f===void 0&&(f=m(ct,mt));let J=S?m(ct,mt):f;return J.width=ct,J.height=mt,J.getContext("2d").drawImage(C,0,0,ct,mt),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ct+"x"+mt+")."),J}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function b(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,S,k,rt,nt,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;rt&&(mt=t.get("EXT_texture_norm16"),mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),k===i.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),S===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),k===i.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),k===i.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Q=ct?uo:ie.getTransfer(nt);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Q===ue?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),k===i.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,S){let k;return C?S===null||S===Kn||S===zr?k=i.DEPTH24_STENCIL8:S===Qn?k=i.DEPTH32F_STENCIL8:S===zs&&(k=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Kn||S===zr?k=i.DEPTH_COMPONENT24:S===Qn?k=i.DEPTH_COMPONENT32F:S===zs&&(k=i.DEPTH_COMPONENT16),k}function M(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ae&&C.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function D(C){let S=new WeakRef(C);n.get(C).__ref=S,d.add(S),x.register(C,S,S)}function A(C){let S=n.get(C).__ref;S!==void 0&&(d.delete(S),x.unregister(S))}function L(C){H(C.target)}function U(C){R(C.target)}function H(C){C.removeEventListener("dispose",L),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",U),A(C),et(C)}function G(){for(let C of d){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?R(S):H(S))}d.clear(),u.clear()}function X(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,rt=p.get(k);if(rt){let nt=rt[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(C),Object.keys(rt).length===0&&p.delete(k)}n.remove(C)}function B(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let k=C.source,rt=p.get(k);delete rt[S.__cacheKey],o.memory.textures--}function et(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&H(k),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ct=0;ct<S.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=C.textures;for(let nt=0,ct=rt.length;nt<ct;nt++){let mt=n.get(rt[nt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(rt[nt])}n.remove(C)}let O=0;function Y(){O=0}function K(){return O}function bt(C){O=C}function It(){let C=O;return C>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function $(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function it(C,S){let k=n.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let rt=C.image;if(rt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function yt(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ge(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Lt(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ge(k,C,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function lt(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){bn(k,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let ot={[Ui]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Gt={[Ae]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},xt={[Kd]:i.NEVER,[iu]:i.ALWAYS,[Qd]:i.LESS,[eu]:i.LEQUAL,[tp]:i.EQUAL,[nu]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function kt(C,S){if(S.type===Qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===Bl||S.magFilter===Wo||S.magFilter===Hi||S.minFilter===xn||S.minFilter===Bl||S.minFilter===Wo||S.minFilter===Hi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Gt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Gt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ae||S.minFilter!==Wo&&S.minFilter!==Hi||S.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),D(S));let rt=S.source,nt=p.get(rt);nt===void 0&&(nt={},p.set(rt,nt));let ct=$(S);if(ct!==C.__cacheKey){nt[ct]===void 0&&(nt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[ct].usedTimes++;let mt=nt[C.__cacheKey];mt!==void 0&&(nt[C.__cacheKey].usedTimes--,mt.usedTimes===0&&B(S)),C.__cacheKey=ct,C.__webglTexture=nt[ct].texture}return k}function Ut(C,S,k){return Math.floor(Math.floor(C/k)/S)}function Oe(C,S,k,rt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,rt,S.data);else{ct.sort((I,tt)=>I.start-tt.start);let mt=0;for(let I=1;I<ct.length;I++){let tt=ct[mt],Z=ct[I],dt=tt.start+tt.count,at=Ut(Z.start,S.width,4),ht=Ut(tt.start,S.width,4);Z.start<=dt+1&&at===ht&&Ut(Z.start+Z.count-1,S.width,4)===at?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++mt,ct[mt]=Z)}ct.length=mt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let I=0,tt=ct.length;I<tt;I++){let Z=ct[I],dt=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),ht=dt%S.width,Nt=Math.floor(dt/S.width),ee=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,ht,Nt,ee,st,k,rt,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Ge(C,S,k){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let nt=qt(C,S),ct=S.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+k);let mt=n.get(ct);if(ct.version!==mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let st=ie.getPrimaries(ie.workingColorSpace),Ot=S.colorSpace===Wi?null:ie.getPrimaries(S.colorSpace),Qt=S.colorSpace===Wi||st===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=v(S.image,!1,r.maxTextureSize);Q=Vt(S,Q);let ft=s.convert(S.format,S.colorSpace),I=s.convert(S.type),tt=T(S.internalFormat,ft,I,S.normalized,S.colorSpace,S.isVideoTexture);kt(rt,S);let Z,dt=S.mipmaps,at=S.isVideoTexture!==!0,ht=mt.__version===void 0||nt===!0,Nt=ct.dataReady,ee=M(S,Q);if(S.isDepthTexture)tt=y(S.format===Gi,S.type),ht&&(at?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,I,null));else if(S.isDataTexture)if(dt.length>0){at&&ht&&e.texStorage2D(i.TEXTURE_2D,ee,tt,dt[0].width,dt[0].height);for(let st=0,Ot=dt.length;st<Ot;st++)Z=dt[st],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ft,I,Z.data):e.texImage2D(i.TEXTURE_2D,st,tt,Z.width,Z.height,0,ft,I,Z.data);S.generateMipmaps=!1}else at?(ht&&e.texStorage2D(i.TEXTURE_2D,ee,tt,Q.width,Q.height),Nt&&Oe(S,Q,ft,I)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,I,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,tt,dt[0].width,dt[0].height,Q.depth);for(let st=0,Ot=dt.length;st<Ot;st++)if(Z=dt[st],S.format!==ti)if(ft!==null)if(at){if(Nt)if(S.layerUpdates.size>0){let Qt=du(Z.width,Z.height,S.format,S.type);for(let St of S.layerUpdates){let xe=Z.data.subarray(St*Qt/Z.data.BYTES_PER_ELEMENT,(St+1)*Qt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,Z.width,Z.height,1,ft,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,tt,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,ft,I,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,tt,Z.width,Z.height,Q.depth,0,ft,I,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&ht&&e.texStorage2D(i.TEXTURE_2D,ee,tt,dt[0].width,dt[0].height);for(let st=0,Ot=dt.length;st<Ot;st++)Z=dt[st],S.format!==ti?ft!==null?at?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,tt,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ft,I,Z.data):e.texImage2D(i.TEXTURE_2D,st,tt,Z.width,Z.height,0,ft,I,Z.data)}else if(S.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,tt,Q.width,Q.height,Q.depth),Nt)if(S.layerUpdates.size>0){let st=du(Q.width,Q.height,S.format,S.type);for(let Ot of S.layerUpdates){let Qt=Q.data.subarray(Ot*st/Q.data.BYTES_PER_ELEMENT,(Ot+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,Q.width,Q.height,1,ft,I,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,I,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ft,I,Q.data);else if(S.isData3DTexture)at?(ht&&e.texStorage3D(i.TEXTURE_3D,ee,tt,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,I,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ft,I,Q.data);else if(S.isFramebufferTexture){if(ht)if(at)e.texStorage2D(i.TEXTURE_2D,ee,tt,Q.width,Q.height);else{let st=Q.width,Ot=Q.height;for(let Qt=0;Qt<ee;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,tt,st,Ot,0,ft,I,null),st>>=1,Ot>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Q.parentNode!==st){st.appendChild(Q),u.add(S),st.onpaint=Ot=>{let Qt=Ot.changedElements;for(let St of u)Qt.includes(St.image)&&(St.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Qt=i.RGBA,St=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,St,xe,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(at&&ht){let st=Zt(dt[0]);e.texStorage2D(i.TEXTURE_2D,ee,tt,st.width,st.height)}for(let st=0,Ot=dt.length;st<Ot;st++)Z=dt[st],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ft,I,Z):e.texImage2D(i.TEXTURE_2D,st,tt,ft,I,Z);S.generateMipmaps=!1}else if(at){if(ht){let st=Zt(Q);e.texStorage2D(i.TEXTURE_2D,ee,tt,st.width,st.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,I,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,ft,I,Q);b(S)&&S.mipmapsAutoUpdate===!0&&_(rt),mt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function bn(C,S,k){if(S.image.length!==6)return;let rt=qt(C,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ct=n.get(nt);if(nt.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+k);let mt=ie.getPrimaries(ie.workingColorSpace),J=S.colorSpace===Wi?null:ie.getPrimaries(S.colorSpace),Q=S.colorSpace===Wi||mt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let St=0;St<6;St++)!ft&&!I?tt[St]=v(S.image[St],!0,r.maxCubemapSize):tt[St]=I?S.image[St].image:S.image[St],tt[St]=Vt(S,tt[St]);let Z=tt[0],dt=s.convert(S.format,S.colorSpace),at=s.convert(S.type),ht=T(S.internalFormat,dt,at,S.normalized,S.colorSpace),Nt=S.isVideoTexture!==!0,ee=ct.__version===void 0||rt===!0,st=nt.dataReady,Ot=M(S,Z);kt(i.TEXTURE_CUBE_MAP,S);let Qt;if(S.isDepthTexture){if(ht=y(S.format===Gi,S.type),ee)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,Z.width,Z.height,0,dt,at,null)}else if(ft){Nt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ht,Z.width,Z.height);for(let St=0;St<6;St++){Qt=tt[St].mipmaps;for(let xe=0;xe<Qt.length;xe++){let Je=Qt[xe];S.format!==ti?dt!==null?Nt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Je.width,Je.height,dt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Je.width,Je.height,0,Je.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Je.width,Je.height,dt,at,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Je.width,Je.height,0,dt,at,Je.data)}}}else{if(Qt=S.mipmaps,Nt&&ee){Qt.length>0&&Ot++;let St=Zt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ht,St.width,St.height)}for(let St=0;St<6;St++)if(I){Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,tt[St].width,tt[St].height,dt,at,tt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,tt[St].width,tt[St].height,0,dt,at,tt[St].data);for(let xe=0;xe<Qt.length;xe++){let Qi=Qt[xe].image[St].image;Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Qi.width,Qi.height,dt,at,Qi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,Qi.width,Qi.height,0,dt,at,Qi.data)}}else{Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,dt,at,tt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,dt,at,tt[St]);for(let xe=0;xe<Qt.length;xe++){let Je=Qt[xe];Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,dt,at,Je.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,dt,at,Je.image[St])}}}b(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=nt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Pe(C,S,k,rt,nt,ct){let mt=s.convert(k.format,k.colorSpace),J=s.convert(k.type),Q=T(k.internalFormat,mt,J,k.normalized,k.colorSpace),ft=n.get(S),I=n.get(k);if(I.__renderTarget=S,!ft.__hasExternalTextures){let tt=Math.max(1,S.width>>ct),Z=Math.max(1,S.height>>ct);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ct,Q,tt,Z,S.depth,0,mt,J,null):e.texImage2D(nt,ct,Q,tt,Z,0,mt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,nt,I.__webglTexture,0,Te(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,nt,I.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function li(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let rt=S.depthTexture,nt=rt&&rt.isDepthTexture?rt.type:null,ct=y(S.stencilBuffer,nt),mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),ct,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,C)}else{let rt=S.textures;for(let nt=0;nt<rt.length;nt++){let ct=rt[nt],mt=s.convert(ct.format,ct.colorSpace),J=s.convert(ct.type),Q=T(ct.internalFormat,mt,J,ct.normalized,ct.colorSpace);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),Q,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(C,S,k){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(S.depthTexture);nt.__renderTarget=S;let ct=rt?S.depthTexture.image[0]:S.depthTexture.image;(!nt.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),rt?lt(S.depthTexture,0):it(S.depthTexture,0);let mt=nt.__webglTexture,J=Te(S),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=S.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Fi)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,mt,0);else if(S.depthTexture.format===Gi)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",nt)};rt.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=rt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)Ze(S.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ze(S.__webglFramebuffer[0],C,0):Ze(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),li(S.__webglDepthbuffer[rt],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),li(S.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(C,S,k){let rt=n.get(C);S!==void 0&&Pe(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Nn(C)}function Fn(C){let S=C.texture,k=n.get(C),rt=n.get(S);C.addEventListener("dispose",U),D(C);let nt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),ct){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)k.__webglFramebuffer[J][Q]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(mt)for(let J=0,Q=nt.length;J<Q;J++){let ft=n.get(nt[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&_t(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<nt.length;J++){let Q=nt[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ft=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),tt=T(Q.internalFormat,ft,I,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=Te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),li(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),kt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Pe(k.__webglFramebuffer[J][Q],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Pe(k.__webglFramebuffer[J],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,Q=nt.length;J<Q;J++){let ft=nt[J],I=n.get(ft),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,I.__webglTexture),kt(tt,ft),Pe(k.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+J,tt,0),b(ft)&&_(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),kt(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Pe(k.__webglFramebuffer[Q],C,S,i.COLOR_ATTACHMENT0,J,Q);else Pe(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,J,0);b(S)?_(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Nn(C)}function F(C){let S=C.textures;for(let k=0,rt=S.length;k<rt;k++){let nt=S[k];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let ct=w(C),mt=n.get(nt).__webglTexture;e.bindTexture(ct,mt),_(ct),e.unbindTexture()}}}let On=[];function Ee(C){if(C.samples>0){if(_t(C)===!1){let S=C.textures,k=C.width,rt=C.height,nt=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(C),J=S.length>1;if(J)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let I=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,k,rt,0,0,k,rt,nt,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&On.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let I=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Te(C){return Math.min(r.maxSamples,C.samples)}function _t(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Vt(C,S){let k=C.colorSpace,rt=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ho&&k!==Wi&&(ie.getTransfer(k)===ue?(rt!==ti||nt!==Sn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",k)),S}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=bt,this.setTexture2D=it,this.setTexture2DArray=yt,this.setTexture3D=Lt,this.setTextureCube=lt,this.rebindTextures=Un,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=_t,this.dispose=G}function D1(i,t){function e(n,r=Wi){let s,o=ie.getTransfer(r);if(n===Sn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Yh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Kh)return i.RGB;if(n===ti)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Qh)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===$o||n===Yo)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===$l||n===Yl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===jl||n===Kl||n===Ql||n===Zo||n===tc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Jl)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return s.COMPRESSED_R11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return s.COMPRESSED_RG11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ec)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===Jo||n===_c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Se({vertexShader:N1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends pi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new Mu,m={},v=e.getContextAttributes(),b=null,_=null,w=[],T=[],y=new Pt,M=null,D=null,A=new Xe;A.viewport=new ge;let L=new Xe;L.viewport=new ge;let U=[A,L],H=new Fl,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=w[$];return it===void 0&&(it=new Rs,w[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=w[$];return it===void 0&&(it=new Rs,w[$]=it),it.getGripSpace()},this.getHand=function($){let it=w[$];return it===void 0&&(it=new Rs,w[$]=it),it.getHandSpace()};function X($){let it=T.indexOf($.inputSource);if(it===-1)return;let yt=w[it];yt!==void 0&&(yt.update($.inputSource,$.frame,c||o),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",et);for(let $=0;$<w.length;$++){let it=T[$];it!==null&&(T[$]=null,w[$].disconnect(it))}R=null,G=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(b),p=null,f=null,u=null,r=null,_=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",B),r.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Lt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?Gi:Fi,Lt=v.stencil?zr:Kn);let ot={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ot),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Le(f.textureWidth,f.textureHeight,{format:ti,type:Sn,depthTexture:new zi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,yt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Le(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),It.setContext(r),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et($){for(let it=0;it<$.removed.length;it++){let yt=$.removed[it],Lt=T.indexOf(yt);Lt>=0&&(T[Lt]=null,w[Lt].disconnect(yt))}for(let it=0;it<$.added.length;it++){let yt=$.added[it],Lt=T.indexOf(yt);if(Lt===-1){for(let ot=0;ot<w.length;ot++)if(ot>=T.length){T.push(yt),Lt=ot;break}else if(T[ot]===null){T[ot]=yt,Lt=ot;break}if(Lt===-1)break}let lt=w[Lt];lt&&lt.connect(yt)}}function O($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let it=$.near,yt=$.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),H.near=L.near=A.near=it,H.far=L.far=A.far=yt,(R!==H.near||G!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,G=H.far),H.layers.mask=$.layers.mask|6,A.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Lt=$.parent,lt=H.cameras;O(H,Lt);for(let ot=0;ot<lt.length;ot++)O(lt[ot],Lt);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Y($,H,Lt)};function Y($,it,yt){yt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=As*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function($){return m[$]};let K=null;function bt($,it){if(h=it.getViewerPose(c||o),d=it,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Lt=!1;yt.length!==H.cameras.length&&(H.cameras.length=0,Lt=!0);for(let xt=0;xt<yt.length;xt++){let kt=yt[xt],qt=null;if(p!==null)qt=p.getViewport(kt);else{let Oe=u.getViewSubImage(f,kt);qt=Oe.viewport,xt===0&&(t.setRenderTargetTextures(_,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(_))}let Ut=U[xt];Ut===void 0&&(Ut=new Xe,Ut.layers.enable(xt),Ut.viewport=new ge,U[xt]=Ut),Ut.matrix.fromArray(kt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(kt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(qt.x,qt.y,qt.width,qt.height),xt===0&&(H.matrix.copy(Ut.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Lt===!0&&H.cameras.push(Ut)}let lt=r.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let xt=u.getDepthInformation(yt[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,r.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<yt.length;xt++){let kt=yt[xt].camera;if(kt){let qt=m[kt];qt||(qt=new Eo,m[kt]=qt);let Ut=u.getCameraImage(kt);qt.sourceTexture=Ut}}}}for(let yt=0;yt<w.length;yt++){let Lt=T[yt],lt=w[yt];Lt!==null&&lt!==void 0&&lt.update(Lt,it,c||o)}K&&K($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),d=null}let It=new Lp;It.setAnimationLoop(bt),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},F1=new ye,Hp=new Yt;Hp.set(-1,0,0,0,1,0,0,0,1);function O1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,hu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),d(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function B1(i,t,e,n){let r={},s={};function o(v,b){let _=b.program;n.uniformBlockBinding(v,_,r[v.id])}function a(v,b){let _=r[v.id];_===void 0&&(d(v),_=l(v),r[v.id]=_,v.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(v,w);let T=t.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){let b=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=r[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,y=_.length;T<y;T++){let M=_[T];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)h(M[D],T,D,w);else h(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,_,w){if(f(v,b,_,w)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let A=y[D],L=x(A,!0);u(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function f(v,b,_,w){let T=v.value,y=b+"_"+_;if(Array.isArray(T)){w[y]===void 0&&(w[y]=[]);let M=w[y],D=!1;for(let A=0;A<T.length;A++)p(T[A],M,A)===!0&&(D=!0);return D}return p(T,w,y)}function p(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let w=b[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function d(v){let b=v.uniforms,_=0,w=16;for(let y=0,M=b.length;y<M;y++){let D=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,L=D.length;A<L;A++){let U=D[A],H=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(b[y])||Array.isArray(U.value),G=_;for(let B=0,et=H.length;B<et;B++){let O=H[B],Y=x(O,R),K=_%w,bt=K%Y.boundary,It=K+bt;_+=bt,It!==0&&w-It<Y.storage&&(_+=w-It),B===0&&(G=_),_+=Y.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((_-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let T=_%w;return T>0&&(_+=w-T),v.__size=_,v.__cache={},this}function x(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:m}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function k1(){return vi===null&&(vi=new Ml(z1,16,16,dr,ze),vi.name="DFG_LUT",vi.minFilter=xn,vi.magFilter=xn,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Tc=class{constructor(t={}){let{canvas:e=ip(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Sn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=p,g=new Set([Wl,Gl,Hl]),m=new Set([Sn,Kn,zs,zr,kl,Vl]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,T=null,y=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,H=null,R=null,G=null;this._outputColorSpace=Ue;let X=0,B=0,et=null,O=-1,Y=null,K=new ge,bt=new ge,It=null,$=new Ft(0),it=0,yt=e.width,Lt=e.height,lt=1,ot=null,Gt=null,xt=new ge(0,0,yt,Lt),kt=new ge(0,0,yt,Lt),qt=!1,Ut=new ar,Oe=new Sl,Ge=!1,bn=!1,Pe=new ye,li=new P,Ze=new ge,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Fn(){return et===null?lt:1}let F=n;function On(E,N){return e.getContext(E,N)}let Ee,Te,_t,We,Vt,Zt,C,S,k,rt,nt,ct,mt,J,Q,ft,I,tt,Z,dt,at,ht,Nt;try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",St,!1),F===null){let N="webgl2";if(F=On(N,E),F===null)throw On(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(E){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt("WebGLRenderer: "+E.message),E}function ee(){Ee=new j_(F),Ee.init(),at=new D1(F,Ee),Te=new k_(F,Ee,t,at),_t=new I1(F,Ee),Te.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),H=F.createFramebuffer(),R=F.createFramebuffer(),G=F.createFramebuffer(),We=new tb(F),Vt=new x1,Zt=new L1(F,Ee,_t,Vt,Te,at,We),C=new J_(A),S=new nv(F),ht=new B_(F,S),k=new K_(F,S,We,ht),rt=new nb(F,k,S,ht,We),tt=new eb(F,Te,Zt),Q=new V_(Vt),nt=new g1(A,C,Ee,Te,ht,Q),ct=new O1(A,Vt),mt=new y1,J=new E1(Ee),I=new O_(A,C,_t,rt,d,l),ft=new P1(A,rt,Te),Nt=new B1(F,We,Te,_t),Z=new z_(F,Ee,We),dt=new Q_(F,Ee,We),We.programs=nt.programs,A.capabilities=Te,A.extensions=Ee,A.properties=Vt,A.renderLists=mt,A.shadowMap=ft,A.state=_t,A.info=We}x!==Sn&&(D=new rb(x,e.width,e.height,a,r,s));let st=new Su(A,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E!==void 0&&(lt=E,this.setSize(yt,Lt,!1))},this.getSize=function(E){return E.set(yt,Lt)},this.setSize=function(E,N,q=!0){if(st.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=E,Lt=N,e.width=Math.floor(E*lt),e.height=Math.floor(N*lt),q===!0&&(e.style.width=E+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(yt*lt,Lt*lt).floor()},this.setDrawingBufferSize=function(E,N,q){yt=E,Lt=N,lt=q,e.width=Math.floor(E*q),e.height=Math.floor(N*q),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===Sn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,N,q,z){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,N,q,z),_t.viewport(K.copy(xt).multiplyScalar(Fn()).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,N,q,z){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,N,q,z),_t.scissor(bt.copy(kt).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){_t.setScissorTest(qt=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){Gt=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,q=!0){let z=0;if(E){let V=!1;if(et!==null){let gt=et.texture.format;V=g.has(gt)}if(V){let gt=et.texture.type,At=m.has(gt),pt=I.getClearColor(),wt=I.getClearAlpha(),Dt=pt.r,Jt=pt.g,re=pt.b;At?(v[0]=Dt,v[1]=Jt,v[2]=re,v[3]=wt,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Dt,b[1]=Jt,b[2]=re,b[3]=wt,F.clearBufferiv(F.COLOR,0,b))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I.dispose(),mt.dispose(),J.dispose(),Zt.dispose(),Vt.dispose(),C.dispose(),rt.dispose(),k.dispose(),ht.dispose(),Nt.dispose(),nt.dispose(),st.dispose(),st.removeEventListener("sessionstart",vf),st.removeEventListener("sessionend",yf),Sr.stop()};function Ot(E){E.preventDefault(),po("WebGLRenderer: Context Lost."),L=!0}function Qt(){po("WebGLRenderer: Context Restored."),L=!1;let E=We.autoReset,N=ft.enabled,q=ft.autoUpdate,z=ft.needsUpdate,V=ft.type;ee(),We.autoReset=E,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=z,ft.type=V}function St(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){let N=E.target;N.removeEventListener("dispose",xe),Je(N)}function Je(E){Qi(E),Vt.remove(E)}function Qi(E){let N=Vt.get(E).programs;N!==void 0&&(N.forEach(function(q){nt.releaseProgram(q)}),E.isShaderMaterial&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,q,z,V,gt){N===null&&(N=Nn);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=pg(E,N,q,z,V);_t.setMaterial(z,At);let wt=q.index,Dt=1;if(z.wireframe===!0){if(wt=k.getWireframeAttribute(q),wt===void 0)return;Dt=2}let Jt=q.drawRange,re=q.attributes.position,Ct=Jt.start*Dt,se=(Jt.start+Jt.count)*Dt;gt!==null&&(Ct=Math.max(Ct,gt.start*Dt),se=Math.min(se,(gt.start+gt.count)*Dt)),wt!==null?(Ct=Math.max(Ct,0),se=Math.min(se,wt.count)):re!=null&&(Ct=Math.max(Ct,0),se=Math.min(se,re.count));let Ve=se-Ct;if(Ve<0||Ve===1/0)return;ht.setup(V,z,pt,q,wt);let _e,ve=Z;if(wt!==null&&(_e=S.get(wt),ve=dt,ve.setIndex(_e)),V.isMesh)z.wireframe===!0?(_t.setLineWidth(z.wireframeLinewidth*Fn()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(V.isLine){let cn=z.linewidth;cn===void 0&&(cn=1),_t.setLineWidth(cn*Fn()),V.isLineSegments?ve.setMode(F.LINES):V.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else V.isPoints?ve.setMode(F.POINTS):V.isSprite&&ve.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let cn=V._multiDrawStarts,Rt=V._multiDrawCounts,mn=V._multiDrawCount,de=wt?S.get(wt).bytesPerElement:1,wr=Vt.get(z).currentProgram.getUniforms();for(let hn=0;hn<mn;hn++)wr.setValue(F,"_gl_DrawID",hn),ve.render(cn[hn]/de,Rt[hn])}else if(V.isInstancedMesh)ve.renderInstances(Ct,Ve,V.count);else if(q.isInstancedBufferGeometry){let cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,cn);ve.renderInstances(Ct,Ve,Rt)}else ve.render(Ct,Ve)};function xf(E,N,q,z){U!==null&&E.isNodeMaterial&&U.setObject(z,E),Ge===!0&&Q.setState(E,q,!1),E.transparent===!0&&E.side===vn&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Ks(E,N,z),E.side=gi,E.needsUpdate=!0,Ks(E,N,z),E.side=vn):Ks(E,N,z)}this.compile=function(E,N,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,N,q),T=J.get(q),T.init(N),M.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),bn=this.localClippingEnabled,Ge=Q.init(this.clippingPlanes,bn),Ge===!0&&Q.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(T.state.shadowsArray,q,N);let z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let pt=gt[At];xf(pt,q,N,V),z.add(pt)}else xf(gt,q,N,V),z.add(gt)}),T=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(E,N,q=null){let z=this.compile(E,N,q);return new Promise(V=>{function gt(){if(z.forEach(function(At){let wt=Vt.get(At).currentProgram;(wt===void 0||wt.isReady())&&z.delete(At)}),z.size===0){V(E);return}setTimeout(gt,10)}Ee.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Jc=null;function fg(E){Jc&&Jc(E)}function vf(){Sr.stop()}function yf(){Sr.start()}let Sr=new Lp;Sr.setAnimationLoop(fg),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(E){Jc=E,st.setAnimationLoop(E),E===null?Sr.stop():Sr.start()},st.addEventListener("sessionstart",vf),st.addEventListener("sessionend",yf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(E,N);let q=st.enabled===!0&&st.isPresenting===!0,z=D!==null&&(et===null||q)&&D.begin(A,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,et),T=J.get(E,M.length),T.init(N),T.state.textureUnits=Zt.getTextureUnits(),M.push(T),Pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Oe.setFromArrayCamera(N):Ut.setFromProjectionMatrix(Pe,kn,N.reversedDepth),bn=this.localClippingEnabled,Ge=Q.init(this.clippingPlanes,bn),w=mt.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&jc(At,N,-1/0,A.sortObjects)}jc(E,N,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(ot,Gt),Un=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Un&&I.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&Q.beginShadows();let V=T.state.shadowsArray;if(ft.render(V,E,N),Ge===!0&&Q.endShadows(),(z&&D.hasRenderPass())===!1){let At=w.opaque,pt=w.transmissive;if(T.setupLights(),N.isArrayCamera){let wt=N.cameras;if(pt.length>0)for(let Dt=0,Jt=wt.length;Dt<Jt;Dt++){let re=wt[Dt];bf(At,pt,E,re)}Un&&I.render(E);for(let Dt=0,Jt=wt.length;Dt<Jt;Dt++){let re=wt[Dt];_f(w,E,re,re.viewport)}}else pt.length>0&&bf(At,pt,E,N),Un&&I.render(E),_f(w,E,N)}et!==null&&B===0&&(Zt.updateMultisampleRenderTarget(et),Zt.updateRenderTargetMipmap(et)),z&&D.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),ht.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(T=M[M.length-1],Zt.setTextureUnits(T.state.textureUnits),Ge===!0&&Q.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function jc(E,N,q,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let At=N.isArrayCamera?Oe:Ut;if(!E.frustumCulled||E.intersectsFrustum(At)){z&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);let pt=rt.update(E),wt=E.material;wt.visible&&w.push(E,pt,wt,q,Ze.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let At=N.isArrayCamera?Oe:Ut;if(!E.frustumCulled||E.intersectsFrustum(At)){let pt=rt.update(E),wt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ze.copy(pt.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(wt)){let Dt=pt.groups;for(let Jt=0,re=Dt.length;Jt<re;Jt++){let Ct=Dt[Jt],se=wt[Ct.materialIndex];se&&se.visible&&w.push(E,pt,se,q,Ze.z,Ct,N)}}else wt.visible&&w.push(E,pt,wt,q,Ze.z,null,N)}}}let gt=E.children;for(let At=0,pt=gt.length;At<pt;At++)jc(gt[At],N,q,z)}function _f(E,N,q,z){let{opaque:V,transmissive:gt,transparent:At}=E;T.setupLightsView(q),Ge===!0&&Q.setGlobalState(A.clippingPlanes,q),z&&_t.viewport(K.copy(z)),V.length>0&&Pa(V,N,q),gt.length>0&&Pa(gt,N,q),At.length>0&&Pa(At,N,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function bf(E,N,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ct=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Le(1,1,{generateMipmaps:!0,type:Ct?ze:Sn,minFilter:Hi,samples:Math.max(4,Te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let gt=T.state.transmissionRenderTarget[z.id],At=z.viewport||K;gt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let pt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor($),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),Un&&I.render(q);let Jt=A.toneMapping;A.toneMapping=xi;let re=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Ge===!0&&Q.setGlobalState(A.clippingPlanes,z),Pa(E,q,z),Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let se=0,Ve=N.length;se<Ve;se++){let _e=N[se],{object:ve,geometry:cn,material:Rt,group:mn}=_e;if(Rt.side===vn&&ve.layers.test(z.layers)){let de=Rt.side;Rt.side=sn,Rt.needsUpdate=!0,Mf(ve,q,z,cn,Rt,mn),Rt.side=de,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt))}A.setRenderTarget(pt,wt,Dt),A.setClearColor($,it),re!==void 0&&(z.viewport=re),A.toneMapping=Jt}function Pa(E,N,q){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,gt=E.length;V<gt;V++){let At=E[V],{object:pt,geometry:wt,group:Dt}=At,Jt=At.material;Jt.allowOverride===!0&&z!==null&&(Jt=z),pt.layers.test(q.layers)&&Mf(pt,N,q,wt,Jt,Dt)}}function Mf(E,N,q,z,V,gt){U!==null&&V.isNodeMaterial&&U.setObject(E,V),E.onBeforeRender(A,N,q,z,V,gt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,N,q,z,E,gt),V.transparent===!0&&V.side===vn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,A.renderBufferDirect(q,N,z,V,E,gt),V.side=gi,V.needsUpdate=!0,A.renderBufferDirect(q,N,z,V,E,gt),V.side=vn):A.renderBufferDirect(q,N,z,V,E,gt),E.onAfterRender(A,N,q,z,V,gt)}function Sf(E){let N=0;for(let q of E)q.texture!==null&&N++;return N}function Ks(E,N,q){N.isScene!==!0&&(N=Nn);let z=Vt.get(E),V=T.state.lights,gt=T.state.shadowsArray,At=V.state.version,pt=nt.getParameters(E,V.state,gt,N,q,T.state.lightProbeGridArray),wt=nt.getProgramCacheKey(pt),Dt=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=C.get(E.envMap||z.environment,Jt),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",xe),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let re=Dt.get(wt);if(re!==void 0){if(z.currentProgram===re&&z.lightsStateVersion===At)return Ef(E,pt),re}else pt.uniforms=nt.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,pt),E.onBeforeCompile(pt,A),re=nt.acquireProgram(pt,wt),Dt.set(wt,re),z.uniforms=pt.uniforms;let Ct=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),Ef(E,pt),z.needsLights=gg(E),z.lightsStateVersion=At,z.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Sf(T.state.lightProbeGridArray),z.currentProgram=re,z.uniformsList=null,re}function dg(E,N,q,z,V){let gt=Vt.get(E),At=gt.currentProgram.id+","+z+","+V,pt=gt.programVariants.get(At);return pt===void 0?(pt=Ks(E,N,q),gt.programVariants.set(At,pt)):(gt.currentProgram=pt,gt.uniformsList=null,gt.outputColorSpace=z,gt.toneMapping=V),pt}function wf(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ks.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Ef(E,N){let q=Vt.get(E);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function pg(E,N,q,z,V){N.isScene!==!0&&(N=Nn),Zt.resetTextureUnits();let gt=N.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,pt=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ie.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=C.get(z.envMap||At,wt),Jt=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color,_e=xi;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=A.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=ve!==void 0?ve.length:0,Rt=Vt.get(z),mn=T.state.lights;if(Ge===!0&&(bn===!0||E!==Y)){let Ie=E===Y&&z.id===O;Q.setState(z,E,Ie)}let de=!1,wr=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==mn.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Dt||z.fog===!0&&Rt.fog!==gt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Q.numPlanes||Rt.numIntersection!==Q.numIntersection)||Rt.vertexAlphas!==Jt||Rt.vertexTangents!==re||Rt.morphTargets!==Ct||Rt.morphNormals!==se||Rt.morphColors!==Ve||Rt.morphTargetsCount!==cn||Rt.numLightProbeGrids!==Sf(T.state.lightProbeGridArray)?de=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==_e)&&(wr=!0):(de=!0,Rt.__version=z.version);let hn=Rt.currentProgram;(de===!0||wr===!0)&&(hn=wr===!0?dg(z,N,V,pt,_e):Ks(z,N,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,hn,Rt));let Ia=!1,tr=!1,Er=!1,le=hn.getUniforms(),en=Rt.uniforms;if(_t.useProgram(hn.program)&&(Ia=!0,tr=!0,Er=!0),z.id!==O&&(O=z.id,tr=!0),Ia||Y!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(F,"projectionMatrix",E.projectionMatrix),le.setValue(F,"viewMatrix",E.matrixWorldInverse);let je=le.map.cameraPosition;je!==void 0&&je.setValue(F,li.setFromMatrixPosition(E.matrixWorld)),Te.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,tr=!0,Er=!0)}if(Rt.needsLights&&(mn.state.sunShadowMap.length>0&&le.setValue(F,"sunShadowMap",mn.state.sunShadowMap,Zt),mn.state.directionalShadowMap.length>0&&le.setValue(F,"directionalShadowMap",mn.state.directionalShadowMap,Zt),mn.state.spotShadowMap.length>0&&le.setValue(F,"spotShadowMap",mn.state.spotShadowMap,Zt),mn.state.pointShadowMap.length>0&&le.setValue(F,"pointShadowMap",mn.state.pointShadowMap,Zt)),V.isSkinnedMesh){le.setOptional(F,V,"bindMatrix"),le.setOptional(F,V,"bindMatrixInverse");let Ie=V.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),le.setValue(F,"boneTexture",Ie.boneTexture,Zt))}V.isBatchedMesh&&(le.setOptional(F,V,"batchingTexture"),le.setValue(F,"batchingTexture",V._matricesTexture,Zt),le.setOptional(F,V,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",V._indirectTexture,Zt),le.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",V._colorsTexture,Zt));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&tt.update(V,q,hn),(tr||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,le.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=k1()),tr){if(le.setValue(F,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&mg(en,Er),gt&&z.fog===!0&&ct.refreshFogUniforms(en,gt),ct.refreshMaterialUniforms(en,z,lt,Lt,T.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ie=_,je=0;for(let Ai of T.state.lightProbeGridArray)Ai.texture!==null&&(Ie.textures[je]=Ai.texture,Ie.min[je]=Ai.boundingBox.min,Ie.max[je]=Ai.boundingBox.max,Ie.resolution[je]=Ai.resolution,je++);for(let Ai in Ie)Ie[Ai].length=je;en.probesSH.value=Ie.textures,en.probesMin.value=Ie.min,en.probesMax.value=Ie.max,en.probesResolution.value=Ie.resolution}ks.upload(F,wf(Rt),en,Zt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ks.upload(F,wf(Rt),en,Zt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(F,"center",V.center),le.setValue(F,"modelViewMatrix",V.modelViewMatrix),le.setValue(F,"normalMatrix",V.normalMatrix),le.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Ie=z.uniformsGroups;for(let je=0,Ai=Ie.length;je<Ai;je++){let Af=Ie[je];Nt.update(Af,hn),Nt.bind(Af,hn)}}return hn}function mg(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function gg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,N,q){let z=Vt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Vt.get(E.texture).__webglTexture=N,Vt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let q=Vt.get(E);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,q=0){et=E,X=N,B=q;let z=null,V=!1,gt=!1;if(E){let pt=Vt.get(E);if(pt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),K.copy(E.viewport),bt.copy(E.scissor),It=E.scissorTest,_t.viewport(K),_t.scissor(bt),_t.setScissorTest(It),O=-1;return}else if(pt.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Zt.rebindTextures(E,Vt.get(E.texture).__webglTexture,Vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(pt.__boundDepthTexture!==Jt){if(Jt!==null&&Vt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let Dt=Vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?z=Dt[N][q]:z=Dt[N],V=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?z=Vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[q]:z=Dt,K.copy(E.viewport),bt.copy(E.scissor),It=E.scissorTest}else K.copy(xt).multiplyScalar(lt).floor(),bt.copy(kt).multiplyScalar(lt).floor(),It=qt;if(q!==0&&(z=H),_t.bindFramebuffer(F.FRAMEBUFFER,z)&&_t.drawBuffers(E,z),_t.viewport(K),_t.scissor(bt),_t.setScissorTest(It),V){let pt=Vt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,q)}else if(gt){let pt=N;for(let wt=0;wt<E.textures.length;wt++){let Dt=Vt.get(E.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,q,pt)}}else if(E!==null&&q!==0){let pt=Vt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,q)}O=-1};function Tf(E){let N=Vt.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=Te.textureFormatReadable(E.format),N.__typeReadable=Te.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,q,z,V,gt,At,pt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At],Array.isArray(wt)&&(wt=wt[0])),wt){_t.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Dt=E.textures[pt],Jt=Dt.format,re=Dt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Ct=Tf(Dt);if(Ct.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&q>=0&&q<=E.height-V&&F.readPixels(N,q,z,V,at.convert(Jt),at.convert(re),gt)}finally{let Dt=et!==null?Vt.get(et).__webglFramebuffer:null;_t.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,N,q,z,V,gt,At,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=E.width-z&&q>=0&&q<=E.height-V){_t.bindFramebuffer(F.FRAMEBUFFER,wt);let Dt=E.textures[pt],Jt=Dt.format,re=Dt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Ct=Tf(Dt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,se),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),F.readPixels(N,q,z,V,at.convert(Jt),at.convert(re),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ve=et!==null?Vt.get(et).__webglFramebuffer:null;_t.bindFramebuffer(F.FRAMEBUFFER,Ve);let _e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sp(F,_e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(se),F.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,q=0){let z=Math.pow(2,-q),V=Math.floor(E.image.width*z),gt=Math.floor(E.image.height*z),At=N!==null?N.x:0,pt=N!==null?N.y:0;Zt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,At,pt,V,gt),_t.unbindTexture()},this.copyTextureToTexture=function(E,N,q=null,z=null,V=0,gt=0){let At,pt,wt,Dt,Jt,re,Ct,se,Ve,_e=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(q!==null)At=q.max.x-q.min.x,pt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Jt=q.min.y,re=q.isBox3?q.min.z:0;else{let le=Math.pow(2,-V);At=Math.floor(_e.width*le),pt=Math.floor(_e.height*le),E.isDataArrayTexture?wt=_e.depth:E.isData3DTexture?wt=Math.floor(_e.depth*le):wt=1,Dt=0,Jt=0,re=0}z!==null?(Ct=z.x,se=z.y,Ve=z.z):(Ct=0,se=0,Ve=0);let ve=at.convert(N.format),cn=at.convert(N.type),Rt;N.isData3DTexture?(Zt.setTexture3D(N,0),Rt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Zt.setTexture2DArray(N,0),Rt=F.TEXTURE_2D_ARRAY):(Zt.setTexture2D(N,0),Rt=F.TEXTURE_2D),_t.activeTexture(F.TEXTURE0),_t.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),_t.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),_t.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let mn=_t.getParameter(F.UNPACK_ROW_LENGTH),de=_t.getParameter(F.UNPACK_IMAGE_HEIGHT),wr=_t.getParameter(F.UNPACK_SKIP_PIXELS),hn=_t.getParameter(F.UNPACK_SKIP_ROWS),Ia=_t.getParameter(F.UNPACK_SKIP_IMAGES);_t.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),_t.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,re);let tr=E.isDataArrayTexture||E.isData3DTexture,Er=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let le=Vt.get(E),en=Vt.get(N),Xn=Vt.get(le.__renderTarget),Ie=Vt.get(en.__renderTarget);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Xn.__webglFramebuffer),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let je=0;je<wt;je++)tr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,V,re+je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.get(N).__webglTexture,gt,Ve+je)),F.blitFramebuffer(Dt,Jt,Dt+At,Jt+pt,Ct,se,Ct+At,se+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Vt.has(E)){let le=Vt.get(E),en=Vt.get(N);_t.bindFramebuffer(F.READ_FRAMEBUFFER,R),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Xn=0;Xn<wt;Xn++)tr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.__webglTexture,V,re+Xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,le.__webglTexture,V),Er?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,gt,Ve+Xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,gt),V!==0?F.blitFramebuffer(Dt,Jt,Dt+At,Jt+pt,Ct,se,Ct+At,se+pt,F.COLOR_BUFFER_BIT,F.NEAREST):Er?F.copyTexSubImage3D(Rt,gt,Ct,se,Ve+Xn,Dt,Jt,At,pt):F.copyTexSubImage2D(Rt,gt,Ct,se,Dt,Jt,At,pt);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Er?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Rt,gt,Ct,se,Ve,At,pt,wt,ve,cn,_e.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,gt,Ct,se,Ve,At,pt,wt,ve,_e.data):F.texSubImage3D(Rt,gt,Ct,se,Ve,At,pt,wt,ve,cn,_e):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,Ct,se,At,pt,ve,cn,_e.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,Ct,se,_e.width,_e.height,ve,_e.data):F.texSubImage2D(F.TEXTURE_2D,gt,Ct,se,At,pt,ve,cn,_e);_t.pixelStorei(F.UNPACK_ROW_LENGTH,mn),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,wr),_t.pixelStorei(F.UNPACK_SKIP_ROWS,hn),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,Ia),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Rt),_t.unbindTexture()},this.initRenderTarget=function(E){Vt.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){X=0,B=0,et=null,_t.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var V1=(i,t,e)=>[i,t,e],Bt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Ye=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],jt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],qi=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Vr=i=>new P(i[0],i[1],i[2]),wu=i=>[i.x,i.y,i.z],tn=(i,t)=>wu(Vr(i).cross(Vr(t))),mr=i=>Vr(i).length(),Fe=i=>wu(Vr(i).normalize()),$i=(i,t,e)=>Bt(i,jt(Ye(t,i),e)),Eu=(i,t)=>$i(i,t,.5);function Tu(i,t,e=[0,0,0]){let n=Vr(i).sub(Vr(e)).applyAxisAngle(new P(0,0,1),Xi.degToRad(t));return wu(n.add(Vr(e)))}W();function H1(i,t){return i.map(e=>e.kind==="path"||e.kind==="face"?{...e,points:e.points.map(([n,,r])=>[n,t,r])}:e.kind==="ball"?{...e,center:[e.center[0],t,e.center[2]]}:e.kind==="label"||e.kind==="svg"?{...e,at:[e.at[0],t,e.at[2]]}:e)}W();var Gp=1e7,gr=class{constructor(t,e,n){this.state=t;this.width=e;this.height=n;let r=t.azimuth*Math.PI/180,s=t.elevation*Math.PI/180,o=new P(Math.cos(s)*Math.cos(r),Math.cos(s)*Math.sin(r),Math.sin(s));this.toViewer=[o.x,o.y,o.z];let a=t.fov??0;if(a>=179)throw new RangeError("camera.fov must be below 179 degrees");this.perspective=a>0;let l=n/t.scale,c=this.perspective?l/(2*Math.tan(a*Math.PI/360)):1e3;this.near=c*.05,this.lens=this.perspective?new Xe(a,e/n,this.near,c*60):new Wn(-e/2/t.scale,e/2/t.scale,n/2/t.scale,-n/2/t.scale,.1,c*2);let h=new P(0,0,1);Math.abs(o.z)>.999999&&h.set(Math.cos(r),Math.sin(r),0).multiplyScalar(-Math.sign(o.z)),h.applyAxisAngle(o,(t.roll??0)*Math.PI/180);let u=new P(...t.target);this.lens.up.copy(h),this.lens.position.copy(u).addScaledVector(o,c),this.lens.lookAt(u),this.lens.updateMatrixWorld(!0),this.lens.updateProjectionMatrix()}state;width;height;toViewer;lens;near;perspective;toSpec(){let t=this.lens;return{orthographic:!this.perspective,position:[t.position.x,t.position.y,t.position.z],target:[...this.state.target],up:[t.up.x,t.up.y,t.up.z],fov:this.state.fov??0,halfHeight:this.height/this.state.scale/2,near:t.near,far:t.far}}get isPerspective(){return this.perspective}viewDirection(t){if(!this.perspective)return this.toViewer;let e=this.lens.position,n=new P(e.x-t[0],e.y-t[1],e.z-t[2]).normalize();return[n.x,n.y,n.z]}magnification(t){if(!this.perspective)return 1;let e=new P().setFromMatrixColumn(this.lens.matrixWorld,0),n=this.project(t),r=this.project([t[0]+e.x,t[1]+e.y,t[2]+e.z]),s=Math.hypot(r.x-n.x,r.y-n.y)/this.state.scale;return Number.isFinite(s)&&s<1e4?s:0}project(t){let e=qi(Ye(t,this.state.target),this.toViewer),n=new P(t[0],t[1],t[2]);return this.perspective&&n.clone().applyMatrix4(this.lens.matrixWorldInverse).z>-this.near?{x:Gp,y:Gp,depth:e}:(n.project(this.lens),{x:this.width/2+n.x*this.width/2,y:this.height/2-n.y*this.height/2,depth:e})}};W();var Wp=()=>({opacity:1,progress:1,offset:[0,0,0],angle:0,param:0}),De=class{state=Wp();pivot=[0,0,0];sounds=[];reset(){this.state=Wp()}place(t){return Bt(Tu(t,this.state.angle,this.pivot),this.state.offset)}},ce=class extends De{constructor(e){super();this.build=e}build;primitives(e){return this.build(this.state.param,e)}};function G1(i,t,e={}){return i.sounds.push({name:t,...e}),i}W();var Xp=["grass","dirt","stone","sand","water","log","leaves","planks","coal"],na=["grass_top","grass_side","dirt","stone","sand","water","log_top","log_side","leaves","planks","coal"];function qp(i){switch(i){case"grass":return{top:"grass_top",bottom:"dirt",side:"grass_side"};case"log":return{top:"log_top",bottom:"log_top",side:"log_side"};case"coal":return{top:"coal",bottom:"coal",side:"coal"};default:return{top:i,bottom:i,side:i}}}W();W();var he=i=>Xi.clamp(i,0,1),Ne=(i,t,e)=>Xi.lerp(i,t,e),ae=i=>Xi.smoothstep(i,0,1),be=i=>i*Math.PI/180;var Au=(i,t=1.5)=>({duration:t,introduces:i,apply:e=>{i.state.progress=ae(e)}}),W1=(i,t=.8)=>({duration:t,introduces:i,apply:e=>{i.state.opacity=ae(e)}}),Cu=(i,t=.8)=>({duration:t,apply:e=>{i.state.opacity*=1-ae(e)}}),X1=(i,t,e=1)=>({duration:e,apply:n=>{i.state.offset=Bt(i.state.offset,jt(t,ae(n)))}}),q1=(i,t,e=2)=>({duration:e,apply:n=>{i.state.angle+=t*ae(n)}}),$1=(i,t=4,e=0)=>({duration:t,apply:(n,r)=>{r.azimuth+=i*ae(n),r.elevation+=e*ae(n)}}),Y1=(i,t=1)=>({duration:t,apply:(e,n)=>{n.scale*=1+(i-1)*ae(e)}}),Z1=(i,t=2)=>({duration:t,apply:(e,n)=>{n.fov=(n.fov??0)*(1-ae(e))+i*ae(e)}}),J1=(i,t=1)=>({duration:t,apply:(e,n)=>{n.roll=(n.roll??0)+i*ae(e)}}),Ru=(i,t,e,n)=>({duration:n,apply:r=>{i.state.param=t+(e-t)*r}}),j1=(i,t=1)=>({duration:t,introduces:i,typing:i,apply:e=>{i.state.progress=e}}),K1=(i=.6,t=16)=>({duration:i,apply:(e,n)=>{n.blur=t*ae(e)}}),Q1=(i=.8,t=16)=>({duration:i,apply:(e,n)=>{n.blur=t*(1-ae(e))}}),ia=i=>({duration:0,apply:(t,e)=>{Object.assign(e,i)}});W();W();var xr="'OpenScene Mono', 'DejaVu Sans Mono', Menlo, Consolas, monospace",vr=.602;function En(i,t){return t==="color"?i:i.toLowerCase()==="#94a3b8"?"#8c8c8c":"#ffffff"}var Hs=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function $p(i,t){if(t>=1)return i;let e=i.slice(1).map((s,o)=>mr(Ye(s,i[o]))),n=e.reduce((s,o)=>s+o,0)*t,r=[i[0]];for(let s=0;s<e.length&&n>0;s++){let o=e[s];r.push(o<=n?i[s+1]:$i(i[s],i[s+1],n/o)),n-=o}return r}W();W();var ei=class{constructor(t,e){this.key=t;this.spec=e}key;spec};var tM="#1b1a18";function eM(i,t,e){let n=Math.abs(e[2])>.999?[1,0,0]:[0,0,1],r=Fe(tn(n,e)),s=tn(e,r);return Array.from({length:49},(o,a)=>{let l=a/48*2*Math.PI;return Bt(i,Bt(jt(r,t*Math.cos(l)),jt(s,t*Math.sin(l))))})}function nM(i,t){if(!i?.image)return i;let{image:e,...n}=i;if(!(e instanceof ei))throw new TypeError("material.image must be made with textureImage()");return t[e.key]=e.spec,{...n,image:e.key}}function Yp(i,t,e){let n=[],r=[],s="",o={},a=i.map(h=>h.primitives(t)),l=a.some(h=>h.some(u=>u.kind==="mesh"&&(u.edges||u.occlude)||u.kind==="face"&&u.occlude)),c=e==="mono";return i.forEach((h,u)=>{let{opacity:f,progress:p}=h.state;f<=0||p<=0||a[u].forEach((d,x)=>{let g=`${u}.${x}`;switch(d.kind){case"path":{let m=$p(d.points.map(v=>h.place(v)),p);if(m.length<2)return;n.push({type:"line",id:g,points:m,color:d.keepColor?d.color:En(d.color,e),width:d.width??2.5,opacity:(d.opacity??1)*f,dashed:!!d.dashed,arrow:!!d.arrow,depthTest:d.autoHide!==!1,hiddenDashed:l&&d.autoHide!==!1&&!d.dashed});return}case"tube":{let m=d.points.map(b=>h.place(b)),v=typeof d.radii=="number"?m.map(()=>d.radii):d.radii;if(m.length<2||v.length!==m.length)throw new RangeError("tube needs at least two points and one radius for each");n.push({type:"tube",id:g,points:m,radii:v,color:d.keepColor?d.color:En(d.color,e),opacity:(d.opacity??1)*f});return}case"svg":{let[m,v]=d.screen??[0,0],b=d.scale;if(!d.screen){let w=h.place(d.at),T=t.project(w);if(T.x>1e6)return;[m,v]=[T.x,T.y],b*=t.magnification(w)}let _=d.keepColor?d.color:En(d.color,e);s+=`<g transform="translate(${m.toFixed(2)} ${v.toFixed(2)}) scale(${b})" color="${_}" fill="${_}" stroke="${_}" stroke-width="0" opacity="${(d.opacity??1)*f}">${d.body}</g>`;return}case"sprite":{let m=typeof d.size=="number"?[d.size,d.size]:d.size;n.push({type:"sprite",id:g,position:h.place(d.at),size:m,rotation:d.rotation??0,texture:d.texture,color:d.keepColor?d.color:En(d.color,e),opacity:(d.opacity??1)*f,intensity:d.intensity??1,additive:!!d.additive,flat:!!d.flat,depthTest:d.depthTest!==!1});return}case"ribbon":{if(d.left.length!==d.right.length)throw new RangeError("ribbon needs the same number of points on both sides");if(d.left.length<2)return;n.push({type:"ribbon",id:g,left:d.left.map(m=>h.place(m)),right:d.right.map(m=>h.place(m)),alphas:d.alphas??d.left.map(()=>1),color:d.keepColor?d.color:En(d.color,e),opacity:(d.opacity??1)*f,intensity:d.intensity??1,additive:!!d.additive,depthTest:d.depthTest!==!1});return}case"face":{let m=d.points.map(v=>h.place(v));n.push({type:"mesh",id:g,geometry:{kind:"polygon",points:m},position:[0,0,0],color:d.keepColor?d.color:En(d.color,e),opacity:d.opacity*f*p*(c&&!d.keepColor?.4:1),shading:"flat",occlude:d.occlude});return}case"ball":{let m=h.place(d.center),v=d.radius*p,b=(d.opacity??1)*f,_=c&&!d.keepColor,w=_&&!d.solid;n.push({type:"mesh",id:g,geometry:{kind:"sphere",radius:v},position:m,color:w?tM:_?"#ffffff":d.color,opacity:b,shading:_&&d.solid?"flat":"lit"}),w&&n.push({type:"line",id:`${g}r`,points:eM(m,v,t.viewDirection(m)),color:"#ffffff",width:2,opacity:b,depthTest:!1});return}case"mesh":{let m=d.keepColor?d.color:En(d.color,e);n.push({type:"mesh",id:g,geometry:d.geometry,position:h.place(d.at),rotation:[d.rotation?.[0]??0,d.rotation?.[1]??0,(d.rotation?.[2]??0)+h.state.angle*Math.PI/180],scale:d.scale,color:m,opacity:(d.opacity??1)*f,shading:d.shading??"lit",occlude:d.occlude,material:nM(d.material,o),edges:d.edges&&{color:d.keepColor?d.edges.color:En(d.edges.color,e),width:d.edges.width??2.5,hiddenOpacity:d.edges.hiddenOpacity??.5}});return}case"voxels":{n.push({type:"voxels",id:g,blocks:d.blocks,position:h.place(d.at),size:d.size??1,opacity:(d.opacity??1)*f});return}case"label":{let m=Array.from(d.text.normalize("NFC")),v=d.fixed?m.length:Math.floor(m.length*p+1e-6);if(v===0)return;let b=h.place(d.at),_=t.project(b);if(_.x>1e6)return;let w=(d.size??24)*t.magnification(b);r.push({id:g,size:w,opacity:(d.opacity??1)*f,x:_.x+(d.dx??0)-m.length*w*vr/2,y:_.y+(d.dy??0),text:m.slice(0,v).join(""),color:d.keepColor?d.color:En(d.color,e)});return}}})}),{nodes:n,texts:r,svg:s,images:o}}W();W();var ra=48e3,pe=2*Math.PI;function iM(i){let t=Math.abs(Math.floor(i))%2147483646+1;return()=>(t=t*48271%2147483647)/2147483647}function zt(i,t,e,n=.707){let r=new Float32Array(i.length),s=0,o=0,a=0,l=0,c=0,h=0,u=0,f=0,p=0;for(let d=0;d<i.length;d++){if(d===0||typeof e=="function"&&d%64===0){let m=typeof e=="function"?e(d/48e3):e,v=pe*Math.min(m,48e3*.45)/48e3,b=Math.cos(v),_=Math.sin(v)/(2*n),w=1+_;t==="lowpass"?[c,h,u]=[(1-b)/2,1-b,(1-b)/2]:t==="highpass"?[c,h,u]=[(1+b)/2,-(1+b),(1+b)/2]:[c,h,u]=[_,0,-_],c/=w,h/=w,u/=w,f=-2*b/w,p=(1-_)/w}let x=i[d],g=c*x+h*s+u*o-f*a-p*l;o=s,s=x,l=a,a=g,r[d]=g}return r}var ni=i=>new Float32Array(Math.max(1,Math.round(i*48e3)));function Ln(i,t){let e=ni(i);for(let n=0;n<e.length;n++)e[n]=t(n/48e3);return e}var Re=(i,t)=>Ln(i,()=>t()*2-1);function Ht(i,t,e,n=1){let r=Math.round(e*48e3);for(let s=Math.max(0,-r);s<t.length&&r+s<i.length;s++)i[r+s]+=t[s]*n}function Et(i,t){let e=0;for(let n of i)e=Math.max(e,Math.abs(n));if(e>0)for(let n=0;n<i.length;n++)i[n]*=t/e;return i}function fe(i,t,e,n,r=.002){let s=0;return Ln(i,o=>(s+=pe*(t+(e-t)*Math.min(1,o/i))/48e3,Math.sin(s)*Math.min(1,o/r)*Math.exp(-o*n)))}function Hr(i,t,e,n){let r=i.length/48e3;for(let s=0;s<Math.round(r*t);s++){let[o,a]=n();Ht(i,o,e()*r,a)}}var we=(i,t,e)=>Ln(i,n=>(e()*2-1)*Math.exp(-n*t));function rM(i,t){let e=Et(zt(Re(i,t),"bandpass",n=>1100+300*Math.sin(n*1.7)+200*Math.sin(n*4.3),.8),.22);return Hr(e,28,t,()=>{let n=350+900*t();return[fe(.02+.05*t(),n,n*1.8,40,.006),.05+.1*t()]}),e}function sM(i,t){let e=s=>Math.pow(.5-.5*Math.cos(pe*s/6.5+.9),2),n=Et(zt(Re(i,t),"lowpass",s=>250+1300*e(s)),.5),r=Et(zt(Re(i,t),"highpass",2500),.12);return Ln(i,s=>{let o=Math.min(n.length-1,Math.round(s*48e3));return n[o]*(.2+.8*e(s))+r[o]*e(s-.7)})}function oM(i,t){let e=Et(zt(zt(Re(i,t),"highpass",900),"lowpass",7e3),.2);return Hr(e,60,t,()=>[we(.012,400,t),.05+.12*t()]),e}function aM(i,t){let e=r=>.5+.3*Math.sin(r*.9)+.2*Math.sin(r*2.3+1),n=Et(zt(Re(i,t),"bandpass",r=>250+500*e(r),2.5),.4);for(let r=0;r<n.length;r++)n[r]*=.35+.65*e(r/48e3);return n}function lM(i,t){let e=Et(zt(Re(i,t),"lowpass",220),.2);return Hr(e,14,t,()=>[zt(we(.02,250,t),"highpass",1500),.1+.35*t()**3]),e}function cM(i,t){let e=ni(i);return Hr(e,1.1,t,()=>{let n=ni(.5),r=2400+1800*t(),s=2+Math.floor(t()*4);for(let o=0;o<s;o++)Ht(n,fe(.07,r,r*(.8+.5*t()),25,.015),o*.09);return[n,.08+.12*t()]}),e}function hM(i){return Ln(i,t=>{let e=.65+.35*Math.sin(pe*t/9);return .11*e*Math.sin(pe*55*t)+.07*Math.sin(pe*82.6*t)+.04*(1-e)*Math.sin(pe*220.7*t)+.025*e*Math.sin(pe*329.2*t)})}function uM(i,t){let e=Et(zt(Re(i,t),"bandpass",s=>1800+2400*(s/i),1.6),.32),n=1;for(let s=0;s<e.length;s++)s%240===0&&(n=.45+.55*t()),e[s]*=n;let r=0;for(let s=0;s<e.length;s++)r+=pe*(260+260*(s/e.length))/48e3,e[s]+=.07*Math.sin(r);return e}function fM(i,t){let e=o=>Math.sin(Math.PI*Math.min(1,Math.max(0,o/i))),n=zt(Re(i,t),"bandpass",o=>2200+1800*e(o),2);Et(n,.13);for(let o=0;o<n.length;o++)n[o]*=e(o/48e3);let r=(o,a)=>{let l=Et(zt(we(.012,520,t),"bandpass",a,3),1);return Ht(l,fe(.012,a*1.45,a*1.4,420,5e-4),0,.5),Et(l,o)},s=Math.max(0,i-.09);for(let o=.01;o<s;o+=1/(22+48*e(o)))Ht(n,r(.2+.14*t(),2700+500*t()),o);return Ht(n,fe(Math.min(i,.5),520,760,7,.03),0,.05),Ht(n,r(.55,1500),s),Ht(n,fe(.08,190,110,55,.001),s,.3),n}function dM(i,t){let e=s=>Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,s/i))),.5),n=Et(zt(zt(Re(i,t),"highpass",1400),"lowpass",6500),.09);for(let s=0;s<n.length;s++)n[s]*=.25+.75*e(s/48e3);for(let s=.02;s<i-.04;s+=1/(60+75*e(s))*(.85+.3*t())){let o=zt(we(.006,900,t),"bandpass",1900+500*t(),2.2);Ht(n,Et(o,.11+.07*t()),s)}let r=s=>Et(zt(we(.025,260,t),"lowpass",1800),s);return Ht(n,r(.3),0),Ht(n,r(.22),Math.max(0,i-.035)),n}function pM(i,t){let e=l=>Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,l/i))),.4),n=zt(zt(Re(i,t),"highpass",900),"lowpass",l=>3200+1600*e(l)),r=zt(Re(i,t),"bandpass",5200,1.2),s=1,o=1,a=160;for(let l=0;l<n.length;l++){l%a===0&&(s=o,o=.35+.65*t());let c=s+(o-s)*(l%a/a);n[l]=(n[l]+.35*r[l])*c*(.3+.7*e(l/48e3))}return Et(n,.3),Ht(n,Et(zt(we(.02,300,t),"lowpass",2200),.14),0),n}function mM(i){let t=ni(.06);return Ht(t,zt(we(.02,420,i),"bandpass",2500+2e3*i(),1.2),0,.9),Ht(t,fe(.04,220+60*i(),140,110,.001),.002,.25),Et(t,.3+.08*i())}function gM(i){let t=fe(1.2,130,55,4.5);return Ht(t,zt(we(.08,60,i),"lowpass",900),0,.8),Et(t,.8)}function xM(){let i=ni(3.5),t=[[1,1,1.1],[2.02,.6,1.5],[2.76,.45,1.9],[3.9,.25,2.6],[5.4,.18,3.5]];for(let[e,n,r]of t)Ht(i,fe(3.5,174*e,173*e,r,.004),0,n);return Et(i,.6)}function vM(i){let t=Et(zt(we(2,3,i),"lowpass",e=>120+2500*Math.exp(-e*9)),.9);return Ht(t,fe(1,70,32,4),0,.7),Et(t,.85)}function yM(i){let t=zt(Re(4,i),"lowpass",e=>90+700*Math.exp(-e*2));for(let e=0;e<t.length;e++){let n=e/48e3;t[e]*=Math.min(1,n/.05)*Math.exp(-n*.8)*(.6+.4*Math.abs(Math.sin(n*7.3)*Math.sin(n*3.1)))}return Et(t,.8)}function _M(i){let t=zt(we(.7,30,i),"highpass",3e3);for(let e of[2093,3322,4435,5919])Ht(t,fe(.7,e,e*.995,7),0,.3);return Et(t,.45)}function bM(i){let t=Et(zt(we(1.1,4.5,i),"lowpass",e=>600+4e3*Math.exp(-e*5)),.6);for(let e=0;e<12;e++)Ht(t,fe(.06,400+600*i(),1500,40,.006),.15+.6*i(),.12);return t}function MM(i){let t=Et(zt(Re(.8,i),"bandpass",e=>300+2600*Math.sin(Math.PI*e/.8),1.5),.5);for(let e=0;e<t.length;e++)t[e]*=Math.sin(Math.PI*e/t.length)**2;return t}function SM(){let i=fe(1.2,880,880,4);return Ht(i,fe(1.2,1760,1760,6),0,.35),Et(i,.35)}function wM(i){let t=Et(zt(we(.14,60,i),"highpass",500),.8);return Ht(t,Et(zt(we(.7,9,i),"lowpass",900),.25),.02),Et(t,.6)}function EM(i){let t=Et(zt(we(2.6,2.6,i),"lowpass",e=>70+2200*Math.exp(-e*6)),.9);Ht(t,fe(1.8,58,24,2.6),0,.8);for(let e=0;e<14;e++)Ht(t,Et(zt(we(.05,120,i),"bandpass",700+2500*i(),1.5),.12),.25+1.5*i());return Et(t,.9)}function TM(i){let t=zt(Re(2.2,i),"bandpass",e=>500+2500*Math.min(1,e/.8),.9);for(let e=0;e<t.length;e++){let n=e/48e3;t[e]*=Math.min(1,n/.25)*Math.exp(-Math.max(0,n-.5)*1.8)*(.7+.3*i())}return Et(t,.6)}function AM(i){let n=ni(1.7);for(let s=0;s<16;s++){let o=105+120*i(),a=.12*i(),l=4+3*i(),c=0;for(let h=0;h<n.length;h++){let u=h/48e3-a;if(u<0||u>1.7-.1)continue;let f=Math.min(1,u/.12)*Math.min(1,(1.7-.1-u)/.45);c+=pe*o*(1.18-.28*Math.min(1,u/.5)+.02*Math.sin(pe*l*u))/48e3;let p=0;for(let d=1;d<=10;d++)p+=Math.sin(d*c)/d;n[h]+=p*f*.12}}let r=zt(n,"bandpass",780,1.1);return Ht(r,zt(n,"bandpass",1250,1.4),0,.7),Ht(r,Et(zt(Re(1.7,i),"bandpass",1800,.8),.08),0),Et(r,.7)}function CM(i,t){let e=Ln(i,n=>(.65+.35*Math.sin(pe*26*n))*(Math.sin(pe*62*n)+.5*Math.sin(pe*124*n)+.3*Math.sin(pe*186*n+1)));return Ht(e,Et(zt(Re(i,t),"lowpass",500),.5),0,.6),Et(e,.35)}function RM(){let i=ni(1.4);return Ht(i,fe(1.2,784,784,4.5),0,.8),Ht(i,fe(1.2,1175,1175,4),.14),Ht(i,fe(1.2,2349,2349,7),.14,.25),Et(i,.35)}function PM(i){let t=zt(Re(.22,i),"bandpass",e=>1500+5e3*(e/.22),1.2);for(let e=0;e<t.length;e++)t[e]*=Math.sin(Math.PI*e/t.length)**.6;return Et(t,.35)}function IM(i){let t=Et(zt(we(.05,180,i),"highpass",1200),.5);return Ht(t,fe(.08,2400,1800,70,.001),0,.4),Et(t,.4)}function LM(i){let t=fe(.4,150,55,13,.001);return Ht(t,Et(zt(we(.12,50,i),"lowpass",900),.5),0),Et(t,.7)}function DM(){let i=0,t=Ln(1.1,e=>(i+=pe*(190+140*Math.sin(pe*8*e)*Math.exp(-e*3)+60*Math.exp(-e*6))/48e3,(Math.sin(i)+.35*Math.sin(2*i))*Math.min(1,e/.004)*Math.exp(-e*3.2)));return Et(t,.45)}function NM(i,t){let e=Ln(i,n=>.5*Math.sin(pe*100*n)+.3*Math.sin(pe*200*n)+.15*Math.sin(pe*300*n+1)+.05*Math.sin(pe*50*n));return Ht(e,Et(zt(Re(i,t),"highpass",3500),.1),0),Et(e,.22)}function UM(i){let t=Et(zt(we(.1,90,i),"highpass",3e3),.6);for(let e=0;e<4;e++)Ht(t,Et(zt(we(.015,400,i),"highpass",4e3),.4),.02+.12*i());return Ht(t,fe(.06,5200,3e3,60,5e-4),0,.3),Et(t,.5)}function FM(i,t){let e=Et(zt(Re(i,t),"highpass",4e3),.06);return Hr(e,90,t,()=>{let n=1800+3200*t();return[fe(.03,n,n*1.5,70,.002),.04+.1*t()]}),e}function OM(){let i=fe(.3,900,1600,22,.002);return Ht(i,fe(.35,450,800,14,.002),.02,.35),Et(i,.35)}function BM(i){let t=zt(Re(1.6,i),"lowpass",e=>1800*Math.exp(-e*2.2)+250);for(let e=0;e<t.length;e++){let n=e/48e3;t[e]*=Math.min(1,n/.06)*Math.exp(-n*2.2)}return Ht(t,fe(.6,90,45,6),0,.5),Et(t,.6)}function zM(i){let t=ni(i),e=60/72;for(let n=0;n<i;n+=e)Ht(t,fe(.22,62,40,16,.006),n),Ht(t,fe(.2,52,36,18,.006),n+.3,.7);return Et(t,.55)}function kM(i){let t=fe(.14,560,170,32,.001);return Ht(t,Et(zt(we(.02,200,i),"bandpass",1500,1),.3),0),Et(t,.4)}function VM(i,t){let e=Ln(i,n=>{let r=(o,a)=>Math.max(0,Math.sin(pe*o*n+a))**3,s=(o,a)=>Math.sin(pe*o*n+a)>.2?1:0;return .12*Math.sin(pe*4300*n)*r(28,0)*s(2.2,0)+.1*Math.sin(pe*5100*n)*r(32,1)*s(1.7,2)});return Hr(e,.7,t,()=>{let n=180+90*t(),r=fe(.22,n*1.4,n,9,.01);for(let s=0;s<r.length;s++)r[s]*=.6+.4*Math.sin(pe*45*(s/48e3));return[r,.25]}),e}function HM(i){let t=zt(Re(.45,i),"bandpass",e=>1800+2500*Math.sin(Math.PI*e/.45),.9);for(let e=0;e<t.length;e++){let n=e/48e3;t[e]*=Math.min(1,n/.05)*Math.exp(-Math.max(0,n-.15)*7)*(.7+.3*i())}return Et(t,.35)}function GM(i,t){let e=ni(i),n=.62;for(let r=0;r<i;r+=n)for(let[s,o]of[[0,.9],[.16,.7],[.3,1]]){let a=fe(.1,240,110,45,.001);Ht(a,Et(zt(we(.05,120,t),"lowpass",1800),.4),0),Ht(e,a,r+s,.6*o)}return Et(e,.5)}function WM(){let i=0,t=Ln(1.9,e=>{i+=pe*(196+6*Math.min(1,e/.3))/48e3;let n=0;for(let r=1;r<=8;r++)n+=Math.sin(r*i)/r;return n*Math.min(1,e/.15)*Math.min(1,(1.9-e)/.4)});return Et(zt(t,"lowpass",1100),.5)}function XM(i,t){let e=Et(zt(Re(i,t),"bandpass",3200,.7),.05);return Hr(e,14,t,()=>[zt(we(.04+.05*t(),90,t),"bandpass",2500+2500*t(),.8),.15+.35*t()]),e}function qM(i){let t=fe(.35,110,48,16,.001);return Ht(t,Et(zt(we(.06,90,i),"lowpass",2500),.6),0),Ht(t,Et(zt(we(.02,300,i),"highpass",2500),.2),0),Et(t,.75)}function Jp(i,t){let e=Et(zt(we(.03,220,t),"bandpass",i,3),.6);return Ht(e,fe(.05,i,i*.9,90,5e-4),0,.5),e}function Zp(i,t){let e=ni(i);for(let n=0,r=0;r<i;n++,r+=.5)Ht(e,Jp(n%2?1700:2200,t),r);return Et(e,.6)}function $M(i){return Et(Jp(2200,i),.6)}function YM(i){let e=o=>Math.min(1,o/.7)*Math.exp(-Math.max(0,o-1.2)*1.1),n=0,r=Ln(3.2,o=>(n+=pe*(52+170*Math.exp(-o*1.1))/48e3,(Math.sin(n)+.4*Math.sin(2*n+.6))*e(o))),s=zt(Re(3.2,i),"lowpass",o=>500*Math.exp(-o*.6)+120);for(let o=0;o<s.length;o++)s[o]*=e(o/48e3);return Ht(r,Et(s,.35),0),Et(r,.5)}function ZM(i){let t=ni(1.8);for(let e=0;e<9;e++){let n=1800+2600*i();Ht(t,fe(.5,n,n*1.01,14+6*i(),.004),i()*1.3,.35+.65*i())}return Et(t,.28)}function JM(i){let e=s=>s<2.4?(s/2.4)**2:Math.exp(-(s-2.4)*4),n=Ln(3.4,s=>{let o=0;for(let[a,l]of[[110,1],[165,.7],[220,.5],[330.6,.3]])o+=l*Math.sin(pe*a*s);return o*e(s)}),r=zt(Re(3.4,i),"bandpass",s=>300+900*Math.min(1,s/2.4),.9);for(let s=0;s<r.length;s++)r[s]*=e(s/48e3);return Ht(n,Et(r,.25),0),Et(n,.4)}function jM(){let t=0,e=Ln(2.2+.5,n=>{if(n<2.2){let r=n/2.2;return t+=pe*(45+330*r**3)/48e3,Math.sin(t)*(.05+.95*r**1.5)}return t+=pe*300/48e3,Math.sin(t)*Math.exp(-(n-2.2)*9)});return Et(e,.5)}var Rc={stream:rM,waves:sM,rain:oM,wind:aM,fire:lM,birds:cM,space:hM,draw:uM,tape:fM,correction:dM,pencil:pM,engine:CM,hum:NM,fizz:FM,heartbeat:zM,night:VM,gallop:GM,rustle:XM,clock:Zp,tick:Zp},Pu={key:mM,click:$M,drum:gM,gong:xM,cannon:vM,thunder:yM,sword:_M,splash:bM,whoosh:MM,ping:SM,rifle:wM,explosion:EM,rocket:TM,shout:AM,correct:RM,strike:PM,snap:IM,thud:LM,spring:DM,spark:UM,drip:OM,ignite:BM,pop:kM,page:HM,horn:WM,stamp:qM,warp:YM,twinkle:ZM,swell:JM,chirp:jM},yr=[...Object.keys(Rc),...Object.keys(Pu)],Iu=i=>i in Rc,Gs=i=>i==="tick"?"clock":i;function Ws(i,t=4,e=1){let n=iM(e*7919+13);if(i in Rc)return Rc[i](t,n);if(i in Pu)return Pu[i](n);throw new Error(`Unknown sound "${i}". Available: ${yr.join(", ")}`)}function jp(i,t,e=t){let n=r=>Math.min(Math.round(r*48e3),Math.floor(i.length/2));for(let r=0,s=n(t);r<s;r++)i[r]*=r/s;for(let r=0,s=n(e);r<s;r++)i[i.length-1-r]*=r/s}function Kp(i,t){let e=new Map;for(let r of t){if(!Iu(r.name)||r.start>=i)continue;let s=Gs(r.name);e.set(s,[...e.get(s)??[],r])}let n=[];for(let[r,s]of e){s.sort((l,c)=>l.start-c.start);let o=s.findIndex(l=>l.duration===void 0),a=r==="clock"?' For a single tick use "click".':"";o>=0&&o<s.length-1?n.push(`"${s[o].name}" at ${s[o].start.toFixed(2)}s has no duration, so it plays until the end and piles up with the next one at ${s[o+1].start.toFixed(2)}s. Give each a duration.${a}`):o>=0&&s[o].name==="tick"&&n.push(`"tick" at ${s[o].start.toFixed(2)}s is a running clock and plays until the end. Give it a duration, or call it "clock" if that is what you want.${a}`)}return n}function KM(i,t){if(t===1||!(t>0))return i;let e=new Float32Array(Math.floor(i.length/t));for(let n=0;n<e.length;n++){let r=n*t,s=Math.floor(r);e[n]=i[s]+((i[s+1]??0)-i[s])*(r-s)}return e}function Qp(i,t,e,n){let r=new Float32Array(Math.round(i*48e3));t.forEach((a,l)=>{let c=Math.min(i,a.start+(a.duration??i));if(!(c<=a.start))if(Iu(a.name)){let h=Ws(a.name,c-a.start,l+1);Gs(a.name)==="clock"?jp(h,0,.012):jp(h,["draw","tape","correction","pencil"].includes(a.name)?.012:.8),Ht(r,h,a.start,a.volume??1)}else{let h=KM(Ws(a.name,0,l+1),a.pitch??1),u=a.every&&a.every>0?a.every:1/0;for(let f=a.start;f<c;f+=u)Ht(r,h,f,a.volume??1)}});let s=Array.from({length:8},(a,l)=>Ws("key",0,l+1)),o=-1;return[...e].sort((a,l)=>a-l).forEach((a,l)=>{a-o<.025||a>=i||(o=a,Ht(r,s[(l*5+3)%s.length],a,n))}),r}var sa=class{width;height;fps;background;baseCamera;theme;glow;pixelRatio;typingSpeed;captionMargin;captionSize;titleSize;objects=new Map;overlays=[];timeline=[];captions=[];tracks=[];cues=[];keyVolume;muted;cursor=0;environmentAt;postAt;blur;samples;constructor(t={}){for(let e of["width","height","fps","pixelRatio"]){let n=t[e];if(n!==void 0&&!(n>0&&Number.isFinite(n)))throw new RangeError(`new Scene(): ${e} must be a positive number, got ${n}`)}this.width=t.width??1280,this.height=t.height??720,this.fps=t.fps??30,this.theme=t.theme??"mono",this.background=t.background??(this.theme==="mono"?"#000000":"#0f172a"),this.glow=t.glow??0,this.pixelRatio=t.pixelRatio??1,this.typingSpeed=t.typingSpeed??30,this.captionMargin=t.captionMargin??32,this.captionSize=t.captionSize??23,this.titleSize=t.titleSize??32,this.samples=t.samples,this.muted=new Set(t.mute??[]);for(let e of this.muted)if(e!=="typing"&&!yr.includes(e))throw new Error(`mute: unknown sound "${e}". Available: ${yr.join(", ")}, typing`);this.keyVolume=this.muted.has("typing")?0:t.typingSound===!0?1:t.typingSound||0,this.baseCamera={azimuth:25,elevation:20,scale:100,target:[0,0,0],...t.camera}}get duration(){return this.cursor}add(...t){for(let e of t)this.objects.has(e)||this.objects.set(e,{from:this.cursor,until:1/0});return this}play(...t){for(let e of t)e.introduces&&this.add(e.introduces),this.timeline.push({start:this.cursor,animation:e});return this.cursor+=Math.max(0,...t.map(e=>e.duration)),this}start(t){return t.introduces&&this.add(t.introduces),this.timeline.push({start:this.cursor,animation:t}),this}at(t){if(!Number.isFinite(t)||t<0)throw new RangeError(`at(): time must be a non-negative number, got ${t}`);return t<this.cursor-1e-6?(console.warn(`openscene: at(${t}) is before the script clock (${this.cursor.toFixed(2)}s); the commands after it start at ${this.cursor.toFixed(2)}s. Put them in time order, or use schedule().`),this):(this.cursor=t,this)}wait(t=1){if(!(t>=-1e-6&&Number.isFinite(t)))throw new RangeError(`wait(): seconds must be a non-negative number, got ${t}`);return this.cursor+=Math.max(0,t),this}typingTime(t){return Array.from(t.normalize("NFC")).length/this.typingSpeed}clear(t=.6,...e){let n=[...this.objects].filter(([,r])=>r.until===1/0);this.play(...n.map(([r])=>Cu(r,t)),...e);for(let[,r]of n)r.until=this.cursor;for(let r of this.captions)r.end===1/0&&(r.end=this.cursor);return this}environment(t){return this.environmentAt=t,this}post(t){return this.postAt=t,this}motionBlur(t,{shutter:e=.5}={}){if(!(e>=0&&e<=1))throw new RangeError("motionBlur shutter must be between 0 and 1");return this.blur={samples:t,shutter:e},this}exposure(t){let e=this.blur?Math.max(1,Math.min(16,Math.round(this.blur.samples(t)))):1;return Array.from({length:e},(n,r)=>this.frameAt(t+(this.blur?this.blur.shutter/this.fps*((e-1-r)/e):0)))}overlay(t,e={}){let{from:n=0,to:r=1/0}=e;return this.overlays.push(n===0&&r===1/0?t:s=>s>=n&&s<r?t(s):""),this}overlayRanges(t=.5){return this.overlays.map(e=>{let n=[],r;for(let s=0;s<this.cursor+1e-9;s+=t){let o=e(Math.min(s,this.cursor)).trim()!=="";o&&r===void 0&&(r=s),!o&&r!==void 0&&(n.push([r,s]),r=void 0)}return r!==void 0&&n.push([r,this.cursor]),n})}audio(t,e={}){return this.tracks.push({start:this.cursor,...e,path:t}),this}sfx(t,e={}){if(!yr.includes(t))throw new Error(`Unknown sound "${t}". Available: ${yr.join(", ")}`);return this.cues.push({start:this.cursor,...e,name:t}),this}draw(t,e=1,n={}){return this.sfx(n.sound??"pencil",{duration:e,volume:n.volume??.4}),this.play(Au(t,e))}keystrokes(){let t=[];for(let n of this.captions)Array.from(n.text.normalize("NFC").replace(/\n/g,"")).forEach((r,s)=>{let o=n.start+(s+1)/this.typingSpeed;r!==" "&&o<n.end&&t.push(o)});let e=new gr(this.baseCamera,this.width,this.height);for(let{start:n,animation:r}of this.timeline)if(r.typing)for(let s of r.typing.primitives(e)){if(s.kind!=="label")continue;let o=Array.from(s.text.normalize("NFC"));o.forEach((a,l)=>{a!==" "&&t.push(n+(l+1)/o.length*r.duration)})}return t}isMuted(t){return[...this.muted].some(e=>e!=="typing"&&Gs(e)===Gs(t))}hasEffects(){let t=[...this.objects.keys()].flatMap(e=>e.sounds);return this.keyVolume>0||[...this.cues,...t].some(e=>!this.isMuted(e.name))}mixedSound(t){let e=[...this.objects].flatMap(([r,s])=>r.sounds.map(o=>({...o,start:s.from,duration:Math.min(o.duration??1/0,Math.min(s.until,t)-s.from)}))),n=[...this.cues,...e].filter(r=>!this.isMuted(r.name));if(!(!n.length&&!this.keyVolume)){for(let r of Kp(t,n))console.warn(`openscene: ${r}`);return Qp(t,n,this.keyVolume?this.keystrokes():[],this.keyVolume)}}title(t,e="#f8fafc"){return this.say(t,"title",e)}caption(t,e="#fde68a"){return this.say(t,"bottom",e)}say(t,e,n){for(let r of this.captions)r.position===e&&r.end===1/0&&(r.end=this.cursor);return this.captions.push({text:t,position:e,color:n,start:this.cursor,end:1/0}),this}frameAt(t){let e={...this.baseCamera};for(let c of this.objects.keys())c.reset();for(let{start:c,animation:h}of this.timeline)if(t>=c){let u=h.duration===0?1:Math.min(1,(t-c)/h.duration);h.apply(u,e)}let n=[...this.objects].filter(([,c])=>t>=c.from&&t<c.until).map(([c])=>c),r=new gr(e,this.width,this.height),{nodes:s,texts:o,svg:a,images:l}=Yp(n,r,this.theme);return{nodes:s,texts:o,...Object.keys(l).length&&{images:l},captions:this.captions.filter(c=>t>=c.start&&t<c.end).map(c=>this.typed(c,t)),camera:r.toSpec(),overlay:a+this.overlays.map(c=>c(t)).join(""),blur:e.blur??0,...this.environmentAt&&{environment:this.environmentAt(t)},...this.postAt&&{post:this.postAt(t)}}}stage(){return{width:this.width,height:this.height,pixelRatio:this.pixelRatio,background:this.background,glow:this.glow,font:xr,samples:this.samples}}typed(t,e){let n=t.text.normalize("NFC").split(`
`).map(f=>Array.from(f)),r=t.position==="title"?this.titleSize:this.captionSize,s=t.position==="title"?58*(this.titleSize/32):this.height-this.captionMargin-(n.length-1)*r*1.6,o=Math.floor((e-t.start)*this.typingSpeed),a=n.reduce((f,p)=>f+p.length,0),l=o<a,c=l||Math.floor((e-t.start)*2)%2===0,h=[],u;for(let f=0;f<n.length;f++){let p=n[f],d=Math.min(p.length,o);if(h.push(p.slice(0,d).join("")),o-=d,d<p.length||f===n.length-1){c&&(l||t.position==="bottom")&&(u={line:f,column:d});break}}return{lines:h,columns:n.slice(0,h.length).map(f=>f.length),position:t.position,color:En(t.color,this.theme),size:r,top:s,caret:u}}};W();var yi=class extends De{constructor(e){super();this.list=e}list;primitives(e){return this.list}},QM=(i,t,e={})=>new yi([{kind:"path",points:[i,t],color:"#f8fafc",...e}]),tS=(i,t,e="",n="#f97316")=>new yi([{kind:"path",points:[i,t],color:n,width:4,arrow:!0,autoHide:!1},...e?[{kind:"label",at:t,text:e,color:n,dy:-22}]:[]]),eS=(i,t,e="#fbbf24")=>new yi([{kind:"ball",center:i,radius:.05,color:e},{kind:"label",at:i,text:t,color:e,dx:18,dy:-16}]),nS=(i,t,e="#f8fafc",n=24)=>new yi([{kind:"label",at:i,text:t,color:e,size:n}]),iS=(i,t,e,n="#38bdf8",r=120)=>new yi([{kind:"path",points:Array.from({length:r+1},(s,o)=>i(t+(e-t)*o/r)),color:n,width:3}]),rS=(i,t="#f472b6",e=.35)=>new yi([{kind:"face",points:i,color:t,opacity:e},{kind:"path",points:[...i,i[0]],color:t,width:3}]),sS=(i,t,e,n=[0,0,0],r="#fbbf24")=>{let s=Bt(i,n),o=Bt(t,n),a=jt(Fe(n),.1),l={kind:"path",color:r,width:2,autoHide:!1};return new yi([{...l,points:[s,o]},{...l,points:[Bt(s,a),Bt(s,jt(a,-1))]},{...l,points:[Bt(o,a),Bt(o,jt(a,-1))]},{kind:"label",at:Bt(Eu(s,o),jt(Fe(n),.3)),text:e,color:r}])},oS=(i,t,e=1)=>{let n=i*Math.PI/180,r=t*Math.PI/180;return[e*Math.cos(n)*Math.cos(r),e*Math.cos(n)*Math.sin(r),e*Math.sin(n)]},aS=(i=3,t="#94a3b8")=>new yi(["x","y","z"].flatMap((e,n)=>{let r=[n===0?i:0,n===1?i:0,n===2?i:0];return[{kind:"path",points:[[0,0,0],r],color:t,width:2,arrow:!0},{kind:"label",at:jt(r,1.08),text:e,color:t}]}));W();var Yi=class extends De{constructor(e,n,r={},s){super();this.vertices=e;this.options=r;this.exact=s;this.center=jt(e.reduce(Bt,[0,0,0]),1/e.length),this.pivot=this.center,this.faces=n.map(a=>qi(this.faceNormal(a),Ye(e[a[0]],this.center))>=0?a:[...a].reverse()),this.normals=this.faces.map(a=>this.faceNormal(a));let o=new Map;this.faces.forEach((a,l)=>{a.forEach((c,h)=>{let u=a[(h+1)%a.length],f=c<u?`${c}-${u}`:`${u}-${c}`,p=o.get(f)??{a:c,b:u,faces:[]};p.faces.push(l),o.set(f,p)})}),this.edges=[...o.values()].map(a=>({...a,sharp:qi(this.normals[a.faces[0]],this.normals[a.faces[1]])<Math.cos(25*Math.PI/180)}))}vertices;options;exact;faces;normals;edges;center;faceNormal(e){let n=[0,0,0];return e.forEach((r,s)=>{n=Bt(n,tn(this.vertices[r],this.vertices[e[(s+1)%e.length]]))}),Fe(n)}vertex(e){let n=this.options.names?.indexOf(e)??-1;if(n<0)throw new Error(`No vertex named "${e}"`);return this.vertices[n]}fan(e){let n=[0,0,0];return e.forEach((r,s)=>{n=Bt(n,tn(this.vertices[r],this.vertices[e[(s+1)%e.length]]))}),mr(n)/2}get surfaceArea(){return this.exact?.surfaceArea??this.faces.reduce((e,n)=>e+this.fan(n),0)}get volume(){return this.exact?.volume??this.faces.reduce((e,n,r)=>e+this.fan(n)*qi(this.normals[r],Ye(this.vertices[n[0]],this.center))/3,0)}primitives(e){let{color:n="#38bdf8",edgeColor:r="#f8fafc",faceOpacity:s=.12,names:o}=this.options,a=this.faces.map(u=>({kind:"face",points:u.map(f=>this.vertices[f]),color:n,opacity:s,occlude:!0}));if(this.options.ghost)return a.map(u=>({...u,opacity:0}));let l=this.place([0,0,0]),c=this.normals.map((u,f)=>{let p=this.vertices[this.faces[f][0]];return qi(Ye(this.place(u),l),e.viewDirection(this.place(p)))>1e-9});for(let u of this.edges){let f=c[u.faces[0]]!==c[u.faces[1]];(u.sharp||f)&&a.push({kind:"path",points:[this.vertices[u.a],this.vertices[u.b]],color:r})}let h=e.project(this.place(this.center));return o?.forEach((u,f)=>{if(!u)return;let p=e.project(this.place(this.vertices[f])),d=Math.hypot(p.x-h.x,p.y-h.y)||1;a.push({kind:"label",at:this.vertices[f],text:u,color:r,dx:(p.x-h.x)/d*22,dy:(p.y-h.y)/d*22})}),a}};function Gr(i){for(let[t,e]of Object.entries(i))if(!(e>0&&Number.isFinite(e)))throw new RangeError(`${t} must be a positive number, got ${e}`)}var Xs=(i,t,e,n=0)=>Array.from({length:i},(r,s)=>{let o=n+2*Math.PI*s/i;return[t*Math.cos(o),t*Math.sin(o),e]}),Lu=i=>Array.from({length:i},(t,e)=>[e,(e+1)%i,(e+1)%i+i,e+i]),ii=(i,t=0)=>Array.from({length:i},(e,n)=>t+n);function tm(i,t,e,n={}){Gr({a:i,b:t,h:e});let r=[[i/2,-t/2,0],[i/2,t/2,0],[-i/2,t/2,0],[-i/2,-t/2,0]],s=[...r,...r.map(o=>Bt(o,[0,0,e]))].map(o=>Bt(o,[0,0,-e/2]));return new Yi(s,[ii(4),ii(4,4),...Lu(4)],{names:["A","B","C","D","A'","B'","C'","D'"],...n})}var lS=(i,t)=>tm(i,i,i,t);function cS(i,t,e={}){Gr({a:i,h:t});let n=-t/2,r=[[i/2,-i/2,n],[i/2,i/2,n],[-i/2,i/2,n],[-i/2,-i/2,n],[0,0,t/2]],s=[ii(4),...ii(4).map(o=>[o,(o+1)%4,4])];return new Yi(r,s,{names:["A","B","C","D","S"],...e})}function hS(i,t={}){Gr({a:i});let e=i*Math.sqrt(2/3),n=[...Xs(3,i/Math.sqrt(3),-e/4),[0,0,3*e/4]];return new Yi(n,[[0,1,2],[0,1,3],[1,2,3],[2,0,3]],{names:["A","B","C","D"],...t})}function uS(i,t,e,n={}){if(Gr({r:t,h:e}),!Number.isInteger(i)||i<3)throw new RangeError("n must be an integer >= 3");return new Yi([...Xs(i,t,-e/2),...Xs(i,t,e/2)],[ii(i),ii(i,i),...Lu(i)],n)}var em=64;function fS(i,t,e={}){Gr({r:i,h:t});let n=em;return new Yi([...Xs(n,i,-t/2),...Xs(n,i,t/2)],[ii(n),ii(n,n),...Lu(n)],e,{volume:Math.PI*i*i*t,surfaceArea:2*Math.PI*i*(i+t)})}function dS(i,t,e={}){Gr({r:i,h:t});let n=em;return new Yi([...Xs(n,i,-t/2),[0,0,t/2]],[ii(n),...ii(n).map(r=>[r,(r+1)%n,n])],e,{volume:Math.PI*i*i*t/3,surfaceArea:Math.PI*i*(i+Math.hypot(i,t))})}var Pc=class extends De{constructor(e,n="#38bdf8"){super();this.radius=e;this.color=n;Gr({radius:e})}radius;color;get volume(){return 4/3*Math.PI*this.radius**3}get surfaceArea(){return 4*Math.PI*this.radius**2}primitives(e){let n=this.radius,r=e.toViewer,s=Fe(tn([0,0,1],r)),o=tn(r,s),a=(h,u)=>ii(97).map(f=>{let p=2*Math.PI*f/96;return Bt(jt(h,n*Math.cos(p)),jt(u,n*Math.sin(p)))}),l=a([1,0,0],[0,1,0]),c=[{kind:"face",points:a(s,o),color:this.color,opacity:.15},{kind:"path",points:a(s,o),color:"#f8fafc",autoHide:!1}];for(let h=0;h<96;h+=2){let u=qi(l[h+1],r)<0;c.push({kind:"path",points:l.slice(h,h+3),color:"#f8fafc",autoHide:!1,dashed:u})}return c}},pS=(i,t)=>new Pc(i,t);W();var oa=class{scale;origin;constructor({scale:t=90,origin:e=[0,0]}={}){this.scale=t,this.origin=e}at(t,e){return[(t-this.origin[0])/this.scale,0,(this.origin[1]-e)/this.scale]}pixel(t,e){return[this.origin[0]+t*this.scale,this.origin[1]-e*this.scale]}apply(){return ia({azimuth:-90,elevation:0,scale:this.scale,target:[-this.origin[0]/this.scale,0,this.origin[1]/this.scale]})}},nm=i=>new oa(i);W();function im(i,t){return t.forEach(([e],n)=>{if(!Number.isFinite(e)||e<0)throw new RangeError(`schedule(): event ${n} has an invalid time (${e}); use a non-negative number of seconds.`)}),[...t].map((e,n)=>({event:e,i:n})).sort((e,n)=>e.event[0]-n.event[0]||e.i-n.i).forEach(({event:[e,n]})=>{i.at(e),n()}),i}W();var rm=(i,t,e)=>he((i-t)/(e-t)),aa=class extends De{constructor(e){super();this.defaults=e;this.f={...e}}defaults;f={};reset(){super.reset(),this.f={...this.defaults}}},sm=(i,t,e,n=ae)=>({duration:e,apply:r=>{for(let[s,[o,a]]of Object.entries(t))i.f[s]=Ne(o,a,n(r))}}),om=(i,t,e)=>({duration:e,apply:(n,r)=>{let s=ae(n);r.azimuth=Ne(i.azimuth,t.azimuth,s),r.elevation=Ne(i.elevation,t.elevation,s),r.scale=Ne(i.scale,t.scale,s),r.target=[Ne(i.target[0],t.target[0],s),Ne(i.target[1],t.target[1],s),Ne(i.target[2],t.target[2],s)]}}),am=i=>ia({roll:0,fov:30,...i}),Ic=class extends aa{constructor(e,n){super({op:0,...e});this.build=n}build;primitives(e){let n=this.f.op;return n<.004?[]:this.build(this.f,e).map(r=>({...r,opacity:(r.opacity??1)*n}))}};function Du(i){let t=e=>{e>i.duration+1e-9&&i.wait(e-i.duration)};return{goto:t,run:(e,...n)=>{t(e);for(let r of n)i.start(r)},say:(e,n)=>{t(e),i.caption(n)},sound:(e,n,r=.5,s)=>i.sfx(e,{start:n,volume:r,...s?{pitch:s}:{}})}}function lm(i,t,e,n){if(!(n>e))throw new RangeError(`show(): "to" (${n}) must be after "from" (${e}).`);i.add(t);let r=n-e;Du(i).run(e,{duration:r,apply:o=>{let a=o*r;t.f.op=Math.min(1,a/.5,(r-a)/.5),t.f.t=a}})}W();function Nu(i,t,e,n=[]){if(!i.length)throw new RangeError("shotAt needs at least one shot");let r=0;for(;r<i.length-1&&i[r+1].start<=e;)r++;let s=i[r],o=i[r+1]?.start??t,a=Math.max(0,Math.min(1,(e-s.start)/Math.max(1e-6,o-s.start))),l=a*.6+a*a*(3-2*a)*.4,c=s.from,h={...s.from,...s.to},u=(p,d)=>p+(d-p)*l,f=[u(c.target[0],h.target[0]),u(c.target[1],h.target[1]),u(c.target[2],h.target[2])];return Uu({azimuth:u(c.azimuth,h.azimuth),elevation:u(c.elevation,h.elevation),scale:u(c.scale,h.scale),target:f,fov:u(c.fov??40,h.fov??40),roll:u(c.roll??0,h.roll??0)},e,n)}function Uu(i,t,e){let n=0,r=0,s=0;for(let o of e){let a=t-o.at,l=o.duration??.3;if(a<0||a>l)continue;let c=o.strength*(1-a/l)**2;n+=Math.sin(a*97)*c,r+=Math.cos(a*131)*c,s+=Math.sin(a*73)*c*12}return{...i,target:[i.target[0]+n,i.target[1],i.target[2]+r],roll:(i.roll??0)+s}}var cm=(i,t)=>({duration:i,apply:(e,n)=>{Object.assign(n,t(e*i))}});function hm(i,{azimuth:t,elevation:e,fov:n=40,roll:r=0,fill:s=.85,width:o=1280,height:a=720}){if(!i.length)throw new RangeError("fitShot needs at least one point");let l=t*Math.PI/180,c=e*Math.PI/180,h=new P(Math.cos(c)*Math.cos(l),Math.cos(c)*Math.sin(l),Math.sin(c)),u=h.clone().negate(),f=new P(0,0,1).applyAxisAngle(h,r*Math.PI/180),p=u.clone().cross(f).normalize(),d=p.clone().cross(u),x=i.map(y=>{let M=new P(...y);return[M.dot(p),M.dot(d),M.dot(u)]}),g=y=>(Math.min(...x.map(M=>M[y]))+Math.max(...x.map(M=>M[y])))/2,m=g(0),v=g(1),b=g(2),_=a/(2*Math.tan(n*Math.PI/360)),w=.1;for(let y=0;y<3&&(w=Math.max(.1,...x.map(([D,A,L])=>Math.max(_*Math.abs(D-m)/(s*o/2),_*Math.abs(A-v)/(s*a/2))-(L-b))),y!==2);y++){let M=x.map(([D,A,L])=>{let U=Math.max(.1,w+L-b);return[_*(D-m)/U,_*(A-v)/U]});m+=(Math.min(...M.map(D=>D[0]))+Math.max(...M.map(D=>D[0])))/2*(w/_),v+=(Math.min(...M.map(D=>D[1]))+Math.max(...M.map(D=>D[1])))/2*(w/_)}let T=p.clone().multiplyScalar(m).addScaledVector(d,v).addScaledVector(u,b);return{azimuth:t,elevation:e,fov:n,roll:r,scale:_/w,target:[T.x,T.y,T.z]}}function um(i){let t=i.length,e=n=>i.reduce((r,s)=>r+n(s),0)/t;return{azimuth:e(n=>n.azimuth),elevation:e(n=>n.elevation),scale:e(n=>n.scale),fov:e(n=>n.fov??40),roll:e(n=>n.roll??0),target:[e(n=>n.target[0]),e(n=>n.target[1]),e(n=>n.target[2])]}}function fm(i){if(!i.length)throw new RangeError("timeWarp needs at least one point");for(let t=1;t<i.length;t++)if(!(i[t][0]>i[t-1][0]&&i[t][1]>=i[t-1][1]))throw new RangeError("timeWarp points must move forward");return t=>{let e=i[0],n=i[i.length-1];if(t<=e[0])return t-e[0]+e[1];if(t>=n[0])return t-n[0]+n[1];let r=1;for(;i[r][0]<t;)r++;let[s,o]=i[r-1],[a,l]=i[r];return o+(l-o)*(t-s)/(a-s)}}var dm=(i,t,e=[])=>({duration:t,apply:(n,r)=>{Object.assign(r,Nu(i,t,n*t,e))}});var hf={};Cf(hf,{ARCSECONDS_PER_RADIAN:()=>$u,BONE:()=>si,DNA:()=>Dc,EARTH_MASS_KG:()=>FS,Equation:()=>la,FIGHT_POSES:()=>ji,Fighter:()=>kc,GRAVITATIONAL_CONSTANT:()=>Fc,Human:()=>da,Latex:()=>ha,Molecule:()=>qs,REST:()=>fa,SOLAR_MASS_KG:()=>US,SOLAR_RADIUS_M:()=>OS,SPEED_OF_LIGHT:()=>qu,Simulation:()=>ma,Squad:()=>ga,TextureImage:()=>ei,Trajectory:()=>ua,act:()=>Em,animeFireball:()=>U0,animeImpact:()=>N0,antiAircraft:()=>Fm,ballObject:()=>Am,ballistic:()=>Nc,blendPoses:()=>ku,bunker:()=>km,burningVillage:()=>G0,burst:()=>A0,cameraBasis:()=>I0,carbonDioxide:()=>yS,carry:()=>Cm,collide:()=>Hu,collision:()=>Lm,complement:()=>Ou,contactShadow:()=>B0,contour:()=>Zm,counters:()=>i0,criticalImpactParameter:()=>r0,dateClock:()=>e0,dayOfYear:()=>n0,dna:()=>SS,dustRing:()=>F0,embers:()=>P0,equation:()=>mm,explosion:()=>Hm,fireball:()=>R0,flag:()=>Vm,flameAura:()=>z0,functionPlot:()=>mS,glowEmbers:()=>k0,gravitationalTimeDilationFactor:()=>zS,gravityOrbit:()=>Dm,gravityWellHeight:()=>xa,groundCrack:()=>O0,heavyMass:()=>GS,howitzer:()=>Um,human:()=>wm,hydrogenBonds:()=>MS,integrate:()=>Wr,latex:()=>bm,lightDeflectionAngle:()=>kS,limbTrail:()=>D0,loadedBicycle:()=>zm,mapPoints:()=>pa,methane:()=>_S,moving:()=>Xm,needles:()=>lf,noise:()=>Tt,parachute:()=>Wm,pendulum:()=>Pm,photonSphereRadius:()=>BS,plane:()=>Om,projectile:()=>gS,projectileBody:()=>xS,puffTrail:()=>Gm,rollingBody:()=>WS,route:()=>Jm,rushStreaks:()=>V0,schwarzschildRadius:()=>Oc,shockwave:()=>C0,sinceShot:()=>qm,slashArc:()=>L0,spacetimeGrid:()=>HS,sparks:()=>cf,spring:()=>Im,squad:()=>$m,stepThrough:()=>gm,streak:()=>Yr,strongpoint:()=>Km,tag:()=>Qm,tank:()=>Nm,textureImage:()=>M0,thrown:()=>Rm,timed:()=>E0,toArcseconds:()=>VS,tow:()=>Ym,trail:()=>T0,translate:()=>Uc,truck:()=>Bm,twoBone:()=>zc,unit:()=>jm,villageFires:()=>W0,walk:()=>xm,walkBy:()=>Tm,water:()=>vS});W();W();function mS(i,[t,e],{color:n="#38bdf8",yLimit:r=5,steps:s=400}={}){let o=[[]];for(let l=0;l<=s;l++){let c=t+(e-t)*l/s,h=i(c);Number.isFinite(h)&&Math.abs(h)<=r?o[o.length-1].push([c,0,h]):o[o.length-1].length&&o.push([])}let a=o.filter(l=>l.length>1).map(l=>({kind:"path",points:l,color:n,width:3.5}));return new ce(()=>a)}W();function gS({speed:i,angle:t,height:e=0,g:n=9.81}){if(i<0||e<0||n<=0)throw new RangeError("Require speed >= 0, height >= 0, g > 0");let r=t*Math.PI/180,s=i*Math.cos(r),o=i*Math.sin(r),a=(o+Math.sqrt(o*o+2*n*e))/n,l=Math.max(0,o/n);return{flightTime:a,range:s*a,maxHeight:e+o*l-n*l**2/2,position:c=>[s*c,0,e+o*c-n*c*c/2],velocity:c=>[s,0,o-n*c]}}function xS(i,t=1,e=.15){let n=r=>[r[0]*t,r[1]*t,r[2]*t];return new ce(r=>{let s=n(i.position(r)),o=i.velocity(r),a=(l,c,h)=>({kind:"path",points:[s,[s[0]+l*e,0,s[2]+c*e]],color:h,width:3.5,arrow:!0});return[{kind:"path",points:Array.from({length:81},(l,c)=>n(i.position(r*c/80))),color:"#94a3b8",dashed:!0},a(o[0],0,"#4ade80"),a(0,o[2],"#f472b6"),a(o[0],o[2],"#fbbf24"),{kind:"ball",center:s,radius:.14,color:"#ef4444"}]})}W();var Lc={H:{color:"#e2e8f0",radius:.25},C:{color:"#64748b",radius:.38},N:{color:"#3b82f6",radius:.37},O:{color:"#ef4444",radius:.36}},qs=class extends De{constructor(e,n){super();this.atoms=e;this.bonds=n}atoms;bonds;primitives(e){let n=[];for(let[r,s,o]of this.bonds){let a=this.atoms[r],l=this.atoms[s],c=Fe(Ye(l.at,a.at)),h=Bt(a.at,jt(c,Lc[a.element].radius*.85)),u=Ye(l.at,jt(c,Lc[l.element].radius*.85)),f=jt(Fe(tn(Ye(u,h),e.toViewer)),.14);for(let p=0;p<o;p++){let d=jt(f,p-(o-1)/2);for(let x=0;x<6;x++)n.push({kind:"path",points:[Bt($i(h,u,x/6),d),Bt($i(h,u,(x+1)/6),d)],color:"#cbd5e1",width:8})}}for(let{element:r,at:s}of this.atoms)n.push({kind:"ball",center:s,radius:Lc[r].radius,color:Lc[r].color}),n.push({kind:"label",at:s,text:r,color:"#0f172a",size:22});return n}};function vS(){let t=be(52.25);return new qs([{element:"O",at:[0,0,0]},{element:"H",at:[0,.958*Math.sin(t),-.958*Math.cos(t)]},{element:"H",at:[0,-.958*Math.sin(t),-.958*Math.cos(t)]}],[[0,1,1],[0,2,1]])}function yS(){return new qs([{element:"C",at:[0,0,0]},{element:"O",at:[0,1.163,0]},{element:"O",at:[0,-1.163,0]}],[[0,1,2],[0,2,2]])}function _S(){let i=1.087/Math.sqrt(3),t=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];return new qs([{element:"C",at:[0,0,0]},...t.map(e=>({element:"H",at:jt(e,i)}))],[[0,1,1],[0,2,1],[0,3,1],[0,4,1]])}W();var pm={A:"T",T:"A",G:"C",C:"G"},bS={A:"#4ade80",T:"#f87171",G:"#fbbf24",C:"#60a5fa"};function Ou(i){return[...i.toUpperCase()].map(t=>{if(!(t in pm))throw new Error(`Invalid nucleotide: "${t}" (only A, T, G, C)`);return pm[t]}).join("")}function MS(i){return Ou(i),[...i.toUpperCase()].reduce((t,e)=>t+(e==="A"||e==="T"?2:3),0)}var Dc=class extends De{sequence;partner;constructor(t){super(),this.sequence=t.toUpperCase(),this.partner=Ou(this.sequence)}get length(){return this.sequence.length*.34}primitives(){let t=[],e=this.sequence.length,n=(r,s)=>{let o=(r*36+s*150)*(Math.PI/180);return[Math.cos(o),Math.sin(o),r*.34-this.length/2]};for(let r=0;r<e;r++){let s=n(r,0),o=n(r,1),a=$i(s,o,.5),l=[this.sequence[r],this.partner[r]];if([s,o].forEach((c,h)=>{t.push({kind:"path",points:[c,a],color:bS[l[h]],width:7}),t.push({kind:"ball",center:c,radius:.15,color:"#a78bfa"})}),r+1<e)for(let c of[0,1])for(let h=0;h<4;h++)t.push({kind:"path",points:[n(r+h/4,c),n(r+(h+1)/4,c)],color:"#c4b5fd",width:6})}return t}},SS=i=>new Dc(i);W();var wS=.8;function ES(i,t,e){let n=[],r=[],s=0,o=(c,h,u,f)=>{let p=h*vr;return Array.from(c.normalize("NFC")).forEach((d,x)=>n.push({char:d,x:f+(x+.5)*p,y:u,size:h})),Array.from(c.normalize("NFC")).length*p},a=0;for(let c of i.matchAll(/\[\[(.*?)\|(.*?)\]\]/g)){s+=o(i.slice(a,c.index),t,0,s);let h=t*wS,[u,f]=[Array.from(c[1]).length,Array.from(c[2]).length],p=Math.max(u,f)*h*vr,d=t*vr*.35,x=s+d;o(c[1],h,-t*.66,x+(p-u*h*vr)/2),o(c[2],h,t*.66,x+(p-f*h*vr)/2),r.push({x0:x,x1:x+p,y:-t*.12}),s+=p+2*d,a=c.index+c[0].length}s+=o(i.slice(a),t,0,s);let l=e==="left"?0:-s/2;return{glyphs:n.map(c=>({...c,x:c.x+l})),bars:r.map(c=>({...c,x0:c.x0+l,x1:c.x1+l}))}}function Bu(i,t){let e=i.flatMap((o,a)=>o.char===" "?[]:[a]),n=t.flatMap((o,a)=>o.char===" "?[]:[a]),r=Array.from({length:e.length+1},()=>new Array(n.length+1).fill(0));for(let o=e.length-1;o>=0;o--)for(let a=n.length-1;a>=0;a--)r[o][a]=i[e[o]].char===t[n[a]].char?r[o+1][a+1]+1:Math.max(r[o+1][a],r[o][a+1]);let s=new Map;for(let o=0,a=0;o<e.length&&a<n.length;)i[e[o]].char===t[n[a]].char?s.set(e[o++],n[a++]):r[o+1][a]>=r[o][a+1]?o++:a++;return s}var la=class extends De{constructor(e,n={}){super();this.steps=e;this.options=n;if(!e.length)throw new Error("An equation needs at least one step.");this.size=n.size??28,this.rows=e.map(r=>ES(r,this.size,n.align??"center")),this.pairs=this.rows.slice(0,-1).map((r,s)=>Bu(r.glyphs,this.rows[s+1].glyphs))}steps;options;rows;pairs;size;primitives(e){let n=this.steps.length-1,r=Math.max(0,Math.min(n,this.state.param)),s=Math.min(Math.floor(r),Math.max(0,n-1)),o=n===0?0:ae(r-s),a=this.rows[s],l=n===0?{glyphs:[],bars:[]}:this.rows[s+1],c=n===0?new Map:this.pairs[s],h=this.state.progress<1?Math.floor(a.glyphs.length*this.state.progress+1e-6):1/0,u=this.options.at??[0,0,0],f=this.options.color??"#ffffff",p=[],d=(g,m,v,b,_)=>{_<.01||p.push({kind:"label",at:u,text:g,dx:m,dy:v,opacity:_,size:b,color:f,keepColor:this.options.keepColor,fixed:!0})};a.glyphs.forEach((g,m)=>{if(g.char===" "||m>=h)return;let v=c.get(m);if(v===void 0)return d(g.char,g.x,g.y-12*o,g.size,1-ae(he(o*2)));let b=l.glyphs[v];d(g.char,g.x+(b.x-g.x)*o,g.y+(b.y-g.y)*o,g.size+(b.size-g.size)*o,1)});let x=new Set(c.values());if(l.glyphs.forEach((g,m)=>{g.char!==" "&&!x.has(m)&&d(g.char,g.x,g.y+12*(1-o),g.size,ae(he((o-.5)*2)))}),e&&(a.bars.length||l.bars.length)&&h===1/0){let g=e.state.scale,m=(b,_,w,T)=>{if(T<.01)return;let y=M=>[u[0]+M/g,u[1],u[2]-w/g];p.push({kind:"path",points:[y(b),y(_)],color:f,width:Math.max(1.5,this.size/14),opacity:T,keepColor:this.options.keepColor,autoHide:!1})},v=Math.max(a.bars.length,l.bars.length);for(let b=0;b<v;b++){let _=a.bars[b],w=l.bars[b];_&&w?m(_.x0+(w.x0-_.x0)*o,_.x1+(w.x1-_.x1)*o,_.y+(w.y-_.y)*o,1):_?m(_.x0,_.x1,_.y,1-ae(he(o*2))):w&&m(w.x0,w.x1,w.y,ae(he((o-.5)*2)))}}return p}},mm=(i,t)=>new la(i,t);function gm(i,t=2.2,e=1.1){let n=i.steps.length,r=t+e,s=t+(n-1)*r;return{duration:s,apply:o=>{let a=o*s,l=Math.min(n-1,Math.floor(a/r));i.state.param=l>=n-1?n-1:l+he((a-l*r-t)/e)}}}function xm(i,t,e,{hold:n=3,move:r=1.1}={}){if(e.length!==t.steps.length)throw new Error(`walk: ${t.steps.length} steps but ${e.length} captions.`);t.state.param=0,i.start({duration:.01,introduces:t,apply:s=>{t.state.opacity=s}}),e.forEach((s,o)=>{o>0&&i.play({duration:r,apply:a=>{t.state.param=o-1+a}}),i.caption(s),i.wait(Math.max(n,i.typingTime(s)+.8))})}W();W();var vm=()=>globalThis.__require;var TS=250,ym,_m=new Map,ca=([i,t,e,n],[r,s,o,a])=>[i*r,t*s,e+i*o,n+t*a];function AS(i){let t=[1,1,0,0];for(let[,e,n]of(i??"").matchAll(/(\w+)\(([^)]*)\)/g)){let r=n.split(/[\s,]+/).filter(Boolean).map(Number);if(e==="translate")t=ca(t,[1,1,r[0],r[1]??0]);else if(e==="scale")t=ca(t,[r[0],r[1]??r[0],0,0]);else if(e==="matrix"&&!r[1]&&!r[2])t=ca(t,[r[0],r[3],r[4],r[5]]);else throw new Error(`latex: unsupported transform "${i}"`)}return t}function CS(){let i=vm("file:///openscene/x.js"),t=f=>i(`@mathjax/src/js/${f}.js`),{mathjax:e}=t("mathjax"),{TeX:n}=t("input/tex"),{SVG:r}=t("output/svg"),{liteAdaptor:s}=t("adaptors/liteAdaptor"),{RegisterHTMLHandler:o}=t("handlers/html"),a=["base","ams","newcommand","boldsymbol","mhchem","cancel","color"];for(let f of["base/BaseConfiguration","ams/AmsConfiguration","newcommand/NewcommandConfiguration","boldsymbol/BoldsymbolConfiguration","mhchem/MhchemConfiguration","cancel/CancelConfiguration","color/ColorConfiguration"])t(`input/tex/${f}`);e.asyncLoad=i,e.asyncIsSynchronous=!0;let l=s();o(l);let c=new r({fontCache:"none"}),h=e.document("",{InputJax:new n({packages:a,formatError:(f,p)=>{throw p}}),OutputJax:c});c.font.addExtension(i("@mathjax/mathjax-mhchem-font-extension/js/svg.js").MathJaxMhchemFontExtension),c.font.loadDynamicFilesSync();let u=(f,p,d,x)=>{let g=l.kind(f);if(g==="#text"||g==="#comment")return;let m=w=>l.getAttribute(f,w)||void 0,v=ca(p,AS(m("transform"))),b=d;for(let w of["fill","stroke","stroke-width"]){let T=m(w);T&&T!=="currentColor"&&!(w==="stroke-width"&&T==="0")&&(b+=` ${w}="${T}"`)}let _=(w,T,y)=>x.push({char:w,markup:b?`<g${b}>${T}</g>`:T,m:y});if(g==="g")for(let w of l.childNodes(f))u(w,v,b,x);else if(g==="path"){let w=m("d");w&&_(m("data-c")??w,`<path d="${w}"/>`,v)}else if(g==="rect"){let[w,T,y,M]=["x","y","width","height"].map(A=>Number(m(A)??0)),D=["fill","stroke","stroke-width","stroke-dasharray"].flatMap(A=>m(A)?[` ${A}="${m(A)}"`]:[]).join("");_(`rect${D}`,`<rect width="1" height="1"${D}/>`,ca(v,[y,M,w,T]))}else{let w=l.outerHTML(f).replace(/^(<[\w-]+[^>]*?) transform="[^"]*"/,"$1");_(w,w,v)}};return f=>{let p=h.convert(f,{display:!0}),d=l.childNodes(p).find(v=>l.kind(v)==="svg"),[x,,g]=String(l.getAttribute(d,"viewBox")).split(" ").map(Number),m=[];for(let v of l.childNodes(d))u(v,[1,1,0,0],"",m);return{parts:m,x0:x,x1:x+g}}}function RS(i){let t=_m.get(i);if(!t){ym??=CS();try{t=ym(i)}catch(e){throw new Error(`latex: ${e.message} in "${i}"`)}_m.set(i,t)}return t}var ha=class extends De{constructor(e,n={}){super();this.options=n;if(this.steps=typeof e=="string"?[e]:[...e],!this.steps.length)throw new Error("latex: give at least one formula.");this.formulas=this.steps.map(RS),this.pairs=this.formulas.slice(0,-1).map((r,s)=>Bu(r.parts,this.formulas[s+1].parts))}options;steps;formulas;pairs;primitives(){let e=this.steps.length-1,n=Math.max(0,Math.min(e,this.state.param)),r=Math.min(Math.floor(n),Math.max(0,e-1)),s=e===0?0:ae(n-r),o=m=>{let v=this.options.align==="left"?-m.x0:-(m.x0+m.x1)/2;return m.parts.map(({m:b})=>[b[0],b[1],b[2]+v,b[3]+TS])},a=this.formulas[r],l=e===0?{parts:[],x0:0,x1:0}:this.formulas[r+1],c=o(a),h=o(l),u=e===0?new Map:this.pairs[r],f=this.state.progress<1?Math.floor(a.parts.length*this.state.progress+1e-6):1/0,p=m=>Math.round(m*1e3)/1e3,d="",x=(m,[v,b,_,w],T)=>{if(T<.01)return;let y=T<.999?` opacity="${p(T)}"`:"";d+=`<g transform="matrix(${p(v)} 0 0 ${p(b)} ${p(_)} ${p(w)})"${y}>${m.markup}</g>`};a.parts.forEach((m,v)=>{if(v>=f)return;let b=u.get(v),_=c[v];if(b===void 0)return x(m,[_[0],_[1],_[2],_[3]-400*s],1-ae(he(s*2)));let w=_.map((y,M)=>y+(h[b][M]-y)*s),T=l.parts[b];if(T.markup===m.markup)return x(m,w,1);s<1&&x(m,w,1),x(T,w,s)});let g=new Set(u.values());return l.parts.forEach((m,v)=>{let b=h[v];g.has(v)||x(m,[b[0],b[1],b[2],b[3]+400*(1-s)],ae(he((s-.5)*2)))}),d?[{kind:"svg",at:this.options.at??[0,0,0],body:d,scale:(this.options.size??32)/1e3,color:this.options.color??"#ffffff",keepColor:this.options.keepColor,screen:this.options.screen}]:[]}},bm=(i,t)=>new ha(i,t);W();var ua=class{hops=[];g;ground;constructor({position:t,velocity:e,g:n=9.81,ground:r=0,restitution:s=0,friction:o=1,stopBelow:a=.4}){if(n<=0)throw new RangeError("g must be positive");if(s<0||s>1)throw new RangeError("restitution must be between 0 and 1");this.g=n,this.ground=r;let[l,c]=t,[h,u]=e,f=0;for(let p=0;p<40;p++){let d=(u+Math.sqrt(u*u+2*n*Math.max(0,c-r)))/n;this.hops.push({t0:f,duration:d,x0:l,z0:c,vx:h,vz:u});let x=u-n*d;if(l+=h*d,c=r,f+=d,u=-x*s,h*=o,u<a)break}}get duration(){let t=this.hops[this.hops.length-1];return t.t0+t.duration}at(t){let e=Math.max(0,t),n=this.hops[this.hops.length-1];if(e>=this.duration)return{x:n.x0+n.vx*n.duration,z:this.ground,vx:0,vz:0};let r=this.hops.find(o=>e<o.t0+o.duration),s=e-r.t0;return{x:r.x0+r.vx*s,z:r.z0+r.vz*s-this.g*s*s/2,vx:r.vx,vz:r.vz-this.g*s}}get apexes(){return this.hops.filter(t=>t.vz>0).map(t=>{let e=t.vz/this.g;return{t:t.t0+e,x:t.x0+t.vx*e,z:t.z0+t.vz*t.vz/(2*this.g)}})}get landings(){return this.hops.map(t=>({t:t.t0+t.duration,x:t.x0+t.vx*t.duration,speed:Math.hypot(t.vx,t.vz-this.g*t.duration)}))}},Nc=i=>new ua(i);W();var fa={lean:0,armL:[4,6],armR:[-4,6],legL:[3,0],legR:[-3,0]},zu=i=>[i.lean,i.tilt??0,i.twist??0,i.nod??0,i.headTilt??0,i.hop??0,i.sway??0,...[i.armL,i.armR,i.legL,i.legR].flatMap(t=>[t[0],t[1],t[2]??0,t[3]??t[2]??0])],Sm=i=>{let t=e=>[i[e],i[e+1],i[e+2],i[e+3]];return{lean:i[0],tilt:i[1],twist:i[2],nod:i[3],headTilt:i[4],hop:i[5],sway:i[6],armL:t(7),armR:t(11),legL:t(15),legR:t(19)}},ku=(i,t,e)=>{let[n,r]=[zu(i),zu(t)];return Sm(n.map((s,o)=>Ne(s,r[o],e)))};function Mm(i,t,e){let n=Math.min(Math.hypot(t,e),2*i*.9999);return{direction:Math.atan2(t,-e)*180/Math.PI,bend:2*Math.acos(n/(2*i))*180/Math.PI}}var da=class extends De{constructor(e={}){super();this.options=e;this.height=e.height??1.75,this.at=e.at??[0,0,0],this.facing=e.facing??0,this.body=e.body??"flat"}options;pose={...fa};height;at;facing;body;reset(){super.reset(),this.pose={...fa}}reachLeg(e,n){let{direction:r,bend:s}=Mm(.25*this.height,e,n);return[r+s/2,s]}reachArm(e,n){let{direction:r,bend:s}=Mm(.17*this.height,e,n);return[r-s/2,s]}headPosition(e,n,r,s){let o=be(e.lean+(e.nod??0)),a=be(e.headTilt??0),l=r*1.6;return s(n[0]+Math.sin(o)*Math.cos(a)*l,Math.sin(a)*l,n[2]+Math.cos(o)*Math.cos(a)*l)}hipHeight(e){return this.joints(e,[0,0,0]).hip[2]}joints(e=this.pose,n=this.at){let r=this.height,[s,o,a,l,c,h,u]=[.25*r,.25*r,.3*r,.17*r,.17*r,.07*r,.09*r],f=0,p=be(this.facing),d=[Math.cos(p),Math.sin(p),0],x=[-Math.sin(p),Math.cos(p),0],g=(O,Y,K)=>Bt(Bt(jt(d,O),jt(x,Y)),[0,0,K]),m=(O,Y)=>[Math.sin(be(O))*Y,-Math.cos(be(O))*Y],v=(O,Y,K)=>[O[0],O[1]-Y*O[2]*Math.sin(be(K)),O[2]*Math.cos(be(K))],b=(O,Y)=>[O[0]+Y[0],O[1]+Y[1],O[2]+Y[2]],_=(O,Y,K,bt=0,It=bt)=>{let[$,it]=m(Y,s),yt=Y-K,[Lt,lt]=m(yt,o),ot=-Math.min(40,.5*Math.abs(yt)),Gt=v([$,0,it],O,bt),xt=b(Gt,v([Lt,0,lt],O,It)),kt=b(xt,v([Math.cos(be(ot))*u,0,Math.sin(be(ot))*u],O,It)),qt=Ut=>[Ut[0],Ut[1]+O*f,Ut[2]];return{knee:qt(Gt),foot:qt(xt),toe:qt(kt)}},w=_(1,...e.legL),T=_(-1,...e.legR),y=-Math.min(w.foot[2],w.toe[2],T.foot[2],T.toe[2]),M=Bt([n[0],n[1],n[2]+y+(e.hop??0)*r],jt(x,(e.sway??0)*r)),D=be(e.tilt??0),A=(O,Y,K)=>Bt(M,g(O,Y*Math.cos(D)+K*Math.sin(D),K*Math.cos(D)-Y*Math.sin(D))),L=be(e.lean),U=be(e.twist??0),H=(O,Y)=>[O*Math.cos(U)-Y*Math.sin(U),O*Math.sin(U)+Y*Math.cos(U)],R=[Math.sin(L)*a,0,Math.cos(L)*a],G=(O,Y,K,bt=0,It=bt)=>{let $=[R[0],0,R[2]],[it,yt]=m(Y,l),[Lt,lt]=m(Y+K,c),ot=v([it,0,yt],O,bt),Gt=b(ot,v([Lt,0,lt],O,It)),xt=kt=>{let[qt,Ut]=H(kt[0],kt[1]);return A($[0]+qt,$[1]+Ut,$[2]+kt[2])};return{shoulder:A(...$),elbow:xt(ot),hand:xt(Gt)}},X=G(1,...e.armL),B=G(-1,...e.armR),et=O=>Bt(M,g(...O));return{head:this.headPosition(e,R,h,A),neck:A(...R),hip:M,shoulderL:X.shoulder,shoulderR:B.shoulder,hipL:et([0,f,0]),hipR:et([0,-f,0]),elbowL:X.elbow,handL:X.hand,elbowR:B.elbow,handR:B.hand,kneeL:et(w.knee),footL:et(w.foot),toeL:et(w.toe),kneeR:et(T.knee),footR:et(T.foot),toeR:et(T.toe)}}primitives(e){let n=this.joints(),r=this.options.color??"#ffffff",s=this.options.width??6,o=this.options.color!==void 0,a=(...h)=>({kind:"path",points:h,color:r,width:s,autoHide:!1,keepColor:o}),l=.07*this.height,c;if(this.options.head==="ring"){let[h,u]=[[Math.cos(be(this.facing)),Math.sin(be(this.facing)),0],[0,0,1]];e&&(h=Fe(tn([0,0,1],e.toViewer)),u=Fe(tn(e.toViewer,h))),c={kind:"path",color:r,width:s,autoHide:!1,keepColor:o,points:Array.from({length:33},(f,p)=>{let d=p/32*2*Math.PI;return Bt(n.head,Bt(jt(h,Math.cos(d)*l),jt(u,Math.sin(d)*l)))})}}else c={kind:"mesh",geometry:{kind:"sphere",radius:l},at:n.head,color:r,opacity:1,shading:"lit",keepColor:o};return this.body==="flat"?[c,a(n.neck,n.hip),a(n.neck,n.elbowL,n.handL),a(n.neck,n.elbowR,n.handR),a(n.hip,n.kneeL,n.footL,n.toeL),a(n.hip,n.kneeR,n.footR,n.toeR)]:[c,a(n.neck,n.hip),a(n.neck,n.elbowL,n.handL),a(n.neck,n.elbowR,n.handR),a(n.hip,n.kneeL,n.footL,n.toeL),a(n.hip,n.kneeR,n.footR,n.toeR)]}},wm=i=>new da(i);function Em(i,t,e,{curve:n="smooth",follow:r=0}={}){if(!t.length)throw new Error("act needs at least one key pose");let s=[...t].sort((a,l)=>a.at-l.at),o=(a,l)=>{if(l>=a[a.length-1].at)return a[a.length-1].pose;if(l<=a[0].at)return a[0].pose;let c=a.findIndex(_=>_.at>l),[h,u]=[a[c-1],a[c]],f=(l-h.at)/(u.at-h.at);if(n==="smooth")return ku(h.pose,u.pose,ae(f));let p=a.map(_=>zu(_.pose)),d=_=>_===0||_===a.length-1?p[_].map(()=>0):p[_].map((w,T)=>(p[_+1][T]-p[_-1][T])/(a[_+1].at-a[_-1].at)),[x,g,m]=[d(c-1),d(c),u.at-h.at],[v,b]=[f*f,f*f*f];return Sm(p[c-1].map((_,w)=>{let T=p[c][w];return(2*b-3*v+1)*_+(b-2*v+f)*m*x[w]+(-2*b+3*v)*T+(b-v)*m*g[w]}))};return{duration:e,apply:a=>{let l=s[0].at>0?[{at:0,pose:i.pose},...s]:s,c=o(l,a);if(r<=0)return void(i.pose=c);let h=o(l,a-r/e);i.pose={...c,armL:h.armL,armR:h.armR,nod:h.nod,headTilt:h.headTilt}}}}function Tm(i,t,e,{swing:n=1,settle:r=!0}={}){let s=Math.max(1,Math.round(Math.abs(t)/(.45*i.height*n))),o=Math.min(1,Math.max(0,(n-1)/.8));return{duration:e,apply:a=>{if(i.state.offset=Bt(i.state.offset,[t*a,0,0]),r&&a>=1)return void(i.pose={...fa});let l=x=>Math.sin(Math.PI/2*Math.min(1,Math.max(0,x))),c=r?l(a*6)*l((1-a)*6):l(a*6),h=2*Math.PI*s*a,u=Math.sign(t)*(i.facing===180?-1:1)||1,f=(28+14*o)*n**.5,p=x=>c*(14+70*o)*Math.max(0,Math.cos(x+.4)),d=25+60*o;i.pose={lean:(3+7*o)*u*c,armL:[-c*f*Math.sin(h),d*c],armR:[c*f*Math.sin(h),d*c],legL:[c*f*Math.sin(h),p(h)],legR:[-c*f*Math.sin(h),p(h+Math.PI)]}}}}W();function pa(i,t){return i.map(e=>{switch(e.kind){case"path":case"face":return{...e,points:e.points.map(t)};case"ball":return{...e,center:t(e.center)};case"mesh":case"voxels":return{...e,at:t(e.at)};case"label":case"sprite":case"svg":return{...e,at:t(e.at)};case"tube":return{...e,points:e.points.map(t)};case"ribbon":return{...e,left:e.left.map(t),right:e.right.map(t)}}})}var Uc=(i,t)=>pa(i,e=>Bt(e,t));function PS(i,t,e){let n=Math.hypot(...t)||1,r=[t[0]/n,t[1]/n,t[2]/n],s=[0,0,1];Math.abs(r[2])>.98&&(s=[0,1,0]);let o=r[0]*s[0]+r[1]*s[1]+r[2]*s[2],a=[s[0]-o*r[0],s[1]-o*r[1],s[2]-o*r[2]],l=Math.hypot(...a);a=[a[0]/l,a[1]/l,a[2]/l];let c=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];return pa(i,h=>[e[0]+r[0]*h[0]+c[0]*h[1]+a[0]*h[2],e[1]+r[1]*h[0]+c[1]*h[1]+a[1]*h[2],e[2]+r[2]*h[0]+c[2]*h[1]+a[2]*h[2]])}var Am=(i=.15,t="#ffffff")=>new ce(()=>[{kind:"ball",center:[0,0,0],radius:i,color:t,solid:!0}]),Vu=(i,t,e,n)=>i.joints(t,e)[n==="R"?"handR":"handL"];function Cm(i,t,{hand:e="R",grip:n=[0,0,0],align:r}={}){return new ce((s,o)=>{let a=i.place(Vu(i,i.pose,i.at,e)),l=t.primitives(o);if(r==="forearm"){let c=i.joints(i.pose,i.at),h=i.place(e==="R"?c.elbowR:c.elbowL),u=pa(l,f=>[f[0]-n[0],f[1]-n[1],f[2]-n[2]]);return PS(u,[a[0]-h[0],a[1]-h[1],a[2]-h[2]],a)}return Uc(l,[a[0]-n[0],a[1]-n[1],a[2]-n[2]])})}function Rm(i,t,e){let{hand:n="R",grip:r=[0,0,0],release:s,velocity:o,ground:a=0,restitution:l=.7,friction:c=.8,g:h=9.81,at:u=i.at}=e,f=Vu(i,s,u,n),p=i.facing*Math.PI/180,d=[Math.cos(p),Math.sin(p)],x=Nc({position:[0,f[2]],velocity:o,ground:a,restitution:l,friction:c,g:h});return new ce((g,m)=>{let v;if(g<0)v=i.place(Vu(i,i.pose,i.at,n));else{let{x:b,z:_}=x.at(g);v=[f[0]+d[0]*b,f[1]+d[1]*b,_]}return Uc(t.primitives(m),[v[0]-r[0],v[1]-r[1],v[2]-r[2]])})}W();var ma=class{constructor(t,e,n,r){this.samples=t;this.size=e;this.step=n;this.duration=r}samples;size;step;duration;at(t){let e=this.samples.length/this.size-1,n=Math.min(e,Math.max(0,t/this.step)),r=Math.min(e-1,Math.floor(n)),s=n-r;return Array.from({length:this.size},(o,a)=>e===0?this.samples[a]:this.samples[r*this.size+a]*(1-s)+this.samples[(r+1)*this.size+a]*s)}};function Wr(i,t,e,n=.001){if(e<0||n<=0)throw new RangeError("duration must be >= 0 and step > 0");let r=i.length,s=Math.ceil(e/n),o=new Float64Array((s+1)*r),a=[...i];o.set(a,0);let l=(c,h,u)=>c.map((f,p)=>f+h[p]*u);for(let c=0;c<s;c++){let h=c*n,u=t(h,a),f=t(h+n/2,l(a,u,n/2)),p=t(h+n/2,l(a,f,n/2)),d=t(h+n,l(a,p,n));a=a.map((x,g)=>x+n/6*(u[g]+2*f[g]+2*p[g]+d[g])),o.set(a,(c+1)*r)}return new ma(o,r,n,s*n)}W();function Pm({length:i,angle:t,g:e=9.81,damping:n=0,duration:r=60}){if(i<=0||e<=0||n<0)throw new RangeError("length and g must be positive, damping >= 0");let s=Wr([be(t),0],(h,[u,f])=>[f,-(e/i)*Math.sin(u)-n*f],r),o=Math.abs(be(t)),[a,l]=[1,Math.cos(o/2)];for(let h=0;h<30;h++)[a,l]=[(a+l)/2,Math.sqrt(a*l)];let c=2*Math.PI*Math.sqrt(i/e);return{length:i,g:e,duration:s.duration,smallAnglePeriod:c,period:c/a,angleAt:h=>s.at(h)[0],position(h){let u=s.at(h)[0];return[i*Math.sin(u),-i*Math.cos(u)]},energy(h){let[u,f]=s.at(h);return{kinetic:.5*(i*f)**2,potential:e*i*(1-Math.cos(u))}}}}function Im({mass:i,stiffness:t,damping:e=0,displacement:n=1,velocity:r=0}){if(i<=0||t<=0||e<0)throw new RangeError("mass and stiffness must be positive, damping >= 0");let s=Math.sqrt(t/i),o=e/(2*Math.sqrt(t*i)),a=s*Math.sqrt(Math.max(0,1-o*o)),l=n,c=r;function h(u){if(o<1){let m=Math.exp(-o*s*u),v=(c+o*s*l)/a,b=Math.cos(a*u),_=Math.sin(a*u);return{x:m*(l*b+v*_),v:m*(-o*s*(l*b+v*_)+a*(-l*_+v*b))}}if(o===1){let m=Math.exp(-s*u),v=c+s*l;return{x:(l+v*u)*m,v:(v-s*(l+v*u))*m}}let f=s*Math.sqrt(o*o-1),[p,d]=[-o*s+f,-o*s-f],x=(c-d*l)/(p-d),g=l-x;return{x:x*Math.exp(p*u)+g*Math.exp(d*u),v:x*p*Math.exp(p*u)+g*d*Math.exp(d*u)}}return{naturalFrequency:s,dampingRatio:o,period:o<1?2*Math.PI/a:void 0,at:h,energy(u){let{x:f,v:p}=h(u);return{kinetic:.5*i*p*p,elastic:.5*t*f*f}}}}function Hu({m1:i,v1:t,m2:e,v2:n,e:r=1}){if(i<=0||e<=0||r<0||r>1)throw new RangeError("masses must be positive and e between 0 and 1");let s=i+e,o=(i*t+e*n+e*r*(n-t))/s,a=(i*t+e*n+i*r*(t-n))/s,l=.5*i*t*t+.5*e*n*n;return{v1:o,v2:a,lostEnergy:l-(.5*i*o*o+.5*e*a*a)}}function Lm(i){let{m1:t,m2:e,v1:n,v2:r,x1:s,x2:o,half1:a=0,half2:l=0}=i,c=o-s-a-l,h=n-r,u=c<=0||h<=0?1/0:c/h,f=Hu(i);return{contactTime:u,before:{v1:n,v2:r},after:f,momentum:t*n+e*r,at(p){if(p<=u)return{x1:s+n*p,x2:o+r*p,v1:n,v2:r};let d=p-u,[x,g]=[s+n*u,o+r*u];return{x1:x+f.v1*d,x2:g+f.v2*d,v1:f.v1,v2:f.v2}}}}function Dm({mu:i,position:t,velocity:e,duration:n,step:r=.001}){let s=Wr([...t,...e],(h,[u,f,p,d])=>{let x=Math.hypot(u,f)**3;return[p,d,-i*u/x,-i*f/x]},n,r),o=Math.hypot(...t),l=(e[0]**2+e[1]**2)/2-i/o,c=l<0?-i/(2*l):1/0;return{energy:l,semiMajorAxis:c,period:l<0?2*Math.PI*Math.sqrt(c**3/i):1/0,angularMomentum:t[0]*e[1]-t[1]*e[0],duration:s.duration,at(h){let[u,f,p,d]=s.at(h);return{x:u,z:f,vx:p,vz:d}}}}W();var bi=(i,t={})=>({at:i.at??t.at??[0,0,0],dir:i.dir??1,scale:i.scale??t.scale??1,color:i.color??"#ffffff",width:i.width??t.width??3,pitch:i.pitch??0}),Xr=(i,t,e)=>{let n=i.pitch*Math.PI/180,r=t*Math.cos(n)-e*Math.sin(n),s=t*Math.sin(n)+e*Math.cos(n);return[i.at[0]+i.dir*i.scale*r,i.at[1],i.at[2]+i.scale*s]},$t=(i,t,e=!1,n=i.color)=>({kind:"path",points:(e?[...t,t[0]]:t).map(([r,s])=>Xr(i,r,s)),color:n,width:i.width,autoHide:!1,keepColor:!0}),_i=(i,t,e,n,r=i.color,s=18)=>$t(i,Array.from({length:s+1},(o,a)=>[t+n*Math.cos(a/s*2*Math.PI),e+n*Math.sin(a/s*2*Math.PI)]),!1,r),Gu=(i,t,e,n,r=.35,s=.09)=>n>=0&&n<s?[{kind:"ball",center:Xr(i,t,e),radius:r*i.scale*(1-n/s*.5),color:"#fde68a",solid:!0}]:[],Wu=(i,t)=>i>=0?t*Math.exp(-i*7):0;function Nm(i={}){let t=bi(i);return new ce(e=>{let n=t,r=Wu(e,.3);return[$t(n,[[-2.3,.05],[2.45,.05],[2.45,.58],[-2.3,.58]],!0),...[-1.8,-.65,.5,1.65].map(s=>_i(n,s,.31,.22)),$t(n,[[-2.2,.58],[-2.45,.95],[-1.8,1.3],[1.5,1.3],[2.2,.95],[2.3,.58]]),$t(n,[[-.75,1.3],[-.55,1.85],[.8,1.85],[1.1,1.3]]),$t(n,[[1-r,1.62],[3.5-r,1.66]]),$t(n,[[-.3,1.85],[-.3,2.1],[.1,2.1],[.1,1.85]]),...Gu(n,3.65-r,1.66,e,.4)]})}function Um(i={}){let t=bi(i);return new ce(e=>{let n=t,r=Wu(e,.35);return[_i(n,0,.55,.55,n.color,22),...[0,1,2,3].map(s=>$t(n,[[.55*Math.cos(s*Math.PI/4),.55+.55*Math.sin(s*Math.PI/4)],[-.55*Math.cos(s*Math.PI/4),.55-.55*Math.sin(s*Math.PI/4)]])),$t(n,[[.05,.75],[.12,1.55],[.3,1.55],[.25,.75]],!0),$t(n,[[-.3-r*.6,.95],[2.7-r,1.65]]),$t(n,[[-.1-r*.6,.85],[.6,.95]]),$t(n,[[0,.5],[-2.5,.06]]),$t(n,[[0,.5],[-2.2,.28]]),...Gu(n,2.85-r,1.67,e,.35)]})}function Fm(i={}){let t=bi(i),e=(i.elevation??60)*Math.PI/180;return new ce(n=>{let r=t,s=Wu(n,.2),o=[(1.9-s)*Math.cos(e),1.1+(1.9-s)*Math.sin(e)];return[$t(r,[[-1,.15],[1,.15]]),_i(r,-.8,.28,.2),_i(r,.8,.28,.2),$t(r,[[-.6,.45],[.6,.45],[.3,1],[-.3,1]],!0),$t(r,[[0,1.1],o]),$t(r,[[-.15,1],[.1,1.15],[0,1.35]]),...Gu(r,o[0]+.1*Math.cos(e),o[1]+.1*Math.sin(e),n,.3)]})}function Om(i={}){let t=i.type??"transport",e=bi(i,{scale:t==="fighter"?.65:1});return new ce(n=>{let r={...e,pitch:e.pitch+(i.tilt?i.tilt(n):0)},s=.2+.8*Math.abs(Math.cos(n*55)),o=[$t(r,[[-4.8,.95],[-3.4,.55],[2.2,.25],[4.4,.55],[4.9,.8],[4.4,1.1],[2.2,1.45],[-3.4,1.35]],!0),$t(r,[[-.8,.8],[.9,.8],[.9,.95],[-.8,.95]],!0),$t(r,[[-4.4,1.3],[-5,2.5],[-3.9,1.38]],!0),$t(r,[[-4.6,.95],[-3.7,.95]]),$t(r,[[4.95,.78-.95*s],[4.95,.78+.95*s]])];return t==="transport"&&(o.push(...[.3,.7,1.1,1.5,1.9,2.3].map(a=>_i(r,a,1.15,.07,r.color,8))),o.push($t(r,[[.3,.55],[.3,.2],[.9,.2],[.9,.55]])),o.push(_i(r,.6,.12,.12,r.color,8))),o})}function Bm(i={}){let t=bi(i);return new ce(e=>{let n=t,r=s=>[_i(n,s,.42,.42,n.color,20),$t(n,[[s+.3*Math.cos(e*9),.42+.3*Math.sin(e*9)],[s-.3*Math.cos(e*9),.42-.3*Math.sin(e*9)]])];return[$t(n,[[-3,.5],[-3,2.1],[.9,2.1],[.9,.5]]),$t(n,[[.9,.5],[.9,2.2],[2,2.2],[2.5,1.5],[3,1.45],[3,.5]]),$t(n,[[1.1,2],[1.9,2],[2.2,1.55],[1.1,1.55]],!0),$t(n,[[-3.1,.5],[3.1,.5]]),...r(-2),...r(-.6),...r(2.2)]})}function zm(i={}){let t=bi(i,{width:2.5}),e=i.load??.9;return new ce(n=>{let r=t,s=o=>[_i(r,o,.34,.34,r.color,20),$t(r,[[o+.3*Math.cos(n*8),.34+.3*Math.sin(n*8)],[o-.3*Math.cos(n*8),.34-.3*Math.sin(n*8)]])];return[...s(-.7),...s(.7),$t(r,[[-.7,.34],[-.15,.75],[.55,.75],[.7,.34]]),$t(r,[[-.15,.75],[0,.34],[-.7,.34]]),$t(r,[[.55,.75],[.5,1.05],[.65,1.1]]),$t(r,[[-.2,.75],[-.2,.85],[-.5,.85]]),$t(r,[[-1.15,.9],[.35,.9],[.35,.9+e],[-1.15,.9+e]],!0),$t(r,[[-1.15,.9],[.35,.9+e]]),$t(r,[[-1.15,.9+e],[.35,.9]])]})}function km(i={}){let t=bi(i),e=i.wire??!0;return new ce(()=>{let n=t,r=[$t(n,[[-1.6,0],[-1.6,1],[1.6,1],[1.6,0]]),$t(n,[[-1.9,1],[-1.6,1.3],[1.6,1.3],[1.9,1],[-1.9,1]]),$t(n,[[-.6,.55],[.6,.55]]),$t(n,[[-.6,.7],[.6,.7]]),...[-1.5,-.9,-.3,.3,.9,1.5].map(s=>_i(n,s,1.4,.18,n.color,8))];if(e)for(let s=0;s<6;s++){let o=2.3+s*.5;r.push($t(n,[[o,0],[o,.7]])),r.push($t(n,[[o,.5],[o+.25,.65],[o+.5,.5]])),r.push($t(n,[[o,.3],[o+.25,.15],[o+.5,.3]]))}return r})}var IS=(i,t,e,n)=>Array.from({length:10},(r,s)=>{let o=s%2===0?n:n*.4,a=Math.PI/2+s*Math.PI/5;return Xr(i,t+o*Math.cos(a),e+o*Math.sin(a))});function Vm(i={}){let t=bi(i),e=i.height??3,n=i.cloth??"#dc2626",r=i.star===void 0?"#facc15":i.star;return new ce(s=>{let o=t,a=e*.62,l=a*.66,c=e,h=14,u=g=>Math.sin(g*.8-s*5)*.05*a*(g/h),f=Array.from({length:h+1},(g,m)=>Xr(o,.05+m/h*a,c+u(m))),p=Array.from({length:h+1},(g,m)=>Xr(o,.05+m/h*a,c-l+u(m))).reverse(),d=Math.round(h/2),x=[$t(o,[[0,0],[0,c+.15]]),{kind:"face",points:[...f,...p],color:n,opacity:1,keepColor:!0}];return r&&x.push({kind:"face",points:IS(o,.05+a/2,c-l/2+u(d),l*.32).map(([g,m,v])=>[g,m-.02,v]),color:r,opacity:1,keepColor:!0}),x})}function Hm(i={}){let t=bi(i),e=i.size??1;return new ce(n=>{if(n<0||n>3)return[];let r=t,s=[];n<.22&&s.push({kind:"ball",center:Xr(r,0,.5*e),radius:e*r.scale*(.3+1.6*n)*(1-n/.25),color:"#fde68a",solid:!0});let o=e*(1-Math.exp(-n*7))*2.6;n<.9&&s.push({..._i(r,0,.4*e,o,r.color,28),opacity:1-n/.9});for(let a=0;a<14;a++){let l=a/14*Math.PI*2+.3,c=e*(2.2+a*37%10/6),h=Math.cos(l)*c*n,u=.4*e+Math.sin(l)*c*n-4.5*n*n;u<0||s.push({...$t(r,[[h,u],[h-Math.cos(l)*.25*e,u-Math.sin(l)*.25*e]]),opacity:Math.max(0,1-n/1.4)})}for(let a=0;a<6;a++){let l=e*(.5+n*(.7+a*.12));s.push({kind:"ball",center:Xr(r,(a%3-1)*.35*e*(1+n),l),radius:e*r.scale*(.18+.25*n),color:"#94a3b8",opacity:Math.max(0,.5-n*.17)})}return s})}function Gm(i,t={}){let{count:e=16,step:n=.09,size:r=.35}=t;return new ce(s=>Array.from({length:e},(o,a)=>{let l=a*n,c=i(Math.max(0,s-l));return{kind:"ball",center:[c[0],c[1],c[2]+l*.5],radius:r*(.5+l*1.1)*.18,color:a<3?"#fde68a":"#94a3b8",solid:a<3,opacity:Math.max(0,.7-a/e)}}))}function Wm(i={}){let t=bi(i),e=i.height??2.6;return new ce(n=>{let r=t,s=Math.sin(n*2.2)*.1,o=Array.from({length:13},(a,l)=>{let c=Math.PI-l/12*Math.PI;return[Math.cos(c)*1.3+s,e+Math.sin(c)*.8]});return[$t(r,o),$t(r,[[-1.3+s,e],[1.3+s,e]]),...[-1.3,-.65,.65,1.3].map(a=>$t(r,[[a+s,e],[0,1.1]]))]})}function Xm(i,t,e=()=>-1){return new ce((n,r)=>{let s=i(t(n));return s.state.param=e(n),s.primitives(r)})}var qm=i=>t=>{let e=-1/0;for(let n of i)n<=t&&n>e&&(e=n);return e===-1/0?-1:t-e};W();var LS={stand:0,march:.9,run:2.6,fire:0,crouch:0,cheer:0,surrender:0,dig:0},DS=.45,ga=class extends ce{constructor(e){let n=e.count??1,r=e.spacing??.5,s=e.dir??1,o=e.height??.9,a=Math.tan(be(e.slope??0)),[l,c]=e.at,h=e.color??"#ffffff",u=e.width??2.6,f=e.fireRate??1.6,p=v=>v.turn?-s:s,d=v=>{let b=0,_=0;for(let w of e.phases){let T=Math.min(w.until,v);if(T>_&&(b+=p(w)*(w.speed??LS[w.mode])*(T-_)),_=w.until,w.until>=v)break}return b},x=v=>e.phases.find(b=>v<b.until)??e.phases[e.phases.length-1],g=(v,b)=>l+s*v*r+d(b),m=v=>c+(v-l)*a*s*s;super(v=>{let b=[],_=x(v).mode;for(let w=0;w<n;w++){let T=e.falls?.[w],y=T!==void 0&&v>=T?Math.min(1,(v-T)/DS):0,M=T!==void 0&&v>=T?T:v,D=T!==void 0&&v>=T?x(T).mode:_,A=g(w,M);b.push(...NS({x:A,z:m(A),t:M,i:w,mode:D,fell:y,dir:p(x(M)),height:o,color:h,width:u,fireRate:f,slope:e.slope??0,armed:!e.unarmed}))}return b});this.options=e;this.xAt=g,this.count=n,this.height=o,this.slope=a,this.originX=l,this.originZ=c,this.dir=s}options;xAt;count;height;slope;originX;originZ;dir;hand(e,n){let r=this.xAt(e,n);return[r+this.dir*.2*this.height,0,this.originZ+(r-this.originX)*this.slope*this.dir*this.dir+.62*this.height]}};function NS(i){let t=i.height,e=i.t*(i.mode==="run"?8.5:5.2)+i.i*1.7,n=i.mode==="march"||i.mode==="run",r=i.mode==="run"?48:26,s=n?Math.sin(e)*r:0,o=n?Math.abs(Math.cos(e))*.03*t:i.mode==="cheer"?Math.abs(Math.sin(i.t*6+i.i))*.07*t:0,a=i.mode==="crouch"||i.mode==="dig"||i.mode==="fire"&&i.i%2===0,l=i.mode==="run"?14:3,c=(a?.34:.5)*t+o,h=c+(a?.26:.3)*t,u=Math.sin(be(l))*.3*t,f=[u,h],p=[0,c],d=[u*1.25,h+.13*t],x=(A,L)=>{let U=be(A),H=[p[0]+Math.sin(U)*.26*t,p[1]-Math.cos(U)*.26*t],R=be(A-L);return[p,H,[H[0]+Math.sin(R)*.26*t,H[1]-Math.cos(R)*.26*t]]},g;a?g=[x(70,95),x(-10,-75)].map(A=>A.map(([L,U])=>[L,Math.max(0,U)])):n?g=[x(s,Math.max(0,-s)*1.2),x(-s,Math.max(0,s)*1.2)]:g=[x(8,0),x(-8,0)];let m,v=[],b,_;if(i.mode==="dig"){let A=(Math.sin(i.t*5+i.i*1.3)+1)/2,L=[f[0]+.5*t,.04*t+.32*t*A];v=[[f[0]-.04*t,f[1]-.1*t],L],m=[[f,[f[0]+.08*t,f[1]-.15*t],[f[0]+.12*t,f[1]-.2*t]],[f,[f[0]+.14*t,f[1]-.2*t],[f[0]+.26*t,f[1]-.18*t-.04*t*A]]],A>.6&&(_=[L[0]+.1*t,L[1]+.05*t+.12*t*(A-.6)])}else if(i.mode==="surrender")m=[[f,[f[0]+.1*t,f[1]+.16*t],[f[0]+.08*t,f[1]+.36*t]],[f,[f[0]-.08*t,f[1]+.16*t],[f[0]-.06*t,f[1]+.36*t]]];else if(i.mode==="cheer"){let A=Math.sin(i.t*7+i.i)*10;m=[[f,[f[0]+.12*t,f[1]+.2*t+A*.002*t],[f[0]+.2*t,f[1]+.38*t]],[f,[f[0]-.05*t,f[1]+.22*t],[f[0]-.02*t,f[1]+.4*t]]],i.armed&&(v=[[f[0]+.2*t,f[1]+.3*t],[f[0]+.28*t,f[1]+.52*t]])}else if(i.mode==="fire"){let A=[f[0]-.05*t,f[1]-.12*t],L=[f[0]+.3*t,f[1]-.1*t];b=[f[0]+.62*t,f[1]-.06*t],v=[[f[0]-.12*t,f[1]-.14*t],b],m=[[f,[f[0]+.12*t,f[1]-.2*t],L],[f,[f[0]-.02*t,f[1]-.2*t],A]]}else if(i.armed){let A=[f[0]+.16*t,f[1]-.2*t];v=[[f[0]-.1*t,f[1]-.42*t],[f[0]+.3*t,f[1]+.1*t]],m=[[f,[f[0]+.08*t,f[1]-.12*t],A],[f,[f[0]+.02*t,f[1]-.22*t],[f[0]+.02*t,f[1]-.3*t]]],n&&(m[1]=[f,[f[0]-.08*t*Math.sin(e),f[1]-.18*t],[f[0]-.14*t*Math.sin(e),f[1]-.34*t]])}else{let A=n?Math.sin(e)*.2*t:0;m=[[f,[f[0]+A*.5,f[1]-.13*t],[f[0]+A,f[1]-.28*t]],[f,[f[0]-A*.5,f[1]-.13*t],[f[0]-A,f[1]-.28*t]]]}let w=be(86*i.fell),T=([A,L])=>{let U=A*Math.cos(w)-L*Math.sin(w),H=A*Math.sin(w)+L*Math.cos(w);return[i.x+i.dir*U,0,i.z+Math.max(H,-.001)+(i.fell?.03*t:0)]},y=(A,L=i.width)=>({kind:"path",points:A.map(T),color:i.color,width:L,autoHide:!1,keepColor:!0}),M=[y([d,f],i.width+.4),y([f,p],i.width+.4)];for(let A of g)M.push(y(A));for(let A of m)M.push(y(A));let D=.085*t;if(M.push({kind:"path",points:Array.from({length:13},(A,L)=>T([d[0]+D*Math.cos(L/12*2*Math.PI),d[1]+D*1*Math.sin(L/12*2*Math.PI)])),color:i.color,width:i.width,autoHide:!1,keepColor:!0}),v.length&&M.push(y(v,i.width*.7)),_&&M.push({kind:"ball",center:T(_),radius:.035*t,color:"#a8a29e",solid:!0}),b&&!i.fell){let A=(i.t*i.fireRate+i.i*.37)%1;A<.12&&M.push({kind:"ball",center:T(b),radius:.07*t*(1-A*4),color:"#fde68a",solid:!0})}return M}var $m=i=>new ga(i);function Ym(i,t,e="#a3a3a3"){return new ce(n=>Array.from({length:i.count},(r,s)=>{let o=i.hand(s,n),a=t(n);return{kind:"path",points:[a,[(a[0]+o[0])/2,0,(a[2]+o[2])/2-.05],o],color:e,width:2,autoHide:!1,keepColor:!0}}))}W();var Xu=([i,t])=>[i,t,0];function Zm(i,t="#64748b",e=2,n=1){let r=i.length,s=[];for(let o=0;o<r;o++){let a=i[(o-1+r)%r],l=i[o],c=i[(o+1)%r],h=i[(o+2)%r];for(let u=0;u<10;u++){let f=u/10,p=f*f,d=p*f,x=(g,m,v,b)=>.5*(2*m+(-g+v)*f+(2*g-5*m+4*v-b)*p+(-g+3*m-3*v+b)*d);s.push([x(a[0],l[0],c[0],h[0]),x(a[1],l[1],c[1],h[1])])}}return s.push(s[0]),{kind:"path",points:s.map(Xu),color:t,width:e,opacity:n,autoHide:!1,keepColor:!0}}function Jm(i,t,e=1,n=4,r=!1){if(e<=0)return[];let s=[];for(let a=0;a+1<i.length;a++)for(let l=0;l<8;l++){let c=l/8;s.push([i[a][0]+(i[a+1][0]-i[a][0])*c,i[a][1]+(i[a+1][1]-i[a][1])*c])}s.push(i[i.length-1]);let o=s.slice(0,Math.max(2,Math.round(s.length*Math.min(1,e))));return[{kind:"path",points:o.map(Xu),color:t,width:n,dashed:r,arrow:e>=.999||o.length>3,autoHide:!1,keepColor:!0}]}function jm(i,t,e="",n=.5,r=1){let[s,o]=i,a=n,l=n*.62,c=[{kind:"face",points:[[s-a/2,o-l/2,0],[s+a/2,o-l/2,0],[s+a/2,o+l/2,0],[s-a/2,o+l/2,0]],color:t,opacity:.22*r,keepColor:!0},{kind:"path",points:[[s-a/2,o-l/2,0],[s+a/2,o-l/2,0],[s+a/2,o+l/2,0],[s-a/2,o+l/2,0],[s-a/2,o-l/2,0]],color:t,width:2.4,opacity:r,autoHide:!1,keepColor:!0},{kind:"path",points:[[s-a/2,o-l/2,0],[s+a/2,o+l/2,0]],color:t,width:1.4,opacity:.8*r,autoHide:!1,keepColor:!0}];return e&&c.push({kind:"label",at:[s,o-l/2-.02,0],text:e,color:t,size:13,dy:13,opacity:r,keepColor:!0,fixed:!0}),c}function Km(i,t,e,n=.16,r=!1,s=!0){let[o,a]=i,c=[{kind:"path",points:Array.from({length:17},(h,u)=>[o+n*Math.cos(u/16*2*Math.PI),a+n*Math.sin(u/16*2*Math.PI),0]),color:t,width:2.4,autoHide:!1,keepColor:!0},{kind:"ball",center:[o,a,0],radius:n*.28,color:t,solid:!0}];return r&&c.push({kind:"path",points:[[o-n,a-n,0],[o+n,a+n,0]],color:"#ef4444",width:3,autoHide:!1,keepColor:!0},{kind:"path",points:[[o-n,a+n,0],[o+n,a-n,0]],color:"#ef4444",width:3,autoHide:!1,keepColor:!0}),s&&e&&c.push({kind:"label",at:[o,a,0],text:e,color:"#e2e8f0",size:13,dy:-26,keepColor:!0,fixed:!0}),c}var Qm=(i,t,e="#e2e8f0",n=15,r=0)=>({kind:"label",at:Xu(i),text:t,color:e,size:n,dy:r,keepColor:!0,fixed:!0});W();var t0=i=>i*i*(3-2*i);function e0(i,t,e={}){let n=e.left??80,r=e.right??1200,s=e.y??690,o=e.glide??1.2,a=e.color??"#f8fafc",l=[...i].sort((c,h)=>c.time-h.time);return c=>{if(!l.length||c<l[0].time-.3)return"";let h=l[0],u=l[0];for(let m of l)m.time<=c&&(u=h,h=m);let f=t0(he((c-h.time)/o)),p=u===h?h.at:u.at+(h.at-u.at)*f,d=n+(r-n)*p,x=he((c-l[0].time+.3)/.6),g=t.map(m=>{let v=n+(r-n)*m.at,b=m.at<=p+1e-6;return`<line x1="${v.toFixed(1)}" y1="${s-6}" x2="${v.toFixed(1)}" y2="${s+6}" stroke="${b?a:"#64748b"}" stroke-width="2"/><text x="${(v-m.text.length*3.4).toFixed(1)}" y="${s+24}" fill="${b?"#e2e8f0":"#64748b"}" font-size="12" font-family="${xr}">${Hs(m.text)}</text>`}).join("");return`<g opacity="${x.toFixed(2)}"><line x1="${n}" y1="${s}" x2="${r}" y2="${s}" stroke="#475569" stroke-width="2"/><line x1="${n}" y1="${s}" x2="${d.toFixed(1)}" y2="${s}" stroke="${a}" stroke-width="3"/>${g}<circle cx="${d.toFixed(1)}" cy="${s}" r="6" fill="${a}"/><text x="1240" y="46" text-anchor="end" fill="${a}" font-size="30" font-weight="bold" font-family="${xr}">${Hs(h.label)}</text></g>`}}var n0=(i,t,e=1954)=>Math.round((Date.UTC(e,t-1,i)-Date.UTC(e,0,1))/864e5);function i0(i,t={}){let e=t.x??120,n=t.y??160,r=t.width??620,s=t.start??0,o=t.duration??2,a=t.max??Math.max(...i.map(l=>l.value));return l=>{let c=he((l-s+.4)/.4);if(c<=0)return"";let h=t0(he((l-s)/o)),u=t.title?`<text x="${e}" y="${n-34}" fill="#e2e8f0" font-size="18" font-family="${xr}">${Hs(t.title)}</text>`:"",f=i.map((p,d)=>{let x=n+d*62,g=Math.round(p.value*h),m=r*p.value*h/a;return`<text x="${e}" y="${x}" fill="#cbd5e1" font-size="15" font-family="${xr}">${Hs(p.label)}</text><rect x="${e}" y="${x+8}" width="${Math.max(0,m).toFixed(1)}" height="16" fill="${p.color}" opacity="0.85" rx="2"/><text x="${(e+m+10).toFixed(1)}" y="${x+22}" fill="${p.color}" font-size="20" font-weight="bold" font-family="${xr}">${g.toLocaleString("en-US").replace(/,/g,".")}${p.note?` <tspan fill="#94a3b8" font-size="12" font-weight="normal">${Hs(p.note)}</tspan>`:""}</text>`}).join("");return`<g opacity="${c.toFixed(2)}">${u}${f}</g>`}}W();var qu=299792458,Fc=66743e-15,US=198847e25,FS=59722e20,OS=6957e5,$u=180*3600/Math.PI;W();function Yu(i,t){if(!(t>0)||!Number.isFinite(t))throw new RangeError(`${i} must be a positive finite number`)}function Oc(i){return Yu("massKg",i),2*Fc*i/299792458**2}function BS(i){return 1.5*Oc(i)}function zS(i,t){Yu("radiusMeters",t);let e=Oc(i);if(t<=e)throw new RangeError("radiusMeters must be larger than the Schwarzschild radius");return Math.sqrt(1-e/t)}function r0(i){return 3*Math.sqrt(3)/2*Oc(i)}function kS(i,t){if(Yu("impactParameterMeters",t),t<=r0(i))throw new RangeError("impactParameterMeters is so small that the light would be captured");return 4*Fc*i/(299792458**2*t)}var VS=i=>i*$u;W();function xa(i,t,e={}){let{depth:n=2,width:r=1.1,halfSize:s=5}=e,o=a=>1/Math.sqrt(1+(a/r)**2);return-t*n*(o(i)-o(s))}function HS(i={}){let{divisions:t=20,color:e="#bdbdbd",lineWidth:n=1.6,samples:r=96,halfSize:s=6.25,width:o=1.1,focusStrength:a=1,maxOpacity:l=.7,fadeStart:c=.3}=i,h={...i,halfSize:s},u=2;return new ce(f=>{let p=ae(he(f)),d=p*a,x=[],g=[],m=(v,b)=>{for(let _=0;_<v.length-1;_+=u){let w=v.slice(_,Math.min(v.length,_+u+1)),T=w[Math.floor(w.length/2)],y=b(T),M=1/(1+(y/(o*1.5))**2),D=he(y/s),A=1-ae(he((D-c)/(1-c)));if(A<.02)continue;let L=he(l-d*.25*D)*A,U=n*(1+d*1*M);x.push({kind:"path",points:w,color:e,width:U,autoHide:!1,opacity:L,keepColor:!0}),M*d>.12&&g.push({kind:"path",points:w,color:e,width:U*2.6,autoHide:!1,opacity:.1*M*d*A,keepColor:!0})}};for(let v=0;v<=t;v++){let b=-s+2*s*v/t,_=[],w=[];for(let T=0;T<=r;T++){let y=-s+2*s*T/r;_.push([y,b,xa(Math.hypot(y,b),p,h)]),w.push([b,y,xa(Math.hypot(b,y),p,h)])}m(_,T=>Math.hypot(T[0],T[1])),m(w,T=>Math.hypot(T[0],T[1]))}return[...g,...x]})}function GS(i={}){let{radius:t=.32,color:e="#f8fafc"}=i;return new ce(n=>{let r=ae(Math.min(1,Math.max(0,n))),o=[0,0,xa(0,r,i)+t];return[{kind:"ball",center:o,radius:t*3.4,color:e,solid:!0,opacity:.03*r},{kind:"ball",center:o,radius:t*2.3,color:e,solid:!0,opacity:.05*r},{kind:"ball",center:o,radius:t*1.5,color:e,solid:!0,opacity:.08*r},{kind:"ball",center:o,radius:t,color:e}]})}function WS(i){let{start:t,velocity:e,duration:n,attraction:r=3,softening:s=.8,radius:o=.12,color:a="#fbbf24",trailColor:l="#fbbf24"}=i,c=Wr([t[0],t[1],e[0],e[1]],(u,[f,p,d,x])=>{let g=(f*f+p*p+s*s)**1.5;return[d,x,-r*f/g,-r*p/g]},n,.002),h=(u,f)=>[u,f,xa(Math.hypot(u,f),1,i)];return new ce(u=>{let f=Math.min(n,Math.max(0,u)),p=Math.max(2,Math.ceil(f*40)),d=[];for(let g=0;g<=p;g++){let[m,v]=c.at(f*g/p),b=h(m,v);d.push([b[0],b[1],b[2]+o])}let x=d[d.length-1];return[{kind:"path",points:d,color:l,width:2.5,autoHide:!1,opacity:.9},{kind:"ball",center:x,radius:o,color:a,solid:!0}]})}W();W();W();var ri=Uint8Array,Dn=Uint16Array,Qu=Int32Array,tf=new ri([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ef=new ri([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s0=new ri([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),c0=function(i,t){for(var e=new Dn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new Qu(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},h0=c0(tf,2),XS=h0.b,Ju=h0.r;XS[28]=258,Ju[258]=28;var u0=c0(ef,0),XC=u0.b,o0=u0.r,ju=new Dn(32768);for(me=0;me<32768;++me)Zi=(me&43690)>>1|(me&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,ju[me]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,me,_a=(function(i,t,e){for(var n=i.length,r=0,s=new Dn(t);r<n;++r)i[r]&&++s[i[r]-1];var o=new Dn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Dn(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],u=o[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ju[u]>>l]=c}else for(a=new Dn(n),r=0;r<n;++r)i[r]&&(a[r]=ju[o[i[r]-1]++]>>15-i[r]);return a}),qr=new ri(288);for(me=0;me<144;++me)qr[me]=8;var me;for(me=144;me<256;++me)qr[me]=9;var me;for(me=256;me<280;++me)qr[me]=7;var me;for(me=280;me<288;++me)qr[me]=8;var me,Bc=new ri(32);for(me=0;me<32;++me)Bc[me]=5;var me,qS=_a(qr,9,0);var $S=_a(Bc,5,0);var f0=function(i){return(i+7)/8|0},YS=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new ri(i.subarray(t,e))};var Ji=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},va=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},Zu=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var r=e.length,s=e.slice();if(r<=1){var o=r&&e[0].s,a=new ri(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(T,y){return T.f-y.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var p=s[0].s,n=1;n<r;++n)s[n].s>p&&(p=s[n].s);var d=new Dn(p+1),x=Ku(e[u-1],d,0);if(x>t){var n=0,g=0,m=x-t,v=1<<m;for(s.sort(function(y,M){return d[M.s]-d[y.s]||y.f-M.f});n<r;++n){var b=s[n].s;if(d[b]>t)g+=v-(1<<x-d[b]),d[b]=t;else break}for(g>>=m;g>0;){var _=s[n].s;d[_]<t?g-=1<<t-d[_]++-1:++n}for(;n>=0&&g;--n){var w=s[n].s;d[w]==t&&(--d[w],++g)}x=t}return{t:new ri(d),l:x}},Ku=function(i,t,e){return i.s==-1?Math.max(Ku(i.l,t,e+1),Ku(i.r,t,e+1)):t[i.s]=e},a0=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Dn(++t),n=0,r=i[0],s=1,o=function(l){e[n++]=l},a=1;a<=t;++a)if(i[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=i[a]}return{c:e.subarray(0,n),n:t}},ya=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},d0=function(i,t,e){var n=e.length,r=f0(t+2);i[r]=n,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=e[s];return(r+4+n)*8},l0=function(i,t,e,n,r,s,o,a,l,c,h){Ji(t,h++,e),++r[256];for(var u=Zu(r,15),f=u.t,p=u.l,d=Zu(s,15),x=d.t,g=d.l,m=a0(f),v=m.c,b=m.n,_=a0(x),w=_.c,T=_.n,y=new Dn(19),M=0;M<v.length;++M)++y[v[M]&31];for(var M=0;M<w.length;++M)++y[w[M]&31];for(var D=Zu(y,7),A=D.t,L=D.l,U=19;U>4&&!A[s0[U-1]];--U);var H=c+5<<3,R=ya(r,qr)+ya(s,Bc)+o,G=ya(r,f)+ya(s,x)+o+14+3*U+ya(y,A)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&H<=R&&H<=G)return d0(t,h,i.subarray(l,l+c));var X,B,et,O;if(Ji(t,h,1+(G<R)),h+=2,G<R){X=_a(f,p,0),B=f,et=_a(x,g,0),O=x;var Y=_a(A,L,0);Ji(t,h,b-257),Ji(t,h+5,T-1),Ji(t,h+10,U-4),h+=14;for(var M=0;M<U;++M)Ji(t,h+3*M,A[s0[M]]);h+=3*U;for(var K=[v,w],bt=0;bt<2;++bt)for(var It=K[bt],M=0;M<It.length;++M){var $=It[M]&31;Ji(t,h,Y[$]),h+=A[$],$>15&&(Ji(t,h,It[M]>>5&127),h+=It[M]>>12)}}else X=qS,B=qr,et=$S,O=Bc;for(var M=0;M<a;++M){var it=n[M];if(it>255){var $=it>>18&31;va(t,h,X[$+257]),h+=B[$+257],$>7&&(Ji(t,h,it>>23&31),h+=tf[$]);var yt=it&31;va(t,h,et[yt]),h+=O[yt],yt>3&&(va(t,h,it>>5&8191),h+=ef[yt])}else va(t,h,X[it]),h+=B[it]}return va(t,h,X[256]),h+B[256]},ZS=new Qu([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),JS=new ri(0),jS=function(i,t,e,n,r,s){var o=s.z==null?i.length:s.z,a=new ri(n+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(n,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=ZS[t-1],p=f>>13,d=f&8191,x=(1<<e)-1,g=s.p||new Dn(32768),m=s.h||new Dn(x+1),v=Math.ceil(e/3),b=2*v,_=function(Oe){return(i[Oe]^i[Oe+1]<<v^i[Oe+2]<<b)&x},w=new Qu(25e3),T=new Dn(288),y=new Dn(32),M=0,D=0,A=s.i||0,L=0,U=u;A+2<o;++A){var H=_(A),R=A&32767,G=m[H];if(g[R]=G,m[H]=R,u<=A){var X=o-A;if((M>7e3||L>24576)&&(X>423||!c)){h=l0(i,l,0,w,T,y,D,L,U,A-U,h),L=M=D=0,U=A;for(var B=0;B<286;++B)T[B]=0;for(var B=0;B<30;++B)y[B]=0}var et=2,O=0,Y=d,K=R-G&32767;if(X>2&&H==_(A-K))for(var bt=Math.min(p,X)-1,It=Math.min(32767,A),$=Math.min(258,X);K<=It&&--Y&&R!=G;){if(i[A+et]==i[A+et-K]){for(var it=0;it<$&&i[A+it]==i[A+it-K];++it);if(it>et){if(et=it,O=K,it>bt)break;for(var yt=Math.min(K,it-2),Lt=0,B=0;B<yt;++B){var lt=A-K+B&32767,ot=g[lt],Gt=lt-ot&32767;Gt>Lt&&(Lt=Gt,G=lt)}}}R=G,G=g[R],K+=R-G&32767}if(O){w[L++]=268435456|Ju[et]<<18|o0[O];var xt=Ju[et]&31,kt=o0[O]&31;D+=tf[xt]+ef[kt],++T[257+xt],++y[kt],u=A+et,++M}else w[L++]=i[A],++T[i[A]]}}for(A=Math.max(A,u);A<o;++A)w[L++]=i[A],++T[i[A]];h=l0(i,l,c,w,T,y,D,L,U,A-U,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=m,s.p=g,s.i=A)}else{for(var qt=Math.max(o,u+c),A=u;A<qt;A+=65535){var Ut=A+65535;Ut>=o&&(l[h/8|0]=c,Ut=o),h=d0(l,h+1,i.subarray(A,Ut))}s.i=o}return YS(a,0,n+f0(h)+r)};var p0=function(){var i=1,t=0;return{p:function(e){for(var n=i,r=t,s=e.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=n+=e[o];n=(n&65535)+15*(n>>16),r=(r&65535)+15*(r>>16)}i=n,t=r},d:function(){return i%=65521,t%=65521,(i&255)<<24|(i&65280)<<8|(t&255)<<8|t>>8}}},KS=function(i,t,e,n,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new ri(s.length+i.length);o.set(s),o.set(i,s.length),i=o,r.w=s.length}return jS(i,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,r)};var m0=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8};var QS=function(i,t){var e=t.level,n=e==0?0:e<6?1:e==9?3:2;if(i[0]=120,i[1]=n<<6|(t.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,t.dictionary){var r=p0();r.p(t.dictionary),m0(i,2,r.d())}};function g0(i,t){t||(t={});var e=p0();e.p(i);var n=KS(i,t,t.dictionary?6:2,4);return QS(n,t),m0(n,n.length-4,e.d()),n}var tw=typeof TextDecoder<"u"&&new TextDecoder,ew=0;try{tw.decode(JS,{stream:!0}),ew=1}catch{}function x0(){let i=2166136261,t=16777619,e=0,n={update(r){for(let s=0;s<r.length;s++,e++){let o=typeof r=="string"?r.charCodeAt(s):r[s];i=Math.imul(i^o,16777619)>>>0,t=Math.imul(t^o+s,2246822519)>>>0}return n},digest:()=>`${i.toString(16)}-${t.toString(16)}-${e}`};return n}W();var v0=i=>{throw new Error("Tr\xECnh duy\u1EC7t kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c file tr\xEAn m\xE1y: "+i)};W();var y0=i=>ut.Buffer.from(g0(i,{level:1}));var _0=8192,b0=(i,t)=>x0("sha1").update(i).update(t).digest("hex"),nw=Array.from({length:256},(i,t)=>{let e=t;for(let n=0;n<8;n++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0});function nf(i,t){let e=ut.Buffer.alloc(t.length+12);e.writeUInt32BE(t.length,0),e.write(i,4,"latin1"),t.copy(e,8);let n=4294967295;for(let r=4;r<t.length+8;r++)n=nw[(n^e[r])&255]^n>>>8;return e.writeUInt32BE((n^4294967295)>>>0,t.length+8),e}function iw(i,t,e,n){let r=ut.Buffer.alloc(13);r.writeUInt32BE(i,0),r.writeUInt32BE(t,4),r.set([8,e===4?6:2,0,0,0],8);let s=i*e,o=ut.Buffer.alloc((s+1)*t);for(let a=0;a<t;a++){let l=a*(s+1),c=a*s;o[l]=2;for(let h=0;h<s;h++)o[l+1+h]=n[c+h]-(a?n[c-s+h]:0)}return ut.Buffer.concat([ut.Buffer.from([137,80,78,71,13,10,26,10]),nf("IHDR",r),nf("IDAT",y0(o,{level:1})),nf("IEND",ut.Buffer.alloc(0))])}function rw({width:i,height:t,data:e}){if(![i,t].every(o=>Number.isInteger(o)&&o>=1&&o<=_0))throw new RangeError(`textureImage(): width and height must be whole numbers from 1 to ${_0}, got ${i} \xD7 ${t}`);let n=i*t;if(e.length!==n*3&&e.length!==n*4)throw new RangeError(`textureImage(): ${i} \xD7 ${t} needs ${n*3} (RGB) or ${n*4} (RGBA) bytes, got ${e.length}`);let r=e.length===n*3?3:4,s=`data:image/png;base64,${iw(i,t,r,e).toString("base64")}`;return new ei(b0("url",s),{url:s})}function sw(i){let t=v0(i),e=t.toString("latin1",1,4)==="PNG"?"png":t[0]===255&&t[1]===216?"jpeg":t.toString("latin1",8,12)==="WEBP"?"webp":void 0;if(!e)throw new Error(`textureImage(): "${i}" is not a PNG, JPEG or WebP file`);return`data:image/${e};base64,${t.toString("base64")}`}function M0(i){if(typeof i!="string")return rw(i);if(i.startsWith("data:")&&!/^data:image\/(png|jpeg|webp);base64,/.test(i))throw new Error("textureImage(): a data URI must be a base64 PNG, JPEG or WebP picture");let t=i.startsWith("data:")?i:sw(i);return new ei(b0("url",t),{url:t})}W();var te=(i,t,e,n,r,s,o,a={})=>({hip:i,lean:t,twist:e,side:0,curl:0,nod:0,flip:0,lh:n,rh:r,lf:s,rf:o,...a}),ji={stand:te(.93,4,0,[.04,-.24,-.56],[.04,.24,-.56],[.02,-.18,0],[-.02,.18,0]),guard:te(.8,14,25,[.4,-.06,.06],[.22,.14,-.02],[.34,-.2,0],[-.36,.24,0],{nod:6}),low:te(.52,32,35,[.5,-.35,-.25],[-.4,.42,.12],[.6,-.32,0],[-.62,.4,0]),windup:te(.7,2,62,[.56,-.1,.08],[-.42,.28,.06],[.42,-.25,0],[-.44,.3,0]),punch:te(.68,30,-45,[-.2,-.26,-.08],[.72,-.02,.04],[.62,-.22,0],[-.64,.24,0],{nod:4}),punchL:te(.68,30,45,[.72,.02,.06],[-.18,.28,-.08],[.58,-.22,0],[-.55,.24,0]),uppercut:te(1,-10,-35,[-.12,-.38,-.28],[.34,0,.66],[.22,-.2,0],[-.28,.24,.18],{curl:-10,nod:-15}),kick:te(.9,-34,-25,[.2,-.5,-.05],[-.4,.42,-.15],[-.04,-.1,0],[.88,.04,1.2]),sweep:te(.4,30,45,[.3,-.45,-.5],[-.2,.5,-.2],[-.1,-.2,0],[.86,.35,.08]),block:te(.68,10,0,[.36,.1,.14],[.4,-.08,.04],[.32,-.3,0],[-.44,.3,0],{nod:10}),hit:te(.84,-34,15,[-.15,-.55,.05],[-.25,.5,.22],[.38,-.2,.14],[-.24,.24,0],{nod:-35,curl:-15}),leap:te(.95,18,20,[.28,-.5,.26],[-.32,.48,.4],[.34,-.2,.52],[-.4,.24,.28]),dive:te(.95,42,-25,[-.38,-.4,.08],[.68,.08,-.32],[-.52,-.2,.6],[-.18,.24,.34]),tuck:te(.9,46,0,[.28,-.22,-.3],[.28,.22,-.3],[.3,-.14,.55],[.3,.14,.55],{curl:25,nod:20}),charge:te(.6,8,0,[.06,-.55,-.32],[.06,.55,-.32],[.05,-.46,0],[-.05,.46,0],{curl:8,nod:12}),land:te(.44,40,0,[.42,-.48,-.42],[-.28,.5,-.08],[.36,-.36,0],[-.44,.36,0],{nod:-20}),down:te(.38,-55,10,[-.42,-.5,-.18],[-.38,.5,-.28],[.62,-.24,.04],[.4,.28,0],{nod:25}),leapWind:te(.95,-6,55,[.5,-.2,.14],[-.44,.42,.22],[.3,-.2,.5],[-.42,.22,.36],{nod:8}),airPunch:te(.95,34,-42,[-.42,-.36,0],[.72,0,.06],[-.55,-.2,.36],[.2,.2,.56],{nod:4}),airKick:te(.92,-32,-18,[-.1,-.52,.12],[-.42,.42,.06],[.12,-.14,.42],[.9,.04,.7],{nod:22}),recoil:te(.86,-16,0,[.15,-.6,.2],[.15,.6,.25],[.42,-.22,.3],[.14,.22,.12],{curl:-8}),skid:te(.52,8,30,[.36,-.48,-.68],[-.42,.5,.14],[.62,-.24,0],[-.46,.36,0],{nod:5}),hookWind:te(.7,-4,72,[.5,-.14,.06],[-.3,.66,.16],[.4,-.3,0],[-.46,.34,0],{side:8}),hook:te(.62,24,-52,[-.3,-.36,-.06],[.5,-.42,.14],[.66,-.26,0],[-.6,.3,0],{side:-10}),hookThrough:te(.58,32,-78,[-.36,-.2,-.1],[.06,-.66,-.1],[.66,-.26,0],[-.55,.32,0],{side:-14}),duck:te(.42,44,20,[.34,-.14,.14],[.2,.18,.06],[.5,-.34,0],[-.5,.36,0],{curl:24,nod:-10}),bodyWind:te(.52,34,50,[.44,-.1,0],[-.48,.3,-.24],[.56,-.24,0],[-.5,.3,0]),bodyShot:te(.56,36,-44,[-.36,-.36,.04],[.7,0,-.22],[.66,-.24,0],[-.62,.28,0],{nod:2}),gutHit:te(.76,30,8,[.42,-.2,-.42],[.36,.22,-.46],[.22,-.22,0],[-.34,.24,.06],{curl:22,nod:14}),upperWind:te(.44,32,38,[.38,-.14,.08],[.02,.3,-.62],[.42,-.3,0],[-.44,.32,0]),upper:te(.82,4,-28,[-.1,-.36,-.25],[.42,0,.35],[.3,-.2,0],[-.35,.24,.02],{nod:-8}),chinHit:te(1,-38,-10,[-.2,-.6,.18],[-.26,.6,.26],[.36,-.2,.26],[.1,.2,.1],{curl:-24,nod:-48}),flail:te(.92,-26,20,[.25,-.55,.38],[-.38,.52,.42],[.55,-.24,.42],[.06,.26,.12],{curl:-12,nod:-20}),roar:te(.62,-8,0,[-.1,-.58,-.28],[-.1,.58,-.28],[.12,-.5,0],[-.12,.5,0],{curl:-14,nod:-22}),stomp:te(.46,36,-10,[.1,-.6,-.2],[.58,.2,-.66],[.44,-.42,0],[-.5,.42,0],{nod:-16}),dashWind:te(.52,48,34,[.46,-.18,-.06],[-.52,.28,-.08],[.5,-.2,0],[-.66,.22,.02],{nod:-22}),dash:te(.74,56,10,[-.48,-.3,.1],[-.52,.3,.06],[.46,-.14,.14],[-.62,.14,.34],{nod:-30}),heavyWind:te(.66,-6,68,[.5,-.16,.06],[-.5,.34,.24],[.36,-.28,0],[-.5,.32,0]),heavyPunch:te(.58,40,-56,[-.46,-.4,.06],[.72,-.04,.04],[.76,-.26,0],[-.74,.3,0]),crossBlock:te(.62,6,0,[.4,.12,.2],[.44,-.12,.08],[.3,-.36,0],[-.52,.36,0],{nod:16}),spinKick:te(.92,-24,10,[.1,-.55,.1],[-.2,.55,-.1],[-.05,-.12,.1],[.5,.7,1.05])},si={lowerBack:.28,upperBack:.28,neck:.22,upperArm:.37,foreArm:.37,thigh:.49,shin:.49},S0={smooth:i=>i*i*(3-2*i),snap:i=>i*i*i,strike:i=>i*i*(2.4*i-1.4),linear:i=>i,out:i=>1-(1-i)**3,in:i=>i*i},Tn=(i,t,e)=>[Ne(i[0],t[0],e),Ne(i[1],t[1],e),Ne(i[2],t[2],e)],$r=new P(0,0,1),rf=.055;function zc(i,t,e,n,r){let s=t.clone().sub(i),o=Math.min(e+n-1e-4,Math.max(Math.abs(e-n)+1e-4,s.length()));s.lengthSq()<1e-10&&s.set(0,0,-1),s.normalize();let a=r.clone().addScaledVector(s,-r.dot(s));a.lengthSq()<1e-8&&a.set(0,1,0).addScaledVector(s,-s.y),a.normalize();let l=(e*e-n*n+o*o)/(2*o);return{mid:i.clone().addScaledVector(s,l).addScaledVector(a,Math.sqrt(Math.max(0,e*e-l*l))),end:i.clone().addScaledVector(s,o)}}var w0=i=>{let t=i*Math.PI/180;return{f:new P(Math.cos(t),Math.sin(t),0),r:new P(Math.sin(t),-Math.cos(t),0)}},ba=(i,t,e,n)=>i.clone().addScaledVector(e,t[0]).addScaledVector(n,t[1]).addScaledVector($r,t[2]);function sf(i,t,e){let n=Tn(i,t,.76),r=Tn(t,e,.24),s=[.25,.5,.75].map(o=>Tn(Tn(n,t,o),Tn(t,r,o),o));return[i,n,...s,r,e]}var of=(i,t,e)=>[i,(i+t)/2,t,t,t,(t+e)/2,e],kc=class extends De{constructor(e,n,r={}){super();this.keys=e;this.color=n;this.options=r;if(!e.length)throw new RangeError("Fighter needs at least one key");for(let s=1;s<e.length;s++)if(!(e[s].t>e[s-1].t))throw new RangeError(`Fighter keys must be in increasing time (key ${s})`)}keys;color;options;time=0;setTime(e){this.time=e}segment(e){let n=this.keys,r=0;for(;r<n.length-1&&n[r+1].t<=e;)r++;let s=n[r],o=n[Math.min(r+1,n.length-1)],a=s===o?0:he((e-s.t)/(o.t-s.t));return{i:r,a:s,b:o,raw:a,u:S0[o.ease??"smooth"](a)}}blend(e){let{a:n,b:r,u:s}=this.segment(e),o=ji[n.pose],a=ji[r.pose];return{hip:Ne(o.hip,a.hip,s),lean:Ne(o.lean,a.lean,s),twist:Ne(o.twist,a.twist,s),side:Ne(o.side,a.side,s),curl:Ne(o.curl,a.curl,s),nod:Ne(o.nod,a.nod,s),flip:Ne(o.flip,a.flip,s),lh:Tn(o.lh,a.lh,s),rh:Tn(o.rh,a.rh,s),lf:Tn(o.lf,a.lf,s),rf:Tn(o.rf,a.rf,s)}}sample(e){let{i:n,a:r,b:s,raw:o,u:a}=this.segment(e),l=this.blend(e),c=this.blend(e+.028),h=this.blend(e-.04);Object.assign(l,{hip:c.hip,lean:c.lean,twist:c.twist,side:c.side,curl:c.curl,nod:h.nod});let u=e-r.t,f=.17;if(n>0&&(r.ease==="snap"||r.ease==="strike")&&u<f){let x=ji[this.keys[n-1].pose],g=ji[r.pose],m=Math.sin(Math.PI*u/f)*(1-u/f)*.3;l.lean+=(g.lean-x.lean)*m,l.twist+=(g.twist-x.twist)*m;for(let v of["lh","rh"])r.reach?.[v]||(l[v]=Tn(l[v],Tn(x[v],g[v],1+m),u<f/2?m*2:m))}let p=Tn(r.at,s.at,a),d=(s.arc??0)*Math.sin(Math.PI*o);return{pose:l,at:[p[0],p[1],p[2]+d],yaw:Ne(r.yaw,s.yaw,a),flip:Ne(r.flip??0,s.flip??0,a)}}keyLimb(e,n){let r=e.reach?.[n];if(r)return{p:r,planted:!1};let s=ji[e.pose][n],{f:o,r:a}=w0(e.yaw),l=ba(new P(e.at[0],e.at[1],e.at[2]+rf),s,o,a);return{p:[l.x,l.y,l.z],planted:e.at[2]<.03&&s[2]<.03&&(e.flip??0)%360===0}}joints(e){let{pose:n,at:r,yaw:s,flip:o}=this.sample(e),{a,b:l,u:c}=this.segment(e),{f:h,r:u}=w0(s),f=new P(r[0],r[1],r[2]+rf),p=ot=>{let Gt=this.keyLimb(a,ot),xt=this.keyLimb(l,ot);if(Gt.planted&&xt.planted){let kt=S0.smooth(he((c-.06)/.88)),qt=new P(...Tn(Gt.p,xt.p,kt)),Ut=Math.hypot(xt.p[0]-Gt.p[0],xt.p[1]-Gt.p[1]);return qt.z+=Math.min(.2,Ut*.22)*Math.sin(Math.PI*kt),{p:qt,planted:!0}}return a.reach?.[ot]||l.reach?.[ot]?{p:new P(...Tn(Gt.p,xt.p,c)),planted:!1}:{p:ba(f,n[ot],h,u),planted:!1}},d=p("lf"),x=p("rf"),g=f.clone().addScaledVector($r,n.hip);for(let[ot,Gt]of[[d,-1],[x,1]]){if(!ot.planted)continue;let xt=g.clone().addScaledVector(u,Gt*.065),kt=Math.hypot(xt.x-ot.p.x,xt.y-ot.p.y),qt=si.thigh+si.shin-.015,Ut=ot.p.z+Math.sqrt(Math.max(0,qt*qt-kt*kt));g.z=Math.max(g.z-.3,Math.min(g.z,Ut))}let m=-n.twist*Math.PI/180,v=h.clone().applyAxisAngle($r,m),b=u.clone().applyAxisAngle($r,m),_=(ot,Gt)=>{let xt=ot*Math.PI/180,kt=Gt*Math.PI/180;return $r.clone().multiplyScalar(Math.cos(xt)).addScaledVector(h,Math.sin(xt)).multiplyScalar(Math.cos(kt)).addScaledVector(u,Math.sin(kt)).normalize()},w=_(n.lean-n.curl/2,n.side/2),T=_(n.lean+n.curl/2,n.side),y=g.clone().addScaledVector(w,si.lowerBack),M=y.clone().addScaledVector(T,si.upperBack),D=M.clone().addScaledVector(T,.035),A=D.clone().addScaledVector(_(n.lean+n.curl/2+n.nod,n.side),si.neck),L=ot=>M.clone().addScaledVector(T,-.035).addScaledVector(b,ot*.085),U=L(-1),H=L(1),R=u.clone().applyAxisAngle($r,m*.3),G=g.clone().addScaledVector(R,-.065),X=g.clone().addScaledVector(R,.065),B=ot=>{let Gt=ba(M,n[ot],v,b),xt=a.reach?.[ot],kt=l.reach?.[ot];if(!xt&&!kt)return Gt;let qt=xt?new P(...xt):ba(M,ji[a.pose][ot],v,b),Ut=kt?new P(...kt):ba(M,ji[l.pose][ot],v,b);return qt.lerp(Ut,he(c))},et=(ot,Gt,xt)=>zc(ot,B(Gt),si.upperArm,si.foreArm,b.clone().multiplyScalar(xt).addScaledVector(v,-.55).addScaledVector($r,-.65)),O=(ot,Gt,xt)=>zc(ot,Gt,si.thigh,si.shin,h.clone().addScaledVector(u,xt*.32)),Y=et(U,"lh",-1),K=et(H,"rh",1),bt=O(G,d.p,-1),It=O(X,x.p,1),$=(ot,Gt,xt,kt)=>{let qt=h.clone().addScaledVector(u,kt*.25).normalize();if(!xt&&ot.z>.12){let Ut=ot.clone().sub(Gt).normalize();qt.addScaledVector(Ut,-qt.dot(Ut)).normalize().addScaledVector(Ut,.45).normalize()}return ot.clone().addScaledVector(qt,.13)},it={pelvis:g,waist:y,chest:M,neck:D,head:A,lShoulder:U,rShoulder:H,lElbow:Y.mid,rElbow:K.mid,lHand:Y.end,rHand:K.end,lHip:G,rHip:X,lKnee:bt.mid,rKnee:It.mid,lFoot:bt.end,rFoot:It.end,lToe:$(bt.end,bt.mid,d.planted,-1),rToe:$(It.end,It.mid,x.planted,1)},yt=(n.flip+o)*Math.PI/180,Lt=g.clone();if(yt)for(let ot of Object.values(it))ot.sub(Lt).applyAxisAngle(u,-yt).add(Lt);let lt=Math.min(...Object.values(it).map(ot=>ot.z))-rf;if(lt<0)for(let ot of Object.values(it))ot.z-=lt;return Object.fromEntries(Object.entries(it).map(([ot,Gt])=>[ot,[Gt.x,Gt.y,Gt.z]]))}primitives(){let e=this.joints(this.time),n=this.options.build??1,r=[],s=(a,l)=>r.push({kind:"tube",points:a,radii:l.map(c=>c*n),color:this.color,opacity:this.state.opacity}),o=(a,l,c,h)=>{let u=new P(...l).sub(new P(...a)).normalize();return[[l[0]-u.x*c,l[1]-u.y*c,l[2]-u.z*c],[l[0]+u.x*h,l[1]+u.y*h,l[2]+u.z*h]]};s(sf(e.pelvis,e.waist,e.chest).concat([e.neck]),[...of(.082,.072,.088),.056]);for(let a of["l","r"])s(sf(e[`${a}Shoulder`],e[`${a}Elbow`],e[`${a}Hand`]),of(.064,.05,.046)),s(o(e[`${a}Elbow`],e[`${a}Hand`],.03,.035),[.072,.076]),s(sf(e[`${a}Hip`],e[`${a}Knee`],e[`${a}Foot`]),of(.082,.062,.05)),s([e[`${a}Foot`],e[`${a}Toe`]],[.062,.05]);return s(o(e.neck,e.head,.014,.014),[.182,.182]),r}};W();var Tt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function E0(i,t){let e=new ce(n=>t(n));return{object:e,animation:{...Ru(e,0,i,i),introduces:e}}}var af=(i,t,e,n)=>({kind:"mesh",geometry:{kind:"sphere",radius:i},at:t,color:e,keepColor:!0,opacity:n,shading:"flat"});function T0(i,t,e,{length:n=.16,steps:r=9,opacity:s=.85,minSpeed:o=2.5}={}){let a=[],l=n/r;for(let c=0;c<r;c++){let h=t(Math.max(0,i-c*l)),u=t(Math.max(0,i-(c+1)*l));Math.hypot(h[1][0]-u[1][0],h[1][1]-u[1][1],h[1][2]-u[1][2])/l<o||a.push({kind:"face",points:[h[0],h[1],u[1],u[0]],color:e,keepColor:!0,opacity:s*(1-c/r)})}return a}function A0(i,t,e,{color:n="#ffd27a",count:r=40,speed:s=5,life:o=.5,seed:a=1,size:l=.035,flash:c=.5}={}){let h=i-t;if(h<0||h>o)return[];let u=h/o,f=[];for(let p=0;p<r;p++){let d=Tt(a+p)*Math.PI*2,x=Tt(a+p+50)*2-1,g=s*(.35+Tt(a+p+99)),m=Math.sqrt(1-x*x),v=[m*Math.cos(d),m*Math.sin(d),x],b=g*h*(1-u*.4),_=[e[0]+v[0]*b,e[1]+v[1]*b,Math.max(.02,e[2]+v[2]*b-2*h*h)],w=[_[0]-v[0]*g*.05,_[1]-v[1]*g*.05,_[2]-v[2]*g*.05];f.push({kind:"path",points:[w,_],color:n,keepColor:!0,width:l*90*(1-u),opacity:1-u,autoHide:!0})}return c&&h<.12&&f.push(af(c*(.4+h*6),e,"#fff6d8",1-h/.12)),f}function C0(i,t,e,{color:n="#ffe2b0",radius:r=4,life:s=.45,upright:o=!1,width:a=6}={}){let l=(i-t)/s;if(l<0||l>1)return[];let c=r*(1-(1-l)**3);return[{kind:"path",points:Array.from({length:65},(u,f)=>{let p=f/64*Math.PI*2;return o?[e[0]+c*Math.cos(p),e[1],e[2]+c*Math.sin(p)]:[e[0]+c*Math.cos(p),e[1]+c*Math.sin(p),e[2]+.03]}),color:n,keepColor:!0,width:a*(1-l)+1,opacity:1-l,autoHide:!1}]}function R0(i,t,e,{radius:n=2,life:r=1.4,seed:s=7,puffs:o=22,debris:a=30}={}){let l=i-t;if(l<0||l>r)return[];let c=l/r,h=[],u=1-(1-Math.min(1,l/(r*.6)))**3,f=["#fff3b0","#ffb020","#ff6a10","#c4260a"];for(let p=0;p<o;p++){let d=Tt(s+p)*6.283,x=Tt(s+p+20),g=n*u*x;h.push(af(n*(.18+.3*Tt(s+p+40))*(.3+u)*(1-c*.5),[e[0]+Math.cos(d)*g,e[1]+Math.sin(d)*g*.6,e[2]+n*u*Tt(s+p+60)+l*.6],f[Math.min(3,Math.floor(x*3+c*2))],.9*(1-c)))}for(let p=0;p<a;p++){let d=Tt(s+p+200)*6.283,x=n*(1+2.5*Tt(s+p+230)),g=2+6*Tt(s+p+260),m=.05+.14*Tt(s+p+290),v=e[2]+g*l-4.9*l*l;v<0||h.push({kind:"mesh",geometry:{kind:"box",size:[m,m,m]},at:[e[0]+Math.cos(d)*x*l,e[1]+Math.sin(d)*x*l,v],rotation:[l*9+p,l*7,p],color:p%3?"#2a0d06":"#ff8a20",keepColor:!0,shading:"flat",opacity:1})}return h}function P0(i,{count:t=140,center:e=[0,0,2],size:n=[16,12,4],seed:r=3}={}){return Array.from({length:t},(s,o)=>{let a=(Tt(r+o+2)*n[2]+i*(.3+Tt(r+o+3)))%n[2],l=[e[0]+(Tt(r+o)-.5)*n[0]+Math.sin(i*2+o)*.15,e[1]+(Tt(r+o+1)-.5)*n[1],e[2]-n[2]/2+a];return af(.012+.02*Tt(r+o+4),l,o%3?"#ff9a2a":"#ffe08a",.95)})}W();function I0(i,t=1280,e=720){let n=new gr(i,t,e).toSpec(),r=[n.position[0],n.position[1],n.position[2]],s=Fe(Ye(n.target,r)),o=Fe(tn(s,n.up));return{eye:r,forward:s,right:o,up:tn(o,s)}}var Ki=i=>1-(1-he(i))**3;function Yr(i,t,e,n,r){let s=[],o=[];return t.forEach((a,l)=>{let c=Ye(t[Math.min(l+1,t.length-1)],t[Math.max(l-1,0)]),h=tn(c,Ye(i.eye,a));h=mr(h)<1e-9?i.up:Fe(h),s.push(Bt(a,jt(h,e[l]/2))),o.push(Bt(a,jt(h,-e[l]/2)))}),{kind:"ribbon",left:s,right:o,alphas:r??t.map(()=>1),color:n.color,opacity:n.opacity??1,intensity:n.intensity??1,additive:n.additive??!1,depthTest:n.depthTest??!0}}function L0(i,t,e,n,r,s,o,{color:a,core:l="#ffffff",width:c=.34,sweep:h=.07,life:u=.3,opacity:f=1}){if(o<0||o>u)return[];let p=r+(s-r)*Ki(o/h),d=r+(s-r)*Ki((o-h*.7)/(u-h*.7))*.92,x=1-he((o-u*.6)/(u*.4)),g=26,m=(v,b,_,w)=>{let T=[],y=[],M=[];for(let D=0;D<=g;D++){let A=D/g,L=(d+(p-d)*A)*Math.PI/180,U=Bt(jt(t,Math.cos(L)),jt(e,Math.sin(L))),H=c*b*A**1.15*Math.min(1,(1-A)/.12+.12);T.push(Bt(i,jt(U,n+v+H/2))),y.push(Bt(i,jt(U,n+v-H/2))),M.push(A**w)}return{kind:"ribbon",left:T,right:y,alphas:M,color:_.color,opacity:(_.opacity??1)*x*f,intensity:_.intensity??1,additive:_.additive??!1,depthTest:!0}};return[m(0,1,{color:a,opacity:.92},.7),m(c*.16,.45,{color:a,intensity:1.5,additive:!0,opacity:.8},.9),m(c*.2,.2,{color:l,intensity:1.7,additive:!0},1.3)]}function D0(i,t,e,{color:n,core:r,width:s=.15,length:o=.11,steps:a=12,opacity:l=.9,minSpeed:c=3.5}){let h=Array.from({length:a+1},(g,m)=>t(e-m/a*o)),u=0;for(let g=0;g<a;g++)u+=mr(Ye(h[g],h[g+1]));let f=he((u/o-c)/c);if(f<=0)return[];let p=h.map((g,m)=>s*(1-m/a)**.75*(m===0?.65:1)),d=h.map((g,m)=>(1-m/a)**.8),x=[Yr(i,h,p,{color:n,opacity:l*f},d)];return r&&x.push(Yr(i,h,p.map(g=>g*.28),{color:r,opacity:f*.85,additive:!0,intensity:1.15},d)),x}function lf(i,t,e,{life:n=.2,count:r=20,reach:s=2,width:o=.07,color:a="#ffd27a",seed:l=1}={}){if(e<0||e>n)return[];let c=e/n;return Array.from({length:r},(h,u)=>{let f=(u+Tt(l+u*3)*.8)/r*Math.PI*2,p=Bt(jt(i.right,Math.cos(f)),jt(i.up,Math.sin(f))),d=s*(.12+.55*Tt(l+u*3+1)*Ki(c)),x=s*(.3+.7*Tt(l+u*3+2))*(1-c*.7),g=[0,.3,1].map(m=>Bt(t,jt(p,d+x*m)));return Yr(i,g,[0,o*(1-c*.6),0],{color:u%3?a:"#ffffff",additive:!0,intensity:1.6,opacity:1-c*c,depthTest:!1})})}function cf(i,t,e,{count:n=18,speed:r=5,life:s=.45,color:o="#ffb040",width:a=.045,gravity:l=9,seed:c=1,towards:h}={}){if(e<0||e>s)return[];let u=[];for(let f=0;f<n;f++){let p=s*(.55+.45*Tt(c+f+7));if(e>p)continue;let d=Tt(c+f)*Math.PI*2,x=Tt(c+f+50)*2-1,g=Math.sqrt(1-x*x),m=[g*Math.cos(d),g*Math.sin(d),x];h&&(m=Fe(Bt(jt(m,.55),Fe(h))));let v=r*(.35+Tt(c+f+99)),b=w=>{let T=v*w*(1-.4*w/p);return[t[0]+m[0]*T,t[1]+m[1]*T,Math.max(.03,t[2]+m[2]*T-l/2*w*w)]},_=[Math.max(0,e-.05),Math.max(0,e-.025),e].map(b);u.push(Yr(i,_,[0,a*.8,a],{color:o,additive:!0,intensity:1.8,opacity:1-(e/p)**2}))}return u}function N0(i,t,e,{size:n=1,color:r="#ffb347",seed:s=1}={}){if(e<0||e>.6)return[];let o=[],a=(l,c,h,u)=>({kind:"sprite",at:t,size:l,texture:"glow",color:c,opacity:h,intensity:u,additive:!0,depthTest:!1});if(e<.24){let l=e/.24;o.push(a(n*(.7+1.2*Ki(l)),r,.7*(1-l*l),1),a(n*(.45-.3*l),"#fffbe8",.85*(1-l),1.05))}return e<.14&&o.push({kind:"sprite",at:t,size:n*(1.3+e*5),texture:"star",color:"#fff8e0",opacity:.9*(1-e/.14),intensity:1.1,rotation:Tt(s)*Math.PI,additive:!0,depthTest:!1}),e<.3&&o.push({kind:"sprite",at:t,size:n*(.4+3.6*Ki(e/.3)),texture:"ring",color:r,opacity:.8*(1-e/.3)**1.5,intensity:1,additive:!0,depthTest:!1}),o.push(...lf(i,t,e,{reach:n*1.7,count:Math.round(12+n*8),width:.065*n,color:r,seed:s+11})),o.push(...cf(i,t,e,{count:Math.round(12+n*14),speed:3.5+n*2.5,life:.3+n*.14,color:r,seed:s+23})),o}function U0(i,t,{radius:e=1.5,life:n=1.2,seed:r=7}={}){if(t<0||t>n)return[];let s=t/n,o=Ki(t/(n*.45)),a=[],l=(h,u,f)=>{let p=Tt(r+h)*Math.PI*2,d=e*u*o*Math.sqrt(Tt(r+h+20));return[i[0]+Math.cos(p)*d,i[1]+Math.sin(p)*d*.7,i[2]+e*f*o*Tt(r+h+40)+e*.25]};for(let h=0;h<11;h++){let u=l(h+100,1.15,1.2);a.push({kind:"sprite",at:[u[0],u[1],u[2]+t*.8],size:e*(.45+.55*Tt(r+h+140))*(.35+o),texture:"puff",color:h%2?"#3b1a12":"#5a2a18",opacity:.85*(1-he((s-.55)/.45)),rotation:Tt(r+h)*6})}let c=s<.2?"#fff0b8":s<.45?"#ffa524":"#e8430a";for(let h=0;h<12;h++)a.push({kind:"sprite",at:l(h,.8,.9),size:e*(.3+.45*Tt(r+h+60))*(.45+o)*(1-s*.55),texture:"puff",color:h%3?c:"#ff7a10",opacity:(1-s)**1.4,intensity:1.15,rotation:Tt(r+h+3)*6,additive:!0});a.push({kind:"sprite",at:[i[0],i[1],i[2]+e*.6],size:e*(2.2+2*o),texture:"glow",color:"#ff7a1a",opacity:(1-s)**2,intensity:1.3,additive:!0});for(let h=0;h<16;h++){let u=Tt(r+h+200)*6.283,f=e*(1+2.2*Tt(r+h+230)),p=2+5*Tt(r+h+260),d=.05+.11*Tt(r+h+290),x=i[2]+p*t-4.9*t*t;x>0&&a.push({kind:"mesh",geometry:{kind:"box",size:[d,d*.7,d]},at:[i[0]+Math.cos(u)*f*t,i[1]+Math.sin(u)*f*t,x],rotation:[t*9+h,t*7,h],color:h%3?"#1c0905":"#ff8a20",keepColor:!0,shading:"flat"})}return a}function F0(i,t,{radius:e=1.2,count:n=12,life:r=.6,color:s="#7a4a3a",seed:o=5}={}){if(t<0||t>r)return[];let a=t/r;return Array.from({length:n},(l,c)=>{let h=(c+Tt(o+c))/n*Math.PI*2,u=e*Ki(a)*(.55+.6*Tt(o+c+30)),f=(.14+.34*Ki(a))*(.6+.7*Tt(o+c+60));return{kind:"sprite",at:[i[0]+Math.cos(h)*u,i[1]+Math.sin(h)*u,.05+f*.22+a*.2*Tt(o+c+90)],size:[f*1.5,f*.75],texture:"puff",color:s,opacity:.55*(1-a)**1.3,rotation:(Tt(o+c+4)-.5)*.6}})}function O0(i,t,e=2){if(t<0)return[];let n=Ki(t/.12),r=(o,a,l,c,h)=>({kind:"sprite",at:[i[0],i[1],.015],size:a,texture:o,color:l,opacity:c,additive:h,flat:!0,intensity:h?1.3:1}),s=[r("crack",e*n,"#120301",.9,!1)];return t<.9&&s.push(r("crack",e*n*.95,"#ff7a1a",1-t/.9,!0),r("glow",e*1.3,"#ff5a10",.7*(1-t/.9),!0)),s}function B0(i,t,e=.5){return{kind:"sprite",at:[i[0],i[1],.01],size:e*2*(1+t*.2),texture:"shadow",color:"#000000",opacity:.75*he(1-t/3.2),flat:!0}}function z0(i,t,{color:e="#ff1a08",inner:n="#ff8a30",strength:r=1,seed:s=9,away:o=[0,0,0]}={}){if(r<=0||!i.length)return[];let a=[];i.forEach((c,h)=>{for(let u=0;u<3;u++){let f=(t*2.6+Tt(s+h*7+u))%1,p=c[0]+(Tt(s+h+u*13)-.5)*.3,d=c[1]+(Tt(s+h+u*17)-.5)*.3,x=.24*(1-f*.55);a.push({kind:"sprite",at:[p+o[0],d+o[1],c[2]+.08+f*.65+o[2]],size:[x,x*2.3],texture:"flame",color:u===2?n:e,opacity:r*(1-f)*.7,rotation:(Tt(s+h+u)-.5)*.5,intensity:1.2,additive:!0})}});let l=jt(i.reduce((c,h)=>Bt(c,h),[0,0,0]),1/i.length);return a.push({kind:"sprite",at:Bt(l,o),size:2.6,texture:"glow",color:e,opacity:.4*r,additive:!0}),a}function k0(i,{count:t=90,center:e=[0,2,2.5],size:n=[20,14,5],seed:r=3}={}){return Array.from({length:t},(s,o)=>{let a=(Tt(r+o+2)*n[2]+i*(.35+Tt(r+o+3)))%n[2];return{kind:"sprite",at:[e[0]+(Tt(r+o)-.5)*n[0]+Math.sin(i*2+o)*.2,e[1]+(Tt(r+o+1)-.5)*n[1],e[2]-n[2]/2+a],size:.05+.07*Tt(r+o+4),texture:"glow",color:o%3?"#ff8a20":"#ffd080",intensity:2.2,additive:!0}})}function V0(i,t,{center:e,direction:n,count:r=34,box:s=[9,5,4],speed:o=26,length:a=1.4,width:l=.028,color:c="#ffe4c4",opacity:h=.8,seed:u=17}){if(h<=0)return[];let f=Fe(n),p=s[0];return Array.from({length:r},(d,x)=>{let g=(t*o*(.7+.6*Tt(u+x+1))+Tt(u+x)*p)%p-p/2,m=[0,(Tt(u+x+2)-.5)*s[1],(Tt(u+x+3)-.5)*s[2]],v=Bt(Bt(e,m),jt(f,g)),b=a*(.5+Tt(u+x+4)),_=1-Math.abs(g/(p/2))**3;return Yr(i,[Bt(v,jt(f,-b/2)),v,Bt(v,jt(f,b/2))],[0,l,0],{color:c,additive:!0,intensity:1.4,opacity:h*_})})}W();var _r=(i,t)=>({kind:"face",points:i,color:t,opacity:1,keepColor:!0,occlude:!0}),H0=(i,t,e,n)=>({kind:"mesh",geometry:{kind:"box",size:[t[0],t[1],t[2]]},at:i,rotation:e,color:n,keepColor:!0,material:{roughness:.95}}),Vc=(i,t,e,n,r,s=!1,o=0)=>({kind:"sprite",at:i,size:t,texture:e,color:n,opacity:r,additive:s,rotation:o,flat:!0});function ow(i,t,e,n,r,s,o){let a=Math.cos(e),l=Math.sin(e),c=(g,m,v)=>[i+g*a-m*l,t+g*l+m*a,v],h=n/2,u=r/2,f=s+r*(.34+Tt(o)*.22),p=(Tt(o+1)-.5)*.5,d=[_r([c(-h,-u,0),c(h,-u,0),c(h,-u,s),c(-h,-u,s)],"#24100a"),_r([c(-h,u,0),c(h,u,0),c(h,u,s),c(-h,u,s)],"#1a0b07"),_r([c(-h,-u,0),c(-h,u,0),c(-h,u,s),c(-h,0,f+p),c(-h,-u,s)],"#120705"),_r([c(h,-u,0),c(h,u,0),c(h,u,s),c(h,0,f-p),c(h,-u,s)],"#2e140b")],x=.3;d.push(_r([c(-h-x,-u-x,s-.12),c(h+x,-u-x,s-.12),c(h+x,0,f-p),c(-h-x,0,f+p)],"#0f0504")),Tt(o+2)>.25&&d.push(_r([c(-h-x,u+x,s-.12),c(h+x,u+x,s-.12),c(h+x,0,f-p),c(-h-x,0,f+p)],"#180a06"));for(let g=0;g<3;g++){if(Tt(o+10+g)<.35)continue;let m=-h+(g+.5)*(n/3)-.18,v=s*(.3+.12*Tt(o+20+g)),b=-u-.02;d.push(_r([c(m,b,v),c(m+.36,b,v),c(m+.36,b,v+.5),c(m,b,v+.5)],Tt(o+30+g)>.45?"#ff8a1e":"#7a2408")),d.push(_r([c(m+.16,b-.01,v),c(m+.2,b-.01,v),c(m+.2,b-.01,v+.5),c(m+.16,b-.01,v+.5)],"#120503"))}return d}function G0({seed:i=5,arena:t=3}={}){let e=[{kind:"mesh",geometry:{kind:"box",size:[420,420,.2]},at:[0,0,-.1],color:"#43190f",keepColor:!0,material:{roughness:.97,shadow:!0}}],n=[],r=s=>Tt(i*31+s);for(let s=0;s<34;s++){let o=r(s)*6.283,a=1+r(s+100)*15;e.push(Vc([Math.cos(o)*a,Math.sin(o)*a,.006+s%5*4e-4],1+r(s+200)*3.2,"puff","#170603",.4+r(s+300)*.3,!1,r(s+400)*6))}for(let s=0;s<16;s++){let o=r(s+500)*6.283,a=2+r(s+600)*11;e.push(Vc([Math.cos(o)*a,Math.sin(o)*a,.009],1.6+r(s+700)*3,"glow","#ff4a0c",.2+r(s+800)*.2,!0))}for(let s=0;s<9;s++){let o=r(s+900)*6.283,a=2.5+r(s+950)*8;e.push(Vc([Math.cos(o)*a,Math.sin(o)*a,.012],1+r(s+970)*1.6,"crack","#0d0302",.8,!1,r(s+990)*6))}for(let s=0;s<190;s++){let o=r(s+1e3)*6.283,a=t*.45+r(s+1100)**.7*15,l=(.03+r(s+1200)*.14)*(a<t?.5:1);e.push(H0([Math.cos(o)*a,Math.sin(o)*a,l*.35],[l*(1+r(s+1300)),l,l*.8],[r(s+1400)*.8,r(s+1500)*.8,r(s+1600)*3.14],s%4?"#1a0805":"#5e2a18"))}for(let s=0;s<40;s++){let o=r(s+2e3)*6.283,a=t+2+r(s+2100)*12,l=.6+r(s+2200)*1.6;e.push(H0([Math.cos(o)*a,Math.sin(o)*a,.08+r(s+2300)*.2],[l,.12,.09],[0,(r(s+2400)-.5)*.7,r(s+2500)*3.14],"#140705"))}for(let s=0;s<30;s++){let o=s/30*6.283+(r(s+3e3)-.5)*.15,l=(Math.sin(o)>-.15?11.5:21)+r(s+3100)*6,c=Math.cos(o)*l,h=Math.sin(o)*l,u=o+Math.PI/2+(r(s+3200)-.5)*.6,f=1.5+r(s+3300)*1.6;e.push(...ow(c,h,u,2.2+r(s+3400)*2.2,1.8+r(s+3500),f,i+s*41)),r(s+3600)>.5&&n.push({at:[c*.93,h*.93,r(s+3700)>.5?f*.8:0],size:.8+r(s+3800)*1.2,seed:s*17+3})}for(let s=0;s<8;s++){let o=.25+s/8*2.65+(r(s+4e3)-.5)*.2,a=8.2+r(s+4100)*3;n.push({at:[Math.cos(o)*a,Math.sin(o)*a,0],size:.45+r(s+4200)*.6,seed:s*29+11})}return{ground:e,fires:n}}function W0(i,t){let e=[];for(let n of t){let{at:r,size:s,seed:o}=n;for(let[a,l,c]of[[0,"#c8200a",1],[1,"#ff6a10",.72],[2,"#ffd060",.42]])for(let h=0;h<2;h++){let u=.78+.3*Math.sin(i*(11+a*3+h*2)+o+h*3)+.12*Math.sin(i*23+o*a),f=s*c*(.9+h*.2),p=f*1.7*u;e.push({kind:"sprite",at:[r[0]+(h-.5)*s*.45,r[1]+a*.02,r[2]+p*.46],size:[f,p],texture:"flame",color:l,opacity:.92,rotation:Math.sin(i*7+o+a+h)*.09,intensity:1.15,additive:!0})}e.push({kind:"sprite",at:[r[0],r[1],r[2]+s*.6],size:s*4.2,texture:"glow",color:"#ff5a0c",opacity:.4+.08*Math.sin(i*9+o),additive:!0}),r[2]===0&&e.push(Vc([r[0],r[1],.02],s*4,"glow","#ff6a14",.45,!0));for(let a=0;a<3;a++){let l=(i*.33+Tt(o+a*5))%1;e.push({kind:"sprite",at:[r[0]+Math.sin(o+a+i)*.3+l*.8,r[1],r[2]+s+l*4.2],size:s*(.7+l*1.9),texture:"puff",color:"#2a0f0a",opacity:.5*Math.sin(Math.PI*l),rotation:o+l*2})}}return e}W();W();W();W();var X0=new Rn,Hc=new P,$s=class extends No{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new oe(t,3)),this.setAttribute("uv",new oe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new fr(e,6,1);return this.setAttribute("instanceStart",new Pn(n,3,0)),this.setAttribute("instanceEnd",new Pn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new fr(e,6,1);return this.setAttribute("instanceColorStart",new Pn(n,3,0)),this.setAttribute("instanceColorEnd",new Pn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ro(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),X0.setFromBufferAttribute(e),this.boundingBox.union(X0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Hc.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Hc)),Hc.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Hc));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};W();vt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Pt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yn.line={uniforms:wn.merge([vt.common,vt.fog,vt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var oi=class extends Se{constructor(t){super({type:"LineMaterial",uniforms:wn.clone(yn.line.uniforms),vertexShader:yn.line.vertexShader,fragmentShader:yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var uf=new ge,q0=new P,$0=new P,on=new ge,an=new ge,Mi=new ge,ff=new P,df=new ye,ln=new Fo,Y0=new P,Gc=new Rn,Wc=new mi,Si=new ge,wi,Zr;function Z0(i,t,e){return Si.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Si.multiplyScalar(1/Si.w),Si.x=Zr/e.width,Si.y=Zr/e.height,Si.applyMatrix4(i.projectionMatrixInverse),Si.multiplyScalar(1/Si.w),Math.abs(Math.max(Si.x,Si.y))}function aw(i,t){let e=i.matrixWorld,n=i.geometry,r=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,r.count);for(let a=0,l=o;a<l;a++){ln.start.fromBufferAttribute(r,a),ln.end.fromBufferAttribute(s,a),ln.applyMatrix4(e);let c=new P,h=new P;wi.distanceSqToSegment(ln.start,ln.end,h,c),h.distanceTo(c)<Zr*.5&&t.push({point:h,pointOnLine:c,distance:wi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function lw(i,t,e){let n=t.projectionMatrix,s=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;wi.at(1,Mi),Mi.w=1,Mi.applyMatrix4(t.matrixWorldInverse),Mi.applyMatrix4(n),Mi.multiplyScalar(1/Mi.w),Mi.x*=s.x/2,Mi.y*=s.y/2,Mi.z=0,ff.copy(Mi),df.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,p=h;f<p;f++){if(on.fromBufferAttribute(l,f),an.fromBufferAttribute(c,f),on.w=1,an.w=1,on.applyMatrix4(df),an.applyMatrix4(df),on.z>u&&an.z>u)continue;if(on.z>u){let b=on.z-an.z,_=(on.z-u)/b;on.lerp(an,_)}else if(an.z>u){let b=an.z-on.z,_=(an.z-u)/b;an.lerp(on,_)}on.applyMatrix4(n),an.applyMatrix4(n),on.multiplyScalar(1/on.w),an.multiplyScalar(1/an.w),on.x*=s.x/2,on.y*=s.y/2,an.x*=s.x/2,an.y*=s.y/2,ln.start.copy(on),ln.start.z=0,ln.end.copy(an),ln.end.z=0;let x=ln.closestPointToPointParameter(ff,!0);ln.at(x,Y0);let g=Xi.lerp(on.z,an.z,x),m=g>=-1&&g<=1,v=ff.distanceTo(Y0)<Zr*.5;if(m&&v){ln.start.fromBufferAttribute(l,f),ln.end.fromBufferAttribute(c,f),ln.start.applyMatrix4(o),ln.end.applyMatrix4(o);let b=new P,_=new P;wi.distanceSqToSegment(ln.start,ln.end,_,b),e.push({point:_,pointOnLine:b,distance:wi.origin.distanceTo(_),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var Jr=class extends Be{constructor(t=new $s,e=new oi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,r=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)q0.fromBufferAttribute(e,o),$0.fromBufferAttribute(n,o),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+q0.distanceTo($0);let s=new fr(r,2,1);return t.setAttribute("instanceDistanceStart",new Pn(s,1,0)),t.setAttribute("instanceDistanceEnd",new Pn(s,1,1)),this}raycast(t,e){let n=this.material.worldUnits,r=t.camera;if(r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;wi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Zr=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),Wc.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Zr*.5;else{let u=Math.max(r.near,Wc.distanceToPoint(wi.origin));c=Z0(r,u,l.resolution)}if(Wc.radius+=c,wi.intersectsSphere(Wc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Gc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Zr*.5;else{let u=Math.max(r.near,Gc.distanceToPoint(wi.origin));h=Z0(r,u,l.resolution)}Gc.expandByScalar(h),wi.intersectsBox(Gc)!==!1&&(n?aw(this,e):lw(this,r,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(uf),this.material.uniforms.resolution.value.set(uf.z,uf.w))}};W();var jr=class extends $s{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let r=0;r<e;r+=3)n[2*r]=t[r],n[2*r+1]=t[r+1],n[2*r+2]=t[r+2],n[2*r+3]=t[r+3],n[2*r+4]=t[r+4],n[2*r+5]=t[r+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let r=0;r<e;r+=3)n[2*r]=t[r],n[2*r+1]=t[r+1],n[2*r+2]=t[r+2],n[2*r+3]=t[r+3],n[2*r+4]=t[r+4],n[2*r+5]=t[r+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let r=0;r<e;r++)n[6*r]=t[r].x,n[6*r+1]=t[r].y,n[6*r+2]=t[r].z||0,n[6*r+3]=t[r+1].x,n[6*r+4]=t[r+1].y,n[6*r+5]=t[r+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Ma=class extends Jr{constructor(t=new jr,e=new oi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};W();W();var Ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};W();W();var _n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cw=new Wn(-1,1,1,-1,0,1),pf=class extends Ce{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},hw=new pf,Ei=class{constructor(t){this._mesh=new Be(hw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zs=class extends _n{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wn.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ei(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};W();var Sa=class extends _n{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Xc=class extends _n{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var qc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zs(Ys),this.copyPass.material.blending=jn,this.timer=new Uo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(o instanceof Sa?n=!0:o instanceof Xc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};W();var $c=class extends _n{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,n){let r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}};W();W();var J0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Js=class i extends _n{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(s,o,{type:ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Le(s,o,{type:ze,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Le(s,o,{type:ze,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=J0;this.highPassUniforms=wn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wn.clone(Ys.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,premultipliedAlpha:!0,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Gn,this._fsQuad=new Ei(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Pt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let r=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Se({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Js.BlurDirectionX=new Pt(1,0);Js.BlurDirectionY=new Pt(0,1);W();W();var wa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Yc=class extends _n{constructor(){super(),this.isOutputPass=!0,this.uniforms=wn.clone(wa.uniforms),this.material=new Ls({name:wa.name,uniforms:this.uniforms,vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader}),this._fsQuad=new Ei(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};W();W();var Ea={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Zc=class extends _n{constructor(t,e,n){super(),this.scene=t,this.camera=e;let r=n.focus!==void 0?n.focus:1,s=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new Le(1,1,{minFilter:Ae,magFilter:Ae,type:ze}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Ds,this._materialDepth.depthPacking=tu,this._materialDepth.blending=jn;let a=wn.clone(Ea.uniforms);a.tDepth.value=this._renderTargetDepth.texture,a.focus.value=r,a.aspect.value=e.aspect,a.aperture.value=s,a.maxblur.value=o,a.nearClip.value=e.near,a.farClip.value=e.far,this.materialBokeh=new Se({defines:Object.assign({},Ea.defines),uniforms:a,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader}),this.uniforms=a,this._fsQuad=new Ei(this.materialBokeh),this._oldClearColor=new Ft}render(t,e,n){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);let r=t.getClearAlpha(),s=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(r),t.autoClear=s}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};W();var Ta=16;function ai(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=(n^n>>>13)*1274126177,n=n^n>>>16,(n>>>0)/4294967296}var br=(i,t)=>`rgb(${Math.max(0,Math.min(255,Math.round(i[0]*t)))},${Math.max(0,Math.min(255,Math.round(i[1]*t)))},${Math.max(0,Math.min(255,Math.round(i[2]*t)))})`;function uw(i,t,e,n){let r=(l,c,h)=>{i.fillStyle=h,i.fillRect(t+l,c,1,1)},s=(l,c,h,u)=>br(l,1+(ai(h,u,n)-.5)*c),o=[134,96,67],a=[96,160,56];for(let l=0;l<Ta;l++)for(let c=0;c<Ta;c++)switch(e){case"grass_top":r(c,l,s(a,.3,c,l));break;case"dirt":r(c,l,s(o,.3,c,l));break;case"grass_side":{let h=3+Math.floor(ai(c,0,n+7)*3);r(c,l,l<h?s(a,.3,c,l):s(o,.3,c,l));break}case"stone":{let h=ai(Math.floor(c/3),Math.floor(l/3),n+3)>.62?.82:1;r(c,l,br([128,128,128],h*(1+(ai(c,l,n)-.5)*.18)));break}case"sand":r(c,l,s([219,207,142],.16,c,l));break;case"water":{let h=Math.sin((c+l*.6)*.9+ai(c,l,n)*.8)*.5+.5;r(c,l,br([52,100,210],.85+h*.3));break}case"log_side":{let h=.78+ai(c,0,n+5)*.3;r(c,l,br([110,85,50],h*(1+(ai(c,l,n)-.5)*.12)));break}case"log_top":{let h=Math.max(Math.abs(c-7.5),Math.abs(l-7.5)),u=h>6.5;r(c,l,u?br([110,85,50],.9):br([176,140,86],.85+Math.floor(h)%2*.22));break}case"leaves":r(c,l,ai(c,l,n)>.78?"rgb(28,70,22)":s([52,120,38],.5,c,l));break;case"planks":{let h=l%4===3;r(c,l,h?br([120,88,48],.75):s([176,138,84],.14,c,l));break}case"coal":{let h=ai(Math.floor(c/2),Math.floor(l/2),n+11)>.8&&ai(c,l,n+2)>.25;r(c,l,h?"rgb(32,32,34)":br([128,128,128],1+(ai(c,l,n)-.5)*.18));break}}}var Mr;function j0(){if(Mr)return Mr;let i=document.createElement("canvas");i.width=Ta*na.length,i.height=Ta;let t=i.getContext("2d");return na.forEach((e,n)=>uw(t,n*Ta,e,n+1)),Mr=new Jn(i),Mr.colorSpace=Ue,Mr.magFilter=Ae,Mr.minFilter=Ae,Mr.generateMipmaps=!1,Mr}var fw=[{n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],k:1,part:"top"},{n:[0,0,-1],c:[[0,1,0],[1,1,0],[1,0,0],[0,0,0]],k:.5,part:"bottom"},{n:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],k:.8,part:"side"},{n:[-1,0,0],c:[[0,1,0],[0,0,0],[0,0,1],[0,1,1]],k:.8,part:"side"},{n:[0,1,0],c:[[1,1,0],[0,1,0],[0,1,1],[1,1,1]],k:.68,part:"side"},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],k:.68,part:"side"}];function K0(i){let t=(h,u,f)=>`${h},${u},${f}`,e=new Set;for(let[h,u,f,p]of i)p!=="water"&&e.add(t(h,u,f));let n=new Set;for(let[h,u,f,p]of i)p==="water"&&n.add(t(h,u,f));let r=[],s=[],o=[],a=[],l=na.length;for(let[h,u,f,p]of i){let d=qp(p);for(let x of fw){let g=h+x.n[0],m=u+x.n[1],v=f+x.n[2];if(p==="water"?e.has(t(g,m,v))||n.has(t(g,m,v)):e.has(t(g,m,v)))continue;let _=na.indexOf(d[x.part]),w=_/l,T=(_+1)/l,y=r.length/3,M=[[w,0],[T,0],[T,1],[w,1]];x.c.forEach((D,A)=>{r.push(h+D[0],u+D[1],f+D[2]),s.push(M[A][0],M[A][1]),o.push(x.k,x.k,x.k)}),a.push(y,y+1,y+2,y,y+2,y+3)}}let c=new Ce;return c.setAttribute("position",new oe(r,3)),c.setAttribute("uv",new oe(s,2)),c.setAttribute("color",new oe(o,3)),c.setIndex(a),c}W();function tg(i){let t=i%2147483646+1;return()=>(t=t*48271%2147483647)/2147483647}function eg(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function js(i,t,e,n,r){let s=i.createRadialGradient(t,e,0,t,e,n);for(let[o,a]of r)s.addColorStop(o,a);i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill()}var ke=i=>`rgba(255,255,255,${i})`,dw={glow(i){js(i,128,128,128,[[0,ke(1)],[.18,ke(.7)],[.45,ke(.22)],[.75,ke(.05)],[1,ke(0)]])},flame(i,t){i.filter="blur(3px)",i.fillStyle=ke(.92),i.beginPath(),i.moveTo(128,6),i.bezierCurveTo(150,70,112,92,172,110),i.bezierCurveTo(190,90,188,66,196,52),i.bezierCurveTo(236,120,232,214,128,248),i.bezierCurveTo(30,222,30,140,66,82),i.bezierCurveTo(70,112,84,122,94,124),i.bezierCurveTo(76,72,126,52,128,6),i.fill(),i.filter="none";for(let e=0;e<26;e++)js(i,70+t()*116,130+t()*100,10+t()*22,[[0,ke(.55)],[1,ke(0)]])},puff(i,t){let e=[[128,132,70]];for(let r=0;r<13;r++){let s=r/13*Math.PI*2+t()*.4,o=50+t()*24;e.push([128+Math.cos(s)*o,128+Math.sin(s)*o*.85,24+t()*20])}let n=(r,s,o,a)=>{i.fillStyle=a;for(let[l,c,h]of e)i.beginPath(),i.arc(l+r*h,c+s*h,h*o,0,Math.PI*2),i.fill()};n(0,0,1,"rgb(158,150,148)"),i.globalCompositeOperation="source-atop",n(-.16,-.24,.8,"rgb(212,206,204)"),n(-.26,-.4,.46,"rgb(255,255,255)"),i.globalCompositeOperation="source-over"},ring(i){js(i,128,128,128,[[0,ke(0)],[.7,ke(0)],[.86,ke(.35)],[.93,ke(1)],[1,ke(0)]])},shadow(i){js(i,128,128,128,[[0,ke(.85)],[.45,ke(.6)],[1,ke(0)]])},crack(i,t){i.strokeStyle=ke(1),i.lineCap="round";for(let e=0;e<13;e++){let n=e/13*Math.PI*2+t()*.4,r=128,s=128,o=6;for(let a=0;a<7&&Math.hypot(r-128,s-128)<112;a++){let l=r+Math.cos(n)*(10+t()*16),c=s+Math.sin(n)*(10+t()*16);i.lineWidth=o,i.beginPath(),i.moveTo(r,s),i.lineTo(l,c),i.stroke(),r=l,s=c,n+=(t()-.5)*1.1,o*=.76}}},star(i){i.fillStyle=ke(1);let t=(e,n,r)=>{i.save(),i.translate(128,128),i.rotate(e),i.beginPath(),i.moveTo(-n,0),i.lineTo(0,-r),i.lineTo(n,0),i.lineTo(0,r),i.closePath(),i.fill(),i.restore()};t(0,128,5),t(Math.PI/2,92,4),t(Math.PI/4,56,3),t(-Math.PI/4,56,3),js(i,128,128,46,[[0,ke(1)],[.35,ke(.75)],[1,ke(0)]])}},Q0=new Map;function ng(i){let t=Q0.get(i);if(!t){let[e,n]=eg(256,256);dw[i](n,tg(4321)),t=new Jn(e),t.colorSpace=Ue,Q0.set(i,t)}return t}function ig(i){let[r,s]=eg(4096,2048),o=tg(i.seed??11),a=(d,x)=>{let g=new Ft(d).convertLinearToSRGB();return`rgba(${Math.round(g.r*255)},${Math.round(g.g*255)},${Math.round(g.b*255)},${x})`},l=s.createLinearGradient(0,0,0,2048);l.addColorStop(0,i.top),l.addColorStop(.34,i.top),l.addColorStop(.497,i.horizon),l.addColorStop(.505,i.ground),l.addColorStop(1,i.ground),s.fillStyle=l,s.fillRect(0,0,4096,2048);let c=(d,x)=>{for(let g of[-4096,0,4096])x(d+g)},h=(d,x,g,m,v,b)=>c(d,_=>{s.save(),s.translate(_,x),s.scale(g/100,m/100),js(s,0,0,100,[[0,a(v,b)],[.6,a(v,b*.55)],[1,a(v,0)]]),s.restore()});for(let d=0;d<900&&(i.stars??0)>0;d++)s.fillStyle=`rgba(255,236,220,${(i.stars??0)*(.25+o()*.7)})`,s.fillRect(o()*4096,o()*1024*.95,2+o()*2,2+o()*2);s.globalCompositeOperation="lighter";for(let d=0;d<46;d++)h(o()*4096,1024-o()*60,90+o()*260,40+o()*150,i.horizon,.22+o()*.3);s.globalCompositeOperation="source-over";let u=i.smoke??"#160405";for(let d=0;d<340;d++){let x=o()**.8;h(o()*4096,964-x*560,60+o()*250,24+o()*90,u,.1+o()*.28)}s.fillStyle=i.ground,s.fillRect(0,1030,4096,1018);let f=i.skyline??"#0c0203";for(let[d,x,g]of[[0,1.55,.6],[1,1,1]]){let m=0;for(;m<4096;){let v=46+o()*130,b=(10+o()*58)*x,_=10+o()*26;if(s.fillStyle=a(f,g),s.beginPath(),s.moveTo(m,1032),s.lineTo(m,1024-b),s.lineTo(m-14,1024-b+4),s.lineTo(m+v*.22,1024-b-_),s.lineTo(m+v*(o()<.3?.5:.78),1024-b-_*(o()<.3?.3:1)),s.lineTo(m+v+14,1024-b+4),s.lineTo(m+v,1024-b),s.lineTo(m+v,1032),s.fill(),o()<.28&&s.fillRect(m+v*o(),1024-b-_-20-o()*46,3,70),d===1)for(let w=0;w<4;w++)o()<.3&&(s.fillStyle=`rgba(255,${120+Math.round(o()*90)},40,0.9)`,s.fillRect(m+8+o()*(v-20),1024-b+6+o()*b*.5,5,8));m+=v*(.75+o()*.6)}}let p=new Jn(r);return p.colorSpace=Ue,p.mapping=Bs,p}W();var Ti=14,Aa=5;function rg(i){let t=i+Aa*2,e=new Ce;e.setAttribute("position",new nn(new Float32Array(t*Ti*3),3)),e.setAttribute("normal",new nn(new Float32Array(t*Ti*3),3));let n=[];for(let r=0;r+1<t;r++)for(let s=0;s<Ti;s++){let o=r*Ti+s,a=r*Ti+(s+1)%Ti,l=o+Ti,c=a+Ti;n.push(o,a,l,a,c,l)}return e.setIndex(n),e}function sg(i,t,e){let n=i.getAttribute("position"),r=i.getAttribute("normal"),s=t.map(d=>new P(...d)),o=s.map((d,x)=>s[Math.min(x+1,s.length-1)].clone().sub(s[Math.max(x-1,0)]));o.forEach(d=>d.lengthSq()<1e-12?d.set(0,0,1):d.normalize());let a=[],l=new P(1,0,0);Math.abs(o[0].x)>.9&&l.set(0,1,0),o.forEach((d,x)=>{x>0&&(l=l.clone().applyQuaternion(new Hn().setFromUnitVectors(o[x-1],d))),l=l.clone().addScaledVector(d,-l.dot(d)).normalize(),a.push(l)});let c=0,h=new P,u=new P,f=new P,p=(d,x)=>{let g=o[d],m=a[d],v=e[d];f.crossVectors(g,m);for(let b=0;b<Ti;b++){let _=b/Ti*Math.PI*2;u.copy(m).multiplyScalar(Math.cos(_)*Math.cos(x)).addScaledVector(f,Math.sin(_)*Math.cos(x)).addScaledVector(g,Math.sin(x)),h.copy(s[d]).addScaledVector(u,v),n.setXYZ(c,h.x,h.y,h.z),r.setXYZ(c,u.x,u.y,u.z),c++}};for(let d=0;d<Aa;d++)p(0,-Math.PI/2+d/Aa*(Math.PI/2));for(let d=0;d<s.length;d++)p(d,0);for(let d=1;d<=Aa;d++)p(s.length-1,d/Aa*(Math.PI/2));n.needsUpdate=r.needsUpdate=!0}var og={uniforms:{tDiffuse:{value:null},size:{value:new Pt(1,1)},center:{value:new Pt(.5,.5)},radialStrength:{value:0},aberration:{value:0},vignette:{value:0},saturation:{value:1},contrast:{value:1},impact:{value:0},impactColor:{value:new Ft(1,1,1)},flash:{value:0},flashColor:{value:new Ft(1,1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 size; uniform vec2 center;
uniform float radialStrength; uniform float aberration; uniform float vignette; uniform float saturation; uniform float contrast;
uniform float impact; uniform vec3 impactColor; uniform float flash; uniform vec3 flashColor;
varying vec2 vUv;
void main() {
  vec2 d = vUv - center;
  vec3 col = vec3(0.0);
  if (radialStrength > 0.001) {
    for (int i = 0; i < 9; i++) col += texture2D(tDiffuse, center + d * (1.0 - radialStrength * float(i) / 8.0)).rgb;
    col /= 9.0;
  } else col = texture2D(tDiffuse, vUv).rgb;
  if (aberration > 0.05) {
    vec2 shift = (vUv - 0.5) * aberration * 2.0 / size;
    col.r = mix(col.r, texture2D(tDiffuse, vUv + shift).r, 0.85);
    col.b = mix(col.b, texture2D(tDiffuse, vUv - shift).b, 0.85);
  }
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, saturation);
  col = clamp((col - 0.5) * contrast + 0.5, 0.0, 1.0);
  if (impact > 0.001) col = mix(col, mix(vec3(0.015, 0.0, 0.01), impactColor, smoothstep(0.5, 0.56, luma)), impact);
  vec2 q = (vUv - 0.5) * vec2(size.x / size.y, 1.0);
  col *= 1.0 - vignette * smoothstep(0.42, 1.05, length(q));
  // An exposure burst: highlights blow out while the darks keep their depth (a plain mix turns them grey).
  if (flash > 0.0) col = min(col * (1.0 + 1.2 * flash) + flashColor * flash * (0.12 + 0.45 * flash), 1.0);
  gl_FragColor = vec4(col, 1.0);
}`};W();function ag(i){let t=i;return()=>(t=t*48271%2147483647)/2147483647}function mf(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ca(i,t,e,n,r){let{width:s,height:o}=i.canvas;i.fillStyle=r;for(let a=0;a<e;a++){let l=t()*s,c=o*(.08+.84*t()),h=n[0]+t()*(n[1]-n[0]);for(let u of[-s,0,s])i.beginPath(),i.ellipse(l+u,c,h,h*(.5+t()*.5),t()*3,0,Math.PI*2),i.fill()}}var pw={paper(i,t){i.fillStyle="#ffffff",i.fillRect(0,0,1024,512);for(let e=0;e<9e3;e++){let n=t()*1024,r=t()*512,s=t()*Math.PI,o=3+t()*12;i.strokeStyle=`rgba(120,105,80,${.04+t()*.1})`,i.beginPath(),i.moveTo(n,r),i.lineTo(n+Math.cos(s)*o,r+Math.sin(s)*o),i.stroke()}},layers(i,t){i.fillStyle="#ffffff",i.fillRect(0,0,1024,512);for(let e=0;e<512;e+=8)i.fillStyle=`rgba(95,85,70,${.25+t()*.25})`,i.fillRect(0,e,1024,1+t()*2)},wood(i,t){i.fillStyle="#ffffff",i.fillRect(0,0,1024,512);for(let e=0;e<260;e++)i.fillStyle=`rgba(0,0,0,${t()*.14})`,i.fillRect(0,t()*512,1024,1+t()*7)},earth(i,t){i.fillStyle="#1c5fa8",i.fillRect(0,0,1024,512),Ca(i,t,26,[30,75],"#3f8a5a"),Ca(i,t,140,[5,28],"#3f8a5a"),Ca(i,t,70,[4,18],"#8a8c5a"),Ca(i,t,420,[3,14],"rgba(255,255,255,0.12)"),i.fillStyle="#eef4fa",i.fillRect(0,0,1024,26),i.fillRect(0,486,1024,26)},moon(i,t){i.fillStyle="#d9d9d4",i.fillRect(0,0,1024,512),Ca(i,t,24,[30,90],"rgba(90,90,95,0.28)");for(let e=0;e<420;e++){let n=t()*1024,r=t()*512,s=2+t()**3*30;i.fillStyle="rgba(80,80,85,0.25)",i.beginPath(),i.arc(n,r,s,0,7),i.fill(),i.strokeStyle="rgba(255,255,255,0.45)",i.lineWidth=1+s/14,i.beginPath(),i.arc(n,r,s,.6,3.4),i.stroke()}},windows(i,t){i.fillStyle="#ffffff",i.fillRect(0,0,256,512);for(let e=12;e<500;e+=24)for(let n=12;n<240;n+=28)i.fillStyle=t()<.3?"#ffe2a0":"#5d6478",i.fillRect(n,e,15,12)}};function lg(i,t=[1,1]){let[e,n]=mf(i==="windows"?256:1024,512);pw[i](n,ag(1234));let r=new Jn(e);return r.colorSpace=Ue,r.wrapS=r.wrapT=Ui,r.repeat.set(t[0],t[1]),r.anisotropy=8,r}function cg(i,t,e){let[n,r]=mf(t,e),s=r.createLinearGradient(0,0,0,e);s.addColorStop(0,i.top),s.addColorStop(1,i.bottom),r.fillStyle=s,r.fillRect(0,0,t,e);let o=ag(77);for(let l=0;l<260&&(i.stars??0)>0;l++)r.fillStyle=`rgba(255,255,255,${(i.stars??0)*(.2+o()*.6)})`,r.beginPath(),r.arc(o()*t,o()*e,.6+o()*1.8,0,7),r.fill();let a=new Jn(n);return a.colorSpace=Ue,a}var mw=i=>{for(let t=3;t<i.length;t+=4)if(i[t]<255)return!0;return!1};async function hg(i){let t=new Image;t.src=i.url,await t.decode().catch(()=>{throw new Error("openscene: a textureImage() picture could not be decoded")});let{naturalWidth:e,naturalHeight:n}=t,[,r]=mf(e,n);r.drawImage(t,0,0);let s=mw(r.getImageData(0,0,e,n).data),o=new rn(t);return o.colorSpace=Ue,o.wrapS=Ui,o.anisotropy=8,o.needsUpdate=!0,{texture:o,pixels:e*n,alpha:s}}var Kr=i=>Math.pow(Math.max(0,Math.min(1,i)),2.2);function ug(i,t){i.transparent!==t&&(i.transparent=t,i.needsUpdate=!0)}var gf=class{constructor(t){this.options=t;let{width:e,height:n,pixelRatio:r}=t;this.pixelWidth=e*r,this.pixelHeight=n*r,document.body.style.cssText=`margin:0;background:${t.background};overflow:hidden`;let s=document.createElement("div");s.style.cssText=`position:relative;width:${this.pixelWidth}px;height:${this.pixelHeight}px;overflow:hidden`,document.body.appendChild(s),this.renderer=new Tc({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(this.pixelWidth,this.pixelHeight),this.renderer.setClearColor(t.background,1),this.renderer.domElement.style.cssText="position:absolute;left:0;top:0",s.appendChild(this.renderer.domElement),this.exposure.width=this.pixelWidth,this.exposure.height=this.pixelHeight,this.exposure.style.cssText="position:absolute;left:0;top:0;display:none",s.appendChild(this.exposure);for(let l of[this.textLayer,this.captionLayer,this.overlayLayer])l.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none",s.appendChild(l);this.plainBackground=new Ft(t.background),this.scene.background=this.plainBackground,this.scene.add(this.ambient,this.envLights),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fr;let o=new Ns(16777215,2.2);o.position.set(-3,-5,6),this.lightRig.add(o),this.scene.add(this.lightRig);let a=new Le(this.pixelWidth,this.pixelHeight,{type:ze,samples:t.samples??4});this.composer=new qc(this.renderer,a),this.composer.setSize(this.pixelWidth,this.pixelHeight),this.composer.addPass(new $c(this.scene,this.camera)),this.bloom=new Js(new Pt(this.pixelWidth,this.pixelHeight),.45*t.glow,.2,.8),this.bloom.enabled=t.glow>0,this.composer.addPass(this.bloom),this.bokeh=new Zc(this.scene,this.camera,{focus:1,aperture:0,maxblur:.01}),this.bokeh.enabled=!1,this.composer.addPass(this.bokeh),this.composer.addPass(new Yc),this.finish=new Zs(og),this.finish.enabled=!1,this.composer.addPass(this.finish)}options;renderer;scene=new vo;composer;bloom;camera=new Xe;cameraKind="";entries=new Map;textLayer=document.createElement("div");captionLayer=document.createElement("div");overlayLayer=document.createElement("div");textNodes=new Map;images=new Map;pixelWidth;pixelHeight;lightRig=new Vn;ambient=new Do(16777215,1.1);envLights=new Vn;plainBackground;sky;bokeh;finish;panorama;exposure=document.createElement("canvas");k(){return this.options.pixelRatio}missing(t){let e=new Set(t),n=[...this.images.values()].reduce((r,s)=>r+s.pixels,0);for(let[r,s]of this.images){if(n<=32e6)break;e.has(r)||(n-=s.pixels,s.texture.dispose(),s.variants.forEach(o=>o.dispose()),this.images.delete(r))}return t.filter(r=>!this.images.has(r))}async load(t){for(let[e,n]of Object.entries(t))this.images.set(e,{...await hg(n),variants:new Map})}image(t,e=[1,1]){let n=this.images.get(t);if(!n)throw new Error(`openscene: picture ${t} was not loaded`);if(this.images.delete(t),this.images.set(t,n),e[0]===1&&e[1]===1)return n;let r=e.join(","),s=n.variants.get(r);return s||(s=n.texture.clone(),s.repeat.set(e[0],e[1]),s.wrapT=Ui,s.needsUpdate=!0,n.variants.set(r,s)),{texture:s,alpha:n.alpha}}environment(t){if(this.lightRig.visible=!t?.lights,this.ambient.color.set(t?.ambient?.color??"#ffffff"),this.ambient.intensity=t?.ambient?.intensity??1.1,t?.sky){let n=JSON.stringify(t.sky);this.sky?.key!==n&&(this.sky?.texture.dispose(),this.sky={key:n,texture:cg(t.sky,this.pixelWidth,this.pixelHeight)}),this.scene.background=this.sky.texture}else this.scene.background=this.plainBackground;if(t?.panorama){let n=JSON.stringify(t.panorama);this.panorama?.key!==n&&(this.panorama?.texture.dispose(),this.panorama={key:n,texture:ig(t.panorama)}),this.scene.background=this.panorama.texture,this.scene.backgroundRotation.set(Math.PI/2,0,0)}this.scene.fog=t?.fog?new xo(t.fog.color,t.fog.near,t.fog.far):null;let e=t?.lights??[];for(;this.envLights.children.length>e.length;){let n=this.envLights.children[this.envLights.children.length-1];n.shadow.map?.dispose(),this.envLights.remove(n,n.target)}for(;this.envLights.children.length<e.length;){let n=new Ns;n.shadow.mapSize.set(2048,2048),n.shadow.radius=4,n.shadow.bias=-5e-4,this.envLights.add(n)}if(e.forEach((n,r)=>{let s=this.envLights.children[r];s.color.set(n.color),s.intensity=n.intensity;let o=new P(...n.from).normalize(),a=r===0?t?.shadow:void 0,l=new P(...a?.center??[0,0,0]),c=a?.radius??1;if(s.position.copy(l).addScaledVector(o,c*3),s.target.position.copy(l),s.target.updateMatrixWorld(),s.castShadow=!!a,a){let h=s.shadow.camera;h.left=h.bottom=-c,h.right=h.top=c,h.near=c*.5,h.far=c*6,h.updateProjectionMatrix()}}),this.bokeh.enabled=!!t?.focus,t?.focus){this.bokeh.camera=this.camera;let n=this.bokeh.materialBokeh.uniforms;n.focus.value=t.focus.distance,n.aperture.value=t.focus.aperture,n.maxblur.value=t.focus.maxBlur??.01,n.nearClip.value=this.camera.near,n.farClip.value=this.camera.far,n.aspect.value=this.pixelWidth/this.pixelHeight}}setCamera(t){let e=this.pixelWidth/this.pixelHeight,n=t.orthographic?"o":"p";n!==this.cameraKind&&(this.camera=t.orthographic?new Wn(-1,1,1,-1):new Xe,this.cameraKind=n,this.composer.passes[0].camera=this.camera);let r=this.camera;r instanceof Xe?(r.fov=t.fov,r.aspect=e):(r.left=-t.halfHeight*e,r.right=t.halfHeight*e,r.top=t.halfHeight,r.bottom=-t.halfHeight),r.near=t.near,r.far=t.far,r.up.set(...t.up),r.position.set(...t.position),r.lookAt(...t.target),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),this.lightRig.position.copy(r.position),this.lightRig.quaternion.copy(r.quaternion)}worldPerPixel(t){let e=this.camera;return e instanceof Wn?(e.top-e.bottom)/this.pixelHeight:2*e.position.distanceTo(t)*Math.tan(e.fov*Math.PI/360)/this.pixelHeight}entry(t,e,n,r,s){s.add(t);let o=this.entries.get(t);return o&&(o.kind!==e||o.signature!==n)&&(this.drop(t),o=void 0),o||(o=r(),o.kind=e,o.signature=n,this.scene.add(o.object),this.entries.set(t,o)),o}drop(t){let e=this.entries.get(t);e&&(this.scene.remove(e.object),e.dispose(),this.entries.delete(t))}line(t,e){let n=!!t.dashed,s=this.entry(t.id,"line",`${n}|${t.arrow}|${t.depthTest}|${t.hiddenDashed}`,()=>{let u=new Vn,f=new jr,p=new oi({color:16777215,linewidth:2,transparent:!0,dashed:n,dashSize:.18,gapSize:.12,depthTest:t.depthTest!==!1,alphaToCoverage:!1,polygonOffset:!1}),d=new Ma(f,p);if(d.renderOrder=2,u.add(d),t.hiddenDashed){let g=new Ma(f,new oi({transparent:!0,depthFunc:Lr,dashed:!0,polygonOffset:!1}));g.renderOrder=1,g.name="back",u.add(g)}let x;return t.arrow&&(x=new Be(new To(.5,1.6,14),new Gn({transparent:!0,depthTest:t.depthTest!==!1})),x.name="head",x.renderOrder=2,u.add(x)),{object:u,kind:"",signature:"",dispose:()=>{f.dispose(),p.dispose(),u.getObjectByName("back")?.material?.dispose(),x?.geometry.dispose(),x?.material?.dispose()}}},e).object,o=s.children[0],a=o.material,l=t.points.flatMap(u=>[u[0],u[1],u[2]]);o.geometry.setPositions(l),a.color.set(t.color),a.opacity=Kr(t.opacity),a.linewidth=t.width*this.k(),a.resolution.set(this.pixelWidth,this.pixelHeight),n&&(o.computeLineDistances(),a.dashSize=this.worldPerPixel(new P(...t.points[0]))*7*this.k(),a.gapSize=a.dashSize);let c=s.getObjectByName("back");if(c){let u=c.material;u.color.set(t.color),u.opacity=Kr(t.opacity*.45),u.linewidth=a.linewidth,u.resolution.copy(a.resolution),c.computeLineDistances(),u.dashSize=this.worldPerPixel(new P(...t.points[0]))*7*this.k(),u.gapSize=u.dashSize}let h=s.getObjectByName("head");if(h&&t.points.length>=2){let u=new P(...t.points[t.points.length-1]),f=new P(...t.points[t.points.length-2]),p=u.clone().sub(f).normalize(),d=this.worldPerPixel(u)*14*this.k();h.scale.setScalar(d*.6),h.position.copy(u).addScaledVector(p,-d*.4),h.quaternion.setFromUnitVectors(new P(0,1,0),p);let x=h.material;x.color.set(t.color),x.opacity=Kr(t.opacity)}}geometry(t){switch(t.kind){case"sphere":return new Is(1,40,24);case"globe":return new Is(1,128,64).rotateX(Math.PI/2);case"box":return new lr(1,1,1);case"cylinder":return new Ps(t.radiusTop,t.radiusBottom,t.height,36).rotateX(Math.PI/2);case"torus":return new Co(t.radius,t.tube,20,64);case"polygon":{let e=new Ce,n=[],r=t.points;for(let s=1;s+1<r.length;s++)n.push(...r[0],...r[s],...r[s+1]);return e.setAttribute("position",new oe(n,3)),e.computeVertexNormals(),e}}}voxels(t,e){let n=2166136261;for(let o of t.blocks)for(let a of o){let l=String(a);for(let c=0;c<l.length;c++)n=Math.imul(n^l.charCodeAt(c),16777619);n=Math.imul(n^44,16777619)}let s=this.entry(t.id,"voxels",`${t.blocks.length}:${n}`,()=>{let o=K0(t.blocks),a=new Gn({map:j0(),vertexColors:!0,transparent:!0});return{object:new Be(o,a),kind:"",signature:"",dispose:()=>{o.dispose(),a.dispose()}}},e).object;s.position.set(...t.position),s.scale.setScalar(t.size),s.material.opacity=t.opacity>=.999?1:Kr(t.opacity)}mesh(t,e){let n=t.geometry,r=n.kind==="polygon",s=t.material?.image,o=JSON.stringify(n.kind==="sphere"||n.kind==="globe"||n.kind==="box"?{kind:n.kind}:n)+t.shading+!!t.edges+!!t.occlude+JSON.stringify(t.material?{...t.material,image:!!s}:0),l=this.entry(t.id,"mesh",o,()=>{let u=new Vn,f=this.geometry(n),p=t.material,d=s?this.image(s,p?.repeat).texture:null,x=d??(p?.texture?lg(p.texture,p.repeat):null),g=p?.halo?gw():t.shading==="lit"?new Ur({transparent:!0,roughness:p?.roughness??(d?1:.45),metalness:0,side:p?gi:vn,map:x}):new Gn({map:d,transparent:!0,side:vn,depthWrite:!!t.edges||!!t.occlude,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),m=new Be(f,g);m.castShadow=m.receiveShadow=!!p?.shadow,u.add(m);let v=[f,g];if(x&&!d&&v.push(x),t.edges){let b=new jr,_=new Ao(f,25);b.setPositions(Array.from(_.getAttribute("position").array)),_.dispose();let w=new Jr(b,new oi({transparent:!0,depthTest:!0,polygonOffset:!1})),T=new Jr(b,new oi({transparent:!0,depthTest:!0,depthFunc:Lr,dashed:!0,polygonOffset:!1}));w.renderOrder=2,T.renderOrder=1,u.add(w,T),v.push(b,w.material,T.material)}return{object:u,kind:"",signature:"",dispose:()=>v.forEach(b=>b.dispose())}},e).object,h=l.children[0].material;if(h instanceof Se)h.uniforms.color.value.set(t.color),h.uniforms.opacity.value=t.opacity;else{h.color.set(t.color),h.opacity=Kr(t.opacity);let u=!1;if(s){let f=this.image(s,t.material.repeat);h.map=f.texture,u=f.alpha}if(t.material){let f=t.opacity>=.999&&!u;ug(h,!f),h.depthWrite=f}h instanceof Ur&&t.material?.emissive&&(h.emissive.set(t.color),h.emissiveIntensity=t.material.emissive,h.emissiveMap=h.map)}if(!r){l.position.set(...t.position),l.rotation.set(...t.rotation??[0,0,0]);let u=t.scale??[1,1,1],f=n.kind==="sphere"||n.kind==="globe"?[n.radius,n.radius,n.radius]:n.kind==="box"?[n.size[0],n.size[1],n.size[2]]:[1,1,1];l.scale.set(u[0]*f[0],u[1]*f[1],u[2]*f[2])}if(t.edges){let[u,f]=[l.children[1],l.children[2]];for(let[d,x]of[[u,Kr(t.opacity)],[f,Kr(t.edges.hiddenOpacity*t.opacity)]]){let g=d.material;g.color.set(t.edges.color),g.opacity=x,g.linewidth=t.edges.width*this.k(),g.resolution.set(this.pixelWidth,this.pixelHeight)}let p=f.material;p.dashSize=this.worldPerPixel(l.position)*7*this.k()/Math.max(l.scale.x,1e-6),p.gapSize=p.dashSize,f.computeLineDistances()}}tube(t,e){let r=this.entry(t.id,"tube",`${t.points.length}`,()=>{let o=rg(t.points.length),a=new Be(o,new Ur({roughness:.55,metalness:0}));return a.frustumCulled=!1,a.castShadow=!0,{object:a,kind:"",signature:"",dispose:()=>{o.dispose(),a.material.dispose()}}},e).object;sg(r.geometry,t.points,t.radii);let s=r.material;s.color.set(t.color),s.opacity=t.opacity,ug(s,t.opacity<.999)}sprite(t,e){let r=this.entry(t.id,"sprite",`${t.texture}|${t.additive}|${t.flat}|${t.depthTest}`,()=>{let o={map:ng(t.texture),transparent:!0,depthWrite:!1,depthTest:t.depthTest,fog:!t.additive,blending:t.additive?Vi:ki};if(t.flat){let l=new Nr(1,1),c=new Gn({...o,side:vn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return{object:new Be(l,c),kind:"",signature:"",dispose:()=>{l.dispose(),c.dispose()}}}let a=new Dr(o);return{object:new Mo(a),kind:"",signature:"",dispose:()=>a.dispose()}},e).object,s=r.material;s.color.set(t.color).multiplyScalar(t.intensity),s.opacity=Math.max(0,Math.min(1,t.opacity)),s instanceof Dr?s.rotation=t.rotation:r.rotation.z=t.rotation,r.position.set(...t.position),r.scale.set(t.size[0],t.size[1],1)}ribbon(t,e){let n=t.left.length,s=this.entry(t.id,"ribbon",`${n}|${t.additive}|${t.depthTest}`,()=>{let c=new Ce;c.setAttribute("position",new nn(new Float32Array(n*6),3)),c.setAttribute("color",new nn(new Float32Array(n*8),4));let h=[];for(let p=0;p+1<n;p++)h.push(2*p,2*p+1,2*p+2,2*p+1,2*p+3,2*p+2);c.setIndex(h);let u=new Gn({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:t.depthTest,side:vn,fog:!1,forceSinglePass:!0,blending:t.additive?Vi:ki}),f=new Be(c,u);return f.frustumCulled=!1,{object:f,kind:"",signature:"",dispose:()=>{c.dispose(),u.dispose()}}},e).object,o=s.geometry.getAttribute("position"),a=s.geometry.getAttribute("color"),l=new Ft(t.color).multiplyScalar(t.intensity);for(let c=0;c<n;c++){let h=Math.max(0,Math.min(1,(t.alphas[c]??1)*t.opacity));o.setXYZ(2*c,...t.left[c]),o.setXYZ(2*c+1,...t.right[c]),a.setXYZW(2*c,l.r,l.g,l.b,h),a.setXYZW(2*c+1,l.r,l.g,l.b,h)}o.needsUpdate=a.needsUpdate=!0}finishing(t){if(this.finish.enabled=!!t,!t)return;let e=this.finish.uniforms;e.size.value.set(this.pixelWidth,this.pixelHeight),e.center.value.set((t.radial?.x??this.options.width/2)/this.options.width,1-(t.radial?.y??this.options.height/2)/this.options.height),e.radialStrength.value=t.radial?.strength??0,e.aberration.value=(t.aberration??0)*this.k(),e.vignette.value=t.vignette??0,e.saturation.value=t.saturation??1,e.contrast.value=t.contrast??1,e.impact.value=t.impact?.amount??0,t.impact&&e.impactColor.value.set(t.impact.color).convertLinearToSRGB(),e.flash.value=t.flash?.amount??0,t.flash&&e.flashColor.value.set(t.flash.color).convertLinearToSRGB()}blur(t){let e=this.exposure.getContext("2d");t.forEach((n,r)=>{this.render(n),e.globalAlpha=1/(r+1),e.drawImage(this.renderer.domElement,0,0)}),this.exposure.style.filter=this.renderer.domElement.style.filter,this.exposure.style.display="block"}texts(t){let e=new Set,n=this.k();for(let r of t){e.add(r.id);let s=this.textNodes.get(r.id);s||(s=document.createElement("div"),s.style.cssText=`position:absolute;white-space:pre;font-family:${this.options.font};transform:translate(0,-50%)`,this.textLayer.appendChild(s),this.textNodes.set(r.id,s)),s.textContent=r.text,s.style.left=`${r.x*n}px`,s.style.top=`${r.y*n}px`,s.style.fontSize=`${r.size*n}px`,s.style.color=r.color,s.style.opacity=String(r.opacity),s.style.textShadow=this.options.glow>0?`0 0 ${5*n*this.options.glow}px ${r.color}`:"none"}for(let[r,s]of this.textNodes)e.has(r)||(s.remove(),this.textNodes.delete(r))}captions(t){let e=this.k();this.captionLayer.replaceChildren();for(let n of t)if(n.lines.forEach((r,s)=>{let o=document.createElement("div"),a=(this.options.width-n.columns[s]*n.size*.602)/2;o.style.cssText=`position:absolute;left:${a*e}px;white-space:pre;font-family:${this.options.font};line-height:1;color:${n.color};font-size:${n.size*e}px;top:${(n.top+s*n.size*1.6-n.size*.82)*e}px;text-shadow:${this.options.glow>0?`0 0 ${4*e*this.options.glow}px ${n.color}`:"none"}`,o.textContent=r,this.captionLayer.appendChild(o)}),n.caret){let r=this.captionLayer.children[this.captionLayer.children.length-n.lines.length+n.caret.line];if(r){let s=document.createElement("span");s.style.cssText=`display:inline-block;width:${n.size*.5*e}px;height:${n.size*e}px;background:${n.color};vertical-align:top;margin-left:${2*e}px`,r.appendChild(s)}}}render(t){this.exposure.style.display="none";let e=new Set;this.setCamera(t.camera),this.environment(t.environment),this.finishing(t.post);for(let n of t.nodes)n.type==="line"?this.line(n,e):n.type==="voxels"?this.voxels(n,e):n.type==="tube"?this.tube(n,e):n.type==="sprite"?this.sprite(n,e):n.type==="ribbon"?this.ribbon(n,e):this.mesh(n,e);for(let n of[...this.entries.keys()])e.has(n)||this.drop(n);this.texts(t.texts),this.captions(t.captions),this.overlayLayer.innerHTML=t.overlay?`<svg xmlns="http://www.w3.org/2000/svg" width="${this.pixelWidth}" height="${this.pixelHeight}" viewBox="0 0 ${this.options.width} ${this.options.height}">${t.overlay}</svg>`:"",this.renderer.domElement.style.filter=t.blur>.1?`blur(${t.blur*this.k()}px)`:"none",this.composer.render()}};function gw(){return new Se({transparent:!0,depthWrite:!1,side:sn,blending:Vi,uniforms:{color:{value:new Ft},opacity:{value:1}},vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = -p.xyz; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 color; uniform float opacity; varying vec3 n; varying vec3 v; void main(){ float d = max(0.0, -dot(normalize(n), normalize(v))); gl_FragColor = vec4(color, opacity * pow(min(1.0, d * 2.2), 2.0)); }"})}var Ra;window.openscene={init(i){Ra=new gf(i)},render(i){Ra.render(i)},blur(i){Ra.blur(i)},missing(i){return Ra.missing(i)},load(i){return Ra.load(i)}};var xw=(i={})=>new sa({...i,camera:{azimuth:-90,elevation:0,scale:100,target:[0,0,0],...i.camera}});window.openscene.api={...Fu,...hf,flatScene:xw};window.openscene.version="1.7.1";})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
